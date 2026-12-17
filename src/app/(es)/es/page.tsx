import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { STATEWIDE } from "@/lib/geos";

export const metadata: Metadata = {
  title: "Abogados de Ley Limón en California | Revisión Gratis | Lemon Daddy",
  description: "¿Su carro es un limón? Vea si califica bajo la ley limón de California. Revisión gratis, no paga a menos que recupere. Hablamos español.",
  alternates: { languages: { en: "/" } },
};

export default function Page() {
  return (
    <LandingPage
      lang="es"
      page="es:california"
      geo="california"
      eyebrow="Abogados de ley limón · California"
      h1="¿Su carro es un limón? Haga que el fabricante se lo recompre."
      sub="Revisión gratis con un abogado de ley limón de California. Si su carro califica, el fabricante le devuelve su dinero o se lo reemplaza, y paga nuestros honorarios."
      areas={STATEWIDE.areas}
    />
  );
}
