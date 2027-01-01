"use client";
import { useState } from "react";
import { amount, field } from "@/components/salary-calculator";
import { money } from "@/lib/salary";
import { benefit } from "@/lib/uif";

export default function UifCalculator() {
  const [salary, setSalary] = useState("8000");
  const [months, setMonths] = useState("24");
  const r = benefit(amount(salary), Number(months));

  const row = (label: string, value: string, strong = false) => (
    <div className={`flex justify-between gap-4 py-2.5 ${strong ? "font-semibold text-ink" : ""}`}><dt>{label}</dt><dd className="tabular-nums whitespace-nowrap">{value}</dd></div>
  );
  return (
    <div className="card grid grid-cols-1 md:grid-cols-2 overflow-hidden my-8">
      <form className="p-6 sm:p-8 flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
        <label className="block"><span className="block font-medium text-ink mb-1.5">Monthly salary before tax (R)</span>
          <input className={field} inputMode="decimal" autoComplete="off" value={salary} onChange={(e) => setSalary(e.target.value)} /></label>
        <label className="block"><span className="block font-medium text-ink mb-1.5">Time worked with UIF in the last four years</span>
          <select className={field} value={months} onChange={(e) => setMonths(e.target.value)}>
            <option value="6">6 months</option><option value="12">1 year</option><option value="18">18 months</option>
            <option value="24">2 years</option><option value="36">3 years</option><option value="48">4 years or more</option>
          </select></label>
      </form>
      <div className="bg-sky p-6 sm:p-8" aria-live="polite">
        <p className="font-medium text-ink">Estimated UIF for 30 days</p>
        <p className="font-display text-4xl sm:text-5xl font-bold text-ink mb-5 tabular-nums">{money(r.month)}</p>
        <dl className="divide-y divide-line">
          {row("Share of your salary", `${r.pct.toFixed(1)}%`)}
          {row("For each day", money(r.daily))}
          {row("Days you can claim", String(r.days))}
          {r.days > 238 && row("For 30 days after day 238", money(r.lateMonth))}
          {row("Total if you claim every day", money(r.total), true)}
        </dl>
      </div>
    </div>
  );
}
