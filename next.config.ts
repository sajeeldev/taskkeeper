import type { NextConfig } from "next";

// Static export for Cloudflare Pages (see docs/Taskkeeper_Tech_Stack.md).
// cacheComponents and partialPrefetching are not supported with output: "export".
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
