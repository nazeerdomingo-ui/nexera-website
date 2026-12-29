import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { CtaBand, PageHeader } from "@/components/brand";
import { GuideTable } from "@/components/guide-page";
import { money } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/domestic-worker-payslip-template",
  "Free Payslip Template for a Domestic Worker (Excel) | NexEra",
  "Free Excel payslip for a domestic worker in South Africa. It works out overtime, Sunday pay and UIF, and checks the minimum wage. No need to register.",
);

const file = "/downloads/nexera-domestic-worker-payslip-template.xlsx";
const rate = 35, hours = 160, pay = rate * hours, uif = pay / 100;

export default function DomesticWorkerPayslipPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader title="Payslip template for a domestic worker" subtitle="Free for Excel. Type in the hours and the rate, and it works out the pay and UIF. No need to register." />
        <section className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div className="article">
              <h2>Download the domestic worker payslip</h2>
              <p>Use it for a domestic worker, gardener, nanny or carer in your home.</p>
              <p><a href={file} download className="btn btn-sun">Download for Excel</a></p>
              <h3>How to make the payslip</h3>
              <ol>
                <li>Fill in the names, the dates and the hourly rate.</li>
                <li>Type in the hours: normal, overtime, Sunday and public holiday.</li>
                <li>Add any deductions the law allows. They are listed below.</li>
                <li>Look at the checks at the bottom. They warn you if the rate is below the minimum wage or a deduction is too high.</li>
                <li>Save it as a PDF, or print it, and give it to the worker on payday.</li>
              </ol>
              <p>Paying office or shop staff? Use the <Link href="/payslip-template">normal payslip template</Link>, which works out PAYE too.</p>
            </div>
            <a href={file} download className="block rounded-2xl overflow-hidden border border-line shadow-[0_24px_50px_-28px_rgba(11,51,80,0.5)]">
              <Image src="/screens/domestic-worker-payslip.png" alt="The domestic worker payslip filled in for 160 hours at R35 an hour, showing pay of R5 600, UIF of R56 and net pay of R5 544" width={1204} height={1067} sizes="(max-width: 1024px) 100vw, 560px" className="w-full h-auto" />
            </a>
          </div>
        </section>
        <section className="bg-sky py-16 sm:py-20">
          <div className="article max-w-3xl mx-auto px-5 sm:px-6">
            <h2>Must a domestic worker get a payslip?</h2>
            <p><strong>Yes, on every payday, even if you employ only one person.</strong> The rule is in Sectoral Determination 7 and applies if the person works for you for 24 hours a month or more. You must also keep a copy of each payslip for three years. For fewer hours, a payslip is still a good record for both of you.</p>

            <h2>What must be on a domestic worker&apos;s payslip?</h2>
            <ul>
              <li>your name and address</li>
              <li>the worker&apos;s name and job</li>
              <li>the period the pay is for</li>
              <li>the wage rate and the overtime rate</li>
              <li>normal hours and overtime hours</li>
              <li>hours worked on a Sunday or public holiday</li>
              <li>the full wage, and any other pay</li>
              <li>each deduction</li>
              <li>the amount actually paid</li>
            </ul>

            <h2>Example of a payslip for a domestic worker</h2>
            <p>Someone works {hours} hours in the month at {money(rate, 0)} an hour:</p>
            <GuideTable head={["Item", "Amount"]} num={[1]} rows={[
              [`${hours} hours × ${money(rate, 0)}`, money(pay)],
              ["Less UIF (1%)", money(uif)],
              [<strong key="n">Net pay</strong>, <strong key="m">{money(pay - uif)}</strong>],
            ]} />
            <p>You add another {money(uif)} for UIF and pay {money(uif * 2)} to the Fund.</p>

            <h2>What is the lowest you may pay?</h2>
            <p>The minimum wage is {money(30.23)} an hour until 28 February 2027. For less than 4 hours of work on a day, pay for 4 hours. See the <Link href="/guides/minimum-wage">minimum wage per day and month</Link>, and what is proposed for March 2027.</p>

            <h2>What may you deduct?</h2>
            <ul>
              <li><strong>UIF:</strong> 1%, if the person works for you for 24 hours a month or more.</li>
              <li><strong>Accommodation:</strong> at most 10% of the wage. The room must be in good condition, lock properly, and have a toilet and a bath or shower, or access to a bathroom.</li>
              <li><strong>A loan or advance:</strong> at most 10% of the wage.</li>
              <li><strong>Payments you make for the worker:</strong> for example to a medical, savings or pension fund, a trade union or a home loan, if the worker agrees in writing.</li>
              <li><strong>Days not worked:</strong> if the worker was away and it was not paid leave.</li>
            </ul>
            <p>You may <strong>not</strong> give fines, or deduct for breakages, food at work, work clothes or equipment.</p>

            <h2>Do you need to register for anything?</h2>
            <p>Yes. <Link href="/guides/register-for-paye-and-uif">Register for UIF</Link> if the person works 24 hours a month or more, and declare them every month with a <Link href="/guides/ui19-form">UI19</Link>. You must also <Link href="/guides/coida-registration">register for COIDA</Link>, which covers injuries at work. PAYE applies only if the worker earns more than {money(8250, 0)} a month.</p>

            <h2>Leave, overtime and notice</h2>
            <p>Domestic workers get three weeks of <Link href="/guides/annual-leave-and-leave-pay">annual leave</Link> a year. The normal week is at most 45 hours, and <Link href="/guides/overtime-sunday-public-holiday-pay">overtime</Link> is paid at 1.5 times. After 6 months in the job, the <Link href="/guides/notice-period">notice period</Link> is four weeks.</p>

            <h2>Sources</h2>
            <ul>
              <li><a href="https://www.gov.za/sites/default/files/gcis_document/201409/237320.pdf">Government Gazette 23732: Sectoral Determination 7, Domestic Worker Sector (PDF)</a></li>
              <li><a href="https://www.acts.co.za/basic/bcoe97_9a__daily_wage_payment">Basic Conditions of Employment Act, section 9A: Daily wage payment</a></li>
              <li><a href="https://www.sars.gov.za/types-of-tax/unemployment-insurance-fund/">SARS: Unemployment Insurance Fund</a></li>
            </ul>
            <p className="text-[15px]">General information, checked on 29 December 2026. It is not legal advice for your own situation.</p>
          </div>
        </section>
        <CtaBand title="Do you run a business too?" text="NexEra does the payroll for your whole team. Try any plan free for 30 days." action="Start free trial" />
      </main>
      <Footer />
    </>
  );
}
