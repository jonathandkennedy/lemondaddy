import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Our California Lemon Law Attorneys | Lemon Daddy",
  description: "Meet the licensed California attorneys who handle Lemon Daddy cases. Verify each with the State Bar. Free case review.",
};

export default function Page() {
  return (
    <LandingPage
      page="attorneys"
      geo="california"
      eyebrow="Meet the attorneys"
      h1="Real California lemon law attorneys. Check us out."
      sub="Lemon Daddy is the lemon law practice of Drake Law Group in Woodland Hills. Every case is handled by a licensed California attorney focused on lemon law and consumer protection."
    />
  );
}
