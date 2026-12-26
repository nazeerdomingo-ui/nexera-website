import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { PageHeader } from "@/components/brand";
import { Icon, IconTile, type IconName } from "@/components/icons";
import JsonLd from "@/components/json-ld";
import { ORG_ID, SITE, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/pricing",
  "NexEra Pricing: Payroll Plans From R999 a Month",
  "Compare NexEra payroll plans for 1 to 200+ employees. Free for 30 days, then from R999 a month plus an annual service fee. Outsourcing from R5 999 a month.",
);

const plans = [
  {
    name: "Free Trial",
    price: "R0",
    employees: "Up to 10 employees",
    annualFee: "No annual service fee",
    trial: true,
    features: ["Full access for 30 days", "Payroll processing", "Payslip generation", "Leave management", "UIF & PAYE calculations", "Email support"],
  },
  {
    name: "Starter",
    price: "R999",
    employees: "Up to 10 employees",
    annualFee: "R5 000",
    features: ["Payroll processing", "Payslip generation", "Leave management", "UIF & PAYE calculations", "Email support"],
  },
  {
    name: "Professional",
    price: "R1 599",
    employees: "Up to 50 employees",
    annualFee: "R10 000",
    popular: true,
    features: ["Everything in Starter", "Multi-user access", "Role-based permissions", "Audit trail", "Reports & analytics", "Priority support"],
  },
  {
    name: "Business",
    price: "R2 599",
    employees: "Up to 200 employees",
    annualFee: "R15 000",
    features: ["Everything in Professional", "Advanced reporting", "Custom integrations", "Dedicated account manager", "Phone support", "SLA guarantee"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    employees: "200+ employees",
    annualFee: "R20 000+",
    features: ["Everything in Business", "Custom development", "On-site training", "White-label options", "API access", "24/7 support"],
  },
];

/* Built from the plans above, so the prices search engines read always match the page */
const software = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "NexEra",
  description: "Cloud payroll and people management software for South African businesses.",
  url: `${SITE}/pricing`,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web browser",
  publisher: { "@type": "Organization", "@id": ORG_ID, name: "NexEra", url: SITE },
  offers: plans.filter((p) => p.price !== "Custom").map((p) => {
    const price = p.price.replace(/\D/g, "");
    return {
      "@type": "Offer",
      name: p.name,
      description: p.trial ? `${p.employees}, free for 30 days` : `${p.employees}, plus an annual service fee of ${p.annualFee}`,
      url: `${SITE}/pricing`,
      price,
      priceCurrency: "ZAR",
      ...(!p.trial && { priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: "ZAR", unitCode: "MON" } }),
    };
  }),
};

const outsourcingTiers = [
  { employees: "1 – 10 employees", price: "R5 999", note: "per month", setupFee: "R4 999" },
  { employees: "11 – 25 employees", price: "R8 999", note: "per month", setupFee: "R7 999" },
  { employees: "26 – 50 employees", price: "R12 999", note: "per month", setupFee: "R11 999" },
  { employees: "51 – 100 employees", price: "R15 999", note: "per month", setupFee: "R15 999" },
  { employees: "101 – 1 000+ employees", price: "Custom", note: "contact us for a quote", setupFee: "Custom" },
];

