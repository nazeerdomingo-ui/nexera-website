import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { money } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/sick-leave");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

const salary = 15000, day = (salary * 12) / 52 / 5;

export default function Page() {
  return (
    <GuidePage guide={g} intro="How many days you get, when you need a doctor's note, and what the employer must pay." sources={[
      ["Basic Conditions of Employment Act, section 22: Sick leave", "https://www.acts.co.za/basic/bcoe97_22__sick_leave"],
      ["Basic Conditions of Employment Act, section 23: Proof of incapacity", "https://www.acts.co.za/basic/bcoe97_23__proof_of_incapacity"],
      ["Basic Conditions of Employment Act 75 of 1997, as first published (PDF)", "https://www.gov.za/sites/default/files/gcis_document/201409/a75-97.pdf"],
    ]}>
      <p>In South Africa you get <strong>six weeks of paid sick leave every three years</strong>. That is 30 days if you work five days a week and 36 days if you work six. In the first six months of a job you get one day for every 26 days worked.</p>

      <h2>How many sick days do you get?</h2>
      <GuideTable head={["Days worked each week", "Paid sick days in three years"]} rows={[
        ["6 days", <strong key="a">36 days</strong>],
        ["5 days", <strong key="b">30 days</strong>],
        ["3 days", <strong key="c">18 days</strong>],
        ["1 day", <strong key="d">6 days</strong>],
      ]} />
      <p>The law counts in three year cycles, not per year. The cycle starts on your first day at work, and a new one starts three years later. Days you did not use fall away and are not paid out. People who work less than 24 hours a month for the employer are not covered.</p>

      <h2>Sick leave in the first six months</h2>
      <p>A new employee earns 1 paid sick day for every 26 days worked. That is about one a month. After six months the full 30 or 36 days are open, and the employer may take off the days already used.</p>

      <h2>When do you need a doctor&apos;s note?</h2>
      <p>The employer can ask for a medical certificate before paying if you were away:</p>
      <ul>
        <li>for more than two days in a row, or</li>
        <li>more than twice in eight weeks, even for one day at a time.</li>
      </ul>
      <p>Without the certificate, the employer does not have to pay for those days. A contract or company policy can have its own rules for reporting that you are sick, such as phoning before the shift starts.</p>

      <h2>Who may sign a sick note?</h2>
      <p>A doctor, or someone else who is certified to diagnose and treat patients and is registered with a professional council set up by law. The note must say that you could not work because of illness or injury for the whole time you were away.</p>

      <h2>Sick on a Monday or Friday</h2>
      <p>The law has no special rule for Mondays and Fridays. The same test applies: more than two days in a row, or more than twice in eight weeks. An employer who sees a pattern can still talk to the employee about it.</p>

      <h2>What is one sick day worth?</h2>
      <p>You get the wage you would have earned for that day, on your normal payday. For someone on {money(salary, 0)} a month who works five days a week:</p>
      <ol>
        <li>{money(salary, 0)} × 12 ÷ 52 = {money((salary * 12) / 52)} a week.</li>
        <li>{money((salary * 12) / 52)} ÷ 5 = <strong>{money(day)}</strong> a day.</li>
      </ol>
      <p>While there are paid sick days left, the monthly salary stays the same. This amount matters only when a day is unpaid.</p>

      <h2>What if the sick leave is used up?</h2>
      <p>The employer can treat more sick days as unpaid leave, or you can agree to use <Link href="/guides/annual-leave-and-leave-pay">annual leave</Link>. An employee who is off for long without pay may be able to claim illness benefits from UIF. An injury at work is different and falls under <Link href="/guides/coida-registration">COIDA</Link>.</p>

      <h2>Can you be sick during annual leave or notice?</h2>
      <p>Annual leave may not run at the same time as sick leave, so send the medical certificate to the employer. Sick leave can run during a <Link href="/guides/notice-period">notice period</Link>.</p>

      <h2>What if your child is sick?</h2>
      <p>Your own sick leave is only for when you are ill. For a sick child, use <Link href="/guides/family-responsibility-leave">family responsibility leave</Link>, which is 3 paid days a year.</p>

      <h2>For employers</h2>
      <ul>
        <li>record every sick day, with the certificate</li>
        <li>keep the start date of each employee&apos;s three year cycle</li>
        <li>show unpaid days clearly on the payslip</li>
      </ul>
      <p><Link href="/payroll-software">NexEra payroll software</Link> keeps these balances for you, and staff can see their own in the portal.</p>
    </GuidePage>
  );
}
