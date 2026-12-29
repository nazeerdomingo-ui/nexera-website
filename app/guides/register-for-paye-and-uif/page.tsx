import Link from "next/link";
import GuidePage from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/register-for-paye-and-uif");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

export default function Page() {
  return (
    <GuidePage guide={g} intro="What to register for when you hire your first employee, and how to do it on eFiling." sources={[
      ["SARS: Registering for Employees' Tax (PAYE)", "https://www.sars.gov.za/types-of-tax/pay-as-you-earn/registering/"],
      ["SARS: How to register for PAYE on eFiling", "https://www.sars.gov.za/types-of-tax/pay-as-you-earn/how-to-register-for-paye-on-efiling/"],
      ["SARS: Unemployment Insurance Fund", "https://www.sars.gov.za/types-of-tax/unemployment-insurance-fund/"],
      ["SARS: UIF guide for employers", "https://www.sars.gov.za/uif-gen-01-g01-guide-for-employers-in-respect-of-the-unemployment-insurance-fund-external-guide"],
      ["SARS: Skills Development Levy", "https://www.sars.gov.za/types-of-tax/skills-development-levy/"],
      ["Department of Employment and Labour: uFiling", "https://ufiling.labour.gov.za"],
    ]}>
      <p>If any of your employees earns enough to pay income tax, you must register with SARS as an employer <strong>within 21 business days</strong> of becoming one. You can register for PAYE, UIF and SDL together on eFiling.</p>

      <h2>What do you need to register for?</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>What</th><th>When you need it</th><th>Where</th></tr></thead>
          <tbody>
            <tr><td><strong>PAYE</strong></td><td>An employee earns more than the tax threshold. For someone under 65 that is R99 000 a year, or R8 250 a month, in 2026/27.</td><td>SARS</td></tr>
            <tr><td><strong>UIF</strong></td><td>You employ someone for 24 hours a month or more.</td><td>SARS, if you register for PAYE or SDL. Otherwise the UIF.</td></tr>
            <tr><td><strong>SDL</strong></td><td>You expect to pay more than R500 000 in salaries over the next 12 months. See <Link href="/guides/what-is-sdl">what SDL is</Link>.</td><td>SARS</td></tr>
            <tr><td><strong>COIDA</strong></td><td>You have employees. It covers injuries at work. See <Link href="/guides/coida-registration">how to register for COIDA</Link>.</td><td>Compensation Fund</td></tr>
          </tbody>
        </table>
      </div>

      <h2>How to register for PAYE on eFiling</h2>
      <p>Have your company details, banking details and business activity code ready. Then:</p>
      <ol>
        <li>Log in to SARS eFiling.</li>
        <li>Open <strong>SARS Registered Details</strong>. For a company, it is under the Organisations menu. For a sole owner, it is under Home.</li>
        <li>Choose <strong>Maintain SARS Registered Details</strong> and select <strong>I Agree</strong>.</li>
        <li>Under My tax products, open <strong>Revenue</strong>, then <strong>Payroll taxes</strong>.</li>
        <li>Select <strong>Add new product registration</strong>. The RAV01 form opens.</li>
        <li>Check that PAYE says Yes. Choose Yes or No for SDL. UIF is added when you register for PAYE.</li>
        <li>Pick your business activity code, check your details and submit.</li>
      </ol>
      <p>SARS may ask for a face check or supporting documents before it approves the registration. Its notice lists the documents it wants, and you have 21 days to send them. You then get a PAYE reference number, which goes on your EMP201 and on every tax certificate.</p>

      <h2>How to register for UIF as an employer</h2>
      <p>There are two parts, and many new employers miss the second one.</p>
      <h3>1. Paying the contributions</h3>
      <p>If you are registered with SARS for PAYE or SDL, you pay UIF to SARS with your monthly EMP201. If you are not, you register with and pay the UIF directly, for example on uFiling.</p>
      <h3>2. Telling the UIF who works for you</h3>
      <p>Paying SARS does not tell the UIF who your employees are. You also register as an employer with the UIF, using form UI8 or <a href="https://ufiling.labour.gov.za">uFiling</a>, and declare your employees by the 7th of each month. The declaration is called the UI19. Without it, an employee can struggle to claim later.</p>

      <h2>How to register a domestic worker for UIF</h2>
      <p>If someone works in your home for 24 hours a month or more, you must register, even with only one worker. Most households do not pay PAYE, so they register with the UIF directly:</p>
      <ol>
        <li>Register as a domestic employer on <a href="https://ufiling.labour.gov.za">uFiling</a>, or at a labour centre.</li>
        <li>Add the worker, with the ID number, start date, pay and hours.</li>
        <li>Deduct 1% from the wage, add 1% yourself and pay both to the UIF.</li>
        <li>Declare the worker by the 7th of each month.</li>
      </ol>
      <p>You must give this worker a payslip too. Our <Link href="/domestic-worker-payslip-template">domestic worker payslip template</Link> works out the UIF. You also need to <Link href="/guides/coida-registration">register for COIDA</Link>.</p>

      <h2>How much does each one cost?</h2>
      <p>For an employee who earns R15 000 a month, is under 65 and has no medical aid:</p>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Item</th><th className="num">Off the employee&apos;s pay</th><th className="num">You pay on top</th></tr></thead>
          <tbody>
            <tr><td>PAYE</td><td className="num">R1 215.00</td><td className="num">R0.00</td></tr>
            <tr><td>UIF</td><td className="num">R150.00</td><td className="num">R150.00</td></tr>
            <tr><td>SDL, only if your payroll is over R500 000 a year</td><td className="num">R0.00</td><td className="num">R150.00</td></tr>
          </tbody>
        </table>
      </div>
      <p>The employee takes home R13 635. Without SDL, the job costs you R15 150 a month. See <Link href="/guides/how-to-calculate-paye">how to calculate PAYE</Link> for the steps.</p>

      <h2>What you must do every month</h2>
      <ol>
        <li>Work out each person&apos;s pay, PAYE and UIF.</li>
        <li>Pay your employees and give each one a payslip. You can use our <Link href="/payslip-template">free payslip template</Link>.</li>
        <li>Submit your EMP201 and pay SARS by the 7th. Check the <Link href="/guides/emp201-emp501-dates-2027">2027 due dates</Link>.</li>
        <li>Send your UIF declaration by the 7th.</li>
        <li>Keep your records. SARS says you must keep EMP201s for five years.</li>
      </ol>
      <p>Rather not do this yourself? Our <Link href="/payroll-software">payroll software</Link> prepares the figures, or we can run it for you with <Link href="/payroll-outsourcing">payroll outsourcing</Link>.</p>
    </GuidePage>
  );
}
