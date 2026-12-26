import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { SITE } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/payroll-software", "/payroll-outsourcing", "/pricing", "/payslip-template", "/guides", ...guides.map((g) => g.path), "/about", "/contact"].map((path) => ({ url: SITE + path }));
}
