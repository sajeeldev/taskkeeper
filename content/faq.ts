// FAQ copy: the /faq page groups, the home FAQ (a selection of them) and the /pricing FAQ.
// Answers only state what the rest of the site already says. [Bracketed] answers need confirming before launch.

export type Qa = { q: string; a: string };

/** Asked on every service page, and in the general group. */
export const cheaper: Qa = {
  q: "Is this cheaper than hiring someone?",
  a: "For most small businesses, yes, because you pay for the hours or the project you need, not for recruitment, training, equipment or cover. On the free workflow review we’ll show you both, so you can decide.",
};

const general = {
  what: {
    q: "What is Taskkeeper?",
    a: "A business support company that lowers what it costs to run a small business and makes the daily work faster. We simplify how the work is done, automate the steps that repeat, and our remote team handles the rest: websites, leads and sales follow-up, admin and customer support.",
  },
  cost: {
    q: "How much does it cost?",
    a: "It depends on the work. Projects such as websites are priced up front; ongoing support is a monthly fee for the hours we agree. You get a written price after the free workflow review, before anything starts.",
  },
  cheaper,
  start: {
    q: "Can we start small?",
    a: "Yes. Many businesses start with one task or a part-time assistant and add more once it’s working.",
  },
  services: {
    q: "What services does Taskkeeper provide?",
    a: "Web design and development, sales outsourcing, lead generation, appointment setting, virtual assistance, customer support, AI automation and agents, digital marketing, and branding and graphic design. Use one, or combine them.",
  },
  countries: {
    q: "Which countries do you serve?",
    a: "Businesses anywhere in the world. We work remotely and in English, so it doesn’t matter where you’re based. Tell us your country and we’ll show how our working hours line up with yours.",
  },
  small: {
    q: "Do you work with startups and small businesses?",
    a: "Yes. We’re built for small and growing businesses, with no enterprise minimums and no long contracts.",
  },
  project: {
    q: "Can I hire Taskkeeper for one project?",
    a: "Yes. Websites, landing pages, redesigns, logos and other design work are agreed as one-off projects.",
  },
  monthly: {
    q: "Do you offer ongoing monthly support?",
    a: "Yes. Virtual assistance, customer support, sales, lead generation, social media and website maintenance run monthly, on a rolling agreement with 30 days’ notice.",
  },
  quality: {
    q: "How do you make sure the work is done well?",
    a: "Each account has one point of contact who checks the work, a written process for every recurring task, and a regular report you can question.",
  },
  away: {
    q: "What happens if my assistant is away?",
    a: "We arrange cover, so the work carries on.",
  },
  ai: {
    q: "Do you use AI to do the work?",
    a: "Where it’s safe and you agree. Repetitive steps can be automated; anything that matters is checked by a person.",
  },
  quote: {
    q: "How do we get started?",
    a: "Book a free workflow review, or send the form on our contact page or an email to info@gotaskkeeper.com. On the call we look at the tasks taking your time, then agree the scope, the people and the price, and confirm it in writing. We reply to every enquiry within one working day.",
  },
  based: {
    q: "When is your team available?",
    a: "Monday to Friday, 9am–5pm UK time (the site shows this in your own time zone). We work remotely and speak fluent English. Your customers and prospects deal with trained professionals who represent your business properly.",
  },
  data: {
    q: "How do you keep our data safe?",
    a: "Every team member signs an NDA. We only access the systems we need, share passwords through a secure password manager, and handle personal data under GDPR principles, or the rules of your own market.",
  },
};

const sales = {
  uk: {
    q: "Can you reach prospects in other countries?",
    a: "Yes. We contact businesses in the markets you sell to, in English, and agree the target countries and calling times with you before we start.",
  },
  speed: {
    q: "How quickly do you follow up new leads?",
    a: "The same working day, and faster where we’ve set up automated first replies.",
  },
  calling: {
    q: "Can you handle cold calling?",
    a: "Yes. Calling prospects, following up and qualifying interest is a core part of our sales outsourcing. We agree scripts and tone with you before the first call.",
  },
  meetings: {
    q: "Do you provide appointment setting?",
    a: "Yes. We open the conversation, qualify interest against your criteria and book meetings straight into your calendar.",
  },
  crm: {
    q: "Can you work with our existing CRM?",
    a: "Yes. We work in your tools: your CRM, inbox, helpdesk and calendar. If you don’t have them yet, we’ll help you set them up.",
  },
  qualify: {
    q: "How do you qualify leads?",
    a: "We agree the criteria with you before we start, such as need, budget, timing and who makes the decision, and check every lead against them.",
  },
  reports: {
    q: "Do you provide daily or weekly reports?",
    a: "Yes. You get a report on calls, conversations and meetings booked weekly as standard, or daily on request.",
  },
};

