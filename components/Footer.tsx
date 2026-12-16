import Link from "next/link";
import Logo from "./Logo";
import { site } from "@/content/site";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={`dark ${styles.footer}`} data-theme="dark">
      <div className="wrap">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link className="brand" href="/">
              <Logo />
              <span>{site.name}</span>
            </Link>
            <p className={styles.tag}>{site.tagline}</p>
            <p className={styles.summary}>
              Digital solutions and business support to help your business move forward. Based in{" "}
              {site.team.city}, {site.team.country}, working with businesses worldwide.
            </p>
            <ul className={styles.contact}>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              {site.social.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Services">
            <h2>Services</h2>
            <ul>
              {site.services.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <ul>
              {site.company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className={styles.time}>
            <h2>Hours</h2>
            <p>{site.hours.short}</p>
            <p>Replies within one working day</p>
          </div>
        </div>
        <p className={styles.word} aria-hidden="true">
          {site.name}
        </p>
        <div className={styles.base}>
          <p>
            © {new Date().getFullYear()} {site.name}.{" "}
            {site.legal.map((l, i) => (
              <span key={l.href}>
                {i > 0 && " · "}
                <Link href={l.href}>{l.label}</Link>
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
