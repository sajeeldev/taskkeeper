import type { NextConfig } from "next";

// Hosted on Vercel: pages are prerendered, and app/api/contact runs as a function (see docs/Taskkeeper_Tech_Stack.md).
// Images stay unoptimized: they are pre-sized WebP, so Vercel's image optimisation (and its free-plan limits) isn't needed.
const nextConfig: NextConfig = {
  images: { unoptimized: true },
};

export default nextConfig;
