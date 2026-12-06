import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { site } from "@/content/site";
import styles from "@/app/inner.module.css";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

// Static export writes this to out/404.html, which Cloudflare Pages serves for unknown paths.
export default function NotFound() {
  return (
    <PageHero
      h1={["This page is", "off our list"]}
      sub="We couldn’t find that page. It may have moved, or the link may be mistyped."
    >
      <div className="cta-row">
        <Link className="btn btn-go" href="/">
          Back to the home page
        </Link>
        <Link className="btn btn-ghost" href="/contact">
          Contact us
        </Link>
      </div>
      <p className={styles.nfNote}>
        Or email <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </PageHero>
  );
}
