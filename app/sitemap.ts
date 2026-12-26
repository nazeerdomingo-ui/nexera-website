import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { SITE } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/payroll-software", "/payroll-outsourcing", "/pricing", "/salary-calculator", "/payslip-template", "/guides", ...guides.map((g) => g.path), "/about", "/contact", "/privacy"].map((path) => ({ url: SITE + path }));
}
