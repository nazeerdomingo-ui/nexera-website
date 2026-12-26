import Link from "next/link";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import JsonLd from "@/components/json-ld";
import { CtaBand, PageHeader } from "@/components/brand";
import { guides, type Guide } from "@/lib/guides";
import { ORG_ID, SITE } from "@/lib/seo";

const day = (iso: string) => new Date(iso + "T12:00:00Z").toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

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
        author: org,
        publisher: org,
        mainEntityOfPage: SITE + guide.path,
        inLanguage: "en-ZA",
      }} />
      <Nav />
      <main>
        <PageHeader title={guide.title} subtitle={intro} />
        <article className="article max-w-3xl mx-auto px-5 sm:px-6 py-14 sm:py-20">
          <p className="text-[15px]"><Link href="/guides">Payroll guides</Link> · By NexEra · {day(guide.published)}</p>
          {children}
          <h2>Sources</h2>
          <ul>{sources.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
          <p className="text-[15px]">This guide is general information, checked on {day(guide.published)}. It is not tax advice for your own situation. Rates and dates can change, so confirm them with SARS.</p>
          <h2>More guides</h2>
          <ul>
            {guides.filter((g) => g.path !== guide.path).map((g) => <li key={g.path}><Link href={g.path}>{g.title}</Link></li>)}
            <li><Link href="/payslip-template">Free payslip template for South Africa (Excel)</Link></li>
          </ul>
        </article>
        <CtaBand title="Let NexEra do the sums" text="Try our payroll software free for 30 days, with up to 10 employees, or ask us to run your payroll for you." action="Get started today" />
      </main>
      <Footer />
    </>
  );
}
