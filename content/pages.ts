// Copy for /services, /industries, /how-it-works, /pricing, /about, /faq and /contact.
// [Bracketed] values are placeholders until confirmed.

export const servicesPage = {
  title: "Services: Websites, Sales Outsourcing & Business Support | Taskkeeper",
  description:
    "Website development, sales outsourcing, lead generation, appointment setting, virtual assistance, customer support, AI automation, digital marketing and branding for businesses worldwide.",
  h1: ["Digital solutions and", "business support"] as [string, string],
  sub: "Nine services that take work off your desk. We review how the work is done first, so you don’t pay for steps you don’t need.",
  /** "Not sure where to start?": three common starting points, each linking to its services. */
  start: [
    {
      title: "I’m spending too long on admin",
      text: "An assistant for the inbox, calendar and CRM, and automation for the steps that repeat.",
      services: ["virtual-assistance", "ai-automation"],
    },
    {
      title: "I need more customers",
      text: "The right prospects found and contacted, followed up quickly and booked into your calendar.",
      services: ["lead-generation", "sales-outsourcing", "appointment-setting"],
    },
    {
      title: "We don’t look professional online",
      text: "A website that brings in enquiries and a brand that looks as good as your work.",
      services: ["web-design-development", "branding-graphic-design"],
    },
  ],
};

export const industries = {
  title: "Industries We Support | Taskkeeper",
  description:
    "Websites, lead generation, appointment setting and business support for businesses worldwide in IT and SaaS, real estate, recruitment, e-commerce, professional services and more.",
  h1: ["Support that fits", "your industry"] as [string, string],
  sub: "Every sector has its own time drains. Here’s what businesses like yours usually hand over to us, and what it frees up.",
  // Services are slugs from content/services.ts. Pictures: public/images/industry-<slug>.webp
  // (docs/Taskkeeper_Image_Prompts.md); `featured` ones also show on the home page.
  list: [
    {
      name: "IT and SaaS",
      slug: "it-saas",
      tag: "Leads · Sales · Websites",
      alt: "A software team reviewing a product dashboard together on a large screen",
      featured: true,
      text: "Your founders shouldn’t be the ones researching prospects and chasing demo no-shows. We find the right companies, book demos with decision-makers and keep the website explaining the product clearly.",
      services: ["lead-generation", "sales-outsourcing", "web-design-development"],
    },
    {
      name: "Real estate",
      slug: "real-estate",
      tag: "Websites · Leads · Appointments",
      alt: "An estate agent showing a young couple around a bright new home",
      featured: true,
      text: "Enquiries come in at all hours and go cold fast. We follow them up quickly, book viewings and keep your website up to date.",
      services: ["web-design-development", "lead-generation", "appointment-setting"],
    },
    {
      name: "Recruitment",
      slug: "recruitment",
      tag: "Leads · Appointments",
      alt: "A recruiter on a video call with a hiring manager, notes beside the laptop",
      text: "Consultants should spend their time with candidates and clients. We research hiring companies and book calls with the people who make hiring decisions.",
      services: ["lead-generation", "appointment-setting"],
    },
    {
      name: "E-commerce",
      slug: "e-commerce",
      tag: "Online stores · Support · Marketing",
      alt: "An online shop owner packing orders with the store open on a laptop",
      featured: true,
      text: "Order questions and ‘where’s my parcel?’ emails eat the day. We answer customers, keep the store running and send the posts that bring shoppers back.",
      services: ["web-design-development", "customer-support", "digital-marketing"],
    },
    {
      name: "Professional services",
      slug: "professional-services",
      tag: "Websites · Virtual assistance",
      alt: "An accountant meeting a client across a desk in a small office",
      featured: true,
      text: "Fee earners lose billable hours to admin. An assistant takes the inbox, calendar and documents, and the website does the explaining.",
      services: ["web-design-development", "virtual-assistance"],
    },
    {
      name: "Marketing agencies",
      slug: "marketing-agencies",
      tag: "White-label websites · Leads",
      alt: "An agency team planning a website on a laptop around a shared table",
      text: "Extra build capacity under your own brand, without adding to your headcount, plus prospecting for new clients.",
      services: ["web-design-development", "lead-generation"],
    },
    {
      name: "Construction and trades",
      slug: "construction-trades",
      tag: "Websites · Sales follow-up",
      alt: "A builder on site showing a homeowner the plan on a tablet",
      featured: true,
      text: "Quotes go out and nobody follows up. We chase quotes, book site visits and keep the website bringing in local enquiries.",
      services: ["web-design-development", "sales-outsourcing"],
    },
    {
      name: "Healthcare businesses",
      slug: "healthcare",
      tag: "Websites · Admin support",
      alt: "A clinic receptionist on the phone at a bright front desk",
      featured: true,
      text: "Front-desk admin and enquiries handled, so your staff can focus on patients. We support the business side only, never clinical work.",
      services: ["web-design-development", "virtual-assistance"],
    },
    {
      name: "Financial services",
      slug: "financial-services",
      tag: "Websites · Admin support",
      alt: "An adviser going through documents with a client at a desk",
      text: "Admin, documents and a website that builds trust. We don’t give financial advice or carry out regulated activity.",
      services: ["web-design-development", "virtual-assistance"],
    },
    {
      name: "Education and training",
      slug: "education-training",
      tag: "Websites · Enquiries and bookings",
      alt: "A trainer leading a small workshop of adult learners",
      text: "Course enquiries, bookings and records handled, and a website that helps fill your courses.",
      services: ["web-design-development", "virtual-assistance"],
    },
  ],
  note: "We help with the general business side: websites, marketing, outreach and administration. We don’t provide regulated or specialist professional services, and we work within your own data protection processes. Tell us about your sector and we’ll say honestly whether we’re a good fit.",
};

