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
- [x] Hours section (since replaced by "Wherever you are. One team."; HoursTimeline removed)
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

## Phase 7: Content blueprint update (12 Dec 2026)

Source: [Taskkeeper_Website_Blueprint.md](Taskkeeper_Website_Blueprint.md) (a ChatGPT draft, applied with judgement) and the new logo `design/brand/taskkeeper-logo-source.jpg`.

- [x] Positioning: "Digital Solutions & Business Support" around three pillars (build your online presence / generate new opportunities / reliable operational support). Tagline kept as the home H1
- [x] Three new services: Web Design & Development, Digital Marketing, Branding & Graphic Design (eight in all, `content/services.ts`), plus a `/services` overview
- [x] Service template follows the blueprint order where content exists: overview, problems solved, what's included (+ features and platforms for web), process, FAQ, call to action
- [x] Nav: Services menu (three pillar columns, keyboard and mobile), Industries, About, Pricing, FAQ, Contact; main button "Get a free quote" → `/contact`; Cal.com booking kept as the second action
- [x] New pages: `/industries` (no regulated-service claims), `/faq` (27 questions in four groups; unknown answers left as `[Confirm …]`)
- [x] Pricing: blueprint starting prices as "From £…" cards with a scope note; monthly plans kept
- [x] **Prices hidden for now (12 Dec 2026, owner's request):** `showPricing = false` in `content/site.ts` removes the Pricing nav/footer link, the home pricing section, prices on service cards, the plan builder and service pages, and `/pricing` from the sitemap (the route serves the 404 page). FAQ answers and page descriptions no longer quote prices. The prices stay in `content/pricing.ts` and `content/services.ts`; set the switch to `true` to bring them back
- [x] Contact: info@gotaskkeeper.com; quote form with full name, business email, company, phone, country, service, budget, description, contact method and a required privacy consent; validation and tests updated
- [x] New logo traced to SVG (`public/logo.svg`, `components/Logo.tsx`, `app/icon.svg` with a dark-mode variant, `app/apple-icon.png`, Open Graph image); colour tokens aligned with the logo
- [x] SEO: UK keyword titles and descriptions per page, sitemap, Service JSON-LD for all eight, one FAQPage on `/faq`
- [x] Removed the dialer question ("Do you call from a UK number?")

### Deliberately not built yet (no real content)

Blog, Our Work / portfolio, Case Studies, Testimonials, Careers, Partner With Us, Referral Program, Resources, Refund Policy, live chat or chatbot, CRM integration. Add each once there is genuine content: no demo work shown as client work, no invented testimonials. GA4 is not planned (Vercel Web Analytics instead). `favicon.ico` is skipped on purpose: Next marks it `sizes="any"`, which makes Chrome prefer it over the SVG icon.

### Fill in before publishing

Every placeholder still on the site, by file. Search for `[` in these files to find them.

| Placeholder | File |
|---|---|
| Phone number (removed until it exists; add `phone` back in `content/site.ts`, then show it in Cta, Footer and Contact) | `content/site.ts` |
| WhatsApp number (empty hides WhatsApp buttons) | `content/site.ts` (`whatsapp`) |
| LinkedIn company page (empty hides it) | `content/site.ts` (`social`) |
| Registered company name, number and address (removed for now; add to the footer copyright line) | `components/Footer.tsx` |
| Hourly prices `£[X]` (virtual assistance, customer support), hidden while `showPricing` is false | `content/pricing.ts`, `content/services.ts` |
| Confirm the blueprint's starting prices (£250 website, £100 landing page, £500 e-commerce, £200 redesign, £40/month maintenance, £100 SEO, £40 logo, £150/month social media). The blueprint calls them proposed introductory prices. Hidden while `showPricing` is false | `content/pricing.ts`, `content/services.ts` (notes and FAQs) |
| Notice period `[30 days’]`, `[one-month]` pilot | `content/faq.ts`, `content/pricing.ts` |
| Setup fees, VAT, payment method and project deposit terms | `content/faq.ts` (`pricingFaq`) |
| Proposal turnaround `[two working days]`, `[weekly]` reports, named contact `[confirm]` | `content/pages.ts` (`howItWorks`), `content/faq.ts` |
| Website timeline, domain and hosting, maintenance scope, ownership terms | `content/faq.ts`, `content/services.ts` (web FAQ) |
| Platforms you support (WordPress, Elementor, Shopify, WooCommerce, HTML, CSS, JavaScript) | `app/services/[slug]/page.tsx` note; list in `content/services.ts` (`tech`) |
| Social media package contents; design file formats, ownership and printing | `content/services.ts` (marketing and branding FAQs) |
| Six generated pictures (a navy placeholder shows until each file exists); prompts in `docs/Taskkeeper_Image_Prompts.md` | `public/images/` |
| Prices are in £ in the (hidden) pricing content; switch to USD before turning `showPricing` back on, to match the USD budget list | `content/pricing.ts`, `content/services.ts` |
| Closing deals or not; extended support hours; dedicated assistant and replacement policy; PECR/CTPS screening | `content/services.ts`, `content/faq.ts` |
| Founder name, story and photo | `content/pages.ts` (`about`), `app/about/page.tsx` |
| Privacy, Cookies and Terms text (the form now asks for privacy consent, so the Privacy Policy must be live first) | `components/LegalPage.tsx` |

## Needed from you before launch

| Item | Needed by |
|---|---|
| ~~Logo file~~ received 12 Dec 2026 (traced to SVG) | Phase 1 |
| WhatsApp business number, phone number | Phase 1 |
| Prices, VAT, setup fees, notice period, pilot terms | Phase 2 |
| Founder name, story and photo; team photo | Phase 3 |
| Privacy, Cookies and Terms text | Phase 3 |
| Company registration details | Phase 3 |
| Vercel account (Pro plan for a business site), Resend account, DNS access (free Cloudflare account only if Turnstile is switched on) | Phase 4 |

Until these arrive, pages show the `[bracket]` placeholders from the copy deck, so nothing blocks the build.

## Order of work

Phases 1 → 2 → 3 run in order (each builds on the last). Phase 4 can start once Phase 1 is done and the accounts exist. Phases 5 and 6 come last.
