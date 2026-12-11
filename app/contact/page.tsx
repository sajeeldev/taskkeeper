import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { LiveStatus, LiveTime } from "@/components/Clock";
import { Arrow } from "@/components/icons";
import { contact as c } from "@/content/pages";
import { site, whatsappUrl } from "@/content/site";
import styles from "@/app/inner.module.css";

export const metadata: Metadata = {
  title: { absolute: c.title },
  description: c.description,
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  const whatsapp = whatsappUrl("Hi Taskkeeper, I’d like to talk about my business.");

  return (
    <>
      <PageHero h1={c.h1} sub={c.sub} />

      <section className={`sec ${styles.soft}`} data-theme="light" aria-label="Contact options">
        <div className={`wrap ${styles.contact}`}>
          <div className={styles.reach}>
            <div className={`dark ${styles.book}`} data-rv>
              <h2>Prefer to talk first?</h2>
              <p>Book a free 15-minute call about what you need. Pick a slot that suits you.</p>
              <a className="btn btn-go" href={site.bookingUrl}>
                Book a free 15-minute call <Arrow />
              </a>
              {whatsapp && (
                <a className="btn btn-ghost" href={whatsapp}>
                  Message us on WhatsApp
                </a>
              )}
            </div>
            <div className={styles.card} data-rv style={{ "--d": 1 } as React.CSSProperties}>
              <h2 className={styles.h3}>Other ways to reach us</h2>
              <dl className={styles.dl}>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </dd>
                <dt>Phone</dt>
                <dd>{site.phone}</dd>
                <dt>Hours</dt>
                <dd>{site.hours.label}</dd>
                <dt>Delivery</dt>
                <dd>Remote services for UK businesses</dd>
                <dt>Right now</dt>
                <dd>
                  London{" "}
                  <b>
                    <LiveTime zone="uk" />
                  </b>{" "}
                  · {site.team.city}{" "}
                  <b>
                    <LiveTime zone="team" />
                  </b>
                </dd>
              </dl>
              <p className={styles.status} aria-live="polite">
                <LiveStatus />
              </p>
            </div>
          </div>
          <div data-rv style={{ "--d": 1 } as React.CSSProperties}>
            <h2 className={`${styles.h3} ${styles.formH}`}>Request a free quote</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
