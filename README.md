# go.lemondaddy.com — Google Ads landing pages

Next.js 15 (App Router) + Tailwind v4. Static pages, one API route for leads. Deploy on Vercel.

## Deploy
1. Import this repo in Vercel (framework auto-detects as Next.js; root directory is the repo root).
2. Set the environment variables from `.env.example` (Production + Preview).
3. Domains → add `go.lemondaddy.com`, then add the CNAME `go → cname.vercel-dns.com` at the DNS host for lemondaddy.com.
4. Optional: `./scripts/pull-assets.sh` to self-host the logo and attorney photos, then set `ASSET_BASE = "/assets"` in `src/lib/site.ts`.

The whole subdomain is `noindex` (meta + `X-Robots-Tag`) so it never competes with lemondaddy.com in organic. AdsBot ignores noindex, so ads are unaffected.

## Pages (all Final URLs and sitelinks live here)
| Path | Used by |
|---|---|
| `/` | Statewide campaign (core ad groups), Brand campaign |
| `/los-angeles/` `/ventura-county/` `/orange-county-inland-empire/` `/san-diego/` | Metro campaigns |
| `/is-my-car-a-lemon/` | "Is my car a lemon" ad groups (all geo campaigns) |
| `/buyback/` | Buyback ad groups + "Buyback Calculator" sitelink |
| `/lemon-law/[make]/` (20 makes) | Vehicle Make campaign |
| `/es/` + `/es/como-funciona/` `/es/resultados/` `/es/arrendados/` `/es/preguntas/` | Spanish campaign + sitelinks |
| `/how-it-works/` `/leased-vehicles/` `/case-results/` `/attorneys/` `/faq/` `/free-case-review/` | Sitelinks |
| `/thank-you/` `/es/gracias/` | Post-submit (no conversion fires here) |
| `POST /api/lead/` | Form handler |

Copy lives in `src/lib/copy.ts` (EN/ES), geos in `src/lib/geos.ts`, makes in `src/lib/makes.ts`, firm facts and case results in `src/lib/site.ts`.

## Tracking contract (build GTM against this)
dataLayer events pushed by the site:
| Event | When | Useful keys |
|---|---|---|
| `form_start` | first interaction with the form | `form_page`, `form_lang` |
| `form_step` | reaching step 2 / 3 | `form_step` |
| `generate_lead` | form accepted by `/api/lead` | `lead_id` (use as transaction_id), `value`, `currency`, `lead_tier` (A/B/C), `vehicle_make`, `acquired`, `user_data` {email, phone_number, address{first_name,last_name,postal_code,country}} |
| `form_error` | API failure (user sees call-us fallback) | |
| `phone_click` | any tel: link | `link_location` (header, hero, sticky_bar, final_cta, footer, thank_you) |
| `calculator_start` / `calculator_cta` | buyback calculator | |
| `thank_you_view` | thank-you page | |

GTM container `GTM-K2ZW74NN` (loaded on every page, head script + body noscript, set in `src/components/Tracking.tsx`):
- **Conversion Linker** — All Pages.
- **Google Ads Conversion: "LD - Form Lead"** — trigger: Custom Event `generate_lead`. Value `{{DLV - value}}`, Transaction ID `{{DLV - lead_id}}`, *Include user-provided data* → new variable "User-Provided Data", type **Code** → `{{DLV - user_data}}`.
- **Google Ads Conversion: "LD - Phone Click"** (secondary) — trigger: Custom Event `phone_click`.
- **GA4 config + events** for all of the above (optional but recommended).
- **CallRail swap.js** — do NOT add it in GTM: the site already loads it on every page (`cdn.calltrk.com/companies/833701379/.../swap.js`, set in `src/components/Tracking.tsx`). To move it into GTM instead, set `NEXT_PUBLIC_CALLRAIL_SWAP_URL=off`.

Primary call conversions come from **CallRail → Google Ads integration** (calls ≥ 90s), not from GTM.

Attribution: every lead carries `gclid/gbraid/wbraid`, all `utm_*`, `keyword`, `matchtype`, `campaignid`, `adgroupid`, landing page and referrer (first-touch, replaced by a new ad click). Use the gclid for offline conversion imports of signed cases.

## Lead delivery
`/api/lead` sends every lead to **Formspree** (`https://formspree.io/f/mvkrbzbq`, override with `FORMSPREE_ENDPOINT`), which emails it with readable fields, Reply-To set to the lead's email, and all `attr_*` attribution (gclid, utm_*, keyword…). Optionally it also POSTs the full JSON lead to `LEAD_WEBHOOK_URL`. CallRail form capture:
- `CALLRAIL_FORM_MODE=js` (default): turn on **Form Tracking** for go.lemondaddy.com in the CallRail company. The form is a single native `<form id="lemon-case-review">`; only the final step fires a real submit, so CallRail logs one submission.
- `CALLRAIL_FORM_MODE=api`: if JS capture misses submissions in testing, switch to API mode (needs `CALLRAIL_API_KEY`, `CALLRAIL_ACCOUNT_ID`, `CALLRAIL_COMPANY_ID`) and turn JS Form Tracking off so leads aren't doubled.

The browser only gets the call-us fallback if *every* configured destination fails.

## Before launch
- [ ] Submit a test lead from a URL with `?gclid=TEST123` and confirm: Formspree email arrived (first submission may need you to confirm the form in Formspree), CallRail shows one form submission, GTM preview shows `generate_lead` with user_data.
- [ ] Call the number from a `?gclid=` visit and confirm CallRail swapped it.
- [ ] Have the firm approve all copy (California Rules of Professional Conduct 7.1–7.3) and keep a dated PDF of each page; Bus. & Prof. Code § 6159.1 requires keeping ads for one year.
