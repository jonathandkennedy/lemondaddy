import type { Metadata } from "next";
import InfoBlock from "@/components/InfoBlock";
import LandingPage from "@/components/LandingPage";

export const metadata: Metadata = { title: "¿Su carro de lease es un limón? | Lemon Daddy" };

export default function Page() {
  return (
    <LandingPage
      lang="es"
      page="es:arrendados"
      geo="california"
      eyebrow="Carros en lease"
      h1="¿Su carro de lease es un limón? Tiene los mismos derechos."
      sub="La ley limón de California cubre los leases. Si no pueden arreglar su carro, el fabricante puede tener que terminar el lease y devolverle lo que pagó."
      lead={
        <InfoBlock title="Lo que puede recibir">
          <ul className="list-disc space-y-2 pl-6">
            <li>El lease terminado sin deber nada más</li>
            <li>Su enganche y pagos mensuales devueltos, menos un descuento por uso</li>
            <li>O un vehículo de reemplazo comparable</li>
            <li>Honorarios pagados por el fabricante si gana</li>
          </ul>
          <p>No devuelva el carro ni deje que termine el lease antes de hablar con un abogado.</p>
        </InfoBlock>
      }
    />
  );
}
