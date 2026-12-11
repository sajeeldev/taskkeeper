import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Steps from "@/components/Steps";
import HoursTimeline from "@/components/HoursTimeline";
import Cta from "@/components/Cta";
import { LiveStatus } from "@/components/Clock";
import { Arrow, Tick } from "@/components/icons";
import { howItWorks as c } from "@/content/pages";
import { site } from "@/content/site";
import styles from "@/app/inner.module.css";

export const metadata: Metadata = {
  title: { absolute: c.title },
  description: c.description,
  alternates: { canonical: "/how-it-works" },
};

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

export default function HowItWorks() {
  return (
    <>
      <PageHero h1={c.h1} sub={c.sub}>
        <div className="cta-row">
          <Link className="btn btn-go" href={site.quoteUrl}>
            Get a free quote <Arrow />
          </Link>
          <a className="btn btn-ghost" href={site.bookingUrl}>
            Book a free 15-minute call
          </a>
        </div>
      </PageHero>

      <section className="sec" data-theme="light" aria-labelledby="steps-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="steps-h" data-rv>
              From first message <em>to finished work</em>
            </h2>
            <p className="lead" data-rv style={d(1)}>
              Four stages. You always know which one you’re in, and who to talk to.
            </p>
          </div>
          <Steps items={c.steps} />
        </div>
      </section>

      <section className="sec dark" data-theme="dark" aria-labelledby="hours-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="hours-h" data-rv>
              Your hours. <em>Our working day.</em>
            </h2>
            <div data-rv style={d(1)}>
              <p className="lead">
                We work {site.hours.label} time. In {site.team.country} that’s afternoon to evening,
                so there are no night shifts.
              </p>
              <p className={styles.status} aria-live="polite">
                <LiveStatus />
              </p>
            </div>
          </div>
          <HoursTimeline />
        </div>
      </section>

      <section className={`sec ${styles.soft}`} data-theme="light" aria-labelledby="deal-h">
        <div className="wrap">
          <h2 id="deal-h" className={styles.h2s} data-rv>
            What to <em>expect</em>
          </h2>
          <div className={styles.cols}>
            <div className={styles.card} data-rv>
              <h3>What you can expect from us</h3>
              <ul className={styles.ticks}>
                {c.expect.map((x) => (
                  <li key={x}>
                    <Tick />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.card} data-rv style={d(1)}>
              <h3>What we’ll need from you</h3>
              <ul className={styles.ticks}>
                {c.need.map((x) => (
                  <li key={x}>
                    <Tick />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
