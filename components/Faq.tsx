import { Arrow } from "./icons";
import JsonLd from "./JsonLd";
import { site } from "@/content/site";
import type { Qa } from "@/content/faq";
import styles from "./Faq.module.css";

type Props = {
  items: Qa[];
  /** Section id; also names the accordion group. Give each FAQ on a page its own. */
  id?: string;
  title?: [string, string];
  lead?: string;
  /** Off where a page adds one FAQPage for several groups (/faq). */
  jsonLd?: boolean;
  /** Plain white background, to alternate with the soft one. */
  plain?: boolean;
  /** The "Still deciding?" card under the heading. */
  ask?: boolean;
};

/** FAQ section: sticky side card plus an accordion of <details> (one open at a time, no JS). */
export default function Faq({
  items,
  id = "faq",
  title = ["Questions,", "answered"],
  lead = "The things UK businesses ask us most before they start.",
  jsonLd = true,
  plain = false,
  ask = true,
}: Props) {
  return (
    <section
      className={`sec ${plain ? "" : styles.faq}`}
      id={id}
      data-theme="light"
      aria-labelledby={`${id}-h`}
    >
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.side}>
          <h2 id={`${id}-h`} data-rv>
            {title[0]} <em>{title[1]}</em>
          </h2>
          <p className="lead" data-rv style={{ "--d": 1 } as React.CSSProperties}>
            {lead}
          </p>
          {ask && (
            <div className={styles.ask} data-rv style={{ "--d": 2 } as React.CSSProperties}>
              <p>Still deciding? Ask us anything on a free 15-minute call.</p>
              <a className="btn btn-ink" href={site.bookingUrl}>
                Book a free call <Arrow />
              </a>
            </div>
          )}
        </div>
        <div data-rv style={{ "--d": 1 } as React.CSSProperties}>
          {items.map((x, i) => (
            <details key={x.q} className={styles.qa} name={id} open={i === 0}>
              <summary>
                {x.q} <i aria-hidden="true" />
              </summary>
              <p>{x.a}</p>
            </details>
          ))}
        </div>
      </div>
      {/* Built from the same items as the accordion, so it always matches the visible text. */}
      {jsonLd && <FaqJsonLd items={items} />}
    </section>
  );
}

/** FAQPage structured data for the given questions. */
export function FaqJsonLd({ items }: { items: Qa[] }) {
  return (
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
  );
}
