import type { Metadata } from "next";
import Link from "next/link";
import HeroVideo from "@/components/HeroVideo";
import Photo from "@/components/Photo";
import ScrollWords from "@/components/ScrollWords";
import PlanBuilder from "@/components/PlanBuilder";
import Steps from "@/components/Steps";
import PricingPlans from "@/components/PricingPlans";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import { LiveDot, LiveShortStatus } from "@/components/Clock";
import { Arrow, Tick, TickBox } from "@/components/icons";
import { commitments, why, youKeep, weTake, together } from "@/content/home";
import { industries } from "@/content/pages";
import { faq } from "@/content/faq";
import { startingPrices } from "@/content/pricing";
import { pillars, servicesIn } from "@/content/services";
import { site } from "@/content/site";
import styles from "./page.module.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const priceLine = startingPrices.filter((p) => p.home);

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

const featured = industries.list.filter((x) => x.featured);

/** Alt text for the pillar pictures (public/images/pillar-<id>.webp, see docs/Taskkeeper_Image_Prompts.md). */
const pillarAlt = {
  presence: "A smiling web designer holding a laptop that shows a business website",
  growth: "A smiling sales professional in a headset, pointing to the side",
  support: "A friendly assistant in a headset working at a laptop",
};

export default function Home() {
  return (
    <>
      {/* Hero: background clip under a navy scrim, text left, the honest "why" card right. */}
      <section className={`dark ${styles.hero}`} data-theme="dark" data-hero aria-labelledby="h1">
        <div className={styles.media} aria-hidden="true">
          <HeroVideo src="/video/hero-typing.mp4" poster="/video/hero-typing-poster.webp" />
        </div>
        <div className={`wrap ${styles.heroGrid}`}>
          <div>
            <h1 id="h1" data-rv>
              <span>Your Task.</span>
              <span>
                <em>Our Support.</em>
              </span>
            </h1>
            <p className={styles.sub} data-rv style={d(1)}>
              <b>Your remote team for websites, sales and day-to-day operations.</b> We build your
              online presence, fill your pipeline and run the admin and customer support, so you can
              scale without growing your overheads.
            </p>
            <div className="cta-row" data-rv style={d(2)}>
              <a className="btn btn-go" href={site.bookingUrl}>
                Book a free consultation <Arrow />
              </a>
              <a className="btn btn-ghost" href="#services">
                Explore our services
              </a>
            </div>
            <p className={styles.live} data-rv style={d(3)}>
              <LiveDot />
              <span>
                <LiveShortStatus /> · Working with businesses worldwide
              </span>
            </p>
          </div>
          <div className={styles.why} data-rv style={d(2)}>
            <h2>Why Taskkeeper</h2>
            <ul>
              {why.map((x) => (
                <li key={x}>
                  <Tick />
                  {x}
                </li>
              ))}
            </ul>
            <a className={styles.whyLink} href={site.bookingUrl}>
              Book a free consultation <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* Commitments: what a client can count on (in place of company statistics) */}
      <section className={`sec ${styles.promise}`} data-theme="light" aria-labelledby="promise-h">
        <div className="wrap">
          <h2 id="promise-h" data-rv>
            What you can <em>count on</em>
          </h2>
          <ul className={styles.promises}>
            {commitments.map((c, i) => (
              <li key={c.title} data-rv style={d(i)}>
                <b>{c.big}</b>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Handover */}
      <section className="sec" data-theme="light" aria-labelledby="hand-h">
        <div className="wrap">
          <div className={styles.handTop}>
            <h2 id="hand-h" data-rv>
              Less admin. <em>More business.</em>
            </h2>
            <ScrollWords
              className={styles.say}
              text="Need a website, qualified leads, booked meetings or reliable admin support? Hand it to us, and get back to running the business."
            />
          </div>
          <div className={styles.swap}>
            <div className={styles.keep} data-rv>
              <h3>You keep</h3>
              <ul>
                {youKeep.map((x) => (
                  <li key={x}>
                    <span className={styles.ring} />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.handArrow} data-rv style={d(1)}>
              <i>
                <Arrow />
              </i>
              Handed over
            </div>
            {/* Reveal's .in class ticks the items off one by one (CSS only). */}
            <div className={styles.take} data-rv style={d(2)}>
              <h3>We take on</h3>
              <ul>
                {weTake.map((x, i) => (
                  <li key={x} style={{ "--i": i } as React.CSSProperties}>
                    <TickBox />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className={styles.note} data-rv>
            Built for small and growing businesses, wherever they are. No enterprise minimums, no
            long contracts, and one partner from the first call to the follow-up.
          </p>
        </div>
      </section>

      {/* Expertise: one row per pillar, picture and text alternating */}
      <section
        className={`sec ${styles.svc}`}
        id="services"
        data-theme="light"
        aria-labelledby="svc-h"
      >
        <div className="wrap">
          <div className="sec-head">
            <h2 id="svc-h" data-rv>
              Three needs. <em>One&nbsp;partner.</em>
            </h2>
            <p className="lead" data-rv style={d(1)}>
              Build your online presence, generate new opportunities and get reliable support for
              the daily work. Use one service, or combine them with one point of contact.
            </p>
          </div>
          <div className={styles.rows}>
            {pillars.map((p) => (
              <article key={p.id} className={styles.row} aria-labelledby={`p-${p.id}`}>
                <div className={styles.rowPic} data-rv>
                  <Photo
                    src={`/images/pillar-${p.id}.webp`}
                    alt={pillarAlt[p.id]}
                    width={1200}
                    height={900}
                    sizes="(max-width: 1020px) 100vw, 600px"
                  />
                </div>
                <div className={styles.rowText} data-rv style={d(1)}>
                  <h3 id={`p-${p.id}`}>{p.name}</h3>
                  <p>{p.text}</p>
                  <ul>
                    {servicesIn(p.id).map((s) => (
                      <li key={s.slug}>
                        <Link href={`/services/${s.slug}`}>
                          <Tick />
                          <span>
                            <b>{s.name}</b>
                            {s.line}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <p className={styles.more} data-rv>
            <Link className="btn btn-ink" href="/services">
              See all services <Arrow />
            </Link>
          </p>
        </div>
      </section>

      {/* Plan builder */}
      <section
        className={`sec dark ${styles.pick}`}
        id="plan"
        data-theme="dark"
        aria-labelledby="plan-h"
      >
        <div className="wrap">
          <PlanBuilder>
            <h2 id="plan-h" data-rv>
              What’s on <em>your list?</em>
            </h2>
            <p className={`lead ${styles.pickLead}`} data-rv style={d(1)}>
              Pick what you need help with. We’ll match it to the right services and show what
              happens next.
            </p>
          </PlanBuilder>
        </div>
      </section>

      {/* Industries */}
      <section className="sec" data-theme="light" aria-labelledby="ind-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="ind-h" data-rv>
              Support that fits <em>your industry</em>
            </h2>
            <p className="lead" data-rv style={d(1)}>
              We work where outsourcing helps most: businesses that need more leads, faster replies
              and less admin. Here’s what we take on in each.
            </p>
          </div>
          <ul className={styles.indCards}>
            {featured.map((x, i) => (
              <li key={x.slug} data-rv style={d(i % 3)}>
                <div className={styles.indPic}>
                  <Photo
                    src={`/images/industry-${x.slug}.webp`}
                    alt={x.alt}
                    width={1200}
                    height={800}
                    sizes="(max-width: 600px) 100vw, (max-width: 1020px) 50vw, 400px"
                  />
                  <span className={styles.tag}>{x.tag}</span>
                </div>
                <h3>{x.name}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ul>
          <p className={styles.more} data-rv>
            <Link className="btn btn-ink" href="/industries">
              See every industry we support <Arrow />
            </Link>
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className={`sec ${styles.how}`} id="how" data-theme="light" aria-labelledby="how-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="how-h" data-rv>
              From first message <em>to finished work</em>
            </h2>
            <p className="lead" data-rv style={d(1)}>
              Four simple stages, for a one-off website or ongoing support. You always know which
              stage you’re in, and who to talk to.
            </p>
          </div>
          <Steps />
        </div>
      </section>

      {/* Working together: how a remote team fits into the client's week */}
      <section className="sec dark" id="together" data-theme="dark" aria-labelledby="tog-h">
        <div className={`wrap ${styles.hTop}`}>
          <div className={styles.ph} data-rv>
            <Photo
              src="/images/hours-your-time.webp"
              alt="A business owner on a video call with their remote assistant"
              width={960}
              height={1200}
              sizes="(max-width: 1020px) 100vw, 560px"
            />
          </div>
          <div>
            <h2 id="tog-h" data-rv>
              Wherever you are. <em>One team.</em>
            </h2>
            <p className="lead" data-rv style={d(1)}>
              We work remotely with businesses around the world and keep it simple: you always know
              who to ask, where the work is and what happens next.
            </p>
            <ul className={styles.ways}>
              {together.map((x, i) => (
                <li key={x.title} data-rv style={d(i + 1)}>
                  <Tick />
                  <div>
                    <h3>{x.title}</h3>
                    <p>{x.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className={styles.status} data-rv style={d(5)}>
              <LiveDot />
              <span>
                <LiveShortStatus />
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Pricing (hidden while site.showPricing is false) */}
      {site.showPricing && (
        <section className="sec" id="pricing" data-theme="light" aria-labelledby="price-h">
          <div className="wrap">
            <div className="sec-head">
              <h2 id="price-h" data-rv>
                Clear, simple <em>pricing</em>
              </h2>
              <p className="lead" data-rv style={d(1)}>
                Monthly plans for ongoing support, with no long contracts or hidden fees. Projects
                have clear starting prices.
              </p>
            </div>
            <PricingPlans />
            <p className={styles.from} data-rv>
              {priceLine.map((p) => (
                <span key={p.name}>
                  {p.home} from <b>{p.price}</b>
                  {p.unit}
                </span>
              ))}
              <Link href="/pricing">
                See all starting prices <Arrow />
              </Link>
            </p>
          </div>
        </section>
      )}

      <Faq items={faq} />
      <Cta />
    </>
  );
}
