"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { Arrow } from "./icons";
import { services } from "@/content/services";
import { site } from "@/content/site";
import styles from "./ContactForm.module.css";

type Turnstile = {
  render(el: HTMLElement, o: { sitekey: string; theme: "light" }): string;
  reset(id: string): void;
  remove(id: string): void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

// Turnstile is optional: with no site key at build time the widget isn't shown and only the honeypot guards the form.
// Set NEXT_PUBLIC_TURNSTILE_SITE_KEY together with TURNSTILE_SECRET_KEY in Vercel (docs/Taskkeeper_Contact_Form_Setup.md).
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

// Posts to app/api/contact/route.ts, which reads these field names plus cf-turnstile-response and the website honeypot.
export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);

  const renderWidget = () => {
    if (SITE_KEY && box.current && window.turnstile && !widget.current) {
      widget.current = window.turnstile.render(box.current, { sitekey: SITE_KEY, theme: "light" });
    }
  };
  useEffect(
    () => () => {
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = null;
    },
    [],
  );

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    let failed = "";
    try {
      const res = await fetch("/api/contact", { method: "POST", body: new FormData(form) });
      const data: { ok?: boolean; error?: string } = await res.json().catch(() => ({}));
      if (res.ok && data.ok) form.reset();
      else failed = data.error || "Something went wrong on our side.";
    } catch {
      failed = "We couldn’t reach our server. Please check your connection.";
    }
    // Turnstile tokens work once, so every attempt needs a fresh one.
    if (widget.current) window.turnstile?.reset(widget.current);
    setError(failed);
    setState(failed ? "error" : "sent");
  };

  return (
    // Without JavaScript the browser's own mailto handling is the fallback.
    <form
      className={styles.form}
      action={`mailto:${site.email}`}
      method="post"
      encType="text/plain"
      onSubmit={onSubmit}
      aria-busy={state === "sending"}
    >
      {SITE_KEY && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          onReady={renderWidget}
        />
      )}
      <noscript>
        <p className={styles.notice}>
          With JavaScript off, sending opens your email app with your message ready to go. Or email
          us at <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </noscript>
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
      <label className={styles.trap} aria-hidden="true">
        Leave this empty
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      {SITE_KEY && <div ref={box} className={styles.turnstile} />}
      <button className="btn btn-ink" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send message"} <Arrow />
      </button>
      <p className={styles.small}>
        We’ll only use your details to reply to your enquiry. See our{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
      <p className={styles.done} role="status">
        {state === "sending" && "Sending your message…"}
        {state === "sent" && "Thanks, we’ve got your message. We’ll reply within one working day."}
      </p>
      <div role="alert">
        {state === "error" && (
          <p className={styles.error}>
            Sorry, your message didn’t send. {error} Please try again, or email us at{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
