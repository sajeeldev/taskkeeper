import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { ServiceViz } from "@/components/ServiceBento";
import Steps from "@/components/Steps";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import JsonLd from "@/components/JsonLd";
import { Arrow, Tick } from "@/components/icons";
import { services } from "@/content/services";
import { cheaper } from "@/content/faq";
import { site } from "@/content/site";
import styles from "@/app/inner.module.css";

// Only the slugs in content/services.ts exist; anything else is the 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const s = services.find((x) => x.slug === slug);
  return s
    ? {
        title: { absolute: s.page.title },
        description: s.page.description,
        alternates: { canonical: `/services/${s.slug}` },
      }
    : {};
}

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const p = s.page;

  const form = `${site.contactUrl}?service=${s.slug}`;

  // Section order follows the content blueprint: overview, problems, included, features, process, FAQ, call to action.
  return (
    <>
      <PageHero
        h1={p.h1}
        sub={p.sub}
        eyebrow={
          <>
            <Link href="/services">Services</Link> / {s.name}
          </>
        }
        aside={<ServiceViz slug={s.slug} />}
      >
        <div className="cta-row">
          <Link className="btn btn-go" href={form}>
            {p.cta} <Arrow />
          </Link>
          <a className="btn btn-ghost" href={site.bookingUrl}>
            Book a free workflow review
          </a>
        </div>
      </PageHero>

      <section className="sec" data-theme="light" aria-labelledby="ov-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="ov-h" data-rv>
              Service <em>overview</em>
            </h2>
            <p className="lead" data-rv style={d(1)}>
              {p.overview}
            </p>
          </div>
          <h3 className={styles.kicker} data-rv>
            Problems we solve
          </h3>
          <ul className={styles.probs}>
            {p.problems.map((x, i) => (
              <li key={x} data-rv style={d(i)}>
                {x}
              </li>
            ))}
          </ul>
          <h3 className={`${styles.kicker} ${styles.kickerGap}`} data-rv>
            Where the saving comes from
          </h3>
          <ul className={`${styles.probs} ${styles.saves}`}>
            {p.saves.map((x, i) => (
              <li key={x} data-rv style={d(i)}>
                <Tick />
                {x}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`sec ${styles.soft}`} data-theme="light" aria-labelledby="inc-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="inc-h" data-rv>
              What’s <em>included</em>
            </h2>
            <p className="lead" data-rv style={d(1)}>
              {s.short}
            </p>
          </div>
          {/* Website-type services also list their features, side by side with what's offered. */}
          <div className={p.features ? styles.cols : undefined}>
            <div className={styles.card} data-rv>
              {p.features && <h3>What we offer</h3>}
              <ul className={`${styles.ticks} ${p.features ? "" : styles.ticks3}`}>
                {p.included.map((x) => (
                  <li key={x}>
                    <Tick />
                    {x}
                  </li>
                ))}
              </ul>
              {site.showPricing ? (
                <p className={styles.note}>
                  {p.note && <>{p.note} </>}
                  Price: <b>{s.price}</b>. <Link href="/pricing">See pricing</Link>
                </p>
              ) : (
                p.note && <p className={styles.note}>{p.note}</p>
              )}
            </div>
            {p.features && (
              <div className={styles.card} data-rv style={d(1)}>
                <h3>Features and benefits</h3>
                <ul className={styles.ticks}>
                  {p.features.map((x) => (
                    <li key={x}>
                      <Tick />
                      {x}
                    </li>
                  ))}
                </ul>
                {p.tech && (
                  <p className={styles.note}>
                    Platforms and tools: <b>{p.tech.join(", ")}</b>.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="sec" data-theme="light" aria-labelledby="how-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="how-h" data-rv>
              How it <em>works</em>
            </h2>
            <p className="lead" data-rv style={d(1)}>
              {p.how ??
                "Four stages, from a free workflow review to regular reports. You always know which stage you’re in, and who to talk to."}
            </p>
          </div>
          <Steps />
        </div>
      </section>

      <Faq items={[...p.faq, cheaper]} />

      <section className="sec" data-theme="light" aria-labelledby="more-h">
        <div className="wrap">
          <h2 id="more-h" className={styles.h2s} data-rv>
            Other <em>services</em>
          </h2>
          <ul className={styles.others}>
            {services
              .filter((x) => x.slug !== s.slug)
              .map((x, i) => (
                <li key={x.slug} data-rv style={d(i)}>
                  <Link href={`/services/${x.slug}`}>
                    <b>
                      {x.name} <Arrow />
                    </b>
                    <span>{x.line}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <Cta label={p.cta} href={form} />
      {/* No offers/price until prices are confirmed. */}
      <JsonLd
        data={{
          "@type": "Service",
          name: s.name,
          serviceType: s.name,
          description: p.description,
          url: `${site.url}/services/${s.slug}`,
          provider: {
            "@type": "Organization",
            "@id": `${site.url}/#organization`,
            name: site.name,
          },
          areaServed: { "@type": "Place", name: "Worldwide" },
        }}
      />
    </>
  );
}
