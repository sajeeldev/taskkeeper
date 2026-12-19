"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { Arrow } from "./icons";
import { site } from "@/content/site";
import { CV_ACCEPT, CV_MAX, ROLES } from "@/lib/apply";
import { useFieldErrors } from "./useFieldErrors";
import styles from "./ContactForm.module.css";

// Same optional Turnstile setup as ContactForm (the Window.turnstile type is declared there).
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const MESSAGES: Record<string, (v: ValidityState) => string> = {
  role: () => "Please choose a role.",
  name: () => "Please enter your full name.",
  email: (v) =>
    v.valueMissing ? "Please enter your email." : "Please enter a valid email address.",
  phone: () => "Please enter your phone or WhatsApp number.",
  city: () => "Please enter your city.",
  linkedin: () => "Please enter the full link, starting with https://",
  cv: () => "Please attach your CV.",
  consent: () => "Please agree to the Privacy Policy so we can review your application.",
};

// Posts to app/api/apply/route.ts, which reads these field names plus cf-turnstile-response and the website honeypot.
export default function ApplyForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const cvInput = useRef<HTMLInputElement>(null);
  const [cv, setCv] = useState<{ name: string; size: string } | null>(null);
  const [cvError, setCvError] = useState("");
  const [over, setOver] = useState(false);
  const { errors, check, onFix, reset } = useFieldErrors(MESSAGES);
  const err = (name: string) =>
    errors[name] && (
      <small id={`${name}-err`} className={styles.fieldError}>
        {errors[name]}
      </small>
    );

  // Mirrors the server's checks (lib/apply.ts) so a wrong file is caught before sending.
  const pickCv = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files?.[0];
    if (!file) return clearCv();
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    const problem = !CV_ACCEPT.split(",").includes(`.${ext}`)
      ? "Please choose a PDF or Word file."
      : file.size > CV_MAX
        ? "Your CV must be 3 MB or smaller."
        : "";
    setCvError(problem);
    e.currentTarget.setCustomValidity(problem);
    const kb = file.size / 1024;
    setCv({
      name: file.name,
      size: kb < 1024 ? `${Math.ceil(kb)} KB` : `${(kb / 1024).toFixed(1)} MB`,
    });
  };
  const clearCv = () => {
    if (cvInput.current) {
      cvInput.current.value = "";
      cvInput.current.setCustomValidity("");
    }
    setCv(null);
    setCvError("");
  };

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
    if (!check(form)) return;
    setState("sending");
    let failed = "";
    try {
      const res = await fetch("/api/apply", { method: "POST", body: new FormData(form) });
      const data: { ok?: boolean; error?: string } = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        form.reset();
        clearCv();
        reset();
      } else failed = data.error || "Something went wrong on our side.";
    } catch {
      failed = "We couldn’t reach our server. Please check your connection.";
    }
    if (widget.current) window.turnstile?.reset(widget.current);
    setError(failed);
    setState(failed ? "error" : "sent");
  };

  return (
    <form
      className={styles.form}
      onSubmit={onSubmit}
      onChange={onFix}
      onInput={onFix}
      noValidate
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
          This form needs JavaScript. You can also email your CV to{" "}
          <a href={`mailto:${site.careersEmail}`}>{site.careersEmail}</a>.
        </p>
      </noscript>
      <label>
        <span>
          Role <i aria-hidden="true">*</i>
        </span>
        <select name="role" required defaultValue={ROLES.length === 1 ? ROLES[0] : ""}>
          <option value="" disabled>
            Choose a role
          </option>
          {ROLES.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        {err("role")}
      </label>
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
            Email <i aria-hidden="true">*</i>
          </span>
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
          {err("email")}
        </label>
      </div>
      <div className={styles.row}>
        <label>
          <span>
            Phone or WhatsApp <i aria-hidden="true">*</i>
          </span>
          <input name="phone" type="tel" autoComplete="tel" required maxLength={30} />
          {err("phone")}
        </label>
        <label>
          <span>
            City <i aria-hidden="true">*</i>
          </span>
          <input name="city" type="text" autoComplete="address-level2" required maxLength={60} />
          {err("city")}
        </label>
      </div>
      <label>
        <span>LinkedIn profile (optional)</span>
        <input
          name="linkedin"
          type="url"
          maxLength={200}
          placeholder="https://www.linkedin.com/in/your-name"
        />
        {err("linkedin")}
      </label>
      <div className={styles.field}>
        <label htmlFor="cv">
          <span>
            CV <i aria-hidden="true">*</i>
          </span>
        </label>
        {/* The real file input covers the whole box, so clicking and dropping a file both work natively. */}
        <div
          className={`${styles.drop} ${over ? styles.over : ""} ${cv ? styles.has : ""} ${cvError || errors.cv ? styles.bad : ""}`}
        >
          <input
            ref={cvInput}
            id="cv"
            name="cv"
            type="file"
            accept={CV_ACCEPT}
            required
            aria-describedby="cv-hint"
            onChange={pickCv}
            onDragEnter={() => setOver(true)}
            onDragLeave={() => setOver(false)}
            onDrop={() => setOver(false)}
          />
          <span className={styles.dropIcon} aria-hidden="true">
            {cv ? (
              <svg viewBox="0 0 24 24">
                <path d="M7 3h7l5 5v13H7z" />
                <path d="M14 3v5h5M9.5 14.5l2 2 3.5-4" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24">
                <path d="M12 16V4M7 9l5-5 5 5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" />
              </svg>
            )}
          </span>
          <span className={styles.dropText}>
            {cv ? (
              <>
                <b>{cv.name}</b>
                <span>
                  {cv.size}
                  <span className={styles.replace}>
                    {" "}
                    · Click or drop another file to replace it
                  </span>
                </span>
              </>
            ) : (
              <>
                <b>
                  Drop your CV here, or <u>browse</u>
                </b>
                <span id="cv-hint">PDF or Word, up to 3 MB</span>
              </>
            )}
          </span>
          {cv && (
            <button type="button" className={styles.dropRemove} onClick={clearCv}>
              Remove
            </button>
          )}
        </div>
        {(cvError || errors.cv) && (
          <small id="cv-err" className={styles.fieldError}>
            {cvError || errors.cv}
          </small>
        )}
      </div>
      <label>
        <span>Why this role? (optional)</span>
        <textarea
          name="message"
          rows={4}
          maxLength={1500}
          placeholder="A few lines about your experience and when you could start."
        />
      </label>
      <div className={styles.field}>
        <label className={styles.consent}>
          <input type="checkbox" name="consent" value="yes" required />
          <span>
            I agree that Taskkeeper may use my details and CV to review my application, as described
            in the <Link href="/privacy">Privacy Policy</Link>. <i aria-hidden="true">*</i>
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
        {state === "sending" ? "Sending…" : "Send your application"} <Arrow />
      </button>
      <p className={styles.done} role="status">
        {state === "sending" && "Sending your application…"}
        {state === "sent" &&
          "Thanks, we’ve got your application. If your profile fits, we’ll email you to book a short call."}
      </p>
      <div role="alert">
        {state === "error" && (
          <p className={styles.error}>
            Sorry, your application didn’t send. {error} Please try again, or email your CV to{" "}
            <a href={`mailto:${site.careersEmail}`}>{site.careersEmail}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
