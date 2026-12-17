"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { COPY, type Lang } from "@/lib/copy";
import { SITE, VEHICLE_MAKES, VEHICLE_YEARS } from "@/lib/site";
import { getAttribution, getCallRailContext, push } from "@/lib/tracking";

type Props = {
  lang?: Lang;
  geo?: string; // geo slug or "california"
  page: string; // page id for reporting, e.g. "geo:los-angeles", "make:ford"
  defaultMake?: string;
  compact?: boolean;
};

type State = {
  make: string;
  year: string;
  model: string;
  acquired: string;
  problems: string[];
  visits: string;
  daysOut: string;
  name: string;
  phone: string;
  email: string;
  zip: string;
};

const EMPTY: State = { make: "", year: "", model: "", acquired: "", problems: [], visits: "", daysOut: "", name: "", phone: "", email: "", zip: "" };

const digits = (s: string) => s.replace(/\D/g, "");
const fmtPhone = (s: string) => {
  const d = digits(s).replace(/^1/, "").slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
};

// Relative weighting for value-based bidding later. Not a case value estimate.
function leadTier(s: State) {
  const age = new Date().getFullYear() - Number(s.year || 0);
  const warrantyPath = ["new", "leased", "cpo"].includes(s.acquired);
  const repeated = ["2", "3", "4+"].includes(s.visits) || s.daysOut === "yes";
  if (warrantyPath && repeated && age <= 6) return { tier: "A", value: 1000 };
  if (warrantyPath && age <= 8) return { tier: "B", value: 400 };
  return { tier: "C", value: 75 };
}

