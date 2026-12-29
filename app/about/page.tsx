import Link from "next/link";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { CtaBand, PageHeader } from "@/components/brand";
import { IconTile, type IconName } from "@/components/icons";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/about",
  "About NexEra: Cloud Payroll Built in South Africa",
  "NexEra is cloud payroll and people management software built by South Africans. See what we do, why we built it and how we support your business.",
);

const reasons: { title: string; desc: string; icon: IconName }[] = [
  { title: "SARS Compliant", desc: "Always up to date with the latest tax tables and legislative requirements.", icon: "landmark" },
  { title: "Cloud-Based", desc: "No software to install. Access your payroll securely from any device.", icon: "cloud" },
  { title: "Dedicated Support", desc: "Real people, real answers. Reach us by email or phone during business hours.", icon: "headset" },
  { title: "Affordable", desc: "Plans starting from R999/month — fair pricing for businesses of all sizes.", icon: "tag" },
];

/* The photo licences require this credit for as long as the photos are on the website */
const credits = [
  ["Table Mountain", "Olga Ernst", "https://commons.wikimedia.org/wiki/File:Aerial_view_of_Table_Bay,_Cape_Town.jpg"],
  ["Bloubergstrand", "SkyPixels", "https://commons.wikimedia.org/wiki/File:Bloubergdtand.jpg"],
];

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader title="About NexEra" subtitle="Built by South Africans, for South African businesses." />

        <section className="py-20 sm:py-28">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-5">Our mission</h2>
              <p className="text-lg leading-relaxed">
                NexEra was built to make payroll simple, accurate, and accessible for every South African business — from small start-ups to large enterprises. We believe that managing your people and staying compliant with SARS should not require an accounting degree or expensive consultants.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-5">What we do</h2>
              <p className="text-lg leading-relaxed">
                NexEra is a cloud-based payroll and people management platform. We handle PAYE, UIF, SDL, leave, payslips, EMP201 submissions, IRP5 certificates, and more — all in one place. Our platform is fully compliant with South African tax legislation and updated whenever SARS changes the rules.
              </p>
              <p className="text-lg leading-relaxed mt-4">See our <Link href="/payroll-software" className="text-sea font-medium underline underline-offset-4 hover:text-ocean">payroll software</Link> and <Link href="/payroll-outsourcing" className="text-sea font-medium underline underline-offset-4 hover:text-ocean">payroll outsourcing services</Link>.</p>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-28 bg-sand">
          <div className="max-w-6xl mx-auto px-5 sm:px-6">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink mb-12">Why NexEra?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {reasons.map((item) => (
                <div key={item.title} className="bg-white rounded-2xl p-7 flex items-start gap-5">
                  <IconTile name={item.icon} />
                  <div>
                    <h3 className="font-display font-bold text-ink text-xl mb-1.5">{item.title}</h3>
                    <p className="leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CtaBand title="Ready to get started?" text="Try any NexEra plan free for 30 days." action="Get started" />

        <p className="max-w-6xl mx-auto px-5 sm:px-6 py-6 text-sm">
          Website photos:{" "}
          {credits.map(([place, who, href], i) => (
            <span key={href}>{i > 0 && ", "}{place} by <a href={href} className="underline underline-offset-2 hover:text-ocean">{who}</a></span>
          ))}
          . Cropped, and used under the <a href="https://creativecommons.org/licenses/by-sa/4.0" className="underline underline-offset-2 hover:text-ocean">CC BY-SA 4.0</a> licence.
        </p>
      </main>
      <Footer />
    </>
  );
}
