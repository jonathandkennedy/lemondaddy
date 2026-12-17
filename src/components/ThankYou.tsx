"use client";

import { useEffect, useState } from "react";
import { type Lang } from "@/lib/copy";
import { SITE } from "@/lib/site";
import { push } from "@/lib/tracking";
import { CallButton, Footer, Header } from "./Chrome";

const T = {
  en: {
    hi: (n?: string) => (n ? `Thanks, ${n}. We've got it.` : "Thanks. We've got it."),
    body: "A member of our California lemon law team will call you shortly, usually within the hour during the day. Calls come from our office line, so please pick up.",
    while: "While you wait",
    tips: [
      "Find your purchase or lease contract if it's handy. If not, that's fine.",
      "Gather any repair orders, including ones that say \u201ccould not duplicate.\u201d",
      "Keep taking the car in when the problem comes back, and keep every receipt.",
      "Don't trade in, sell or return the car before you talk to us.",
    ],
    call: "Want to talk now?",
  },
  es: {
    hi: (n?: string) => (n ? `Gracias, ${n}. Ya recibimos su información.` : "Gracias. Ya recibimos su información."),
    body: "Alguien de nuestro equipo de ley limón le llamará pronto, normalmente en menos de una hora durante el día. Por favor conteste.",
    while: "Mientras espera",
    tips: [
      "Busque su contrato de compra o lease si lo tiene a la mano.",
      "Junte sus órdenes de reparación, incluso las que dicen \u201cno se pudo duplicar\u201d.",
      "Siga llevando el carro al taller si el problema vuelve, y guarde todos los recibos.",
      "No venda, cambie ni devuelva el carro antes de hablar con nosotros.",
    ],
    call: "¿Quiere hablar ahora?",
  },
};

export default function ThankYou({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [first, setFirst] = useState<string>();
  useEffect(() => {
    try {
      const d = JSON.parse(sessionStorage.getItem("ld_lead") || "{}");
      if (d.first) setFirst(String(d.first).slice(0, 30));
    } catch {}
    // Page view only. The Google Ads conversion fires on the generate_lead event, never here,
    // so reloading this page can't double-count.
    push("thank_you_view", { form_lang: lang });
  }, [lang]);
  return (
    <>
      <Header lang={lang} home={lang === "es" ? "/es/" : "/"} />
      <main className="bg-night text-white">
        <div className="mx-auto max-w-2xl px-4 py-16">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-lemon text-3xl text-ink">✓</div>
          <h1 className="mt-6 font-display text-4xl font-black leading-tight sm:text-5xl">{t.hi(first)}</h1>
          <p className="mt-4 text-lg text-white/85">{t.body}</p>
          <h2 className="mt-10 font-display text-2xl font-extrabold text-lemon">{t.while}</h2>
          <ul className="mt-4 space-y-3 text-lg">
            {t.tips.map((x) => (
              <li key={x} className="flex gap-3">
                <span className="text-lemon">●</span>
                {x}
              </li>
            ))}
          </ul>
          <div className="mt-10 rounded-2xl bg-white/5 p-6">
            <p className="font-bold">{t.call}</p>
            <div className="mt-3">
              <CallButton lang={lang} loc="thank_you" />
            </div>
            <p className="mt-3 text-sm text-white/60">{SITE.email}</p>
          </div>
        </div>
      </main>
      <Footer lang={lang} />
    </>
  );
}
