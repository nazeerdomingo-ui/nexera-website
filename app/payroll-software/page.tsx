import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { CtaBand, PageHeader } from "@/components/brand";
import { IconTile, type IconName } from "@/components/icons";
import { outsourcingFrom, plans, rand, softwareFrom } from "@/lib/prices";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/payroll-software",
  "Payroll Software for Small Business South Africa | NexEra",
  `Online payroll software for small businesses in South Africa. PAYE, UIF, SDL, payslips, leave, EMP201 and IRP5. Free for 30 days, then from ${softwareFrom} a month.`,
);

const jobs: { title: string; text: string; icon: IconName }[] = [
  { title: "Works out the tax", text: "PAYE, UIF and SDL are calculated on every payslip using the current SARS tables.", icon: "calc" },
  { title: "Makes the payslips", text: "Each employee gets a clear payslip showing earnings, deductions and net pay.", icon: "clipboard" },
  { title: "Prepares your SARS returns", text: "EMP201 figures every month, and IRP5/IT3(a) certificates for your EMP501.", icon: "landmark" },
  { title: "Creates UIF files", text: "UI19 declaration files in the format the Department of Employment and Labour needs.", icon: "send" },
  { title: "Pays through your bank", text: "Export a payment file for your bank instead of typing in each salary.", icon: "bank" },
  { title: "Keeps track of leave", text: "Annual, sick and family responsibility leave, with balances kept up to date.", icon: "calendar" },
];

/* Monthly price with the yearly fee spread over 12 months */
const costs = plans.filter((p) => !p.trial && p.price !== "Custom").map((p) => {
  const staff = p.maxEmployees ?? 1;
  const all = (Number(rand(p.price)) * 12 + Number(rand(p.annualFee))) / 12;
  const r = (n: number) => "R" + Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g, " ");
  return { ...p, all: r(all), each: r(all / staff) };
});

export default function PayrollSoftwarePage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader title="Payroll software for small businesses in South Africa" subtitle={`Run payroll online, with PAYE and UIF worked out for you. Free for 30 days, then from ${softwareFrom} a month.`} />

        <section className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-4">What NexEra does each month</h2>
            <p className="text-lg max-w-2xl mb-12 leading-relaxed">NexEra is a payroll system built for South African rules. It runs in your web browser, so there is nothing to install.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
              {jobs.map((j) => (
                <div key={j.title} className="flex gap-4">
                  <IconTile name={j.icon} />
                  <div>
                    <h3 className="font-display font-bold text-ink text-lg mb-1">{j.title}</h3>
                    <p className="leading-relaxed">{j.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-sky py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-[1fr_1.35fr] gap-10 lg:gap-14 items-center">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-4">See the totals before you pay</h2>
              <p className="text-lg leading-relaxed">Each payroll run shows gross pay, PAYE, UIF, SDL and net pay in one place. Check it, lock it, then send the payslips.</p>
            </div>
            <div className="relative aspect-[1080/1320] sm:aspect-[1590/933] rounded-2xl overflow-hidden ring-1 ring-ink/10 shadow-[0_24px_50px_-22px_rgba(11,51,80,0.5)] bg-white">
              <Image src="/screens/phone/payroll.png" alt="A NexEra payroll run with PAYE, UIF and SDL totals" fill sizes="100vw" className="object-cover object-top sm:hidden" />
              <Image src="/screens/payroll.png" alt="A NexEra payroll run with PAYE, UIF and SDL totals" fill sizes="(max-width: 1024px) 120vw, 900px" className="object-cover object-right hidden sm:block" />
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="article max-w-3xl mx-auto px-5 sm:px-6">
            <h2>What payroll software costs</h2>
            <p>NexEra has a monthly price and an annual service fee. This table adds the two together, so you can see the full cost.</p>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Plan</th><th className="num">Monthly price</th><th className="num">With annual fee</th><th className="num">Per employee*</th></tr></thead>
                <tbody>
                  {costs.map((c) => <tr key={c.name}><td><strong>{c.name}</strong><br />{c.employees}</td><td className="num">{c.price}</td><td className="num">{c.all}</td><td className="num">{c.each}</td></tr>)}
                </tbody>
              </table>
            </div>
            <p className="text-[15px]">*Per month, when the plan is full. The annual fee is spread over 12 months. See <Link href="/pricing">full pricing</Link>.</p>

            <h2>How to choose the best payroll software in South Africa</h2>
            <p>The best system is the one that fits your business. Check these points before you pay for any of them, including ours:</p>
            <ul>
              <li><strong>South African tax.</strong> Does it follow the SARS tables, and who updates them on 1 March?</li>
              <li><strong>SARS and UIF files.</strong> Does it make the EMP201 figures, the IRP5 file for e@syFile and the UI19 file?</li>
              <li><strong>Full price.</strong> Add yearly fees, extra users, charges for each payslip and support.</li>
              <li><strong>Leave and overtime.</strong> Are they part of the payroll, or do you type them in?</li>
              <li><strong>Your data.</strong> Can you download all your records if you leave?</li>
              <li><strong>A real trial.</strong> Run one month next to your old system and compare the payslips.</li>
            </ul>

            <h2>Which option suits your business?</h2>
            <h3>One or two employees</h3>
            <p>If every salary is the same each month, a spreadsheet may be enough for now. Our <Link href="/payslip-template">free payslip template</Link> works out PAYE and UIF for you.</p>
            <h3>A growing team</h3>
            <p>Software starts to save real time when you have overtime, leave, new starters and people leaving. It also keeps the records you need for your EMP501.</p>
            <h3>No time to do it yourself</h3>
            <p>We can run the whole payroll for you. <Link href="/payroll-outsourcing">Payroll outsourcing</Link> starts at {outsourcingFrom} a month.</p>

            <h2>Common questions</h2>
            <h3>Is there free payroll software in South Africa?</h3>
            <p>You can use any NexEra plan free for 30 days. After that you need a paid plan. SARS also offers e@syFile Employer free of charge, but it is for submitting returns to SARS, not for running your monthly payroll.</p>
            <h3>What is cloud payroll?</h3>
            <p>It is payroll software that you use in a web browser. You do not install it or keep backups on your own computer, and you can open it from the office or from home.</p>
            <h3>Is the cheapest payroll software good enough?</h3>
            <p>It can be, if it handles SARS and UIF correctly. Compare the full cost for a year, and count the hours you spend on work the system does not do.</p>
            <h3>Can I use it for one employee?</h3>
            <p>Yes. The Starter plan covers 1 to 50 employees at the same price.</p>
            <h3>Do I need to know tax law?</h3>
            <p>No. You enter the salary and any changes, and NexEra applies the SARS tables. You still need to be <Link href="/guides/register-for-paye-and-uif">registered as an employer</Link>, and you submit and pay your <Link href="/guides/emp201-emp501-dates-2027">EMP201</Link> each month.</p>
          </div>
        </section>

        <CtaBand title="Try it with your own team" text="Free for 30 days on any plan." action="Start free trial" />
      </main>
      <Footer />
    </>
  );
}
