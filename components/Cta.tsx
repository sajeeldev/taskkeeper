import Link from "next/link";
import { Arrow } from "./icons";
import { site } from "@/content/site";
import styles from "./Cta.module.css";

/** Closing call-to-action band: the ask on the left, how to reach us on the right. Service pages pass their own contact-form button. */
export default function Cta({
  label = "Book a free workflow review",
  href = site.bookingUrl,
}: {
  label?: string;
  href?: string;
}) {
  return (
    <section
      className={`sec dark ${styles.cta}`}
      id="contact"
      data-theme="dark"
      aria-labelledby="cta-h"
    >
      <div className={`wrap ${styles.grid}`}>
        <div>
          <h2 id="cta-h" data-rv>
            Find out what you could <em>hand over</em>
          </h2>
          <p className="lead" data-rv style={{ "--d": 1 } as React.CSSProperties}>
            Book a free workflow review. We’ll look at the tasks taking your time and show you what
            we’d cut, automate and take on, and what it would cost. No obligation.
          </p>
          <div className="cta-row" data-rv style={{ "--d": 2 } as React.CSSProperties}>
            <Link className="btn btn-go" href={href}>
              {label} <Arrow />
            </Link>
            {href === site.bookingUrl ? (
              <Link className="btn btn-ghost" href={site.contactUrl}>
                Send us a message
              </Link>
            ) : (
              <a className="btn btn-ghost" href={site.bookingUrl}>
                Book a free workflow review
              </a>
            )}
          </div>
        </div>
        <dl className={styles.contact} data-rv style={{ "--d": 2 } as React.CSSProperties}>
          <div>
            <dt>Email us</dt>
            <dd>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </dd>
          </div>
          <div>
            <dt>We reply</dt>
            <dd>Within one working day</dd>
          </div>
          <div>
            <dt>Working hours</dt>
            <dd>{site.hours.label}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
