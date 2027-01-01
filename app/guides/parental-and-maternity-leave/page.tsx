import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { money } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/parental-and-maternity-leave");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

export default function Page() {
  return (
    <GuidePage guide={g} intro="The rules changed on 3 October 2025. Here is what applies now, for mothers, fathers and employers." sources={[
      ["Constitutional Court: Van Wyk and Others v Minister of Employment and Labour [2025] ZACC 20", "https://www.saflii.org/za/cases/ZACC/2025/20.html"],
      ["Lockton: South Africa proposes codification of gender neutral parental leave (October 2026)", "https://global.lockton.com/us/en/news-insights/south-africa-proposes-codification-of-gender-neutral-parental-leave-and-increased-severance-pay"],
      ["SARS: Unemployment Insurance Fund", "https://www.sars.gov.za/types-of-tax/unemployment-insurance-fund/"],
    ]}>
      <p>If both parents are employed, they now share <strong>4 months and 10 days</strong> of parental leave. A single parent, or the only parent with a job, gets at least <strong>4 months</strong>. This replaced the old rule of 4 months for the mother and 10 days for the father.</p>

      <h2>How much leave does each parent get?</h2>
      <GuideTable head={["Situation", "Leave by law"]} rows={[
        ["Single parent", <strong key="a">4 months in a row</strong>],
        ["Only one parent is employed", <strong key="b">4 months in a row for that parent</strong>],
        ["Both parents are employed", <strong key="c">4 months and 10 days, shared</strong>],
        ["Miscarriage in the last third of the pregnancy, or a stillborn child", <strong key="d">6 weeks</strong>],
      ]} />
      <p>The same rules cover parents of a child born through a surrogate, and parents who adopt a child younger than two.</p>

      <h2>What changed in October 2025?</h2>
      <p>The Constitutional Court found that the old leave rules treated parents unequally. It gave Parliament three years to change the law and set the rules on this page for the time in between. A bill was published for comment in February 2026. When we checked, it was not yet law.</p>

      <h2>How do parents share the leave?</h2>
      <ul>
        <li>They decide together. They can be off at the same time, one after the other, or a mix.</li>
        <li>Each parent must take their part in one unbroken block.</li>
        <li>If they cannot agree, the leave is split so that each gets as close as possible to half. It must then be finished within 4 months of the birth.</li>
      </ul>

      <h2>Rules for the mother</h2>
      <ul>
        <li>She can start leave from 4 weeks before the due date, or earlier if a doctor or midwife says it is needed.</li>
        <li>She may not work for 6 weeks after the birth, unless a doctor or midwife says she is fit to.</li>
        <li>These weeks count as part of the shared 4 months and 10 days.</li>
      </ul>

      <h2>Example: sharing the leave</h2>
      <p>Lerato and Sipho both work. Lerato takes 3 months in a row from the birth. That leaves 1 month and 10 days, which Sipho can take while she is at home or after she goes back to work, in one block.</p>

      <h2>Is maternity leave paid in South Africa?</h2>
      <p>The law does not make the employer pay. Many employers pay all or part of the salary, so read the contract or policy. An employee who contributes to UIF can claim from the fund. UIF counts pay only up to {money(17712, 0)} a month, so people who earn more get a smaller share of their salary.</p>
      <h2>How much does UIF pay for maternity leave?</h2>
      <p>UIF pays <strong>66% of your salary for up to 17.32 weeks</strong>, which is about 121 days.</p>
      <GuideTable head={["Monthly salary", "UIF for 30 days", "UIF for 121 days"]} rows={[5000, 8000, 12000, 17712].map((s) => {
        const d = (s * 12 * 0.66) / 365;
        return [s === 17712 ? "R17 712 or more" : money(s, 0), money(d * 30), <strong key={s}>{money(d * 121)}</strong>];
      })} />
      <ul>
        <li>You must have been in a job for at least 13 weeks before you apply.</li>
        <li>You can apply before the birth, and up to 12 months after it.</li>
        <li>If your employer also pays you, the two together may not be more than your normal pay.</li>
        <li>It does not use up your unemployment days.</li>
      </ul>
      <p>For parental benefits, the UIF law still says 10 days in a row, also at 66%. You can work out unemployment benefits with our <Link href="/guides/uif-benefits-calculator">UIF calculator</Link>.</p>
      <p>The court changed the leave but not the UIF law. This means the time a parent may take off and the time UIF will pay for can differ, mainly for fathers. Ask UIF what it will pay before you plan.</p>

      <h2>How much notice must you give?</h2>
      <p>Tell the employer in writing at least <strong>4 weeks</strong> before the leave starts. Give the start date and the date you will be back. For adoption or surrogacy it is one month. If that is not possible, do it as soon as you can.</p>

      <h2>What employers should do</h2>
      <ul>
        <li>change policies that still say 4 months for mothers and 10 days for fathers</li>
        <li>ask for the dates in writing, and how the parents will share the leave</li>
        <li>decide what the company pays and apply it fairly to all parents</li>
        <li>complete the <Link href="/guides/ui19-form">UI19 form</Link> so that the employee can claim</li>
        <li>keep <Link href="/guides/annual-leave-and-leave-pay">annual leave</Link> and <Link href="/guides/sick-leave">sick leave</Link> separate, as parental leave does not use them up</li>
      </ul>
    </GuidePage>
  );
}
