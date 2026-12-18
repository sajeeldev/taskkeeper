// The nine services, grouped into three pillars. Home, /services, plan builder, nav, footer,
// contact form and the service pages all read from here.
// [Bracketed] text is a placeholder until confirmed (see docs/Taskkeeper_Dev_Plan.md, "Fill in before publishing").

import { ai, type Qa } from "./faq";

export type Pillar = "presence" | "growth" | "support";

export const pillars: { id: Pillar; name: string; text: string }[] = [
  {
    id: "presence",
    name: "Build your online presence",
    text: "A website that brings in enquiries, a brand that looks the part, and marketing that runs every month without you.",
  },
  {
    id: "growth",
    name: "Generate new opportunities",
    text: "The right prospects found, called and followed up while they’re interested, then booked into your calendar.",
  },
  {
    id: "support",
    name: "Reliable operational support",
    text: "Your inbox, admin and customer replies handled every working day, and the repetitive steps automated.",
  },
];

export type Service = {
  slug: string;
  name: string;
  pillar: Pillar;
  /** Card text on the home and /services grid. */
  short: string;
  /** One line in the plan builder result and "other services". */
  line: string;
  /** Chips on the service card. */
  features: string[];
  price: string;
  /** Service page copy. */
  page: {
    title: string;
    description: string;
    /** H1 in two parts: plain, then serif italic. */
    h1: [string, string];
    sub: string;
    /** Main call to action; links to the contact form with this service chosen. */
    cta: string;
    overview: string;
    /** Problems the service solves. */
    problems: string[];
    /** "Where the saving comes from": how the service lowers cost or saves time. Mechanisms only, no figures. */
    saves: string[];
    included: string[];
    /** Optional line under the included list. */
    note?: string;
    /** Features and benefits, only where the owner has listed them. */
    features?: string[];
    /** Platforms named in the blueprint; shown with a "to confirm" note until confirmed. */
    tech?: string[];
    /** Lead under "How it works"; the shared steps follow. */
    how?: string;
    faq: Qa[];
  };
};

