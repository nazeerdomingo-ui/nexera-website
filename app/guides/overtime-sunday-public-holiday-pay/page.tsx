import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { money } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/overtime-sunday-public-holiday-pay");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

const salary = 20000;
const hourly = (hours: number) => (salary * 12) / (52 * hours);
const h = hourly(45), day = h * 9;
const cent = (n: number) => Math.round(n * 100) / 100;
const holidays = [
  ["Friday 1 January", "New Year's Day"], ["Sunday 21 March", "Human Rights Day"], ["Monday 22 March", "Public holiday, as the 21st is a Sunday"],
  ["Friday 26 March", "Good Friday"], ["Monday 29 March", "Family Day"], ["Tuesday 27 April", "Freedom Day"], ["Saturday 1 May", "Workers' Day"],
  ["Wednesday 16 June", "Youth Day"], ["Monday 9 August", "National Women's Day"], ["Friday 24 September", "Heritage Day"],
  ["Thursday 16 December", "Day of Reconciliation"], ["Saturday 25 December", "Christmas Day"], ["Sunday 26 December", "Day of Goodwill"], ["Monday 27 December", "Public holiday, as the 26th is a Sunday"],
];

export default function Page() {
  return (
    <GuidePage guide={g} intro="The rates in the law, how to get the hourly rate, and examples you can copy." sources={[
      ["Basic Conditions of Employment Act 75 of 1997, sections 10, 16 and 18 (PDF)", "https://www.gov.za/sites/default/files/gcis_document/201409/a75-97.pdf"],
      ["Western Cape Government: The Basic Conditions of Employment Act", "https://www.westerncape.gov.za/basic-conditions-employment-act"],
      ["CMS: Earnings threshold from 1 May 2026", "https://cms.law/en/int/legal-updates/raising-the-bar-unpacking-the-bcea-s-latest-wage-adjustment"],
    ]}>
      <p>Overtime is paid at <strong>1.5 times</strong> the normal hourly rate. Sunday work is paid at <strong>double</strong>, or 1.5 times if the person normally works on Sundays. Work on a public holiday that falls on a normal working day is paid at <strong>double</strong>.</p>

      <h2>Pay rates at a glance</h2>
      <GuideTable head={["When", "Pay"]} rows={[
        ["Overtime, Monday to Saturday", "1.5 times the hourly rate"],
        ["Sunday, not a normal working day", "2 times the hourly rate"],
        ["Sunday, normally worked", "1.5 times the hourly rate"],
        ["Public holiday on a normal working day, not worked", "Normal pay for the day"],
        ["Public holiday on a normal working day, worked", "At least 2 times normal pay for the day"],
        ["Public holiday on a day off, worked", "A normal day of pay plus pay for the hours worked"],
      ]} />

      <h2>How to calculate the hourly rate from a monthly salary</h2>
      <p>Multiply the salary by 12, divide by 52, then divide by the normal hours in a week. On {money(salary, 0)} a month:</p>
      <GuideTable head={["Normal week", "Hourly rate", "Overtime rate (1.5)", "Double rate (2)"]} num={[1, 2, 3]} rows={[45, 40].map((w) => [`${w} hours`, money(hourly(w)), money(hourly(w) * 1.5), money(hourly(w) * 2)])} />
      <p>Count only normal hours. Do not include the lunch break if it is not paid.</p>

      <h2>How to calculate overtime pay</h2>
      <p>Multiply the hours by the right rate. These examples use {money(salary, 0)} a month and a week of 45 hours, 9 hours a day from Monday to Friday.</p>
      <ul>
        <li><strong>6 hours of overtime:</strong> 6 × {money(h * 1.5)} = {money(6 * cent(h * 1.5))}</li>
        <li><strong>5 hours on a Sunday, not normally worked:</strong> 5 × {money(h * 2)} = {money(5 * cent(h * 2))}</li>
        <li><strong>A full public holiday worked on a Wednesday:</strong> the day is already in the salary, so add one more day: 9 × {money(h)} = {money(9 * cent(h))}</li>
      </ul>
      <p>If someone works only a short time on a Sunday, they must still get at least one normal day of pay. Here that is about {money(day)}.</p>

      <h2>What is the overtime rate for a Saturday?</h2>
      <p>Saturday has no special rate in the Act. If the hours are on top of the normal week, they are overtime at <strong>1.5 times</strong>. If Saturday is part of the normal week, the normal rate applies. A normal week is at most 45 hours.</p>

      <h2>Earnings threshold 2026: who does not get overtime by law?</h2>
      <p>The overtime and Sunday rules do not cover:</p>
      <ul>
        <li>people who earn more than <strong>{money(269600.9)} a year</strong>, which is about {money(22466.74)} a month (from 1 May 2026)</li>
        <li>senior managers</li>
        <li>sales staff who travel to customers and set their own hours</li>
        <li>people who work less than 24 hours a month for the employer</li>
      </ul>
      <p>Their contract decides what they are paid. A bargaining council agreement can also set different rates for an industry, so check if one covers your business.</p>

      <h2>Limits on overtime</h2>
      <ul>
        <li>Overtime must be agreed. An employer cannot simply demand it.</li>
        <li>The limit is 10 hours of overtime a week, and 12 hours of work in total a day.</li>
        <li>Work on a public holiday must also be agreed.</li>
      </ul>

      <h2>Can you give time off instead?</h2>
      <p>Yes, if you both agree. For each hour of overtime you can give 90 minutes of paid time off. Or pay the normal rate for the hour and add 30 minutes of paid time off.</p>

      <h2>Public holidays in 2027</h2>
      <GuideTable head={["Date", "Holiday"]} rows={holidays} />
      <p>When a public holiday falls on a Sunday, the Monday is a public holiday too. When it falls on a Saturday, it does not move. Government can also add a day, for example for an election.</p>

      <h2>Is overtime taxed?</h2>
      <p>Yes. Overtime is added to the salary and PAYE is worked out on the total. There is no special overtime tax, but a higher total can move part of the pay into a higher tax row. You can test it with the <Link href="/salary-calculator">salary calculator</Link>.</p>
    </GuidePage>
  );
}
