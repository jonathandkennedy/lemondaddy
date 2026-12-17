import type { Metadata } from "next";
import ThankYou from "@/components/ThankYou";

export const metadata: Metadata = { title: "Thank you | Lemon Daddy" };

export default function Page() {
  return <ThankYou lang="en" />;
}
