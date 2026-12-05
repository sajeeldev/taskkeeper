"use client";

import { useEffect, useRef, useState } from "react";

/** Counts down from `from` to 0 once it's well in view (shows 0 straight away with reduced motion). */
export default function Countdown({ from }: { from: number }) {
  const ref = useRef<HTMLElement>(null);
  const [n, setN] = useState(from);

  useEffect(() => {
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(0);
        const t0 = performance.now();
        const run = (t: number) => {
          const k = Math.min(1, (t - t0) / 1600);
          setN(Math.round(from * (1 - k * k * (3 - 2 * k))));
          if (k < 1) raf = requestAnimationFrame(run);
        };
        raf = requestAnimationFrame(run);
      },
      { threshold: 0.6 },
    );
    io.observe(ref.current!);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [from]);

  return <b ref={ref}>{n}</b>;
}
