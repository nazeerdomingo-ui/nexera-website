import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import HeroCarousel from "@/components/hero-carousel";
import ScrollCue from "@/components/scroll-cue";
import { CtaBand } from "@/components/brand";
import { Icon, IconTile, type IconName } from "@/components/icons";
import JsonLd from "@/components/json-ld";
import { outsourcingFrom, plans } from "@/lib/prices";
import { ORG_ID, SITE, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/",
  "Payroll Software for South African Businesses | NexEra",
  "South Africa's premier cloud payroll platform. PAYE, UIF, payslips, leave and IRP5 in one place. Free for 30 days, then from R999 a month.",
);

const business = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "NexEra",
      alternateName: "NexEra Payroll",
      url: SITE,
      logo: `${SITE}/apple-icon.png`,
      description: "Payroll and people management software, and payroll outsourcing, for South African businesses.",
      email: "info@nexerapayroll.co.za",
      telephone: "+27698574895",
      areaServed: { "@type": "Country", name: "South Africa" },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "info@nexerapayroll.co.za",
        telephone: "+27698574895",
        hoursAvailable: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" },
      },
      sameAs: ["https://www.linkedin.com/company/nexera-payroll-and-people"],
    },
    { "@type": "WebSite", "@id": `${SITE}/#website`, name: "NexEra", alternateName: "NexEra Payroll", url: SITE, inLanguage: "en-ZA", publisher: { "@id": ORG_ID } },
  ],
};

type Feature = { title: string; desc: string; icon: IconName; addon?: boolean };
type Group = { title: string; img: string; alt: string; items: Feature[] };

const groups: Group[] = [
  {
    title: "Pay your people, and SARS, correctly",
    img: "/screens/phone/payroll.png",
    alt: "A locked payroll run with PAYE, UIF and SDL totals",
    items: [
      { title: "PAYE, UIF & SDL", desc: "Automatic tax calculations, EMP201 returns, and IRP5/IT3(a) certificates generated and ready for eFiling.", icon: "landmark" },
      { title: "UIF Submissions", desc: "Generate UIF declaration files (UI-19) in the correct format for Department of Labour submission.", icon: "clipboard" },
      { title: "Banking Payment Files", desc: "Export bank-ready payment files to pay employees directly — compatible with major South African banks.", icon: "bank" },
      { title: "Multi Cost Centres", desc: "Allocate employees and payroll costs across multiple departments or cost centres for accurate reporting.", icon: "pie" },
    ],
  },
  {
    title: "Look after your team in one place",
    img: "/screens/phone/employee.png",
    alt: "An employee profile with salary, start date and tabs for payslips, leave and documents",
    items: [
      { title: "Leave Management", desc: "Annual, sick, and family responsibility leave — tracked, approved, and balanced automatically.", icon: "calendar" },
      { title: "Employee Document Vault", desc: "Upload and store contracts, IDs, certificates, and HR documents securely against each employee's profile.", icon: "folder" },
      { title: "Contract Alerts", desc: "See at a glance which fixed-term contracts and probation periods are ending soon, so you never miss a renewal or end date.", icon: "bell" },
      { title: "Employee Self-Service Portal (SSP)", desc: "Give employees their own secure portal to view and download payslips, check their details, and apply for leave.", icon: "monitor", addon: true },
    ],
  },
  {
    title: "Stay in control as you grow",
    img: "/screens/phone/reports-annual.png",
    alt: "A 12-month payroll report with gross pay, PAYE, UIF and SDL",
    items: [
      { title: "Multi-Company", desc: "Manage multiple companies or entities from one login with fully separate data and reporting.", icon: "building" },
      { title: "Role-Based Access", desc: "Company Admin, HR Manager, Accountant, and Employee roles — each sees only what they need.", icon: "shield" },
    ],
  },
];

const resources = [
  ["/salary-calculator", "Salary and PAYE calculator"],
  ["/payslip-template", "Free payslip template"],
  ["/domestic-worker-payslip-template", "Domestic worker payslip template"],
  ["/guides/how-to-calculate-paye", "How to calculate PAYE"],
  ["/guides/emp201-emp501-dates-2027", "EMP501 deadline 2027 and EMP201 dates"],
  ["/guides/irp5-codes", "IRP5 codes explained"],
  ["/guides/minimum-wage", "Minimum wage 2026 and 2027"],
  ["/guides/ui19-form", "UI19 form and UIF documents"],
  ["/guides/annual-leave-and-leave-pay", "Annual leave days and leave pay"],
];

const previewPlans = plans.map((p) => ({ ...p, tag: p.trial ? "30 days free" : p.popular ? "Most popular" : undefined }));

