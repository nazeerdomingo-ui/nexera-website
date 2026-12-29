"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoMark, Wordmark } from "@/components/brand";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/", label: "Home" },
    { href: "/payroll-software", label: "Software" },
    { href: "/payroll-outsourcing", label: "Outsourcing" },
    { href: "/pricing", label: "Pricing" },
    { href: "/tutorial", label: "Tutorial" },
    { href: "/guides", label: "Guides" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || open || pathname !== "/" ? "bg-white shadow-[0_6px_24px_-12px_rgba(11,51,80,0.35)]" : "bg-transparent"}`}>
      <div className="max-w-6xl mx-auto px-5 sm:px-6 flex items-center justify-between h-18">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <LogoMark className="w-9 h-9" />
          <div>
            <Wordmark />
            <div className="hidden sm:block lg:hidden xl:block text-xs text-ink mt-1">Payroll and People Management Systems</div>
          </div>
        </Link>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-0.5">
          {links.map(({ href, label }) => (
            <Link key={href} href={href}
              className={`text-[15px] font-medium px-3 py-2 rounded-full transition-colors ${(pathname === href || (href !== "/" && pathname.startsWith(href + "/"))) ? "text-ocean bg-sky" : "text-ink hover:text-ocean"}`}>
              {label}
            </Link>
          ))}
          <a href="https://app.nexerapayroll.co.za/login"
            className="btn btn-line ml-3 !min-h-[42px] !py-1.5 !px-5 text-[15px]">
            Login
          </a>
        </div>

        {/* Mobile menu button */}
        <button className="lg:hidden p-3 -mr-3" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <div className="w-5 h-0.5 bg-ink mb-1"></div>
          <div className="w-5 h-0.5 bg-ink mb-1"></div>
          <div className="w-5 h-0.5 bg-ink"></div>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-line px-5 py-4 space-y-1">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}
              className={`block text-base font-medium py-3 ${(pathname === href || (href !== "/" && pathname.startsWith(href + "/"))) ? "text-ocean" : "text-ink hover:text-ocean"}`}>
              {label}
            </Link>
          ))}
          <a href="https://app.nexerapayroll.co.za/login"
            className="btn btn-line w-full mt-2">
            Login
          </a>
        </div>
      )}
    </nav>
  );
}
