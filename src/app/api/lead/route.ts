import { NextResponse } from "next/server";

export const runtime = "nodejs";

// Lead notification form. Override with FORMSPREE_ENDPOINT, or set it to "off" to disable.
const DEFAULT_FORMSPREE = "https://formspree.io/f/mvkrbzbq";

type Lead = Record<string, unknown> & {
  name?: string;
  phone?: string;
  email?: string;
  zip?: string;
  make?: string;
  year?: string;
  website?: string; // honeypot
  attribution?: Record<string, string>;
  callrail?: Record<string, string | undefined>;
  page_url?: string;
};

const str = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Lead;
  try {
    body = (await req.json()) as Lead;
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  const id = crypto.randomUUID();
  // Bots fill the hidden "website" field. Pretend success, send nothing.
  if (str(body.website)) return NextResponse.json({ ok: true, id });

  const phone = str(body.phone, 20);
  if (!/^\+1\d{10}$/.test(phone) || str(body.name).length < 2) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  const lead = {
    id,
    source: "go.lemondaddy.com",
    received_at: new Date().toISOString(),
    ip: req.headers.get("x-forwarded-for")?.split(",")[0]?.trim(),
    user_agent: str(req.headers.get("user-agent"), 400),
    ...body,
  };

  const tasks: Promise<unknown>[] = [];

  // 1) Formspree: emails the lead to the firm. Flat, readable fields; the full JSON goes to the webhook below.
  const formspree = process.env.FORMSPREE_ENDPOINT || DEFAULT_FORMSPREE;
  if (formspree && formspree !== "off") {
    const a = body.attribution || {};
    const list = (v: unknown) => (Array.isArray(v) ? v.join(", ") : str(v));
    const name = str(body.name);
    const make = str(body.make);
    const fields: Record<string, string> = {
      _subject: `New lemon law lead: ${name}${make ? ` (${str(body.year)} ${make})` : ""} [tier ${str(body.lead_tier) || "?"}]`,
      name,
      phone,
      email: str(body.email),
      zip: str(body.zip),
      vehicle: [str(body.year), make, str(body.model)].filter(Boolean).join(" "),
      acquired: str(body.acquired),
      problems: list(body.problems),
      repair_visits: str(body.visits),
      days_out_30_plus: str(body.daysOut),
      lead_tier: str(body.lead_tier),
      language: str(body.lang),
      geo: str(body.geo),
      page: str(body.page),
      page_url: str(body.page_url, 1000),
      lead_id: id,
      received_at: lead.received_at,
    };
    // Reply-To in the notification email goes to the lead when they gave an email.
    if (fields.email) fields._replyto = fields.email;
    for (const [k, v] of Object.entries(a)) if (typeof v === "string" && v) fields[`attr_${k}`] = v.slice(0, 1000);
    for (const k of Object.keys(fields)) if (!fields[k]) delete fields[k];
    tasks.push(
      fetch(formspree, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(fields),
      }).then(async (r) => {
        if (!r.ok) throw new Error(`formspree ${r.status} ${await r.text()}`);
      }),
    );
  }

  // 2) Intake webhook (CRM, Zapier, Lawmatics, etc.)
  const hook = process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    tasks.push(
      fetch(hook, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.LEAD_WEBHOOK_SECRET ? { "X-Webhook-Secret": process.env.LEAD_WEBHOOK_SECRET } : {}),
        },
        body: JSON.stringify(lead),
      }).then((r) => {
        if (!r.ok) throw new Error(`webhook ${r.status}`);
      }),
    );
  }

  // 3) CallRail form submission via API (only when CALLRAIL_FORM_MODE=api)
  const { CALLRAIL_FORM_MODE, CALLRAIL_API_KEY, CALLRAIL_ACCOUNT_ID, CALLRAIL_COMPANY_ID } = process.env;
  if (CALLRAIL_FORM_MODE === "api" && CALLRAIL_API_KEY && CALLRAIL_ACCOUNT_ID && CALLRAIL_COMPANY_ID) {
    const a = body.attribution || {};
    const cr = body.callrail || {};
    const landing = cr.calltrk_landing || a.landing_page || str(body.page_url, 1000);
    const referring = cr.calltrk_referrer || a.referrer || "";
    const paid = Boolean(a.gclid || a.gbraid || a.wbraid);
    const formData: Record<string, string> = {};
    for (const k of ["make", "year", "model", "acquired", "visits", "daysOut", "zip", "lead_tier", "page", "lang"]) {
      const v = body[k];
      formData[k] = Array.isArray(v) ? v.join(", ") : str(v);
    }
    formData.problems = Array.isArray(body.problems) ? (body.problems as string[]).join(", ") : str(body.problems);
    tasks.push(
      fetch(`https://api.callrail.com/v3/a/${CALLRAIL_ACCOUNT_ID}/form_submissions.json`, {
        method: "POST",
        headers: { Authorization: `Token token=${CALLRAIL_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          company_id: CALLRAIL_COMPANY_ID,
          ...(cr.calltrk_session_id
            ? { session_id: cr.calltrk_session_id }
            : { referrer: paid ? "google_paid" : referring ? "referral" : "direct", referring_url: referring || "(direct)", landing_page_url: landing }),
          form_url: str(body.page_url, 1000),
          form_data: formData,
          customer_name: str(body.name),
          customer_phone_number: phone,
          customer_email: str(body.email) || undefined,
        }),
      }).then(async (r) => {
        if (!r.ok) throw new Error(`callrail ${r.status} ${await r.text()}`);
      }),
    );
  }

  if (tasks.length === 0) console.warn("[lead] no destination configured; lead only logged", { id, lead });

  const results = await Promise.allSettled(tasks);
  const failures = results.filter((r): r is PromiseRejectedResult => r.status === "rejected");
  failures.forEach((f) => console.error("[lead] delivery failed", id, String(f.reason)));

  // If every configured destination failed, tell the browser so it shows the call-us fallback.
  if (tasks.length > 0 && failures.length === tasks.length) {
    return NextResponse.json({ ok: false, id, error: "delivery_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true, id });
}
