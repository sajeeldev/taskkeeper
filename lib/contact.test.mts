// Self-check for the contact form's validation. Run: npm run test:contact (Node 22.18+ runs TypeScript directly).
// Excluded from the Next type check in tsconfig.json (it imports with a .ts extension).

import assert from "node:assert/strict";
import * as nodeModule from "node:module";

type Resolve = (
  spec: string,
  ctx: unknown,
  next: (spec: string, ctx: unknown) => unknown,
) => unknown;
// The site content imports without file extensions (bundler style); let Node retry those with ".ts".
// @types/node 20 doesn't know registerHooks yet, hence the cast.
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

const { validate } = await import("./contact.ts");

const form = (fields: Record<string, string | string[]>) => {
  const f = new FormData();
  const all = {
    name: "Jo Bloggs",
    email: "jo@bloggs.co.uk",
    company: "Bloggs Ltd",
    country: "United Kingdom",
    service: "Web Design & Development",
    contact: "Email",
    consent: "yes",
    message: "We need a new website.",
    "cf-turnstile-response": "XXXX.DUMMY.TOKEN.XXXX",
    ...fields,
  };
  for (const [k, v] of Object.entries(all)) for (const x of [v].flat()) f.append(k, x);
  return f;
};

const ok = validate(form({ budget: "$300 to $600", message: "  Hi\r\nthere  " }));
assert.deepEqual(ok, {
  name: "Jo Bloggs",
  email: "jo@bloggs.co.uk",
  company: "Bloggs Ltd",
  phone: "",
  country: "United Kingdom",
  service: "Web Design & Development",
  budget: "$300 to $600",
  contact: "Email",
  message: "Hi\nthere",
  token: "XXXX.DUMMY.TOKEN.XXXX",
});

assert.equal(validate(form({ website: "http://spam" })), "spam");
assert.equal(validate(form({ name: " " })), "Please enter your full name.");
assert.equal(
  validate(form({ company: "x".repeat(101) })),
  "Your company name must be 100 characters or fewer.",
);
assert.equal(validate(form({ name: "Jo\nBcc: x@y.z" })), "Please check your full name.");
assert.equal(validate(form({ email: "jo@bloggs" })), "Please enter a valid email address.");
assert.equal(validate(form({ email: "a@b.co, c@d.co" })), "Please enter a valid email address.");
assert.equal(validate(form({ phone: "+44 (0)20 7946-0000" })).constructor, Object);
assert.equal(validate(form({ phone: "call me" })), "Please enter a valid phone number.");
assert.equal(validate(form({ country: "" })), "Please enter your country.");
// Selects only accept their own options; budget may be left empty.
assert.equal(validate(form({ service: "Hacking" })), "Please choose a service from the list.");
assert.equal(validate(form({ service: "" })), "Please choose a service from the list.");
assert.equal(validate(form({ service: "Not sure yet" })).constructor, Object);
assert.equal(validate(form({ budget: "£250 to £500" })), "Please choose a budget from the list.");
assert.equal(validate(form({ budget: "" })).constructor, Object);
assert.equal(validate(form({ contact: "Fax" })), "Please choose how we should contact you.");
// Phone or WhatsApp as the contact method needs a number.
assert.equal(
  validate(form({ contact: "WhatsApp" })),
  "Please add a phone number so we can reach you by WhatsApp.",
);
assert.equal(validate(form({ contact: "Phone", phone: "07700 900123" })).constructor, Object);
assert.equal(
  validate(form({ consent: "" })),
  "Please agree to the Privacy Policy so we can reply.",
);
assert.equal(validate(form({ message: "" })), "Please describe your project or what you need.");
assert.equal(typeof validate(form({ message: "a\r\n".repeat(1000) })), "object"); // 2000 chars once \r\n counts as one
assert.equal(
  validate(form({ message: "a".repeat(2001) })),
  "Your description must be 2000 characters or fewer.",
);
assert.equal(validate(form({ "cf-turnstile-response": "" })), "Please complete the spam check.");
// Turnstile switched off: no token needed.
assert.equal(typeof validate(form({ "cf-turnstile-response": "" }), false), "object");

console.log("contact validation: all checks passed");
