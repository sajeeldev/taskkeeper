import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { site } from "@/content/site";

// Built once at build time, not on each request.
export const dynamic = "force-static";

const pages = [
  "",
  "/services",
  "/industries",
  "/how-it-works",
  "/about",
  "/careers",
  "/faq",
  "/contact",
  "/privacy",
  "/cookies",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages,
    ...(site.showPricing ? ["/pricing"] : []),
    ...services.map((s) => `/services/${s.slug}`),
  ].map((path) => ({
    url: `${site.url}${path}`,
  }));
}
