# Contact form: finishing setup

The form posts to `/api/contact` (`app/api/contact/route.ts`, which runs as a Vercel function). It checks the fields (`lib/contact.ts`) and sends the enquiry through Resend to info@gotaskkeeper.com (`site.email` in `content/site.ts`), with Reply-To set to the visitor.

Only Resend is required. The Turnstile spam check is optional and currently **off**: without its keys the widget isn't shown and a hidden honeypot field is the only bot filter. Switch Turnstile on if spam arrives.

## 1. Resend (email sending, required)

1. Create an account at resend.com.
2. **Domains** → **Add domain** → `gotaskkeeper.com` (region: Ireland, `eu-west-1`, keeps data in the EU).
3. Add the DNS records Resend shows (DKIM `TXT` on `resend._domainkey`, `CNAME`s on `send` and `rsend`, optional `TXT` on `_dmarc`) where gotaskkeeper.com's DNS is managed (Spaceship). Don't change the domain's own `MX` records.
4. Wait for the domain to show **Verified**.
5. **API Keys** → **Create API key**, permission **Sending access**, domain `gotaskkeeper.com`. Copy it (starts with `re_`); Resend shows it once.

Make sure the info@gotaskkeeper.com mailbox exists, or set `CONTACT_TO` to an address that does.

## 2. Turnstile (spam check, optional)

Turnstile is Cloudflare's free spam check. It works on any host; it only needs a free Cloudflare account for the keys.

1. dash.cloudflare.com → **Turnstile** → **Add widget**.
2. Name: `Taskkeeper contact form`. Hostnames: `gotaskkeeper.com`, `www.gotaskkeeper.com` and your project's exact Vercel address (e.g. `taskkeeper-ebon.vercel.app`). Widget mode: **Managed**.
3. Copy the **Site key** and the **Secret key**.

Always set both keys together. A secret key without the site key makes every enquiry fail, because the page shows no widget to produce a token.

## 3. Vercel settings

Vercel project → **Settings** → **Environment Variables**. Add for **Production** and **Preview**:

| Name | Value | Note |
|---|---|---|
| `RESEND_API_KEY` | Resend API key | Required. Mark **Sensitive** |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Turnstile site key | Optional, with the secret. Read at build time |
| `TURNSTILE_SECRET_KEY` | Turnstile secret key | Optional, with the site key. Mark **Sensitive** |
| `CONTACT_TO` | `info@gotaskkeeper.com` | Optional (this is the default) |
| `CAREERS_TO` | `careers@gotaskkeeper.com` | Optional. Where /careers applications (with the CV attached) go |
| `CONTACT_FROM` | `Taskkeeper website <website@gotaskkeeper.com>` | Optional (this is the default) |

Never put these keys in the repo, committed files or chat messages.

## 4. Redeploy and test

1. **Deployments** → latest → **Redeploy**. Needed after adding or changing any variable.
2. Send a test enquiry from `/contact` with your own email address. Check it arrives and that **Reply** goes to the address you entered.
3. If it fails: Vercel project → **Logs** shows lines starting `contact:`, e.g. `resend failed 403 … domain is not verified` or `RESEND_API_KEY is not set`.

## Local testing (for developers)

```powershell
copy .env.example .env.local
```

```powershell
npm run dev
```

Open http://localhost:3000/contact. `.env.local` holds a fake Resend key, so the form shows its "couldn't send" error. To test Turnstile, uncomment both test keys in `.env.local`; secret `2x0000000000000000000000000000000AA` shows a spam-check failure. `.env.local` is gitignored. Validation self-check: `npm run test:contact`.