export const services: Service[] = [
  {
    slug: "web-design-development",
    name: "Web Design & Development",
    pillar: "presence",
    short:
      "Business websites, landing pages and online shops that look professional, work on every phone and turn visitors into enquiries.",
    line: "Websites, landing pages and online shops",
    features: ["Business websites", "Landing pages", "E-commerce", "Redesign and maintenance"],
    price: "From £250",
    page: {
      title: "Website Design & Development Services | Taskkeeper",
      description:
        "Website design and development for small and growing businesses worldwide: business websites, landing pages, Shopify and WooCommerce stores, redesigns and maintenance.",
      h1: ["A professional website,", "built for your business"],
      sub: "A website that answers your customers’ questions and brings in enquiries, so you spend less time on the phone explaining what you do.",
      cta: "Start your website project",
      overview:
        "We create modern, responsive and user-friendly websites that help businesses establish their online presence, showcase their services and connect with customers. From a five-page business site to an online shop, you get one partner for the build and the upkeep.",
      problems: [
        "You don’t have a website yet, or it no longer reflects your business",
        "Your site looks wrong or is hard to use on a phone",
        "Visitors arrive but don’t get in touch",
        "Nobody has time to keep the site updated",
      ],
      saves: [
        "One partner for the build and the upkeep, so there’s no developer to hire or chase",
        "Forms, bookings and WhatsApp connected to your inbox or CRM, so enquiries arrive ready to act on",
        "Updates and fixes handled by us when you ask, not left for a free evening",
      ],
      included: [
        "Business and corporate websites",
        "Small business websites",
        "Landing pages, including lead-generation pages",
        "E-commerce websites",
        "Shopify store setup and customisation",
        "WordPress websites",
        "WooCommerce setup",
        "Portfolio websites",
        "Website redesign",
        "Website maintenance",
        "Website speed optimisation",
        "Website SEO setup",
      ],
      features: [
        "Mobile-friendly, responsive layouts",
        "Custom page layouts",
        "Contact and enquiry forms",
        "Booking systems, where needed",
        "WhatsApp integration",
        "Social media integration",
        "Google Maps integration",
        "Payment integration, where supported",
        "Analytics setup",
        "Help setting up SSL",
        "Basic on-page SEO",
      ],
      tech: ["WordPress", "Elementor", "Shopify", "WooCommerce", "HTML", "CSS", "JavaScript"],
      how: "Tell us on a free workflow review what the site needs to do, agree the scope and price, and we design, build and launch it with you. After launch we can keep it updated.",
      faq: [
        {
          q: "Do you build WordPress websites?",
          a: "Yes. We build WordPress websites, including WooCommerce online shops.",
        },
        {
          q: "Can you create Shopify stores?",
          a: "Yes. We set up and customise Shopify stores.",
        },
        {
          q: "Are your websites mobile-friendly?",
          a: "Yes. Every site we build is responsive, so it works on phones, tablets and desktops.",
        },
        {
          q: "Can you redesign our existing website?",
          a: "Yes. We price each redesign on the size of the site and what needs to change.",
        },
        {
          q: "How long does it take to build a website?",
          a: "It depends on the size of the site. A five-page business website usually takes two to four weeks from the content being ready.",
        },
        {
          q: "Will I own my website after completion?",
          a: "Yes. Once the final invoice is paid, the site, its content and the domain are yours.",
        },
      ],
    },
  },
  {
    slug: "sales-outsourcing",
    name: "Sales Outsourcing",
    pillar: "growth",
    short:
      "We call businesses that match your target customer, follow up while interest is warm, and qualify against your criteria.",
    line: "Outbound calls, follow-up and qualification",
    features: ["Outbound calling", "Email follow-up", "Lead qualification", "Pipeline reports"],
    price: "Custom quote",
    page: {
      title: "Sales Outsourcing Services | Taskkeeper",
      description:
        "Outsourced sales for businesses worldwide: outbound calling, SDR support, follow-ups and pipeline reporting, without building an in-house sales team.",
      h1: ["An extra sales team,", "without the hiring"],
      sub: "Callers, follow-up and a working pipeline without hiring a sales team. You pay for the hours and targets we agree, and your team spends its time closing.",
      cta: "Outsource your sales",
      overview:
        "Our sales outsourcing helps you connect with potential customers, develop sales opportunities and keep a consistent prospecting process going, without building an internal sales department.",
      problems: [
        "You’re still doing all your own sales",
        "Your small sales team needs more conversations",
        "You’re testing a new product or a new market",
      ],
      saves: [
        "No recruitment, salary or training for a sales development rep",
        "Follow-up the same working day, while interest is still warm",
        "Calls, notes and outcomes logged in your CRM, so nothing lives in someone’s head",
      ],
      included: [
        "B2B outbound sales",
        "Cold calling",
        "Sales development representative (SDR) services",
        "Appointment setting",
        "Lead qualification against criteria you set",
        "Prospect follow-ups",
        "Sales pipeline support",
        "CRM management",
        "Sales research",
        "Sales activity reporting",
        "Outbound email campaigns",
        "LinkedIn prospecting",
      ],
      how: "Define your ideal customer, agree scripts and targets, and we start calling and following up. You receive qualified opportunities and regular reports.",
      faq: [
        {
          q: "Do you close deals?",
          a: "No. We open conversations and qualify interest, and your team closes.",
        },
        {
          q: "Will you sound like our business?",
          a: "Yes. We agree scripts, tone and key messages with you before the first call.",
        },
        {
          q: "How is it priced?",
          a: "A monthly fee based on the hours and targets we agree together on a free workflow review.",
        },
      ],
    },
  },
  {
    slug: "lead-generation",
    name: "Lead Generation",
    pillar: "growth",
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
      title: "B2B Lead Generation Services | Taskkeeper",
      description:
        "B2B lead generation for businesses worldwide: researched, qualified prospect lists that match your ideal customer, delivered to your CRM. No bought lists.",
      h1: ["A steady pipeline", "of the right prospects"],
      sub: "Researched, checked contacts that match your ideal customer, delivered to your CRM, so your sales time goes on conversations, not searching.",
      cta: "Get more qualified leads",
      overview:
        "We help you identify potential customers and build targeted prospect databases to support your sales and marketing. Every lead is researched against criteria you set.",
      problems: [
        "Your sales team spends more time searching than selling",
        "You don’t have a steady flow of new leads",
        "Your contact data is out of date or incomplete",
      ],
      saves: [
        "No bought lists wasting your team’s calling time",
        "Every contact checked before it reaches you",
        "Leads arrive organised in the tool you already use",
      ],
      included: [
        "Building your ideal customer profile with you",
        "B2B lead generation",
        "B2C lead research, where appropriate",
        "Prospect list building",
        "Decision-maker identification",
        "Company and business contact research",
        "Industry-specific lead lists",
        "Geographic targeting",
        "LinkedIn lead research",
        "Data enrichment",
        "Lead qualification",
        "Organising leads in your CRM or a shared spreadsheet",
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
          a: "We follow the data protection and marketing rules of each market we contact. For UK outreach that means UK GDPR and PECR, including screening numbers against the Corporate Telephone Preference Service.",
        },
      ],
    },
  },
  {
    slug: "appointment-setting",
    name: "Appointment Setting",
    pillar: "growth",
    short: "We open the conversation, check need, budget and timing, and book the meeting.",
    line: "Qualified meetings in your calendar",
    features: ["First conversations", "Qualification", "Meetings booked", "Meeting notes"],
    price: "Custom quote",
    page: {
      title: "B2B Appointment Setting Services | Taskkeeper",
      description:
        "B2B appointment setting for businesses worldwide: we contact your prospects, qualify interest and book meetings with decision-makers straight into your calendar.",
      h1: ["Qualified meetings,", "booked into your calendar"],
      sub: "We have the first conversation and book qualified meetings into your calendar, so your team only talks to people who’ve already agreed to meet.",
      cta: "Book more meetings",
      overview:
        "We help you get in front of relevant prospects by managing outbound calls, emails and LinkedIn messages, qualifying interest and arranging sales meetings for your team.",
      problems: [
        "Your sales team would rather close than cold call",
        "You need more meetings and less admin",
        "Booked meetings don’t turn up",
      ],
      saves: [
        "Your closers stop spending their hours on cold outreach",
        "Confirmations and reminders sent, so fewer meetings are missed",
        "Notes on every prospect before the meeting starts",
      ],
      included: [
        "Cold-call appointment setting",
        "Email appointment setting",
        "LinkedIn appointment setting",
        "B2B meeting booking",
        "Qualification against your criteria, such as need, budget and timing",
        "Follow-up management",
        "Calendar management",
        "Appointment confirmation",
        "Meeting coordination and notes",
        "Appointment reporting",
      ],
      faq: [
        {
          q: "What counts as a qualified meeting?",
          a: "We agree the criteria with you before we start. For example: a decision-maker with a real need and a timeframe.",
        },
        {
          q: "Which industries do you work with?",
          a: "Businesses across sectors such as IT and SaaS, recruitment, real estate and professional services. Tell us about yours and we’ll say honestly whether we’re a good fit.",
        },
      ],
    },
  },
  {
    slug: "virtual-assistance",
    name: "Virtual Assistance",
    pillar: "support",
    short: "A dedicated assistant for the inbox, calendar, CRM, research and documents.",
    line: "Inbox, calendar, CRM and research",
    features: ["Inbox and calendar", "Data entry and CRM", "Research", "Documents"],
    price: "From £[X]/hr",
    page: {
      title: "Remote Virtual Assistant Services | Taskkeeper",
      description:
        "Remote virtual assistant services for businesses worldwide: inbox, calendar, data entry, research and daily admin. Part-time or full-time.",
      h1: ["A dedicated assistant", "for your daily admin"],
      sub: "A dedicated assistant for the inbox, calendar, CRM and research, part-time or full-time, without adding to your payroll.",
      cta: "Hire a virtual assistant",
      overview:
        "A virtual assistant takes on the everyday admin that keeps your business running, from email and scheduling to research and spreadsheets, working in your tools, Monday to Friday.",
      problems: [
        "You’re buried in admin instead of running the business",
        "Your small team has no office support",
        "Emails, files and records keep piling up",
      ],
      saves: [
        "Part-time or full-time for one monthly fee, with no payroll, benefits or office costs",
        "Cover arranged by us when your assistant is away",
        "Each task written down as a process, so the work doesn’t stop if someone leaves",
      ],
      included: [
        "Administrative assistance",
        "Email management",
        "Calendar management and appointment scheduling",
        "Data entry",
        "Internet research",
        "Document preparation",
        "Spreadsheet management",
        "CRM updates",
        "Travel research and coordination",
        "File organisation",
        "Online business support",
      ],
      note: "Part-time (20 hours a week) or full-time (40 hours a week).",
      faq: [
        {
          q: "Will I work with the same assistant every day?",
          a: "Yes. You get a dedicated assistant who learns how you work.",
        },
        {
          q: "What if it’s not the right fit?",
          a: "Tell us and we’ll find a better match at no extra cost.",
        },
        {
          q: "How do we stay in touch?",
          a: "By email, WhatsApp, Slack or Teams, whatever you already use.",
        },
      ],
    },
  },
  {
    slug: "customer-support",
    name: "Customer Support",
    pillar: "support",
    short: "Phone, email, live chat and helpdesk, answered in your business name and in your tone.",
    line: "Phone, email, chat and helpdesk in your name",
    features: ["Phone and email", "Live chat", "Helpdesk tickets", "Volume reports"],
    price: "From £[X]/hr",
    page: {
      title: "Outsourced Customer Support Services | Taskkeeper",
      description:
        "Outsourced customer support for businesses worldwide: phone, email and live chat, handled in your business name and inside your helpdesk.",
      h1: ["Customer support that feels", "like part of your team"],
      sub: "Calls, emails and chats answered in your name, quickly and in your tone, without hiring a support team.",
      cta: "Outsource customer support",
      overview:
        "We provide remote customer support to help you respond to enquiries, manage customer requests and keep customers happy, using your business name, your tone and your processes.",
      problems: [
        "The owner still answers every call",
        "Your team is falling behind on the support inbox",
        "You need extra cover at busy times",
      ],
      saves: [
        "The owner stops answering every call",
        "Common questions answered from a shared knowledge base, so replies get faster over time",
        "Repeat questions handed to an AI agent where it’s safe, with a person checking",
      ],
      included: [
        "Inbound call support",
        "Outbound customer follow-ups",
        "Email support",
        "Live chat support",
        "Ticket management in your helpdesk",
        "Customer enquiry handling",
        "Complaint management, with escalation to your team",
        "Order tracking help",
        "Customer onboarding support",
        "CRM and helpdesk management",
        "Reports on volumes, response times and common questions",
      ],
      faq: [
        {
          q: "Will customers know you’re outsourced?",
          a: "We answer as part of your team, using your business name, your tone and your processes.",
        },
        {
          q: "What hours do you cover?",
          a: "Monday to Friday, 9am–5pm UK time. Other hours can be arranged; ask on the call.",
        },
        {
          q: "How do you learn our products?",
          a: "We start with training on your products, FAQs and policies, then build a knowledge base with you.",
        },
      ],
    },
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    pillar: "presence",
    short:
      "Social media, email newsletters, your Google Business Profile and SEO foundations, kept running every month.",
    line: "Social media, email and SEO foundations",
    features: ["Social media", "Email marketing", "Google Business Profile", "SEO"],
    price: "From £150/month",
    page: {
      title: "Digital Marketing Services | Taskkeeper",
      description:
        "Digital marketing for small businesses worldwide: social media management, content, email newsletters, Google Business Profile and SEO foundations.",
      h1: ["Stay visible online,", "without the daily effort"],
      sub: "Your social posts, newsletter and Google Business Profile kept up every month, without a marketing hire.",
      cta: "Grow your online presence",
      overview:
        "Consistent marketing takes time most small teams don’t have. We look after your social media, email newsletters, Google Business Profile and website content, and report on what we’ve done each month.",
      problems: [
        "Your social media goes quiet for weeks at a time",
        "Nobody has time to write the newsletter",
        "Your Google Business Profile and website are out of date",
      ],
      saves: [
        "One monthly plan instead of a freelancer for each channel",
        "Content planned a month ahead and approved by you in one go",
        "A monthly report on what was published",
      ],
      included: [
        "Social media management",
        "Social media content creation",
        "Facebook and Instagram marketing support",
        "LinkedIn management",
        "Email marketing and newsletters",
        "Google Business Profile management",
        "Search engine optimisation (SEO)",
        "Website content updates",
        "Marketing graphics",
        "Digital campaign reporting",
      ],
      faq: [
        {
          q: "Can you guarantee a top Google ranking?",
          a: "No, and be wary of anyone who does. We set up sound SEO foundations and keep your content up to date, which gives your site the best chance to be found.",
        },
        {
          q: "Which platforms do you manage?",
          a: "Facebook, Instagram and LinkedIn, plus email newsletters and your Google Business Profile.",
        },
        {
          q: "How much does social media management cost?",
          a: "It depends on the platforms and how often you post. We agree the platforms and posts per month with you on a free workflow review.",
        },
      ],
    },
  },
  {
    slug: "branding-graphic-design",
    name: "Branding & Graphic Design",
    pillar: "presence",
    short:
      "Logos, brand identity, print and social graphics that make your business look as good as it is.",
    line: "Logos, brand identity and marketing design",
    features: ["Logo design", "Brand identity", "Print design", "Social graphics"],
    price: "Logos from £40",
    page: {
      title: "Branding & Graphic Design Services | Taskkeeper",
      description:
        "Branding and graphic design for businesses worldwide: logo design, brand identity, business cards, brochures, presentations and social media graphics.",
      h1: ["A brand that looks", "as good as your work"],
      sub: "A logo and a set of templates your team can reuse, so every new flyer, post and proposal doesn’t start from scratch.",
      cta: "Build your brand",
      overview:
        "We design logos, brand identities and the everyday materials your business needs, so everything from your business card to your social posts looks like it belongs together.",
      problems: [
        "You don’t have a logo, or it no longer fits your business",
        "Your materials all look different from each other",
        "You need marketing designs quickly, without hiring a designer",
      ],
      saves: [
        "Reusable templates for your everyday posts and documents",
        "One designer who already knows your brand",
        "Files organised and handed over, so you can find them later",
      ],
      included: [
        "Logo design",
        "Brand identity",
        "Business cards",
        "Letterheads",
        "Email signatures",
        "Company profiles",
        "Marketing brochures",
        "Social media graphics",
        "Promotional banners",
        "Infographics",
        "Presentation design",
        "Advertising creatives",
      ],
      faq: [
        {
          q: "How much does a logo cost?",
          a: "It depends on what you need, from a single logo to a full brand identity. We agree it on a free workflow review.",
        },
        {
          q: "What files do I get?",
          a: "Print and web files (PDF, PNG and SVG), and full ownership of the final designs once paid.",
        },
        {
          q: "Can you design for print?",
          a: "Yes: business cards, letterheads, brochures and company profiles. We prepare print-ready files; you arrange the printing.",
        },
      ],
    },
  },
  {
    slug: "ai-automation",
    name: "AI Automation & Agents",
    pillar: "support",
    short:
      "Workflows that run themselves and custom AI agents that draft, sort and follow up, with a person approving anything that matters.",
    line: "Workflow automation and custom AI agents",
    features: [
      "Workflow automation",
      "Custom AI agents",
      "GoHighLevel workflows",
      "Human approval",
    ],
    price: "Quoted per project",
    page: {
      title: "AI Automation & AI Agent Services for Businesses | Taskkeeper",
      description:
        "AI automation and custom AI agents for businesses worldwide: n8n and GoHighLevel workflows, AI chat and lead follow-up agents, document extraction and CRM automation, with human approval built in.",
      h1: ["AI automation and agents,", "with a person in charge"],
      sub: "We automate the repetitive steps in your business and build AI agents that draft, sort and follow up, while a person approves anything that matters.",
      cta: "Talk about automating a task",
      overview:
        "Most businesses have tasks that follow the same steps every time: copying enquiries into a CRM, chasing new leads, answering the same questions, pulling data out of documents. We map those steps, automate the ones that are safe to automate, and build custom AI agents for the ones that need judgement. Every agent works only with the tools you allow, keeps a log of what it did, and asks a person before it sends, books or changes anything important. We start with the task that costs you the most time, so the first automation pays for itself sooner.",
      problems: [
        "Your team copies the same data between forms, inboxes, sheets and the CRM",
        "New leads wait hours for a first reply",
        "The same customer questions come in every day",
        "Information is stuck in PDFs, invoices and emails",
        "You tried an AI tool but don’t trust it to act on its own",
      ],
      saves: [
        "Steps that took minutes now run in seconds, the same way every time",
        "Leads answered while they’re still on your website",
        "Your team stops copying data between tools",
      ],
      included: [
        "A process review: which tasks to automate, and which to leave to people",
        "Workflow automation with n8n",
        "GoHighLevel workflows, pipelines and webhooks",
        "Custom AI agents built on the Claude and OpenAI APIs",
        "AI chat agents for your website or WhatsApp, answering from your own content",
        "Lead follow-up agents that reply, qualify and hand over to your team",
        "Document and data extraction into your sheets or CRM",
        "Internal assistants that answer staff questions from your own documents",
        "Connecting your CRM, forms, inbox and calendar through their APIs",
        "Monitoring, fixes and changes after launch",
      ],
      features: [
        "A person approves before an agent sends, books or changes anything important",
        "Each agent can only use the tools and data you allow",
        "A log of every action an agent takes",
        "Tested on real examples from your business before launch",
        "Spending caps on AI usage",
        "Handover notes, so your team knows how it works",
      ],
      how: "Tell us on a free call which task you want off your plate. We map the steps, agree what the automation or agent will and won’t do, and build a small pilot on real examples. Once it works, we launch it, watch it and adjust it as your business changes.",
      faq: ai,
    },
  },
];

/** Services in a pillar, in the order above. */
export const servicesIn = (p: Pillar) => services.filter((s) => s.pillar === p);
