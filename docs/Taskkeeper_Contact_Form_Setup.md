# Contact form: finishing setup

The form is built and tested with Cloudflare's test keys. To make it send real email you need three accounts and five settings. Do this after the Cloudflare Pages project exists (Phase 6).

How it works: the contact page shows a Turnstile spam check and posts the form to `/api/contact` (`functions/api/contact.ts`). That function checks the fields, verifies Turnstile, and sends the enquiry through Resend to hello@gotaskkeeper.com, with Reply-To set to the visitor.

## 1. Turnstile (spam check)

1. Cloudflare dashboard → **Turnstile** → **Add widget**.
2. Name: `Taskkeeper contact form`. Hostnames: `gotaskkeeper.com` and your `<project>.pages.dev` address, which also covers preview deploys (add `localhost` too if you want to test real keys locally). Widget mode: **Managed**.
3. Copy the **Site key** and the **Secret key**.

## 2. Resend (email sending)

1. Create an account at resend.com.
2. **Domains** → **Add domain** → `gotaskkeeper.com` (region: Ireland, `eu-west-1`, keeps data in the EU).
3. Resend shows DNS records (DKIM `TXT`, plus `MX` and `TXT` for SPF on a `send` subdomain). Add each one exactly in Cloudflare DNS for gotaskkeeper.com. Set any `CNAME` to **DNS only** (grey cloud), not proxied.
4. Wait for the domain to show **Verified** (usually minutes, up to 72 hours).
5. **API Keys** → **Create API key**, permission **Sending access**, domain `gotaskkeeper.com`. Copy it (starts with `re_`); Resend shows it once.
6. Optional, after verification: add a DMARC record as Resend suggests.

## 3. Cloudflare Pages settings

Pages project → **Settings** → **Variables and Secrets**. Add these for **Production** and **Preview**:

| Name | Value | Type |
|---|---|---|
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Turnstile site key | Plain text (read at build time) |
| `TURNSTILE_SECRET_KEY` | Turnstile secret key | **Secret** |
| `RESEND_API_KEY` | Resend API key | **Secret** |
| `CONTACT_FROM` | `Taskkeeper website <website@gotaskkeeper.com>` | Plain text, optional (this is the default) |
| `CONTACT_TO` | `hello@gotaskkeeper.com` | Plain text, optional (this is the default) |

Without `NEXT_PUBLIC_TURNSTILE_SITE_KEY` the page falls back to Cloudflare's test widget ("For testing only"), and the real secret rejects it, so every enquiry fails.

Never put these keys in the repo, `.env` files or chat messages.

## 4. Redeploy and test

1. **Deployments** → **Retry deployment** (or push a commit) so the build picks up the site key.
2. Open `/contact` on the live site. The Turnstile box should not say "For testing only".
3. Send a test enquiry with your own email address. Check it arrives at hello@gotaskkeeper.com and that **Reply** goes to the address you entered.
4. If it fails: Pages project → **Functions** → **Real-time logs** (or the deployment's logs) show lines starting `contact:`, e.g. `resend failed 403 … domain is not verified` or `TURNSTILE_SECRET_KEY or RESEND_API_KEY is not set`.

## Local testing (for developers)

```powershell
copy .dev.vars.example .dev.vars
```

```powershell
npm run build
```

```powershell
npx wrangler pages dev out --compatibility-date 2026-12-01
```

Open http://localhost:8788/contact. `.dev.vars` holds test values (Turnstile always-pass secret, fake Resend key), so the form shows its error state after the spam check passes. Change `TURNSTILE_SECRET_KEY` to `2x0000000000000000000000000000000AA` to see a spam-check failure. `.dev.vars` is gitignored. Validation self-check: `npm run test:contact`.
