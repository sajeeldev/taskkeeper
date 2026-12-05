"use client";

import { useTeamTime } from "./Clock";
import { site } from "@/content/site";
import styles from "./HoursTimeline.module.css";

const pad = (n: number) => String(n).padStart(2, "0");
const ampm = (h: number) => {
  h = ((h % 24) + 24) % 24;
  return `${h % 12 || 12}${h < 12 ? "am" : "pm"}`;
};

/** 24-hour UK day with the team's matching hours beneath it and a live "Now" marker. */
export default function HoursTimeline() {
  const t = useTeamTime();
  const { open, close } = site.hours;
  // Team clock is ahead of the UK by `off` hours; 5 (UK winter) until the browser knows.
  const off = t?.offset ?? 5;

  return (
    <div className={styles.tl} data-rv>
      <div className={styles.head}>
        <h3>Today, side by side</h3>
        <p>Our working day sits inside your office hours.</p>
      </div>
      <div className={styles.body}>
        <span className={styles.nm}>London</span>
        <div className={styles.trk}>
          <span className={styles.work} style={bar(open, close)}>
            {ampm(open)}–{ampm(close)}
          </span>
        </div>
        <span />
        <div className={styles.lbls} aria-hidden="true">
          {[0, 6, 12, 18, 24].map((h) => (
            <span key={h}>{pad(h)}:00</span>
          ))}
        </div>
        <span className={styles.nm}>{site.team.city}</span>
        <div className={styles.trk}>
          <span className={`${styles.work} ${styles.g}`} style={bar(open, close)}>
            {ampm(open + off)}–{ampm(close + off)}
          </span>
        </div>
        <span />
        <div className={styles.lbls} aria-hidden="true">
          {[0, 6, 12, 18, 24].map((h) => (
            <span key={h}>{pad((h + off) % 24)}:00</span>
          ))}
        </div>
        {t && (
          <div
            className={styles.now}
            aria-hidden="true"
            style={{ "--x": `${(t.ukMinutes / 1440) * 100}%` } as React.CSSProperties}
          >
            <i />
            <b>Now · {t.uk}</b>
          </div>
        )}
      </div>
    </div>
  );
}

// Work bar position on the 24h track (both rows sit on the UK clock).
const bar = (from: number, to: number) => ({
  left: `${(from / 24) * 100}%`,
  width: `${((to - from) / 24) * 100}%`,
});
