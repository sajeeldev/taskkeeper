// Careers apply endpoint: POST /api/apply (multipart form data from components/ApplyForm.tsx).
// Checks the fields and the CV, verifies Turnstile if it's on, then emails the application with the CV attached
// through Resend, to CAREERS_TO (default site.careersEmail). Other methods get Next's automatic 405.

import { validate } from "@/lib/apply";
import { verifyTurnstile } from "@/lib/turnstile";
import { site } from "@/content/site";

const json = (body: { ok: boolean; error?: string }, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  // A 3 MB CV plus the other fields; Vercel refuses anything over 4.5 MB before it gets here.
  if (Number(request.headers.get("Content-Length")) > 4_000_000) {
    return json({ ok: false, error: "Your CV must be 3 MB or smaller." }, 413);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: "Please send the form again." }, 400);
  }

  const { TURNSTILE_SECRET_KEY, RESEND_API_KEY, CAREERS_TO, CONTACT_FROM } = process.env;

  const a = await validate(form, Boolean(TURNSTILE_SECRET_KEY));
  if (a === "spam") return json({ ok: true }); // Look like success so bots learn nothing.
  if (typeof a === "string") return json({ ok: false, error: a }, 400);

  if (!RESEND_API_KEY) {
    console.error("apply: RESEND_API_KEY is not set");
    return json({ ok: false, error: "Our form isn’t set up yet." }, 500);
  }

  if (TURNSTILE_SECRET_KEY) {
    const check = await verifyTurnstile(TURNSTILE_SECRET_KEY, a.token, request, "apply");
    if (check === "rejected") return json({ ok: false, error: "The spam check didn’t pass." }, 403);
    if (check === "error") return json({ ok: false, error: "The spam check couldn’t run." }, 502);
  }

  const text = [
    `Role: ${a.role}`,
    `Name: ${a.name}`,
    `Email: ${a.email}`,
    `Phone / WhatsApp: ${a.phone}`,
    `City: ${a.city}`,
    `LinkedIn: ${a.linkedin || "-"}`,
    "Privacy Policy: agreed",
    "",
    a.message || "(No note)",
    "",
    "CV attached.",
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM || "Taskkeeper website <website@gotaskkeeper.com>",
        to: CAREERS_TO || site.careersEmail,
        reply_to: a.email,
        subject: `Application: ${a.role}, from ${a.name} (${a.city})`,
        text,
        attachments: [
          { filename: a.cv.filename, content: Buffer.from(a.cv.content).toString("base64") },
        ],
      }),
    });
    if (!res.ok) {
      console.error("apply: resend failed", res.status, await res.text());
      return json({ ok: false, error: "Our email service had a problem." }, 502);
    }
  } catch (err) {
    console.error("apply: resend request failed", err);
    return json({ ok: false, error: "Our email service had a problem." }, 502);
  }

  return json({ ok: true });
}
