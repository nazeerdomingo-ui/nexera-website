import Link from "next/link";
import GuidePage, { GuideTable } from "@/components/guide-page";
import { guide } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

const g = guide("/guides/irp5-codes");
export const metadata = pageMeta(g.path, g.metaTitle, g.description);

const G06 = "https://www.sars.gov.za/wp-content/uploads/Ops/Guides/PAYE-AE-06-G06-Guide-for-Codes-Applicable-to-Employees-Tax-Certificates-2027-External-Guide.pdf";
const code = (c: string, text: string) => [<strong key={c}>{c}</strong>, text];

export default function Page() {
  return (
    <GuidePage guide={g} intro="Find the code on your tax certificate and see what it means." sources={[
      ["SARS: Guide for codes applicable to employees tax certificates 2027 (PDF)", G06],
      ["SARS: Guide for completion and submission of employees tax certificates 2027 (PDF)", "https://www.sars.gov.za/wp-content/uploads/Ops/Guides/PAYE-AE-06-G08-Guide-for-Completion-and-Submission-of-Employees-Tax-Certificates-2027-External-Guide.pdf"],
    ]}>
      <p>An IRP5 is the <strong>tax certificate an employer gives an employee</strong> for each tax year. It shows what the person earned, what was deducted and how much tax was paid to SARS. Every amount has a code of four numbers. Codes that start with 3 are mostly income, and codes that start with 4 are mostly deductions and tax.</p>

      <h2>Income codes</h2>
      <GuideTable head={["Code", "What it means"]} rows={[
        code("3601", "Normal income: salary, wages and backdated pay"),
        code("3605", "Annual payment: a yearly or incentive bonus, or leave paid out"),
        code("3606", "Commission"),
        code("3607", "Overtime"),
        code("3901", "Severance or gratuity, such as a retrenchment payment"),
      ]} />

      <h2>Allowance codes</h2>
      <GuideTable head={["Code", "What it means"]} rows={[
        code("3701", "Travel allowance. The full amount is shown, including petrol and garage cards"),
        code("3702", "Travel paid back per kilometre, when the rate is above the SARS rate or other travel pay is given too"),
        code("3713", "Other allowances that are taxed"),
        code("3714", "Other allowances that are not taxed, such as a uniform allowance"),
      ]} />

      <h2>Benefit codes</h2>
      <GuideTable head={["Code", "What it means"]} rows={[
        code("3802", "Use of a company car, where the car is not on an operating lease"),
        code("3810", "Medical aid paid by the employer"),
        code("3817", "Pension fund contributions paid by the employer"),
        code("3825", "Provident fund contributions paid by the employer"),
      ]} />

      <h2>Deduction and tax codes</h2>
      <GuideTable head={["Code", "What it means"]} rows={[
        code("4001", "Pension fund contributions"),
        code("4003", "Provident fund contributions"),
        code("4005", "Medical aid contributions"),
        code("4006", "Retirement annuity contributions"),
        code("4102", "PAYE"),
        code("4115", "Tax on a lump sum"),
        code("4116", "Medical aid tax credit"),
        code("4141", "UIF, employee and employer together"),
        code("4142", "SDL"),
        code("4149", "Total of tax, SDL and UIF"),
      ]} />

      <h2>Total codes</h2>
      <GuideTable head={["Code", "What it means"]} rows={[
        code("3696", "Total income that is not taxed"),
        code("3699", "Total taxable employment income"),
      ]} />
      <p>These are the codes people ask about most. The <a href={G06}>SARS guide</a> has the full list. Income earned for work outside South Africa uses a number that is 50 higher, so 3601 becomes 3651.</p>

      <h2>What is the difference between an IRP5 and an IT3(a)?</h2>
      <p>Both show what an employee earned. An <strong>IRP5</strong> is used when tax was deducted. An <strong>IT3(a)</strong> is used when no tax was deducted, for example because the person earned less than the tax threshold. It includes a reason why.</p>

      <h2>When do employees get their IRP5?</h2>
      <p>Employers must give the certificate within 60 days after the tax year ends in February, once SARS has accepted the yearly EMP501. If you leave the job, it is due within 14 days. See the <Link href="/guides/emp201-emp501-dates-2027">EMP501 dates</Link>.</p>

      <h2>How to get your IRP5</h2>
      <ol>
        <li><strong>Ask your employer.</strong> The certificate comes from them, not from SARS. Many payroll systems let staff download it.</li>
        <li><strong>Check your tax return.</strong> SARS uses the information from employers to fill in part of your ITR12. Log in to eFiling, open the return for the year and look for the amounts from your employer.</li>
        <li><strong>Nothing there?</strong> Your employer may not have sent the EMP501 yet, or your ID or tax number may be wrong on it. Ask payroll to check both.</li>
      </ol>
      <p>If you worked for more than one employer in the year, you need a certificate from each one.</p>

      <h2>IRP5 or payslip: what is the difference?</h2>
      <p>A payslip shows one payday. An IRP5 shows the totals for the whole tax year and is used for your tax return. The gross pay and PAYE on your payslips for March to February should add up to the amounts on the IRP5.</p>

      <h2>What if an amount or code is wrong?</h2>
      <p>Only the employer can correct it. Compare the IRP5 with your payslips for March to February, then ask payroll to send SARS a corrected certificate. Do this before you submit your tax return.</p>

      <h2>For employers: avoid common mistakes</h2>
      <ul>
        <li>Put a bonus under 3605, not 3601. See <Link href="/guides/bonus-tax">how a bonus is taxed</Link>.</li>
        <li>Show the full travel allowance under 3701, even though only part of it is taxed every month.</li>
        <li>Add employer pension and medical aid as benefits.</li>
        <li>Make sure the certificates agree with the EMP201 returns you filed during the year.</li>
      </ul>
      <p>Rather not do them yourself? IRP5 certificates are included in our <Link href="/payroll-outsourcing">payroll outsourcing</Link>.</p>
    </GuidePage>
  );
}
