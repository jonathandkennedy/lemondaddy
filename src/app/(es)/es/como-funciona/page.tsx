import type { Metadata } from "next";
import InfoBlock from "@/components/InfoBlock";
import LandingPage from "@/components/LandingPage";

export const metadata: Metadata = { title: "Cómo funciona un caso de ley limón | Lemon Daddy" };

const pasos = [
  ["Revisión gratis", "Nos cuenta sobre su carro, el problema y las reparaciones. Un abogado revisa la garantía, el historial y sus plazos."],
  ["Juntamos los documentos", "No necesita papeles para empezar. Con su permiso, pedimos las órdenes de reparación al concesionario."],
  ["Reclamo al fabricante", "Presentamos el reclamo y exigimos la recompra, el reemplazo o un acuerdo en efectivo. Muchos casos se resuelven sin demanda."],
  ["Demanda, si hace falta", "Si el fabricante no paga lo que la ley exige, podemos demandar."],
  ["Usted recibe su dinero", "Se liquida su préstamo, usted recibe el resto, y el fabricante paga nuestros honorarios aparte."],
];

export default function Page() {
  return (
    <LandingPage
      lang="es"
      page="es:como-funciona"
      geo="california"
      eyebrow="Cómo funciona"
      h1="Cómo funciona un caso de ley limón."
      sub="Usted nos dice qué falla. Nosotros enfrentamos al fabricante. Nunca paga honorarios de su bolsillo."
      lead={
        <InfoBlock eyebrow="Paso a paso" title="Qué pasa después de contactarnos">
          <ol className="space-y-5">
            {pasos.map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-night font-display font-black text-lemon">{i + 1}</span>
                <div>
                  <strong className="block font-display text-xl">{t}</strong>
                  <span>{d}</span>
                </div>
              </li>
            ))}
          </ol>
        </InfoBlock>
      }
    />
  );
}
