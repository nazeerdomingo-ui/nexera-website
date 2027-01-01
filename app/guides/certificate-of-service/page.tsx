import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/certificate-of-service");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

export default function Page() {
  return (
    <GuidePage guide={g} intro="What the law says must be on it, an example to copy, and a free template in Word." sources={[
      ["Basic Conditions of Employment Act, section 42: Certificate of service", "https://www.acts.co.za/basic/bcoe97_42__certificate_of_service"],
    ]}>
      <p>A certificate of service is a short letter that proves where someone worked, when, in what job and for what pay. Section 42 of the Basic Conditions of Employment Act says that <strong>an employee is entitled to one when the job ends</strong>. It does not matter if the person resigned, was retrenched or was dismissed.</p>
      <p><a href="/downloads/certificate-of-service-template-south-africa.docx" download><strong>Download the certificate of service in Word</strong></a>. It is free and you do not need to sign up.</p>

      <h2>What must be on a certificate of service?</h2>
      <ul>
        <li>the employee&apos;s full name</li>
        <li>the name and address of the employer</li>
        <li>the bargaining council or sectoral rules that cover the business, if there are any</li>
        <li>the first and last day of work</li>
        <li>the job title, or a short description of the work, on the last day</li>
        <li>the pay on the last day</li>
        <li>the reason for leaving, <strong>only if the employee asks for it</strong></li>
      </ul>

      <h2>Certificate of service example</h2>
      <div className="note">
        <p>[Company name and address]<br />[Date]</p>
        <p><strong>Certificate of service</strong></p>
        <p>This is to certify that [full name], ID number [number], worked for [company name] from [first day] to [last day].</p>
        <p>Job title on the last day: [job title]<br />Pay on the last day: R[amount] a month<br />Bargaining council or sectoral determination: [name, or none]</p>
        <p>[Name, job title and signature]</p>
      </div>

      <h2>What should you leave out?</h2>
      <p>Do not add the reason for leaving unless the person asks for it in writing. Do not add warnings, sick leave or your opinion. That can hurt the person&apos;s chances of a new job, and the law does not ask for it.</p>

      <h2>Is it the same as a reference letter?</h2>
      <GuideTable head={["", "Certificate of service", "Reference letter"]} rows={[
        ["Required by law", <strong key="a">Yes</strong>, "No"],
        ["What it says", "Facts only", "Your opinion of the person"],
        ["When", "When the job ends", "Any time, if you agree to write one"],
      ]} />

      <h2>When must the employer give it?</h2>
      <p>The law says on termination of employment, so have it ready on the last day, together with the last payslip and the <Link href="/guides/ui19-form">UI19</Link>. You may not hold it back because the person owes you money or did not work the full <Link href="/guides/notice-period">notice period</Link>.</p>

      <h2>What if my employer refuses?</h2>
      <p>Ask in writing first and mention section 42. If that does not help, you can complain to the Department of Employment and Labour, which can send an inspector.</p>

      <h2>Do domestic workers get one?</h2>
      <p>Yes. A homeowner who employs a domestic worker or gardener must also give a certificate of service when the job ends.</p>

      <h2>Checklist for the last day</h2>
      <ul>
        <li>certificate of service</li>
        <li>final payslip with <Link href="/guides/annual-leave-and-leave-pay">leave pay</Link></li>
        <li>UI19 form, so that the person can claim UIF if they qualify</li>
        <li>later, the IRP5 for the tax year</li>
      </ul>
      <p>Is the person resigning? We also have a <Link href="/guides/resignation-letter">resignation letter template</Link>.</p>
    </GuidePage>
  );
}
