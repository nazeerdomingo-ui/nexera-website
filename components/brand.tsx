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

const photos = {
  mountain: { src: "/photos/table-mountain.jpg", alt: "Table Mountain, Lion's Head and Table Bay on a clear day", pos: "object-[38%_50%]" },
  beach: { src: "/photos/blouberg-beach.jpg", alt: "Turquoise water at Bloubergstrand with Table Mountain on the horizon", pos: "object-right" },
  coast: { src: "/photos/atlantic-coast.jpg", alt: "Lion's Head and Table Mountain above the Atlantic coast", pos: "object-[85%_50%]" },
};
export type Photo = keyof typeof photos;

export function PageHeader({ title, subtitle, photo }: { title: string; subtitle: string; photo: Photo }) {
  const p = photos[photo];
  return (
    <section className="bg-sky">
      <div className="lg:grid lg:grid-cols-2 lg:min-h-[500px]">
        <div className="px-5 sm:px-6 pt-28 pb-10 lg:pb-0 lg:pt-18 flex flex-col justify-center lg:pl-[max(1.5rem,calc(50vw-34.5rem))] lg:pr-12">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-ink mb-5 leading-[1.08]">{title}</h1>
          <p className="text-lg sm:text-xl max-w-md leading-relaxed">{subtitle}</p>
        </div>
        <div className="relative h-60 sm:h-80 lg:h-auto lg:mt-18 overflow-hidden lg:rounded-bl-[7rem]">
          <Image src={p.src} alt={p.alt} fill priority sizes="(max-width: 1024px) 200vw, 70vw" className={`object-cover ${p.pos}`} />
        </div>
      </div>
    </section>
  );
}

/* Closing band: a white panel over the beach, so the text is always readable */
export function CtaBand({ title, text, action }: { title: string; text: string; action: string }) {
  const p = photos.beach;
  return (
    <section className="relative overflow-hidden">
      <Image src={p.src} alt={p.alt} fill sizes="(max-width: 640px) 300vw, 100vw" className={`object-cover ${p.pos}`} />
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
