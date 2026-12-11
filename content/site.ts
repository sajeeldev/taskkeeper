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
  summary: "Digital solutions and business support for UK businesses.",
  url: "https://gotaskkeeper.com",
  email: "ehsan@gotaskkeeper.com",
  // Placeholder until the number exists; then also link it with tel:.
  phone: "[UK phone number]",
  // Digits only with country code, no "+" or spaces, e.g. "447700900123". Empty hides WhatsApp links.
  whatsapp: "",
  bookingUrl: "https://cal.com/taskkeeper/free-call",
  showPricing,
  /** The main call to action everywhere: the quote form. */
  quoteUrl: "/contact",
  hours: {
    label: "Monday to Friday, 9am–5pm UK",
    short: "Mon–Fri, 9am–5pm UK",
    timeZone: "Europe/London",
    open: 9,
    close: 17,
  },
  team: { city: "Karachi", country: "Pakistan", timeZone: "Asia/Karachi" },
  // Add the LinkedIn company page here once it exists; the footer and Organization data pick it up.
  social: [] as Link[],

  /** Top-level nav after the Services menu. */
  nav: [
    { label: "Industries", href: "/industries" },
    { label: "About", href: "/about" },
    ...pricingLink,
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
