"use client";

import { useSyncExternalStore } from "react";

// The clip plays only on wider screens and without reduced motion; otherwise (and in the static HTML) the poster shows.
const QUERY = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";
const subscribe = (cb: () => void) => {
  const mq = matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** Muted, looping background clip with its poster frame. Decorative: hidden from assistive tech. */
export default function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const play = useSyncExternalStore(
    subscribe,
    () => matchMedia(QUERY).matches,
    () => false,
  );
  return play ? (
    <video autoPlay muted loop playsInline preload="auto" poster={poster} aria-hidden="true">
      <source src={src} type="video/mp4" />
    </video>
  ) : (
    // eslint-disable-next-line @next/next/no-img-element -- plain poster frame, images are unoptimized anyway
    <img src={poster} alt="" width={1280} height={720} />
  );
}
