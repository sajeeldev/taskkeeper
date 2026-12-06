// Home FAQ. Answers in [brackets] need confirming before launch.

export type Qa = { q: string; a: string };

export const faq: Qa[] = [
  {
    q: "Where is your team based?",
    a: "In Pakistan. We work UK business hours, and our team speaks fluent English. Your customers and prospects deal with trained professionals who represent your business properly.",
  },
  {
    q: "How do you keep our data safe?",
    a: "Every team member signs an NDA. We only access the systems we need, share passwords through a secure password manager, and follow UK GDPR rules for personal data.",
  },
  {
    q: "Do I have to sign a long contract?",
    a: "No. We work on a monthly rolling agreement with [30 days’] notice.",
  },
  {
    q: "How quickly can you start?",
    a: "Usually within two weeks of agreeing the plan.",
  },
  {
    q: "Which tools do you use?",
    a: "Yours: your CRM, inbox, helpdesk and calendar. If you don’t have them yet, we’ll help you set them up.",
  },
  {
    q: "Can I change the hours later?",
    a: "Yes. Scale up or down from month to month.",
  },
];

/** /pricing FAQ (copy deck section 4). */
export const pricingFaq: Qa[] = [
  { q: "Are there setup fees?", a: "[None / £X: confirm]" },
  {
    q: "Do prices include VAT?",
    a: "[State this clearly once your tax position is confirmed.]",
  },
  { q: "How do I pay?", a: "Monthly, by [bank transfer / card: confirm]." },
  { q: "Can I cancel?", a: "Yes, with [30 days’] notice." },
];
