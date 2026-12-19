// Self-check for the careers apply form's validation. Run: npm run test:apply
// Excluded from the Next type check in tsconfig.json (it imports with a .ts extension).

import assert from "node:assert/strict";
import * as nodeModule from "node:module";

type Resolve = (
  spec: string,
  ctx: unknown,
  next: (spec: string, ctx: unknown) => unknown,
) => unknown;
// The site content imports without file extensions (bundler style); let Node retry those with ".ts".
(nodeModule as unknown as { registerHooks(h: { resolve: Resolve }): void }).registerHooks({
  resolve(spec, ctx, next) {
    try {
      return next(spec, ctx);
    } catch (err) {
      if (spec.startsWith(".") && !spec.endsWith(".ts")) return next(`${spec}.ts`, ctx);
      throw err;
    }
  },
});

const { validate, ROLES, CV_MAX } = await import("./apply.ts");

const pdf = (size = 100) => {
  const b = new Uint8Array(size);
  b.set([0x25, 0x50, 0x44, 0x46]);
  return b;
};
const form = (
  fields: Record<string, string> = {},
  cv: File | null = new File([pdf()], "My CV.pdf"),
) => {
  const f = new FormData();
  const all = {
    role: ROLES[0],
    name: "Ayesha Khan",
    email: "ayesha@example.com",
    phone: "+92 300 1234567",
    city: "Lahore",
    consent: "yes",
    "cf-turnstile-response": "XXXX.DUMMY.TOKEN.XXXX",
    ...fields,
  };
  for (const [k, v] of Object.entries(all)) f.append(k, v);
  if (cv) f.append("cv", cv);
  return f;
};

const ok = await validate(form({ message: "  Hi\r\nthere  " }));
assert.ok(typeof ok === "object");
assert.equal(ok.message, "Hi\nthere");
assert.equal(ok.linkedin, "");
assert.equal(ok.cv.filename, "CV - Ayesha Khan.pdf");
assert.equal(ok.cv.content.length, 100);

// Odd characters in the name never reach the attachment's file name.
const odd = await validate(form({ name: 'Ali "../x" <b>' }));
assert.ok(typeof odd === "object");
assert.equal(odd.cv.filename, "CV - Ali ..x b.pdf");

assert.equal(await validate(form({ website: "http://spam" })), "spam");
assert.equal(await validate(form({ role: "CEO" })), "Please choose a role from the list.");
assert.equal(await validate(form({ phone: "" })), "Please enter your phone or WhatsApp number.");
assert.equal(await validate(form({ phone: "call me" })), "Please enter a valid phone number.");
assert.equal(await validate(form({ email: "nope" })), "Please enter a valid email address.");
assert.equal(await validate(form({ city: "" })), "Please enter your city.");
assert.match(String(await validate(form({ linkedin: "http://evil.com/x" }))), /LinkedIn/);
assert.ok(
  typeof (await validate(form({ linkedin: "https://www.linkedin.com/in/ayesha" }))) === "object",
);
assert.equal(
  await validate(form({ consent: "" })),
  "Please agree to the Privacy Policy so we can review your application.",
);

// CV checks: missing, too big, wrong type, renamed file.
assert.equal(await validate(form({}, null)), "Please attach your CV.");
assert.equal(await validate(form({}, new File([], "cv.pdf"))), "Please attach your CV.");
assert.equal(
  await validate(form({}, new File([pdf(CV_MAX + 1)], "cv.pdf"))),
  "Your CV must be 3 MB or smaller.",
);
const bad = "Please attach your CV as a PDF or Word file.";
assert.equal(await validate(form({}, new File(["MZ..."], "cv.exe"))), bad);
assert.equal(await validate(form({}, new File(["MZ..."], "cv.pdf"))), bad);
assert.ok(
  typeof (await validate(
    form({}, new File([new Uint8Array([0x50, 0x4b, 3, 4, 0])], "cv.DOCX")),
  )) === "object",
);
assert.ok(
  typeof (await validate(
    form({}, new File([new Uint8Array([0xd0, 0xcf, 0x11, 0xe0])], "cv.doc")),
  )) === "object",
);

// Turnstile: token needed only when it's switched on.
assert.equal(
  await validate(form({ "cf-turnstile-response": "" })),
  "Please complete the spam check.",
);
assert.ok(typeof (await validate(form({ "cf-turnstile-response": "" }), false)) === "object");

console.log("apply validation: all checks passed");
