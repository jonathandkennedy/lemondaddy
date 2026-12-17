import type { Metadata } from "next";
import InfoBlock from "@/components/InfoBlock";
import LandingPage from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Leased Car a Lemon? California Lemon Law Covers Leases | Lemon Daddy",
  description: "California lemon law covers leased cars. Get out of a lemon lease and get your payments back. Free case review.",
};

export default function Page() {
  return (
    <LandingPage
      page="leased"
      geo="california"
      eyebrow="Leased vehicles"
      h1="Leased a lemon? You have the same rights as a buyer."
      sub="California lemon law covers leases. If the dealer can't fix your leased car, the manufacturer may have to end the lease and refund what you paid."
      lead={
        <InfoBlock eyebrow="Lease lemon law" title="What a lease buyback can get you">
          <p>California gives a lessee the same rights against the manufacturer as a buyer (Cal. Civ. Code § 1795.4). A leased car qualifies on the same facts: the warranty, the defect and the repair history.</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>Your lease ended with nothing more owed to the leasing company</li>
            <li>Your down payment, monthly payments and fees refunded, minus a usage offset</li>
            <li>Or a comparable replacement vehicle</li>
            <li>Attorney&apos;s fees paid by the manufacturer when you win</li>
          </ul>
          <p>Don&apos;t turn the car in or let the lease run out before talking to an attorney. Ending the lease on your own can complicate a claim.</p>
        </InfoBlock>
      }
    />
  );
}
