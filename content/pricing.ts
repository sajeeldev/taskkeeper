// Plans for the home pricing preview and (Phase 3) /pricing. Replace £[X] once prices are set.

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
    cta: "Get started",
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
    cta: "Get started",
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
  "UK working hours",
  "One named point of contact",
  "NDAs and secure data handling",
  "Monthly rolling terms",
];