export const howItWorks = {
  title: "How It Works | Taskkeeper",
  description:
    "From a free workflow review to finished work: how Taskkeeper plans and delivers websites, sales outsourcing and business support for businesses worldwide.",
  h1: ["How working with", "Taskkeeper works"] as [string, string],
  sub: "A free workflow review, a plan and a price agreed with you, and one point of contact from then on.",
  steps: [
    {
      title: "Book a free workflow review",
      text: "Pick a time that suits you, or send the form on our contact page. Tell us which tasks are taking up your time and which tools you use. We look at how the work is done today and say honestly whether we can help.",
      chip: "Free, no obligation",
    },
    {
      title: "Get a plan and a price",
      text: "We agree what we’ll cut, automate and take on, the people on your account, the start date and the price, then confirm it all in writing.",
      chip: "Agreed with you",
    },
    {
      title: "We set it up",
      text: "We learn your business, products and tone of voice, get access to the tools we need, write the process down and automate the steps that repeat.",
      chip: "Your tools, your tone",
    },
    {
      title: "We run it and report",
      text: "We handle the work every working day. Ongoing services come with a weekly report and a direct line to your point of contact, and you can scale up or down.",
      chip: "Weekly reports",
    },
  ],
  expect: [
    "A reply to every enquiry within one working day",
    "A named point of contact",
    "Clear reports with real numbers",
    "Changes made quickly when you ask for them",
  ],
  /** "Your first month": usual timings, agreed per account. */
  firstMonth: [
    {
      title: "Week 1",
      text: "Access to your tools, and the process written down with you.",
    },
    {
      title: "Week 2",
      text: "Work starts, with extra check-ins while we learn how you like things done.",
    },
    {
      title: "Weeks 3–4",
      text: "Your first report, and any automation agreed on the call goes live.",
    },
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
    "Starting prices for websites, landing pages, logos and social media, plus monthly plans for virtual assistants, customer support and sales outsourcing.",
  h1: ["Clear, simple", "pricing"] as [string, string],
  sub: "Starting prices for websites and design work, monthly plans for ongoing support. Every quote is free and confirmed in writing.",
};

export const about = {
  title: "About Taskkeeper | Digital Solutions & Business Support",
  description:
    "Taskkeeper is a digital solutions and business support company for businesses worldwide: websites, sales outsourcing, lead generation and virtual assistance under one roof.",
  h1: ["About", "Taskkeeper"] as [string, string],
  sub: "Taskkeeper helps small businesses spend less time and money on the work that keeps them running.",
  // Draft in the founder’s voice from the brief; the founder should confirm it matches their own reason for starting.
  founder: "Ehsan Khattak",
  story:
    "I started Taskkeeper after seeing how many good small businesses lose their evenings to work that isn’t really theirs to do: chasing leads, answering the same emails, fixing a website that never quite works. Larger companies have whole teams for that. Most small ones just have the owner. So we take those tasks off your desk, do them properly and tell you plainly what’s been done.",
  team: "Taskkeeper brings web development, sales, lead generation, virtual assistance, customer support and automation together under one partner. We’re led by Ehsan Khattak, Founder & CEO, with a remote team that works fixed weekday hours and takes ownership of every task we’re given.",
  remote:
    "A remote team means you pay for the work, not for our office. It also means we’re used to working inside other people’s tools and writing everything down, so the way your work is done never depends on one person’s memory.",
  mission:
    "To make good business support affordable for small businesses, by cutting the steps that waste time and handling the rest properly.",
  vision: "A ten-person business that runs as smoothly as a hundred-person one.",
  values: [
    { name: "Reliability", text: "We do what we say, when we say." },
    { name: "Clarity", text: "Clear plans, honest reports, no surprises." },
    { name: "Ownership", text: "We treat your tasks as our own." },
    { name: "Care", text: "Your customers and your data are handled with respect." },
    { name: "Efficiency", text: "We look for the faster way first, and automate what repeats." },
  ],
};

export const faqPage = {
  title: "FAQ | Taskkeeper",
  description:
    "Answers about Taskkeeper’s website development, sales outsourcing, lead generation, virtual assistant and customer support services for businesses worldwide.",
  h1: ["Frequently asked", "questions"] as [string, string],
  sub: "What businesses ask us before they start. Can’t see your question? Ask us directly.",
};

export const contact = {
  title: "Contact Taskkeeper | Book a Free Workflow Review",
  description:
    "Book a free workflow review or tell us about your business: websites, sales outsourcing, lead generation and business support. We reply within one working day.",
  h1: ["Let’s talk about", "your business"] as [string, string],
  sub: "Tell us what’s taking up your time. We’ll reply within one working day, or you can book a free workflow review straight away.",
  next: [
    "We reply within one working day.",
    "On a free call we look at the work and the tools you use.",
    "You get a written plan and price. No obligation.",
  ],
};
