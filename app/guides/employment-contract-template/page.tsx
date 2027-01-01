import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/employment-contract-template");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

const file = "/downloads/employment-contract-template-south-africa.docx";

export default function Page() {
  return (
    <GuidePage guide={g} intro="Download a simple contract in Word, and see what the law says must be in it." sources={[
      ["Basic Conditions of Employment Act, section 29: Written particulars of employment", "https://www.acts.co.za/basic/bcoe97_29__written_particulars_of_employment"],
      ["South African Government: National minimum wage of R30,23 an hour", "https://www.gov.za/news/media-statements/minister-nomakhosazana-meth-increases-statutory-national-minimum-wage-r3023"],
      ["Basic Conditions of Employment Act 75 of 1997, as first published (PDF)", "https://www.gov.za/sites/default/files/gcis_document/201409/a75-97.pdf"],
    ]}>
      <p>In South Africa an employer must give a new employee the <strong>main terms of the job in writing on or before the first day</strong>. Our free template covers the points in section 29 of the Basic Conditions of Employment Act.</p>

      <h2>Free employment contract template in Word</h2>
      <p><a href={file} download><strong>Download the employment contract template (Word)</strong></a>. You do not need to sign up. Fill in the open lines and take out what does not apply.</p>
      <div className="note">The template is for a normal permanent or fixed term job. Ask a labour lawyer to check it for senior staff, or if a bargaining council covers your business.</div>

      <h2>What must be in an employment contract?</h2>
      <GuideTable head={["Topic", "What to write down"]} rows={[
        ["Employer and employee", "Full names, and the employer's address"],
        ["Job", "Job title or a short description, and the place of work"],
        ["Start", "The start date, and any earlier service that counts"],
        ["Hours", "Normal working days and hours"],
        ["Pay", "The wage or how it is worked out, the overtime rate, other cash payments and how often you pay"],
        ["Payment in kind", "Items such as housing or food, and their value"],
        ["Deductions", "Everything that comes off the pay"],
        ["Leave", "The leave the employee gets"],
        ["Ending the job", "The notice period, or the end date of a fixed term"],
        ["Other rules", "Any bargaining council or sectoral determination, and where to find other documents that are part of the contract"],
      ]} />

      <h2>What a contract may not do</h2>
      <p>A contract can give more than the law, but not less, unless the law itself allows it. For example, it may not:</p>
      <ul>
        <li>pay less than the minimum wage, which is R30.23 an hour since 1 March 2026 for most workers</li>
        <li>take away paid <Link href="/guides/annual-leave-and-leave-pay">annual leave</Link> or <Link href="/guides/sick-leave">sick leave</Link></li>
        <li>allow <Link href="/guides/garnishee-orders-and-salary-deductions">salary deductions</Link> that break the law</li>
        <li>give less <Link href="/guides/notice-period">notice</Link> than the Act</li>
      </ul>

      <h2>Is a verbal contract valid?</h2>
      <p>Yes, a verbal agreement to work still counts, and the employee still has full legal rights. But the employer must put the main terms in writing. Without that, it is hard to prove what was agreed.</p>

      <h2>Contract for a domestic worker</h2>
      <p>You can use the same template. Add the days of the week, any meals or room you provide, and transport money. Remember to register for <Link href="/guides/uif-benefits-calculator">UIF</Link> if the person works more than 24 hours a month for you.</p>

      <h2>When something changes</h2>
      <p>If the pay, hours or anything else on the list changes, update the document and give the employee a copy. If the employee does not understand it, explain it in a language they understand.</p>

      <h2>How long must you keep it?</h2>
      <p>Keep the written terms for <strong>three years after the job ends</strong>.</p>

      <h2>After the contract is signed</h2>
      <ol>
        <li>Give the employee a signed copy.</li>
        <li>Ask for the ID, tax number and bank details.</li>
        <li><Link href="/guides/register-for-paye-and-uif">Register for PAYE and UIF</Link> if you have not done it yet.</li>
        <li>Add the person to payroll before the first payday.</li>
      </ol>
      <p>With <Link href="/payroll-software">NexEra payroll software</Link> you can keep the signed contract with the employee&apos;s records.</p>
    </GuidePage>
  );
}
