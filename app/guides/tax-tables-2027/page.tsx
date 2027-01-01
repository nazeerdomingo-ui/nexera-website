import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { money, pay } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/tax-tables-2027");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

/* Last year's table (1 March 2025 to 28 February 2026), only used for the comparison */
const old: [number, number, number][] = [[0, 0, 0.18], [237100, 42678, 0.26], [370500, 77362, 0.31], [512800, 121475, 0.36], [673000, 179147, 0.39], [857900, 251258, 0.41], [1817000, 644489, 0.45]];
const lastYear = (salary: number) => {
  const [above, base, rate] = old.findLast(([a]) => salary * 12 > a)!;
  return Math.max(0, base + (salary * 12 - above) * rate - 17235) / 12;
};
const row = (salary: number) => {
  const now = pay(salary).paye;
  return [<strong key="s">{money(salary, 0)}</strong>, money(now), `${((now / salary) * 100).toFixed(1)}%`, money(lastYear(salary) - now)];
};

export default function Page() {
  return (
    <GuidePage guide={g} intro="The SARS tables for 1 March 2026 to 28 February 2027, with the PAYE already worked out for common salaries." sources={[
      ["SARS: Rates of tax for individuals", "https://www.sars.gov.za/tax-rates/income-tax/rates-of-tax-for-individuals/"],
      ["SARS: Medical tax credit rates", "https://www.sars.gov.za/tax-rates/medical-tax-credit-rates/"],
      ["SARS: Retirement lump sum benefits and severance benefits", "https://www.sars.gov.za/tax-rates/income-tax/retirement-lump-sum-benefits/"],
    ]}>
      <p>For the 2027 tax year, income tax in South Africa starts at <strong>18%</strong> and goes up to <strong>45%</strong>. If you are under 65 you pay no tax on the first <strong>R99 000 a year, or R8 250 a month</strong>. The 2027 tax year runs from 1 March 2026 to 28 February 2027, so it is also written as 2026/27.</p>

      <h2>SARS tax brackets for 2027</h2>
      <GuideTable head={["Taxable income for the year", "Same as a month", "Tax for the year"]} rows={[
        ["R0 to R245 100", "Up to R20 425", "18% of income"],
        ["R245 101 to R383 100", "Up to R31 925", "R44 118 + 26% above R245 100"],
        ["R383 101 to R530 200", "Up to R44 183", "R79 998 + 31% above R383 100"],
        ["R530 201 to R695 800", "Up to R57 983", "R125 599 + 36% above R530 200"],
        ["R695 801 to R887 000", "Up to R73 917", "R185 215 + 39% above R695 800"],
        ["R887 001 to R1 878 600", "Up to R156 550", "R259 783 + 41% above R887 000"],
        ["R1 878 601 and more", "More than R156 550", "R666 339 + 45% above R1 878 600"],
      ]} />
      <p>Take the rebate below off the answer. What is left is your tax for the year.</p>

      <h2>Tax rebates and the tax threshold</h2>
      <GuideTable num={[1, 2, 3]} head={["Age at the end of February 2027", "Rebate for the year", "No tax up to, a year", "No tax up to, a month"]} rows={[
        ["Under 65", "R17 820", "R99 000", "R8 250"],
        ["65 to 74", "R27 585", "R153 250", "R12 771"],
        ["75 or older", "R30 834", "R171 300", "R14 275"],
      ]} />

      <h2>PAYE table by monthly salary</h2>
      <p>This is the PAYE for someone under 65 who works the whole year and has no medical aid or pension.</p>
      <GuideTable num={[0, 1, 2, 3]} head={["Monthly salary", "PAYE a month", "Share of salary", "Less than last year"]} rows={[10000, 12500, 15000, 18000, 20000, 25000, 30000, 35000, 40000, 50000, 60000, 80000, 100000].map(row)} />
      <p>For any other salary, use our free <Link href="/salary-calculator">salary calculator</Link>. It also takes off UIF and adds the medical aid credit.</p>

      <h2>Which tax bracket am I in?</h2>
      <p>Multiply your monthly salary by 12 and find the amount in the first table. On R25 000 a month you earn R300 000 a year, so you are in the 26% bracket.</p>
      <p>That does not mean that you pay 26% on everything. Only the part above R245 100 is taxed at 26%. On R25 000 a month the PAYE is {money(pay(25000).paye)}, which is about 13.5% of the salary.</p>

      <h2>Can a raise make me take home less?</h2>
      <p>No. Only the money above the line is taxed at the higher rate. If you go from R20 000 to R21 000 a month, your PAYE goes up by {money(pay(21000).paye - pay(20000).paye)} and you keep the rest of the R1 000, before UIF.</p>

      <h2>What changed from the 2026 tax year?</h2>
      <p>The brackets and rebates went up on 1 March 2026. The rates stayed the same. It was the first increase since March 2023.</p>
      <GuideTable num={[1, 2]} head={["", "2026 tax year", "2027 tax year"]} rows={[
        ["End of the 18% bracket", "R237 100", "R245 100"],
        ["Start of the 45% bracket", "R1 817 001", "R1 878 601"],
        ["Rebate, under 65", "R17 235", "R17 820"],
        ["Tax threshold, under 65", "R95 750", "R99 000"],
      ]} />

      <h2>Medical aid tax credit</h2>
      <p>If you pay for a medical scheme, take this off the PAYE each month: R376 for the main member, R376 for the first dependant and R254 for each extra dependant.</p>

      <h2>Tax table for retrenchment and retirement lump sums</h2>
      <GuideTable head={["Lump sum", "Tax"]} rows={[
        ["R0 to R550 000", "0%"],
        ["R550 001 to R770 000", "18% above R550 000"],
        ["R770 001 to R1 155 000", "R39 600 + 27% above R770 000"],
        ["R1 155 001 and more", "R143 550 + 36% above R1 155 000"],
      ]} />
      <p>The tax free part is for your whole life, not for each payment. It is for <Link href="/guides/retrenchment-package">severance pay</Link> and money you take when you retire. A <Link href="/guides/two-pot-withdrawal">two pot withdrawal</Link> is taxed at your normal rate.</p>

      <h2>When do the 2028 tax tables start?</h2>
      <p>The 2028 tax year starts on 1 March 2027. The Minister of Finance normally announces the new tables in the Budget Speech in February. Until then, nobody can give you the 2028 figures.</p>
      <p>Employers must load the new tables before the March payroll. In <Link href="/payroll-software">NexEra payroll software</Link> we do that for you. To work out the tax by hand, read <Link href="/guides/how-to-calculate-paye">how to calculate PAYE</Link>.</p>
    </GuidePage>
  );
}
