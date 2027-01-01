"use client";

import { useState } from "react";
import { amount, field } from "@/components/salary-calculator";
import { money, pay, type Age } from "@/lib/salary";

/* The tax a two pot withdrawal adds to the year. SARS works it out the same way as tax on a bonus. */
export default function TwoPotCalculator() {
  const [salary, setSalary] = useState("25000");
  const [out, setOut] = useState("30000");
  const [age, setAge] = useState<Age>("under65");
  const taken = amount(out);
  const tax = pay(amount(salary), { bonus: taken, age }).paye - pay(amount(salary), { age }).paye;

  const row = (label: string, value: string, strong = false) => (
    <div className={`flex justify-between gap-4 py-2.5 ${strong ? "font-semibold text-ink" : ""}`}><dt>{label}</dt><dd className="tabular-nums whitespace-nowrap">{value}</dd></div>
  );
  return (
    <div className="card grid grid-cols-1 md:grid-cols-2 overflow-hidden my-8">
      <form className="p-6 sm:p-8 flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
        <label className="block"><span className="block font-medium text-ink mb-1.5">Monthly salary before tax (R)</span>
          <input className={field} inputMode="decimal" autoComplete="off" value={salary} onChange={(e) => setSalary(e.target.value)} /></label>
        <label className="block"><span className="block font-medium text-ink mb-1.5">Amount you want to take out (R)</span>
          <input className={field} inputMode="decimal" autoComplete="off" value={out} onChange={(e) => setOut(e.target.value)} /></label>
        <label className="block"><span className="block font-medium text-ink mb-1.5">Age at the end of February 2027</span>
          <select className={field} value={age} onChange={(e) => setAge(e.target.value as Age)}>
            <option value="under65">Under 65</option><option value="65to74">65 to 74</option><option value="75plus">75 or older</option>
          </select></label>
      </form>
      <div className="bg-sky p-6 sm:p-8" aria-live="polite">
        <p className="font-medium text-ink">You get about</p>
        <p className="font-display text-4xl sm:text-5xl font-bold text-ink mb-5 tabular-nums">{money(taken - tax)}</p>
        <dl className="divide-y divide-line">
          {row("Withdrawal", money(taken))}
          {row("Tax", money(tax))}
          {row("Tax as a share of the withdrawal", taken ? `${Math.round((tax / taken) * 1000) / 10}%` : "0%", true)}
        </dl>
        {taken > 0 && taken < 2000 && <p className="mt-4 font-medium text-ink">The smallest withdrawal is R2 000.</p>}
      </div>
    </div>
  );
}
