import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/family-responsibility-leave");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

export default function Page() {
  return (
    <GuidePage guide={g} intro="How many days you get, for which reasons, who counts as family, and what proof the employer can ask for." sources={[
      ["Basic Conditions of Employment Act, section 27: Family responsibility leave", "https://www.acts.co.za/basic/bcoe97_27__family_responsibility_leave"],
      ["Sectoral Determination 7: Family responsibility leave for domestic workers", "https://www.acts.co.za/basic-conditions-of-employment-act-1997/sd7_nr1068_21__family_responsibility_leave.php"],
      ["Western Cape Government: The Basic Conditions of Employment Act", "https://www.westerncape.gov.za/basic-conditions-employment-act"],
    ]}>
      <p>In South Africa you get <strong>3 days of paid family responsibility leave a year</strong>. You can use it when your child is sick or when a close family member dies. You must have worked for the employer for longer than 4 months and work at least 4 days a week.</p>

      <h2>Reasons for family responsibility leave</h2>
      <GuideTable head={["Reason", "Covered by the law?"]} rows={[
        ["Your child is sick", <strong key="a">Yes</strong>],
        ["Death of your husband, wife or life partner", <strong key="b">Yes</strong>],
        ["Death of your parent, adoptive parent or grandparent", <strong key="c">Yes</strong>],
        ["Death of your child, adopted child or grandchild", <strong key="d">Yes</strong>],
        ["Death of your brother or sister", <strong key="e">Yes</strong>],
        ["Your parent, husband or wife is sick", "No"],
        ["Death of an aunt, uncle, cousin or parent in law", "No"],
        ["Birth of your child", "No, this is now parental leave"],
      ]} />
      <p>Many contracts and company policies give more than this, so read yours too.</p>

      <h2>How many days for a death in the family?</h2>
      <p>Three days in total for the year, not three days for each death. If you already used two days for a sick child, one day is left. After that you can ask for annual leave or unpaid leave.</p>

      <h2>Can I take leave for a sick parent?</h2>
      <p>Not as family responsibility leave under the Act, which mentions only a sick child. Ask your employer for <Link href="/guides/annual-leave-and-leave-pay">annual leave</Link> or unpaid leave, and check the company policy.</p>

      <h2>What proof does the employer need?</h2>
      <p>The employer may ask for reasonable proof before paying. Examples are a doctor&apos;s note for the child, a death certificate, or a funeral notice. Without proof, the employer may treat the day as unpaid.</p>

      <h2>Is family responsibility leave paid?</h2>
      <p>Yes, at your normal wage for the day, on your normal payday. You can also take only part of a day.</p>

      <h2>When do the days start again?</h2>
      <p>You get three new days in each annual leave cycle, which is every 12 months from the day you started. Days that you do not use fall away. They are not carried over and not paid out.</p>

      <h2>Who does not get it?</h2>
      <ul>
        <li>people who have worked for the employer for 4 months or less</li>
        <li>people who work fewer than 4 days a week for the employer</li>
        <li>people who work less than 24 hours a month for the employer</li>
      </ul>

      <h2>5 days for domestic workers</h2>
      <p>Domestic workers have their own rules and get <strong>5 days</strong> a year. They must also have worked for longer than 4 months, for at least 4 days a week. Some bargaining councils and government departments also give more than 3 days.</p>

      <h2>Birth of a child</h2>
      <p>Until 2019 a father could use these days when his child was born. That part was removed when <Link href="/guides/parental-and-maternity-leave">parental leave</Link> started, and the parental leave rules changed again in October 2025.</p>

      <h2>For employers</h2>
      <p>Record the days apart from annual and <Link href="/guides/sick-leave">sick leave</Link>, and keep the proof. <Link href="/payroll-software">NexEra payroll software</Link> keeps a separate balance for each type of leave, and staff can apply in the portal.</p>
    </GuidePage>
  );
}
