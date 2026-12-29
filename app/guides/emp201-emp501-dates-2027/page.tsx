import Link from "next/link";
import GuidePage from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/emp201-emp501-dates-2027");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

const dates = [
  ["December 2026", "Thursday 7 January 2027", ""],
  ["January 2027", "Friday 5 February 2027", "The 7th is a Sunday"],
  ["February 2027", "Friday 5 March 2027", "The 7th is a Sunday"],
  ["March 2027", "Wednesday 7 April 2027", ""],
  ["April 2027", "Friday 7 May 2027", ""],
  ["May 2027", "Monday 7 June 2027", ""],
  ["June 2027", "Wednesday 7 July 2027", ""],
  ["July 2027", "Friday 6 August 2027", "The 7th is a Saturday"],
  ["August 2027", "Tuesday 7 September 2027", ""],
  ["September 2027", "Thursday 7 October 2027", ""],
  ["October 2027", "Friday 5 November 2027", "The 7th is a Sunday"],
  ["November 2027", "Tuesday 7 December 2027", ""],
];

export default function Page() {
  return (
    <GuidePage guide={g} intro="The annual EMP501 is due by 31 May 2027. The EMP201 is due by the 7th of each month, and in 2027 four months have an earlier date." sources={[
      ["SARS: Completing the monthly employer declaration (EMP201)", "https://www.sars.gov.za/types-of-tax/pay-as-you-earn/completing-the-monthly-employer-declaration-emp201/"],
      ["SARS: Pay As You Earn, including EMP501 penalties", "https://www.sars.gov.za/types-of-tax/pay-as-you-earn/"],
      ["SARS: PAYE reconciliations", "https://www.sars.gov.za/types-of-tax/pay-as-you-earn/reconciliations/"],
      ["Western Cape High Court, 2021: 10% penalty on late employees' tax", "https://www.saflii.org/za/cases/ZAWCHC/2021/165.html"],
    ]}>
      <p>You must submit your EMP201 and pay SARS by the 7th of the month after the payroll month. If the 7th falls on a weekend or public holiday, the due date moves <strong>back</strong> to the last business day before it. It never moves forward.</p>

      <h2>EMP201 due dates for 2027</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Payroll month</th><th>Submit and pay by</th><th>Why it is early</th></tr></thead>
          <tbody>{dates.map(([m, d, n]) => <tr key={m}><td>{m}</td><td><strong>{d}</strong></td><td>{n}</td></tr>)}</tbody>
        </table>
      </div>
      <p>We worked these dates out from the SARS rule and the 2027 calendar. The months to watch are February, March, August and November. No public holiday changes a date in 2027, unless a new one is declared.</p>

      <h2>What goes on the EMP201</h2>
      <p>The EMP201 tells SARS how much you owe for the month:</p>
      <ul>
        <li><strong>PAYE</strong>: the income tax you took off your employees&apos; pay</li>
        <li><strong>UIF</strong>: 1% from the employee and 1% from you</li>
        <li><strong>SDL</strong>: 1% of pay, if your yearly payroll is more than R500 000</li>
        <li><strong>ETI</strong>: the Employment Tax Incentive, if you claim it</li>
      </ul>
      <p>Here is <Link href="/guides/submit-emp201-efiling">how to submit the EMP201 step by step</Link>, on eFiling or e@syFile Employer. SARS does not accept it by email, by fax or on paper. Submit the EMP201 before you pay, and use the payment reference number shown on it.</p>

      <h2>What happens if your EMP201 is late?</h2>
      <p>SARS can charge a penalty of 10% of the employees&apos; tax you paid late, plus interest. On R20 000 of PAYE, that is R2 000 before interest.</p>
      <p>If you have missed a date:</p>
      <ol>
        <li>Submit the EMP201 now, even if you cannot pay everything yet.</li>
        <li>Pay as much as you can, using the correct payment reference number.</li>
        <li>Check your employer account on eFiling for penalties and interest.</li>
        <li>If you had a good reason for being late, you can ask SARS to remove the penalty. This is called a request for remission.</li>
      </ol>

      <h2>EMP501 deadlines in 2027</h2>
      <p>The EMP501 checks that your monthly EMP201s, your payments and your employees&apos; tax certificates all agree. You submit it twice a year.</p>
      <div className="table-wrap">
        <table>
          <thead><tr><th>EMP501</th><th>Covers</th><th>Opens</th><th>Last date</th></tr></thead>
          <tbody>
            <tr><td><strong>Annual 2027</strong></td><td>1 March 2026 to 28 February 2027</td><td>1 April 2027</td><td><strong>31 May 2027</strong></td></tr>
            <tr><td><strong>Interim 2027</strong></td><td>1 March to 31 August 2027</td><td>Not announced yet</td><td>Not announced yet. In 2026 it was 31 October</td></tr>
          </tbody>
        </table>
      </div>
      <div className="note">SARS lists 1 April to 31 May 2027 for the annual EMP501, but still has to confirm it. We checked on 29 December 2026.</div>
      <p>A late EMP501 can cost 1% of your yearly PAYE for each month it is late, up to 10%.</p>

      <h2>How to submit the EMP501</h2>
      <ol>
        <li>Import the tax certificate file from your payroll system, or type in the certificates.</li>
        <li>Fill in what you declared and paid each month, and any ETI.</li>
        <li>Fix any difference between the certificates, the EMP201s and the payments.</li>
        <li>Submit it and check that SARS accepts it.</li>
      </ol>
      <p>Any employer can use <strong>e@syFile Employer</strong>. You can use <strong>eFiling</strong> if you have 50 certificates or fewer. SARS no longer accepts paper or discs.</p>

      <h3>EMP501 checklist</h3>
      <ul>
        <li>All 12 EMP201s are submitted (6 for the interim).</li>
        <li>PAYE, UIF and SDL in your payroll match what you declared each month.</li>
        <li>Your payments match too, without penalties and interest.</li>
        <li>Every employee has a valid income tax number. SARS now rejects reconciliations without them.</li>
        <li>ID numbers, addresses and bank details are up to date.</li>
        <li>You have the latest version of e@syFile Employer.</li>
        <li>After SARS accepts the EMP501, give each employee their <Link href="/guides/irp5-codes">IRP5 or IT3(a)</Link>.</li>
      </ul>
      <p>Employers with five or fewer certificates can also book an appointment at a SARS branch and get help capturing them.</p>

      <h2>A simple way to stay on time</h2>
      <p>Set a reminder for the 1st of every month and aim to submit by the 3rd. <Link href="/payroll-software">Payroll software</Link> gives you the EMP201 figures as soon as you finish the payroll. With <Link href="/payroll-outsourcing">payroll outsourcing</Link>, we handle the EMP201 for you.</p>
    </GuidePage>
  );
}
