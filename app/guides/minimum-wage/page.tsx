import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { money } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/minimum-wage");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

const rate = 30.23;
const weeks = [["45 hours", 45], ["40 hours", 40], ["27 hours", 27], ["24 hours", 24]] as const;
const history = [["2026", "R30.23"], ["2025", "R28.79"], ["2024", "R27.58"], ["2023", "R25.42"], ["2022", "R23.19"], ["2021", "R21.69"], ["2020", "R20.76"], ["2019", "R20.00"]];

export default function Page() {
  return (
    <GuidePage guide={g} intro="The current rate per hour, day, week and month, and what may change in March 2027." sources={[
      ["Acts Online: National minimum wage gazetted for 1 March 2026", "https://acts.co.za/news/blog/2026/02/national-minimum-wage-adjustments-2026"],
      ["Department of Employment and Labour: Recommendation for the 2027 minimum wage", "https://www.labour.gov.za/national-minimum-wage-commission-recommendation-for-the-2027-minimum-wage"],
      ["Basic Conditions of Employment Act, section 9A: Daily wage payment", "https://www.acts.co.za/basic/bcoe97_9a__daily_wage_payment"],
      ["TimesLIVE: Commission proposes an increase for 2027", "https://www.timeslive.co.za/news/south-africa/2026-12-02-commission-proposes-inflation-plus-1-minimum-wage-increase-for-2027/"],
      ["National Minimum Wage Act 9 of 2018 (PDF)", "https://www.gov.za/sites/default/files/gcis_document/201811/42060gon1303act9of2018.pdf"],
    ]}>
      <p>The national minimum wage in South Africa is <strong>R30.23 for each normal hour worked</strong>, from 1 March 2026. It is the same for domestic workers and farm workers.</p>

      <h2>Minimum wage per day, week and month</h2>
      <GuideTable head={["Hours a week", "Per week", "Per month"]} num={[1, 2]} rows={weeks.map(([label, h]) => [<strong key={label}>{label}</strong>, money(rate * h), money((rate * h * 52) / 12)])} />
      <p>A day of 8 hours is {money(rate * 8)} and a day of 9 hours is {money(rate * 9)}. The month is the week × 52 ÷ 12. These are amounts before UIF.</p>

      <h2>Minimum wage for domestic workers</h2>
      <p>Domestic workers get the same {money(rate)} an hour. For someone who works 8 hours a day:</p>
      <GuideTable head={["Days a week", "Per week", "Per month"]} num={[1, 2]} rows={[1, 2, 3, 5].map((d) => [<strong key={d}>{d === 1 ? "1 day" : `${d} days`}</strong>, money(rate * 8 * d), money((rate * 8 * d * 52) / 12)])} />
      <p>If a person works less than 4 hours on a day, you must still pay for <strong>4 hours</strong>, which is {money(rate * 4)}. This rule covers everyone who earns below the overtime threshold, not only domestic workers. Our free <Link href="/domestic-worker-payslip-template">domestic worker payslip</Link> checks the rate for you.</p>

      <h2>What will the minimum wage be in 2027?</h2>
      <p>It is <strong>not final yet</strong>. In December 2026 the National Minimum Wage Commission proposed an increase of inflation plus 1 percentage point from <strong>1 March 2027</strong>. The public can comment until 11 January 2027, and then the Minister decides.</p>
      <GuideTable head={["If inflation is", "Increase", "New rate about", "Per month, 45 hours a week"]} num={[1, 2, 3]} rows={[3, 4, 5].map((i) => [`${i}%`, `${i + 1}%`, money(rate * (1 + (i + 1) / 100)), money((rate * (1 + (i + 1) / 100) * 45 * 52) / 12)])} />
      <p>These are only examples to help you budget. Until 28 February 2027 the rate stays R30.23.</p>

      <h2>Rates for different workers</h2>
      <GuideTable head={["Worker", "Per hour"]} num={[1]} rows={[["Most workers", "R30.23"], ["Domestic workers", "R30.23"], ["Farm workers", "R30.23"], ["Expanded Public Works Programme", "R16.62"]]} />
      <p>Learners on a registered learnership have their own allowances. Some industries have a bargaining council or sectoral rate that is higher, and then the higher rate applies.</p>

      <h2>What does not count towards the minimum wage?</h2>
      <p>The basic wage alone must reach the minimum. You cannot count:</p>
      <ul>
        <li>transport, tool, food or accommodation allowances</li>
        <li>payment in kind, such as meals or a room</li>
        <li>tips, gifts and bonuses</li>
      </ul>

      <h2>How to check a monthly salary</h2>
      <ol>
        <li>Multiply the basic salary by 12 and divide by 52.</li>
        <li>Divide by the normal hours worked in a week.</li>
        <li>Compare the answer with R30.23.</li>
      </ol>
      <p>Example: {money(5500, 0)} a month for 45 hours a week is {money((5500 * 12) / 52 / 45)} an hour. That is <strong>too low</strong>.</p>

      <h2>Minimum wage since 2019</h2>
      <GuideTable head={["From March (2019: from January)", "Per hour"]} num={[1]} rows={history} />

      <h2>What employers should do now</h2>
      <ul>
        <li>List everyone who earns less than about R33 an hour.</li>
        <li>Budget for an increase from 1 March 2027.</li>
        <li>Remember that <Link href="/guides/overtime-sunday-public-holiday-pay">overtime and Sunday pay</Link> go up with the hourly rate.</li>
        <li>Declare your workers to UIF every month with the <Link href="/guides/ui19-form">UI19</Link>.</li>
      </ul>
    </GuidePage>
  );
}
