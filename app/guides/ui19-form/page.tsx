import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/ui19-form");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

const codes = ["", "Deceased", "Retired", "Dismissed", "Contract expired", "Resigned", "Constructive dismissal", "Insolvency or liquidation", "Maternity or adoption", "Illness or medically boarded", "Retrenched or staff reduction", "Transfer to another branch", "Absconded", "Business closed", "Death of domestic employer", "Voluntary severance package", "Reduced work time", "Commissioning parental leave", "Parental leave"];

export default function Page() {
  return (
    <GuidePage guide={g} intro="The form that tells UIF who works for you, what they earn and who has left." sources={[
      ["Government Gazette 42678, 2 September 2019: UIF forms, including the UI19 (PDF)", "https://www.gov.za/sites/default/files/gcis_document/201909/42678rg10981gon1131.pdf"],
      ["Department of Employment and Labour: uFiling", "https://ufiling.labour.gov.za/uif/"],
      ["SARS: Unemployment Insurance Fund", "https://www.sars.gov.za/types-of-tax/unemployment-insurance-fund/"],
      ["Western Cape Government: Claiming unemployment insurance", "https://www.westerncape.gov.za/service/claiming-unemployment-insurance"],
      ["Vuk'uzenzele: How to check if you qualify for UIF", "https://www.vukuzenzele.gov.za/may-workers-month-here-how-check-if-you-qualify-uif"],
    ]}>
      <p>The UI19 is the form an <strong>employer uses to declare employees to the Unemployment Insurance Fund</strong>. It is due by the <strong>7th of each month</strong> for the month before. It covers what each person earned, who started and who left. A former employee needs this record to claim UIF.</p>

      <h2>Who must complete a UI19?</h2>
      <p>The employer, not the employee. This includes people who employ a domestic worker or gardener for 24 hours a month or more.</p>
      <div className="note">Paying UIF through SARS is not enough. The payment goes to SARS on the EMP201, but UIF still needs the employee details every month.</div>

      <h2>How to complete the form</h2>
      <ol>
        <li><strong>Employer details.</strong> Fill in your UIF reference number, PAYE number if you have one, business name, address and contact person.</li>
        <li><strong>Employee details.</strong> Add the surname, initials and ID number of each person. Check the ID number twice, because a wrong number can stop a claim.</li>
        <li><strong>Pay.</strong> Enter the actual gross salary for the month, plus payment in kind.</li>
        <li><strong>Hours.</strong> Enter the hours actually worked in the month.</li>
        <li><strong>Dates.</strong> Enter the start date, and the last day if the person left.</li>
        <li><strong>Reason for leaving.</strong> Use a code from the list below.</li>
        <li><strong>Sign and date it.</strong> It is an offence to give false information.</li>
      </ol>
      <p>For someone paid every week, multiply the weekly wage by 52 and divide by 12. For example, R1 500 a week is R6 500 a month.</p>

      <h2>UI19 termination codes</h2>
      <GuideTable head={["Code", "Reason"]} rows={codes.flatMap((c, i) => (c ? [[<strong key={i}>{i + 1}</strong>, c]] : []))} />
      <p>Choose the true reason. It can decide if the person gets unemployment benefits. Someone who simply resigned, code 6, normally cannot claim them. Constructive dismissal, code 7, can only be decided by the CCMA, a bargaining council or the Labour Court.</p>

      <h2>How to submit a UI19 online or on paper</h2>
      <ul>
        <li><strong>Online:</strong> declare on <a href="https://ufiling.labour.gov.za/uif/">uFiling</a>. This is the easiest way to keep proof.</li>
        <li><strong>From payroll:</strong> many payroll systems make a UIF declaration file that you send to the Fund.</li>
        <li><strong>On paper:</strong> hand in the form at a UIF or labour centre.</li>
      </ul>
      <p>Get the form from the Department of Employment and Labour, so that you have the latest version.</p>

      <h2>What documents are needed to claim UIF?</h2>
      <p>For unemployment benefits, the former employee normally needs:</p>
      <ul>
        <li>an ID document or passport</li>
        <li>the UI19 completed by the employer</li>
        <li>form UI2.8, which confirms the bank details and is stamped by the bank</li>
        <li>the last six payslips</li>
        <li>a certificate of service</li>
        <li>proof of registration as a work seeker</li>
      </ul>
      <p>Claims are made on <a href="https://uifonline.labour.gov.za/uifOnline/">UIF Online</a> or at a labour centre, no longer on uFiling. Government tells people to claim within six months of stopping work, so do not wait. Someone who resigned normally cannot claim.</p>

      <h2>UI19 for maternity leave</h2>
      <p>An employee on maternity leave has not left the job. Give her a UI19 that shows her pay and the reason for the claim, code 9. She also needs form UI2.7, which shows what you still pay her during the leave, form UI2.3 to apply, the bank form UI2.8 and a medical certificate or birth certificate.</p>

      <h2>What to give an employee who leaves</h2>
      <ul>
        <li>a copy of the UI19 that shows the last day and reason</li>
        <li>a certificate of service</li>
        <li>the final payslip, with any <Link href="/guides/annual-leave-and-leave-pay">leave paid out</Link></li>
      </ul>
      <p>Not registered yet? See <Link href="/guides/register-for-paye-and-uif">how to register for PAYE and UIF</Link>. Also check the <Link href="/guides/notice-period">notice period</Link> before you fill in the last day.</p>
      <p>UIF declarations are also part of our <Link href="/payroll-outsourcing">outsourced payroll services</Link>.</p>
    </GuidePage>
  );
}
