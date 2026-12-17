import Link from "next/link";
import Countdown from "./Countdown";
import { TickBox } from "./icons";
import { pillars, servicesIn, type Pillar } from "@/content/services";
import { site } from "@/content/site";
import styles from "./ServiceBento.module.css";

// Example mini-visuals, one per service (by slug).
const VIZ: Record<string, React.ReactNode> = {
  "web-design-development": (
    <div className={styles.viz}>
      <span className="ex">Example</span>
      <div
        className={styles.web}
        role="img"
        aria-label="Example business website on a phone-friendly layout"
      >
        <p className={styles.url}>
          <i />
          <i />
          <i />
          <span>yourbusiness.com</span>
        </p>
        <div className={styles.page}>
          <b />
          <b />
          <span />
          <span />
          <em>Contact us</em>
        </div>
      </div>
      <p className={styles.ping}>
        <span className={styles.ok}>New enquiry from your contact form</span>
      </p>
    </div>
  ),
  "digital-marketing": (
    <div className={styles.viz}>
      <p className={styles.vizHead}>This week</p>
      <ul className={styles.todo}>
        {["LinkedIn post scheduled", "Newsletter drafted", "Google profile updated"].map((t) => (
          <li key={t}>
            <TickBox />
            {t}
          </li>
        ))}
      </ul>
    </div>
  ),
  "branding-graphic-design": (
    <div className={styles.viz}>
      <p className={styles.vizHead}>Brand colours</p>
      <ul className={styles.sw} role="img" aria-label="Example brand palette of four colours">
        {["#012B7D", "#03B837", "#0A1022", "#F4F7FB"].map((c) => (
          <li key={c} style={{ background: c }} />
        ))}
      </ul>
    </div>
  ),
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
            <td>Kestrel Dental, Toronto</td>
            <td>Practice manager</td>
            <td>
              <span className={styles.ok}>Verified</span>
            </td>
          </tr>
          <tr>
            <td>Alder Logistics, Rotterdam</td>
            <td>Ops director</td>
            <td>
              <span className={styles.ok}>Verified</span>
            </td>
          </tr>
          <tr>
            <td>Moorgate Print, Austin</td>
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
  "ai-automation": (
    <div className={`${styles.viz} ${styles.chat}`}>
      <p className={styles.q}>New enquiry: do you ship internationally?</p>
      <p className={styles.a}>Agent drafted a reply from your FAQ. Waiting for your OK.</p>
      <span className={`${styles.res} ${styles.ok}`}>Approved, sent and logged in your CRM</span>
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

// Columns (of 12) each card spans, per pillar: desktop, then tablet.
const SPANS: Record<Pillar, [number[], number[]]> = {
  presence: [
    [4, 4, 4],
    [12, 6, 6],
  ],
  growth: [
    [4, 4, 4],
    [12, 6, 6],
  ],
  support: [
    [4, 4, 4],
    [6, 6, 12],
  ],
};

/** The services in three pillar groups; each card links to its service page. Used on home and /services. */
export default function ServiceBento() {
  return (
    <div className={styles.groups}>
      {pillars.map((p, n) => {
        const list = servicesIn(p.id);
        const [desk, tab] = SPANS[p.id];
        return (
          <div key={p.id} className={styles.group}>
            <div className={styles.pillar} data-rv>
              <span>0{n + 1}</span>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
            </div>
            <div className={styles.bento}>
              {list.map((s, i) => (
                <article
                  key={s.slug}
                  className={styles.bx}
                  data-rv
                  style={{ "--d": i, "--span": desk[i], "--span-t": tab[i] } as React.CSSProperties}
                >
                  <div className={styles.head}>
                    <h4>
                      <Link href={`/services/${s.slug}`}>{s.name}</Link>
                    </h4>
                    {site.showPricing && <span className={styles.price}>{s.price}</span>}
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
          </div>
        );
      })}
    </div>
  );
}
