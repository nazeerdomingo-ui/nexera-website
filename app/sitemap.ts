import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/pricing", "/about", "/contact"].map((path) => ({ url: SITE + path }));
}
