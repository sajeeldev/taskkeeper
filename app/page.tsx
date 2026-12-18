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
import {
  commitments,
  costCompare,
  method,
  promise,
  why,
  youKeep,
  weTake,
  together,
} from "@/content/home";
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
              <b>Spend less running your business, and get the work done faster.</b> We simplify how
              the work is done, automate what repeats, and our remote team handles the rest: your
              website, your leads and sales follow-up, your inbox and your customers.
            </p>
            <div className="cta-row" data-rv style={d(2)}>
              <a className="btn btn-go" href={site.bookingUrl}>
                Book a free workflow review <Arrow />
              </a>
              <a className="btn btn-ghost" href="#method">
                See how it works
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
                <li key={x.title}>
                  <Tick />
                  <span>
                    <b>{x.title}</b>
                    {x.text}
                  </span>
                </li>
              ))}
            </ul>
            <p className={styles.promiseLine}>
              <b>Our promise:</b> {promise}
            </p>
            <a className={styles.whyLink} href={site.bookingUrl}>
              Book a free workflow review <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* Where your money goes: the hidden costs of hiring, then what a client can count on (no statistics) */}
      <section className={`sec ${styles.promise}`} data-theme="light" aria-labelledby="promise-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="promise-h" data-rv>
              Hiring for it, <em>or handing it over</em>
            </h2>
            <p className="lead" data-rv style={d(1)}>
              A new hire costs more than their salary. Here’s what changes when the work comes to
              us.
            </p>
          </div>
          <table className={styles.compare} data-rv>
            <thead>
              <tr>
                <th scope="col">Hiring in-house</th>
                <th scope="col">With Taskkeeper</th>
              </tr>
            </thead>
            <tbody>
              {costCompare.map((r) => (
                <tr key={r.inHouse}>
                  <td>{r.inHouse}</td>
                  <td>
                    <Tick />
                    {r.withUs}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
              text="Hand us the work that fills your week but doesn’t need you. You keep the decisions, the relationships and your evenings."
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
              Use one service or several. Either way you get one point of contact, one plan and one
              monthly report, instead of a handful of freelancers to manage.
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
              Tick the jobs taking up your week. We’ll show which service covers each one, and what
              we’d look at first on a free workflow review.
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
              The work that slows a business down looks different in every sector. Here’s what we
              usually take on.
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

      {/* The method behind every service: review, simplify, automate, run */}
      <section
        className={`sec ${styles.how}`}
        id="method"
        data-theme="light"
        aria-labelledby="how-h"
      >
        <div className="wrap">
          <div className="sec-head">
            <h2 id="how-h" data-rv>
              How we make the work <em>faster</em>
            </h2>
            <p className="lead" data-rv style={d(1)}>
              Before we take anything on, we look at how it’s done. Often the quickest saving is a
              step nobody needs.
            </p>
          </div>
          <Steps items={method} />
          <p className={styles.more} data-rv>
            <Link className="btn btn-ink" href="/how-it-works">
              How getting started works <Arrow />
            </Link>
          </p>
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