export default function LeadForm({ lang = "en", geo = "california", page, defaultMake = "", compact }: Props) {
  const t = COPY[lang].form;
  const [step, setStep] = useState(0);
  const [s, setS] = useState<State>({ ...EMPTY, make: defaultMake });
  const [errors, setErrors] = useState<Partial<Record<keyof State, string>>>({});
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const started = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const honey = useRef("");
  const total = 3;

  const set = <K extends keyof State>(k: K, v: State[K]) => {
    setS((p) => ({ ...p, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
    if (!started.current) {
      started.current = true;
      push("form_start", { form_page: page, form_lang: lang });
    }
  };

  useEffect(() => {
    if (step > 0) push("form_step", { form_page: page, form_step: step + 1 });
  }, [step, page]);

  const validate = (i: number) => {
    const e: Partial<Record<keyof State, string>> = {};
    if (i === 0) {
      if (!s.make) e.make = t.errChoose;
      if (!s.year) e.year = t.errChoose;
      if (!s.acquired) e.acquired = t.errChoose;
    }
    if (i === 1) {
      if (!s.problems.length) e.problems = t.errChoose;
      if (!s.visits) e.visits = t.errChoose;
    }
    if (i === 2) {
      if (s.name.trim().length < 2) e.name = t.errRequired;
      if (digits(s.phone).replace(/^1/, "").length !== 10) e.phone = t.errPhone;
      if (s.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.email)) e.email = t.errEmail;
      if (!/^\d{5}$/.test(s.zip)) e.zip = t.errZip;
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (validate(step)) setStep((n) => Math.min(n + 1, total - 1));
  };

  const thankYou = lang === "es" ? "/es/gracias/" : "/thank-you/";

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    // Enter key on an earlier step: advance instead of submitting.
    if (step < total - 1) return next();
    if (!validate(2) || sending) return;
    setSending(true);
    setFailed(false);
    const { tier, value } = leadTier(s);
    const phone10 = digits(s.phone).replace(/^1/, "");
    const [first, ...rest] = s.name.trim().split(/\s+/);
    const payload = {
      ...s,
      website: honey.current,
      phone: `+1${phone10}`,
      lang,
      geo,
      page,
      lead_tier: tier,
      page_url: window.location.href,
      attribution: getAttribution(),
      callrail: getCallRailContext(),
      submitted_at: new Date().toISOString(),
    };
    try {
      const res = await fetch("/api/lead/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(String(res.status));
      const { id } = (await res.json()) as { id?: string };
      try {
        sessionStorage.setItem("ld_lead", JSON.stringify({ first, tier }));
      } catch {}
      let done = false;
      const go = () => {
        if (done) return;
        done = true;
        window.location.assign(thankYou);
      };
      // Google Ads conversion + enhanced conversions fire from GTM on this event.
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "generate_lead",
        lead_id: id,
        lead_tier: tier,
        value,
        currency: "USD",
        form_page: page,
        form_lang: lang,
        vehicle_make: s.make,
        vehicle_year: s.year,
        acquired: s.acquired,
        user_data: {
          email: s.email || undefined,
          phone_number: `+1${phone10}`,
          address: { first_name: first, last_name: rest.join(" ") || undefined, postal_code: s.zip, country: "US" },
        },
        eventCallback: go,
        eventTimeout: 1200,
      });
      setTimeout(go, 1500);
    } catch {
      setFailed(true);
      setSending(false);
      push("form_error", { form_page: page });
    }
  };

  const yearOpts = useMemo(() => VEHICLE_YEARS, []);
  const chip = (active: boolean) =>
    `rounded-full border px-3.5 py-2 text-sm font-semibold transition ${
      active ? "border-ink bg-lemon text-ink" : "border-line bg-white text-ink hover:border-ink"
    }`;
  const err = (k: keyof State) => errors[k] && <p className="mt-1 text-sm font-medium text-red-700">{errors[k]}</p>;

  return (
    <div id="free-case-review" className={`scroll-mt-24 rounded-2xl bg-white text-ink shadow-[0_16px_40px_rgba(10,2,18,0.28)] ${compact ? "p-5" : "p-5 sm:p-7"}`}>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">{t.title}</h2>
        <span className="shrink-0 text-xs font-semibold uppercase tracking-wide text-muted">{t.stepOf(step + 1, total)}</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1.5" aria-hidden>
        {t.steps.map((label, i) => (
          <div key={label}>
            <div className={`h-1.5 rounded-full ${i <= step ? "bg-plum" : "bg-line"}`} />
            <div className={`mt-1 text-[11px] font-semibold uppercase tracking-wide ${i <= step ? "text-ink" : "text-muted"}`}>{label}</div>
          </div>
        ))}
      </div>

      <form
        ref={formRef}
        onSubmit={onSubmit}
        onKeyDown={(e) => {
          if (e.key === "Enter" && step < total - 1 && (e.target as HTMLElement).tagName === "INPUT") {
            e.preventDefault();
            next();
          }
        }}
        noValidate name="lemon-case-review" id="lemon-case-review" className="mt-5" data-page={page}>
        {/* Honeypot: hidden from people, bots fill it */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute left-[-9999px] h-0 w-0 opacity-0" onChange={(e) => (honey.current = e.target.value)} />
        {/* Step 1: vehicle */}
        <fieldset hidden={step !== 0} className="space-y-4">
          <legend className="sr-only">{t.steps[0]}</legend>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-sm font-semibold">{t.make}</span>
              <select name="vehicle_make" value={s.make} onChange={(e) => set("make", e.target.value)} className="field mt-1" aria-invalid={!!errors.make}>
                <option value="">{t.choose}</option>
                {VEHICLE_MAKES.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
              {err("make")}
            </label>
            <label className="block">
              <span className="text-sm font-semibold">{t.year}</span>
              <select name="vehicle_year" value={s.year} onChange={(e) => set("year", e.target.value)} className="field mt-1" aria-invalid={!!errors.year}>
                <option value="">{t.choose}</option>
                {yearOpts.map((y) => (
                  <option key={y}>{y}</option>
                ))}
                <option value="older">{lang === "es" ? "Más viejo" : "Older"}</option>
              </select>
              {err("year")}
            </label>
          </div>
          <label className="block">
            <span className="text-sm font-semibold">{t.model}</span>
            <input name="vehicle_model" value={s.model} onChange={(e) => set("model", e.target.value)} placeholder={t.modelPh} className="field mt-1" autoComplete="off" />
          </label>
          <div>
            <span className="text-sm font-semibold">{t.acquired}</span>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {t.acquiredOpts.map((o) => (
                <button type="button" key={o.v} onClick={() => set("acquired", o.v)} className={`${chip(s.acquired === o.v)} rounded-xl text-left`} aria-pressed={s.acquired === o.v}>
                  {o.l}
                </button>
              ))}
            </div>
            <input type="hidden" name="acquired" value={s.acquired} />
            {err("acquired")}
          </div>
        </fieldset>

        {/* Step 2: problem */}
        <fieldset hidden={step !== 1} className="space-y-4">
          <legend className="sr-only">{t.steps[1]}</legend>
          <div>
            <span className="text-sm font-semibold">{t.problem}</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {t.problemOpts.map((p) => {
                const on = s.problems.includes(p);
                return (
                  <button type="button" key={p} aria-pressed={on} className={chip(on)} onClick={() => set("problems", on ? s.problems.filter((x) => x !== p) : [...s.problems, p])}>
                    {p}
                  </button>
                );
              })}
            </div>
            <input type="hidden" name="problems" value={s.problems.join(", ")} />
            {err("problems")}
          </div>
          <div>
            <span className="text-sm font-semibold">{t.visits}</span>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {t.visitsOpts.map((v) => (
                <button type="button" key={v} aria-pressed={s.visits === v} className={`${chip(s.visits === v)} rounded-xl`} onClick={() => set("visits", v)}>
                  {v}
                </button>
              ))}
            </div>
            <input type="hidden" name="repair_visits" value={s.visits} />
            {err("visits")}
          </div>
          <div>
            <span className="text-sm font-semibold">{t.daysOut}</span>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {[
                ["yes", t.yes],
                ["no", t.no],
                ["unsure", t.notSure],
              ].map(([v, l]) => (
                <button type="button" key={v} aria-pressed={s.daysOut === v} className={`${chip(s.daysOut === v)} rounded-xl`} onClick={() => set("daysOut", v)}>
                  {l}
                </button>
              ))}
            </div>
            <input type="hidden" name="days_out_of_service_30_plus" value={s.daysOut} />
          </div>
        </fieldset>

        {/* Step 3: contact */}
        <fieldset hidden={step !== 2} className="space-y-3">
          <legend className="sr-only">{t.steps[2]}</legend>
          <label className="block">
            <span className="text-sm font-semibold">{t.name}</span>
            <input name="name" value={s.name} onChange={(e) => set("name", e.target.value)} className="field mt-1" autoComplete="name" aria-invalid={!!errors.name} />
            {err("name")}
          </label>
          <div className="grid grid-cols-[1fr_7.5rem] gap-3">
            <label className="block">
              <span className="text-sm font-semibold">{t.phone}</span>
              <input name="phone" type="tel" inputMode="tel" value={s.phone} onChange={(e) => set("phone", fmtPhone(e.target.value))} className="field mt-1" autoComplete="tel-national" aria-invalid={!!errors.phone} />
              {err("phone")}
            </label>
            <label className="block">
              <span className="text-sm font-semibold">{t.zip}</span>
              <input name="zip" inputMode="numeric" maxLength={5} value={s.zip} onChange={(e) => set("zip", digits(e.target.value).slice(0, 5))} className="field mt-1" autoComplete="postal-code" aria-invalid={!!errors.zip} />
              {err("zip")}
            </label>
          </div>
          <label className="block">
            <span className="text-sm font-semibold">{t.email}</span>
            <input name="email" type="email" inputMode="email" value={s.email} onChange={(e) => set("email", e.target.value.trim())} className="field mt-1" autoComplete="email" aria-invalid={!!errors.email} />
            {err("email")}
          </label>
          <p className="text-[11px] leading-snug text-muted">{t.consent}</p>
        </fieldset>

        <div className="mt-5 flex gap-2">
          {step > 0 && (
            <button type="button" onClick={() => setStep(step - 1)} className="rounded-full border border-line px-4 py-3.5 text-sm font-semibold text-ink hover:border-ink">
              {t.back}
            </button>
          )}
          {/* Only the last step is a real submit, so CallRail's form tracking records one submission, not three. */}
          {step < total - 1 ? (
            <button type="button" onClick={next} className="btn-lemon flex-1 text-base">
              {t.next}
            </button>
          ) : (
            <button type="submit" disabled={sending} className="btn-lemon flex-1 text-base">
              {sending ? t.sending : t.submit}
            </button>
          )}
        </div>
        {failed && (
          <p className="mt-3 text-sm font-medium text-red-700" role="alert">
            {t.errSubmit}{" "}
            <a className="underline" href={`tel:${SITE.phoneE164}`}>
              {SITE.phoneDisplay}
            </a>
            .
          </p>
        )}
      </form>
      <p className="mt-4 text-center text-sm text-muted">
        {t.orCall}{" "}
        <a href={`tel:${SITE.phoneE164}`} className="font-bold text-ink underline decoration-lemon decoration-2 underline-offset-2">
          {SITE.phoneDisplay}
        </a>
      </p>
    </div>
  );
}
