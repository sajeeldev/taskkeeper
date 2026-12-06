// Cloudflare Pages Function for the contact form: POST /api/contact (multipart form data from components/ContactForm.tsx).
// Checks the fields, verifies Turnstile, then emails the enquiry through Resend. Setup: docs/Taskkeeper_Contact_Form_Setup.md.

import { services } from "../../content/services";
import { site } from "../../content/site";

type Env = {
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
};

type Context = { request: Request; env: Env };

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

const json = (body: { ok: boolean; error?: string }, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** Checks the submitted form. Returns the cleaned enquiry, "spam" for a filled honeypot, or a message for the visitor. */
export function validate(f: FormData): Enquiry | "spam" | string {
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
    if (!token || token.length > 2048) return "Please complete the spam check.";

    return { name, company, email, phone, services: picked, message, token };
  } catch (msg) {
    return msg as string;
  }
}

function str(f: FormData, key: string): string {
  const v = f.get(key);
  return typeof v === "string" ? v : "";
}

export const onRequestPost = async ({ request, env }: Context): Promise<Response> => {
  if (Number(request.headers.get("Content-Length")) > 20_000) {
    return json({ ok: false, error: "Your message is too long." }, 413);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: "Please send the form again." }, 400);
  }

  const e = validate(form);
  if (e === "spam") return json({ ok: true }); // Look like success so bots learn nothing.
  if (typeof e === "string") return json({ ok: false, error: e }, 400);

  if (!env.TURNSTILE_SECRET_KEY || !env.RESEND_API_KEY) {
    console.error("contact: TURNSTILE_SECRET_KEY or RESEND_API_KEY is not set");
    return json({ ok: false, error: "Our form isn’t set up yet." }, 500);
  }

  try {
    const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET_KEY,
        response: e.token,
        remoteip: request.headers.get("CF-Connecting-IP") ?? "",
      }),
    });
    const result = (await check.json()) as { success?: boolean; "error-codes"?: string[] };
    if (!result.success) {
      console.warn("contact: turnstile rejected", result["error-codes"]);
      return json({ ok: false, error: "The spam check didn’t pass." }, 403);
    }
  } catch (err) {
    console.error("contact: turnstile request failed", err);
    return json({ ok: false, error: "The spam check couldn’t run." }, 502);
  }

  const text = [
    `Name: ${e.name}`,
    `Company: ${e.company}`,
    `Email: ${e.email}`,
    `Phone: ${e.phone || "-"}`,
    `Services: ${e.services.join(", ") || "Not given"}`,
    "",
    e.message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM || "Taskkeeper website <website@gotaskkeeper.com>",
        to: env.CONTACT_TO || site.email,
        reply_to: e.email,
        subject: `Enquiry from ${e.name}, ${e.company}`,
        text,
      }),
    });
    if (!res.ok) {
      // Resend's error body names the problem (bad key, unverified domain) but never contains the key.
      console.error("contact: resend failed", res.status, await res.text());
      return json({ ok: false, error: "Our email service had a problem." }, 502);
    }
  } catch (err) {
    console.error("contact: resend request failed", err);
    return json({ ok: false, error: "Our email service had a problem." }, 502);
  }

  return json({ ok: true });
};

export const onRequest = (): Response =>
  new Response(JSON.stringify({ ok: false, error: "Method not allowed" }), {
    status: 405,
    headers: { Allow: "POST", "Content-Type": "application/json" },
  });