const support = {
  dedicated: {
    q: "Can I hire a dedicated virtual assistant?",
    a: "Yes. You get a dedicated assistant who learns how you work.",
  },
  channels: {
    q: "Do you provide email and chat support?",
    a: "Yes. We handle email, live chat and phone support in your business name and tone, inside your helpdesk.",
  },
  hours: {
    q: "Can you work in my time zone?",
    a: "Our standard hours are Monday to Friday, 9am to 5pm UK time. Other hours can be arranged; ask on the call.",
  },
  switch: {
    q: "Can you take over from our current provider?",
    a: "Yes. We plan the handover with you so nothing is dropped.",
  },
  time: {
    q: "Can you provide part-time or full-time support?",
    a: "Yes. Part-time (20 hours a week) or full-time (40 hours a week), and you can change the hours from month to month.",
  },
};

/** Also the FAQ on the AI Automation & Agents service page. */
export const ai: Qa[] = [
  {
    q: "Will the AI act on its own?",
    a: "Only where you agree it should. By default our agents draft and prepare, and a person approves before anything is sent, booked or changed. Simple rule-based steps, like copying a form into your CRM, can run on their own.",
  },
  {
    q: "Is our data safe?",
    a: "Each agent only gets access to the systems and data it needs, and every action it takes is logged. Every team member signs an NDA, and we handle personal data under GDPR principles, or the rules of your own market.",
  },
  {
    q: "Can you work with the tools we already use?",
    a: "Usually, yes. If a tool has an API or webhooks, we can connect it. We also build workflows inside GoHighLevel.",
  },
  {
    q: "What if the AI gets something wrong?",
    a: "We test each agent on real examples from your business before launch and keep a person approving important actions. The log shows exactly what happened, so mistakes are quick to find and fix.",
  },
  {
    q: "What does it cost to run?",
    a: "We quote the build up front. AI and automation tools charge for usage, so we estimate the monthly running cost before launch and set spending caps.",
  },
];

const web: Qa[] = [
  {
    q: "How long does it take to build a website?",
    a: "It depends on the size of the site. A five-page business website usually takes two to four weeks from the content being ready.",
  },
  {
    q: "Do you develop WordPress websites?",
    a: "Yes. We build WordPress websites, including WooCommerce online shops.",
  },
  { q: "Can you create Shopify stores?", a: "Yes. We set up and customise Shopify stores." },
  {
    q: "Are your websites mobile-friendly?",
    a: "Yes. Every site we build is responsive, so it works on phones, tablets and desktops.",
  },
  {
    q: "Do you provide domain and hosting?",
    a: "We can set them up in your name, or work with the domain and hosting you already have.",
  },
  {
    q: "Can you redesign an existing website?",
    a: "Yes. We quote each redesign on the size of the site and what needs to change.",
  },
  {
    q: "Do you provide website maintenance?",
    a: "Yes, as a monthly service: updates, plugin and security updates, backups and small content changes.",
  },
  {
    q: "Will I own my website after completion?",
    a: "Yes. Once the final invoice is paid, the site, its content and the domain are yours.",
  },
];

/** /faq page, in order. Each group renders as its own accordion. */
export const faqGroups: { id: string; title: [string, string]; lead: string; items: Qa[] }[] = [
  {
    id: "general",
    title: ["General", "questions"],
    lead: "Who we are, what we do and how to get started.",
    items: Object.values(general),
  },
  {
    id: "websites",
    title: ["Website", "development"],
    lead: "Building, redesigning and looking after your website.",
    items: web,
  },
  {
    id: "sales",
    title: ["Sales and", "lead generation"],
    lead: "Outreach, calling, meetings and reporting.",
    items: Object.values(sales),
  },
  {
    id: "support",
    title: ["Assistance and", "customer support"],
    lead: "Virtual assistants and customer support for your business.",
    items: Object.values(support),
  },
  {
    id: "ai",
    title: ["AI automation", "and agents"],
    lead: "Workflows, custom AI agents and how we keep them safe.",
    items: ai,
  },
];

/** Home FAQ. */
export const faq: Qa[] = [
  general.what,
  general.cost,
  cheaper,
  general.project,
  general.based,
  general.data,
  {
    q: "Do I have to sign a long contract?",
    a: "No. Monthly services run on a rolling agreement with 30 days’ notice. Projects are agreed up front.",
  },
  sales.crm,
];

/** /pricing FAQ. */
export const pricingFaq: Qa[] = [
  {
    q: "Are the website and design prices fixed?",
    a: "They’re starting prices. Your quote depends on the scope, and we confirm it in writing before any work starts.",
  },
  { q: "Are there setup fees?", a: "[None / £X: confirm]" },
  {
    q: "Do prices include VAT?",
    a: "[State this clearly once your tax position is confirmed.]",
  },
  { q: "How do I pay?", a: "[Bank transfer / card: confirm, and deposit terms for projects.]" },
  { q: "Can I cancel?", a: "Monthly services can be cancelled with 30 days’ notice." },
];
