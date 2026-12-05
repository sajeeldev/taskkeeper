// The five services. Home bento, plan builder, nav, footer and (Phase 3) service pages read from here.
// [Bracketed] values are placeholders until prices are confirmed.

export type Service = {
  slug: string;
  name: string;
  /** Card text on the home bento. */
  short: string;
  /** One line in the plan builder result. */
  line: string;
  features: string[];
  price: string;
};

export const services: Service[] = [
  {
    slug: "sales-outsourcing",
    name: "Sales Outsourcing",
    short:
      "We call businesses that match your target customer, follow up while interest is warm, and qualify against your criteria.",
    line: "Outbound calls, follow-up and qualification",
    features: ["Outbound calling", "Email follow-up", "Lead qualification", "Pipeline reports"],
    price: "Custom quote",
  },
  {
    slug: "lead-generation",
    name: "Lead Generation",
    short: "Businesses and decision-makers that fit, researched and checked. Never a bought list.",
    line: "Researched, verified contacts that fit",
    features: [
      "Ideal customer profile",
      "Company research",
      "Verified contacts",
      "Delivered to your CRM",
    ],
    price: "Custom quote",
  },
  {
    slug: "appointment-setting",
    name: "Appointment Setting",
    short: "We open the conversation, check need, budget and timing, and book the meeting.",
    line: "Qualified meetings in your calendar",
    features: ["First conversations", "Qualification", "Meetings booked", "Meeting notes"],
    price: "Custom quote",
  },
  {
    slug: "customer-support",
    name: "Customer Support",
    short: "Phone, email and helpdesk, answered in your business name and in your tone.",
    line: "Phone, email and helpdesk in your name",
    features: ["Phone and email", "Helpdesk tickets", "Escalation", "Volume reports"],
    price: "From £[X]/hr",
  },
  {
    slug: "virtual-assistance",
    name: "Virtual Assistance",
    short: "A dedicated assistant for the inbox, calendar, CRM, research and documents.",
    line: "Inbox, calendar, CRM and research",
    features: ["Inbox and calendar", "Data entry and CRM", "Research", "Documents"],
    price: "From £[X]/hr",
  },
];
