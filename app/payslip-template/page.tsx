import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { CtaBand, PageHeader } from "@/components/brand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/payslip-template",
  "Free Payslip Template South Africa (Excel) | NexEra",
  "Download a free Excel payslip template for South Africa. It works out PAYE and UIF with the 2026/27 SARS rates and prints on one page. No need to register.",
);

const file = "/downloads/nexera-payslip-template-south-africa.xlsx";

export default function PayslipTemplatePage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader title="Free payslip template for South Africa" subtitle="An Excel payslip that works out PAYE and UIF for you. No need to register." />
        <section className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div className="article">
              <h2>Download the payslip template</h2>
              <p>Type in the salary and the yellow cells. The template works out PAYE, UIF and net pay using the SARS rates for 1 March 2026 to 28 February 2027.</p>
              <p><a href={file} download className="btn btn-sun">Download for Excel</a></p>
              <h3>How to use it</h3>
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
            <h2>When a template is no longer enough</h2>
            <p>A spreadsheet works for one or two people on a fixed salary. Once you have overtime, leave and new starters, <Link href="/payroll-software">payroll software</Link> saves time and keeps your records in one place. You can also <Link href="/payroll-outsourcing">hand the payroll over to us</Link>.</p>
            <p>New to this? Read <Link href="/guides/how-to-calculate-paye">how to calculate PAYE and UIF</Link>.</p>
          </div>
        </section>
        <CtaBand title="Skip the spreadsheet" text="Try NexEra free for 30 days, with up to 10 employees." action="Start free trial" />
      </main>
      <Footer />
    </>
  );
}
