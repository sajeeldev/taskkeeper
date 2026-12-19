"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { Arrow } from "./icons";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { BUDGETS, METHODS, SERVICES } from "@/lib/contact";
import { useFieldErrors } from "./useFieldErrors";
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

const MESSAGES: Record<string, (v: ValidityState) => string> = {
  name: () => "Please enter your full name.",
  email: (v) =>
    v.valueMissing ? "Please enter your email." : "Please enter a valid email address.",
  company: () => "Please enter your company name.",
  country: () => "Please enter your country.",
  service: () => "Please choose a service.",
  message: () => "Please describe your project or what you need.",
  consent: () => "Please agree to the Privacy Policy so we can reply.",
};

// Posts to app/api/contact/route.ts, which reads these field names plus cf-turnstile-response and the website honeypot.
export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const service = useRef<HTMLSelectElement>(null);
  const widget = useRef<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const { errors, check, onFix, reset } = useFieldErrors(MESSAGES);
  const err = (name: string) =>
    errors[name] && (
      <small id={`${name}-err`} className={styles.fieldError}>
        {errors[name]}
      </small>
    );

  const renderWidget = () => {
    if (SITE_KEY && box.current && window.turnstile && !widget.current) {
      widget.current = window.turnstile.render(box.current, { sitekey: SITE_KEY, theme: "light" });
    }
  };
  // With JavaScript on we show our own messages; without it the browser's checks still guard the mailto fallback.
  useEffect(() => {
    if (formRef.current) formRef.current.noValidate = true;
  }, []);
  // Links such as /contact?service=web-design-development preselect that service.
  useEffect(() => {
    const slug = new URLSearchParams(location.search).get("service");
    const match = services.find((s) => s.slug === slug);
    if (match && service.current) service.current.value = match.name;
  }, []);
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
    if (!check(form)) return;
    setState("sending");
    let failed = "";
    try {
      const res = await fetch("/api/contact", { method: "POST", body: new FormData(form) });
      const data: { ok?: boolean; error?: string } = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        form.reset();
        reset();
      } else failed = data.error || "Something went wrong on our side.";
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
      ref={formRef}
      className={styles.form}
      onChange={onFix}
      onInput={onFix}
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
            Full name <i aria-hidden="true">*</i>
          </span>
          <input name="name" type="text" autoComplete="name" required maxLength={100} />
          {err("name")}
        </label>
        <label>
          <span>
            Business email <i aria-hidden="true">*</i>
          </span>
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
          {err("email")}
        </label>
      </div>
      <div className={styles.row}>
        <label>
          <span>
            Company name <i aria-hidden="true">*</i>
          </span>
          <input name="company" type="text" autoComplete="organization" required maxLength={100} />
          {err("company")}
        </label>
        <label>
          <span>Phone number (optional)</span>
          <input name="phone" type="tel" autoComplete="tel" maxLength={30} />
        </label>
      </div>
      <div className={styles.row}>
        <label>
          <span>
            Country <i aria-hidden="true">*</i>
          </span>
          <input name="country" type="text" autoComplete="country-name" required maxLength={60} />
          {err("country")}
        </label>
        <label>
          <span>
            Service required <i aria-hidden="true">*</i>
          </span>
          <select ref={service} name="service" required defaultValue="">
            <option value="" disabled>
              Choose a service
            </option>
            {SERVICES.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          {err("service")}
        </label>
      </div>
      <label>
        <span>Estimated budget</span>
        <select name="budget" defaultValue="">
          <option value="">Choose a range (optional)</option>
          {BUDGETS.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label>
        <span>
          Project description <i aria-hidden="true">*</i>
        </span>
        <textarea
          name="message"
          rows={5}
          required
          maxLength={2000}
          placeholder="What do you need, and by when?"
        />
        {err("message")}
      </label>
      <fieldset className={styles.services}>
        <legend>Preferred contact method</legend>
        {METHODS.map((x) => (
          <label key={x}>
            <input type="radio" name="contact" value={x} defaultChecked={x === "Email"} />
            <span>{x}</span>
          </label>
        ))}
      </fieldset>
      <div className={styles.field}>
        <label className={styles.consent}>
          <input type="checkbox" name="consent" value="yes" required />
          <span>
            I agree that Taskkeeper may use my details to reply to this enquiry, as described in the{" "}
            <Link href="/privacy">Privacy Policy</Link>. <i aria-hidden="true">*</i>
          </span>
        </label>
        {err("consent")}
      </div>
      <label className={styles.trap} aria-hidden="true">
        Leave this empty
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      {SITE_KEY && <div ref={box} className={styles.turnstile} />}
      <button className="btn btn-ink" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Submit your enquiry"} <Arrow />
      </button>
      <p className={styles.done} role="status">
        {state === "sending" && "Sending your enquiry…"}
        {state === "sent" && "Thanks, we’ve got your enquiry. We’ll reply within one working day."}
      </p>
      <div role="alert">
        {state === "error" && (
          <p className={styles.error}>
            Sorry, your enquiry didn’t send. {error} Please try again, or email us at{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
