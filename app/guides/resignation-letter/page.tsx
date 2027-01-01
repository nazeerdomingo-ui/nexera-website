import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/resignation-letter");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

export default function Page() {
  return (
    <GuidePage guide={g} intro="Copy a simple letter or download it in Word, and see how much notice to give and what you must be paid." sources={[
      ["Basic Conditions of Employment Act, section 37: Notice of termination", "https://www.acts.co.za/basic/bcoe97_37__notice_of_termination_of_employment"],
      ["Basic Conditions of Employment Act, section 42: Certificate of service", "https://www.acts.co.za/basic/bcoe97_42__certificate_of_service"],
      ["Werksmans: The pitfalls of resignation", "https://werksmans.com/the-pitfalls-of-resignation/"],
    ]}>
      <p>A resignation letter must be <strong>in writing, have a date, and say that you resign and when your last day is</strong>. You do not have to give a reason. The legal notice is 1, 2 or 4 weeks, depending on how long you have worked there.</p>

      <h2>Simple resignation letter example</h2>
      <div className="note">
        <p>[Your name]<br />[Date]</p>
        <p>Dear [name of your manager]</p>
        <p>I hereby resign from my job as [job title] at [company name]. My notice period is [4 weeks] and my last working day will be [date].</p>
        <p>I will finish or hand over my work before I leave. Please confirm my last day, my final pay and the leave days that will be paid out.</p>
        <p>Thank you for the opportunity to work here.</p>
        <p>Kind regards<br />[Your name]<br />[Phone number]</p>
      </div>
      <p><a href="/downloads/resignation-letter-template-south-africa.docx" download><strong>Download the resignation letter in Word</strong></a>. It is free and you do not need to sign up.</p>

      <h2>How much notice must you give?</h2>
      <GuideTable head={["Time in the job", "Minimum notice"]} rows={[
        ["6 months or less", <strong key="a">1 week</strong>],
        ["More than 6 months, up to 1 year", <strong key="b">2 weeks</strong>],
        ["1 year or more", <strong key="c">4 weeks</strong>],
      ]} />
      <p>Your contract can ask for more, such as a calendar month. Domestic and farm workers give 4 weeks after the first 6 months. Read our <Link href="/guides/notice-period">notice period guide</Link> to work out your last day.</p>

      <h2>Resignation with immediate effect</h2>
      <p>Write: &quot;I resign from my job with immediate effect. Please let me know if you agree that I do not have to work my notice period.&quot; If the employer does not agree, you have broken your contract. You will not be paid for the notice you did not work, and the employer could claim its loss in court.</p>

      <h2>Can I resign by email or WhatsApp?</h2>
      <p>Email is fine, because it is in writing and shows the date. WhatsApp can also count as writing, but it is easier to argue about. Send an email or a signed letter and keep proof that the employer got it.</p>

      <h2>Can the employer refuse my resignation?</h2>
      <p>No. A resignation does not need to be accepted. But you can only take it back if the employer agrees, so be sure before you send it.</p>

      <h2>What must you be paid when you resign?</h2>
      <ul>
        <li>your pay up to the last day</li>
        <li>annual leave you did not take, see <Link href="/guides/annual-leave-and-leave-pay">how leave pay is calculated</Link></li>
        <li>notice pay, if the employer does not want you to work the notice</li>
      </ul>
      <p>Severance pay is for <Link href="/guides/retrenchment-package">retrenchment</Link>, not for a resignation.</p>

      <h2>What papers must you get?</h2>
      <ul>
        <li><strong>A certificate of service.</strong> It shows your name, the employer&apos;s name and address, your job title, your start and end dates and your pay when you left. The reason for leaving is only added if you ask for it.</li>
        <li><strong>Your last payslip</strong>, and later your IRP5.</li>
        <li><strong>A <Link href="/guides/ui19-form">UI19 form</Link></strong> for UIF.</li>
      </ul>

      <h2>Can I claim UIF if I resign?</h2>
      <p>Normally not. UIF pays when you are dismissed or retrenched, or when a fixed term contract ends. If the employer made it impossible for you to stay, get advice from the CCMA before you resign. You can see who may claim in our <Link href="/guides/uif-benefits-calculator">UIF guide</Link>.</p>

      <h2>For employers</h2>
      <p>Confirm the last day in writing, then work out the final pay. In <Link href="/payroll-software">NexEra payroll software</Link> you enter the last day and the system works out the leave and pay that is owed.</p>
    </GuidePage>
  );
}
