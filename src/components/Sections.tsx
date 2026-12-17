import { COPY, type Lang } from "@/lib/copy";
import { ASSET_BASE, ATTORNEYS, CASE_RESULTS, RESULTS_DISCLAIMER, SITE, calbarUrl } from "@/lib/site";
import LeadForm from "./LeadForm";
import { CallButton } from "./Chrome";

type HeroProps = {
  lang?: Lang;
  eyebrow: string;
  h1: string;
  sub: string;
  page: string;
  geo?: string;
  defaultMake?: string;
  officeNote?: string;
  children?: React.ReactNode; // extra block under the bullets (e.g. make problems)
};

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0 text-lemon" fill="currentColor" aria-hidden>
      <path d="M8.1 14.3 3.8 10l1.4-1.4 2.9 2.9 6.7-6.7 1.4 1.4z" />
    </svg>
  );
}

function TrustList({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`grid gap-2.5 sm:grid-cols-2 ${className}`}>
      {items.map((x) => (
        <li key={x} className="flex gap-2 font-semibold">
          <Check />
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

export function Hero({ lang = "en", eyebrow, h1, sub, page, geo, defaultMake, officeNote, children }: HeroProps) {
  const t = COPY[lang];
  return (
    <section className="relative overflow-hidden bg-night text-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${ASSET_BASE}/brand/hero-lemon-rain.webp`} alt="" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.18]" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-lemon/20 blur-[120px]" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl gap-5 px-4 pb-12 pt-5 md:grid-cols-[1.1fr_1fr] md:gap-12 md:pb-20 md:pt-14">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-lemon">
            <span className="h-2 w-2 rounded-full bg-lemon" /> {eyebrow}
          </p>
          <h1 className="mt-3 font-display text-[2rem] font-black leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.6rem]">{h1}</h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-white/85 md:mt-4 md:text-lg">{sub}</p>
          <TrustList items={t.trust} className="mt-6 hidden md:grid" />
          <div className="hidden md:block">{children}</div>
          <div className="mt-7 hidden md:block">
            <CallButton lang={lang} loc="hero" />
          </div>
          {officeNote && <p className="mt-4 hidden text-sm text-white/60 md:block">{officeNote}</p>}
        </div>
        <div className="md:pt-2">
          <LeadForm lang={lang} page={page} geo={geo} defaultMake={defaultMake} />
          {/* Mobile: proof goes under the form so the form starts near the top of the screen */}
          <TrustList items={t.trust} className="mt-6 md:hidden" />
          <div className="md:hidden">{children}</div>
          {officeNote && <p className="mt-4 text-sm text-white/60 md:hidden">{officeNote}</p>}
        </div>
      </div>
    </section>
  );
}

export function Results({ lang = "en", make }: { lang?: Lang; make?: string }) {
  const t = COPY[lang].sections;
  const list = make ? [...CASE_RESULTS.filter((c) => c.make === make), ...CASE_RESULTS.filter((c) => c.make !== make)] : CASE_RESULTS;
  return (
    <section className="bg-lemon py-10 text-ink">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="font-display text-2xl font-black sm:text-3xl">{t.resultsTitle}</h2>
        <div className="-mx-4 mt-5 flex snap-x gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
          {list.slice(0, 10).map((c) => (
            <div key={c.vehicle + c.amount} className="w-60 shrink-0 snap-start rounded-xl bg-white p-4 shadow-sm">
              <div className="font-display text-3xl font-black">{c.amount}</div>
              <div className="mt-1 text-sm font-bold">{c.vehicle}</div>
              <div className="text-sm text-muted">{c.issue}</div>
              <div className="mt-2 inline-block rounded-full bg-night px-2.5 py-0.5 text-xs font-bold text-lemon">{c.outcome}</div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-ink/70">{RESULTS_DISCLAIMER}</p>
      </div>
    </section>
  );
}

export function Qualify({ lang = "en" }: { lang?: Lang }) {
  const t = COPY[lang].sections;
  return (
    <section className="bg-white py-14 text-ink">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-sm font-bold uppercase tracking-wider text-plum">{t.qualifyEyebrow}</p>
        <h2 className="mt-2 max-w-3xl font-display text-3xl font-black leading-tight sm:text-4xl">{t.qualifyTitle}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {t.qualify.map((q) => (
            <div key={q.big} className="rounded-2xl border-2 border-ink p-6">
              <div className="font-display text-6xl font-black text-plum">{q.big}</div>
              <p className="mt-2 text-lg font-semibold">{q.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl rounded-xl bg-cream p-4 text-base">
          <strong>{lang === "es" ? "Importante: " : "Not a checklist: "}</strong>
          {t.qualifyNote}
        </p>
      </div>
    </section>
  );
}

export function Recover({ lang = "en" }: { lang?: Lang }) {
  const t = COPY[lang].sections;
  return (
    <section className="bg-cream py-14 text-ink">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="font-display text-3xl font-black sm:text-4xl">{t.recoverTitle}</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {t.recover.map((r, i) => (
            <div key={r.t} className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-night font-display text-lg font-black text-lemon">{i + 1}</div>
              <h3 className="mt-4 font-display text-xl font-extrabold">{r.t}</h3>
              <p className="mt-2 leading-relaxed text-ink/80">{r.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks({ lang = "en" }: { lang?: Lang }) {
  const t = COPY[lang].sections;
  return (
    <section className="bg-night py-14 text-white">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="font-display text-3xl font-black sm:text-4xl">{t.howTitle}</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {t.how.map((h, i) => (
            <li key={h.t} className="border-l-4 border-lemon pl-5">
              <div className="text-sm font-bold uppercase tracking-wider text-lemon">0{i + 1}</div>
              <h3 className="mt-1 font-display text-xl font-extrabold">{h.t}</h3>
              <p className="mt-2 text-white/80">{h.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <a href="#free-case-review" className="btn-lemon inline-flex px-8">
            {COPY[lang].form.title} →
          </a>
        </div>
      </div>
    </section>
  );
}

export function Attorneys({ lang = "en" }: { lang?: Lang }) {
  const t = COPY[lang].sections;
  return (
    <section className="bg-white py-14 text-ink">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="max-w-3xl font-display text-3xl font-black leading-tight sm:text-4xl">{t.attorneysTitle}</h2>
        <p className="mt-3 max-w-3xl text-lg text-ink/80">{t.attorneysSub}</p>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {ATTORNEYS.map((a) => (
            <div key={a.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.img} alt={`${a.name}, ${a.title}`} loading="lazy" width={300} height={360} className="aspect-[5/6] w-full rounded-2xl bg-cream object-cover" />
              <div className="mt-3 font-display text-lg font-extrabold leading-tight">{a.name}</div>
              <div className="text-sm font-semibold text-plum">{a.title}</div>
              <div className="text-sm text-muted">{a.admitted}</div>
              <a href={calbarUrl(a.bar)} target="_blank" rel="noopener nofollow" className="text-sm font-semibold underline">
                {t.verify} ↗
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq({ lang = "en", extra = [] }: { lang?: Lang; extra?: { q: string; a: string }[] }) {
  const c = COPY[lang];
  const items = [...extra, ...c.faq];
  return (
    <section className="bg-cream py-14 text-ink">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="font-display text-3xl font-black sm:text-4xl">{c.sections.faqTitle}</h2>
        <div className="mt-6 divide-y divide-ink/15 rounded-2xl bg-white">
          {items.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">
                {f.q}
                <span className="text-2xl leading-none text-plum transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-ink/80">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Areas({ lang = "en", areas }: { lang?: Lang; areas: string[] }) {
  return (
    <section className="bg-white pb-2 pt-10 text-ink">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-sm font-bold uppercase tracking-wider text-muted">{COPY[lang].sections.areasTitle}</p>
        <p className="mt-2 text-lg font-semibold">{areas.join(" · ")}</p>
      </div>
    </section>
  );
}

export function FinalCta({ lang = "en" }: { lang?: Lang }) {
  const t = COPY[lang].sections;
  return (
    <section className="bg-plum py-14 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-display text-3xl font-black sm:text-4xl">{t.ctaTitle}</h2>
          <p className="mt-2 max-w-xl text-lg text-white/85">{t.ctaSub}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <CallButton lang={lang} loc="final_cta" />
          <a href="#free-case-review" className="inline-flex items-center justify-center rounded-full border-2 border-white px-6 py-3.5 font-bold">
            {COPY[lang].freeReview}
          </a>
        </div>
      </div>
    </section>
  );
}

export const officeAddress = `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.state}`;
