import Link from "next/link";
import PageHero from "./PageHero";
import { site } from "@/content/site";
import styles from "@/app/inner.module.css";

/** Shared layout for /privacy, /cookies and /terms. The legal text is supplied by the business. */
export default function LegalPage({ title, sub }: { title: [string, string]; sub: string }) {
  return (
    <>
      <PageHero h1={title} sub={sub} />
      <section className="sec" data-theme="light" aria-label={title.join(" ")}>
        <div className={`wrap ${styles.prose}`}>
          <p className={styles.placeholder}>[Legal text to be supplied]</p>
          <p>
            Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a> or see our other
            policies:{" "}
            {site.legal.map((l, i) => (
              <span key={l.href}>
                {i > 0 && " · "}
                <Link href={l.href}>{l.label}</Link>
              </span>
            ))}
            .
          </p>
        </div>
      </section>
    </>
  );
}
