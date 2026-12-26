import Nav from "@/components/nav";
import Footer from "@/components/footer";
import EnquiryForm from "@/components/enquiry-form";
import { PageHeader } from "@/components/brand";
import { IconTile } from "@/components/icons";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/contact",
  "Contact NexEra: Payroll Help by Phone or Email",
  "Talk to NexEra about payroll software or outsourcing. Email info@nexerapayroll.co.za or call +27 69 857 4895, Monday to Friday, 8am to 5pm.",
);

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader title="Contact us" subtitle="We're here to help. Reach out and we'll get back to you." />

        <section className="py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
            <div className="relative lg:col-span-2"><EnquiryForm /></div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-5">
              <div className="card p-6 flex flex-col items-start">
                <IconTile name="mail" />
                <h2 className="font-display font-bold text-ink text-xl mt-4 mb-1">Email</h2>
                <p className="mb-4 [overflow-wrap:anywhere]">info@nexerapayroll.co.za</p>
                <a href="mailto:info@nexerapayroll.co.za?subject=NexEra%20enquiry" className="btn btn-line mt-auto">Send an email</a>
              </div>
              <div className="card p-6 flex flex-col items-start">
                <IconTile name="phone" />
                <h2 className="font-display font-bold text-ink text-xl mt-4 mb-1">Phone</h2>
                <p className="mb-4">+27 69 857 4895</p>
                <a href="tel:+27698574895" className="btn btn-line mt-auto">Call us</a>
              </div>
              <div className="rounded-[1.1rem] bg-sand p-6">
                <IconTile name="clock" />
                <h2 className="font-display font-bold text-ink text-xl mt-4 mb-1">Office hours</h2>
                <p>Monday to Friday<br />8am to 5pm</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
