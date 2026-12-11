import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Cta from "@/components/Cta";
import { Arrow } from "@/components/icons";
import { industries as c } from "@/content/pages";
import { services } from "@/content/services";
import { site } from "@/content/site";
import styles from "@/app/inner.module.css";

export const metadata: Metadata = {
  title: { absolute: c.title },
  description: c.description,
  alternates: { canonical: "/industries" },
};

const name = (slug: string) => services.find((s) => s.slug === slug)!.name;

export default function Industries() {
  return (
    <>
      <PageHero h1={c.h1} sub={c.sub}>
        <div className="cta-row">
          <Link className="btn btn-go" href={site.quoteUrl}>
            Get a free quote <Arrow />
          </Link>
          <a className="btn btn-ghost" href={site.bookingUrl}>
            Book a free call
          </a>
        </div>
      </PageHero>

      <section className={`sec ${styles.soft}`} data-theme="light" aria-labelledby="ind-h">
        <div className="wrap">
          <h2 id="ind-h" className={styles.h2s} data-rv>
            Industries we <em>support</em>
          </h2>
          <ul className={styles.inds}>
            {c.list.map((x, i) => (
              <li key={x.name} data-rv style={{ "--d": i % 3 } as React.CSSProperties}>
                <h3>{x.name}</h3>
                <p>{x.text}</p>
                <ul aria-label={`Services for ${x.name}`}>
                  {x.services.map((slug) => (
                    <li key={slug}>
                      <Link href={`/services/${slug}`}>{name(slug)}</Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className={`${styles.card} ${styles.indNote}`} data-rv>
            {c.note}
          </p>
        </div>
      </section>

      <Cta />
    </>
  );
}
