// Validation for the contact form, used by app/api/contact/route.ts. Kept out of the route so lib/contact.test.mts can run it in plain Node.
// The choice lists are exported so components/ContactForm.tsx offers exactly what the server accepts.

import { services } from "../content/services";

export type Enquiry = {
  name: string;
  email: string;
  company: string;
  phone: string;
  country: string;
  service: string;
  budget: string;
  contact: string;
  message: string;
  token: string;
};

export const SERVICES = [...services.map((s) => s.name), "Not sure yet"];
// In USD for a worldwide audience; prices themselves stay hidden (site.showPricing).
export const BUDGETS = [
  "Under $300",
  "$300 to $600",
  "$600 to $1,200",
  "$1,200 to $3,000",
  "$3,000 to $6,000",
  "Over $6,000",
  "Not sure yet",
];
export const METHODS = ["Email", "Phone", "WhatsApp"];

const EMAIL = /^[^\s@<>()[\]",;:]+@[^\s@<>()[\]",;:]+\.[^\s@<>()[\]",;:]+$/;
const CONTROL = /[\u0000-\u001f\u007f]/;

/** Checks the submitted form. Returns the cleaned enquiry, "spam" for a filled honeypot, or a message for the visitor.
 *  needToken: true when Turnstile is switched on (TURNSTILE_SECRET_KEY set). */
export function validate(f: FormData, needToken = true): Enquiry | "spam" | string {
  if (str(f, "website")) return "spam";

  const line = (key: string, label: string, max: number, required = true) => {
    const v = str(f, key).trim();
    if (required && !v) throw `Please enter your ${label}.`;
    if (v.length > max) throw `Your ${label} must be ${max} characters or fewer.`;
    if (CONTROL.test(v)) throw `Please check your ${label}.`;
    return v;
  };
  const pick = (key: string, list: string[], msg: string, required = true) => {
    const v = str(f, key);
    if ((required || v) && !list.includes(v)) throw msg;
    return v;
  };

  try {
    const name = line("name", "full name", 100);
    const email = line("email", "business email", 200);
    if (!EMAIL.test(email)) return "Please enter a valid email address.";
    const company = line("company", "company name", 100);
    const phone = line("phone", "phone number", 30, false);
    if (!/^[0-9+()\-. ]*$/.test(phone)) return "Please enter a valid phone number.";
    const country = line("country", "country", 60);
    const service = pick("service", SERVICES, "Please choose a service from the list.");
    const budget = pick("budget", BUDGETS, "Please choose a budget from the list.", false);

    // Browsers send line breaks as \r\n; count them as one character, like the textarea's maxlength does.
    const message = str(f, "message").replace(/\r\n?/g, "\n").trim();
    if (!message) return "Please describe your project or what you need.";
    if (message.length > 2000) return "Your description must be 2000 characters or fewer.";

    const contact = pick("contact", METHODS, "Please choose how we should contact you.");
    if (contact !== "Email" && !phone) {
      return `Please add a phone number so we can reach you by ${contact === "Phone" ? "phone" : "WhatsApp"}.`;
    }
    if (str(f, "consent") !== "yes") return "Please agree to the Privacy Policy so we can reply.";

    const token = str(f, "cf-turnstile-response");
    if ((needToken && !token) || token.length > 2048) return "Please complete the spam check.";

    return { name, email, company, phone, country, service, budget, contact, message, token };
  } catch (msg) {
    return msg as string;
  }
}

function str(f: FormData, key: string): string {
  const v = f.get(key);
  return typeof v === "string" ? v : "";
}
