import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { CASE_RESULTS, RESULTS_DISCLAIMER } from "@/lib/site";

export const metadata: Metadata = {
  title: "California Lemon Law Case Results | Lemon Daddy",
  description: "Buybacks and settlements Lemon Daddy has won for California drivers. Free case review, no fee unless you recover.",
};

export default function Page() {
  return (
    <LandingPage
      page="case-results"
      geo="california"
      eyebrow="Case results"
      h1="Buybacks and settlements for California drivers."
      sub="Tesla, Ford, GM, Land Rover, Porsche and more. See what we've recovered, then find out what your case could be worth."
      lead={
        <section className="bg-white py-14 text-ink">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="font-display text-3xl font-black sm:text-4xl">Published case studies</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {CASE_RESULTS.map((c) => (
                <div key={c.vehicle + c.amount} className="rounded-xl border-2 border-ink p-4">
                  <div className="font-display text-3xl font-black text-plum">{c.amount}</div>
                  <div className="mt-1 font-bold">{c.vehicle}</div>
                  <div className="text-sm text-muted">{c.issue}</div>
                  <div className="mt-2 text-sm font-semibold">{c.outcome}</div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted">{RESULTS_DISCLAIMER}</p>
          </div>
        </section>
      }
    />
  );
}
