// Site-wide details. Edit here; nav, footer and pages read from this file.

import { pillars, services, servicesIn } from "./services";

type Link = { label: string; href: string };

// Prices are hidden for now (12 Dec 2026): no /pricing page, nav link or prices on cards and service pages.
// Set to true to bring them back; the prices stay in content/pricing.ts and content/services.ts.
const showPricing: boolean = false;
const pricingLink: Link[] = showPricing ? [{ label: "Pricing", href: "/pricing" }] : [];

export const site = {
  name: "Taskkeeper",
  tagline: "Your Task. Our Support.",
  /** Positioning line under the logo. */
  kind: "Digital Solutions & Business Support",
  summary: "Digital solutions and business support for businesses worldwide.",
  url: "https://gotaskkeeper.com",
  email: "info@gotaskkeeper.com",
  /** Job applications from /careers go here (CAREERS_TO overrides it). */
  careersEmail: "careers@gotaskkeeper.com",
  // Digits only with country code, no "+" or spaces, e.g. "447700900123". Empty hides WhatsApp links.
  whatsapp: "",
  bookingUrl: "https://cal.com/taskkeeper/free-call",
  showPricing,
  /** The second call to action: the contact form. The main one is bookingUrl, a free workflow review. */
  contactUrl: "/contact",
  hours: {
    label: "Monday to Friday, 9am–5pm UK time",
    short: "Mon–Fri, 9am–5pm UK time",
    timeZone: "Europe/London",
    open: 9,
    close: 17,
  },
  // Shown only in the footer ("Based in …"); the clocks use timeZone.
  team: { city: "Islamabad", country: "Pakistan", timeZone: "Asia/Karachi" },
  // Add the LinkedIn company page here once it exists; the footer and Organization data pick it up.
  social: [] as Link[],

  /** Top-level nav after the Services menu. */
  nav: [
    { label: "Industries", href: "/industries" },
    { label: "About", href: "/about" },
    ...pricingLink,
    { label: "Careers", href: "/careers" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ] as Link[],
  /** Services menu: one group per pillar. */
  serviceGroups: pillars.map((p) => ({
    label: p.name,
    links: servicesIn(p.id).map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
  })),
  services: services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })) as Link[],
  company: [
    { label: "All services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "How it works", href: "/how-it-works" },
    ...pricingLink,
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ] as Link[],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "Terms & Conditions", href: "/terms" },
  ] as Link[],
};

/** wa.me click-to-chat link, or null while no WhatsApp number is set. */
export function whatsappUrl(text?: string): string | null {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
