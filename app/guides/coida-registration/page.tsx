import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { money } from "@/lib/salary";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/coida-registration");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

const payroll = 660000;

export default function Page() {
  return (
    <GuidePage guide={g} intro="Cover for injuries at work: who must register, what to have ready and what happens every year." sources={[
      ["South African Government: Register with the Compensation Fund", "https://www.gov.za/services/compensation-fund/register-compensation-fund"],
      ["Compensation for Occupational Injuries and Diseases Act 130 of 1993 (PDF)", "https://www.gov.za/sites/default/files/gcis_document/201409/act130of1993.pdf"],
      ["Compensation Fund notice 3753 of 2026: documents for an audit (PDF)", "https://www.gov.za/sites/default/files/gcis_document/202602/54043gen3753.pdf"],
      ["SEESA: Return of Earnings 2026 dates and amounts", "https://www.seesa.co.za/blog/coid-return-of-earnings-deadline-2026/"],
    ]}>
      <p>COIDA is the law that pays workers who are hurt or get sick because of their work. <strong>If you employ even one person, you must register with the Compensation Fund.</strong> Registering is free. After that you pay a yearly amount based on your salaries.</p>

      <h2>Who must register?</h2>
      <ul>
        <li>companies, close corporations and partnerships with employees</li>
        <li>sole owners who employ someone</li>
        <li>churches, schools and charities with employees</li>
        <li>households with a domestic worker or gardener</li>
      </ul>
      <p>Register as soon as you hire your first person. It is separate from <Link href="/guides/register-for-paye-and-uif">PAYE and UIF</Link>, so being registered with SARS does not cover you.</p>

      <h2>What you need</h2>
      <ul>
        <li>company registration papers, if you have a company</li>
        <li>a copy of the owner&apos;s ID</li>
        <li>proof of the business address</li>
        <li>your PAYE number, if you have one</li>
        <li>a short description of what the business does</li>
        <li>the number of employees and what you expect to pay them in the year</li>
      </ul>
      <p>The registration form is the <strong>W.As.2</strong>. The Fund can ask for more documents.</p>

      <h2>How to register</h2>
      <ol>
        <li>Go to the <a href="https://www.gov.za/services/compensation-fund/register-compensation-fund">government page for the Compensation Fund</a>. It links to the online service and the form.</li>
        <li>Register online, or complete the W.As.2 form if you cannot use the online service.</li>
        <li>Describe your work carefully. It decides your risk class, and that decides your rate.</li>
        <li>Send the documents and keep proof.</li>
        <li>Wait for your registration number, and use it on every return.</li>
      </ol>
      <p>Need help? Call the Fund on 0860 105 350 or write to cfcallcentre@labour.gov.za.</p>

      <h2>COIDA for domestic workers</h2>
      <p>If you employ a domestic worker, gardener or carer at home, you are the employer and must register. The steps are the same, with these differences:</p>
      <ul>
        <li>The smallest yearly amount is lower: {money(560, 0)} from 1 March 2026.</li>
        <li>You use your own ID and home address, not company papers.</li>
        <li>You must pay it yourself. It may not come off the worker&apos;s wage.</li>
      </ul>
      <p>You also need to register the worker for <Link href="/guides/register-for-paye-and-uif">UIF</Link> and give a <Link href="/domestic-worker-payslip-template">payslip</Link>.</p>

      <h2>What is the Return of Earnings?</h2>
      <p>Every year you tell the Fund what you paid your employees. This is the Return of Earnings, or ROE. For the 2026 season it had two parts:</p>
      <GuideTable head={["What you declare", "Period"]} rows={[
        ["What you actually paid", "1 March 2025 to 28 February 2026"],
        ["What you expect to pay", "1 March 2026 to 28 February 2027"],
      ]} />
      <p>The 2026 season ran from 1 April to 30 June 2026. The dates for 2027 had not been announced when we checked. If you missed 2026, send the return now, because the Fund can estimate your earnings and add a <strong>10% penalty</strong>.</p>

      <h2>What does COIDA cost? Tariffs and yearly amounts</h2>
      <p>The cost is your total salaries ÷ 100 × the rate for your type of work. Office work has a lower rate than building work. These rates are called the tariffs of assessment.</p>
      <p>Example only: with salaries of {money(payroll, 0)} a year and a rate of R1.10 for every R100, you pay {money(payroll, 0)} ÷ 100 × R1.10 = <strong>{money((payroll / 100) * 1.1, 0)}</strong> for the year. Your own rate is on your assessment.</p>
      <GuideTable head={["From 1 March 2026", "Amount"]} num={[1]} rows={[
        ["Smallest yearly amount for a business", money(1621, 0)],
        ["Smallest yearly amount for a household employer", money(560, 0)],
        ["Highest earnings counted per employee", money(668000, 0)],
      ]} />
      <p>The employer pays all of it. You may not deduct COIDA from an employee&apos;s salary.</p>

      <h2>How to get a Letter of Good Standing</h2>
      <p>This letter proves that you are registered and paid up. Clients, building sites and tenders often ask for it. To get it:</p>
      <ol>
        <li>send all your Returns of Earnings</li>
        <li>pay the assessment</li>
        <li>download the letter from the online service</li>
      </ol>
      <p>The letter has an end date, so check it before every tender. If a supplier gives you a letter and you are not sure about it, call the Fund with the registration number on it.</p>

      <h2>What if someone is hurt at work?</h2>
      <p>Get medical help first. Then report the accident to the Fund <strong>within 7 days</strong> of hearing about it, even if you think it was not work related.</p>

      <h2>Make next year easier</h2>
      <p>The Fund can ask for your EMP501 and a detailed payroll report, and the numbers should agree. If your <Link href="/payroll-software">payroll system</Link> can give you total pay per employee from March to February, the return is much quicker.</p>
    </GuidePage>
  );
}
