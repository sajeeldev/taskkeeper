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
    company: "Bloggs Ltd",
    email: "jo@bloggs.co.uk",
    message: "We need help with calls.",
    "cf-turnstile-response": "XXXX.DUMMY.TOKEN.XXXX",
    ...fields,
  };
  for (const [k, v] of Object.entries(all)) for (const x of [v].flat()) f.append(k, x);
  return f;
};

const ok = validate(
  form({ services: ["Customer Support", "Not sure yet"], message: "  Hi\r\nthere  " }),
);
assert.equal(typeof ok, "object");
assert.deepEqual(ok, {
  name: "Jo Bloggs",
  company: "Bloggs Ltd",
  email: "jo@bloggs.co.uk",
  phone: "",
  services: ["Customer Support", "Not sure yet"],
  message: "Hi\nthere",
  token: "XXXX.DUMMY.TOKEN.XXXX",
});

assert.equal(validate(form({ website: "http://spam" })), "spam");
assert.equal(validate(form({ name: " " })), "Please enter your name.");
assert.equal(
  validate(form({ company: "x".repeat(101) })),
  "Your company name must be 100 characters or fewer.",
);
assert.equal(validate(form({ name: "Jo\nBcc: x@y.z" })), "Please check your name.");
assert.equal(validate(form({ email: "jo@bloggs" })), "Please enter a valid email address.");
assert.equal(validate(form({ email: "a@b.co, c@d.co" })), "Please enter a valid email address.");
assert.equal(validate(form({ phone: "+44 (0)20 7946-0000" })).constructor, Object);
assert.equal(validate(form({ phone: "call me" })), "Please enter a valid phone number.");
assert.equal(validate(form({ services: "Hacking" })), "Please choose services from the list.");
assert.equal(validate(form({ message: "" })), "Please tell us how we can help.");
assert.equal(typeof validate(form({ message: "a\r\n".repeat(1000) })), "object"); // 2000 chars once \r\n counts as one
assert.equal(
  validate(form({ message: "a".repeat(2001) })),
  "Your message must be 2000 characters or fewer.",
);
assert.equal(validate(form({ "cf-turnstile-response": "" })), "Please complete the spam check.");
// Turnstile switched off: no token needed.
assert.equal(typeof validate(form({ "cf-turnstile-response": "" }), false), "object");

console.log("contact validation: all checks passed");
