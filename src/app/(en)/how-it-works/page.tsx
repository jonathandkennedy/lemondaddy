import type { Metadata } from "next";
import InfoBlock from "@/components/InfoBlock";
import LandingPage from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "How a California Lemon Law Claim Works | Lemon Daddy",
  description: "From free case review to buyback: how a California lemon law claim works, what you need, and what it costs (nothing out of pocket).",
};

const steps = [
  ["Free case review", "Tell us about your car, the problem and the repairs. An attorney checks the warranty, the repair history, which rules your manufacturer falls under, and your deadlines."],
  ["We gather the records", "You don't need your paperwork to start. With your OK, we request repair orders from the dealer and pull your purchase or lease contract."],
  ["Demand to the manufacturer", "We present the claim to the manufacturer and push for a repurchase, replacement or cash settlement. Many cases resolve here, without a lawsuit."],
  ["Lawsuit, if needed", "If the manufacturer won't pay what the law requires, we can file suit. For manufacturers that opted into California's newer procedures, there are pre-suit notice and mediation steps we handle for you."],
  ["You get paid", "Your loan is paid off, you get the rest of the refund (or a replacement or cash settlement), and the manufacturer pays our fees separately."],
];

export default function Page() {
  return (
    <LandingPage
      page="how-it-works"
      geo="california"
      eyebrow="How it works"
      h1="How a lemon law claim works, start to finish."
      sub="You tell us what's wrong. We take on the manufacturer. You never pay our fees out of pocket."
      lead={
        <InfoBlock eyebrow="Step by step" title="What happens after you reach out">
          <ol className="space-y-5">
            {steps.map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-night font-display font-black text-lemon">{i + 1}</span>
                <div>
                  <strong className="block font-display text-xl">{t}</strong>
                  <span>{d}</span>
                </div>
              </li>
            ))}
          </ol>
          <p className="text-base text-muted">Timelines depend on the manufacturer, the vehicle and the facts, so we can&apos;t promise one. Legal deadlines can apply, which is a reason not to wait.</p>
        </InfoBlock>
      }
    />
  );
}
