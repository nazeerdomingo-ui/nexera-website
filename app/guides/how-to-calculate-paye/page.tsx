import Link from "next/link";
import GuidePage from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/how-to-calculate-paye");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

const brackets = [
  ["R0 to R245 100", "18% of income"],
  ["R245 101 to R383 100", "R44 118 + 26% above R245 100"],
  ["R383 101 to R530 200", "R79 998 + 31% above R383 100"],
  ["R530 201 to R695 800", "R125 599 + 36% above R530 200"],
  ["R695 801 to R887 000", "R185 215 + 39% above R695 800"],
  ["R887 001 to R1 878 600", "R259 783 + 41% above R887 000"],
  ["R1 878 601 and more", "R666 339 + 45% above R1 878 600"],
];
const examples = [
  ["R8 250", "R0.00", "R82.50", "R8 167.50"],
  ["R15 000", "R1 215.00", "R150.00", "R13 635.00"],
  ["R25 000", "R3 381.00", "R177.12", "R21 441.88"],
  ["R40 000", "R7 684.75", "R177.12", "R32 138.13"],
];

export default function Page() {
  return (
    <GuidePage guide={g} intro="Four steps and worked examples, using the SARS tables for March 2026 to February 2027." sources={[
      ["SARS: Rates of tax for individuals", "https://www.sars.gov.za/tax-rates/income-tax/rates-of-tax-for-individuals/"],
      ["SARS: Medical tax credit rates", "https://www.sars.gov.za/tax-rates/medical-tax-credit-rates/"],
      ["SARS: Unemployment Insurance Fund", "https://www.sars.gov.za/types-of-tax/unemployment-insurance-fund/"],
      ["SARS: UIF guide for employers", "https://www.sars.gov.za/uif-gen-01-g01-guide-for-employers-in-respect-of-the-unemployment-insurance-fund-external-guide"],
    ]}>
      <p>To calculate PAYE on a monthly salary, multiply the salary by 12, work out the tax for the year, take off the rebate, then divide by 12. On R25 000 a month, PAYE is <strong>R3 381</strong> for someone under 65 with no medical aid.</p>

      <h2>PAYE and UIF at common salaries</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Monthly salary</th><th className="num">PAYE</th><th className="num">UIF</th><th className="num">Take home pay</th></tr></thead>
          <tbody>{examples.map((e) => <tr key={e[0]}><td><strong>{e[0]}</strong></td>{e.slice(1).map((v, i) => <td key={i} className="num">{v}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="text-[15px]">For an employee under 65 who works the full year, with no medical aid, pension or other deductions. The PAYE was calculated with NexEra&apos;s own payroll engine.</p>

      <h2>SARS tax table for 2026/27</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Taxable income for the year</th><th>Tax for the year</th></tr></thead>
          <tbody>{brackets.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody>
        </table>
      </div>
      <p>Then take off the rebate for the person&apos;s age:</p>
      <ul>
        <li>Under 65: <strong>R17 820</strong></li>
        <li>65 to 74: <strong>R27 585</strong> (R17 820 + R9 765)</li>
        <li>75 or older: <strong>R30 834</strong> (R17 820 + R9 765 + R3 249)</li>
      </ul>

      <h2>How to calculate PAYE, step by step</h2>
      <p>This example uses a salary of R25 000 a month.</p>
      <ol>
        <li><strong>Get the yearly income.</strong> R25 000 × 12 = R300 000.</li>
        <li><strong>Use the tax table.</strong> R300 000 falls in the second row. Take away R245 100 to get R54 900. Then 26% of R54 900 = R14 274. Add R44 118 to get R58 392.</li>
        <li><strong>Take off the rebate.</strong> R58 392 less R17 820 is R40 572.</li>
        <li><strong>Divide by 12.</strong> R40 572 ÷ 12 = <strong>R3 381 a month</strong>.</li>
      </ol>

      <h2>PAYE calculation formula</h2>
      <p><strong>PAYE for the month = (tax on salary × 12, less the rebate, less medical credits × 12) ÷ 12</strong></p>
      <p>There is no single PAYE percentage. The rates go from 18% to 45%, and only the part of the income above each step is taxed at the higher rate. On R25 000 a month, PAYE of R3 381 is about 13.5% of the salary.</p>

      <h2>What is the tax threshold for 2027?</h2>
      <p>Below these amounts no PAYE is due for the tax year from 1 March 2026 to 28 February 2027:</p>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Age</th><th className="num">Per year</th><th className="num">Per month</th></tr></thead>
          <tbody>
            <tr><td>Under 65</td><td className="num">R99 000</td><td className="num">R8 250.00</td></tr>
            <tr><td>65 to 74</td><td className="num">R153 250</td><td className="num">R12 770.83</td></tr>
            <tr><td>75 and older</td><td className="num">R171 300</td><td className="num">R14 275.00</td></tr>
          </tbody>
        </table>
      </div>

      <h2>How to calculate UIF</h2>
      <p>UIF is 1% of the employee&apos;s pay, and you add another 1%. It stops at a salary of R17 712 a month, so the most either of you pays is <strong>R177.12</strong>.</p>
      <ul>
        <li>On R15 000: 1% = R150.00 from the employee and R150.00 from you.</li>
        <li>On R25 000: the limit applies, so R177.12 each.</li>
      </ul>

      <h3>What is left out of the UIF calculation?</h3>
      <p>UIF is not charged on commission. People who work less than 24 hours a month for you do not pay it either. Salary, overtime, bonuses and most allowances count, up to the limit.</p>

      <h2>How to calculate PAYE on a bonus</h2>
      <p>Do not multiply a one time bonus by 12. Add it once to the yearly income and see how much the tax goes up.</p>
      <p>For a salary of R25 000 and a bonus of R25 000, the yearly income goes from R300 000 to R325 000. All of the extra R25 000 is taxed at 26%, so the PAYE on the bonus is <strong>R6 500</strong>. PAYE for that month is R3 381 + R6 500 = R9 881.</p>
      <p>To check another salary or bonus, use the free <Link href="/salary-calculator">PAYE and salary calculator</Link>.</p>

      <h2>What changes with medical aid?</h2>
      <p>If the employee belongs to a medical scheme, take a monthly credit off the PAYE: R376 for the member, R376 for the first dependant and R254 for each extra dependant.</p>
      <p>On R25 000 a month with two dependants, the credit is R376 + R376 + R254 = R1 006. PAYE drops from R3 381 to <strong>R2 375</strong>. If you pay part of the medical aid, that part is a taxable benefit and must be added to the income first.</p>

      <h2>When this simple method is not enough</h2>
      <p>You need extra steps if the employee:</p>
      <ul>
        <li>started or left during the tax year</li>
        <li>has pay that changes from month to month</li>
        <li>pays into a pension fund or retirement annuity</li>
        <li>gets a travel allowance, company car or other benefit</li>
        <li>has a tax directive from SARS</li>
      </ul>
      <p>For a simple monthly salary, our <Link href="/payslip-template">free payslip template</Link> does these sums in Excel. For everything else, use <Link href="/payroll-software">payroll software</Link>.</p>
      <div className="note">These rates apply until 28 February 2027. SARS normally publishes new tables for 1 March.</div>
    </GuidePage>
  );
}
