"use client";

import { useState } from "react";
import { amount, field } from "@/components/salary-calculator";
import { money, pay, type Age } from "@/lib/salary";

/* Compares a normal month with the month a bonus is paid */
export default function BonusCalculator() {
  const [salary, setSalary] = useState("25000");
  const [bonus, setBonus] = useState("25000");
  const [age, setAge] = useState<Age>("under65");
  const extra = amount(bonus);
  const normal = pay(amount(salary), { age }), month = pay(amount(salary), { bonus: extra, age });
  const tax = month.paye - normal.paye, uif = month.uif - normal.uif;

  const row = (label: string, value: number, strong = false) => (
    <div className={`flex justify-between gap-4 py-2.5 ${strong ? "font-semibold text-ink" : ""}`}><dt>{label}</dt><dd className="tabular-nums whitespace-nowrap">{money(value)}</dd></div>
  );
  return (
    <div className="card grid grid-cols-1 md:grid-cols-2 overflow-hidden my-8">
      <form className="p-6 sm:p-8 flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
        <label className="block"><span className="block font-medium text-ink mb-1.5">Monthly salary before tax (R)</span>
          <input className={field} inputMode="decimal" autoComplete="off" value={salary} onChange={(e) => setSalary(e.target.value)} /></label>
        <label className="block"><span className="block font-medium text-ink mb-1.5">Bonus or 13th cheque (R)</span>
          <input className={field} inputMode="decimal" autoComplete="off" value={bonus} onChange={(e) => setBonus(e.target.value)} /></label>
        <label className="block"><span className="block font-medium text-ink mb-1.5">Age at the end of February 2027</span>
          <select className={field} value={age} onChange={(e) => setAge(e.target.value as Age)}>
            <option value="under65">Under 65</option><option value="65to74">65 to 74</option><option value="75plus">75 or older</option>
          </select></label>
      </form>
      <div className="bg-sky p-6 sm:p-8" aria-live="polite">
        <p className="font-medium text-ink">Your bonus after tax</p>
        <p className="font-display text-4xl sm:text-5xl font-bold text-ink mb-5 tabular-nums">{money(extra - tax - uif)}</p>
        <dl className="divide-y divide-line">
          {row("Bonus", extra)}
          {row("PAYE on the bonus", tax)}
          {row("Extra UIF", uif)}
          {row("Take home pay in a normal month", normal.net)}
          {row("Take home pay in the bonus month", month.net, true)}
        </dl>
      </div>
    </div>
  );
}
