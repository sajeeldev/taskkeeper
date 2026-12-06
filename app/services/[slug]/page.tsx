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
import { site } from "@/content/site";
import styles from "@/app/inner.module.css";

// Static export: only the five slugs exist; anything else is the 404 page.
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

  return (
    <>
      <PageHero
        h1={p.h1}
        sub={p.sub}
        eyebrow={
          <>
            <Link href="/#services">Services</Link> / {s.name}
          </>
        }
        aside={<ServiceViz slug={s.slug} />}
      >
        <div className="cta-row">
          <a className="btn btn-go" href={site.bookingUrl}>
            Book a free 15-minute call <Arrow />
          </a>
          <Link className="btn btn-ghost" href="/pricing">
            See pricing
          </Link>
        </div>
      </PageHero>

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
          <div className={styles.cols}>
            <div className={styles.card} data-rv>
              <h3>What we take on</h3>
              <ul className={styles.ticks}>
                {p.included.map((x) => (
                  <li key={x}>
                    <Tick />
                    {x}
                  </li>
                ))}
              </ul>
              {p.note && <p className={styles.note}>{p.note}</p>}
            </div>
            <div className={styles.card} data-rv style={d(1)}>
              <h3>Who it’s for</h3>
              <ul className={styles.ticks}>
                {p.forWho.map((x) => (
                  <li key={x}>
                    <Tick />
                    {x}
                  </li>
                ))}
              </ul>
              <p className={styles.note}>
                Price: <b>{s.price}</b>. <Link href="/pricing">See pricing</Link>
              </p>
            </div>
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
                "Four stages, from a 15-minute call to regular reports. You always know which stage you’re in, and who to talk to."}
            </p>
          </div>
          <Steps />
        </div>
      </section>

      <Faq items={p.faq} />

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

      <Cta />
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
          areaServed: { "@type": "Country", name: "United Kingdom" },
        }}
      />
    </>
  );
}
