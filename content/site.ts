// Site-wide details. Edit here; nav, footer and (later) pages read from this file.

type Link = { label: string; href: string };

export const site = {
  name: "Taskkeeper",
  tagline: "Your Task. Our Support.",
  summary: "Sales and support teams for UK businesses.",
  url: "https://gotaskkeeper.com",
  email: "hello@gotaskkeeper.com",
  // Placeholder until the number exists; then also link it with tel:.
  phone: "[UK phone number]",
  // Digits only with country code, no "+" or spaces, e.g. "447700900123". Empty hides WhatsApp links.
  whatsapp: "",
  bookingUrl: "https://cal.com/taskkeeper/free-call",
  hours: {
    label: "Monday to Friday, 9am–5pm UK",
    short: "Mon–Fri, 9am–5pm UK",
    timeZone: "Europe/London",
    open: 9,
    close: 17,
  },
  team: { city: "Karachi", country: "Pakistan", timeZone: "Asia/Karachi" },
  social: [] as Link[],

  nav: [
    { label: "Services", href: "/#services" },
    { label: "How it works", href: "/how-it-works" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] as Link[],
  // shortcut: names and slugs only; Phase 2's content/services.ts becomes the source.
  services: [
    { label: "Sales Outsourcing", href: "/services/sales-outsourcing" },
    { label: "Lead Generation", href: "/services/lead-generation" },
    { label: "Appointment Setting", href: "/services/appointment-setting" },
    { label: "Customer Support", href: "/services/customer-support" },
    { label: "Virtual Assistance", href: "/services/virtual-assistance" },
  ] as Link[],
  company: [
    { label: "How it works", href: "/how-it-works" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] as Link[],
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Cookies", href: "/cookies" },
    { label: "Terms", href: "/terms" },
  ] as Link[],
};

/** wa.me click-to-chat link, or null while no WhatsApp number is set. */
export function whatsappUrl(text?: string): string | null {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
