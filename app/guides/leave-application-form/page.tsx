import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/leave-application-form");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

export default function Page() {
  return (
    <GuidePage guide={g} intro="A one page leave form that you can print or fill in on a computer, with the leave days the law gives." sources={[
      ["Basic Conditions of Employment Act, section 20: Annual leave", "https://www.acts.co.za/basic/bcoe97_20__annual_leave"],
      ["Basic Conditions of Employment Act, section 23: Proof of incapacity", "https://www.acts.co.za/basic/bcoe97_23__proof_of_incapacity"],
      ["Basic Conditions of Employment Act, section 27: Family responsibility leave", "https://www.acts.co.za/basic/bcoe97_27__family_responsibility_leave"],
    ]}>
      <p><a href="/downloads/leave-application-form-south-africa.docx" download><strong>Download the leave application form in Word</strong></a>. It is free and you do not need to sign up. Add your company name at the top and print it, or send it by email.</p>

      <h2>What is on the form?</h2>
      <ul>
        <li>name, employee number, department and manager</li>
        <li>the type of leave, with a box to tick</li>
        <li>first day, last day, number of days and the day back at work</li>
        <li>leave balance before and after, filled in by the office</li>
        <li>signature of the employee</li>
        <li>approved or declined, with a reason, and the manager&apos;s signature</li>
      </ul>

      <h2>How many days of leave does the law give?</h2>
      <GuideTable head={["Type of leave", "Minimum for a 5 day week", "Paid by the employer?"]} rows={[
        [<Link key="a" href="/guides/annual-leave-and-leave-pay">Annual leave</Link>, "15 working days a year", "Yes"],
        [<Link key="b" href="/guides/sick-leave">Sick leave</Link>, "30 working days in 3 years", "Yes"],
        [<Link key="c" href="/guides/family-responsibility-leave">Family leave</Link>, "3 days a year", "Yes"],
        [<Link key="d" href="/guides/parental-and-maternity-leave">Maternity and parental leave</Link>, "4 months and 10 days, shared by two working parents", "Not by law. UIF can pay"],
        ["Study leave", "Not in the law", "Only if your company gives it"],
        ["Unpaid leave", "Not in the law", "No"],
      ]} />
      <p>Your contract can give more, but not less. For the long weekends, see <Link href="/guides/public-holidays-2027">public holidays in 2027</Link>.</p>

      <h2>How to fill in a leave form</h2>
      <ol>
        <li>Count only the days you normally work. Leave out weekends and public holidays. Parental leave is the exception, because it counts every day.</li>
        <li>Hand it in early. Ask what notice your company wants for annual leave.</li>
        <li>For sick leave, fill it in when you are back and attach the sick note.</li>
        <li>Keep a copy with the signature.</li>
      </ol>

      <h2>When do I need a sick note?</h2>
      <p>The employer can ask for a medical certificate if you were away for <strong>more than 2 days in a row</strong>, or more than twice in 8 weeks. Without one, those days do not have to be paid. The note must be signed by a doctor or someone else who is registered to diagnose and treat patients.</p>

      <h2>Can the employer say no?</h2>
      <p>For annual leave, yes. The dates must be agreed, and if you cannot agree the employer chooses them. But the leave must be given within 6 months after the end of the leave year. The employer may not refuse sick leave to someone who is really ill.</p>

      <h2>Is a leave form required by law?</h2>
      <p>No. But it is the best proof that leave was asked for, approved and taken. Without it, it is hard to show how many days are left when someone resigns.</p>

      <h2>Leave without paper</h2>
      <p>In <Link href="/payroll-software">NexEra payroll software</Link>, staff ask for leave on their phone, the manager approves it, and the balance and payslip are updated.</p>
    </GuidePage>
  );
}
