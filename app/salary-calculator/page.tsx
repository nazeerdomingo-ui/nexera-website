import Link from "next/link";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import SalaryCalculator from "@/components/salary-calculator";
import { CtaBand, PageHeader } from "@/components/brand";
import { GuideTable } from "@/components/guide-page";
import { money, pay } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/salary-calculator",
  "Salary Calculator South Africa 2026/27: Take Home Pay | NexEra",
  "Free South African salary calculator. See PAYE, UIF, take home pay and the cost to the employer with the 2026/27 SARS tax tables. No sign up needed.",
);

const salaries = [10000, 15000, 20000, 25000, 30000, 35000, 40000, 50000, 60000, 80000, 100000];

export default function SalaryCalculatorPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader title="Salary calculator for South Africa" subtitle="Type in a monthly salary to see the PAYE, UIF and take home pay for the 2026/27 tax year." />
        <section className="max-w-5xl mx-auto px-5 sm:px-6 pt-12 sm:pt-16"><SalaryCalculator /></section>
        <article className="article max-w-3xl mx-auto px-5 sm:px-6 py-14 sm:py-20">
          <h2>Take home pay at common salaries</h2>
          <GuideTable head={["Monthly salary", "PAYE", "UIF", "Take home pay"]} num={[1, 2, 3]} rows={salaries.map((s) => { const p = pay(s); return [<strong key={s}>{money(s, 0)}</strong>, money(p.paye), money(p.uif), money(p.net)]; })} />
          <p className="text-[15px]">For someone under 65 who works the full tax year, with no medical aid, pension or other deductions. Rates apply from 1 March 2026 to 28 February 2027.</p>

          <h2>How the calculator works</h2>
          <ol>
            <li>It multiplies the salary by 12 and uses the SARS tax table for the year.</li>
            <li>It takes off the rebate for the person&apos;s age and any medical aid tax credit.</li>
            <li>It divides by 12 to get the PAYE for the month.</li>
            <li>A bonus is added once to the yearly income, so it is taxed correctly.</li>
            <li>UIF is 1% of pay, up to {money(177.12)} a month. The employer pays the same amount again.</li>
          </ol>
          <p>Want to do it by hand? See <Link href="/guides/how-to-calculate-paye">how to calculate PAYE and UIF</Link>.</p>

          <h2>What it does not include</h2>
          <p>The calculator is for a normal monthly salary. It leaves out pension and retirement annuity contributions, travel allowances, company cars, commission, medical aid paid by the employer, and people who started or left during the tax year. Each of these changes the PAYE.</p>
          <p>If your offer is a full package, read <Link href="/guides/cost-to-company">what cost to company means</Link> before you compare it with a salary.</p>

          <h2>Sources</h2>
          <ul>
            <li><a href="https://www.sars.gov.za/tax-rates/income-tax/rates-of-tax-for-individuals/">SARS: Rates of tax for individuals</a></li>
            <li><a href="https://www.sars.gov.za/tax-rates/medical-tax-credit-rates/">SARS: Medical tax credit rates</a></li>
            <li><a href="https://www.sars.gov.za/types-of-tax/unemployment-insurance-fund/">SARS: Unemployment Insurance Fund</a></li>
          </ul>
          <p className="text-[15px]">The result is an estimate for general information and not tax advice.</p>
        </article>
        <CtaBand title="Paying more than one person?" text="NexEra works out PAYE, UIF and SDL for your whole team and makes the payslips. Try it free for 30 days, with up to 10 employees." action="Get started today" />
      </main>
      <Footer />
    </>
  );
}
