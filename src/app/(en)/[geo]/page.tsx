import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LandingPage from "@/components/LandingPage";
import { GEOS, getGeo } from "@/lib/geos";

export const dynamicParams = false;
export function generateStaticParams() {
  return GEOS.map((g) => ({ geo: g.slug }));
}

type P = { params: Promise<{ geo: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const g = getGeo((await params).geo);
  return g ? { title: g.title, description: g.description } : {};
}

export default async function Page({ params }: P) {
  const g = getGeo((await params).geo);
  if (!g) notFound();
  return (
    <LandingPage
      page={`geo:${g.slug}`}
      geo={g.slug}
      eyebrow={`${g.short} lemon law attorneys`}
      h1={g.h1}
      sub={g.sub}
      officeNote={g.officeNote}
      areas={g.areas}
    />
  );
}
