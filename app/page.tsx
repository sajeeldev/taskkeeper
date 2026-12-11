import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import LiveBoard from "@/components/LiveBoard";
import Logo from "@/components/Logo";
import ScrollWords from "@/components/ScrollWords";
import ServiceBento from "@/components/ServiceBento";
import PlanBuilder from "@/components/PlanBuilder";
import Steps from "@/components/Steps";
import HoursTimeline from "@/components/HoursTimeline";
import PricingPlans from "@/components/PricingPlans";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import { LiveDot, LiveShortStatus, LiveStatus, LiveTime } from "@/components/Clock";
import { Arrow, Tick, TickBox } from "@/components/icons";
import { facts, youKeep, weTake } from "@/content/home";
import { faq } from "@/content/faq";
import { startingPrices } from "@/content/pricing";
import { site } from "@/content/site";
import styles from "./page.module.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const priceLine = startingPrices.filter((p) => p.home);

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className={`dark ${styles.hero}`} data-theme="dark" data-hero aria-labelledby="h1">
        <div className={`wrap ${styles.heroC}`}>
          <p className={styles.pill} data-rv>
            <LiveDot />
            <span>
              <LiveShortStatus />
              <span className={styles.pt}>
                {" "}
                ·{" "}
                <b>
                  <LiveTime zone="uk" />
                </b>{" "}
                in London
              </span>
            </span>
          </p>
          <h1 id="h1" data-rv style={d(1)}>
            <span>Your Task.</span>
            <span>
              <em>Our Support.</em>
            </span>
          </h1>
          <p className={styles.sub} data-rv style={d(2)}>
            <b>{site.kind} for UK businesses.</b> From professional websites to sales outsourcing
            and virtual assistance, we help you simplify operations, win new opportunities and grow
            with confidence.
          </p>
          <div className="cta-row" data-rv style={d(3)}>
            <Link className="btn btn-go" href={site.quoteUrl}>
              Get a free quote <Arrow />
            </Link>
            <a className="btn btn-ghost" href="#services">
              Explore our services
            </a>
          </div>
          <p className={styles.terms} data-rv style={d(4)}>
            {["One point of contact", "UK business hours", "Reply within one working day"].map(
              (t) => (
                <span key={t}>
                  <Tick />
                  {t}
                </span>
              ),
            )}
          </p>
        </div>
        <div className={styles.stage} data-rv style={d(4)}>
          <LiveBoard />
        </div>
      </section>

      {/* Facts strip */}
      <div className={`dark ${styles.strip}`} data-theme="dark">
        <ul className={styles.track} aria-label="What every client gets">
          {[...facts, ...facts].map((f, i) => (
            <li key={i} aria-hidden={i >= facts.length || undefined}>
              <Logo />
              {f}
            </li>
          ))}
        </ul>
      </div>

      {/* Handover */}
      <section className="sec" data-theme="light" aria-labelledby="hand-h">
        <div className="wrap">
          <div className={styles.handTop}>
            <h2 id="hand-h" data-rv>
              Less admin. <em>More business.</em>
            </h2>
            <ScrollWords
              className={styles.say}
              text="Whether you need a professional website, qualified leads, booked meetings or reliable admin support, hand it to us. We work your office hours, so you can run the business."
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
            Built for UK small and growing businesses. No enterprise minimums, no long contracts,
            and one partner from the first call to the follow-up.
          </p>
        </div>
      </section>

      {/* Services */}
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
          <ServiceBento />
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

      {/* How it works */}
      <section className="sec" id="how" data-theme="light" aria-labelledby="how-h">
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

      {/* Hours */}
      <section className="sec dark" id="hours" data-theme="dark" aria-labelledby="hours-h">
        <div className="wrap">
          <div className={styles.hTop}>
            <div>
              <h2 id="hours-h" data-rv>
                Your hours. <em>Our working day.</em>
              </h2>
              <p className="lead" data-rv style={d(1)}>
                Our team works Monday to Friday, 9am to 5pm UK time, delivering remotely from
                Pakistan. There it’s afternoon to evening, so there are no night shifts, and the
                people on your account stay sharp, and stay with you.
              </p>
              <p className={styles.status} data-rv style={d(2)} aria-live="polite">
                <LiveStatus />
              </p>
            </div>
            <div className={styles.pics}>
              <figure className={styles.ph} data-rv>
                <Image
                  src="/images/london.webp"
                  width={1200}
                  height={900}
                  sizes="(max-width: 1020px) 50vw, 300px"
                  alt="The City of London skyline on a clear day"
                  style={{ objectPosition: "55% 50%" }}
                />
                <span className={styles.who}>Your office</span>
                <figcaption>
                  <span className={styles.city}>London</span>
                  <span className={styles.t}>
                    <LiveTime zone="uk" />
                  </span>
                </figcaption>
              </figure>
              <figure className={styles.ph} data-rv style={d(1)}>
                <Image
                  src="/images/karachi.webp"
                  width={640}
                  height={688}
                  sizes="(max-width: 1020px) 50vw, 300px"
                  alt="The Karachi skyline seen from above"
                />
                <span className={styles.who}>Our desks</span>
                <figcaption>
                  <span className={styles.city}>{site.team.city}</span>
                  <span className={styles.t}>
                    <LiveTime zone="team" />
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
          <HoursTimeline />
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
