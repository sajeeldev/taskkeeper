// Validation for the careers apply form, used by app/api/apply/route.ts. Kept out of the route so
// lib/apply.test.mts can run it in plain Node.

import { roles } from "../content/careers";

export const ROLES = roles.map((r) => r.title);
/** Largest CV we accept. Vercel functions take request bodies up to 4.5 MB. */
export const CV_MAX = 3 * 1024 * 1024;
export const CV_ACCEPT = ".pdf,.doc,.docx";

export type Application = {
  name: string;
  email: string;
  phone: string;
  city: string;
  role: string;
  linkedin: string;
  message: string;
  token: string;
  cv: { filename: string; content: Uint8Array };
};

const EMAIL = /^[^\s@<>()[\]",;:]+@[^\s@<>()[\]",;:]+\.[^\s@<>()[\]",;:]+$/;
const CONTROL = /[\u0000-\u001f\u007f]/;

// The file's first bytes must match its extension, so a renamed file of another type is refused.
const SIGNATURES: Record<string, number[]> = {
  pdf: [0x25, 0x50, 0x44, 0x46], // %PDF
  docx: [0x50, 0x4b, 0x03, 0x04], // zip
  doc: [0xd0, 0xcf, 0x11, 0xe0], // OLE2
};

/** Checks the submitted application. Returns the cleaned application, "spam" for a filled honeypot,
 *  or a message for the applicant. needToken: true when Turnstile is switched on. */
export async function validate(
  f: FormData,
  needToken = true,
): Promise<Application | "spam" | string> {
  if (str(f, "website")) return "spam";

  const line = (key: string, label: string, max: number, required = true) => {
    const v = str(f, key).trim();
    if (required && !v) throw `Please enter your ${label}.`;
    if (v.length > max) throw `Your ${label} must be ${max} characters or fewer.`;
    if (CONTROL.test(v)) throw `Please check your ${label}.`;
    return v;
  };

  try {
    const role = str(f, "role");
    if (!ROLES.includes(role)) return "Please choose a role from the list.";
    const name = line("name", "full name", 100);
    const email = line("email", "email", 200);
    if (!EMAIL.test(email)) return "Please enter a valid email address.";
    const phone = line("phone", "phone or WhatsApp number", 30);
    if (!/^[0-9+()\-. ]+$/.test(phone)) return "Please enter a valid phone number.";
    const city = line("city", "city", 60);
    const linkedin = line("linkedin", "LinkedIn profile link", 200, false);
    if (linkedin && !/^https:\/\/([a-z]{2,3}\.)?linkedin\.com\/\S+$/i.test(linkedin)) {
      return "Please enter your LinkedIn profile link, starting with https://www.linkedin.com/.";
    }
    const message = str(f, "message").replace(/\r\n?/g, "\n").trim();
    if (message.length > 1500) return "Your note must be 1500 characters or fewer.";

    const file = f.get("cv");
    if (!(file instanceof File) || file.size === 0) return "Please attach your CV.";
    if (file.size > CV_MAX) return "Your CV must be 3 MB or smaller.";
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    const sig = SIGNATURES[ext];
    const content = new Uint8Array(await file.arrayBuffer());
    if (!sig || !sig.every((b, i) => content[i] === b)) {
      return "Please attach your CV as a PDF or Word file.";
    }

    if (str(f, "consent") !== "yes")
      return "Please agree to the Privacy Policy so we can review your application.";
    const token = str(f, "cf-turnstile-response");
    if ((needToken && !token) || token.length > 2048) return "Please complete the spam check.";

    // A plain file name for the email attachment; the applicant's own name can't inject anything.
    const filename = `CV - ${name.replace(/[^\p{L}\p{N} .'-]/gu, "").slice(0, 60) || "applicant"}.${ext}`;
    return { name, email, phone, city, role, linkedin, message, token, cv: { filename, content } };
  } catch (msg) {
    return msg as string;
  }
}

function str(f: FormData, key: string): string {
  const v = f.get(key);
  return typeof v === "string" ? v : "";
}
