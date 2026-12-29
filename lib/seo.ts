import type { Metadata } from "next";

export const SITE = "https://www.nexerapayroll.co.za";
export const ORG_ID = `${SITE}/#organization`;

/* The picture shown when a page is shared on LinkedIn or WhatsApp */
const shareImage = {
  url: "/brand/share.jpg",
  width: 1200,
  height: 630,
  alt: "NexEra: payroll software for South African businesses, free for 30 days, with Table Mountain above",
};

/* Every page sets its own title, description and address. openGraph is replaced
   as a whole between layout and page, so it is always built in full here. */
export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path, types: { "text/plain": "/llms.txt" } },
    openGraph: { title, description, url: path, siteName: "NexEra", locale: "en_ZA", type: "website", images: [shareImage] },
    twitter: { card: "summary_large_image", title, description, images: [shareImage] },
  };
}
