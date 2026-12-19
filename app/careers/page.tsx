import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ApplyForm from "@/components/ApplyForm";
import JsonLd from "@/components/JsonLd";
import { Arrow, Tick } from "@/components/icons";
import { careers as c, roles } from "@/content/careers";
import { site } from "@/content/site";
import styles from "@/app/inner.module.css";
import own from "./careers.module.css";

export const metadata: Metadata = {
  title: { absolute: c.title },
  description: c.description,
  alternates: { canonical: "/careers" },
};

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4>{title}</h4>
      <ul className={styles.ticks}>
        {items.map((x) => (
          <li key={x}>
            <Tick />
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Careers() {
  return (
    <>
      <PageHero h1={c.h1} sub={c.sub}>
        <div className="cta-row">
          <a className="btn btn-go" href="#roles">
            See open roles <Arrow />
          </a>
          <a className="btn btn-ghost" href="#apply">
            Apply now
          </a>
        </div>
      </PageHero>

      <section className={`sec ${styles.soft}`} data-theme="light" aria-labelledby="why-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="why-h" data-rv>
              Why work <em>with us</em>
            </h2>
            <p className="lead" data-rv style={d(1)}>
              {c.hours}
            </p>
          </div>
          <ul className={styles.values}>
            {c.why.map((x, i) => (
              <li key={x.title} data-rv style={d(i)}>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" id="roles" data-theme="light" aria-labelledby="roles-h">
        <div className="wrap">
          <h2 id="roles-h" className={styles.h2s} data-rv>
            Open <em>roles</em>
          </h2>
          {roles.length === 0 && (
            <p className={styles.body} data-rv>
              No open roles right now. You can still send us your CV with the form below.
            </p>
          )}
          {roles.map((r) => (
            <article key={r.slug} id={r.slug} className={`${styles.card} ${own.role}`} data-rv>
              <div>
                <h3>{r.title}</h3>
                <p className={own.meta}>
                  {r.type} · {r.location} · {r.hours}
                </p>
              </div>
              <p>{r.summary}</p>
              <div className={styles.cols}>
                <List title="What you’ll do" items={r.duties} />
                <List title="What you need" items={r.needs} />
              </div>
              <List title="Nice to have" items={r.nice} />
              <a className="btn btn-ink" href="#apply">
                Apply for this role <Arrow />
              </a>
              <JsonLd
                data={{
                  "@type": "JobPosting",
                  title: r.title,
                  description: [
                    `<p>${r.summary}</p>`,
                    `<p>What you’ll do:</p><ul>${r.duties.map((x) => `<li>${x}</li>`).join("")}</ul>`,
                    `<p>What you need:</p><ul>${r.needs.map((x) => `<li>${x}</li>`).join("")}</ul>`,
                  ].join(""),
                  datePosted: r.posted,
                  employmentType: r.schemaType,
                  jobLocationType: "TELECOMMUTE",
                  applicantLocationRequirements: { "@type": "Country", name: "Pakistan" },
                  hiringOrganization: {
                    "@type": "Organization",
                    name: site.name,
                    sameAs: site.url,
                    logo: `${site.url}/icon.svg`,
                  },
                  directApply: true,
                  url: `${site.url}/careers#${r.slug}`,
                }}
              />
            </article>
          ))}
        </div>
      </section>

      <section className={`sec ${styles.soft}`} data-theme="light" aria-labelledby="process-h">
        <div className="wrap">
          <h2 id="process-h" className={styles.h2s} data-rv>
            How we <em>hire</em>
          </h2>
          <ol className={`${styles.values} ${own.steps}`}>
            {c.process.map((x, i) => (
              <li key={x.title} data-rv style={d(i)}>
                <h3>
                  {i + 1}. {x.title}
                </h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec" id="apply" data-theme="light" aria-labelledby="apply-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="apply-h" data-rv>
              Apply <em>now</em>
            </h2>
            <p className="lead" data-rv style={d(1)}>
              Send your details and CV. They go straight to our hiring team at{" "}
              <a href={`mailto:${site.careersEmail}`}>{site.careersEmail}</a>.
            </p>
          </div>
          <div data-rv style={d(1)}>
            <ApplyForm />
          </div>
        </div>
      </section>
    </>
  );
}
