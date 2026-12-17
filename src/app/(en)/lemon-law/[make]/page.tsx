import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LandingPage from "@/components/LandingPage";
import { MAKES, getMake } from "@/lib/makes";
import { VEHICLE_MAKES } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return MAKES.map((m) => ({ make: m.slug }));
}

type P = { params: Promise<{ make: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const m = getMake((await params).make);
  if (!m) return {};
  return {
    title: `${m.name} Lemon Law in California | Free Case Review | Lemon Daddy`,
    description: `Is your ${m.name} a lemon? If the dealer can't fix it, California law can make ${m.name} buy it back. Free case review, no fee unless you recover.`,
  };
}

export default async function Page({ params }: P) {
  const m = getMake((await params).make);
  if (!m) notFound();
  const preselect = VEHICLE_MAKES.includes(m.name) ? m.name : "";
  return (
    <LandingPage
      page={`make:${m.slug}`}
      make={m.slug}
      defaultMake={preselect}
      eyebrow={`${m.name} lemon law · California`}
      h1={`Is your ${m.name} a lemon? Make ${m.name} buy it back.`}
      sub={`If the dealer keeps failing to fix your new or leased ${m.name}, California law can force the manufacturer to refund you or replace it. A lemon law attorney reviews your case free.`}
      heroExtra={
        <div className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-5">
          <p className="text-sm font-bold uppercase tracking-wider text-lemon">Problems that bring {m.name} owners to us</p>
          <ul className="mt-3 grid gap-1.5 text-white/90 sm:grid-cols-2">
            {m.problems.map((x) => (
              <li key={x}>• {x}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-white/60">Every {m.name} model sold with a California new-vehicle warranty is covered, including the {m.models.slice(0, 4).join(", ")}.</p>
        </div>
      }
      faqExtra={[
        {
          q: `Do I have to deal with ${m.name} myself?`,
          a: `No. If you hire us, we deal with ${m.name} and the dealer for you. You don't need to call the manufacturer to start a free case review.`,
        },
      ]}
    />
  );
}
