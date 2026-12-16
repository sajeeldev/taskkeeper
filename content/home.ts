// Home page lists: why card, commitments, handover, plan builder tasks, steps (also used on service pages).

/** Hero card. Only promises the rest of the site already makes. */
export const why = [
  "One point of contact for everything",
  "A reply within one working day",
  "A free consultation to plan it together",
  "Start small, scale up or down",
  "No long contracts",
  "NDAs on every account",
];

/** Commitments band: what a client can count on, in place of the usual company statistics. */
export const commitments = [
  {
    big: "1 day",
    title: "Reply time",
    text: "Every enquiry gets an answer within one working day.",
  },
  {
    big: "Free",
    title: "Consultation",
    text: "We agree the scope, people and price together on a call. No obligation.",
  },
  {
    big: "Mon–Fri",
    title: "Working hours",
    text: "9am–5pm UK time.",
  },
  {
    big: "Monthly",
    title: "No lock-in",
    text: "Ongoing work runs month to month. Projects are agreed up front.",
  },
];

/** "Wherever you are. One team.": how remote work with us runs day to day. */
export const together = [
  {
    title: "One point of contact",
    text: "One person who knows your account and answers your questions.",
  },
  {
    title: "Inside your tools",
    text: "We work in your CRM, inbox, helpdesk and calendar, so everything stays in one place.",
  },
  {
    title: "Clear updates",
    text: "Regular notes on what’s done and what’s next, so nothing comes as a surprise.",
  },
  {
    title: "Set working hours",
    text: "Monday to Friday, 9am–5pm UK time, with a reply within one working day.",
  },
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
    title: "Book a free consultation",
    text: "Tell us what’s taking up your time and what success looks like. We’ll be honest about whether we can help.",
    chip: "Free, no obligation",
  },
  {
    title: "Plan it together",
    text: "On the call we agree the scope, the people, the start date and the price, then confirm it in writing.",
    chip: "Agreed with you",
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
