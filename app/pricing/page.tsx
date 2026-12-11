import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import PricingPlans from "@/components/PricingPlans";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import { Arrow } from "@/components/icons";
import { pricingFaq } from "@/content/faq";
import { startingPrices } from "@/content/pricing";
import { pricing as c } from "@/content/pages";
import { site } from "@/content/site";
import styles from "@/app/inner.module.css";

export const metadata: Metadata = {
  title: { absolute: c.title },
  description: c.description,
  alternates: { canonical: "/pricing" },
};

export default function Pricing() {
  // Hidden for now: /pricing is the 404 page until site.showPricing is true.
  if (!site.showPricing) notFound();
  return (
    <>
      <PageHero h1={c.h1} sub={c.sub} />
      <section className="sec" data-theme="light" aria-labelledby="from-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="from-h" data-rv>
              Websites and <em>design</em>
            </h2>
            <p className="lead" data-rv style={{ "--d": 1 } as React.CSSProperties}>
              Starting prices for websites, design and marketing. Your final quote depends on the
              scope, and we confirm it in writing before any work starts.
            </p>
          </div>
          <ul className={styles.prices}>
            {startingPrices.map((p, i) => (
              <li key={p.name} data-rv style={{ "--d": i % 4 } as React.CSSProperties}>
                <Link href={p.href}>
                  <span>{p.name}</span>
                  <b>
                    <small>From</small> {p.price}
                    {p.unit && <small>{p.unit}</small>}
                  </b>
                </Link>
              </li>
            ))}
          </ul>
          <p className={styles.indNote} data-rv>
            Need several things at once, or something not listed?{" "}
            <Link href="/contact">Ask for a custom quote</Link> <Arrow />
          </p>
        </div>
      </section>
      <section className={`sec ${styles.soft}`} data-theme="light" aria-labelledby="plans-h">
        <div className="wrap">
          <div className="sec-head">
            <h2 id="plans-h" data-rv>
              Monthly <em>support</em>
            </h2>
            <p className="lead" data-rv style={{ "--d": 1 } as React.CSSProperties}>
              Ongoing sales, assistance and customer support. No long contracts, no hidden fees: pay
              for the hours you need.
            </p>
          </div>
          <PricingPlans />
        </div>
      </section>
      <Faq items={pricingFaq} plain />
      <Cta />
    </>
  );
}
