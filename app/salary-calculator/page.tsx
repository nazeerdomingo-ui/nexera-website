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
  "Salary Tax Calculator South Africa 2027: PAYE, Net Pay | NexEra",
  "Free income tax and PAYE calculator for South Africa. See your tax, UIF, net salary and the cost to the employer with the 2026/27 SARS tables. No sign up.",
);

const salaries = [10000, 15000, 20000, 25000, 30000, 35000, 40000, 50000, 60000, 80000, 100000];

export default function SalaryCalculatorPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader title="Salary and tax calculator for South Africa" subtitle="Type in a monthly salary to see the PAYE, UIF and take home pay for the 2026/27 tax year." />
        <section className="max-w-5xl mx-auto px-5 sm:px-6 pt-12 sm:pt-16"><SalaryCalculator /></section>
        <article className="article max-w-3xl mx-auto px-5 sm:px-6 py-14 sm:py-20">
          <h2>How much tax will I pay on my salary?</h2>
          <p>On {money(30000, 0)} a month, PAYE is {money(pay(30000).paye)} and you take home <strong>{money(pay(30000).net)}</strong>. Here are other salaries:</p>
          <GuideTable head={["Monthly salary", "PAYE", "UIF", "Take home pay"]} num={[1, 2, 3]} rows={salaries.map((s) => { const p = pay(s); return [<strong key={s}>{money(s, 0)}</strong>, money(p.paye), money(p.uif), money(p.net)]; })} />
          <p className="text-[15px]">For someone under 65 who works the full tax year, with no medical aid, pension or other deductions. Rates apply from 1 March 2026 to 28 February 2027.</p>

          <h2>How much tax will I pay on my bonus?</h2>
          <p>A bonus is added to your yearly income, so it is taxed at your highest rate. These examples are for a bonus equal to one month of salary:</p>
          <GuideTable head={["Salary and bonus", "PAYE on the bonus", "Bonus after PAYE"]} num={[1, 2]} rows={[10000, 15000, 20000, 25000, 30000, 50000].map((s) => { const t = pay(s, { bonus: s }).paye - pay(s).paye; return [<strong key={s}>{money(s, 0)}</strong>, money(t), money(s - t)]; })} />
          <p>UIF may also come off, up to {money(177.12)} for the whole month.</p>

          <h2>What salary is not taxed in South Africa?</h2>
          <p>For 2026/27 you pay no PAYE if you earn {money(8250, 0)} a month or less and are under 65. The limit is {money(12770.83)} a month from age 65, and {money(14275, 0)} from age 75. UIF still applies.</p>

          <h2>How the calculator works</h2>
          <ol>
            <li>It multiplies the salary by 12 and uses the SARS tax table for the year.</li>
            <li>It takes off the rebate for the person&apos;s age and any medical aid tax credit.</li>
            <li>It divides by 12 to get the PAYE for the month.</li>
            <li>A bonus is added once to the yearly income, so it is taxed correctly.</li>
            <li>UIF is 1% of pay, up to {money(177.12)} a month. The employer pays the same amount again.</li>
          </ol>
          <p>Want to do it by hand? See <Link href="/guides/how-to-calculate-paye">how to calculate PAYE and UIF</Link>. Prefer Excel? Our <Link href="/payslip-template">free payslip template</Link> does the same sums.</p>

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
        <CtaBand title="Paying more than one person?" text="NexEra works out PAYE, UIF and SDL for your whole team and makes the payslips. Try any plan free for 30 days." action="Get started today" />
      </main>
      <Footer />
    </>
  );
}
