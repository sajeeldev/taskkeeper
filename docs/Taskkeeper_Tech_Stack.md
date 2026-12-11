# Taskkeeper: Tech Stack

_Decided 5 December 2026: **Next.js**, edited by developers only, on **free static hosting**. Design source: [modern/index.html](modern/index.html)._

## 1. The stack

| Part | Choice | Why |
|---|---|---|
| **Framework** | Next.js 16 (App Router) with TypeScript; every page is prerendered at build time | Every page is pre-built HTML: fast and good for SEO; only the contact form runs as a function. Next.js 16 is the long-term support line until 21 October 2027. |
| **Hosting** | **Vercel** (changed from Cloudflare Pages on 9 December 2026) | Made by the Next.js team: deploys from Git, HTTPS, a global CDN and a preview link for every branch. Vercel's free Hobby plan is for personal, non-commercial use only, so this business site needs the Pro plan. |
| **Runtime** | Node.js 24 LTS, npm | Current long-term support release. |
| **Styling** | Plain CSS: shared design tokens in `globals.css`, plus a CSS Module per component | The design is already written in CSS, so it ports straight over. Converting it to Tailwind would add work without changing how it looks. |
| **Fonts** | `next/font`: Geist and Instrument Serif | Self-hosted at build time, so visitors' browsers never contact Google (simpler for UK GDPR) and the text doesn't jump as fonts load. |
| **Content** | Typed TypeScript files in `content/` (services, pricing, FAQ, site details) | Developers edit through Git. One source feeds the pages, plan builder, footer, sitemap and FAQ search data, so a price changes in one place. No CMS. |
| **Interactive parts** | Client components: live board, plan builder, live clock and hours timeline, navigation colour switch, scroll reveals | Only these send JavaScript; everything else is plain HTML. They start from the existing vanilla JS. |
| **Contact form** | A Next.js route handler (`app/api/contact/route.ts`, a Vercel function) with a honeypot and optional Turnstile spam protection, sending through Resend to ehsan@gotaskkeeper.com | Runs on the same host as the site. Form data stays with us rather than going to a form company. |
| **Booking** | A link or embed from Cal.com or Calendly (to choose) | "Book a free call" opens the booking page. Until one is set up, it opens an email. |
| **Images** | Pre-sized WebP files, `next/image` with `unoptimized: true` | Already the right sizes, so Vercel's image optimisation (and its plan limits) isn't needed. |
| **SEO** | Metadata per page, `sitemap.ts`, `robots.ts`, an Open Graph image, structured data (Organization, Service, FAQPage), en-GB | Covers what search engines and link previews read. |
| **Analytics** | Vercel Web Analytics | According to Vercel's documentation it sets no cookies, so it adds nothing to the cookie banner. |
| **Quality checks** | ESLint (comes with Next.js), Prettier, `next build` must pass, Lighthouse score of 95+ on phone before launch | Keeps it fast and consistent. |

## 2. Pages (from the copy deck)

| Page | Route |
|---|---|
| Home | `/` |
| Services overview | `/services` |
| Web Design & Development | `/services/web-design-development` |
| Sales Outsourcing | `/services/sales-outsourcing` |
| Lead Generation | `/services/lead-generation` |
| Appointment Setting | `/services/appointment-setting` |
| Virtual Assistance | `/services/virtual-assistance` |
| Customer Support | `/services/customer-support` |
| Digital Marketing | `/services/digital-marketing` |
| Branding & Graphic Design | `/services/branding-graphic-design` |
| Industries | `/industries` |
| How it works | `/how-it-works` |
| Pricing | `/pricing` |
| About | `/about` |
| FAQ | `/faq` |
| Contact (quote form) | `/contact` (`?service=<slug>` preselects a service) |
| Privacy, Cookies, Terms | `/privacy`, `/cookies`, `/terms` |
| Contact form endpoint | `POST /api/contact` |

The eight service pages share one template (`services/[slug]`), built from `content/services.ts`. Services are grouped into three pillars (online presence, new opportunities, operational support) that drive the nav menu and the service grid.

## 3. Project structure

```text
app/
  layout.tsx          fonts, navigation, footer, site metadata
  page.tsx            home
  globals.css         design tokens and base styles
  services/[slug]/page.tsx
  how-it-works/  pricing/  about/  contact/  privacy/  cookies/  terms/
  sitemap.ts  robots.ts
  services/page.tsx  industries/  faq/
  icon.svg  apple-icon.png  opengraph-image.png
components/           Nav (with Services menu), Footer, Logo, LiveBoard, PlanBuilder, HoursTimeline,
                      ServiceBento, PricingPlans, Faq, Cta, ContactForm, Reveal
content/              site.ts, services.ts, pricing.ts, faq.ts, home.ts, pages.ts
app/api/contact/route.ts   contact form endpoint (Vercel function)
lib/contact.ts             contact form validation
public/images/        London and Karachi photos, Open Graph image
```

## 4. Later needs

- **If client logins or a real client board come later,** they can live in this same Next.js app on Vercel (server rendering and API routes are available), or as a separate app on `app.gotaskkeeper.com`.

## 5. Decided since

1. **Booking:** Cal.com, `https://cal.com/taskkeeper/free-call`.
2. **Email for the form:** Resend, which needs DNS access for gotaskkeeper.com to verify the domain.
3. **Code home:** `D:\data\Projects\taskkeeper`, GitHub `sajeeldev/taskkeeper` (Vercel deploys from it).
4. **Still open:** copy placeholders (prices, phone number, registered company details, legal page text).

## Sources

- [Next.js 16 release](https://nextjs.org/blog/next-16) and [support policy](https://nextjs.org/support-policy)
- [Vercel Hobby plan: personal, non-commercial use](https://vercel.com/docs/plans/hobby) and [fair use guidelines](https://vercel.com/docs/v2/platform/fair-use-policy)
- [Vercel Web Analytics](https://vercel.com/docs/analytics) and [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/) (spam check; works on any host)
