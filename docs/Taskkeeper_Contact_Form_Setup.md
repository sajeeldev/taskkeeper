# Contact form: finishing setup

The form is built and tested with Turnstile's test keys. To make it send real email you need two accounts and a few settings in Vercel. Do this after the Vercel project exists (Phase 6).

How it works: the contact page shows a Turnstile spam check and posts the form to `/api/contact` (`app/api/contact/route.ts`, which runs as a Vercel function). It checks the fields (`lib/contact.ts`), verifies Turnstile, and sends the enquiry through Resend to hello@gotaskkeeper.com, with Reply-To set to the visitor.

## 1. Turnstile (spam check)

Turnstile is Cloudflare's free spam check. It works on any host; it only needs a free Cloudflare account for the keys (no hosting or DNS there).

1. Create a free account at dash.cloudflare.com → **Turnstile** → **Add widget**.
2. Name: `Taskkeeper contact form`. Hostnames: `gotaskkeeper.com` and `vercel.app` (covers your Vercel preview addresses; add `localhost` too if you want to test real keys locally). Widget mode: **Managed**.
3. Copy the **Site key** and the **Secret key**.

## 2. Resend (email sending)

1. Create an account at resend.com.
2. **Domains** → **Add domain** → `gotaskkeeper.com` (region: Ireland, `eu-west-1`, keeps data in the EU).
3. Resend shows DNS records (DKIM `TXT`, plus `MX` and `TXT` for SPF on a `send` subdomain). Add each one exactly where gotaskkeeper.com's DNS is managed (your domain registrar, or Vercel if you move DNS there).
4. Wait for the domain to show **Verified** (usually minutes, up to 72 hours).
5. **API Keys** → **Create API key**, permission **Sending access**, domain `gotaskkeeper.com`. Copy it (starts with `re_`); Resend shows it once.
6. Optional, after verification: add a DMARC record as Resend suggests.

## 3. Vercel settings

Vercel project → **Settings** → **Environment Variables**. Add these for **Production** and **Preview**:

| Name | Value | Note |
|---|---|---|
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Turnstile site key | Read at build time |
| `TURNSTILE_SECRET_KEY` | Turnstile secret key | Mark **Sensitive** |
| `RESEND_API_KEY` | Resend API key | Mark **Sensitive** |
| `CONTACT_FROM` | `Taskkeeper website <website@gotaskkeeper.com>` | Optional (this is the default) |
| `CONTACT_TO` | `hello@gotaskkeeper.com` | Optional (this is the default) |

Without `NEXT_PUBLIC_TURNSTILE_SITE_KEY` the page falls back to Turnstile's test widget ("For testing only"), and the real secret rejects it, so every enquiry fails.

Never put these keys in the repo, committed files or chat messages.

## 4. Redeploy and test

1. **Deployments** → latest → **Redeploy** (or push a commit) so the build picks up the site key.
2. Open `/contact` on the live site. The Turnstile box should not say "For testing only".
3. Send a test enquiry with your own email address. Check it arrives at hello@gotaskkeeper.com and that **Reply** goes to the address you entered.
4. If it fails: Vercel project → **Logs** shows lines starting `contact:`, e.g. `resend failed 403 … domain is not verified` or `TURNSTILE_SECRET_KEY or RESEND_API_KEY is not set`.

## Local testing (for developers)

```powershell
copy .env.example .env.local
```

```powershell
npm run dev
```

Open http://localhost:3000/contact. `.env.local` holds test values (Turnstile always-pass secret, fake Resend key), so the form shows its error state after the spam check passes. Change `TURNSTILE_SECRET_KEY` to `2x0000000000000000000000000000000AA` to see a spam-check failure. `.env.local` is gitignored. Validation self-check: `npm run test:contact`.
