import Link from "next/link";
import { LogoMark, Wordmark } from "@/components/brand";

const links = [
  ["/payroll-software", "Payroll software"], ["/payroll-outsourcing", "Payroll outsourcing"], ["/pricing", "Pricing"],
  ["/tutorial", "Video tutorial"], ["/get-the-app", "Get the app"],
  ["/guides", "Payroll guides"], ["/salary-calculator", "Salary calculator"], ["/payslip-template", "Free payslip template"], ["/domestic-worker-payslip-template", "Domestic worker payslip"], ["/about", "About"], ["/contact", "Contact"], ["/privacy", "Privacy notice"],
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-line pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1.4fr] gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4" role="img" aria-label="NexEra Logo">
              <LogoMark className="w-11 h-11" />
              <Wordmark size="text-2xl" />
            </div>
            <p className="text-[15px] max-w-xs leading-relaxed">Payroll and People Management Systems for South African businesses.</p>
          </div>
          <div>
            <div className="font-display font-semibold text-ink mb-3">Quick links</div>
            <div className="text-[15px]">
              {links.map(([href, label]) => (
                <Link key={href} href={href} className="block py-1.5 hover:text-ocean transition-colors">{label}</Link>
              ))}
            </div>
          </div>
          <div>
            <div className="font-display font-semibold text-ink mb-3">Contact</div>
            <div className="text-[15px]">
              <a href="mailto:info@nexerapayroll.co.za" className="block py-1.5 hover:text-ocean transition-colors">info@nexerapayroll.co.za</a>
              <a href="tel:+27698574895" className="block py-1.5 hover:text-ocean transition-colors">+27 69 857 4895</a>
              <p className="py-1.5">Mon–Fri, 8:00am – 5:00pm</p>
            </div>
          </div>
        </div>
        <div className="border-t border-line pt-6 text-sm">
          <p>© {new Date().getFullYear()} NexEra Payroll. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
