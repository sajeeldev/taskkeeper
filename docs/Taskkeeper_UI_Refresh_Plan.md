# Taskkeeper UI refresh and worldwide plan (16 Dec 2026)

Goal: give the site a calmer, more corporate look in the spirit of touchstonebpo.com, and reposition it from UK-only to worldwide, without claiming anything a new company can't back up.

## 1. What we take from the reference (patterns only)

touchstonebpo.com was studied for layout and rhythm. No text, brand, images or claims are copied.

| Reference pattern | What we do with it |
| --- | --- |
| Full-bleed background video in the hero, dark brand-blue scrim, text left | Home hero gets a muted looping stock clip behind a navy scrim. Text stays left-aligned. |
| "Why choose us" card beside the hero text | A "Why Taskkeeper" card with honest points only: one point of contact, reply within one working day, free 15-minute call, no long contracts, NDAs on every account. |
| Big numbers band ("24 years", "800+ agents") | **Not copied.** We have no such numbers. We use a "Our commitments" band instead, built from promises the site already makes (reply time, call length, hours, one contact). |
| Compliance badges, client logos, reviews carousel, awards | **Not copied.** Startup honesty rule. |
| "Our expertise": alternating picture and text rows, each with a tick list and a "Learn more" link | Home page gets three pillar rows (presence, growth, support), each with a picture slot, its services as tick links, and a link to the services. |
| "Key industries" band | Home page gets a short industries band linking to /industries. |
| Numbered process ("Simple steps") | The existing four-step process stays (it already works this way). |
| Plain full-width header bar with one primary button | Nav changes from a floating glass pill to a plain full-width bar. |
| Closing call-to-action band and FAQ | Already present; copy goes worldwide. |

## 2. Look and feel (whole site)

- Keep the logo, navy `#012B7D`, green `#03B837`, Geist and the italic serif accent (brand choices, kept on purpose).
- Dark sections move from near-black to deep navy, closer to the logo.
- Remove decoration that reads as template: grid lines and blue glows behind heroes, gradient text, button glows, glass blur on the nav.
- Running text uses darker ink on light sections for contrast.
- Pictures: the hero video plus six generated stills (see §5). Until a still exists, a styled navy placeholder block shows in its place (no broken images).
- Motion stays as it is (reveal on scroll, board animation, marquee) and respects reduced motion.

## 3. Page by page

