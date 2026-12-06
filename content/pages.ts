// Copy for /how-it-works, /pricing, /about and /contact (copy deck sections 3–6).
// [Bracketed] values are placeholders until confirmed.

export const howItWorks = {
  title: "How It Works | Taskkeeper",
  description:
    "From first call to first report: how Taskkeeper sets up and runs your outsourced sales and support.",
  h1: ["How working with", "Taskkeeper works"] as [string, string],
  sub: "A simple setup, clear targets and regular reports, so you always know what’s being done.",
  steps: [
    {
      title: "Discovery call",
      text: "Tell us what’s taking up your time, which tools you use and what success looks like. We’ll be honest about whether we can help.",
      chip: "15 minutes, free",
    },
    {
      title: "Proposal",
      text: "Within [two working days], you receive a written plan covering the tasks, hours, targets, start date and monthly price.",
      chip: "In writing",
    },
    {
      title: "Onboarding",
      text: "We learn your business, products and tone of voice. Together we agree scripts, processes and access to your tools.",
      chip: "Your tools, your tone",
    },
    {
      title: "Delivery and reporting",
      text: "Work begins. You get a [weekly] report, a monthly review call and a direct line to your account manager.",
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
    "An hour or two for onboarding",
    "Access to the tools we’ll work in",
    "Feedback in the first few weeks, so we get it right fast",
  ],
};

export const pricing = {
  title: "Pricing | Taskkeeper",
  description:
    "Simple monthly pricing for virtual assistants and customer support, plus custom quotes for sales and lead generation.",
  h1: ["Simple monthly", "pricing"] as [string, string],
  sub: "No long contracts. No hidden fees. Pay for the hours you need.",
};

export const about = {
  title: "About Taskkeeper",
  description:
    "Taskkeeper provides outsourced sales and support for UK businesses. Meet the team behind your tasks.",
  h1: ["About", "Taskkeeper"] as [string, string],
  sub: "Taskkeeper started from a simple idea: UK businesses shouldn’t have to choose between growing and keeping up with the daily work.",
  story:
    "[Founder story: 2–3 sentences in your own words. Why you started Taskkeeper, your background, and what you saw businesses struggling with.]",
  team: "Taskkeeper is led by [Founder name], Founder & CEO, with a team based in Pakistan. We work UK business hours, speak your customers’ language, and take ownership of every task we’re given.",
  values: [
    { name: "Reliability", text: "We do what we say, when we say." },
    { name: "Clarity", text: "Clear plans, honest reports, no surprises." },
    { name: "Ownership", text: "We treat your tasks as our own." },
    { name: "Care", text: "Your customers and your data are handled with respect." },
  ],
};

export const contact = {
  title: "Contact Taskkeeper | Book a Free Call",
  description: "Book a free 15-minute call or send us a message. We reply within one working day.",
  h1: ["Let’s talk about", "your tasks"] as [string, string],
  sub: "Book a free 15-minute call, or send us a message. We reply within one working day.",
};
