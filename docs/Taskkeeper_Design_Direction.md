# Taskkeeper: Design Direction (v3, "The live board")

_5 December 2026 · Homepage design: [modern/index.html](modern/index.html) · Earlier versions are kept for comparison: [premium/](premium/index.html) (v2) and [style-board/](style-board/index.html) (v1)._

## 1. What the 2026 research showed

| Pattern | What it means for Taskkeeper |
|---|---|
| **Dark-first pages with one bright accent.** About 60% of new SaaS and AI landing pages in 2026 use a dark palette (Landdding, 2,776 sites). Gradients appear on one element only. | Near-black navy hero and key sections, with tick green as the single accent. |
| **Show the product, don't describe it.** The best sites lead with a live demo or interface (Linear, Attio, incident.io, Prime UI). Static dashboard screenshots are declining. | The hero is a live task board where work visibly moves from "handed over" to "done". |
| **Personalisation.** Pages adapt to the visitor. Athena, the closest modern competitor (outsourced assistants), opens with "What best describes your role?". | A "What's on your list?" plan builder: pick tasks, see the matching services and next steps. |
| **Bento grids** are the most widely adopted layout of 2026. | The five services sit in a bento grid, each card with a small example of the real output. |
| **Typography as the differentiator.** Large display type, custom sans faces, and serif italics for contrast (Granola, Basalt, Athena). Plain Inter everywhere now reads as interchangeable. | Geist (sans) for everything, with Instrument Serif italic for the second half of each headline. |
| **Purposeful motion.** One or two tuned effects, not everything animated. Reduced motion respected. | The board tilts flat as you scroll, text lights up word by word, and the steps fill in. Nothing loops except the board and the facts strip. |

## 2. The direction

**The page works like Taskkeeper's own task board.** Every section shows a task being taken off the client's plate: the hero board ticks tasks off live, the handover section moves items from "You keep" to "We take on", the services show real output (a pipeline report, a lead list, a booked calendar, a resolved ticket, an empty inbox), and the timeline proves our working day sits inside UK office hours.

**The checkbox from the logo is the main graphic.** Green ticks appear on the board, the handover list, the plan builder, the steps and the pricing lists.

## 3. Colour

| Name | Hex | Use |
|---|---|---|
| **Night** | `#060A16` | Hero, plan builder, hours, call to action, footer |
| **Night card** | `#121B36` | Board cards, dark surfaces |
| **Logo navy** | `#012B7D` | The logo box on light grounds (sampled from the logo, `design/brand/taskkeeper-logo-source.jpg`) |
| **Electric blue** | `#1F5BFF` | Glows, London timeline (a brighter take on brand blue `#1747C9`, which is used for links on light grounds) |
| **Tick green** | `#03B837` / `#3EE07F` | Logo tick, buttons, ticks; the brighter `#3EE07F` for "Our Support." and the Karachi timeline |
| **Ink** | `#0A1022` | Text on light sections |
| **Muted** | `#55607A` | Secondary text only |
| **Soft** | `#F4F6FB` | Services and FAQ backgrounds |
| **White** | `#FFFFFF` | Light sections and cards |

**Rules:** text on green is near-black (`#03150A` on `#03B837` is 7:1). On dark grounds the logo box turns white (`--logo-box` in `globals.css`).

**Updated 12 Dec 2026 for the new logo.** The blueprint's suggested palette (navy `#101B35`, blue `#2463EB`, green `#16A36A`, grey `#F4F7FB`) was reconciled with the logo rather than adopted: the logo's own navy and green replace the old blue box and `#22B45E`, headings stay ink `#0A1022` (close to the blueprint navy), links keep `#1747C9`, and soft grey is now `#F4F7FB`. No third blue was added. Glows are soft radial light behind the hero, plan builder and final call to action, never on text blocks. Gradients appear only on the "Our Support." text, the featured price card border, and the timeline bars.

## 4. Typography

