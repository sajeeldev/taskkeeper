// Copy for /services, /industries, /how-it-works, /pricing, /about, /faq and /contact.
// [Bracketed] values are placeholders until confirmed.

export const servicesPage = {
  title: "Services: Websites, Sales Outsourcing & Business Support | Taskkeeper",
  description:
    "Website development, sales outsourcing, lead generation, appointment setting, virtual assistance, customer support, AI automation, digital marketing and branding for businesses worldwide.",
  h1: ["Digital solutions and", "business support"] as [string, string],
  sub: "We help businesses build their online presence, generate new opportunities and streamline daily operations. Use one service, or combine them with one point of contact.",
};

export const industries = {
  title: "Industries We Support | Taskkeeper",
  description:
    "Websites, lead generation, appointment setting and business support for businesses worldwide in IT and SaaS, real estate, recruitment, e-commerce, professional services and more.",
  h1: ["Support that fits", "your industry"] as [string, string],
  sub: "We work with small and growing businesses across many sectors. Here’s how businesses like yours tend to use Taskkeeper.",
  // Services are slugs from content/services.ts. Pictures: public/images/industry-<slug>.webp
  // (docs/Taskkeeper_Image_Prompts.md); `featured` ones also show on the home page.
  list: [
    {
      name: "IT and SaaS",
      slug: "it-saas",
      tag: "Leads · Sales · Websites",
      alt: "A software team reviewing a product dashboard together on a large screen",
      featured: true,
      text: "Finding the right companies to talk to, booking demos with decision-makers, and a website that explains the product clearly.",
      services: ["lead-generation", "sales-outsourcing", "web-design-development"],
    },
    {
      name: "Real estate",
      slug: "real-estate",
      tag: "Websites · Leads · Appointments",
      alt: "An estate agent showing a young couple around a bright new home",
      featured: true,
      text: "A website that shows your properties and services, plus help finding new leads and booking appointments.",
      services: ["web-design-development", "lead-generation", "appointment-setting"],
    },
    {
      name: "Recruitment",
      slug: "recruitment",
      tag: "Leads · Appointments",
      alt: "A recruiter on a video call with a hiring manager, notes beside the laptop",
      text: "Researching hiring companies and contacts, and booking calls with the people who make hiring decisions.",
      services: ["lead-generation", "appointment-setting"],
    },
    {
      name: "E-commerce",
      slug: "e-commerce",
      tag: "Online stores · Support · Marketing",
      alt: "An online shop owner packing orders with the store open on a laptop",
      featured: true,
      text: "Shopify and WooCommerce stores, customer emails and order queries, and the social posts that bring shoppers back.",
      services: ["web-design-development", "customer-support", "digital-marketing"],
    },
    {
      name: "Professional services",
      slug: "professional-services",
      tag: "Websites · Virtual assistance",
      alt: "An accountant meeting a client across a desk in a small office",
      featured: true,
      text: "A website that builds trust, and an assistant for the inbox, calendar and documents.",
      services: ["web-design-development", "virtual-assistance"],
    },
    {
      name: "Marketing agencies",
      slug: "marketing-agencies",
      tag: "White-label websites · Leads",
      alt: "An agency team planning a website on a laptop around a shared table",
      text: "Extra capacity for website builds you deliver under your own brand, and prospecting for new clients.",
      services: ["web-design-development", "lead-generation"],
    },
    {
      name: "Construction and trades",
      slug: "construction-trades",
      tag: "Websites · Sales follow-up",
      alt: "A builder on site showing a homeowner the plan on a tablet",
      featured: true,
      text: "A website that brings in local enquiries, and help following up quotes and booking site visits.",
      services: ["web-design-development", "sales-outsourcing"],
    },
    {
      name: "Healthcare businesses",
      slug: "healthcare",
      tag: "Websites · Admin support",
      alt: "A clinic receptionist on the phone at a bright front desk",
      featured: true,
      text: "Websites and general administration for the business side of a practice or clinic. We don’t handle clinical work.",
      services: ["web-design-development", "virtual-assistance"],
    },
    {
      name: "Financial services",
      slug: "financial-services",
      tag: "Websites · Admin support",
      alt: "An adviser going through documents with a client at a desk",
      text: "Websites and general administration. We don’t give financial advice or carry out regulated activity.",
      services: ["web-design-development", "virtual-assistance"],
    },
    {
      name: "Education and training",
      slug: "education-training",
      tag: "Websites · Enquiries and bookings",
      alt: "A trainer leading a small workshop of adult learners",
      text: "A website for your courses, and an assistant for enquiries, bookings and records.",
      services: ["web-design-development", "virtual-assistance"],
    },
  ],
  note: "We help with the general business side: websites, marketing, outreach and administration. We don’t provide regulated or specialist professional services, and we work within your own data protection processes. Tell us about your sector and we’ll say honestly whether we’re a good fit.",
};

