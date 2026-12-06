"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    __rv: () => IntersectionObserver;
    __rvio?: IntersectionObserver;
  }
}

// Adds .in to every [data-rv] element as it scrolls into view (styles in globals.css).
// Elements inside [data-hero] animate in with CSS alone. The inline script runs while the HTML
// parses, so content in the first screen shows without waiting for React to load; the effect
// re-scans after each client navigation.
const script = `window.__rv=function(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:0.01,rootMargin:"0px 0px -6% 0px"});document.querySelectorAll("[data-rv]:not(.in)").forEach(function(el){if(!el.closest("[data-hero]"))io.observe(el)});return io};window.__rvio=window.__rv()`;

export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    window.__rvio?.disconnect();
    const io = (window.__rvio = window.__rv());
    return () => io.disconnect();
  }, [pathname]);

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
