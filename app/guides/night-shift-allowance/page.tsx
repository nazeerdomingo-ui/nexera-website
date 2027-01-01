import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { money } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/night-shift-allowance");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

const hour = 40, hours = 45;

export default function Page() {
  return (
    <GuidePage guide={g} intro="What counts as night work, what the employer must pay, and who must arrange transport." sources={[
      ["Basic Conditions of Employment Act, section 17: Night work", "https://www.acts.co.za/basic/bcoe97_17__night_work"],
      ["Basic Conditions of Employment Act, section 6: Who the working hour rules cover", "https://www.acts.co.za/basic/bcoe97_6__application_of_this_chapter"],
      ["DLA Piper: Earnings threshold from 1 May 2026", "https://www.dlapiper.com/en-za/insights/publications/2026/04/bcea-earnings-threshold-and-national-minimum-wage-increase"],
      ["Cliffe Dekker Hofmeyr: Transportation of night workers", "https://www.cliffedekkerhofmeyr.com/en/news/publications/2015/employment/employment-alert-22-june-transportation-of-night-workers-is-it-the-employers-obligation-.html"],
    ]}>
      <p>Night work is work <strong>after 18:00 and before 06:00</strong> the next day. The employee must agree to it and must get a night shift allowance or shorter working hours. The law <strong>does not set an amount or a percentage</strong> for the allowance.</p>

      <h2>How much is night shift allowance in South Africa?</h2>
      <p>There is no fixed rate in the Basic Conditions of Employment Act. Look for the amount in this order:</p>
      <ol>
        <li>the bargaining council agreement or sectoral determination for your industry</li>
        <li>a collective agreement with a trade union</li>
        <li>the employment contract or company policy</li>
      </ol>
      <p>If none of these has an amount, the employer and employee must agree on one. Put it in writing.</p>

      <h2>Night shift allowance example</h2>
      <p>Say an employee earns {money(hour, 0)} an hour, works {hours} hours a week at night, and the contract gives a 10% allowance. The 10% is only an example, not a legal rate.</p>
      <GuideTable head={["Part of the pay", "Calculation", "Amount a week"]} rows={[
        ["Normal pay", `${hours} × ${money(hour, 0)}`, money(hour * hours)],
        ["Night shift allowance", `${hours} × ${money(hour * 0.1, 0)}`, money(hour * 0.1 * hours)],
        ["Total", "", <strong key="t">{money(hour * 1.1 * hours)}</strong>],
      ]} />
      <p>The allowance is part of taxable pay, so PAYE and UIF are worked out on it. Show it on its own line on the payslip.</p>

      <h2>Must the employer provide transport?</h2>
      <p>Transport must be available between home and work at the start and end of the shift. It does not have to be a company vehicle, and the Act does not say that it must be free. But if there is no suitable bus, taxi or other transport at that time, the employer cannot ask the employee to work that shift.</p>

      <h2>Regular work after 23:00</h2>
      <p>Extra rules apply to someone who works more than an hour between 23:00 and 06:00 at least five times a month, or 50 times a year. The employer must:</p>
      <ul>
        <li>explain the health and safety risks of the work</li>
        <li>pay for a medical examination if the employee asks for one</li>
        <li>move the employee to suitable day work if night work makes them ill and a move is practical</li>
      </ul>

      <h2>Who is not covered?</h2>
      <p>The rules on the allowance and transport do not cover:</p>
      <ul>
        <li>people who earn more than R269 600.90 a year</li>
        <li>senior managers</li>
        <li>sales staff who travel to customers and set their own hours</li>
        <li>people who work less than 24 hours a month for the employer</li>
      </ul>
      <p>Their contract can still give them an allowance. The yearly limit has applied since 1 May 2026.</p>

      <h2>Night work during pregnancy</h2>
      <p>During pregnancy and for six months after the birth, the employer must offer suitable other work where practical. The conditions may not be worse than those of the normal job.</p>

      <h2>Is night shift the same as overtime?</h2>
      <p>No. Overtime is work above the normal hours, at any time of day. Someone who works overtime at night can be owed both the overtime rate and the allowance. Sundays and public holidays have their own rates too. See our guide on <Link href="/guides/overtime-sunday-public-holiday-pay">overtime, Sunday and public holiday pay</Link>.</p>

      <h2>For employers</h2>
      <p>Write the allowance into the <Link href="/guides/employment-contract-template">employment contract</Link> and keep a record of the night hours. In <Link href="/payroll-software">NexEra payroll software</Link> you can add the allowance as its own earning, so that it shows on the payslip.</p>
    </GuidePage>
  );
}
