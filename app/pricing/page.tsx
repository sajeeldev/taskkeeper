import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PricingPlans from "@/components/PricingPlans";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import { pricingFaq } from "@/content/faq";
import { pricing as c } from "@/content/pages";
import styles from "@/app/inner.module.css";

export const metadata: Metadata = {
  title: { absolute: c.title },
  description: c.description,
  alternates: { canonical: "/pricing" },
};

export default function Pricing() {
  return (
    <>
      <PageHero h1={c.h1} sub={c.sub} />
      <section className="sec" data-theme="light" aria-labelledby="plans-h">
        <div className="wrap">
          <h2 id="plans-h" className={styles.sr}>
            Plans
          </h2>
          <PricingPlans />
        </div>
      </section>
      <Faq items={pricingFaq} />
      <Cta />
    </>
  );
}
