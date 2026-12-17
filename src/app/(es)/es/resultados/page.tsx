import type { Metadata } from "next";
import LandingPage from "@/components/LandingPage";
import { CASE_RESULTS } from "@/lib/site";

export const metadata: Metadata = { title: "Resultados de casos de ley limón | Lemon Daddy" };

export default function Page() {
  return (
    <LandingPage
      lang="es"
      page="es:resultados"
      geo="california"
      eyebrow="Resultados"
      h1="Recompras y acuerdos para conductores de California."
      sub="Tesla, Ford, GM, Land Rover, Porsche y más. Vea lo que hemos recuperado y descubra cuánto podría valer su caso."
      lead={
        <section className="bg-white py-14 text-ink">
          <div className="mx-auto grid max-w-6xl gap-3 px-4 sm:grid-cols-2 lg:grid-cols-4">
            {CASE_RESULTS.map((c) => (
              <div key={c.vehicle + c.amount} className="rounded-xl border-2 border-ink p-4">
                <div className="font-display text-3xl font-black text-plum">{c.amount}</div>
                <div className="mt-1 font-bold">{c.vehicle}</div>
              </div>
            ))}
            <p className="text-sm text-muted sm:col-span-2 lg:col-span-4">Cada caso depende de sus propios hechos. Los resultados anteriores no garantizan un resultado similar.</p>
          </div>
        </section>
      }
    />
  );
}
