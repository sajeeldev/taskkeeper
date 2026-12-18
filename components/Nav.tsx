"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { site } from "@/content/site";
import styles from "./Nav.module.css";

type Menu = "services" | "mobile" | null;

export default function Nav() {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const svcBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Menu>(null);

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

  // Open menu: the mobile menu focuses its first link; Escape (back to the button) or a click outside closes either.
  useEffect(() => {
    if (!open) return;
    if (open === "mobile") panel.current?.querySelector("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        (open === "mobile" ? menuBtn : svcBtn).current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const close = () => setOpen(null);
  const toggle = (m: Menu) => setOpen((o) => (o === m ? null : m));
  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header
      ref={header}
      className={styles.nav}
      data-theme="dark"
      // Tabbing out of the header closes any open menu.
      onBlur={(e) => {
        if (open && !e.currentTarget.contains(e.relatedTarget)) close();
      }}
      // Following any link closes the menus.
      onClick={(e) => (e.target as Element).closest("a") && close()}
    >
      <div className={styles.bar}>
        <Link className="brand" href="/" aria-label="Taskkeeper home">
          <Logo />
          <span>{site.name}</span>
        </Link>
        <nav aria-label="Main" className={styles.links}>
          <ul>
            <li
              // Tabbing past the last service closes the dropdown.
              onBlur={(e) => {
                if (open === "services" && !e.currentTarget.contains(e.relatedTarget)) close();
              }}
            >
              <button
                ref={svcBtn}
                type="button"
                className={styles.drop}
                aria-expanded={open === "services"}
                aria-controls="services-menu"
                onClick={() => toggle("services")}
              >
                Services
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M3 4.5 6 7.5 9 4.5" />
                </svg>
              </button>
              <div id="services-menu" className={styles.mega} hidden={open !== "services"}>
                {site.serviceGroups.map((g) => (
                  <div key={g.label}>
                    <p className={styles.group}>{g.label}</p>
                    <ul>
                      {g.links.map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} aria-current={current(l.href)}>
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <p className={styles.all}>
                  <Link href="/services">All services</Link>
                  <a href={site.bookingUrl}>Not sure? Book a free workflow review</a>
                </p>
              </div>
            </li>
            {site.nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={current(l.href)}>
                  {l.label}
                </Link>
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
            aria-expanded={open === "mobile"}
            aria-controls="site-menu"
            onClick={() => toggle("mobile")}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              {open === "mobile" ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 7h14M3 13h14" />}
            </svg>
          </button>
        </div>
      </div>

      <div ref={panel} id="site-menu" className={styles.panel} hidden={open !== "mobile"}>
        <nav aria-label="Menu">
          <p className={styles.group}>Services</p>
          <ul className={styles.sub}>
            {site.services.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={current(l.href)}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul>
            {site.company.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={current(l.href)}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <a className="btn btn-go" href={site.bookingUrl}>
            Book a free workflow review
          </a>
          <Link className="btn btn-ghost" href={site.contactUrl}>
            Send us a message
          </Link>
        </nav>
      </div>
    </header>
  );
}
