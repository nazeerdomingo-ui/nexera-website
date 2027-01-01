import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { money, pay } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/travel-allowance-and-logbook");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

/* SARS cost scale for the 2027 tax year: value of the car, fixed cost in rand, fuel and maintenance in cents per km */
const scale: [string, number, number, number][] = [
  ["Up to R115 000", 38344, 132.9, 49.1],
  ["R115 001 to R230 000", 68487, 148.4, 61.4],
  ["R230 001 to R345 000", 98689, 161.2, 67.8],
  ["R345 001 to R460 000", 125393, 173.4, 74.0],
  ["R460 001 to R575 000", 152097, 185.5, 86.9],
  ["R575 001 to R690 000", 180078, 212.8, 102.0],
  ["R690 001 to R805 000", 208106, 216.5, 114.5],
  ["R805 001 to R920 000", 237679, 220.1, 126.1],
  ["More than R920 000", 237679, 220.1, 126.9],
];
const [, fixed, fuel, upkeep] = scale[2];
const total = 30000, business = 12000, allowance = 6000;
const fixedKm = fixed / total, rate = fixedKm + fuel / 100 + upkeep / 100, claim = rate * business;
const extra = (share: number) => pay(25000 + allowance * share).paye - pay(25000).paye;

export default function Page() {
  return (
    <GuidePage guide={g} intro="How a travel allowance is taxed, what SARS wants to see in your logbook, and how to work out your claim." sources={[
      ["SARS: Rate per kilometre schedule, 2027 tax year (PDF)", "https://www.sars.gov.za/wp-content/uploads/Docs/PAYE/Tables/tables2026/PAYE-GEN-01-G03-A01-Rate-per-Kilometre-Schedule-External-Annexure.pdf"],
      ["SARS: Guide for employers in respect of allowances (PDF)", "https://www.sars.gov.za/wp-content/uploads/Ops/Guides/PAYE-GEN-01-G03-Guide-for-Employers-in-respect-of-Allowances-External-Guide.pdf"],
      ["SARS: Travel logbook", "https://www.sars.gov.za/types-of-tax/personal-income-tax/travel-e-log-book/"],
    ]}>
      <p>The SARS travel rate is <strong>R4.95 per kilometre</strong> from 1 March 2026 to 28 February 2027. An employer can pay back business trips at up to this rate with no tax. A fixed monthly travel allowance is different: normally <strong>80% of it is taxed</strong> every month, and you claim your business trips back in your tax return with a logbook.</p>

      <h2>Travel allowance or money per kilometre?</h2>
      <GuideTable head={["How you are paid", "PAYE each month", "IRP5 code"]} rows={[
        ["Fixed travel allowance", "On 80% of it", "3701"],
        ["Fixed allowance, and at least 80% of your driving is for work", "On 20% of it", "3701"],
        ["Per business kilometre, up to R4.95, and no other travel money", "None", "3703"],
        ["Per business kilometre, up to R4.95, with a fixed allowance too", "None on this part", "3702"],
        ["Per business kilometre, above R4.95", "On the part above R4.95", "3702 and 3722"],
      ]} />
      <p>Example: you drive 1 000 km for work and are paid R5.95 a kilometre. R4 950 is free of PAYE and R1 000 is taxed. For all the other codes, see our <Link href="/guides/irp5-codes">IRP5 codes guide</Link>.</p>

      <h2>How much tax comes off a travel allowance?</h2>
      <p>This is for someone under 65 with a salary of R25 000 and a travel allowance of {money(allowance, 0)} a month.</p>
      <GuideTable num={[1, 2]} head={["", "Part that is taxed", "Extra PAYE a month"]} rows={[
        ["Normal case, 80%", money(allowance * 0.8, 0), money(extra(0.8))],
        ["Mostly for work, 20%", money(allowance * 0.2, 0), money(extra(0.2))],
      ]} />
      <p>The employer may only use 20% if it is satisfied that at least 80% of the driving for the year will be for work. Keep proof, such as the logbook.</p>

      <h2>What must be in a logbook?</h2>
      <p>SARS wants these four things for every business trip:</p>
      <ul>
        <li>the date</li>
        <li>the kilometres</li>
        <li>where you started and where you went</li>
        <li>the reason for the trip</li>
      </ul>
      <p>Also write down the odometer reading on <strong>1 March</strong> and on <strong>the last day of February</strong>. Private trips do not have to be listed. Keep a separate logbook for each car, and keep them for at least five years after you send in your tax return.</p>
      <GuideTable num={[3]} head={["Date", "From and to", "Reason", "Km"]} rows={[
        ["4 March 2026", "Office to Bellville and back", "Meeting with a client", "42"],
        ["9 March 2026", "Office to Paarl and back", "Delivery", "118"],
      ]} />
      <p>SARS has a free logbook for Excel on its <a href="https://www.sars.gov.za/types-of-tax/personal-income-tax/travel-e-log-book/">travel logbook page</a>. Choose the one for 2026 to 2027.</p>
      <div className="note">No logbook means no claim. Driving between your home and your normal place of work is private and does not count.</div>

      <h2>SARS travel table for 2027</h2>
      <p>You use this table when you claim against a fixed travel allowance.</p>
      <GuideTable num={[1, 2, 3]} head={["Price of the car with VAT", "Fixed cost a year", "Fuel per km", "Maintenance per km"]} rows={scale.map(([car, f, p, m]) => [car, money(f, 0), money(p / 100, 3), money(m / 100, 3)])} />

      <h2>How to work out your travel claim</h2>
      <p>This example is a car that cost R300 000. It drove {total.toLocaleString("en-US").replace(",", "\u00a0")} km in the year, of which {business.toLocaleString("en-US").replace(",", "\u00a0")} km were for work. You paid for all the fuel and services.</p>
      <ol>
        <li><strong>Fixed cost per km.</strong> {money(fixed, 0)} ÷ 30 000 km = {money(fixedKm)}.</li>
        <li><strong>Add fuel and maintenance.</strong> {money(fixedKm)} + {money(fuel / 100)} + {money(upkeep / 100)} = {money(rate)} a kilometre.</li>
        <li><strong>Multiply by your business kilometres.</strong> The claim is about <strong>{money(claim, 0)}</strong>.</li>
      </ol>
      <p>With an allowance of {money(allowance * 12, 0)} for the year, only {money(allowance * 12 - claim, 0)} of it is taxed in the end. You cannot claim more than the allowance you received.</p>
      <p>Leave out the fuel part if the employer pays for fuel, and the maintenance part if you have a maintenance plan. If you used the car for work for only part of the year, the fixed cost is made smaller. You may also claim your real costs, if you kept every slip.</p>

      <h2>Can I claim travel without an allowance?</h2>
      <p>Most employees cannot. The claim is made against a travel allowance, so ask your employer about one before the tax year starts if you drive a lot for work.</p>

      <h2>For employers</h2>
      <ul>
        <li>Show the allowance on its own line on the payslip.</li>
        <li>Put the full allowance on the IRP5, not only the 80%.</li>
        <li>A petrol card or garage card is treated like a travel allowance. It goes under code 3701 and PAYE comes off.</li>
      </ul>
      <p>In <Link href="/payroll-software">NexEra payroll software</Link> you choose 80% or 20% and the PAYE is worked out for you.</p>
    </GuidePage>
  );
}
