// Validation for the contact form, used by app/api/contact/route.ts. Kept out of the route so lib/contact.test.mts can run it in plain Node.

import { services } from "../content/services";

export type Enquiry = {
  name: string;
  company: string;
  email: string;
  phone: string;
  services: string[];
  message: string;
  token: string;
};

const SERVICES = [...services.map((s) => s.name), "Not sure yet"];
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

  try {
    const name = line("name", "name", 100);
    const company = line("company", "company name", 100);
    const email = line("email", "email address", 200);
    if (!EMAIL.test(email)) return "Please enter a valid email address.";
    const phone = line("phone", "phone number", 30, false);
    if (!/^[0-9+()\-. ]*$/.test(phone)) return "Please enter a valid phone number.";

    const picked = [...new Set(f.getAll("services").map(String))];
    if (picked.some((s) => !SERVICES.includes(s))) return "Please choose services from the list.";

    // Browsers send line breaks as \r\n; count them as one character, like the textarea's maxlength does.
    const message = str(f, "message").replace(/\r\n?/g, "\n").trim();
    if (!message) return "Please tell us how we can help.";
    if (message.length > 2000) return "Your message must be 2000 characters or fewer.";

    const token = str(f, "cf-turnstile-response");
    if ((needToken && !token) || token.length > 2048) return "Please complete the spam check.";

    return { name, company, email, phone, services: picked, message, token };
  } catch (msg) {
    return msg as string;
  }
}

function str(f: FormData, key: string): string {
  const v = f.get(key);
  return typeof v === "string" ? v : "";
}
