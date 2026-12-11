// Copy for /services, /industries, /how-it-works, /pricing, /about, /faq and /contact.
// [Bracketed] values are placeholders until confirmed.

export const servicesPage = {
  title: "Services: Websites, Sales Outsourcing & Business Support UK | Taskkeeper",
  description:
    "Website development, sales outsourcing, lead generation, appointment setting, virtual assistance, customer support, digital marketing and branding for UK businesses.",
  h1: ["Digital solutions and", "business support"] as [string, string],
  sub: "We help businesses build their online presence, generate new opportunities and streamline daily operations. Use one service, or combine them with one point of contact.",
};

export const industries = {
  title: "Industries We Support | Taskkeeper",
  description:
    "Websites, lead generation, appointment setting and business support for UK businesses in IT and SaaS, real estate, recruitment, e-commerce, professional services and more.",
  h1: ["Support that fits", "your industry"] as [string, string],
  sub: "We work with small and growing businesses across many sectors. Here’s how businesses like yours tend to use Taskkeeper.",
  // Services are slugs from content/services.ts.
  list: [
    {
      name: "IT and SaaS",
      text: "Finding the right companies to talk to, booking demos with decision-makers, and a website that explains the product clearly.",
      services: ["lead-generation", "sales-outsourcing", "web-design-development"],
    },
    {
      name: "Real estate",
      text: "A website that shows your properties and services, plus help finding new leads and booking appointments.",
      services: ["web-design-development", "lead-generation", "appointment-setting"],
    },
    {
      name: "Recruitment",
      text: "Researching hiring companies and contacts, and booking calls with the people who make hiring decisions.",
      services: ["lead-generation", "appointment-setting"],
    },
    {
      name: "E-commerce",
      text: "Shopify and WooCommerce stores, customer emails and order queries, and the social posts that bring shoppers back.",
      services: ["web-design-development", "customer-support", "digital-marketing"],
    },
    {
      name: "Professional services",
      text: "A website that builds trust, and an assistant for the inbox, calendar and documents.",
      services: ["web-design-development", "virtual-assistance"],
    },
    {
      name: "Marketing agencies",
      text: "Extra capacity for website builds you deliver under your own brand, and prospecting for new clients.",
      services: ["web-design-development", "lead-generation"],
    },
    {
      name: "Construction and trades",
      text: "A website that brings in local enquiries, and help following up quotes and booking site visits.",
      services: ["web-design-development", "sales-outsourcing"],
    },
    {
      name: "Healthcare businesses",
      text: "Websites and general administration for the business side of a practice or clinic. We don’t handle clinical work.",
      services: ["web-design-development", "virtual-assistance"],
    },
    {
      name: "Financial services",
      text: "Websites and general administration. We don’t give financial advice or carry out regulated activity.",
      services: ["web-design-development", "virtual-assistance"],
    },
    {
      name: "Education and training",
      text: "A website for your courses, and an assistant for enquiries, bookings and records.",
      services: ["web-design-development", "virtual-assistance"],
    },
  ],
  note: "We help with the general business side: websites, marketing, outreach and administration. We don’t provide regulated or specialist professional services, and we work within your own data protection processes. Tell us about your sector and we’ll say honestly whether we’re a good fit.",
};

export const howItWorks = {
  title: "How It Works | Taskkeeper",
  description:
    "From first enquiry to finished work: how Taskkeeper scopes, quotes and delivers websites, sales outsourcing and business support for UK businesses.",
  h1: ["How working with", "Taskkeeper works"] as [string, string],
  sub: "A clear scope, a written quote and one point of contact, so you always know what’s being done.",
  steps: [
    {
      title: "Tell us what you need",
      text: "Send the quote form or book a free 15-minute call. Tell us what’s taking up your time, which tools you use and what success looks like. We’ll be honest about whether we can help.",
      chip: "Free, no obligation",
    },
    {
      title: "Get a tailored solution",
      text: "Within [two working days], you receive a written proposal covering the scope, deliverables, start date and price.",
      chip: "In writing",
    },
    {
      title: "We get to work",
      text: "We learn your business, products and tone of voice, agree access to your tools, then start on your project or your daily tasks.",
      chip: "Your tools, your tone",
    },
    {
      title: "Review and grow",
      text: "You review progress and give feedback. Ongoing services come with a [weekly] report and a direct line to your account manager, and you can scale up or down.",
      chip: "[Weekly] reports",
    },
  ],
  expect: [
    "A reply to every enquiry within one working day",
    "A named point of contact [confirm]",
    "Clear reports with real numbers",
    "Changes made quickly when you ask for them",
  ],
  need: [
    "An hour or two to explain your business",
    "Access to the tools we’ll work in",
    "Feedback early on, so we get it right fast",
  ],
};

export const pricing = {
  title: "Pricing: Websites, Design & Business Support | Taskkeeper",
  description:
    "Starting prices for websites, landing pages, logos and social media, plus monthly plans for virtual assistants, customer support and sales outsourcing in the UK.",
  h1: ["Clear, simple", "pricing"] as [string, string],
  sub: "Starting prices for websites and design work, monthly plans for ongoing support. Every quote is free and confirmed in writing.",
};

export const about = {
  title: "About Taskkeeper | Digital Solutions & Business Support",
  description:
    "Taskkeeper is a digital solutions and business support company for UK businesses: websites, sales outsourcing, lead generation and virtual assistance under one roof.",
  h1: ["About", "Taskkeeper"] as [string, string],
  sub: "Taskkeeper is a business support and digital solutions company. We help businesses manage essential tasks, run more smoothly and build stronger digital foundations.",
  story:
    "[Founder story: 2–3 sentences in your own words. Why you started Taskkeeper, your background, and what you saw businesses struggling with.]",
  team: "Taskkeeper brings web development, sales outsourcing, lead generation and virtual assistance together under one service partner. We’re led by [Founder name], Founder & CEO, with a team based in Pakistan. We work UK business hours and take ownership of every task we’re given.",
  mission:
    "To make professional business support accessible, flexible and reliable for businesses of all sizes.",
  vision:
    "To become a trusted business support partner for companies looking to simplify operations and grow sustainably.",
  values: [
    { name: "Reliability", text: "We do what we say, when we say." },
    { name: "Clarity", text: "Clear plans, honest reports, no surprises." },
    { name: "Ownership", text: "We treat your tasks as our own." },
    { name: "Care", text: "Your customers and your data are handled with respect." },
  ],
};

export const faqPage = {
  title: "FAQ | Taskkeeper",
  description:
    "Answers about Taskkeeper’s website development, sales outsourcing, lead generation, virtual assistant and customer support services for UK businesses.",
  h1: ["Frequently asked", "questions"] as [string, string],
  sub: "What UK businesses ask us before they start. Can’t see your question? Ask us directly.",
};

export const contact = {
  title: "Contact Taskkeeper | Get a Free Quote",
  description:
    "Tell us about your business and get a free quote for a website, sales outsourcing or business support. We reply within one working day.",
  h1: ["Let’s talk about", "your business"] as [string, string],
  sub: "Whether you need a website, more sales opportunities or extra business support, we’d love to hear from you. We reply within one working day.",
};
