import Nav from "@/components/nav";
import Footer from "@/components/footer";
import { CtaBand, PageHeader } from "@/components/brand";
import InstallApp from "@/components/install-app";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/get-the-app",
  "Get the NexEra App for Computer and Phone | NexEra",
  "Install the NexEra payroll and people app on Windows, Mac, Android or iPhone. It has its own icon and window, uses your normal login and updates itself.",
);

const facts = [
  ["Same login", "Sign in with the email and password you already use."],
  ["Updates itself", "You always have the latest version. There is nothing to download again."],
  ["Needs internet", "Your payroll stays safely online, so you need a connection to use it."],
];

export default function GetTheAppPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader title="Get the NexEra app" subtitle="Payroll and people management with its own icon and window, on your computer and phone." />
        <section className="max-w-4xl mx-auto px-5 sm:px-6 py-12 sm:py-16">
          <InstallApp />
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 pt-10 border-t border-line">
            {facts.map(([name, text]) => (
              <div key={name}>
                <dt className="font-display text-xl font-bold text-ink mb-1.5">{name}</dt>
                <dd className="leading-relaxed">{text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-lg">Work computer won&apos;t let you install apps? <a href="https://app.nexerapayroll.co.za/login" className="text-sea font-medium underline underline-offset-4 hover:text-ocean">Log in from your browser</a> instead. It is the same system.</p>
        </section>
        <CtaBand title="New to NexEra?" text="Try any NexEra plan free for 30 days." action="Get started" />
      </main>
      <Footer />
    </>
  );
}
