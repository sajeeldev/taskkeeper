import Link from "next/link";
import PageHero from "./PageHero";
import { site } from "@/content/site";
import styles from "@/app/inner.module.css";

/** Shared layout for /privacy, /cookies and /terms. A page without its text yet shows a placeholder. */
export default function LegalPage({
  title,
  sub,
  updated,
  children,
}: {
  title: [string, string];
  sub: string;
  /** e.g. "19 December 2026", shown above the text. */
  updated?: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      <PageHero h1={title} sub={sub} />
      <section className="sec" data-theme="light" aria-label={title.join(" ")}>
        <div className={`wrap ${styles.prose}`}>
          {updated && <p className={styles.updated}>Last updated: {updated}</p>}
          {children ?? <p className={styles.placeholder}>[Legal text to be supplied]</p>}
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
