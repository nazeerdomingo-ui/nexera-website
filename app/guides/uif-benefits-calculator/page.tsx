import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import UifCalculator from "@/components/uif-calculator";
import { guide } from "@/lib/guides";
import { money } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";
import { benefit } from "@/lib/uif";

const g = guide("/guides/uif-benefits-calculator");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

const salary = 8000, ex = benefit(salary, 24), daily = (salary * 12) / 365;

export default function Page() {
  return (
    <GuidePage guide={g} intro="Work out how much UIF pays each month, for how long, and what employers of domestic workers must do." sources={[
      ["Unemployment Insurance Act, section 13: Calculation of benefits", "https://www.acts.co.za/unemployment-insurance-act-2001/13__calculation_of_benefits.php"],
      ["Unemployment Insurance Act, Schedule 2: the formula", "https://www.acts.co.za/unemployment-insurance-act-2001/schedule_2_mathematical_calculation_of_contributor_s_entitlement.php"],
      ["SARS: Unemployment Insurance Fund", "https://www.sars.gov.za/types-of-tax/unemployment-insurance-fund/"],
      ["International Social Security Association: South Africa", "https://www.issa.int/node/193612"],
      ["South African Government: How do I register my domestic worker with the UIF?", "https://www.gov.za/faq/government-services/how-do-i-register-my-domestic-worker-uif"],
    ]}>
      <p>UIF pays an unemployed person <strong>between 38% and 60% of their salary</strong>. Lower earners get the higher share. You earn one day of benefits for every four days you worked, up to 365 days. Pay above R17 712 a month does not count.</p>

      <h2>UIF calculator</h2>
      <UifCalculator />
      <p>This is an estimate. The Fund decides the final amount from the salary and dates your employer declared.</p>

      <h2>How much UIF will I get?</h2>
      <GuideTable head={["Monthly salary", "Share paid", "UIF for 30 days"]} rows={[4000, 6000, 8000, 12000, 17712].map((s) => {
        const b = benefit(s, 12);
        return [s === 17712 ? "R17 712 or more" : money(s, 0), `${b.pct.toFixed(1)}%`, <strong key={s}>{money(b.month)}</strong>];
      })} />
      <p>These amounts are for the first 238 days. From day 239 to day 365 the payment drops to 20% of salary.</p>

      <h2>How is UIF calculated?</h2>
      <p>For someone who earned {money(salary, 0)} a month and worked for two years:</p>
      <ol>
        <li>{money(salary, 0)} × 12 ÷ 365 = {money(daily)} a day.</li>
        <li>The formula in the Act gives a share of {ex.pct.toFixed(1)}%, which is <strong>{money(ex.daily)}</strong> a day.</li>
        <li>Two years is 730 days. 730 ÷ 4 = <strong>{ex.days} days</strong> of benefits.</li>
      </ol>
      <p>If the salary changes a lot from month to month, the Fund uses the average of the last six months.</p>

      <h2>Who can claim unemployment benefits?</h2>
      <p>You can claim if you were dismissed or retrenched, if your fixed term contract ended, or if the employer went insolvent. You must be registered as a work seeker and be able to work. Someone who simply resigned normally cannot claim.</p>
      <p>The law allows 12 months to apply, but government tells people to claim within six months. Do it as soon as you can. The employer must have sent the <Link href="/guides/ui19-form">UI19 form</Link>.</p>

      <h2>How to claim UIF, step by step</h2>
      <ol>
        <li>Ask your employer for the UI19 and a certificate of service.</li>
        <li>Register as a work seeker at a labour centre.</li>
        <li>Get the bank form UI2.8 stamped by your bank. Have your ID and last six payslips ready.</li>
        <li>Apply on <a href="https://uifonline.labour.gov.za/uifOnline/">UIF Online</a> or at a labour centre.</li>
        <li>Report on the dates they give you, so that the payments continue.</li>
      </ol>
      <p>To check your claim or how many days you have left, sign in on UIF Online. There is no fixed time for approval. Most delays come from missing employer declarations, so check that first.</p>

      <h2>UIF when working hours are cut</h2>
      <p>You may also claim if you still have a job but your hours and pay were reduced. Your income must fall below what UIF would have paid if you had lost the job, and you need enough days saved up.</p>

      <h2>UIF for domestic workers</h2>
      <p>An employer must register a domestic worker or gardener who works more than 24 hours a month. The employer pays 1% of the wage and takes another 1% from the worker&apos;s pay. On a wage of R5 000, that is R50 each and R100 in total.</p>
      <p>A domestic worker can claim if the employer dies. One who works for several people and loses one of those jobs can claim too, if the income left is less than UIF would have paid.</p>

      <h2>Maternity and parental benefits</h2>
      <p>These work differently. They pay 66% of salary, up to the same R17 712 limit, and do not use up your unemployment days. See our guide on <Link href="/guides/parental-and-maternity-leave">maternity and parental leave</Link>.</p>

      <h2>For employers</h2>
      <p>Wrong dates or a missing declaration can delay a claim. <Link href="/payroll-software">NexEra payroll software</Link> works out the UIF on every payslip and makes the declaration file for you. New employers can read <Link href="/guides/register-for-paye-and-uif">how to register for PAYE and UIF</Link>.</p>
    </GuidePage>
  );
}