- **Geist** (Vercel's free typeface, on Google Fonts), weights 400, 500 and 600, for headings, body and UI.
- **Instrument Serif Italic** (free, Google Fonts) for the second half of each headline: *Our Support.*, *More business.*, *One partner.*, *off your list.*

| Role | Size | Notes |
|---|---|---|
| Hero | 50px → 120px | Weight 600, letter spacing −0.055em |
| Section heading | 37px → 70px | Weight 600, −0.045em, always 2 lines or fewer |
| Lead | 18px → 21px | Muted colour |
| Body | 17px | Line height 1.55 |
| UI and small | 12px → 15px | Board cards, chips, captions |

## 5. Layout and components

- **Content width** 1,240px, with 20–40px side padding.
- **Rounded everything:** 28px on large cards, 20px on medium, pill-shaped buttons and chips. This echoes the rounded checkbox.
- **Floating glass navigation** that switches between dark and light glass to match the section underneath.
- **Buttons:** green pill (main action), dark-glass ghost pill (second action) and outline pill (on light sections).
- **Example labels:** every illustrative interface carries a small "Example" chip, so sample data is never mistaken for real client results.

## 6. Section by section

| Section | What it does |
|---|---|
| **Hero** (dark) | Live status pill ("Team online now" or "Back at 9am UK time on Monday", plus London time), "Your Task. *Our Support.*", the description, two buttons, three terms (monthly rolling, 30 days' notice, start within two weeks). Below it, the live board. |
| **Facts strip** | A slow-moving line of what every client gets: UK hours, one point of contact, NDAs, UK GDPR, weekly reports. |
| **Less admin. *More business.*** | The statement lights up word by word as you scroll. "You keep" (6 items) hands over to "We take on" (6 items that tick themselves). |
| **Five services. *One partner.*** | Bento grid. Each service card has a description, 4 task chips and an example of its output. |
| **What's on *your list?*** (dark) | Plan builder: 10 task chips. The result card lists the matching services and prices, hours, contact, reports and start date, and its button opens an email with the chosen services in the subject line. |
| **From first call *to first report*** | 4 step cards on a progress line that fills as you scroll. |
| **Your hours. *Our working day.*** (dark) | Colour photos of London and Karachi with live times, plus a 24-hour timeline showing the UK 9–5 next to the same hours in Karachi, with a live "Now" marker. |
| **Simple monthly *pricing*** | 3 plans. Sales & Lead Generation is the dark featured card. "Every plan includes" row below. |
| **Questions, *answered*** | 6 FAQs in an accordion, beside a "Still deciding?" call card. |
| **Take something *off your list.*** (dark) | Final call to action with email, phone and hours. |
| **Footer** | Brand, links, live clock, giant faded "Taskkeeper" wordmark, credits. |

## 7. Interaction and motion

- **Live board:** every 2.6 seconds a task ticks to done and a new one arrives. It pauses when off screen or in a background tab.
- **Live clock:** London and Karachi time, open or closed status, and the timeline marker update every 20 seconds. The Karachi offset adjusts automatically for UK summer time.
- **Scroll effects:** the board tilts flat, the statement lights up, the steps line fills, and cards fade up into place.
- **Small touches:** service cards lift on hover, the inbox counts down to 0, pipeline bars grow, and FAQ plus signs turn into minus signs.
- **Accessibility:** everything stops for "reduce motion", the page reads fully without scripts, buttons report their pressed state, and the FAQ uses native disclosure.

## 8. Imagery

- **The interface fragments are the main pictures:** the board, pipeline report, lead list, calendar, support chat and inbox, all built in HTML with sample data.
- **Two colour photos:** "City of London skyline 27.12.2019" by QuintusPetillius (CC BY-SA 4.0) and "Karachi Skyline" by Ktownboy103 (CC0), both via Wikimedia Commons and credited in the footer.
- **Later:** real photos of the team at work would beat any stock photo. Swap Karachi for the team's actual city if it's different.

## 9. What to avoid

- Archival or greyscale photos (the reason v1 and v2 felt dated)
- Stock photos of people in headsets
- Invented proof: client logos, testimonials, ratings or results presented as real
- More than one accent colour on a section
- Animation that blocks reading or loops on text

## 10. Open items

1. Prices (£[X]/hour), the UK phone number, and the registered company name, number and address.
2. Confirm the sample terms: 30 days' notice and a start within two weeks.
3. Confirm the team's city for the photo.
4. Decide whether a real client portal or board exists. If it does, the hero should show it.

## Sources

- [Landdding: The State of Landing Pages 2026](https://landdding.com/state-of-landing-pages-2026)
- [Merge: Best SaaS websites 2026](https://merge.rocks/blog/best-saas-websites-2026-when-it-comes-to-design-and-what-to-copy)
- [Hon Tran: Best award-winning websites 2026](https://www.hontran.dev/blog/best-award-winning-websites-2026)
- [Moburst: Landing page design trends 2026](https://www.moburst.com/blog/landing-page-design-trends-2026/)
- [involve.me: 15 landing page trends for 2026](https://www.involve.me/blog/landing-page-trends)
- [Awwwards: Sites of the Day](https://www.awwwards.com/websites/sites_of_the_day/)
- Live sites reviewed: [Linear](https://linear.app/), [Attio](https://attio.com/), [Granola](https://www.granola.ai/), [incident.io](https://incident.io/), [Athena](https://www.athena.com/), [Basalt](https://getbasalt.ai/)
