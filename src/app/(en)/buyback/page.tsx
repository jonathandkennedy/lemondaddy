import type { Metadata } from "next";
import BuybackCalculator from "@/components/BuybackCalculator";
import LandingPage from "@/components/LandingPage";
import { STATEWIDE } from "@/lib/geos";

export const metadata: Metadata = {
  title: "Lemon Law Buyback Calculator | California | Lemon Daddy",
  description: "Estimate your California lemon law buyback, then have an attorney check it free. No fee unless you recover.",
};

export default function Page() {
  return (
    <LandingPage
      page="buyback"
      geo="california"
      eyebrow="California lemon law buyback"
      h1="Get your money back for a lemon."
      sub="California law can make the manufacturer refund what you paid, pay off your loan, and cover our fees. Estimate your buyback below, or have an attorney review your case free."
      lead={<BuybackCalculator />}
      areas={STATEWIDE.areas}
      faqExtra={[
        { q: "What does a lemon law buyback include?", a: "Generally the price you paid or owe, plus taxes, registration and other official fees, finance charges and reasonable out-of-pocket costs like towing and rentals, minus a usage offset for miles driven before the first repair for the defect. Your loan is paid off and you get the rest." },
        { q: "Can I keep the car and get cash instead?", a: "Sometimes. Some cases settle with a cash-and-keep payment instead of a buyback. An attorney can tell you which option fits your situation." },
      ]}
    />
  );
}
