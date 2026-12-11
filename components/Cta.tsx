import Link from "next/link";
import { Arrow } from "./icons";
import { site } from "@/content/site";
import styles from "./Cta.module.css";

/** Closing call-to-action band with email, phone and hours. Service pages pass their own quote button. */
export default function Cta({
  label = "Get started today",
  href = site.quoteUrl,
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
      <div className="wrap">
        <h2 id="cta-h" data-rv>
          Ready to move your business <em>forward?</em>
        </h2>
        <p className="lead" data-rv style={{ "--d": 1 } as React.CSSProperties}>
          Let Taskkeeper take care of the tasks that keep your business running. Tell us what you
          need and we’ll send a free quote, or book a 15-minute call first.
        </p>
        <div className="cta-row" data-rv style={{ "--d": 2 } as React.CSSProperties}>
          <Link className="btn btn-go" href={href}>
            {label} <Arrow />
          </Link>
          <a className="btn btn-ghost" href={site.bookingUrl}>
            Book a free 15-minute call
          </a>
        </div>
        <div className={styles.contact} data-rv style={{ "--d": 3 } as React.CSSProperties}>
          <div>
            <small>Email</small>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          <div>
            <small>Phone</small>
            <span>{site.phone}</span>
          </div>
          <div>
            <small>Hours</small>
            <span>{site.hours.label}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