export default function Home() {
  return (
    <>
      <JsonLd data={business} />
      <Nav />
      <main>
        <HeroCarousel />

        {/* Features, grouped by the job they do and shown beside the real screen */}
        <section id="features" className="bg-sky pt-20 sm:pt-28 pb-20 sm:pb-28">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            <div className="max-w-2xl mb-16 sm:mb-20">
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink mb-5 leading-[1.1]">Built for South African payroll</h2>
              <p className="text-lg leading-relaxed">From UIF submissions to banking files, IRP5s to contract alerts — NexEra covers every part of your payroll process. <Link href="/payroll-software" className="text-sea font-medium underline underline-offset-4 hover:text-ocean">See our payroll software</Link>.</p>
            </div>
            <div className="space-y-20 sm:space-y-28">
              {groups.map((g, i) => (
                <div key={g.title} className="grid grid-cols-1 lg:grid-cols-2 gap-9 lg:gap-16 items-center">
                  <div className={`w-full max-w-[30rem] mx-auto rounded-2xl overflow-hidden border border-[#a9cde0] shadow-[0_28px_50px_-20px_rgba(11,51,80,0.4)] ${i % 2 ? "lg:order-2" : ""}`}>
                    <Image src={g.img} alt={g.alt} width={1080} height={1320} sizes="(max-width: 640px) 92vw, 480px" className="block w-full h-auto" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-7 leading-tight">{g.title}</h3>
                    <ul className="space-y-6">
                      {g.items.map((f) => (
                        <li key={f.title} className="flex gap-4 [&>:first-child]:bg-white">
                          <IconTile name={f.icon} />
                          <div>
                            <div className="font-semibold text-ink text-[17px] mb-1">
                              {f.title}
                              {f.addon && <span className="ml-2 align-middle text-sm font-medium text-ink bg-sun-2 px-2.5 py-0.5 rounded-full">Add-on</span>}
                            </div>
                            <p className="leading-relaxed">{f.desc}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Outsourcing */}
        <section className="bg-ocean text-white">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 py-16 sm:py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4 leading-tight">Don&apos;t want to run payroll yourself?</h2>
              <p className="text-lg text-[#e3f2fb] leading-relaxed">Let NexEra manage it for you — we handle everything end to end, from {outsourcingFrom} a month.</p>
            </div>
            <Link href="/payroll-outsourcing" className="btn btn-line text-lg shrink-0">See payroll outsourcing</Link>
          </div>
        </section>

        {/* Free tools and guides */}
        <section className="py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-4">Free payroll tools and guides</h2>
            <p className="text-lg max-w-2xl leading-relaxed mb-10">Straight answers for South African employers and employees. No need to register.</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1">
              {resources.map(([href, label]) => (
                <li key={href} className="border-b border-line"><Link href={href} className="block py-3.5 text-[17px] text-sea font-medium hover:text-ocean">{label}</Link></li>
              ))}
            </ul>
            <Link href="/guides" className="btn btn-line mt-9">See all payroll guides</Link>
          </div>
        </section>

        {/* Pricing preview */}
        <section className="py-20 sm:py-28 bg-sand">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            <div className="max-w-2xl mb-12">
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink mb-5 leading-[1.1]">Simple, transparent pricing</h2>
              <p className="text-lg leading-relaxed">Start free for 30 days on any plan. Paid plans from R999 a month, plus an annual service fee from R5 000.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
              {previewPlans.map((plan) => (
                <div key={plan.name} className={`p-6 rounded-2xl ${plan.popular ? "bg-ocean text-[#e3f2fb]" : "bg-white"}`}>
                  <div className="min-h-7 mb-3">
                    {plan.tag && <span className={`text-sm font-semibold px-2.5 py-1 rounded-full ${plan.popular ? "bg-sun text-ink" : "bg-sky text-ocean"}`}>{plan.tag}</span>}
                  </div>
                  <div className={`font-display font-semibold text-lg mb-1 ${plan.popular ? "text-white" : "text-ink"}`}>{plan.name}</div>
                  <div className={`font-display text-3xl font-bold mb-2 whitespace-nowrap ${plan.popular ? "text-white" : "text-ink"}`}>{plan.price}{plan.price !== "Custom" && <span className={`text-base font-normal tracking-normal ${plan.popular ? "text-[#e3f2fb]" : "text-body"}`}>/mo</span>}</div>
                  <div className="text-[15px]">{plan.employees}</div>
                </div>
              ))}
            </div>
            <Link href="/pricing" className="btn btn-line">See full pricing<Icon name="arrow" className="w-5 h-5 ml-2" /></Link>
          </div>
        </section>

        <CtaBand title="Ready to simplify your payroll?" text="Try any NexEra plan free for 30 days." action="Get started today" />
      </main>
      <Footer />
      <ScrollCue />
    </>
  );
}
