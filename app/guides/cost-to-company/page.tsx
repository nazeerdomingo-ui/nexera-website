import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { money, pay } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/cost-to-company");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

/* A R30 000 package: employer pension R1 500 and medical aid R2 000 for one person.
   Pension paid by the employer is taxed as a benefit and deducted again, so it cancels out.
   Medical aid paid by the employer is taxed as a benefit. */
const packageTotal = 30000, pension = 1500, medical = 2000, uif = 177.12;
const cash = packageTotal - pension - medical - uif;
const paye = pay(cash + medical, { medicalPeople: 1 }).paye;
const net = cash - paye - uif;

export default function Page() {
  return (
    <GuidePage guide={g} intro="Why a package of R30 000 does not put R30 000 in the bank, explained with real numbers." sources={[
      ["SARS: Rates of tax for individuals", "https://www.sars.gov.za/tax-rates/income-tax/rates-of-tax-for-individuals/"],
      ["SARS: Unemployment Insurance Fund", "https://www.sars.gov.za/types-of-tax/unemployment-insurance-fund/"],
      ["SARS: Skills Development Levy", "https://www.sars.gov.za/types-of-tax/skills-development-levy/"],
    ]}>
      <p>Cost to company, or CTC, is <strong>the total amount an employer spends on an employee</strong>. It includes the salary plus what the employer pays towards things like pension, medical aid and UIF. It is always more than the money that reaches the employee&apos;s bank account.</p>

      <h2>CTC, gross and net salary compared</h2>
      <GuideTable head={["Term", "What it means"]} rows={[
        [<strong key="a">Cost to company</strong>, "Everything the employer spends: salary, benefits and employer contributions"],
        [<strong key="d">Basic salary</strong>, "The fixed pay only, before allowances, overtime and bonuses"],
        [<strong key="b">Gross salary</strong>, "Pay before PAYE, UIF and other deductions"],
        [<strong key="c">Net salary</strong>, "Take home pay, after all deductions"],
      ]} />

      <h2>Worked example: a package of {money(packageTotal, 0)}</h2>
      <p>The employer pays {money(pension, 0)} into a pension fund and {money(medical, 0)} to a medical aid for one person. The employee is under 65.</p>
      <GuideTable head={["Item", "Amount"]} num={[1]} rows={[
        [<strong key="a">Cost to company</strong>, money(packageTotal)],
        ["Less pension paid by the employer", money(pension)],
        ["Less medical aid paid by the employer", money(medical)],
        ["Less UIF paid by the employer", money(uif)],
        [<strong key="b">Gross cash salary</strong>, money(cash)],
        ["Less PAYE", money(paye)],
        ["Less UIF paid by the employee", money(uif)],
        [<strong key="c">Net salary (take home pay)</strong>, money(net)],
      ]} />
      <p>The PAYE is worked out on {money(cash + medical)}, because medical aid paid by the employer is a taxable benefit. The medical aid tax credit of {money(376, 0)} is then taken off.</p>

      <h2>How to calculate cost to company from a salary</h2>
      <p>Add everything the employer pays: <strong>CTC = gross salary + employer pension + employer medical aid + employer UIF + other benefits</strong>. For a gross salary of {money(25000, 0)} with the same benefits as above:</p>
      <p>{money(25000, 0)} + {money(pension, 0)} + {money(medical, 0)} + {money(uif)} = <strong>{money(25000 + pension + medical + uif)}</strong> a month, or {money((25000 + pension + medical + uif) * 12)} a year.</p>

      <h2>What does CTC mean in a job application?</h2>
      <p>If a form asks for your current or expected CTC, give the value of the whole package, not your take home pay. Say if the amount is per month or per year. Your payslip shows most of it: add the employer contributions to your gross salary.</p>

      <h2>What is usually part of CTC?</h2>
      <ul>
        <li>basic salary and fixed allowances</li>
        <li>pension or provident fund paid by the employer</li>
        <li>medical aid paid by the employer</li>
        <li>group life or disability cover</li>
        <li>a guaranteed 13th cheque</li>
        <li>the employer&apos;s 1% for UIF, and sometimes <Link href="/guides/what-is-sdl">SDL</Link></li>
      </ul>
      <p>No law sets one list, so two companies can work out CTC differently. A bonus that depends on performance is normally shown separately.</p>

      <h2>How to compare two job offers</h2>
      <ol>
        <li>Ask for the offer split into cash salary and each benefit.</li>
        <li>Check if the 13th cheque is inside the package or on top of it.</li>
        <li>Work out the take home pay of each offer with the <Link href="/salary-calculator">salary calculator</Link>.</li>
        <li>Compare the benefits. A lower cash salary with a good pension can be worth more.</li>
      </ol>

      <h2>For employers: put it in writing</h2>
      <p>Show the CTC and the split in the offer letter. It prevents an argument on the first payday. If you give an increase, say if it applies to the full package or only to the basic salary.</p>
    </GuidePage>
  );
}
