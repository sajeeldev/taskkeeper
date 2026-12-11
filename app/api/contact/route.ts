// Contact form endpoint: POST /api/contact (multipart form data from components/ContactForm.tsx).
// Checks the fields, verifies Turnstile, then emails the enquiry through Resend. Setup: docs/Taskkeeper_Contact_Form_Setup.md.
// Other methods get Next's automatic 405.

import { validate } from "@/lib/contact";
import { site } from "@/content/site";

const json = (body: { ok: boolean; error?: string }, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  if (Number(request.headers.get("Content-Length")) > 20_000) {
    return json({ ok: false, error: "Your message is too long." }, 413);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: "Please send the form again." }, 400);
  }

  const { TURNSTILE_SECRET_KEY, RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;

  // Turnstile is optional: it runs only when its secret key is set (then the site key must be set too).
  const e = validate(form, Boolean(TURNSTILE_SECRET_KEY));
  if (e === "spam") return json({ ok: true }); // Look like success so bots learn nothing.
  if (typeof e === "string") return json({ ok: false, error: e }, 400);

  if (!RESEND_API_KEY) {
    console.error("contact: RESEND_API_KEY is not set");
    return json({ ok: false, error: "Our form isn’t set up yet." }, 500);
  }

  if (TURNSTILE_SECRET_KEY) {
    try {
      const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        body: new URLSearchParams({
          secret: TURNSTILE_SECRET_KEY,
          response: e.token,
          // Vercel sets x-real-ip to the visitor's address.
          remoteip: request.headers.get("x-real-ip") ?? "",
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
  }

  const text = [
    `Name: ${e.name}`,
    `Company: ${e.company}`,
    `Email: ${e.email}`,
    `Phone: ${e.phone || "-"}`,
    `Country: ${e.country}`,
    `Service: ${e.service}`,
    `Budget: ${e.budget || "Not given"}`,
    `Contact by: ${e.contact}`,
    "Privacy Policy: agreed",
    "",
    e.message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM || "Taskkeeper website <website@gotaskkeeper.com>",
        to: CONTACT_TO || site.email,
        reply_to: e.email,
        subject: `Quote request: ${e.service}, from ${e.name} (${e.company})`,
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
}
