import Link from "next/link";
import { COPY, type Lang } from "@/lib/copy";
import { SITE } from "@/lib/site";

export function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
    </svg>
  );
}

export function CallButton({ lang = "en", loc, className = "" }: { lang?: Lang; loc: string; className?: string }) {
  const t = COPY[lang];
  return (
    <a href={`tel:${SITE.phoneE164}`} data-loc={loc} className={`btn-call ${className}`}>
      <PhoneIcon />
      <span>
        <span className="block leading-tight">
          {t.callCta} <span className="whitespace-nowrap">{SITE.phoneDisplay}</span>
        </span>
        <span className="block text-xs font-medium opacity-80">{t.callSub}</span>
      </span>
    </a>
  );
}

export function Header({ lang = "en", home = "/" }: { lang?: Lang; home?: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-night/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link href={home} className="flex items-center gap-2" aria-label="Lemon Daddy home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SITE.logo} alt="Lemon Daddy" width={76} height={42} className="h-9 w-auto" />
          <span className="hidden text-xs font-semibold uppercase leading-tight tracking-wider text-white/60 sm:block">
            California
            <br />
            Lemon Law
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <Link href={lang === "es" ? "/" : "/es/"} className="text-sm font-semibold text-white/70 hover:text-white" hrefLang={lang === "es" ? "en" : "es"}>
            {lang === "es" ? "English" : "Español"}
          </Link>
          <a href={`tel:${SITE.phoneE164}`} data-loc="header" className="flex items-center gap-2 rounded-full bg-lemon px-4 py-2 text-sm font-extrabold text-ink">
            <PhoneIcon className="h-4 w-4" />
            <span className="whitespace-nowrap">{SITE.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </header>
  );
}

export function StickyCallBar({ lang = "en" }: { lang?: Lang }) {
  const t = COPY[lang];
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-white/10 bg-night/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <a href={`tel:${SITE.phoneE164}`} data-loc="sticky_bar" className="flex items-center justify-center gap-2 rounded-full bg-lemon py-3 text-base font-extrabold text-ink">
        <PhoneIcon /> {t.callCta}
      </a>
      <a href="#free-case-review" className="flex items-center justify-center rounded-full border border-white/30 py-3 text-base font-bold text-white">
        {t.freeReview}
      </a>
    </div>
  );
}

export function Footer({ lang = "en" }: { lang?: Lang }) {
  const f = COPY[lang].footer;
  const addr = `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.state} ${SITE.address.zip}`;
  return (
    <footer className="bg-night pb-28 pt-10 text-sm text-white/60 md:pb-10">
      <div className="mx-auto max-w-6xl space-y-3 px-4">
        <p className="font-semibold text-white/80">
          {SITE.brand} · {SITE.firm} · {addr} ·{" "}
          <a href={`tel:${SITE.phoneE164}`} data-loc="footer" className="underline">
            {SITE.phoneDisplay}
          </a>
        </p>
        <p>
          {f.ad} {f.resp(SITE.responsibleAttorney, SITE.firm, addr)}
        </p>
        <p>{f.disclaimer}</p>
        <p className="flex gap-4">
          <a href={SITE.privacyUrl} className="underline" rel="nofollow">
            {f.privacy}
          </a>
          <a href={SITE.termsUrl} className="underline" rel="nofollow">
            {f.terms}
          </a>
          <span>© {new Date().getFullYear()} {SITE.firm}</span>
        </p>
      </div>
    </footer>
  );
}
