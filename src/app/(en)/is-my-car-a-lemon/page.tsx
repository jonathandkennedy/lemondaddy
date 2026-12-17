import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { STATEWIDE } from "@/lib/geos";

export const metadata: Metadata = {
  title: "Is My Car a Lemon? Check in 2 Minutes | California Lemon Law",
  description: "Same problem, again and again? Answer a few questions and a California lemon law attorney tells you if your car qualifies. Free.",
};

const signs = [
  "The same problem came back after the dealer said it was fixed",
  "The dealer wrote \u201ccould not duplicate\u201d but the problem is still there",
  "Your car has been in the shop for weeks at a time",
  "A warning light, stall, or brake or steering issue makes it unsafe",
  "You're still paying for a car you don't trust to drive",
];

export default function Page() {
  return (
    <LandingPage
      page="lemon-check"
      geo="california"
      eyebrow="Free 2-minute lemon check"
      h1="Is your car a lemon? Find out in 2 minutes."
      sub="Answer a few questions about your car and its repairs. A California lemon law attorney reviews it free and tells you if the manufacturer owes you a buyback."
      heroExtra={
        <div className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-5">
          <p className="text-sm font-bold uppercase tracking-wider text-lemon">Sound familiar?</p>
          <ul className="mt-3 space-y-1.5 text-white/90">
            {signs.map((s) => (
              <li key={s}>• {s}</li>
            ))}
          </ul>
        </div>
      }
      areas={STATEWIDE.areas}
    />
  );
}
