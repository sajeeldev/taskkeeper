"use client";

import { useState } from "react";
import Link from "next/link";
import { Arrow } from "./icons";
import { services } from "@/content/services";
import { site } from "@/content/site";
import styles from "./ContactForm.module.css";

// shortcut: no backend yet, so submitting opens the visitor's email app with the message filled in.
// Phase 4 points the form at /api/contact (field names below are what that function reads).
export default function ContactForm() {
  const [opened, setOpened] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const picked = f.getAll("services").join(", ") || "Not sure yet";
    const body = [
      `Name: ${f.get("name")}`,
      `Company: ${f.get("company")}`,
      `Email: ${f.get("email")}`,
      `Phone: ${f.get("phone") || "-"}`,
      `Services: ${picked}`,
      "",
      String(f.get("message")),
    ].join("\n");
    const subject = `Enquiry from ${f.get("name")}, ${f.get("company")}`;
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    // Without JavaScript the browser's own mailto handling is the fallback.
    <form
      className={styles.form}
      action={`mailto:${site.email}`}
      method="post"
      encType="text/plain"
      onSubmit={onSubmit}
      aria-describedby="form-note"
    >
      <p id="form-note" className={styles.notice}>
        Our online form isn’t live yet. Sending opens your email app with your message ready to go,
        or email us at <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <div className={styles.row}>
        <label>
          <span>
            Name <i aria-hidden="true">*</i>
          </span>
          <input name="name" type="text" autoComplete="name" required maxLength={100} />
        </label>
        <label>
          <span>
            Company <i aria-hidden="true">*</i>
          </span>
          <input name="company" type="text" autoComplete="organization" required maxLength={100} />
        </label>
      </div>
      <div className={styles.row}>
        <label>
          <span>
            Email <i aria-hidden="true">*</i>
          </span>
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
        </label>
        <label>
          <span>Phone</span>
          <input name="phone" type="tel" autoComplete="tel" maxLength={30} />
        </label>
      </div>
      <fieldset className={styles.services}>
        <legend>Services you need</legend>
        {services.map((s) => (
          <label key={s.slug}>
            <input type="checkbox" name="services" value={s.name} />
            <span>{s.name}</span>
          </label>
        ))}
        <label>
          <input type="checkbox" name="services" value="Not sure yet" />
          <span>Not sure yet</span>
        </label>
      </fieldset>
      <label>
        <span>
          How can we help? <i aria-hidden="true">*</i>
        </span>
        <textarea name="message" rows={5} required maxLength={2000} />
      </label>
      <button className="btn btn-ink" type="submit">
        Send message <Arrow />
      </button>
      <p className={styles.small}>
        We’ll only use your details to reply to your enquiry. See our{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
      <p className={styles.done} role="status">
        {opened &&
          `Your email app should now open with your message. If it didn’t, email us at ${site.email}.`}
      </p>
    </form>
  );
}
