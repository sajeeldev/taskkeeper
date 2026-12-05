"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { site } from "@/content/site";
import styles from "./Nav.module.css";

export default function Nav() {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  // Match the nav's colours to the [data-theme] section under it (set on the DOM, no re-render).
  useEffect(() => {
    const nav = header.current!;
    let ticking = false;
    const frame = () => {
      ticking = false;
      for (const s of document.querySelectorAll<HTMLElement>("[data-theme]")) {
        if (nav.contains(s)) continue;
        const r = s.getBoundingClientRect();
        if (r.top <= 44 && r.bottom > 44) {
          nav.dataset.theme = s.dataset.theme;
          break;
        }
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
  }, [pathname]);

  // Open menu: focus its first link; Escape or a click outside closes it.
  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      ref={header}
      className={styles.nav}
      data-theme="dark"
      // Tabbing out of the header closes the menu.
      onBlur={(e) => {
        if (open && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className={styles.bar}>
        <Link className="brand" href="/" aria-label="Taskkeeper home" onClick={close}>
          <Logo />
          <span>{site.name}</span>
        </Link>
        <nav aria-label="Main" className={styles.links}>
          <ul>
            {site.nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.end}>
          <a className={`btn btn-go ${styles.cta}`} href={site.bookingUrl}>
            <span>
              Book a<span className={styles.long}> free</span> call
            </span>
          </a>
          <button
            ref={menuBtn}
            type="button"
            className={styles.menuBtn}
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 7h14M3 13h14" />}
            </svg>
          </button>
        </div>
      </div>

      <div ref={panel} id="site-menu" className={styles.panel} hidden={!open}>
        <nav aria-label="Menu" onClick={(e) => (e.target as Element).closest("a") && close()}>
          <p className={styles.group}>Services</p>
          <ul className={styles.sub}>
            {site.services.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <ul>
            {site.company.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <a className="btn btn-go" href={site.bookingUrl}>
            Book a free 15-minute call
          </a>
        </nav>
      </div>
    </header>
  );
}
