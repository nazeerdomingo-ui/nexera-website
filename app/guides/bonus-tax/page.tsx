import Link from "next/link";
import BonusCalculator from "@/components/bonus-calculator";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { money, pay } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/bonus-tax");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

/* A 13th cheque equal to one month's salary */
const row = (salary: number) => {
  const normal = pay(salary), month = pay(salary, { bonus: salary }), tax = month.paye - normal.paye, uif = month.uif - normal.uif;
  return [money(salary, 0), money(tax), money(uif), <strong key="n">{money(salary - tax - uif)}</strong>];
};
const salary = 28000, bonus = 14800, normal = pay(salary), month = pay(salary, { bonus });

export default function Page() {
  return (
    <GuidePage guide={g} intro="Work out what is left of your bonus after tax, and see why so much comes off." sources={[
      ["SARS: Guide for Employers in respect of Employees' Tax, 2027 (PDF)", "https://www.sars.gov.za/wp-content/uploads/Ops/Guides/PAYE-GEN-01-G21-Guide-for-Employers-iro-Employees-Tax-for-2027-External-Guide.pdf"],
      ["SARS: Rates of Tax for Individuals", "https://www.sars.gov.za/tax-rates/income-tax/rates-of-tax-for-individuals/"],
      ["SARS: Unemployment Insurance Fund", "https://www.sars.gov.za/types-of-tax/unemployment-insurance-fund/"],
    ]}>
      <p>In South Africa a bonus or 13th cheque has <strong>no special tax rate</strong>. It is added to your salary for the year and taxed at your normal rate. All the tax on the bonus comes off in the month it is paid, so the deduction looks big.</p>

      <h2>Bonus tax calculator</h2>
      <p>This uses the SARS rates for 1 March 2026 to 28 February 2027.</p>
      <BonusCalculator />
      <p>The result leaves out medical aid and pension. Our <Link href="/salary-calculator">salary calculator</Link> can include medical aid.</p>

      <h2>Tax on a 13th cheque at different salaries</h2>
      <p>Each line is someone under 65 who gets one extra month of salary.</p>
      <GuideTable num={[0, 1, 2, 3]} head={["Salary and bonus", "PAYE on the bonus", "Extra UIF", "Bonus you keep"]} rows={[8000, 15000, 25000, 40000, 60000].map(row)} />

      <h2>How to calculate tax on a bonus</h2>
      <p>SARS calls a bonus an annual payment. This example uses a salary of {money(salary, 0)} and a bonus of {money(bonus, 0)}.</p>
      <ol>
        <li>Multiply the monthly salary by 12: {money(salary * 12, 0)}. Work out the tax for the year: {money(normal.paye * 12, 0)}.</li>
        <li>Add the bonus once: {money(salary * 12 + bonus, 0)}. Work out the tax again: {money(normal.paye * 12 + month.paye - normal.paye, 0)}.</li>
        <li>The difference is the PAYE on the bonus: <strong>{money(month.paye - normal.paye)}</strong>.</li>
        <li>Add the normal PAYE for the month, {money(normal.paye)}. The total PAYE in the bonus month is <strong>{money(month.paye)}</strong>.</li>
      </ol>
      <p>Do not multiply the bonus by 12. That mistake takes far too much tax.</p>

      <h2>Why is my bonus taxed so much?</h2>
      <p>Your salary already uses up the tax free part and the lower tax brackets. The bonus sits on top, so all of it is taxed at your highest rate. If it pushes you into the next bracket, only the part above the line is taxed at the higher rate. A bonus can never leave you with less money than no bonus.</p>

      <h2>Is UIF taken off a bonus?</h2>
      <p>Yes, 1%, but only until your pay for the month reaches {money(17712, 0)}. If your salary is already above that, no extra UIF comes off. See <Link href="/guides/what-is-sdl">what the employer pays in SDL</Link> as well.</p>

      <h2>Can I spread the tax over the year?</h2>
      <p>Some employers let staff save a little more PAYE every month, so that less comes off in the bonus month. The total tax for the year stays the same. Ask your payroll department, because both sides must agree.</p>

      <h2>Is a 13th cheque required by law?</h2>
      <p>No. An employer must pay it only if it is in the contract, a collective agreement or a wage rule for the industry, or if it has become a fixed practice that staff can rely on. The contract should also say what happens when someone leaves before the bonus is paid.</p>

      <h2>Where does a bonus show on the IRP5?</h2>
      <p>Under code <strong>3605</strong>, apart from your normal salary. See the full list of <Link href="/guides/irp5-codes">IRP5 codes</Link>.</p>

      <h2>For employers</h2>
      <ul>
        <li>add the bonus as its own line on the payslip, not inside the salary</li>
        <li>use the annual payment method above for the PAYE</li>
        <li>include the PAYE, UIF and SDL on the bonus in that month&apos;s <Link href="/guides/submit-emp201-efiling">EMP201</Link></li>
      </ul>
      <p><Link href="/payroll-software">NexEra payroll software</Link> does this by itself when you add a bonus to a payroll.</p>
    </GuidePage>
  );
}
