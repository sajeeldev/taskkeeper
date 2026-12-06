import { Arrow } from "./icons";
import JsonLd from "./JsonLd";
import { site } from "@/content/site";
import type { Qa } from "@/content/faq";
import styles from "./Faq.module.css";

/** FAQ section: sticky side card plus an accordion of <details name="faq"> (one open at a time, no JS). */
export default function Faq({ items }: { items: Qa[] }) {
  return (
    <section className={`sec ${styles.faq}`} id="faq" data-theme="light" aria-labelledby="faq-h">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.side}>
          <h2 id="faq-h" data-rv>
            Questions, <em>answered</em>
          </h2>
          <p className="lead" data-rv style={{ "--d": 1 } as React.CSSProperties}>
            The things UK businesses ask us most before they start.
          </p>
          <div className={styles.ask} data-rv style={{ "--d": 2 } as React.CSSProperties}>
            <p>Still deciding? Ask us anything on a free 15-minute call.</p>
            <a className="btn btn-ink" href={site.bookingUrl}>
              Book a free call <Arrow />
            </a>
          </div>
        </div>
        <div data-rv style={{ "--d": 1 } as React.CSSProperties}>
          {items.map((x, i) => (
            <details key={x.q} className={styles.qa} name="faq" open={i === 0}>
              <summary>
                {x.q} <i aria-hidden="true" />
              </summary>
              <p>{x.a}</p>
            </details>
          ))}
        </div>
      </div>
      {/* Built from the same items as the accordion, so it always matches the visible text. */}
      <JsonLd
        data={{
          "@type": "FAQPage",
          mainEntity: items.map((x) => ({
            "@type": "Question",
            name: x.q,
            acceptedAnswer: { "@type": "Answer", text: x.a },
          })),
        }}
      />
    </section>
  );
}
