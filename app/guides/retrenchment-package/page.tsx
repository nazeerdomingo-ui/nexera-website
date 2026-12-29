import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { money } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/retrenchment-package");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

const cent = (n: number) => Math.round(n * 100) / 100;
const salary = 20000, week = cent((salary * 12) / 52), day = cent(salary / 21.67);
const severance = week * 6, notice = week * 4, leave = day * 8;

export default function Page() {
  return (
    <GuidePage guide={g} intro="What the law says must be paid, a worked example, and how the tax works." sources={[
      ["Basic Conditions of Employment Act 75 of 1997, sections 35 to 41 (PDF)", "https://www.gov.za/sites/default/files/gcis_document/201409/a75-97.pdf"],
      ["SARS: Retirement lump sum and severance benefits", "https://www.sars.gov.za/tax-rates/income-tax/retirement-lump-sum-benefits/"],
      ["Government Gazette 23732: Sectoral Determination 7, Domestic Worker Sector (PDF)", "https://www.gov.za/sites/default/files/gcis_document/201409/237320.pdf"],
      ["Bowmans: Mutual separation agreements and UIF", "https://bowmanslaw.com/insights/south-africa-labour-court-warns-that-mutual-separation-agreements-should-not-be-dressed-up-as-dismissals/"],
      ["Department of Employment and Labour: Labour law amendment bills, February 2026", "https://www.labour.gov.za/labour-law-amendment-bills-and-notice-published-by-the-department-benefitting-employees-and-workers"],
    ]}>
      <p>A retrenched employee must get at least <strong>one week of pay for each completed year of service</strong>. This is called severance pay. On top of it comes notice pay, leave that was not taken, and normal pay up to the last day.</p>

      <h2>What is in a retrenchment package?</h2>
      <GuideTable head={["Payment", "Minimum by law"]} rows={[
        [<strong key="a">Severance</strong>, "1 week of pay for each completed year"],
        [<strong key="b">Notice</strong>, "1, 2 or 4 weeks, worked or paid"],
        [<strong key="c">Leave</strong>, "All annual leave earned and not taken"],
        [<strong key="d">Salary</strong>, "Pay up to the last working day"],
        [<strong key="e">Bonus</strong>, "Only if the contract or policy promises it"],
      ]} />
      <p>A contract, company policy or union agreement can give more. Many employers also offer more to reach an agreement.</p>

      <h2>Worked example</h2>
      <p>Lerato earns {money(salary, 0)} a month and is retrenched after 6 years and 8 months. She does not work her notice and has 8 days of leave left. Only the 6 completed years count.</p>
      <GuideTable head={["Step", "Amount"]} num={[1]} rows={[
        [`One week: ${money(salary, 0)} × 12 ÷ 52`, money(week)],
        ["Severance: 6 weeks", money(severance)],
        ["Notice: 4 weeks", money(notice)],
        [`Leave: 8 days × ${money(day)}`, money(leave)],
        [<strong key="t">Total before tax</strong>, <strong key="u">{money(severance + notice + leave)}</strong>],
      ]} />
      <p>See how to work out <Link href="/guides/notice-period">notice pay</Link> and <Link href="/guides/annual-leave-and-leave-pay">leave pay</Link>.</p>

      <h2>Severance pay by years of service</h2>
      <p>The formula is <strong>monthly salary × 12 ÷ 52 × completed years</strong>. These are the minimum amounts before notice and leave pay:</p>
      <GuideTable head={["Monthly salary", "2 years", "5 years", "10 years"]} num={[1, 2, 3]} rows={[10000, 15000, 20000, 30000].map((m) => [<strong key={m}>{money(m, 0)}</strong>, ...[2, 5, 10].map((y) => money(cent((m * 12) / 52) * y))])} />
      <p>Domestic workers who are retrenched also get at least one week for each completed year.</p>

      <h2>How is severance pay taxed?</h2>
      <p>Real severance pay has its own tax table. The first {money(550000, 0)} is tax free, but this limit is for your whole life. It is shared with lump sums you have already taken from pension or retirement funds.</p>
      <GuideTable head={["Total lump sums", "Tax"]} rows={[
        ["R0 to R550 000", "0%"],
        ["R550 001 to R770 000", "18% above R550 000"],
        ["R770 001 to R1 155 000", "R39 600 + 27% above R770 000"],
        ["R1 155 001 and more", "R143 550 + 36% above R1 155 000"],
      ]} />
      <p>Example: with no earlier lump sums, severance of {money(650000, 0)} is taxed at 18% on {money(100000, 0)}. The tax is {money(18000, 0)}.</p>
      <div className="note">Notice pay, leave pay and bonuses do not get this lower tax. They are taxed like normal salary.</div>

      <h2>Employers: get a tax directive first</h2>
      <p>Before you pay severance, ask SARS for a tax directive. It tells you exactly how much tax to deduct. Severance goes under code 3901 on the <Link href="/guides/irp5-codes">IRP5</Link>.</p>

      <h2>Will severance go up to two weeks a year?</h2>
      <p>It has been proposed. In February 2026 the Department of Employment and Labour published a draft law that raises the minimum from one week to two weeks for each year. We found no sign that it had become law when we checked, so <strong>the minimum is still one week</strong>.</p>

      <h2>When is severance not due?</h2>
      <ul>
        <li>The employee resigned, or was dismissed for misconduct or poor work.</li>
        <li>A fixed contract came to its normal end. Some longer fixed contracts are treated differently, so check first.</li>
        <li>The employee unreasonably refused another job the employer offered.</li>
      </ul>

      <h2>What is a voluntary severance package?</h2>
      <p>The employer offers a package and employees choose if they want to take it. It is often better than the legal minimum, because the person agrees to go.</p>
      <p>Be careful with UIF. A retrenched person can claim, but <strong>do not assume that you can claim after a voluntary package</strong>. It has its own code on the UI19, and the Fund may refuse. Ask the UIF on 0800 030 007 before you sign.</p>

      <h2>The retrenchment process, step by step</h2>
      <ol>
        <li>Give written notice that you are thinking about retrenchments, and why.</li>
        <li>Consult the affected employees or their union before you decide. Look for other options together.</li>
        <li>Agree on a fair way to select people.</li>
        <li>Give notice, get the tax directive and pay the package.</li>
        <li>Give a certificate of service and a <Link href="/guides/ui19-form">UI19</Link> with code 11, so that the person can claim UIF.</li>
      </ol>
      <p>If these steps are skipped, the retrenchment can be unfair even if the payment is right. Get labour law advice before you start.</p>
    </GuidePage>
  );
}
