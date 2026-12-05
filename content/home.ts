// Home page lists: facts strip, handover, plan builder tasks, steps.

export const facts = [
  "UK hours, Monday to Friday",
  "One named point of contact",
  "Monthly rolling, [30 days’] notice",
  "NDAs on every account",
  "UK GDPR data handling",
  "Your tools, your tone of voice",
  "Weekly reports",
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
  "Finding and checking new leads",
  "First calls and follow-up emails",
  "Booking meetings into your calendar",
  "The support inbox and helpdesk",
  "Inbox, calendar and CRM upkeep",
  "A clear report every week",
];

/** Plan builder chips: each task maps to a service slug in content/services.ts. */
export const planTasks: { label: string; service: string; on?: boolean }[] = [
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
];

export const steps = [
  {
    title: "Book a call",
    text: "Fifteen minutes on what’s taking your time, which tools you use and what good results look like. We’ll be honest about whether we can help.",
    chip: "15 minutes, free",
  },
  {
    title: "Get a plan",
    text: "A written proposal with the tasks, hours, targets, start date and monthly price. Nothing hidden for later.",
    chip: "In writing",
  },
  {
    title: "We set up",
    text: "We learn your business, products and tone of voice, then agree scripts, processes and access to your tools.",
    chip: "Your tools, your tone",
  },
  {
    title: "We deliver and report",
    text: "Work starts. You get regular reports, a monthly review call and a direct line to one point of contact.",
    chip: "Weekly reports",
  },
];
