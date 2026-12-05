import styles from "./page.module.css";

// Placeholder home for checking nav, footer and reveals. Phase 2 builds the real page.
export default function Home() {
  return (
    <>
      <section className={`dark ${styles.hero}`} data-theme="dark" data-hero>
        <div className="wrap">
          <h1 data-rv>
            <span>Your Task.</span>
            <span>
              <em>Our Support.</em>
            </span>
          </h1>
          <p className={styles.sub} data-rv style={{ "--d": 1 } as React.CSSProperties}>
            Outsourced sales and support for UK businesses.
          </p>
        </div>
      </section>
      <section className="sec" data-theme="light">
        <div className="wrap">
          <p className="lead" data-rv>
            The rest of the home page arrives in Phase 2.
          </p>
        </div>
      </section>
    </>
  );
}
