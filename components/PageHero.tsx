import Photo from "./Photo";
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
  /** Or a picture on the right, from public/ (a placeholder shows until the file exists). */
  image?: { src: string; alt: string };
};

/** Dark hero for inner pages: grid lines and blue glow from the home hero, H1 in two parts. */
export default function PageHero({ h1, sub, eyebrow, children, aside, image }: Props) {
  return (
    <section className={`dark ${styles.hero}`} data-theme="dark" data-hero aria-labelledby="h1">
      <div className={`wrap ${aside || image ? styles.split : ""}`}>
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
        {image && (
          <div className={styles.pic} data-rv style={{ "--d": 3 } as React.CSSProperties}>
            <Photo {...image} width={1200} height={900} sizes="(max-width: 1020px) 100vw, 560px" />
          </div>
        )}
      </div>
    </section>
  );
}
