import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import HeroCarousel from "@/components/hero-carousel";
import ScrollCue from "@/components/scroll-cue";
import { CtaBand } from "@/components/brand";
import { Icon, IconTile, type IconName } from "@/components/icons";
import JsonLd from "@/components/json-ld";
import { ORG_ID, SITE, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/",
  "Payroll Software for South African Businesses | NexEra",
  "Run payroll online with PAYE, UIF and SDL worked out for you. Payslips, leave, EMP201 and IRP5 in one place. Free for 30 days, then from R999 a month.",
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
type Group = { title: string; img: string; photo: string; alt: string; items: Feature[] };

const groups: Group[] = [
  {
    title: "Pay your people, and SARS, correctly",
    img: "/screens/payroll.png",
    photo: "/photos/blouberg-beach.jpg",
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
    img: "/screens/employee.png",
    photo: "/photos/atlantic-coast.jpg",
    alt: "An employee profile with salary, start date and tabs for payslips, leave and documents",
    items: [
      { title: "Leave Management", desc: "Annual, sick, and family responsibility leave — tracked, approved, and balanced automatically.", icon: "calendar" },
      { title: "Employee Document Vault", desc: "Upload and store contracts, IDs, certificates, and HR documents securely against each employee's profile.", icon: "folder" },
      { title: "Contract Alerts", desc: "See at a glance which fixed-term contracts and probation periods are ending soon, so you never miss a renewal or end date.", icon: "bell" },
      { title: "Employee Self-Service Portal (SSP)", desc: "Give employees their own secure portal to view payslips, apply for leave, and download tax documents.", icon: "monitor", addon: true },
    ],
  },
  {
    title: "Stay in control as you grow",
    img: "/screens/reports-annual.png",
    photo: "/photos/table-mountain.jpg",
    alt: "A 12-month payroll report with gross pay, PAYE, UIF and SDL",
    items: [
      { title: "Multi-Company", desc: "Manage multiple companies or entities from one login with fully separate data and reporting.", icon: "building" },
      { title: "Role-Based Access", desc: "Company Admin, HR Manager, Accountant, and Employee roles — each sees only what they need.", icon: "shield" },
    ],
  },
];

const previewPlans = [
  { name: "Free Trial", price: "R0", employees: "Up to 10 employees", tag: "30 days free" },
  { name: "Starter", price: "R999", employees: "Up to 10 employees" },
  { name: "Professional", price: "R1 599", employees: "Up to 50 employees", tag: "Most popular", popular: true },
  { name: "Business", price: "R2 599", employees: "Up to 200 employees" },
  { name: "Enterprise", price: "Custom", employees: "200+ employees" },
];

export default function Home() {
  return (
    <>
      <JsonLd data={business} />
      <Nav />
      <main>
        <HeroCarousel />

        {/* Features, grouped by the job they do and shown beside the real screen */}
        <section id="features" className="pt-20 sm:pt-28 pb-20 sm:pb-28">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            <div className="max-w-2xl mb-16 sm:mb-20">
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink mb-5 leading-[1.1]">Built for South African payroll</h2>
              <p className="text-lg leading-relaxed">From UIF submissions to banking files, IRP5s to contract alerts — NexEra covers every part of your payroll process.</p>
            </div>
            <div className="space-y-20 sm:space-y-28">
              {groups.map((g, i) => (
                <div key={g.title} className="grid grid-cols-1 lg:grid-cols-2 gap-9 lg:gap-16 items-center">
                  <div className={`relative rounded-3xl bg-sky overflow-hidden aspect-[5/7] sm:aspect-[4/3] ${i % 2 ? "lg:order-2" : ""}`}>
                    <Image src={g.photo} alt="" fill sizes="(max-width: 1024px) 200vw, 60vw" className="object-cover object-[80%_50%]" />
                    <div className={`absolute top-[17%] bottom-[10%] left-[8%] right-[8%] rounded-xl overflow-hidden ring-1 ring-ink/10 shadow-[0_24px_50px_-22px_rgba(11,51,80,0.6)]`}>
                      <Image src={g.img.replace("/screens/", "/screens/phone/")} alt={g.alt} fill sizes="90vw" className="object-cover object-top sm:hidden" />
                      <Image src={g.img} alt={g.alt} fill sizes="(max-width: 1024px) 100vw, 900px" className="object-cover object-[67%_0] hidden sm:block" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-7 leading-tight">{g.title}</h3>
                    <ul className="space-y-6">
                      {g.items.map((f) => (
                        <li key={f.title} className="flex gap-4">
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
              <p className="text-lg text-[#e3f2fb] leading-relaxed">Let NexEra manage it for you — we handle everything end to end, from R5 999 a month.</p>
            </div>
            <Link href="/pricing#outsourcing" className="btn btn-line text-lg shrink-0">See payroll outsourcing</Link>
          </div>
        </section>

        {/* Pricing preview */}
        <section className="py-20 sm:py-28 bg-sand">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            <div className="max-w-2xl mb-12">
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink mb-5 leading-[1.1]">Simple, transparent pricing</h2>
              <p className="text-lg leading-relaxed">Start free for 30 days. Paid plans from R999 a month, plus an annual service fee from R5 000.</p>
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

        <CtaBand title="Ready to simplify your payroll?" text="Try NexEra free for 30 days, with up to 10 employees." action="Get started today" />
      </main>
      <Footer />
      <ScrollCue />
    </>
  );
}
