import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { money } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/garnishee-orders-and-salary-deductions");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

const basic = 12000;

export default function Page() {
  return (
    <GuidePage guide={g} intro="What an employer may take off your pay, how much a garnishee order can be, and what the employer must do." sources={[
      ["Basic Conditions of Employment Act, section 34: Deductions", "https://www.acts.co.za/basic/bcoe97_34__deductions_and_other_acts_concerning_remuneration"],
      ["Magistrates' Courts Act, section 65J: Emoluments attachment orders", "https://www.acts.co.za/magistrates-courts-lower-courts-act-1944/65j_emoluments_attachment_orders"],
      ["Maintenance Act 99 of 1998 (PDF)", "https://www.justice.gov.za/legislation/acts/1998-099.pdf"],
    ]}>
      <p>An employer may only take money off your pay if <strong>you agreed in writing or a law, court order or similar ruling allows it</strong>. Garnishee orders for ordinary debt may not take more than <strong>25% of your basic salary</strong>, for all such orders together.</p>

      <h2>Which salary deductions are allowed?</h2>
      <GuideTable head={["Deduction", "Is your written agreement needed?"]} rows={[
        ["PAYE and UIF", "No, the law requires them"],
        ["Court orders, such as garnishee and maintenance orders", "No"],
        ["Union or bargaining council amounts in a collective agreement", "No"],
        ["Staff loan or goods bought from the employer", <strong key="a">Yes</strong>],
        ["Loss or damage you caused", <strong key="b">Yes, and a fair process first</strong>],
      ]} />

      <h2>Can an employer deduct money for damage or loss?</h2>
      <p>Only if all of these are true:</p>
      <ul>
        <li>it happened at work and was your fault</li>
        <li>you had a fair chance to give your side</li>
        <li>you agreed in writing to the deduction</li>
        <li>the total is not more than the real loss</li>
        <li>the deductions are not more than a quarter of your pay in money</li>
      </ul>
      <p>So an employer cannot simply take a till shortage or a broken phone off your salary.</p>

      <h2>What if the employer paid you too much?</h2>
      <p>The employer may ask you to pay back money that was paid because of a mistake in working out your pay. It is best to agree in writing on how much comes off each month.</p>

      <h2>What is a garnishee order?</h2>
      <p>It is a court order that tells your employer to take money off your salary and pay it to someone you owe. The legal name is an emoluments attachment order. A court must approve it, and the sheriff must deliver it to the employer.</p>

      <h2>How much can a garnishee order take?</h2>
      <p>For someone with a basic salary of {money(basic, 0)} a month:</p>
      <ol>
        <li>{money(basic, 0)} × 25% = <strong>{money(basic * 0.25, 0)}</strong>. This is the most that can come off for all these orders together.</li>
        <li>If one order already takes R2 000, a second one can take at most {money(basic * 0.25 - 2000, 0)}.</li>
      </ol>
      <p>Basic salary here means yearly gross salary divided by 12, without overtime or other allowances.</p>

      <h2>What must the employer do?</h2>
      <ul>
        <li><strong>Start on time.</strong> For monthly pay, the first deduction is at the end of the month after the order was delivered. An order delivered in March starts at the end of April.</li>
        <li><strong>Keep the statements.</strong> The creditor must send a free statement every three months, to the employer and the employee.</li>
        <li><strong>Stop on time.</strong> An employer who carries on for no good reason after the debt is paid must pay the extra back to the employee.</li>
      </ul>
      <p>The employer may keep up to 5% of the amount deducted for the work. It comes off the creditor&apos;s money, not the employee&apos;s. On a deduction of R1 000, the employer can keep R50 and pays over R950.</p>

      <h2>Maintenance orders come first</h2>
      <p>A maintenance order must be paid before other court orders. The 25% limit above is a rule for ordinary debt. With maintenance, the court decides the amount. An employer that does not pay it over can be made to pay it. If the employee leaves, the employer must tell the maintenance officer within seven days.</p>

      <h2>What happens when you change jobs?</h2>
      <p>A garnishee order does not end. You must keep paying, and the order can be delivered to your new employer.</p>

      <h2>What can you do about a wrong order?</h2>
      <p>Ask for a statement of what you still owe. You and your employer may both dispute the order or the balance at the court. Legal Aid South Africa or an attorney can help you.</p>

      <h2>For employers</h2>
      <p>Keep every order and written agreement with the employee&apos;s records, and show each deduction on the payslip. <Link href="/payroll-software">NexEra payroll software</Link> lets you add these deductions for each person. Find out what happens to final pay in our <Link href="/guides/notice-period">notice period guide</Link>.</p>
    </GuidePage>
  );
}
