import Link from "next/link";
import Countdown from "./Countdown";
import { TickBox } from "./icons";
import { services } from "@/content/services";
import styles from "./ServiceBento.module.css";

// Example mini-visuals, one per service (by slug).
const VIZ: Record<string, React.ReactNode> = {
  "sales-outsourcing": (
    <div className={styles.viz}>
      <span className="ex">Example</span>
      <p className={styles.vizHead}>Weekly pipeline report</p>
      <div className={styles.fun}>
        {(
          [
            ["Businesses contacted", 100, 120],
            ["Conversations", 53, 34],
            ["Qualified", 32, 12],
            ["Meetings booked", 22, 6],
          ] as const
        ).map(([label, w, n]) => (
          <div key={label}>
            <span>{label}</span>
            <i style={{ "--w": `${w}%` } as React.CSSProperties} />
            <b>{n}</b>
          </div>
        ))}
      </div>
    </div>
  ),
  "lead-generation": (
    <div className={styles.viz}>
      <span className="ex">Example</span>
      <p className={styles.vizHead}>This week’s list</p>
      <table className={styles.leads}>
        <thead>
          <tr>
            <th>Company</th>
            <th>Role</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Kestrel Dental, Leeds</td>
            <td>Practice manager</td>
            <td>
              <span className={styles.ok}>Verified</span>
            </td>
          </tr>
          <tr>
            <td>Alder Logistics, Hull</td>
            <td>Ops director</td>
            <td>
              <span className={styles.ok}>Verified</span>
            </td>
          </tr>
          <tr>
            <td>Moorgate Print, York</td>
            <td>Owner</td>
            <td>
              <span className={styles.wait}>Checking</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  ),
  "appointment-setting": (
    <div className={styles.viz}>
      <p className={styles.vizHead}>Your calendar</p>
      <div className={styles.cal} role="img" aria-label="Example week with four meetings booked">
        {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => (
          <b key={d}>{d}</b>
        ))}
        {["10:00", "", "11:30", "", "", "", "", "", "14:00", "", "", "15:30", "", "", ""].map(
          (t, i) => (
            <span key={i} className={t ? styles.bk : undefined}>
              {t}
            </span>
          ),
        )}
      </div>
    </div>
  ),
  "customer-support": (
    <div className={`${styles.viz} ${styles.chat}`}>
      <p className={styles.q}>Hi, has my order shipped yet?</p>
      <p className={styles.a}>Yes, it left this morning. Here’s your tracking link.</p>
      <span className={`${styles.res} ${styles.ok}`}>Resolved in your helpdesk</span>
    </div>
  ),
  "virtual-assistance": (
    <div className={styles.viz}>
      <div className={styles.inbox}>
        <Countdown from={24} />
        <span>emails left in your inbox</span>
      </div>
      <ul className={styles.todo}>
        {[
          "Calendar updated for next week",
          "CRM records cleaned up",
          "Three supplier quotes compared",
        ].map((t) => (
          <li key={t}>
            <TickBox />
            {t}
          </li>
        ))}
      </ul>
    </div>
  ),
};

/** A service's example visual; also the hero visual on its service page. */
export function ServiceViz({ slug }: { slug: string }) {
  return VIZ[slug];
}

/** The five services as a bento grid; each card links to its service page. */
export default function ServiceBento() {
  return (
    <div className={styles.bento}>
      {services.map((s, i) => (
        <article
          key={s.slug}
          className={styles.bx}
          data-rv
          style={{ "--d": [0, 1, 0, 1, 2][i] } as React.CSSProperties}
        >
          <div className={styles.head}>
            <h3>
              <Link href={`/services/${s.slug}`}>{s.name}</Link>
            </h3>
            <span className={styles.price}>{s.price}</span>
          </div>
          <p className={styles.d}>{s.short}</p>
          <ul className={styles.chips}>
            {s.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          {VIZ[s.slug]}
        </article>
      ))}
    </div>
  );
}
