"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Sunrise } from "@/components/brand";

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

  const next = (current + 1) % slides.length;

  return (
    <>
      <section className="relative overflow-hidden bg-deep">
        <Sunrise className="h-[350px] sm:h-[620px] sm:max-md:translate-x-80 md:max-lg:translate-x-64" />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-6 pt-32 sm:pt-36 pb-[390px] sm:pb-[400px]">
          <h1 className="font-display text-[2.6rem] sm:text-6xl lg:text-7xl font-bold text-white leading-[1.04] mb-6">
            Payroll made simple.<br />Compliance made easy.
          </h1>
          <p className="text-lg sm:text-xl text-pale max-w-xl sm:max-lg:max-w-md mb-9 text-pretty leading-relaxed">
            Cloud payroll and people management built for South African businesses. SARS compliant, secure, and easy to use.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="/contact" className="btn btn-sun text-lg">Start your free trial</a>
            <a href="/pricing" className="btn btn-clear text-lg">View pricing</a>
          </div>
        </div>
      </section>

      {/* The real product, straddling the mountain and the white */}
      <section className="relative -mt-[120px] sm:-mt-[290px] px-3 sm:px-6" aria-label="Product screens"
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <div className="max-w-6xl mx-auto">
          <div className="relative aspect-[1920/931] rounded-lg sm:rounded-2xl overflow-hidden bg-[#f9fafb] ring-1 ring-ink/10 shadow-[0_34px_70px_-26px_rgba(6,34,43,0.6)]">
            {slides.map((s, i) => (i === current || i === next) && (
              <Image key={s.src} src={s.src} alt={i === current ? s.label : ""} fill sizes="(max-width: 1200px) 100vw, 1152px"
                className={`object-cover object-top transition-opacity duration-500 ${i === current ? "opacity-100" : "opacity-0"}`}
                priority={i === 0} />
            ))}
          </div>
          <div className="mt-6 flex gap-1 overflow-x-auto [scrollbar-width:none] lg:justify-center">
            {slides.map((s, i) => (
              <button key={s.src} onClick={() => { setCurrent(i); setAuto(false); }} aria-pressed={i === current}
                className={`shrink-0 min-h-11 px-4 rounded-full text-[15px] font-medium transition-colors ${i === current ? "bg-deep text-white" : "text-body hover:bg-foam hover:text-sea"}`}>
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