const outsourcingSteps: { title: string; desc: string; icon: IconName }[] = [
  { title: "We Calculate", desc: "PAYE, UIF, SDL, and all deductions calculated accurately every month.", icon: "calc" },
  { title: "We Submit", desc: "EMP201 returns, UIF declarations, and IRP5 certificates handled on your behalf.", icon: "send" },
  { title: "We Report", desc: "Payslips distributed and management reports delivered — nothing for you to do.", icon: "chart" },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={software} />
      <Nav />
      <main>
        <PageHeader title="Simple, transparent pricing" subtitle="Cancel anytime. Paid plans include an annual service fee, shown on each plan." />

        <section className="py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-4">Subscription plans</h2>
            <p className="text-lg max-w-2xl mb-10 leading-relaxed">Choose the plan that fits your business. All plans include full access to NexEra&apos;s payroll and people management features.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
              {plans.map((plan) => (
                <div key={plan.name} className={`p-6 flex flex-col rounded-2xl ${plan.popular ? "bg-ocean text-[#e3f2fb]" : "card"}`}>
                  <div className="min-h-7 mb-3">
                    {(plan.popular || plan.trial) && <span className={`text-sm font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${plan.popular ? "bg-sun text-ink" : "bg-sky text-ocean"}`}>{plan.popular ? "Most popular" : "30 days free"}</span>}
                  </div>
                  <div className={`font-display font-semibold text-lg mb-1 ${plan.popular ? "text-white" : "text-ink"}`}>{plan.name}</div>
                  <div className={`font-display text-3xl font-bold mb-2 whitespace-nowrap ${plan.popular ? "text-white" : "text-ink"}`}>
                    {plan.price}{plan.price !== "Custom" && <span className={`text-base font-normal tracking-normal ${plan.popular ? "text-[#e3f2fb]" : "text-body"}`}>/mo</span>}
                  </div>
                  <div className="text-[15px] mb-1">{plan.employees}</div>
                  <div className="text-sm mb-5 min-h-10">{plan.trial ? plan.annualFee : <>Annual service fee:<br />{plan.annualFee}</>}</div>
                  <ul className={`space-y-2.5 flex-1 border-t pt-5 ${plan.popular ? "border-white/30" : "border-line"}`}>
                    {plan.features.map((f) => (
                      <li key={f} className="text-[15px] flex items-start gap-2">
                        <Icon name="check" className={`w-4 h-4 mt-1 shrink-0 ${plan.popular ? "text-sun" : "text-sea"}`} />{f}
                      </li>
                    ))}
                  </ul>
                  <a href="/contact" className={`btn mt-6 !px-3 ${plan.popular || plan.trial ? "btn-sun" : "btn-line"}`}>{plan.trial ? "Start free trial" : "Get started"}</a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Add-ons */}
        <section className="py-20 sm:py-24 bg-sand">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16 items-center">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-4">Add-ons</h2>
              <p className="text-lg leading-relaxed">Extend any plan with optional features. Add-ons are billed monthly alongside your subscription.</p>
            </div>
            <div className="rounded-2xl bg-white p-7 sm:p-9">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 mb-3">
                <h3 className="font-display font-bold text-ink text-xl">Employee Self-Service Portal (SSP)</h3>
                <div className="font-display text-ink font-bold text-3xl whitespace-nowrap">R999<span className="text-base font-normal tracking-normal text-body">/mo</span></div>
              </div>
              <p className="leading-relaxed">Give your employees their own secure portal to view payslips, apply for leave, update personal details, and download tax documents — available on any plan.</p>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {["Employee payslip access", "Leave application & approval", "Personal details update", "IRP5 & tax document downloads", "Mobile-friendly interface"].map((f) => (
                  <li key={f} className="text-[15px] flex items-center gap-2"><Icon name="check" className="w-4 h-4 text-sea shrink-0" />{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Payroll Management Outsourcing */}
        <section id="outsourcing" className="py-20 sm:py-24 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-4">Payroll Management Outsourcing</h2>
            <p className="text-lg max-w-3xl leading-relaxed mb-12">Don&apos;t want to run payroll yourself? Let NexEra manage your entire payroll process — from calculations and payslips to UIF submissions and IRP5 certificates. We handle it all so you can focus on running your business.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {outsourcingSteps.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <IconTile name={item.icon} />
                  <div>
                    <h3 className="font-display font-bold text-ink text-lg mb-1">{item.title}</h3>
                    <p className="leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="card overflow-hidden mb-6">
              <div className="grid grid-cols-3 gap-3 items-center bg-ocean text-white px-4 sm:px-7 py-4 text-sm sm:text-base font-semibold">
                <span>Company size</span><span className="text-right">Monthly fee</span><span className="text-right">Setup fee</span>
              </div>
              {outsourcingTiers.map((tier, i) => (
                <div key={tier.employees} className={`grid grid-cols-3 gap-3 items-center px-4 sm:px-7 py-4 ${i > 0 ? "border-t border-line" : ""}`}>
                  <span className="text-ink text-[15px] sm:text-base">{tier.employees}</span>
                  <div className="text-right">
                    <span className="font-display font-bold text-ink text-lg whitespace-nowrap">{tier.price}</span>
                    <span className="block sm:inline text-sm sm:ml-2">{tier.note}</span>
                  </div>
                  <div className="text-right font-display font-bold text-ink text-lg whitespace-nowrap">{tier.setupFee}</div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-sky p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-7">
              <div>
                <h3 className="font-display text-2xl font-bold text-ink mb-2">A once-off setup fee applies</h3>
                <p className="text-[#40586a] max-w-xl leading-relaxed">Covers full setup, data migration, and onboarding of your employees onto the NexEra platform — see pricing by company size above. Custom quotes for 101+ employees.</p>
              </div>
              <a href="mailto:info@nexerapayroll.co.za?subject=Payroll%20outsourcing" className="btn btn-sun shrink-0">Ask for a quote</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
