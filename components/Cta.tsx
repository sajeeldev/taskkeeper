import Link from "next/link";
import { Arrow } from "./icons";
import { site } from "@/content/site";
import styles from "./Cta.module.css";

/** Closing call-to-action band with email, phone and hours. */
export default function Cta() {
  return (
    <section
      className={`sec dark ${styles.cta}`}
      id="contact"
      data-theme="dark"
      aria-labelledby="cta-h"
    >
      <div className="wrap">
        <h2 id="cta-h" data-rv>
          Take something <em>off your list.</em>
        </h2>
        <p className="lead" data-rv style={{ "--d": 1 } as React.CSSProperties}>
          Book a free 15-minute call. Tell us what’s taking your time, and we’ll be honest about
          whether we can help.
        </p>
        <div className="cta-row" data-rv style={{ "--d": 2 } as React.CSSProperties}>
          <a className="btn btn-go" href={site.bookingUrl}>
            Book a free 15-minute call <Arrow />
          </a>
          <Link className="btn btn-ghost" href="/#plan">
            Build your plan first
          </Link>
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
