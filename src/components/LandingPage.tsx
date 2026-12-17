import { type Lang } from "@/lib/copy";
import { Footer, Header, StickyCallBar } from "./Chrome";
import { Areas, Attorneys, Faq, FinalCta, Hero, HowItWorks, Qualify, Recover, Results } from "./Sections";

export type LandingProps = {
  lang?: Lang;
  page: string;
  geo?: string;
  eyebrow: string;
  h1: string;
  sub: string;
  officeNote?: string;
  areas?: string[];
  make?: string; // make slug for result ordering
  defaultMake?: string; // pre-selects the form's make
  heroExtra?: React.ReactNode;
  lead?: React.ReactNode; // page-specific block shown right after the results strip
  faqExtra?: { q: string; a: string }[];
};

export default function LandingPage(p: LandingProps) {
  const lang = p.lang ?? "en";
  return (
    <>
      <Header lang={lang} home={lang === "es" ? "/es/" : "/"} />
      <main>
        <Hero lang={lang} eyebrow={p.eyebrow} h1={p.h1} sub={p.sub} page={p.page} geo={p.geo} defaultMake={p.defaultMake} officeNote={p.officeNote}>
          {p.heroExtra}
        </Hero>
        <Results lang={lang} make={p.make} />
        {p.lead}
        <Qualify lang={lang} />
        <Recover lang={lang} />
        <HowItWorks lang={lang} />
        <Attorneys lang={lang} />
        <Faq lang={lang} extra={p.faqExtra} />
        {p.areas && <Areas lang={lang} areas={p.areas} />}
        <FinalCta lang={lang} />
      </main>
      <Footer lang={lang} />
      <StickyCallBar lang={lang} />
    </>
  );
}
