# Taskkeeper: Tech Stack

_Decided 5 December 2026: **Next.js**, edited by developers only, on **free static hosting**. Design source: [modern/index.html](modern/index.html)._

## 1. The stack

| Part | Choice | Why |
|---|---|---|
| **Framework** | Next.js 16 (App Router) with TypeScript, built as a **static export** (`output: 'export'`) | Every page is pre-built HTML: fast, good for SEO, and no server to run or pay for. Next.js 16 is the long-term support line until 21 October 2027. |
| **Hosting** | **Cloudflare Pages**, free plan | Free for a commercial site, with HTTPS, a global CDN, deploys from Git, and a preview link for every branch. Vercel's free Hobby plan is for personal, non-commercial use only, so a business site there would need the paid Pro plan. |
| **Runtime** | Node.js 24 LTS, npm | Current long-term support release. |
| **Styling** | Plain CSS: shared design tokens in `globals.css`, plus a CSS Module per component | The design is already written in CSS, so it ports straight over. Converting it to Tailwind would add work without changing how it looks. |
| **Fonts** | `next/font`: Geist and Instrument Serif | Self-hosted at build time, so visitors' browsers never contact Google (simpler for UK GDPR) and the text doesn't jump as fonts load. |
| **Content** | Typed TypeScript files in `content/` (services, pricing, FAQ, site details) | Developers edit through Git. One source feeds the pages, plan builder, footer, sitemap and FAQ search data, so a price changes in one place. No CMS. |
| **Interactive parts** | Client components: live board, plan builder, live clock and hours timeline, navigation colour switch, scroll reveals | Only these send JavaScript; everything else is plain HTML. They start from the existing vanilla JS. |
| **Contact form** | A Cloudflare Pages Function (`functions/api/contact.ts`) with Turnstile spam protection, sending through an email API (Resend suggested) to hello@gotaskkeeper.com | Static export has no server, so this small function on the same host handles the form, free at this volume. Form data stays with us rather than going to a form company. |
| **Booking** | A link or embed from Cal.com or Calendly (to choose) | "Book a free call" opens the booking page. Until one is set up, it opens an email. |
| **Images** | Pre-sized WebP files, `next/image` with `unoptimized: true` | A static export can't resize images on request, so they're exported at the right sizes in advance. |
| **SEO** | Metadata per page, `sitemap.ts`, `robots.ts`, an Open Graph image, structured data (Organization, Service, FAQPage), en-GB | Covers what search engines and link previews read. |
| **Analytics** | Cloudflare Web Analytics | Free, and according to its documentation it sets no cookies, so it adds nothing to the cookie banner. |
| **Quality checks** | ESLint (comes with Next.js), Prettier, `next build` must pass, Lighthouse score of 95+ on phone before launch | Keeps it fast and consistent. |

## 2. Pages (from the copy deck)

| Page | Route |
|---|---|
| Home | `/` |
| Sales Outsourcing | `/services/sales-outsourcing` |
| Lead Generation | `/services/lead-generation` |
| Appointment Setting | `/services/appointment-setting` |
| Customer Support | `/services/customer-support` |
| Virtual Assistance | `/services/virtual-assistance` |
| How it works | `/how-it-works` |
| Pricing | `/pricing` |
| About | `/about` |
| Contact | `/contact` |
| Privacy, Cookies, Terms | `/privacy`, `/cookies`, `/terms` |

The five service pages share one template (`services/[slug]`), built from `content/services.ts`.

## 3. Project structure

```text
app/
  layout.tsx          fonts, navigation, footer, site metadata
  page.tsx            home
  globals.css         design tokens and base styles
  services/[slug]/page.tsx
  how-it-works/  pricing/  about/  contact/  privacy/  cookies/  terms/
  sitemap.ts  robots.ts
components/           Nav, Footer, LiveBoard, PlanBuilder, HoursTimeline,
                      ServiceBento, PricingPlans, Faq, Cta, Reveal
content/              site.ts, services.ts, pricing.ts, faq.ts
functions/api/
  contact.ts          Cloudflare Pages Function for the contact form
public/images/        London and Karachi photos, Open Graph image
```

## 4. What a static export can't do, and why that's fine

- **No server rendering, middleware or Next.js API routes.** The contact form uses the Cloudflare function instead, and redirects go in Cloudflare's `_redirects` file.
- **No on-the-fly image resizing.** Images are pre-sized.
- **If client logins or a real client board come later,** build them as a separate app on `app.gotaskkeeper.com`, or move this site to a server runtime. For new Next.js apps on Cloudflare Workers, Cloudflare now recommends vinext; Vercel Pro is the other option.

## 5. Still to decide

1. **Booking tool:** Cal.com or Calendly.
2. **Email for the form:** Resend or similar, which needs DNS access for gotaskkeeper.com to verify the domain.
3. **Code home:** a GitHub repository (Cloudflare deploys from it), and a permanent folder on this machine.
4. **Copy placeholders:** prices, phone number, registered company details, legal page text.

## Sources

- [Next.js 16 release](https://nextjs.org/blog/next-16) and [support policy](https://nextjs.org/support-policy)
- [Vercel Hobby plan: personal, non-commercial use](https://vercel.com/docs/plans/hobby) and [fair use guidelines](https://vercel.com/docs/v2/platform/fair-use-policy)
- [Cloudflare: deploy a static Next.js site to Pages](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/) and [Next.js on Workers (OpenNext / vinext)](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/)
