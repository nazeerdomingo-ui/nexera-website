import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import VisitorCounter from "@/components/visitor-counter";
import { SITE } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-display-face" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  verification: { google: "nag3ZE2fxfMNgkrsag93UjCoD9dHjiAiJVlp7u0-Zjo" },
  title: "NexEra - Payroll and People Management Systems",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans">
        {children}
        <VisitorCounter />
      </body>
    </html>
  );
}
