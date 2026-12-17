import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";

export const metadata: Metadata = { title: "Preguntas sobre la ley limón de California | Lemon Daddy" };

export default function Page() {
  return (
    <LandingPage
      lang="es"
      page="es:preguntas"
      geo="california"
      eyebrow="Preguntas frecuentes"
      h1="Sus preguntas sobre la ley limón, contestadas."
      sub="Cuánto cuesta, quién califica y cuánto tiempo tiene. O deje que un abogado revise su caso gratis."
    />
  );
}
