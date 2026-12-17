import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "California Lemon Law FAQ | Costs, Used Cars, Leases | Lemon Daddy",
  description: "What lemon law costs, whether used or leased cars qualify, how many repair attempts you need and how long you have. Free case review.",
};

export default function Page() {
  return (
    <LandingPage
      page="faq"
      geo="california"
      eyebrow="Lemon law questions"
      h1="Your California lemon law questions, answered."
      sub="What it costs, who qualifies, and how long you have. Or skip the reading and let an attorney look at your case free."
      faqExtra={[
        { q: "Which vehicles are covered?", a: "New cars, trucks, SUVs and vans bought or leased mainly for personal, family or household use; business vehicles under 10,000 lbs when the owner has five or fewer vehicles registered in California; dealer demos and dealer-owned cars sold with the new-car warranty; and the chassis and drivetrain of a motor home. Every manufacturer with a California new-vehicle warranty is covered." },
        { q: "Can I get money for an electric vehicle?", a: "Yes. EVs from Tesla, Rivian, GM, Ford, Hyundai, Kia, VW and others are covered the same way. Battery, charging and high-voltage defects are common lemon law problems." },
      ]}
    />
  );
}
