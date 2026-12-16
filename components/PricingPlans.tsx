import Link from "next/link";
import { Arrow, Tick } from "./icons";
import { plans, included } from "@/content/pricing";
import { site } from "@/content/site";
import styles from "./PricingPlans.module.css";

/** Three plan cards plus the "Every plan includes" row. Used on home and /pricing. */
export default function PricingPlans() {
  return (
    <>
      <div className={styles.plans}>
        {plans.map((p, i) => (
          <div
            key={p.name}
            className={p.featured ? `${styles.plan} ${styles.feat}` : styles.plan}
            data-rv
            style={{ "--d": i } as React.CSSProperties}
          >
            <h3 className={styles.nm}>{p.name}</h3>
            <p className={styles.pr}>
              {p.price}
              {p.unit && <small>{p.unit}</small>}
            </p>
            <p className={styles.ds}>{p.blurb}</p>
            <ul>
              {p.features.map((f) => (
                <li key={f}>
                  <Tick />
                  {f}
                </li>
              ))}
            </ul>
            <Link className={p.featured ? "btn btn-go" : "btn btn-line"} href={site.contactUrl}>
              {p.cta}
              {p.featured && <Arrow />}
            </Link>
          </div>
        ))}
      </div>
      <p className={styles.incl} data-rv>
        <b>Every plan includes</b>
        {included.map((x) => (
          <span key={x}>{x}</span>
        ))}
      </p>
    </>
  );
}
