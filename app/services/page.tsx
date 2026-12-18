import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ServiceBento from "@/components/ServiceBento";
import Steps from "@/components/Steps";
import Cta from "@/components/Cta";
import { Arrow } from "@/components/icons";
import { servicesPage as c } from "@/content/pages";
import { services } from "@/content/services";
import { site } from "@/content/site";
import styles from "@/app/inner.module.css";

export const metadata: Metadata = {
  title: { absolute: c.title },
  description: c.description,
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <PageHero h1={c.h1} sub={c.sub}>
        <div className="cta-row">
          <a className="btn btn-go" href={site.bookingUrl}>
            Book a free workflow review <Arrow />
          </a>
          <Link className="btn btn-ghost" href="/#plan">
            Not sure? Build your plan
          </Link>
        </div>
      </PageHero>

      <section className={`sec ${styles.soft}`} data-theme="light" aria-labelledby="all-h">
        <div className="wrap">
          <h2 id="all-h" className={styles.sr}>
            All services
          </h2>
          <ServiceBento />
        </div>
      </section>

      <section className="sec" data-theme="light" aria-labelledby="start-h">
        <div className="wrap">
          <h2 id="start-h" className={styles.h2s} data-rv>
            Not sure <em>where to start?</em>
          </h2>
          <ul className={styles.values}>
            {c.start.map((x, i) => (
              <li key={x.title} data-rv style={{ "--d": i } as React.CSSProperties}>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
                <p className={styles.links}>
                  {x.services.map((slug) => (
                    <Link key={slug} href={`/services/${slug}`}>
                      {services.find((s) => s.slug === slug)?.name}
                    </Link>
                  ))}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`sec ${styles.soft}`} data-theme="light" aria-labelledby="how-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="how-h" data-rv>
              How it <em>works</em>
            </h2>
            <p className="lead" data-rv style={{ "--d": 1 } as React.CSSProperties}>
              Every service starts the same way: we look at how the work is done before we take it
              on. <Link href="/how-it-works">More on how we work</Link>.
            </p>
          </div>
          <Steps />
        </div>
      </section>

      <Cta />
    </>
  );
}
