import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Free California Lemon Law Case Review | Lemon Daddy",
  description: "Start your free lemon law case review in 2 minutes. A California attorney reviews every request. No fee unless you recover.",
};

export default function Page() {
  return (
    <LandingPage
      page="free-case-review"
      geo="california"
      eyebrow="Free case review"
      h1="Start your free lemon law case review."
      sub="Two minutes, from your phone. No paperwork needed and no obligation. A California lemon law attorney reviews every request."
    />
  );
}
