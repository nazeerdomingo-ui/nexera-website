import Link from "next/link";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import JsonLd from "@/components/json-ld";
import OutsourcingTable from "@/components/outsourcing-table";
import { CtaBand, PageHeader } from "@/components/brand";
import { Icon } from "@/components/icons";
import { outsourcingFrom, outsourcingTiers, rand } from "@/lib/prices";
import { ORG_ID, SITE, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/payroll-outsourcing",
  "Payroll Outsourcing South Africa: Services & Prices | NexEra",
  `Payroll outsourcing and payroll services for South African businesses. We do the PAYE, UIF, payslips, EMP201 and IRP5s. Clear prices from ${outsourcingFrom} a month.`,
);

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Payroll outsourcing",
  serviceType: "Payroll services",
  description: "Monthly payroll run on your behalf: calculations, payslips, EMP201 returns, UIF declarations and IRP5 certificates.",
  url: `${SITE}/payroll-outsourcing`,
  areaServed: { "@type": "Country", name: "South Africa" },
  provider: { "@type": "Organization", "@id": ORG_ID, name: "NexEra", url: SITE },
  offers: outsourcingTiers.filter((t) => !t.quote).map((t) => ({
    "@type": "Offer",
    name: t.employees,
    description: `Plus a one time setup fee of ${t.setupFee}`,
    price: rand(t.price),
    priceCurrency: "ZAR",
    priceSpecification: { "@type": "UnitPriceSpecification", price: rand(t.price), priceCurrency: "ZAR", unitCode: "MON" },
  })),
};

const included = [
  "PAYE, UIF, SDL and all other deductions calculated",
  "Payslips sent to your employees",
  "EMP201 returns every month",
  "UIF declarations",
  "IRP5 certificates at tax year end",
  "Management reports",
  "Setup, data migration and onboarding of your employees",
];

const steps = [
  { title: "We set you up", text: "We load your company, your employees and their pay history onto NexEra. The one time setup fee covers this." },
  { title: "You send us the changes", text: "Each month, tell us about new starters, people leaving, overtime, bonuses and unpaid leave." },
  { title: "We run the payroll", text: "We calculate the pay, send the payslips, prepare your reports and handle the EMP201 and UIF declarations." },
];

/* What the monthly fee works out to for each employee, always worked out from the live prices */
const perEmployee = [
  { staff: 20, tier: outsourcingTiers[0] },
  { staff: 50, tier: outsourcingTiers[0] },
  { staff: 100, tier: outsourcingTiers[1] },
  { staff: 200, tier: outsourcingTiers[2] },
].map(({ staff, tier }) => ({ staff, fee: tier.price, each: `R${Math.round(Number(rand(tier.price)) / staff)}` }));

