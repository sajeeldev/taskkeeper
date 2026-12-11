import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Cta from "@/components/Cta";
import { about as c } from "@/content/pages";
import styles from "@/app/inner.module.css";

export const metadata: Metadata = {
  title: { absolute: c.title },
  description: c.description,
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <PageHero h1={c.h1} sub={c.sub} />

      <section className="sec" data-theme="light" aria-labelledby="team-h">
        <div className={`wrap ${styles.story}`}>
          {/* Placeholder until a real photo arrives: the copy deck rules out stock photos of people. */}
          <div className={styles.photo} data-rv>
            [Founder photo]
          </div>
          <div data-rv style={{ "--d": 1 } as React.CSSProperties}>
            <h2 id="team-h" className={styles.h2s}>
              Our <em>team</em>
            </h2>
            <p className={styles.big}>{c.story}</p>
            <p className={styles.body}>{c.team}</p>
          </div>
        </div>
      </section>

      <section className={`sec ${styles.soft}`} data-theme="light" aria-labelledby="values-h">
        <div className="wrap">
          <h2 id="values-h" className={styles.h2s} data-rv>
            What we <em>stand for</em>
          </h2>
          <div className={`${styles.cols} ${styles.mv}`}>
            <div className={styles.card} data-rv>
              <h3>Our mission</h3>
              <p className={styles.body}>{c.mission}</p>
            </div>
            <div className={styles.card} data-rv style={{ "--d": 1 } as React.CSSProperties}>
              <h3>Our vision</h3>
              <p className={styles.body}>{c.vision}</p>
            </div>
          </div>
          <ul className={styles.values}>
            {c.values.map((v, i) => (
              <li key={v.name} data-rv style={{ "--d": i } as React.CSSProperties}>
                <h3>{v.name}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Cta />
    </>
  );
}
