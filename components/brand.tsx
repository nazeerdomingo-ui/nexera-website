/* Shared brand pieces: the circled-N mark, and the sunrise scene whose glow is
   the business card's concentric rings. */

/* The mark in the logo's lavender, lightened for dark grounds */
export function LogoMark({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 50 50" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="25" cy="25" r="21" fill="none" stroke="#a9a5e6" strokeWidth="2.5" strokeDasharray="118 14" strokeLinecap="round" />
      <rect x="16" y="13" width="4" height="24" fill="#a9a5e6" />
      <polygon points="20,13 23,13 30,37 27,37" fill="#ffffff" />
      <rect x="30" y="13" width="4" height="24" fill="#a9a5e6" />
    </svg>
  );
}

export function Wordmark({ size = "text-[19px]" }: { size?: string }) {
  return (
    <div className={`font-display font-bold leading-none ${size}`}>
      <span className="text-white">Nex</span><span className="text-[#b7b3f0]">Era</span>
    </div>
  );
}

/* x, y, radius. The last five are the Southern Cross. */
const stars = [
  [60, -165, 1.4], [330, -168, 1.6], [560, -162, 1.2], [780, -166, 1.5], [1010, -150, 1.4], [1120, -168, 1.2], [1405, 40, 1.6],
  [1236, 30, 1.2], [1418, 130, 1.3], [960, -90, 1.2], [1060, -60, 1.1], [1190, -110, 1.3],
  [1330, -140, 3], [1350, -32, 3.2], [1286, -80, 2.6], [1390, -94, 2.6], [1362, -66, 1.6],
];

/* Sunrise behind Table Mountain. Anchored to the bottom right of its parent. */
export function Sunrise({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 520" preserveAspectRatio="xMaxYMax slice" className={`pointer-events-none absolute inset-x-0 bottom-0 w-full overflow-visible ${className}`} aria-hidden="true">
      <g className="hidden sm:block">
      {stars.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={i > 11 ? "#fff3dc" : "#bfe0dd"} className={i % 3 === 0 ? "animate-twinkle" : ""} style={{ animationDelay: `${i * 0.4}s` }} />
      ))}
      </g>
      <g className="animate-sunrise">
        <circle cx="1130" cy="190" r="390" fill="#0a3b47" />
        <circle cx="1130" cy="190" r="290" fill="#0e4c57" />
        <circle cx="1130" cy="190" r="200" fill="#17666c" />
        <circle cx="1130" cy="190" r="136" fill="#ff7f5c" />
        <circle cx="1130" cy="190" r="104" fill="#ffb84d" />
      </g>
      {/* far range */}
      <path d="M0 330 C90 300 150 312 230 290 S390 262 470 292 S620 330 700 300 S800 250 860 262 L900 520 L0 520Z" fill="#0e4a55" />
      {/* Devil's Peak, the table, Lion's Head */}
      <path d="M520 520 C600 470 650 410 700 346 L738 290 L762 262 L782 282 L806 316 L834 330 L852 280 L868 238 L882 224 L930 220 L1004 217 L1086 220 L1184 215 L1204 226 L1218 262 L1240 312 L1282 342 L1316 312 L1338 268 L1354 250 L1370 260 L1390 300 L1440 340 L1440 520Z" fill="#0a3a46" />
      {/* sunlit edges: the cliff band under the tabletop, and each peak's right face */}
      <path d="M882 224 L930 220 L1004 217 L1086 220 L1184 215 L1204 226 L1214 252 L1190 262 L1172 254 L1152 272 L1118 262 L1094 276 L1066 264 L1034 280 L1004 266 L976 278 L948 264 L920 274 L896 262 L874 270 L858 264 L868 238Z" fill="#14606a" />
      <path d="M762 262 L782 282 L806 316 L834 330 L800 334 L780 312Z" fill="#14606a" />
      <path d="M1354 250 L1370 260 L1390 300 L1440 340 L1392 326 L1366 294Z" fill="#14606a" />
      {/* foothills */}
      <path d="M0 400 C160 350 300 372 460 402 S760 430 920 392 S1220 366 1440 412 L1440 520 L0 520Z" fill="#062a34" />
    </svg>
  );
}

export function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="relative overflow-hidden bg-deep">
      <Sunrise className="h-[300px] sm:h-[400px] translate-y-14 sm:translate-y-32" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-6 pt-32 pb-60 sm:pt-40 sm:pb-32">
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 leading-[1.08] max-w-xl">{title}</h1>
        <p className="text-lg sm:text-xl text-pale max-w-md leading-relaxed">{subtitle}</p>
      </div>
    </section>
  );
}

/* Closing band used at the foot of the home and about pages */
export function CtaBand({ title, text, action }: { title: string; text: string; action: string }) {
  return (
    <section className="relative overflow-hidden bg-deep">
      <Sunrise className="h-[300px] sm:h-[460px] translate-y-10 sm:translate-y-24" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-6 pt-20 pb-60 sm:pt-28 sm:pb-36">
        <h2 className="font-display text-3xl sm:text-5xl font-bold text-white mb-5 max-w-lg leading-[1.1]">{title}</h2>
        <p className="text-pale text-lg mb-9 max-w-md leading-relaxed">{text}</p>
        <a href="/contact" className="btn btn-sun text-lg">{action}</a>
      </div>
    </section>
  );
}
