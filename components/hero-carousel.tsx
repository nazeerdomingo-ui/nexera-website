"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/icons";

const slides = [
  { tab: "Dashboard", src: "/screens/dashboard.png", label: "Payroll Dashboard", caption: "Real-time payroll overview — YTD gross, PAYE, net pay, and payroll trends at a glance." },
  { tab: "Employees", src: "/screens/employee.png", label: "Employee Management", caption: "Complete employee profiles with payslips, leave balances, documents, and cost centre allocations." },
  { tab: "Payroll", src: "/screens/payroll.png", label: "Payroll Processing", caption: "Run, lock, and export payroll in minutes — EFT files, GL journals, UIF, and payslips in one click." },
  { tab: "Leave", src: "/screens/leave.png", label: "Leave Management", caption: "Record, approve, and track annual, sick, and family responsibility leave — all in one place." },
  { tab: "Reports", src: "/screens/reports-annual.png", label: "SARS Compliance Reports", caption: "EMP201, EMP501, IRP5 certificates, and 12-month reports — always submission-ready." },
  { tab: "Audit trail", src: "/screens/audit.png", label: "Audit Trail", caption: "A complete, tamper-proof log of every action performed in the system — who did what and when." },
  { tab: "Settings", src: "/screens/settings.png", label: "Company Settings", caption: "Set up your company, manage users, configure payroll components, departments, and cost centres." },
  { tab: "Staff portal", src: "/screens/portal.png", label: "Employee Self-Service Portal", caption: "Employees view payslips, apply for leave, and update their details — no admin needed." },
];

const INTERVAL = 5000;

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [auto, setAuto] = useState(true); // stops for good once a visitor picks a screen
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (!auto || hover || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), INTERVAL);
    return () => clearInterval(t);
  }, [auto, hover]);

  // "Scroll down" cue: shown on arrival, gone once the visitor starts scrolling
  const [atTop, setAtTop] = useState(true);
  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const pick = (i: number) => { setCurrent((i + slides.length) % slides.length); setAuto(false); };
  const next = (current + 1) % slides.length;

  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(#7cc7ee,#c9e8f8_60%)]">
        {/* Sized in vw so the mountain always sits just below the buttons */}
        <div className="absolute bottom-0 left-1/2 w-[190vw] ml-[-79vw] sm:w-full sm:ml-0 sm:left-0 aspect-[2880/1283] [mask-image:linear-gradient(transparent,#000_34%)]">
          <Image src="/photos/table-mountain.jpg" alt="Table Mountain, Lion's Head and Table Bay on a clear day" fill priority sizes="(max-width: 640px) 190vw, 100vw" className="object-cover saturate-[1.25] brightness-[1.06]" />
        </div>
        <div className="relative max-w-5xl mx-auto px-5 sm:px-6 pt-28 sm:pt-32 pb-[56vw] sm:pb-[29vw] text-center">
          <h1 className="font-display text-[2.6rem] sm:text-6xl lg:text-7xl font-bold text-ink leading-[1.04] mb-5">
            Payroll made simple.<br />Compliance made easy.
          </h1>
          <p className="text-lg sm:text-xl text-ink max-w-2xl mx-auto mb-8 leading-relaxed text-pretty">
            Cloud payroll and people management built for South African businesses. SARS compliant, secure, and easy to use.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="/contact" className="btn btn-sun text-lg">Start your free trial</a>
            <a href="/pricing" className="btn btn-line text-lg">View pricing</a>
          </div>
        </div>
      </section>

      <a href="#screens" aria-label="Scroll down to see more"
        className={`fixed z-40 bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 min-h-11 pl-5 pr-4 rounded-full bg-white text-ink font-semibold text-[15px] whitespace-nowrap shadow-[0_10px_30px_-8px_rgba(11,51,80,0.5)] transition-opacity duration-300 ${atTop ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        tabIndex={atTop ? 0 : -1}>
        Scroll down<Icon name="down" className="w-5 h-5 animate-nudge" />
      </a>

      {/* The real product, resting on the bay */}
      <section id="screens" className="relative -mt-[20vw] sm:-mt-[10.5vw] px-3 sm:px-6 scroll-mt-24" aria-label="Product screens"
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <div className="max-w-6xl mx-auto">
          <div className="relative">
          <div className="relative aspect-[1920/931] rounded-lg sm:rounded-2xl overflow-hidden bg-[#f9fafb] ring-1 ring-ink/10 shadow-[0_34px_70px_-26px_rgba(11,51,80,0.6)]">
            {slides.map((s, i) => (i === current || i === next) && (
              <Image key={s.src} src={s.src} alt={i === current ? s.label : ""} fill sizes="(max-width: 1200px) 100vw, 1152px"
                className={`object-cover object-top transition-opacity duration-500 ${i === current ? "opacity-100" : "opacity-0"}`}
                priority={i === 0} />
            ))}
          </div>
            {([["left", -1, "Previous screen", "left-1 sm:left-3 xl:-left-6"], ["right", 1, "Next screen", "right-1 sm:right-3 xl:-right-6"]] as const).map(([icon, step, label, side]) => (
              <button key={icon} onClick={() => pick(current + step)} aria-label={label}
                className={`absolute top-1/2 -translate-y-1/2 ${side} w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-sun text-ink flex items-center justify-center shadow-[0_8px_24px_-6px_rgba(11,51,80,0.55)] hover:bg-sun-2 transition-colors`}>
                <Icon name={icon} className="w-6 h-6 sm:w-7 sm:h-7" />
              </button>
            ))}
          </div>
          <div className="mt-6 flex gap-1 overflow-x-auto [scrollbar-width:none] lg:justify-center">
            {slides.map((s, i) => (
              <button key={s.src} onClick={() => pick(i)} aria-pressed={i === current}
                className={`shrink-0 min-h-11 px-4 rounded-full text-[15px] font-medium transition-colors ${i === current ? "bg-ocean text-white" : "text-body hover:bg-sky hover:text-ocean"}`}>
                {s.tab}
              </button>
            ))}
          </div>
          <p className="mt-4 text-center max-w-2xl mx-auto min-h-[5rem] sm:min-h-[3.25rem] leading-relaxed">{slides[current].caption}</p>
        </div>
      </section>
    </>
  );
}
