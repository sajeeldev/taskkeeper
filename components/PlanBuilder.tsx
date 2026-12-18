"use client";

import { useState } from "react";
import Link from "next/link";
import { TickBox, Arrow } from "./icons";
import { planTasks } from "@/content/home";
import { services } from "@/content/services";
import { site, whatsappUrl } from "@/content/site";
import styles from "./PlanBuilder.module.css";

/** "What's on your list?": task chips map to services; the result card links to Cal.com, the contact form, WhatsApp or email. */
export default function PlanBuilder({ children }: { children: React.ReactNode }) {
  const [on, setOn] = useState(() => planTasks.map((t) => !!t.on));
  const count = on.filter(Boolean).length;
  const picked = services.filter((s) => planTasks.some((t, i) => on[i] && t.service === s.slug));
  const names = picked.map((s) => s.name).join(", ");

  const message = picked.length
    ? `Hi Taskkeeper, I’d like to talk about: ${names}.`
    : "Hi Taskkeeper, I’d like to talk about how you can help my business.";
  // Cal.com fills its "Additional notes" field from ?notes=.
  const booking = `${site.bookingUrl}?notes=${encodeURIComponent(message)}`;
  const whatsapp = whatsappUrl(message);
  const subject = `Free workflow review${picked.length ? `: ${names}` : ""}`;
  const mail = `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
  // The contact form preselects the first chosen service.
  const form = picked.length ? `${site.contactUrl}?service=${picked[0].slug}` : site.contactUrl;

  return (
    <div className={styles.grid}>
      <div>
        {children}
        <div
          className={styles.opts}
          role="group"
          aria-label="Tasks you would hand over"
          data-rv
          style={{ "--d": 2 } as React.CSSProperties}
        >
          {planTasks.map((t, i) => (
            <button
              key={t.label}
              type="button"
              className={styles.opt}
              aria-pressed={on[i]}
              onClick={() => setOn((o) => o.map((v, j) => (j === i ? !v : v)))}
            >
              <TickBox />
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.result} data-rv style={{ "--d": 2 } as React.CSSProperties}>
        <div aria-live="polite">
          <p className={styles.head}>
            Your Taskkeeper plan{" "}
            <span className="ex">
              {count} {count === 1 ? "task" : "tasks"}
            </span>
          </p>
          <ul className={styles.svcs}>
            {picked.length ? (
              picked.map((s) => (
                <li key={s.slug} className="enter">
                  <div>
                    <b>{s.name}</b>
                    <small>{s.line}</small>
                  </div>
                  {site.showPricing && <span>{s.price}</span>}
                </li>
              ))
            ) : (
              <li className={styles.empty}>Pick a few tasks to see your plan.</li>
            )}
          </ul>
        </div>
        <dl className={styles.dl}>
          <dt>First step</dt>
          <dd>A free workflow review</dd>
          <dt>Contact</dt>
          <dd>One named point of contact</dd>
          <dt>Hours</dt>
          <dd>{site.hours.short}</dd>
          <dt>Reply</dt>
          <dd>Within one working day</dd>
        </dl>
        <a className="btn btn-go" href={booking}>
          Talk this plan through <Arrow />
        </a>
        <div className={styles.alt}>
          <Link className="btn btn-ghost" href={form}>
            Send a message
          </Link>
          {whatsapp && (
            <a className="btn btn-ghost" href={whatsapp}>
              WhatsApp us
            </a>
          )}
          <a className="btn btn-ghost" href={mail}>
            Email this plan
          </a>
        </div>
      </div>
    </div>
  );
}
