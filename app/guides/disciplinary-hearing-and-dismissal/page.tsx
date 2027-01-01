import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/disciplinary-hearing-and-dismissal");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

export default function Page() {
  return (
    <GuidePage guide={g} intro="When to give a warning, how to hold a fair hearing, and what the CCMA looks at after a dismissal." sources={[
      ["Code of Good Practice: Dismissal, Government Gazette 53294 of 4 September 2025 (PDF)", "https://www.gov.za/sites/default/files/gcis_document/202509/53294gen3470.pdf"],
      ["Labour Relations Act, section 191: Disputes about unfair dismissals", "https://www.acts.co.za/labour/191__disputes_about_unfair_dismissals_and_unfair_labour_practices"],
      ["Labour Relations Act, section 194: Limits on compensation", "https://www.acts.co.za/labour/194__limits_on_compensation"],
    ]}>
      <p>A dismissal in South Africa must have <strong>a fair reason and a fair process</strong>. Before you dismiss someone for misconduct, tell them what they are accused of, give them time to prepare, and listen to their side. The rules are in the new Code of Good Practice, which started on 4 September 2025.</p>

      <h2>What are the fair reasons for dismissal?</h2>
      <ul>
        <li><strong>Conduct:</strong> the person broke a rule, for example theft or staying away from work.</li>
        <li><strong>Capacity:</strong> the person cannot do the work, because of poor performance or bad health.</li>
        <li><strong>Operational requirements:</strong> the business must cut jobs. This is <Link href="/guides/retrenchment-package">retrenchment</Link> and has its own process.</li>
      </ul>
      <p>Some reasons are always unfair, such as pregnancy, taking part in a protected strike, or discrimination.</p>

      <h2>Verbal, written and final warnings</h2>
      <p>Discipline is there to correct people, not to punish them. For small problems, talk to the person first. Use warnings when it happens again.</p>
      <GuideTable head={["Step", "When to use it"]} rows={[
        [<strong key="a">Talk or counselling</strong>, "A small problem, the first time"],
        [<strong key="b">Verbal or written warning</strong>, "It happened again, or it was more serious"],
        [<strong key="c">Final written warning</strong>, "A serious problem, or warnings did not help"],
        [<strong key="d">Hearing and possible dismissal</strong>, "Serious misconduct, or misconduct after a final warning"],
      ]} />
      <p>The law does not say that you must give three warnings. One act of serious misconduct can be enough, if you can no longer work together. The Code also does not say how long a warning lasts, so put a period in your own rules and on the warning itself.</p>

      <h2>Written warning example</h2>
      <div className="note">
        <p>[Date]</p>
        <p>Dear [employee]</p>
        <p><strong>Written warning</strong></p>
        <p>On [date] you [say exactly what happened]. This breaks our rule that [rule]. We spoke about this on [date] and you said: [employee&apos;s answer].</p>
        <p>From now on we expect you to [what must change]. This warning is valid for [6] months. If it happens again, we may take further steps, which can include dismissal.</p>
        <p>[Name and signature of the manager]<br />[Employee&apos;s signature, only to show that they received it]</p>
      </div>
      <p><a href="/downloads/written-warning-and-hearing-notice-south-africa.docx" download><strong>Download the written warning and hearing notice in Word</strong></a>. It is free and you do not need to sign up.</p>
      <p>If the employee does not want to sign, ask a witness to sign that the warning was given. The warning still counts.</p>

      <h2>How to hold a disciplinary hearing</h2>
      <ol>
        <li><strong>Get the facts.</strong> Speak to witnesses and keep documents, photos and messages.</li>
        <li><strong>Give notice, preferably in writing.</strong> Say what the person is accused of in enough detail to understand it. Give the date, time and place.</li>
        <li><strong>Give time to prepare.</strong> The Code says a reasonable time. Many employers give at least 48 hours, and more if the case is complicated.</li>
        <li><strong>Allow help.</strong> The employee may bring a fellow employee or a trade union representative. Where you can, let them speak in a language they are comfortable with.</li>
        <li><strong>Hear both sides.</strong> Use someone who was not involved as the chairperson, if possible. Let the employee answer and ask questions.</li>
        <li><strong>Ask about the penalty too.</strong> The employee must get a chance to say why they should not be dismissed.</li>
        <li><strong>Decide, and put it in writing.</strong> Give the reasons, and say that the employee can go to the CCMA or bargaining council within 30 days.</li>
      </ol>
      <p>If the person is a union representative, tell and consult the union before you start.</p>

      <h2>Do small businesses need a formal hearing?</h2>
      <p>Not always. The new Code says that an enquiry does not have to be formal and must suit the size of the business. A small employer cannot be expected to run long investigations. But you must still tell the person what they did wrong and give them a real chance to answer before you decide. Write down what was said.</p>

      <h2>Questions to ask before you dismiss</h2>
      <ul>
        <li>Is there a rule, is it reasonable, and did the person know about it?</li>
        <li>How much harm was done?</li>
        <li>Did you treat other people the same way for the same thing?</li>
        <li>Would a warning fix the problem?</li>
        <li>How long has the person worked for you, and is their record clean?</li>
        <li>Did they admit it, and will they follow the rules from now on?</li>
      </ul>

      <h2>What if the employee does not come to the hearing?</h2>
      <p>Find out why. If there is a good reason, such as illness, move the date. If there is no good reason and you can prove that they got the notice, you can carry on without them and decide on the facts you have.</p>

      <h2>CCMA: how long does the employee have?</h2>
      <p>An employee must refer an unfair dismissal to the CCMA or a bargaining council within <strong>30 days</strong> of the dismissal, or of the final decision if there was an appeal. A late case can still be heard if there is a good reason.</p>
      <p>If the dismissal was unfair, the person can get the job back, or be paid up to <strong>12 months</strong> of salary. For reasons that are always unfair, such as pregnancy, it is up to <strong>24 months</strong>.</p>

      <h2>What must you pay after a dismissal?</h2>
      <ul>
        <li>pay for the days that were worked</li>
        <li>annual leave that was not taken, see <Link href="/guides/annual-leave-and-leave-pay">leave pay</Link></li>
        <li><Link href="/guides/notice-period">notice pay</Link>, unless it was a dismissal without notice for serious misconduct</li>
      </ul>
      <p>Give a <Link href="/guides/certificate-of-service">certificate of service</Link> and a <Link href="/guides/ui19-form">UI19</Link>. A person who was dismissed can claim UIF. You may not simply take money for damage or losses from the final pay, see <Link href="/guides/garnishee-orders-and-salary-deductions">salary deductions</Link>.</p>
      <p>Clear rules help. Put them in the <Link href="/guides/employment-contract-template">employment contract</Link> or in a short policy that everyone gets. For a difficult case, ask the CCMA or a labour lawyer before you dismiss.</p>
    </GuidePage>
  );
}
