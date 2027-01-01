import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import TwoPotCalculator from "@/components/two-pot-calculator";
import { guide } from "@/lib/guides";
import { money, pay } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/two-pot-withdrawal");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

const tax = (salary: number, out: number) => pay(salary, { bonus: out }).paye - pay(salary).paye;
const row = (salary: number) => [<strong key="s">{money(salary, 0)}</strong>, money(10000 - tax(salary, 10000)), money(30000 - tax(salary, 30000)), money(tax(salary, 30000))];

export default function Page() {
  return (
    <GuidePage guide={g} intro="See what is left after tax, how often you can take money out, and what to check before you apply." sources={[
      ["SARS: Tax implications of the two pot retirement system", "https://www.sars.gov.za/latest-news/tax-directives-enhancements-and-tax-implications-of-the-two-pot-retirement-system/"],
      ["SARS: Two Pot Retirement System, questions and answers", "https://www.sars.gov.za/two-pot-retirement-system/"],
      ["National Treasury: Two pot questions and answers, August 2024 (PDF)", "https://archive.treasury.gov.za/comm_media/press/2024/2024%20Two-pot%20System%20Updated%20%20FAQ%20August%202024.pdf"],
    ]}>
      <p>You can take money from your savings pot <strong>once in every tax year</strong>, and it must be at least <strong>R2 000</strong>. The full amount is taxed at your normal rate, from 18% to 45%. On a salary of R25 000 a month, a withdrawal of R30 000 pays out about <strong>{money(30000 - tax(25000, 30000), 0)}</strong> after tax.</p>

      <h2>Two pot withdrawal calculator</h2>
      <p>This uses the SARS rates for 1 March 2026 to 28 February 2027.</p>
      <TwoPotCalculator />
      <p>This is an estimate. SARS decides the final tax, and your fund can also take off an administration fee. Other income, such as rent or a bonus, can push the tax up.</p>

      <h2>How much will I get after tax?</h2>
      <GuideTable num={[0, 1, 2, 3]} head={["Monthly salary", "Take out R10 000, get", "Take out R30 000, get", "Tax on R30 000"]} rows={[8000, 15000, 25000, 40000, 60000].map(row)} />
      <p>For someone under 65 with no other income.</p>

      <h2>What are the pots?</h2>
      <GuideTable head={["Pot", "What goes in", "When you can use it"]} rows={[
        [<strong key="a">Savings pot</strong>, "One third of what you pay in since 1 September 2024, plus a once off start amount", "Once every tax year, R2 000 or more"],
        [<strong key="b">Retirement pot</strong>, "Two thirds of what you pay in since 1 September 2024", "Only when you retire, normally as a monthly pension"],
        [<strong key="c">Vested pot</strong>, "What you saved up to 31 August 2024, less the start amount", "The old rules still apply"],
      ]} />
      <p>The start amount was 10% of your savings on 31 August 2024, up to R30 000. It was added only once. It is not an amount you get every year.</p>
      <p>Members of a provident fund who were 55 or older on 1 March 2021 are only in the system if they chose to join.</p>

      <h2>How to apply</h2>
      <ol>
        <li><strong>Check your tax.</strong> You need a tax number, and all your tax returns must be in. Dial *134*7277# or use SARS eFiling to check.</li>
        <li><strong>Apply to your retirement fund.</strong> SARS does not pay the money and your employer normally does not either. Ask HR which fund you belong to if you are not sure.</li>
        <li><strong>The fund asks SARS for a tax directive.</strong> This tells the fund how much tax to take off.</li>
        <li><strong>The fund pays you</strong> what is left after the tax and any debt you owe SARS.</li>
      </ol>
      <div className="note">Once the fund has sent your request to SARS, you cannot cancel it.</div>

      <h2>Can SARS take my withdrawal?</h2>
      <p>Yes, if you owe tax. SARS tells the fund to take the debt off before you are paid. If you have a payment arrangement with SARS and it is up to date, the debt is not taken off. A garnishee order on your salary does not count as a payment arrangement.</p>

      <h2>Why was my withdrawal declined?</h2>
      <ul>
        <li>You do not have a tax number, or the number is wrong.</li>
        <li>You have tax returns that are late.</li>
        <li>Your name or ID number at the fund is not the same as at SARS.</li>
        <li>You have less than R2 000 in the savings pot.</li>
        <li>You already took money out in this tax year.</li>
      </ul>

      <h2>When can I withdraw again?</h2>
      <p>Your next chance starts on the first day of the new tax year. If you took money out between 1 March 2026 and 28 February 2027, you can apply again from <strong>1 March 2027</strong>.</p>

      <h2>What happens if I resign or am retrenched?</h2>
      <p>You can take the savings pot if you have not used it this tax year, and the vested pot under the old rules. The retirement pot must stay in a fund until you retire, even after a <Link href="/guides/retrenchment-package">retrenchment</Link>. National Treasury is looking at help for retrenched people with no income, but that is not law yet.</p>

      <h2>Should I take the money?</h2>
      <p>Taking it early costs you twice. You pay tax at your full rate now, and the money stops growing for your retirement. If it is not urgent, leaving it in is cheaper: when you retire, the first R550 000 of your lump sums is tax free. Speak to your fund or a licensed adviser about your own case.</p>

      <h2>For employers</h2>
      <p>The tax on a withdrawal is between the employee, the fund and SARS. It does not go on your payslip or your <Link href="/guides/submit-emp201-efiling">EMP201</Link>. Keep taking off PAYE and pension as normal. The <Link href="/guides/tax-tables-2027">tax tables for 2027</Link> show the rates.</p>
    </GuidePage>
  );
}
