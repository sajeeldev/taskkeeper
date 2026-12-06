// The five services. Home bento, plan builder, nav, footer and the service pages read from here.
// [Bracketed] values are placeholders until prices are confirmed.

import type { Qa } from "./faq";

export type Service = {
  slug: string;
  name: string;
  /** Card text on the home bento. */
  short: string;
  /** One line in the plan builder result. */
  line: string;
  features: string[];
  price: string;
  /** Service page copy (copy deck section 2). */
  page: {
    title: string;
    description: string;
    /** H1 in two parts: plain, then serif italic. */
    h1: [string, string];
    sub: string;
    included: string[];
    /** Optional line under the included list. */
    note?: string;
    forWho: string[];
    /** Lead under "How it works"; the shared steps follow. */
    how?: string;
    faq: Qa[];
  };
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
    page: {
      title: "Sales Outsourcing for UK Businesses | Taskkeeper",
      description:
        "An outsourced sales team that prospects, follows up and builds your pipeline. Flexible monthly terms, UK working hours.",
      h1: ["An extra sales team,", "without the hiring"],
      sub: "We prospect, call, follow up and keep your pipeline moving, so your team can spend its time closing.",
      included: [
        "Outbound calls to businesses that match your target customer",
        "Follow-up by email [and LinkedIn: confirm]",
        "Lead qualification against criteria you set",
        "CRM updates after every conversation",
        "[Weekly] pipeline reports",
      ],
      forWho: [
        "Business owners still doing all their own sales",
        "Small sales teams that need more conversations",
        "Companies testing a new product or a new part of the UK market",
      ],
      how: "Define your ideal customer, agree scripts and targets, and we start calling and following up. You receive qualified opportunities and regular reports.",
      faq: [
        {
          q: "Do you close deals?",
          a: "We open conversations and qualify interest, and your team closes. [Or: we can close straightforward sales too. Confirm.]",
        },
        {
          q: "Will you sound like our business?",
          a: "Yes. We agree scripts, tone and key messages with you before the first call.",
        },
        {
          q: "How is it priced?",
          a: "A monthly fee based on the hours and targets we agree. Book a call for a quote.",
        },
      ],
    },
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
    page: {
      title: "B2B Lead Generation for UK Businesses | Taskkeeper",
      description:
        "Researched, qualified B2B leads that match your ideal customer, delivered to your CRM. No bought lists.",
      h1: ["A steady pipeline", "of the right prospects"],
      sub: "We research and qualify businesses that match your ideal customer, so your team spends its time on people likely to buy.",
      included: [
        "Building your ideal customer profile with you",
        "Researching target companies and decision-makers",
        "Verifying contact details",
        "Qualifying leads by phone [confirm]",
        "Delivering leads to your CRM or a shared spreadsheet",
      ],
      forWho: [
        "Sales teams spending more time searching than selling",
        "Businesses without a steady flow of new leads",
      ],
      faq: [
        {
          q: "Do you sell bought lists?",
          a: "No. Every lead is researched against your criteria.",
        },
        {
          q: "How many leads will I get?",
          a: "It depends on your market and criteria. Your proposal sets out realistic targets.",
        },
        {
          q: "Is it compliant?",
          a: "We follow UK GDPR and PECR rules for B2B outreach, including screening numbers against the Corporate Telephone Preference Service. [confirm]",
        },
      ],
    },
  },
  {
    slug: "appointment-setting",
    name: "Appointment Setting",
    short: "We open the conversation, check need, budget and timing, and book the meeting.",
    line: "Qualified meetings in your calendar",
    features: ["First conversations", "Qualification", "Meetings booked", "Meeting notes"],
    price: "Custom quote",
    page: {
      title: "Outsourced Appointment Setting UK | Taskkeeper",
      description:
        "We call your prospects and book qualified meetings with decision-makers straight into your calendar.",
      h1: ["Qualified meetings,", "booked into your calendar"],
      sub: "We call your prospects, have the first conversation, and book meetings with the people who make the decisions.",
      included: [
        "Outbound calls to your target list",
        "Qualification against your criteria, such as need, budget and timing",
        "Meetings booked straight into your calendar",
        "Reminder calls or emails to cut no-shows [confirm]",
        "Notes on every booked meeting",
        "[Weekly] reports on calls, conversations and meetings booked",
      ],
      forWho: [
        "Sales teams who would rather close than cold call",
        "Founders who need more meetings and less admin",
      ],
      faq: [
        {
          q: "What counts as a qualified meeting?",
          a: "We agree the criteria with you before we start. For example: a decision-maker with a real need and a timeframe.",
        },
        {
          q: "Do you call from a UK number?",
          a: "Yes. Prospects see a UK number when we call. [confirm once your dialer is set up]",
        },
        {
          q: "Which industries do you work with?",
          a: "[List them once decided.] Book a call and we’ll tell you honestly whether we’re a good fit.",
        },
      ],
    },
  },
  {
    slug: "customer-support",
    name: "Customer Support",
    short: "Phone, email and helpdesk, answered in your business name and in your tone.",
    line: "Phone, email and helpdesk in your name",
    features: ["Phone and email", "Helpdesk tickets", "Escalation", "Volume reports"],
    price: "From £[X]/hr",
    page: {
      title: "Outsourced Customer Support for UK Businesses | Taskkeeper",
      description:
        "Phone, email and live chat support during UK hours, handled as part of your team.",
      h1: ["Customer support that feels", "like part of your team"],
      sub: "We answer your calls, emails and chats during UK hours, so every customer gets a quick, friendly reply.",
      included: [
        "Phone, email and live chat support [confirm channels]",
        "Order, booking and account queries",
        "Ticket handling in your helpdesk",
        "Escalation of complex issues to your team",
        "Reports on volumes, response times and common questions",
      ],
      forWho: [
        "Businesses where the owner still answers every call",
        "Teams falling behind on the support inbox",
        "Companies that need extra cover at busy times",
      ],
      faq: [
        {
          q: "Will customers know you’re outsourced?",
          a: "We answer as part of your team, using your business name, your tone and your processes.",
        },
        {
          q: "What hours do you cover?",
          a: "Monday to Friday, 9am–5pm UK time. [Extended hours on request: confirm]",
        },
        {
          q: "How do you learn our products?",
          a: "We start with training on your products, FAQs and policies, then build a knowledge base with you.",
        },
      ],
    },
  },
  {
    slug: "virtual-assistance",
    name: "Virtual Assistance",
    short: "A dedicated assistant for the inbox, calendar, CRM, research and documents.",
    line: "Inbox, calendar, CRM and research",
    features: ["Inbox and calendar", "Data entry and CRM", "Research", "Documents"],
    price: "From £[X]/hr",
    page: {
      title: "Virtual Assistants for UK Businesses | Taskkeeper",
      description:
        "A dedicated virtual assistant for inbox, calendar, data entry and daily admin. Part-time or full-time, from £[X]/hour.",
      h1: ["A dedicated assistant", "for your daily admin"],
      sub: "Inbox, calendar, data entry, research, CRM updates. Hand over the tasks that fill your day and get your hours back.",
      included: [
        "Inbox and calendar management",
        "Data entry and CRM upkeep",
        "Research and list building",
        "Document preparation and formatting",
        "Order processing and invoicing support",
        "Social media scheduling [confirm]",
      ],
      note: "Part-time (20 hours a week) or full-time (40 hours a week), from £[X]/hour.",
      forWho: ["Founders and managers buried in admin", "Small teams with no office support"],
      faq: [
        {
          q: "Will I work with the same assistant every day?",
          a: "Yes. You get a dedicated assistant who learns how you work. [confirm]",
        },
        {
          q: "What if it’s not the right fit?",
          a: "Tell us and we’ll find a better match. [confirm your replacement policy]",
        },
        {
          q: "How do we stay in touch?",
          a: "By email, WhatsApp, Slack or Teams, whatever you already use.",
        },
      ],
    },
  },
];
