import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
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
      <PageHero
        h1={c.h1}
        sub={c.sub}
        image={{
          src: "/images/about-workspace.webp",
          alt: "Two colleagues planning work together at a laptop in a bright office",
        }}
      />

      <section className="sec" data-theme="light" aria-labelledby="team-h">
        <div className={`wrap ${styles.story}`}>
          {/* The founder's own photo (never a generated or stock one). */}
          <div className={styles.photo} data-rv>
            <Photo
              src="/images/founder.webp"
              alt={`Portrait of ${c.founder}, Founder & CEO of Taskkeeper`}
              width={960}
              height={1200}
              sizes="(max-width: 1020px) 100vw, 480px"
            />
          </div>
          <div data-rv style={{ "--d": 1 } as React.CSSProperties}>
            <h2 id="team-h" className={styles.h2s}>
              Our <em>team</em>
            </h2>
            <p className={styles.big}>{c.story}</p>
            <p className={styles.sign}>{c.founder}, Founder &amp; CEO</p>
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

      <section className="sec" data-theme="light" aria-labelledby="remote-h">
        <div className="wrap">
          <h2 id="remote-h" className={styles.h2s} data-rv>
            Why we work <em>remotely</em>
          </h2>
          <p className={styles.big} data-rv style={{ "--d": 1 } as React.CSSProperties}>
            {c.remote}
          </p>
        </div>
      </section>

      <Cta />
    </>
  );
}
