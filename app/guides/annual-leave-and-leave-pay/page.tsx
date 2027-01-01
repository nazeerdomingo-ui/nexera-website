import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { money } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/annual-leave-and-leave-pay");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

const salary = 20000;
const cent = (n: number) => Math.round(n * 100) / 100;
const day5 = cent(salary / 21.67), day6 = cent(salary / 26);

export default function Page() {
  return (
    <GuidePage guide={g} intro="How many days the law gives, who decides when they are taken, and what to pay out at the end." sources={[
      ["Basic Conditions of Employment Act 75 of 1997, sections 20, 21 and 40 (PDF)", "https://www.gov.za/sites/default/files/gcis_document/201409/a75-97.pdf"],
      ["Western Cape Government: The Basic Conditions of Employment Act", "https://www.westerncape.gov.za/basic-conditions-employment-act"],
      ["SARS: Guide for codes applicable to employees tax certificates 2027 (PDF)", "https://www.sars.gov.za/wp-content/uploads/Ops/Guides/PAYE-AE-06-G06-Guide-for-Codes-Applicable-to-Employees-Tax-Certificates-2027-External-Guide.pdf"],
    ]}>
      <p>The law gives at least <strong>21 days in a row of paid annual leave a year</strong>. That is <strong>15 working days</strong> for someone who works 5 days a week, or 18 for someone who works 6 days. When the person leaves, leave that was earned but not taken must be paid out.</p>

      <h2>How many leave days per month and per year?</h2>
      <GuideTable head={["Work week", "Days a year", "Days a month"]} num={[1, 2]} rows={[["5 days", "15", "1.25"], ["6 days", "18", "1.5"]]} />
      <p>You can also agree on 1 day for every 17 days worked, or 1 hour for every 17 hours worked. The hour rule is handy for people whose hours change. Someone who worked 85 hours has earned 5 hours of leave.</p>
      <p>Many contracts give more than 15 days. Then the contract decides, and it should say what happens to the extra days.</p>

      <p>Domestic workers get the same: three weeks a year. Give them a <Link href="/domestic-worker-payslip-template">payslip</Link> that shows the days left.</p>

      <h2>Can an employer refuse or cancel leave?</h2>
      <p>The dates must suit both sides. If you cannot agree, <strong>the employer decides when leave is taken</strong>, under section 20 of the Act. So an employer can say no to certain dates, but must allow the leave within 6 months after the end of the leave year. While a person is on annual leave, the employer may not make them work.</p>

      <h2>Can an employer force you to take leave?</h2>
      <p>Often, yes. If there is no agreement, the employer can choose the dates, for example a shutdown in December. Tell staff early, and put the shutdown in the contract. These limits apply:</p>
      <ul>
        <li>Annual leave cannot be forced during the notice period, <Link href="/guides/sick-leave">sick leave</Link> or <Link href="/guides/parental-and-maternity-leave">maternity leave</Link>.</li>
        <li>Public holidays inside the shutdown do not count as leave days.</li>
        <li>If someone does not have enough days, agree in writing how the rest will be handled.</li>
      </ul>

      <h2>How to calculate leave pay when someone resigns</h2>
      <ol>
        <li><strong>Count the days owed.</strong> Days earned less days taken.</li>
        <li><strong>Get the pay for one day.</strong> For 5 days a week, divide the monthly salary by 21.67. For 6 days a week, divide by 26.</li>
        <li><strong>Multiply the two.</strong></li>
      </ol>
      <p>Why 21.67? There are 260 working days in 52 weeks of 5 days, and 260 ÷ 12 = 21.67.</p>

      <h2>Worked example</h2>
      <p>Sipho earns {money(salary, 0)} a month, works 5 days a week and leaves after 8 months of the leave year. He took 4 days.</p>
      <GuideTable head={["Step", "Result"]} num={[1]} rows={[
        ["Leave earned: 8 × 1.25", "10 days"],
        ["Leave taken", "4 days"],
        ["Leave owed", "6 days"],
        [`Pay for one day: ${money(salary, 0)} ÷ 21.67`, money(day5)],
        [<strong key="t">Leave payout: 6 × {money(day5)}</strong>, <strong key="u">{money(6 * day5)}</strong>],
      ]} />
      <p>On a week of 6 days, one day would be {money(salary, 0)} ÷ 26 = {money(day6)}. If pay goes up and down, use the average of the last 13 weeks.</p>

      <h2>Can an employee ask for cash instead of leave?</h2>
      <p>Not for the leave the law gives. It can only be paid out when the job ends. The rest of the time the person must take the days off. Extra days from the contract can be paid out if the contract allows it.</p>

      <h2>When must leave be taken?</h2>
      <p>The employer must allow it within 6 months after the end of the leave year. Leave cannot be taken during the <Link href="/guides/notice-period">notice period</Link>, and it cannot be used up by days when the person was sick. If a public holiday falls inside the leave on a normal working day, add an extra day of leave.</p>

      <h2>What if the person worked for 4 months or less?</h2>
      <p>The rule about paying out leave for part of a year applies only after 4 months in the job. Many employers pay it anyway, so check the contract.</p>

      <h2>Is a leave payout taxed?</h2>
      <p>Yes. SARS treats leave paid out as an annual payment, the same as a bonus. It goes under code 3605 on the <Link href="/guides/irp5-codes">IRP5</Link>. Add it once to the yearly income to work out the PAYE. Do not multiply it by 12.</p>
      <p>You can use the bonus box in the <Link href="/salary-calculator">salary calculator</Link> to see the tax.</p>
      <div className="note">These rules do not cover people who work less than 24 hours a month for the employer.</div>
    </GuidePage>
  );
}
