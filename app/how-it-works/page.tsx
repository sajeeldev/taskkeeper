import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Steps from "@/components/Steps";
import Cta from "@/components/Cta";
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
          <a className="btn btn-go" href={site.bookingUrl}>
            Book a free workflow review <Arrow />
          </a>
          <Link className="btn btn-ghost" href={site.contactUrl}>
            Send us a message
          </Link>
        </div>
      </PageHero>

      <section className="sec" data-theme="light" aria-labelledby="steps-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="steps-h" data-rv>
              From first message <em>to finished work</em>
            </h2>
            <p className="lead" data-rv style={d(1)}>
              Four stages, for a one-off website or ongoing support. You always know which one
              you’re in, and who to talk to.
            </p>
          </div>
          <Steps items={c.steps} />
        </div>
      </section>

      <section className={`sec ${styles.soft}`} data-theme="light" aria-labelledby="month-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="month-h" data-rv>
              Your first <em>month</em>
            </h2>
            <p className="lead" data-rv style={d(1)}>
              The usual timings for ongoing support. We agree the exact plan with you on the call.
            </p>
          </div>
          <ul className={styles.values}>
            {c.firstMonth.map((x, i) => (
              <li key={x.title} data-rv style={d(i)}>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" data-theme="light" aria-labelledby="deal-h">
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
