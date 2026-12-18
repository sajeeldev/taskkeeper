// Home page lists: why card, commitments, handover, plan builder tasks, steps (also used on service pages).

/** Hero card: business outcomes first (owner's wording, 19 Dec 2026). Part-time and full-time support are both offered. */
export const why = [
  {
    title: "Lower operating costs",
    text: "Reduce staffing expenses without compromising on quality.",
  },
  {
    title: "No hiring headaches",
    text: "Skip recruitment, onboarding, training and employee management.",
  },
  {
    title: "Flexible business support",
    text: "Get the right people and services as your business needs change.",
  },
  {
    title: "Focus on what matters",
    text: "Spend less time managing routine operations and more time growing your business.",
  },
  {
    title: "A reliable outsourcing partner",
    text: "A dedicated team that understands your business goals.",
  },
  {
    title: "Built around your business",
    text: "Practical, scalable support without long-term commitments.",
  },
];

/** Under the hero card. */
export const promise =
  "We take the pressure of everyday operations off your shoulders, so you save time, control costs and focus on growing your business.";

/** "Where your money goes": the hidden costs of hiring in-house, next to how we handle each one. No figures. */
export const costCompare: { inHouse: string; withUs: string }[] = [
  {
    inHouse: "Salary, payroll taxes and benefits on top",
    withUs: "One monthly fee for part-time or full-time support",
  },
  {
    inHouse: "Recruitment, interviews and notice periods",
    withUs: "We find, train and manage the people",
  },
  {
    inHouse: "Weeks of training on your tools and processes",
    withUs: "We learn your tools, then write the process down",
  },
  {
    inHouse: "Cover for holidays, sickness and leavers",
    withUs: "Cover arranged by us, so the work carries on",
  },
  {
    inHouse: "Software seats, equipment and desk space",
    withUs: "Our remote team works on its own equipment",
  },
  {
    inHouse: "Your time spent managing several people or freelancers",
    withUs: "One point of contact for all of it",
  },
];

/** Small facts under the comparison: what a client can count on, in place of company statistics. */
export const commitments = [
  {
    big: "1 day",
    title: "Reply time",
    text: "Every enquiry gets an answer within one working day.",
  },
  {
    big: "Free",
    title: "Workflow review",
    text: "We look at your work and agree the scope and price with you. No obligation.",
  },
  { big: "Mon–Fri", title: "Working hours", text: "9am–5pm UK time." },
  {
    big: "Monthly",
    title: "No lock-in",
    text: "Ongoing work runs month to month. Projects are agreed up front.",
  },
];

/** The method behind every service (home "How we make the work faster"). */
export const method = [
  {
    title: "Review",
    text: "We look at the work as it’s done today: the steps, the tools and the hours it takes.",
    chip: "Free workflow review",
  },
  {
    title: "Simplify",
    text: "We cut the steps nobody needs and agree a clear process with you, written down.",
    chip: "Fewer steps",
  },
  {
    title: "Automate",
    text: "Steps that repeat run on their own, like new enquiries copied into your CRM and answered straight away. A person approves anything that matters.",
    chip: "A person in charge",
  },
  {
    title: "Run",
    text: "Our team handles the rest every working day, inside your tools, and reports on what’s done.",
    chip: "One point of contact",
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
    text: "A short report on what’s done, what’s next and where time was saved.",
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
  "Repeating tasks we can automate",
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
  { label: "Repetitive data entry", service: "ai-automation" },
  { label: "Answering the same questions", service: "ai-automation" },
];

/** Getting started (home copy for service pages; /how-it-works has a longer version in content/pages.ts). */
export const steps = [
  {
    title: "Book a free workflow review",
    text: "Tell us which tasks are taking up your time. We look at how they’re done today and say honestly whether we can help.",
    chip: "Free, no obligation",
  },
  {
    title: "Get a plan and a price",
    text: "We agree what we’ll cut, automate and take on, the people, the start date and the price, then confirm it in writing.",
    chip: "Agreed with you",
  },
  {
    title: "We set it up",
    text: "We learn your business and tone, get access to your tools, write the process down and automate the steps that repeat.",
    chip: "Your tools, your tone",
  },
  {
    title: "We run it and report",
    text: "We handle the work every working day, report on what’s done and scale it up or down as your business changes.",
    chip: "One point of contact",
  },
];
