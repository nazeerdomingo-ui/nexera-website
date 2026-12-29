import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { CtaBand, PageHeader } from "@/components/brand";
import JsonLd from "@/components/json-ld";
import TourVideo from "@/components/tour-video";
import { ORG_ID, SITE, pageMeta } from "@/lib/seo";
import { TOUR, chapters } from "@/lib/tutorial";

const description = "Watch NexEra in 2 minutes: add employees, run payroll, send payslips, approve leave and prepare SARS returns, shown step by step on the real system.";

export const metadata = pageMeta("/tutorial", "NexEra Tutorial: Payroll Software Video Tour", description);

const video = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "NexEra full tour: payroll and people management system",
  description,
  thumbnailUrl: [SITE + TOUR.posterWide],
  uploadDate: TOUR.uploaded,
  duration: TOUR.duration,
  contentUrl: SITE + TOUR.wide,
  inLanguage: "en",
  publisher: { "@id": ORG_ID },
  transcript: chapters.map((c) => `${c.title}. ${c.text}`).join(" "),
};

export default function TutorialPage() {
  return (
    <>
      <JsonLd data={video} />
      <Nav />
      <main>
        <PageHeader title="See how NexEra works" subtitle="Every main feature in just over 2 minutes, shown on the real system." />
        <section className="max-w-6xl mx-auto px-5 sm:px-6 py-12 sm:py-16 mb-8">
          <TourVideo />
        </section>
        <CtaBand title="Ready to try it yourself?" text="Try any NexEra plan free for 30 days." action="Get started" />
      </main>
      <Footer />
    </>
  );
}
