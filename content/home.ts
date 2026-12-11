// Home page lists: facts strip, handover, plan builder tasks, steps (also used on service pages).

export const facts = [
  "Websites, sales and support in one place",
  "UK hours, Monday to Friday",
  "One named point of contact",
  "Free, no-obligation quotes",
  "NDAs on every account",
  "UK GDPR data handling",
  "Your tools, your tone of voice",
];

export const youKeep = [
  "Strategy and pricing",
  "Your best customer relationships",
  "Closing the deals",
  "Hiring and leading your team",
  "The decisions that need you",
  "Your evenings and weekends",
];

export const weTake = [
  "Building and updating your website",
  "Finding and checking new leads",
  "First calls and follow-up emails",
  "Booking meetings into your calendar",
  "The support inbox and helpdesk",
  "Inbox, calendar and CRM upkeep",
];

/** Plan builder chips: each task maps to a service slug in content/services.ts. */
export const planTasks: { label: string; service: string; on?: boolean }[] = [
  { label: "A new website", service: "web-design-development", on: true },
  { label: "Fixing our current website", service: "web-design-development" },
  { label: "Finding new leads", service: "lead-generation", on: true },
  { label: "Checking contact details", service: "lead-generation" },
  { label: "Calling prospects", service: "sales-outsourcing" },
  { label: "Following up enquiries", service: "sales-outsourcing" },
  { label: "Booking sales meetings", service: "appointment-setting" },
  { label: "Answering customer emails", service: "customer-support" },
  { label: "Working the helpdesk", service: "customer-support" },
  { label: "Inbox and calendar", service: "virtual-assistance", on: true },
  { label: "Updating the CRM", service: "virtual-assistance" },
  { label: "Research and documents", service: "virtual-assistance" },
  { label: "Social media and newsletters", service: "digital-marketing" },
  { label: "A logo or brand refresh", service: "branding-graphic-design" },
];

export const steps = [
  {
    title: "Tell us what you need",
    text: "Share your goals through the quote form or on a free 15-minute call. We’ll be honest about whether we can help.",
    chip: "Free, no obligation",
  },
  {
    title: "Get a tailored solution",
    text: "A written proposal with the scope, deliverables, start date and price. Nothing hidden for later.",
    chip: "In writing",
  },
  {
    title: "We get to work",
    text: "We learn your business and tone of voice, agree access to your tools, then start on your project or tasks.",
    chip: "Your tools, your tone",
  },
  {
    title: "Review and grow",
    text: "Review progress, share feedback and scale your support up or down as your business changes.",
    chip: "One point of contact",
  },
];
