"use client";

import { useMemo, useState } from "react";
import { push } from "@/lib/tracking";

const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const num = (s: string) => Number(s.replace(/[^\d.]/g, "")) || 0;

const FIELDS = [
  { k: "price", label: "Vehicle price (cash price on your contract)", ph: "45,000" },
  { k: "taxes", label: "Sales tax, registration and fees", ph: "4,500" },
  { k: "finance", label: "Finance charges paid so far", ph: "2,100" },
  { k: "costs", label: "Out-of-pocket costs (towing, rentals, repairs)", ph: "300" },
  { k: "miles", label: "Miles on the car at the first repair for the problem", ph: "6,000" },
] as const;

type K = (typeof FIELDS)[number]["k"];

export default function BuybackCalculator() {
  const [v, setV] = useState<Record<K, string>>({ price: "", taxes: "", finance: "", costs: "", miles: "" });
  const [touched, setTouched] = useState(false);
  const r = useMemo(() => {
    const price = num(v.price);
    const offset = Math.min(price, (num(v.miles) / 120000) * price);
    const total = Math.max(0, price + num(v.taxes) + num(v.finance) + num(v.costs) - offset);
    return { price, offset, total };
  }, [v]);

  return (
    <section className="bg-white py-14 text-ink" id="calculator">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-plum">Buyback calculator</p>
          <h2 className="mt-2 font-display text-3xl font-black leading-tight sm:text-4xl">Estimate what a buyback could pay</h2>
          <p className="mt-3 text-ink/80">Use the numbers from your purchase or lease contract. Leases are calculated differently, so an attorney will check those for you.</p>
          <div className="mt-6 space-y-3">
            {FIELDS.map((f) => (
              <label key={f.k} className="block">
                <span className="text-sm font-semibold">{f.label}</span>
                <input
                  inputMode="decimal"
                  className="field mt-1"
                  placeholder={f.ph}
                  value={v[f.k]}
                  onChange={(e) => {
                    setV({ ...v, [f.k]: e.target.value });
                    if (!touched) {
                      setTouched(true);
                      push("calculator_start");
                    }
                  }}
                />
              </label>
            ))}
          </div>
        </div>
        <div className="self-start rounded-2xl bg-night p-6 text-white md:sticky md:top-24">
          <dl className="space-y-2 text-white/85">
            <div className="flex justify-between"><dt>Vehicle price</dt><dd>{money(r.price)}</dd></div>
            <div className="flex justify-between"><dt>Taxes and fees</dt><dd>+ {money(num(v.taxes))}</dd></div>
            <div className="flex justify-between"><dt>Finance charges paid</dt><dd>+ {money(num(v.finance))}</dd></div>
            <div className="flex justify-between"><dt>Out-of-pocket costs</dt><dd>+ {money(num(v.costs))}</dd></div>
            <div className="flex justify-between"><dt>Usage offset</dt><dd>− {money(r.offset)}</dd></div>
          </dl>
          <div className="mt-4 border-t border-white/20 pt-4">
            <div className="text-sm font-bold uppercase tracking-wider text-lemon">Estimated buyback</div>
            <div className="font-display text-5xl font-black text-lemon">{money(r.total)}</div>
          </div>
          <p className="mt-4 text-xs text-white/60">
            Usage offset = miles before the first repair ÷ 120,000 × vehicle price. An estimate only, not legal advice or a guaranteed result. If you financed, part of the refund pays off your lender. Attorney fees are paid by the manufacturer separately when you win (Cal. Civ. Code § 1794(d)).
          </p>
          <a href="#free-case-review" className="btn-lemon mt-5 w-full" onClick={() => push("calculator_cta")}>
            Have an attorney check my numbers
          </a>
        </div>
      </div>
    </section>
  );
}
