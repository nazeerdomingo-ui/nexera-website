import Link from "next/link";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import JsonLd from "@/components/json-ld";
import { CtaBand, PageHeader } from "@/components/brand";
import { guides, type Guide } from "@/lib/guides";
import { ORG_ID, SITE } from "@/lib/seo";

const day = (iso: string) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/* A table that scrolls sideways on small phones. `num` lists the columns that hold amounts. */
export function GuideTable({ head, rows, num = [] }: { head: string[]; rows: React.ReactNode[][]; num?: number[] }) {
  const cls = (i: number) => (num.includes(i) ? "num" : undefined);
  return (
    <div className="table-wrap">
      <table>
        <thead><tr>{head.map((h, i) => <th key={h} className={cls(i)}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, y) => <tr key={y}>{r.map((c, i) => <td key={i} className={cls(i)}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

/* Shared frame for every guide: header, date, article text, sources and other guides */
export default function GuidePage({ guide, intro, sources, children }: { guide: Guide; intro: string; sources: [string, string][]; children: React.ReactNode }) {
  const org = { "@type": "Organization", "@id": ORG_ID, name: "NexEra", url: SITE };
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        image: `${SITE}/brand/share.jpg`,
        datePublished: guide.published,
        dateModified: guide.updated,
        author: org,
        publisher: org,
        mainEntityOfPage: SITE + guide.path,
        inLanguage: "en-ZA",
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Payroll guides", item: `${SITE}/guides` },
          { "@type": "ListItem", position: 2, name: guide.title, item: SITE + guide.path },
        ],
      }} />
      <Nav />
      <main>
        <PageHeader title={guide.title} subtitle={intro} />
        <article className="article max-w-3xl mx-auto px-5 sm:px-6 py-14 sm:py-20">
          <p className="text-[15px]"><Link href="/guides">Payroll guides</Link> · By NexEra · Updated {day(guide.updated)}</p>
          {children}
          <h2>Sources</h2>
          <ul>{sources.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
          <p className="text-[15px]">This guide is general information, checked on {day(guide.updated)}. It is not tax or legal advice for your own situation. Rates, dates and laws can change, so confirm them with {guide.topic === "tax" ? "SARS" : "the Department of Employment and Labour"}.</p>
          <h2>More guides</h2>
          <ul>
            {guides.filter((g) => g.path !== guide.path && g.topic === guide.topic).map((g) => <li key={g.path}><Link href={g.path}>{g.title}</Link></li>)}
            <li><Link href="/salary-calculator">Salary calculator for South Africa</Link></li>
            <li><Link href="/payslip-template">Free payslip template for South Africa (Excel)</Link></li>
            <li><Link href="/domestic-worker-payslip-template">Domestic worker payslip template</Link></li>
            <li><Link href="/guides">See all payroll guides</Link></li>
          </ul>
        </article>
        <CtaBand title="Let NexEra do the sums" text="Try our payroll software free for 30 days on any plan, or ask us to run your payroll for you." action="Get started today" />
      </main>
      <Footer />
    </>
  );
}
