import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { PageHeader } from "@/components/brand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/privacy",
  "Privacy Notice: How NexEra Uses Your Details",
  "What NexEra does with the details you send through this website, who sees them, how long we keep them and your rights under POPIA.",
);

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader title="Privacy notice" subtitle="What we do with your details when you use this website." />
        <div className="article max-w-3xl mx-auto px-5 sm:px-6 py-14 sm:py-20">
          <p>This notice covers the NexEra website, www.nexerapayroll.co.za. It explains how we handle your personal information under the Protection of Personal Information Act (POPIA).</p>

          <h2>Who we are</h2>
          <p>NexEra Payroll and People (Pty) Ltd is responsible for your information. For any question about it, email <a href="mailto:info@nexerapayroll.co.za?subject=Privacy">info@nexerapayroll.co.za</a> or call <a href="tel:+27698574895">+27 69 857 4895</a> and ask for the Information Officer.</p>

          <h2>What we collect and why</h2>
          <h3>When you send us an enquiry</h3>
          <p>We collect your name, company name, email address, number of employees and what you need. Your phone number and message are optional. We use these details to answer you, to prepare a quote if you ask for one, and to keep a record of our conversation.</p>
          <p>You choose whether to send them. Without the required details, we cannot answer you through the form, but you can still phone or email us.</p>
          <p className="note">Please do not send ID numbers, bank details, payslips or medical information through the form.</p>
          <h3>When you visit the website</h3>
          <p>We count visits to see which pages are useful. The counter shows us the pages opened, the website you came from, your country, and your type of device and browser. It does not use cookies and it does not tell us who you are.</p>
          <p>The company that hosts our website also handles technical details, such as your internet address, to deliver the pages and keep the website safe.</p>

          <h2>Who else handles your details</h2>
          <p>We do not sell your details or give them to anyone for advertising. We use these companies to run the website and our email:</p>
          <ul>
            <li><strong>Vercel</strong> hosts the website and counts visits.</li>
            <li><strong>Resend</strong> delivers the enquiry form to our inbox.</li>
            <li><strong>Our email provider</strong> stores the messages we receive.</li>
          </ul>
          <p>These companies may handle your details outside South Africa, including in the United States. They work under agreements that require them to protect personal information. We may also share information when the law requires it.</p>

          <h2>How long we keep them</h2>
          <p>If you do not become a client, we delete your enquiry within 12 months of our last contact. If you become a client, we keep it for as long as we need it to serve you and to follow the law.</p>

          <h2>Your rights</h2>
          <p>You can ask us at any time to:</p>
          <ul>
            <li>tell you what information we have about you and give you a copy</li>
            <li>correct it</li>
            <li>delete it</li>
            <li>stop using it</li>
          </ul>
          <p>Email <a href="mailto:info@nexerapayroll.co.za?subject=Privacy">info@nexerapayroll.co.za</a> and we will help you.</p>
          <p>If you are not happy with our answer, you can complain to the Information Regulator at <a href="mailto:POPIAComplaints@inforegulator.org.za">POPIAComplaints@inforegulator.org.za</a> or call 010 023 5200. More details are at <a href="https://inforegulator.org.za/contact-us/">inforegulator.org.za</a>.</p>

          <h2>Changes to this notice</h2>
          <p>If we change how we use your details, we will update this page. Last updated: 26 December 2026.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
