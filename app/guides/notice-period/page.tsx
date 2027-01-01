import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { money } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/notice-period");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

const salary = 20000, week = (salary * 12) / 52;

export default function Page() {
  return (
    <GuidePage guide={g} intro="The legal minimum for employees and employers, with examples." sources={[
      ["Basic Conditions of Employment Act, section 37: Notice of termination", "https://www.acts.co.za/basic/bcoe97_37__notice_of_termination_of_employment"],
      ["Basic Conditions of Employment Act 75 of 1997, as first published (PDF)", "https://www.gov.za/sites/default/files/gcis_document/201409/a75-97.pdf"],
      ["Werksmans: What does it mean to give a month's notice?", "https://werksmans.com/what-does-it-mean-to-give-a-months-notice/"],
      ["Werksmans: The pitfalls of resignation", "https://werksmans.com/the-pitfalls-of-resignation/"],
      ["Western Cape Government: The Basic Conditions of Employment Act", "https://www.westerncape.gov.za/basic-conditions-employment-act"],
    ]}>
      <p>In South Africa the minimum notice is <strong>1 week in the first 6 months, 2 weeks up to 1 year, and 4 weeks after 1 year</strong>. The same minimum applies if the employee resigns or the employer ends the job.</p>

      <h2>Notice period by length of service</h2>
      <GuideTable head={["Time in the job", "Minimum notice"]} rows={[
        ["6 months or less", <strong key="a">1 week</strong>],
        ["More than 6 months, up to 1 year", <strong key="b">2 weeks</strong>],
        ["1 year or more", <strong key="c">4 weeks</strong>],
        ["Domestic or farm worker, more than 6 months", <strong key="d">4 weeks</strong>],
      ]} />
      <p>These rules are in section 37 of the Basic Conditions of Employment Act. They do not cover people who work less than 24 hours a month for the employer.</p>

      <h2>Notice period during probation</h2>
      <p>Probation does not remove the need for notice. The same table applies, so someone in the first 6 months must give or get at least <strong>1 week</strong>. The contract can ask for more, as long as it is the same for both sides.</p>

      <h2>What does a calendar month notice mean?</h2>
      <p>A calendar month normally runs from the first to the last day of a month. If you resign on 10 March, notice of one calendar month usually ends on <strong>30 April</strong>. Notice of 30 days would end on 9 April. Contracts word this differently, so read yours first.</p>
      <p>If the contract gives a calendar month, then the contract applies, because it gives more than the minimum. A contract cannot give less than the law, and it cannot ask the employee for longer notice than the employer must give.</p>

      <h2>Must notice be in writing?</h2>
      <p>Yes, unless the employee cannot read or write. A dated letter or email is enough. Say what the last working day will be. You can copy our free <Link href="/guides/resignation-letter">resignation letter</Link>.</p>

      <h2>Example: when is the last day?</h2>
      <p>Thandi has worked for three years and resigns in writing on Friday 5 March 2027. Counting 28 days from the next day, her notice ends on <strong>Friday 2 April 2027</strong>. If her contract says one calendar month, use the rule in the contract instead.</p>

      <h2>Can notice and leave overlap?</h2>
      <p>An employer may not give notice while the employee is on leave. Notice from the employer also may not run at the same time as annual leave, but it can run at the same time as sick leave. Leave that is still owed at the end must be <Link href="/guides/annual-leave-and-leave-pay">paid out</Link>.</p>

      <h2>How to calculate notice pay</h2>
      <p>An employer can pay the employee instead of asking them to work the notice. Work out one week of pay, then multiply by the number of weeks.</p>
      <ol>
        <li>Monthly salary of {money(salary, 0)} × 12 = {money(salary * 12, 0)}.</li>
        <li>{money(salary * 12, 0)} ÷ 52 = {money(week)} a week.</li>
        <li>{money(week)} × 4 weeks = <strong>{money(week * 4)}</strong>.</li>
      </ol>
      <p>If the employee resigns and the employer says they do not have to work the notice, the employer must still pay for it, unless both agree otherwise. Notice pay is taxed like normal salary.</p>

      <h2>Can an employer refuse a resignation?</h2>
      <p>No. Labour law treats a resignation as the employee&apos;s own decision, so it does not need to be accepted. The employer can still hold the person to the notice period. If the employee changes their mind, they need the employer to agree.</p>

      <h2>Can you resign without working your notice?</h2>
      <p>Only if the employer agrees. Otherwise the employee has broken the contract. The employer does not pay for days that were not worked, and could claim its loss in court.</p>

      <h2>Can an employer deduct notice pay?</h2>
      <p>Not without a legal reason. Section 34 of the Act allows a deduction only if the employee agreed to it in writing, or a law, collective agreement, court order or arbitration award allows it. Pay for days already worked and leave owed must still be paid. Get advice or check with the CCMA first.</p>

      <h2>Can a job end without notice?</h2>
      <p>Only for a reason the law accepts, such as serious misconduct. The employer must still follow a fair process. Giving notice does not make an unfair dismissal fair.</p>

      <h2>Last payday checklist</h2>
      <ul>
        <li>pay up to the last day, plus any notice pay</li>
        <li>leave that was not taken</li>
        <li>a certificate of service</li>
        <li>the <Link href="/guides/ui19-form">UI19 form</Link> with the correct code</li>
      </ul>
    </GuidePage>
  );
}
