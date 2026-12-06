"use client";

import { useEffect, useRef } from "react";
import { Tick } from "./icons";
import { steps } from "@/content/home";
import styles from "./Steps.module.css";

/** How-it-works steps (home copy by default) on a line that fills (--p) as you scroll; each node lights when the fill reaches it. */
export default function Steps({ items = steps }: { items?: typeof steps }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current!;
    const line = box.querySelector<HTMLElement>(`.${styles.line}`)!;
    const nodes = [...box.querySelectorAll<HTMLElement>(`.${styles.step}`)];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ticking = false;
    const frame = () => {
      ticking = false;
      const vh = innerHeight;
      const r = box.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (vh * 0.72 - r.top) / (r.height * 0.85)));
      box.style.setProperty("--p", String(still ? 1 : p));
      const lr = line.getBoundingClientRect();
      const vertical = innerWidth <= 600;
      for (const st of nodes) {
        let on: boolean;
        if (!lr.width && !lr.height) {
          // Line hidden (tablet): light each step as it scrolls into view.
          on = st.getBoundingClientRect().top < vh * 0.75;
        } else {
          const nr = st.firstElementChild!.getBoundingClientRect();
          const at = vertical
            ? (nr.top + nr.height / 2 - lr.top) / lr.height
            : (nr.left + nr.width / 2 - lr.left) / lr.width;
          on = p >= at - 0.02;
        }
        st.classList.toggle(styles.on, still || on);
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(frame);
      }
    };
    frame();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className={styles.steps}>
      <div className={styles.line} aria-hidden="true">
        <i />
      </div>
      {items.map((s, i) => (
        <div
          key={s.title}
          className={styles.step}
          data-rv
          style={{ "--d": i } as React.CSSProperties}
        >
          <span className={styles.node}>
            <Tick />
          </span>
          <div className={styles.st}>
            <small>Step {i + 1}</small>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span className={styles.chip}>{s.chip}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
