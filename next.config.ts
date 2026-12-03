import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain static site to /out,
// which Netlify (or any static host) can serve directly.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
