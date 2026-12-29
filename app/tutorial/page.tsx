import Nav from "@/components/nav";
import JsonLd from "@/components/json-ld";
import TourVideo from "@/components/tour-video";
import { ORG_ID, SITE, pageMeta } from "@/lib/seo";
import { TOUR } from "@/lib/tutorial";

const description = "Watch the NexEra tour: add employees, check the payroll bell, run payroll, send payslips, approve leave and prepare SARS returns, shown step by step on the real system.";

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
};

/* Only the menu and the video, sized to fit the screen without scrolling */
export default function TutorialPage() {
  return (
    <>
      <JsonLd data={video} />
      <Nav />
      <main className="relative mt-18 h-[calc(100dvh-4.5rem)] bg-sky">
        <h1 className="sr-only">NexEra tutorial video</h1>
        <TourVideo />
      </main>
    </>
  );
}
