import styles from "./PageHero.module.css";

type Props = {
  h1: [string, string];
  sub: string;
  /** Small line above the heading, e.g. a breadcrumb. */
  eyebrow?: React.ReactNode;
  /** Buttons or other content under the subheading. */
  children?: React.ReactNode;
  /** Visual on the right (stacks below on small screens). */
  aside?: React.ReactNode;
};

/** Dark hero for inner pages: grid lines and blue glow from the home hero, H1 in two parts. */
export default function PageHero({ h1, sub, eyebrow, children, aside }: Props) {
  return (
    <section className={`dark ${styles.hero}`} data-theme="dark" data-hero aria-labelledby="h1">
      <div className={`wrap ${aside ? styles.split : ""}`}>
        <div>
          {eyebrow && (
            <p className={styles.eyebrow} data-rv>
              {eyebrow}
            </p>
          )}
          <h1 id="h1" data-rv style={{ "--d": 1 } as React.CSSProperties}>
            {h1[0]} <em>{h1[1]}</em>
          </h1>
          <p className={styles.sub} data-rv style={{ "--d": 2 } as React.CSSProperties}>
            {sub}
          </p>
          {children && (
            <div className={styles.extra} data-rv style={{ "--d": 3 } as React.CSSProperties}>
              {children}
            </div>
          )}
        </div>
        {aside && (
          <div className={styles.aside} data-rv style={{ "--d": 3 } as React.CSSProperties}>
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}
