import Image from "next/image";

/* The circled-N mark in the logo's own purple and lavender */
export function LogoMark({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 50 50" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="25" cy="25" r="21" fill="none" stroke="#62589c" strokeWidth="2.5" strokeDasharray="118 14" strokeLinecap="round" />
      <rect x="16" y="13" width="4" height="24" fill="#62589c" />
      <polygon points="20,13 23,13 30,37 27,37" fill="#8687be" />
      <rect x="30" y="13" width="4" height="24" fill="#62589c" />
    </svg>
  );
}

export function Wordmark({ size = "text-[21px]" }: { size?: string }) {
  return (
    <div className={`font-display font-bold leading-none ${size}`}>
      <span className="text-ink">Nex</span><span className="text-[#62589c]">Era</span>
    </div>
  );
}

/* Plain header for the inner pages: title and one line of text on sky */
export function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="bg-[linear-gradient(#bfe3f7,#e6f4fc)]">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 pt-30 sm:pt-36 pb-12 sm:pb-16 text-center">
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-ink mb-4 leading-[1.08]">{title}</h1>
        <p className="text-lg sm:text-xl text-ink max-w-3xl mx-auto leading-relaxed text-pretty">{subtitle}</p>
      </div>
    </section>
  );
}

/* Closing band: a white panel over the beach, so the text is always readable */
export function CtaBand({ title, text, action }: { title: string; text: string; action: string }) {
  return (
    <section className="relative overflow-hidden">
      <Image src="/photos/blouberg-beach.jpg" alt="Turquoise water at Bloubergstrand with Table Mountain on the horizon" fill sizes="(max-width: 640px) 300vw, 100vw" className="object-cover object-right" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-6 pt-52 pb-10 sm:py-28">
        <div className="bg-white rounded-3xl p-8 sm:p-12 max-w-xl shadow-[0_30px_60px_-25px_rgba(11,51,80,0.55)]">
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink mb-4 leading-[1.1]">{title}</h2>
          <p className="text-lg mb-8 leading-relaxed">{text}</p>
          <a href="/contact" className="btn btn-sun text-lg">{action}</a>
        </div>
      </div>
    </section>
  );
}
