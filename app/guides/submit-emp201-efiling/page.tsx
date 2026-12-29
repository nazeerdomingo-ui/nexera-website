import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { money, pay } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/submit-emp201-efiling");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

const staff = [["Employee 1", 15000], ["Employee 2", 25000], ["Employee 3", 40000]] as const;
const rows = staff.map(([name, s]) => ({ name, s, p: pay(s, { sdl: true }) }));
const sum = (f: (r: (typeof rows)[number]) => number) => rows.reduce((a, r) => a + f(r), 0);
const paye = sum((r) => r.p.paye), uif = sum((r) => r.p.uif * 2), sdl = sum((r) => r.p.sdl);

export default function Page() {
  return (
    <GuidePage guide={g} intro="What to have ready, where to click, and how to fix a mistake." sources={[
      ["SARS: How to complete and send the EMP201 on eFiling", "https://www.sars.gov.za/faq/faq-how-do-i-complete-and-send-the-monthly-employer-declaration-emp201-on-efiling/"],
      ["SARS: Completing the EMP201", "https://www.sars.gov.za/types-of-tax/pay-as-you-earn/completing-the-monthly-employer-declaration-emp201/"],
      ["SARS: Skills Development Levy", "https://www.sars.gov.za/types-of-tax/skills-development-levy/"],
    ]}>
      <p>The EMP201 is the monthly return where an employer tells SARS how much PAYE, UIF and SDL is due. <strong>File it and pay by the 7th of the next month.</strong> If the 7th is on a weekend or public holiday, the deadline is the last business day before it.</p>

      <h2>What to have ready</h2>
      <ul>
        <li>your eFiling login, with your PAYE number linked to it</li>
        <li>the total PAYE you deducted for the month</li>
        <li>the total UIF, from employees and from you</li>
        <li>the total SDL, if you must pay it</li>
        <li>any Employment Tax Incentive (ETI) you are claiming</li>
      </ul>

      <h2>How to submit the EMP201, step by step</h2>
      <ol>
        <li>Log in to SARS eFiling.</li>
        <li>Click <strong>Returns</strong>, then <strong>Returns Issued</strong> on the left.</li>
        <li>Choose <strong>Employees&apos; Tax (EMP201)</strong>.</li>
        <li>Select the month on the right and click <strong>Request Return</strong>.</li>
        <li>Click <strong>Open</strong>, then click <strong>EMP201</strong>.</li>
        <li>Fill in the PAYE, SDL and UIF amounts, and ETI if it applies.</li>
        <li>Check the totals and click <strong>File Return</strong>.</li>
        <li>Make sure the status changes to <strong>Filed through eFiling</strong>.</li>
        <li>Pay the amount, using the payment reference number on the form.</li>
      </ol>
      <p>You must file before you can pay. The payment reference number has 19 digits and is different for every month, so do not use last month&apos;s number.</p>

      <h2>How to submit the EMP201 on e@syFile Employer</h2>
      <ol>
        <li>Open the latest version of e@syFile Employer and choose the EMP201 for the month.</li>
        <li>Check the employer and contact details.</li>
        <li>Fill in the PAYE, SDL and UIF, and ETI if you claim it.</li>
        <li>Complete the declaration, submit it to SARS and keep the receipt.</li>
        <li>Pay on eFiling or by EFT with the payment reference number.</li>
      </ol>
      <p>Do not print the form and take it to a branch. SARS does not accept EMP201s printed from e@syFile.</p>

      <h2>Example: adding up the amounts</h2>
      <p>A business has three employees under 65, with no medical aid, and it must pay SDL.</p>
      <GuideTable head={["", "Salary", "PAYE", "UIF (both parts)", "SDL"]} num={[1, 2, 3, 4]} rows={[
        ...rows.map((r) => [r.name, money(r.s, 0), money(r.p.paye), money(r.p.uif * 2), money(r.p.sdl)]),
        [<strong key="t">Total</strong>, money(sum((r) => r.s), 0), money(paye), money(uif), money(sdl)],
      ]} />
      <p>The payment to SARS is {money(paye)} + {money(uif)} + {money(sdl)} = <strong>{money(paye + uif + sdl)}</strong>.</p>

      <h2>Why is the EMP201 not showing on eFiling?</h2>
      <p>Check these first:</p>
      <ul>
        <li>You are in the right profile. The EMP201 belongs to the business, not to your own tax profile.</li>
        <li>PAYE is registered and linked to that eFiling profile.</li>
        <li>You selected the right month and clicked <strong>Request Return</strong>. The form does not open by itself.</li>
      </ul>
      <p>If it is still missing, call SARS on 0800 00 7277.</p>

      <h2>What is the difference between EMP201 and EMP501?</h2>
      <GuideTable head={["", "EMP201", "EMP501"]} rows={[
        [<strong key="a">What it is</strong>, "Monthly return", "Reconciliation of the whole period"],
        [<strong key="b">How often</strong>, "Every month", "Twice a year"],
        [<strong key="c">What it shows</strong>, "Total PAYE, UIF and SDL due", "That your returns, payments and IRP5s agree"],
        [<strong key="d">Do you pay with it?</strong>, "Yes", "Only if there is a shortfall"],
      ]} />
      <p>See the <Link href="/guides/emp201-emp501-dates-2027">EMP501 deadline for 2027</Link>.</p>

      <h2>How to fix a mistake after filing</h2>
      <p>You can revise an EMP201. Open the same month again and ask for a correction. The old amounts will be filled in, so change only what is wrong and file it again. If more tax is due, pay it at once to limit the interest. Do not add the difference to next month&apos;s return.</p>

      <h2>Do you file if nobody was paid?</h2>
      <p>If you are registered as an employer, file the return every month, even when the amount is zero. Keep copies for five years.</p>
      <p>See all the <Link href="/guides/emp201-emp501-dates-2027">EMP201 due dates for 2027</Link>, or read <Link href="/guides/how-to-calculate-paye">how to calculate the PAYE</Link>. If you would rather not file it yourself, our <Link href="/payroll-outsourcing">payroll outsourcing</Link> includes the EMP201 every month.</p>
    </GuidePage>
  );
}