export const howItWorks = {
  title: "How It Works | Taskkeeper",
  description:
    "From a free consultation to finished work: how Taskkeeper plans and delivers websites, sales outsourcing and business support for businesses worldwide.",
  h1: ["How working with", "Taskkeeper works"] as [string, string],
  sub: "A free consultation, a plan we agree together and one point of contact, so you always know what’s being done.",
  steps: [
    {
      title: "Book a free consultation",
      text: "Pick a time that suits you, or send the form on our contact page. Tell us what’s taking up your time, which tools you use and what success looks like. We’ll be honest about whether we can help.",
      chip: "Free, no obligation",
    },
    {
      title: "Plan it together",
      text: "On the call we agree the scope, the people on your account, the start date and the price. Afterwards we confirm it all in writing.",
      chip: "Agreed with you",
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
    "Starting prices for websites, landing pages, logos and social media, plus monthly plans for virtual assistants, customer support and sales outsourcing.",
  h1: ["Clear, simple", "pricing"] as [string, string],
  sub: "Starting prices for websites and design work, monthly plans for ongoing support. Every quote is free and confirmed in writing.",
};

export const about = {
  title: "About Taskkeeper | Digital Solutions & Business Support",
  description:
    "Taskkeeper is a digital solutions and business support company for businesses worldwide: websites, sales outsourcing, lead generation and virtual assistance under one roof.",
  h1: ["About", "Taskkeeper"] as [string, string],
  sub: "Taskkeeper is a business support and digital solutions company. We help businesses manage essential tasks, run more smoothly and build stronger digital foundations.",
  // Draft in the founder’s voice from the brief; the founder should confirm it matches their own reason for starting.
  founder: "Ehsan Khattak",
  story:
    "I started Taskkeeper after seeing how many good small businesses lose their evenings to work that isn’t really theirs to do: chasing leads, answering the same emails, fixing a website that never quite works. Larger companies have whole teams for that. Most small ones just have the owner. So we take those tasks off your desk, do them properly and tell you plainly what’s been done.",
  team: "Taskkeeper brings web development, sales outsourcing, lead generation and virtual assistance together under one service partner. We’re led by Ehsan Khattak, Founder & CEO, with a remote team that works with businesses wherever they are, on fixed weekday hours, and take ownership of every task we’re given.",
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
    "Answers about Taskkeeper’s website development, sales outsourcing, lead generation, virtual assistant and customer support services for businesses worldwide.",
  h1: ["Frequently asked", "questions"] as [string, string],
  sub: "What businesses ask us before they start. Can’t see your question? Ask us directly.",
};

export const contact = {
  title: "Contact Taskkeeper | Book a Free Consultation",
  description:
    "Book a free consultation or tell us about your business: websites, sales outsourcing, lead generation and business support. We reply within one working day.",
  h1: ["Let’s talk about", "your business"] as [string, string],
  sub: "Whether you need a website, more sales opportunities or extra business support, we’d love to hear from you. We reply within one working day.",
};
