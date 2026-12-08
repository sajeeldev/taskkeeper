import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { site } from "@/content/site";

// Built once at build time, not on each request.
export const dynamic = "force-static";

const pages = [
  "",
  "/how-it-works",
  "/pricing",
  "/about",
  "/contact",
  "/privacy",
  "/cookies",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...services.map((s) => `/services/${s.slug}`)].map((path) => ({
    url: `${site.url}${path}`,
  }));
}
