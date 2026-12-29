import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { CtaBand, PageHeader } from "@/components/brand";
import { GuideTable } from "@/components/guide-page";
import { money, pay } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/payslip-template",
  "Free Payslip Template South Africa: Excel and Word | NexEra",
  "Free payslip template for South Africa in Excel and Word. The Excel version works out PAYE and UIF with the 2026/27 SARS rates. No need to register.",
);

const file = "/downloads/nexera-payslip-template-south-africa.xlsx";
const word = "/downloads/nexera-payslip-template-south-africa.docx";

const ex = pay(25000);

export default function PayslipTemplatePage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader title="Free payslip template for South Africa" subtitle="Download it for Excel, with PAYE and UIF worked out for you, or for Word. No need to register." />
        <section className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div className="article">
              <h2>Download the payslip template</h2>
              <p>Type in the salary and the yellow cells. The template works out PAYE, UIF and net pay using the SARS rates for 1 March 2026 to 28 February 2027.</p>
              <p><a href={file} download className="btn btn-sun">Download for Excel</a></p>
              <p>Only need a blank form? <a href={word} download>Download the payslip template for Word</a>. It does no sums, so work out PAYE first with the <Link href="/salary-calculator">salary calculator</Link>.</p>
              <p>Paying someone at home? Use the <Link href="/domestic-worker-payslip-template">payslip template for a domestic worker</Link>.</p>
              <h3>How to make a payslip in Excel</h3>
              <ol>
                <li>Save a copy for each employee and each month.</li>
                <li>Fill in the yellow cells.</li>
                <li>Check the figures, then save it as a PDF and give it to your employee.</li>
              </ol>
              <h3>What it does not do</h3>
              <p>It is for people paid monthly. It does not handle pension deductions, travel allowances, company benefits, tax directives or weekly pay. If you have worked out PAYE another way, you can type in your own amount.</p>
            </div>
            <a href={file} download className="block rounded-2xl overflow-hidden border border-line shadow-[0_24px_50px_-28px_rgba(11,51,80,0.5)]">
              <Image src="/screens/payslip-template.png" alt="The payslip template filled in for a R25 000 salary, showing PAYE of R3 381, UIF of R177.12 and net pay of R21 441.88" width={1140} height={1140} sizes="(max-width: 1024px) 100vw, 560px" className="w-full h-auto" />
            </a>
          </div>
        </section>
        <section className="bg-sky py-16 sm:py-20">
          <div className="article max-w-3xl mx-auto px-5 sm:px-6">
            <h2>What must be on a payslip in South Africa?</h2>
            <p>Section 33 of the Basic Conditions of Employment Act lists what an employee must get in writing on each payday:</p>
            <ul>
              <li>the employer&apos;s name and address</li>
              <li>the employee&apos;s name and job</li>
              <li>the period the pay is for</li>
              <li>the pay in money</li>
              <li>the amount and reason for each deduction</li>
              <li>the amount actually paid</li>
              <li>where it affects the pay: the hourly and overtime rates, normal and overtime hours, and hours worked on a Sunday or public holiday</li>
            </ul>
            <p>Section 33 does not apply to employers with fewer than five employees. A clear payslip is still a good idea, because it helps to settle questions about pay.</p>
            <h2>Is an employer required by law to give a payslip?</h2>
            <p>Yes, if there are five or more employees. The payslip must be in writing and given on every payday. A PDF by email is in writing too. A domestic worker who works 24 hours a month or more must also get one, even if there is only one worker.</p>
            <h2>Payslip example</h2>
            <p>For someone under 65 who earns {money(25000, 0)} a month, with no medical aid or pension:</p>
            <GuideTable head={["Item", "Amount"]} num={[1]} rows={[["Basic salary", money(25000)], ["Less PAYE", money(ex.paye)], ["Less UIF (1%, up to the limit)", money(ex.uif)], [<strong key="n">Net pay</strong>, <strong key="m">{money(ex.net)}</strong>]]} />
            <p>The codes on a yearly tax certificate are different. See <Link href="/guides/irp5-codes">IRP5 codes explained</Link>.</p>
            <h2>When a template is no longer enough</h2>
            <p>A spreadsheet works for one or two people on a fixed salary. Once you have overtime, leave and new starters, <Link href="/payroll-software">payroll software</Link> saves time and keeps your records in one place. Or hand it over with our <Link href="/payroll-outsourcing">payroll outsourcing services</Link>.</p>
            <p>New to this? Read <Link href="/guides/how-to-calculate-paye">how to calculate PAYE and UIF</Link>.</p>
          </div>
        </section>
        <CtaBand title="Skip the spreadsheet" text="Try any NexEra plan free for 30 days." action="Start free trial" />
      </main>
      <Footer />
    </>
  );
}
