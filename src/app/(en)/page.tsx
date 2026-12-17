import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { STATEWIDE as g } from "@/lib/geos";

export const metadata: Metadata = { title: g.title, description: g.description, alternates: { languages: { es: "/es/" } } };

export default function Page() {
  return <LandingPage page="geo:california" geo="california" eyebrow="California lemon law attorneys" h1={g.h1} sub={g.sub} areas={g.areas} />;
}
