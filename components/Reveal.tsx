"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Adds .in to every [data-rv] element as it scrolls into view (styles in globals.css).
// Elements inside [data-hero] reveal straight away. Re-scans after each client navigation.
export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.01, rootMargin: "0px 0px -6% 0px" },
    );
    const raf: number[] = [];
    document.querySelectorAll("[data-rv]:not(.in)").forEach((el) => {
      if (el.closest("[data-hero]")) raf.push(requestAnimationFrame(() => el.classList.add("in")));
      else io.observe(el);
    });
    return () => {
      io.disconnect();
      raf.forEach(cancelAnimationFrame);
    };
  }, [pathname]);

  return null;
}
