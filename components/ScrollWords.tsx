"use client";

import { useEffect, useRef } from "react";

/** Paragraph whose words darken one by one as it scrolls up the screen (all dark with reduced motion). */
export default function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const words = [...el.children];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ticking = false;
    const frame = () => {
      ticking = false;
      const vh = innerHeight;
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (vh * 0.88 - r.top) / (r.height + vh * 0.4)));
      const n = still ? words.length : Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle("on", i < n));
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
  }, []);

  return (
    <p ref={ref} className={className}>
      {text.split(/\s+/).map((w, i) => (
        <span key={i}>{(i ? " " : "") + w}</span>
      ))}
    </p>
  );
}
