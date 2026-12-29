import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { SITE } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/payroll-software", "/payroll-outsourcing", "/pricing", "/tutorial", "/get-the-app", "/salary-calculator", "/payslip-template", "/domestic-worker-payslip-template", "/guides", "/about", "/contact", "/privacy"];
  return [...pages.map((path) => ({ url: SITE + path })), ...guides.map((g) => ({ url: SITE + g.path, lastModified: g.updated }))];
}
