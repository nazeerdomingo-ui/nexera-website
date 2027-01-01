"use client";

import { useState } from "react";
import { money, pay, type Age } from "@/lib/salary";

export const field = "w-full h-12 rounded-xl border border-line bg-white px-4 text-ink text-lg focus:outline-none focus:border-ocean focus:ring-2 focus:ring-ocean/30";
/* Accepts R25 000, 25,000 and 25000,50: a comma before the last one or two digits means cents */
export const amount = (s: string) => Math.min(Number(s.trim().replace(/,(\d{1,2})$/, ".$1").replace(/[^\d.]/g, "")) || 0, 99_999_999);

export default function SalaryCalculator() {
  const [salary, setSalary] = useState("25000");
  const [bonus, setBonus] = useState("");
  const [age, setAge] = useState<Age>("under65");
  const [people, setPeople] = useState(0);
  const [sdl, setSdl] = useState(false);
  const r = pay(amount(salary), { bonus: amount(bonus), age, medicalPeople: people, sdl });

  const row = (label: string, value: number, strong = false) => (
    <div className={`flex justify-between gap-4 py-2.5 ${strong ? "font-semibold text-ink" : ""}`}><dt>{label}</dt><dd className="tabular-nums whitespace-nowrap">{money(value)}</dd></div>
  );
  return (
    <div className="card grid grid-cols-1 md:grid-cols-2 overflow-hidden">
      <form className="p-6 sm:p-8 flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
        <label className="block"><span className="block font-medium text-ink mb-1.5">Monthly salary before tax (R)</span>
          <input className={field} inputMode="decimal" autoComplete="off" value={salary} onChange={(e) => setSalary(e.target.value)} /></label>
        <label className="block"><span className="block font-medium text-ink mb-1.5">Bonus this month (R), if any</span>
          <input className={field} inputMode="decimal" autoComplete="off" placeholder="0" value={bonus} onChange={(e) => setBonus(e.target.value)} /></label>
        <label className="block"><span className="block font-medium text-ink mb-1.5">Age at the end of February 2027</span>
          <select className={field} value={age} onChange={(e) => setAge(e.target.value as Age)}>
            <option value="under65">Under 65</option><option value="65to74">65 to 74</option><option value="75plus">75 or older</option>
          </select></label>
        <label className="block"><span className="block font-medium text-ink mb-1.5">People on the medical aid</span>
          <select className={field} value={people} onChange={(e) => setPeople(Number(e.target.value))}>
            <option value={0}>No medical aid</option><option value={1}>Employee only</option>
            {[2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n} people</option>)}
          </select></label>
        <label className="flex items-start gap-3"><input type="checkbox" className="mt-1 w-5 h-5 accent-ocean shrink-0" checked={sdl} onChange={(e) => setSdl(e.target.checked)} />
          <span>The employer pays SDL (total salaries above {money(500000, 0)} a year)</span></label>
      </form>
      <div className="bg-sky p-6 sm:p-8" aria-live="polite">
        <p className="font-medium text-ink">Take home pay</p>
        <p className="font-display text-4xl sm:text-5xl font-bold text-ink mb-5 tabular-nums">{money(r.net)}</p>
        <dl className="divide-y divide-line">
          {row("Pay before deductions", r.gross)}
          {row("PAYE", r.paye)}
          {row("UIF from the employee", r.uif)}
          {row("Take home pay", r.net, true)}
        </dl>
        <p className="font-medium text-ink mt-6 mb-1">What it costs the employer</p>
        <dl className="divide-y divide-line">
          {row("UIF from the employer", r.uif)}
          {sdl && row("SDL", r.sdl)}
          {row("Total cost for the month", r.cost, true)}
        </dl>
      </div>
    </div>
  );
}
