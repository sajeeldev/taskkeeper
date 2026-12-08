# Taskkeeper: Development Plan

_Written 6 December 2026. Stack: [Taskkeeper_Tech_Stack.md](Taskkeeper_Tech_Stack.md). Copy: [Taskkeeper_Website_Copy.md](Taskkeeper_Website_Copy.md). Design source: [design/modern/index.html](../design/modern/index.html)._

Each phase ends with something you can open and check in the browser. Nothing is committed without your yes.

## Decided since the stack doc

- **Booking:** Cal.com, `https://cal.com/taskkeeper/free-call`. Every "Book a free call" button opens it.
- **WhatsApp:** a click-to-chat button (`wa.me` link), with the plan builder's chosen services pre-filled. No WhatsApp API.
- **Code:** `D:\data\Projects\taskkeeper`, GitHub `sajeeldev/taskkeeper`, working branch `dev-sajeel`.

## Phase 1: Foundation

Goal: the empty site has the Taskkeeper look, fonts, navigation and footer on every page.

- [x] `app/globals.css`: design tokens, base styles, `.wrap`, buttons, reveal and reduced-motion rules, all from the design file
- [x] `app/layout.tsx`: Geist and Instrument Serif through `next/font`, `lang="en-GB"`, default metadata
- [x] `content/site.ts`: name, tagline, email, phone, WhatsApp number, booking URL, hours, social links (phone and WhatsApp are placeholders until known)
- [x] `components/Nav`: glass pill nav, colour switch over dark sections, **plus a mobile menu** (the design hides links at ≤1020px with no menu button)
- [x] `components/Footer`: columns, live clock, wordmark, photo credits
- [x] `components/Reveal`: one small client component for scroll reveals
- [x] Prettier set up; remove the starter page and starter images
- [x] Logo as SVG in `public/`, plus favicon and app icon (`public/logo.svg`, `app/icon.svg` serves as favicon; no PNG apple-icon yet)

Check: build passes, nav and footer look like the design at 1440, 768 and 390px.

## Phase 2: Home page

Goal: the home page matches the design, driven by content files.

- [x] `content/services.ts`, `content/pricing.ts`, `content/faq.ts`
- [x] Hero with the live board (`components/LiveBoard`, client)
- [x] Facts marquee
- [x] Handover section ("You keep" / "We take on")
- [x] Services bento (`components/ServiceBento`), each card linking to its service page
- [x] Plan builder (`components/PlanBuilder`, client): results open Cal.com, WhatsApp or email with the chosen services
- [x] How it works steps
- [x] Hours section (`components/HoursTimeline`, client): London and Karachi photos as pre-sized WebP
- [x] Pricing preview (`components/PricingPlans`)
- [x] FAQ (`components/Faq`), plain `<details>`, no JavaScript
- [x] Closing CTA (`components/Cta`)

Check: side-by-side with the design at three sizes, keyboard use, reduced motion, no sideways scroll.

## Phase 3: Inner pages

- [x] `/services/[slug]`: one template, five pages from `content/services.ts`
- [x] `/how-it-works`
- [x] `/pricing` (reuses `PricingPlans` and `Faq`)
- [x] `/about` (founder name, story and photo still `[placeholders]`)
- [x] `/contact`: form UI, booking button, WhatsApp (shown once the number is set), email, live hours. The form posts to `/api/contact` (Phase 4)
- [x] `/privacy`, `/cookies`, `/terms`: layout ready, text supplied by you
- [x] Custom 404 page (`app/not-found.tsx`)

Check: every link in nav and footer works; every page reads well on a phone.

## Phase 4: Contact form

- [x] `app/api/contact/route.ts` (Vercel function; validation in `lib/contact.ts`): validates input, checks Turnstile when its keys are set (optional, off for now), sends through Resend. Tested locally with `next start` and Turnstile test keys; validation self-check `npm run test:contact`. Moved from a Cloudflare Pages Function on 9 Dec 2026 when hosting changed to Vercel
- [x] Form states: sending, sent, error, with a fallback email link (also shown with JavaScript off)
- [x] Turnstile and Resend keys kept in Vercel environment variables, never in the repo (`.env.local` gitignored, `.env.example` holds test values only)
- [ ] Real keys: Resend domain verified (9 Dec 2026); add `RESEND_API_KEY` in Vercel, redeploy, send a test enquiry. Turnstile optional, later. Steps: `docs/Taskkeeper_Contact_Form_Setup.md`

Needs from you: a Resend account and DNS access for gotaskkeeper.com. Turnstile (free Cloudflare account) is optional.

## Phase 5: SEO, analytics, launch checks

- [x] Per-page titles and descriptions, canonical URLs, `en_GB` Open Graph and Twitter tags; site-wide Open Graph image (`app/opengraph-image.png`)
- [x] `sitemap.ts`, `robots.ts` (`/sitemap.xml`, `/robots.txt`)
- [x] Structured data: Organization (every page), Service (service pages), FAQPage (built from the rendered FAQ, so it always matches)
- [ ] Analytics: Vercel Web Analytics (cookieless) once the Vercel project exists (Phase 6)
- [x] Accessibility pass (contrast, focus, alt text, headings, labels, reduced motion): Lighthouse Accessibility 100 on every page
- [x] Lighthouse on phone, local build (median of 5): service and contact 98–99, home 91–96 depending on laptop load; Accessibility, Best Practices, SEO 100. Recheck home on PageSpeed Insights after deploy
- [x] Tested in Chrome, Edge and Firefox (Windows)
- [ ] Test in Safari on iPhone: needs a real device or a Mac

## Phase 6: Deploy

- [ ] Vercel project connected to GitHub (`sajeeldev/taskkeeper`), framework preset Next.js, default build settings
- [ ] Preview deploy from `dev-sajeel`; production from `master` after merge
- [ ] Custom domain gotaskkeeper.com with HTTPS, `www` redirect
- [ ] Final run through every page on the live domain

## Needed from you before launch

| Item | Needed by |
|---|---|
| Logo file (SVG or high-res PNG) | Phase 1 |
| WhatsApp business number, UK phone number | Phase 1 |
| Prices, VAT, setup fees, notice period, pilot terms | Phase 2 |
| Founder name, story and photo; team photo | Phase 3 |
| Privacy, Cookies and Terms text | Phase 3 |
| Company registration details | Phase 3 |
| Vercel account (Pro plan for a business site), Resend account, DNS access (free Cloudflare account only if Turnstile is switched on) | Phase 4 |

Until these arrive, pages show the `[bracket]` placeholders from the copy deck, so nothing blocks the build.

## Order of work

Phases 1 → 2 → 3 run in order (each builds on the last). Phase 4 can start once Phase 1 is done and the accounts exist. Phases 5 and 6 come last.
