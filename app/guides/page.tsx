import Link from "next/link";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { CtaBand, PageHeader } from "@/components/brand";
import { guides, topics } from "@/lib/guides";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/guides",
  "Payroll Guides for South African Employers | NexEra",
  "Plain guides to South African payroll: PAYE, UIF, SDL, IRP5 codes, leave pay, overtime, notice, minimum wage and COIDA, plus a free salary calculator.",
);

const tools = [
  { path: "/salary-calculator", title: "Salary calculator", description: "Type in a salary and see the PAYE, UIF and take home pay for the 2026/27 tax year." },
  { path: "/payslip-template", title: "Free payslip template (Excel and Word)", description: "A payslip for South African employers that works out PAYE and UIF for you. No need to register." },
  { path: "/domestic-worker-payslip-template", title: "Domestic worker payslip template (Excel)", description: "Type in the hours and rate. It works out overtime, Sunday pay and UIF, and checks the minimum wage." },
];

export default function GuidesPage() {
  const groups = [{ title: "Free tools", items: tools, action: "Open" }, ...topics.map((t) => ({ title: t.title, items: guides.filter((g) => g.topic === t.id), action: "Read the guide" }))];
  return (
    <>
      <Nav />
      <main>
        <PageHeader title="Payroll guides" subtitle="Straight answers for South African employers, checked against SARS and the labour laws." />
        <div className="max-w-5xl mx-auto px-5 sm:px-6 py-14 sm:py-20 flex flex-col gap-14">
          {groups.map((group) => (
            <section key={group.title}>
              <h2 className="font-display text-3xl font-bold text-ink mb-6">{group.title}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {group.items.map((i) => (
                  <Link key={i.path} href={i.path} className="card p-7 flex flex-col hover:border-ocean transition-colors">
                    <h3 className="font-display text-xl font-bold text-ink mb-2 leading-tight">{i.title}</h3>
                    <p className="leading-relaxed flex-1">{i.description}</p>
                    <span className="text-sea font-medium mt-4">{group.action}</span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
        <CtaBand title="Ready to simplify your payroll?" text="Try any NexEra plan free for 30 days." action="Get started today" />
      </main>
      <Footer />
    </>
  );
}
