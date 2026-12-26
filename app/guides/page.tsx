import Link from "next/link";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { CtaBand, PageHeader } from "@/components/brand";
import { guides } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/guides",
  "Payroll Guides for South African Employers | NexEra",
  "Plain guides to South African payroll: EMP201 and EMP501 dates, registering for PAYE and UIF, calculating PAYE, and a free Excel payslip template.",
);

export default function GuidesPage() {
  const items = [
    ...guides.map((g) => ({ href: g.path, title: g.title, text: g.description, action: "Read the guide" })),
    { href: "/payslip-template", title: "Free payslip template (Excel)", text: "A payslip for South African employers that works out PAYE and UIF for you. No need to register.", action: "Get the template" },
  ];
  return (
    <>
      <Nav />
      <main>
        <PageHeader title="Payroll guides" subtitle="Straight answers for South African employers, checked against SARS." />
        <section className="py-16 sm:py-20">
          <div className="max-w-5xl mx-auto px-5 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {items.map((i) => (
              <Link key={i.href} href={i.href} className="card p-7 sm:p-8 flex flex-col hover:border-ocean transition-colors">
                <h2 className="font-display text-2xl font-bold text-ink mb-3 leading-tight">{i.title}</h2>
                <p className="leading-relaxed flex-1">{i.text}</p>
                <span className="text-sea font-medium mt-5">{i.action}</span>
              </Link>
            ))}
          </div>
        </section>
        <CtaBand title="Ready to simplify your payroll?" text="Try NexEra free for 30 days, with up to 10 employees." action="Get started today" />
      </main>
      <Footer />
    </>
  );
}
