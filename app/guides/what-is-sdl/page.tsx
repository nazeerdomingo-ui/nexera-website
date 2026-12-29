import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { money } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/what-is-sdl");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

const staff = [12000, 18000, 25000];
const total = staff.reduce((a, b) => a + b);

export default function Page() {
  return (
    <GuidePage guide={g} intro="The Skills Development Levy in plain words: how much, who pays and when." sources={[
      ["SARS: Skills Development Levy", "https://www.sars.gov.za/types-of-tax/skills-development-levy/"],
      ["SARS: Completing the EMP201", "https://www.sars.gov.za/types-of-tax/pay-as-you-earn/completing-the-monthly-employer-declaration-emp201/"],
    ]}>
      <p>SDL stands for Skills Development Levy. It is <strong>1% of total salaries, paid by the employer</strong>. It must not be deducted from the employee&apos;s pay. The money goes towards training through the SETAs.</p>

      <h2>Who pays SDL, the employer or the employee?</h2>
      <p>The employer pays all of it. If SDL is on your payslip, it should be under employer contributions, for information only. It should not make your take home pay smaller.</p>

      <h2>What is the SDL threshold for 2027?</h2>
      <p>You must register and pay if you expect your total salaries to be <strong>more than {money(500000, 0)} over the next 12 months</strong>. That is about {money(41667, 0)} a month for all staff together.</p>
      <p>These employers do not pay:</p>
      <ul>
        <li>employers whose total salaries will not be more than {money(500000, 0)} over the next 12 months</li>
        <li>national and provincial government departments</li>
        <li>public entities that get 80% or more of their funds from Parliament</li>
        <li>certain public benefit organisations with an exemption letter from SARS</li>
        <li>municipalities with an exemption certificate</li>
      </ul>

      <h2>How to calculate SDL</h2>
      <p>Add up the pay of all employees for the month and take 1%. Wages, overtime, leave pay, bonuses, fees and commission all count.</p>
      <GuideTable head={["Employee", "Salary", "SDL at 1%"]} num={[1, 2]} rows={[
        ...staff.map((s, i) => [`Employee ${i + 1}`, money(s), money(s / 100)]),
        [<strong key="t">Total</strong>, money(total), money(total / 100)],
      ]} />
      <p>This business pays {money(total * 12, 0)} in salaries a year, which is over the limit, so it pays {money(total / 100)} a month.</p>

      <h2>Do you pay SDL if your payroll is small?</h2>
      <p>No, as long as you do not expect to pay more than {money(500000, 0)} in the next 12 months. Check again when you hire someone or give increases. For example, two people at {money(20000, 0)} a month cost {money(480000, 0)} a year, so no SDL is due. A third person takes you over the limit.</p>

      <h2>SDL, UIF and PAYE compared</h2>
      <GuideTable head={["", "Who pays", "How much"]} rows={[
        [<strong key="a">SDL</strong>, "Employer only", "1% of pay, with no upper limit"],
        [<strong key="b">UIF</strong>, "Employee and employer", `1% each, up to ${money(177.12)} each a month`],
        [<strong key="c">PAYE</strong>, "Employee", "Depends on the tax tables"],
      ]} />

      <h2>When is SDL due?</h2>
      <p>You pay it with PAYE and UIF on the monthly EMP201, by the 7th of the next month. If the 7th is on a weekend or public holiday, pay by the last business day before it. See all the <Link href="/guides/emp201-emp501-dates-2027">EMP201 dates for 2027</Link>.</p>

      <h2>How do you register?</h2>
      <p>You register on SARS eFiling, in the same place as PAYE and UIF. Our guide shows <Link href="/guides/register-for-paye-and-uif">how to register as an employer</Link>.</p>

      <h2>What is an SDL number?</h2>
      <p>It is the reference number SARS gives an employer who registers for SDL. It starts with the letter L. You need it for your EMP201 and when you apply to your SETA for grants. Employees do not have an SDL number.</p>

      <h2>Can you get some of the money back?</h2>
      <p>Employers who pay SDL can apply to their SETA for training grants. Each SETA has its own forms and closing dates, so ask yours early in the year.</p>
    </GuidePage>
  );
}
