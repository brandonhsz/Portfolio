import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export served from Cloudflare Pages (see wrangler.toml).
  output: "export",
  reactStrictMode: true,
  images: {
    // Pages has no Next.js image optimizer; images ship pre-sized from /public.
    unoptimized: true,
  },
};

export default nextConfig;