**Home**
1. Hero: background video, H1 "Your Task. Our Support.", worldwide subline, "Get a free quote" + "Explore our services", "Why Taskkeeper" card on the right. Live status shows the team's Karachi time.
2. Example task board (existing LiveBoard), under the hero; clocks show "Your time" and Karachi.
3. Our commitments band (replaces the facts marquee's role as proof).
4. Less admin. More business. (existing handover).
5. Our expertise: three pillar rows with pictures (replaces the bento on home; the bento stays on /services).
6. Plan builder (existing).
7. Industries band (new, short).
8. How it works (existing steps).
9. Hours, rewritten for a global visitor: "Your time" card (picture slot) + Karachi photo, timeline with your time, UK (booking calendar) and Karachi rows.
10. FAQ, CTA.

**Services** (list): hero copy worldwide; bento and steps stay.
**Service pages (8)**: copy and SEO worldwide; UK-specific legal notes kept only where they are about UK campaigns.
**Industries**: hero gets a picture on the right; copy worldwide.
**How it works**: hours section in visitor's time; copy worldwide.
**About**: hero picture on the right; team text worldwide; founder note keeps its placeholders.
**FAQ**: "clients outside the UK" answered yes; UK-only answers reworded.
**Contact**: delivery line worldwide, "Right now" shows your time and Karachi, country field no longer defaults to the UK, budget list in USD.
**Legal pages, 404, Pricing (404 while hidden)**: no layout change.

## 4. Worldwide copy and SEO

- Summary line: "Digital solutions and business support for businesses worldwide."
- Titles and descriptions: drop "UK" keywords, use global ones ("for small and growing businesses worldwide", "remote", "outsourced"). The UK may still be named as one market.
- JSON-LD: Organization and Service `areaServed` become `{"@type": "Place", "name": "Worldwide"}`; ContactPoint drops `areaServed: GB`.
- OG image re-rendered with the worldwide line; alt text updated. `lang="en-GB"` and OG locale `en_GB` stay: they describe the British-English spelling, not the market.
- Sitemap: no change needed (same routes).
- Phone placeholder: `[UK phone number]` → `[Phone number]`.
- Budgets in the quote form: USD bands (Under $300, $300 to $600, $600 to $1,200, $1,200 to $3,000, $3,000 to $6,000, Over $6,000, Not sure yet). Prices stay hidden (`showPricing = false`).

## 5. Time zones

Facts: the team is in Islamabad (PKT, UTC+5, no DST). The Cal.com booking page and the working hours are Monday to Friday, 9am–5pm Europe/London.

- `lib/hours.ts` also returns the visitor's local time and the local equivalent of the working hours, using the browser's own time zone (`Intl`). No location lookup, no permission prompt.
- Wording: "Monday to Friday, 9am–5pm UK time" stays as the anchor (it matches the booking calendar) and the site adds "that's 2pm–10pm for you" once the browser knows the visitor's zone.
- Clocks that said "London" now say "Your time"; Karachi stays.
- Timeline: three rows (your time, UK booking calendar, Karachi team).
- `Countdown` is an example count in the services bento, not a clock; no change.

## 6. Images (generated by the owner in ChatGPT)

Full prompts in `docs/Taskkeeper_Image_Prompts.md`. Six images, WebP, in `public/images/`:

| File | Where |
| --- | --- |
| `pillar-presence.webp` | Home, expertise row 1 |
| `pillar-growth.webp` | Home, expertise row 2 |
| `pillar-support.webp` | Home, expertise row 3 |
| `hours-your-time.webp` | Home hours section, "Your time" card (replaces the London photo) |
| `about-workspace.webp` | About hero |
| `industries.webp` | Industries hero |

A server component checks at build time whether the file exists. If it does, it renders the picture; if not, a navy placeholder block with the brand tick. Drop the file in and redeploy: no code change.

## 7. Video

Pexels, "Close-up of Hands Typing on Laptop Keyboard" by Tech Box Hindi, https://www.pexels.com/video/close-up-of-hands-typing-on-laptop-keyboard-31183719/ (Pexels licence: free for commercial use, no attribution required). Hands and a laptop only, no faces, so it can't be mistaken for our team.

- `public/video/hero-typing.mp4`: 1280×720, 25 fps, H.264, no audio, faststart, about 0.6 MB.
- `public/video/hero-typing-poster.webp`: poster frame.
- `muted autoPlay loop playsInline preload="none"`; only attached on screens 768px and wider; reduced motion shows the poster only.

## 8. Checks

`npm run test:contact`, `npm run build`, `npm run lint`, `npx prettier --check .`; every page at 1440, 768 and 390 px; dark colour-scheme emulation (the site has no theme switch, so it should look the same); reduced motion; no £ shown; internal links; grep for "UK".

## Update, 16 Dec 2026: call-led, worldwide, people in pictures

- **Positioning** follows the Touchstone BPO model at our size: a remote outsourcing partner for websites, sales and daily operations, organised by service and by industry.
- **No quotes or plans.** Scope, people and price are agreed on a free consultation, then confirmed in writing. The main button everywhere is "Book a free consultation" (Cal.com); the second is "Send us a message" (`site.contactUrl`, the old `quoteUrl`).
- **Location** appears only in the footer ("Based in Islamabad, Pakistan, working with businesses worldwide"). The example task board, the Karachi clock, photo and timeline row are gone. Hours show on the visitor's clock and in UK time.
- **Industries** on the home page are six photo cards with a service label. The Industries page shows a picture on every card.
- **Pictures** now show people (see `Taskkeeper_Image_Prompts.md`, 16 images): studio cut-outs with line icons for the service rows, and real scenes for the industries.
