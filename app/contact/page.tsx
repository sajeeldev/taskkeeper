import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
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
              <h2>Book a free workflow review</h2>
              <p>
                Pick a time that suits you. We’ll look at the tasks taking your time and show what
                we’d cut, automate and take on, and what it would cost.
              </p>
              <a className="btn btn-go" href={site.bookingUrl}>
                Book a free workflow review <Arrow />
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
                <dt>Hours</dt>
                <dd>{site.hours.label}</dd>
                <dt>Delivery</dt>
                <dd>Remote, for businesses worldwide</dd>
                <dt>Reply</dt>
                <dd>Within one working day</dd>
              </dl>
            </div>
          </div>
          <div data-rv style={{ "--d": 1 } as React.CSSProperties}>
            <h2 className={`${styles.h3} ${styles.formH}`}>Send us a message</h2>
            <ContactForm />
            <h3 className={`${styles.h3} ${styles.nextH}`}>What happens next</h3>
            <ol className={styles.next}>
              {c.next.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
