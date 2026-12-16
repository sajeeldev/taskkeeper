// Monthly plans (home and /pricing) and project starting prices (/pricing). Replace £[X] once prices are set.

export type Plan = {
  name: string;
  price: string;
  /** Shown small after the price, e.g. "/hour". */
  unit?: string;
  blurb: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Virtual Assistance",
    price: "£[X]",
    unit: "/hour",
    blurb: "A dedicated assistant for your inbox, calendar, CRM and research.",
    features: ["Part-time, 20 hours a week", "Full-time, 40 hours a week", "A dedicated assistant"],
    cta: "Get a quote",
  },
  {
    name: "Customer Support",
    price: "£[X]",
    unit: "/hour",
    blurb: "Your customers answered in your name, in the tools you already use.",
    features: [
      "Phone, email and chat",
      "Works in your helpdesk",
      "Escalation to your team",
      "Weekly volume reports",
      "Part-time or full-time",
    ],
    cta: "Get a quote",
  },
  {
    name: "Sales & Lead Generation",
    price: "Custom",
    blurb: "Leads found, prospects called and meetings booked, priced on your targets.",
    features: [
      "Outbound calling",
      "Lead research and verification",
      "Meetings booked for your team",
      "Weekly pipeline reports",
      "Start with a [one-month] pilot",
    ],
    cta: "Get a quote",
    featured: true,
  },
];

export const included = [
  "Fixed weekday working hours",
  "One named point of contact",
  "NDAs and secure data handling",
  "Monthly rolling terms",
];

/** Project and design starting prices from the content blueprint (its proposed introductory prices: confirm before launch). */
// `home` marks the three shown on the home page, with the label used there.
export const startingPrices: {
  name: string;
  price: string;
  unit?: string;
  href: string;
  home?: string;
}[] = [
  {
    name: "Business website (up to 5 pages)",
    price: "£250",
    home: "Websites",
    href: "/services/web-design-development",
  },
  { name: "Landing page", price: "£100", href: "/services/web-design-development" },
  { name: "E-commerce website", price: "£500", href: "/services/web-design-development" },
  { name: "Website redesign", price: "£200", href: "/services/web-design-development" },
  {
    name: "Website maintenance",
    price: "£40",
    unit: "/month",
    href: "/services/web-design-development",
  },
  { name: "Basic SEO setup", price: "£100", href: "/services/digital-marketing" },
  {
    name: "Logo design",
    price: "£40",
    href: "/services/branding-graphic-design",
    home: "Logos",
  },
  {
    name: "Social media management",
    price: "£150",
    home: "Social media",
    unit: "/month",
    href: "/services/digital-marketing",
  },
];