export default function PayrollOutsourcingPage() {
  return (
    <>
      <JsonLd data={service} />
      <Nav />
      <main>
        <PageHeader title="Payroll outsourcing in South Africa" subtitle={`Hand over your payroll and get your time back. Our payroll services start at ${outsourcingFrom} a month.`} />

        <section className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-4">What is payroll outsourcing?</h2>
              <p className="text-lg leading-relaxed mb-7">Payroll outsourcing means another company runs your payroll every month. You send the changes, and they work out the pay, the tax and the payslips.</p>
              <h3 className="font-display text-xl font-bold text-ink mb-4">Our payroll outsourcing services include</h3>
              <ul className="space-y-3.5">
                {included.map((i) => <li key={i} className="flex gap-3 text-[17px] text-ink"><Icon name="check" className="w-5 h-5 mt-1 shrink-0 text-sea" />{i}</li>)}
              </ul>
            </div>
            <div className="rounded-3xl bg-sand p-7 sm:p-10">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-7">How it works</h2>
              <ol className="space-y-7">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="w-10 h-10 shrink-0 rounded-full bg-ocean text-white font-display font-bold flex items-center justify-center">{i + 1}</span>
                    <div>
                      <h3 className="font-display font-bold text-ink text-lg mb-1">{s.title}</h3>
                      <p className="leading-relaxed">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="prices" className="bg-sky py-16 sm:py-20 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-4">Payroll services prices</h2>
            <p className="text-lg max-w-2xl mb-10 leading-relaxed">You pay one monthly fee for your company size, plus a one time setup fee.</p>
            <OutsourcingTable />
            <a href="mailto:info@nexerapayroll.co.za?subject=Payroll%20outsourcing" className="btn btn-sun mt-3">Ask for a quote</a>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="article max-w-3xl mx-auto px-5 sm:px-6">
            <h2>What does outsourced payroll cost per employee?</h2>
            <p>Our fee depends on your company size, so the cost for each person drops as you fill your size band. These are the monthly fees above, divided by the number of employees:</p>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Employees</th><th className="num">Monthly fee</th><th className="num">About, per employee</th></tr></thead>
                <tbody>
                  {perEmployee.map((r) => <tr key={r.staff}><td>{r.staff}</td><td className="num">{r.fee}</td><td className="num"><strong>{r.each}</strong></td></tr>)}
                </tbody>
              </table>
            </div>
            <p>The one time setup fee is extra. If you have only a few employees, our <Link href="/pricing">software plans</Link> cost less, as long as someone has time to run the payroll.</p>

            <h2>Is it worth outsourcing your payroll?</h2>
            <h3>The benefits</h3>
            <ul>
              <li><strong>You get your time back.</strong> No calculations or payslips at month end.</li>
              <li><strong>You know the cost.</strong> One fixed fee, with no charge for each payslip.</li>
              <li><strong>Payroll carries on.</strong> It does not stop when your payroll person is on leave or resigns.</li>
              <li><strong>Tax rules are followed for you.</strong> New PAYE tables and limits are our job to apply.</li>
            </ul>
            <h3>The downsides</h3>
            <ul>
              <li><strong>You must send changes on time.</strong> Late information means a late or wrong payroll.</li>
              <li><strong>Another company holds staff information.</strong> Ask how it is protected before you sign.</li>
              <li><strong>It costs more than software.</strong> You are paying for people to do the work.</li>
            </ul>

            <h2>Outsource payroll or use software?</h2>
            <p>Both get your people paid. The difference is who does the work each month.</p>
            <div className="table-wrap">
              <table>
                <thead><tr><th></th><th>Payroll outsourcing</th><th>Payroll software</th></tr></thead>
                <tbody>
                  <tr><td><strong>Who runs payroll</strong></td><td>We do</td><td>You do</td></tr>
                  <tr><td><strong>Your part</strong></td><td>Send us the month&apos;s changes</td><td>Enter changes, check the run, submit returns</td></tr>
                  <tr><td><strong>Price from</strong></td><td>{outsourcingFrom} a month, plus setup</td><td>R999 a month, plus an annual fee</td></tr>
                  <tr><td><strong>Best for</strong></td><td>Owners with no payroll person</td><td>Owners or bookkeepers who want control</td></tr>
                </tbody>
              </table>
            </div>
            <p>Want to do it yourself? Look at our <Link href="/payroll-software">payroll software for small businesses</Link>.</p>

            <h2>How to switch to outsourced payroll</h2>
            <p>The start of a month is the easiest time to move. The start of the tax year, 1 March, is the simplest of all, because there are no earlier pay figures to bring across. Have these ready:</p>
            <ol>
              <li>Your company details and your PAYE, UIF and SDL reference numbers.</li>
              <li>A list of employees with their ID numbers, tax numbers, salaries and bank details.</li>
              <li>What each person has earned and paid in tax since 1 March.</li>
              <li>Leave balances for each person.</li>
              <li>The last payslips from your old system, so that the first new payroll can be compared with them.</li>
            </ol>
            <p>Keep your old payroll records. Do not cancel the old system until the first new payroll has been checked.</p>

            <h2>How to choose a payroll outsourcing company</h2>
            <p>Ask these questions before you sign with any payroll company, including us:</p>
            <ul>
              <li>Is there a setup fee, a minimum fee or a charge for each payslip?</li>
              <li>Are the <Link href="/guides/submit-emp201-efiling">EMP201</Link>, <Link href="/guides/emp201-emp501-dates-2027">EMP501</Link> and <Link href="/guides/irp5-codes">IRP5s</Link> included, or billed as extras?</li>
              <li>What is the deadline for sending monthly changes?</li>
              <li>How is your employees&apos; personal information protected under POPIA?</li>
              <li>Can you get all your payroll records if you leave?</li>
            </ul>

            <h2>Common questions</h2>
            <h3>How much do payroll services cost in South Africa?</h3>
            <p>Some payroll companies charge for each payslip, often with a minimum monthly fee. Others charge a fixed fee. NexEra charges a fixed fee by company size, from {outsourcingFrom} a month for up to 50 employees.</p>
            <h3>Do you only work in one city?</h3>
            <p>No. Everything happens online, so your business can be in Cape Town, Johannesburg, Durban, East London or anywhere else in South Africa.</p>
            <h3>Am I still responsible to SARS?</h3>
            <p>Yes. You remain the employer, so the registration and the tax stay in your company&apos;s name. If you are not registered yet, read <Link href="/guides/register-for-paye-and-uif">how to register for PAYE and UIF</Link>.</p>
          </div>
        </section>

        <CtaBand title="Hand over your payroll" text="Tell us how many employees you have and we will explain the next step." action="Contact us" />
      </main>
      <Footer />
    </>
  );
}
