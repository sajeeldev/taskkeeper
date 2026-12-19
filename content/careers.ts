// Careers page copy and open roles. Add a role to `roles` and it shows on /careers, in the apply form
// and in the Google for Jobs data. Remove it when the role is filled.

export type Role = {
  slug: string;
  title: string;
  type: "Full-time" | "Part-time";
  /** schema.org employmentType */
  schemaType: "FULL_TIME" | "PART_TIME";
  location: string;
  hours: string;
  /** ISO date the role was posted. */
  posted: string;
  summary: string;
  duties: string[];
  needs: string[];
  nice: string[];
};

export const careers = {
  title: "Careers at Taskkeeper | Remote Jobs in Pakistan",
  description:
    "Work remotely from anywhere in Pakistan with Taskkeeper, supporting businesses worldwide. See open roles and apply with your CV.",
  h1: ["Work with businesses worldwide,", "from home"] as [string, string],
  sub: "Taskkeeper is a small, fully remote team in Pakistan. We run websites, sales, admin and customer support for businesses around the world, and we’re growing.",
  why: [
    {
      title: "Fully remote",
      text: "Work from home, anywhere in Pakistan. No commute and no office.",
    },
    {
      title: "International clients",
      text: "Work with businesses around the world, in English, on real day-to-day work.",
    },
    {
      title: "Weekends off",
      text: "Monday to Friday, on fixed hours. No night shifts.",
    },
    {
      title: "Tools you can grow with",
      text: "Helpdesks, CRMs and AI tools, used the way real businesses use them.",
    },
  ],
  hours:
    "We work Monday to Friday, 9am–5pm UK time. In Pakistan that’s 2pm–10pm in the UK winter and 1pm–9pm in the UK summer.",
  process: [
    { title: "Apply", text: "Send the form below with your CV." },
    {
      title: "Short call",
      text: "If your profile fits, we email you to book a 15-minute call.",
    },
    {
      title: "Practice task",
      text: "A short task like the real work, for example replying to a few sample customer emails.",
    },
    { title: "Interview", text: "A longer conversation with the team you’d work with." },
    { title: "Offer", text: "We confirm the role, hours and start date in writing." },
  ],
};

export const roles: Role[] = [
  {
    slug: "customer-support-representative",
    title: "Customer Support Representative",
    type: "Full-time",
    schemaType: "FULL_TIME",
    location: "Remote, Pakistan",
    hours: "Mon–Fri, 9am–5pm UK time",
    posted: "2026-12-19",
    summary:
      "Answer customers of our client businesses by email, live chat and phone, in the client’s name and tone, and keep their helpdesk in order.",
    duties: [
      "Reply to customer emails and live chats, and take calls",
      "Manage tickets in the client’s helpdesk until they’re resolved",
      "Follow up on orders, bookings and open questions",
      "Escalate complaints to the client’s team with clear notes",
      "Keep the CRM and customer records up to date",
      "Note the common questions for the weekly report",
    ],
    needs: [
      "Excellent written and spoken English",
      "Polite, patient and clear with customers",
      "Available Monday to Friday, 9am–5pm UK time",
      "Your own laptop or PC, a stable internet connection and backup power",
      "A quiet place to work and a headset with a microphone",
    ],
    nice: [
      "Experience in customer support, a call centre or live chat",
      "Used a helpdesk or CRM, such as Zendesk, Freshdesk, Gorgias or HubSpot",
      "Fast, accurate typing",
    ],
  },
];
