import type { NextConfig } from "next";

/**
 * Static export: `npm run build` writes plain HTML/CSS/JS into the `out/` folder.
 * No server code runs in production (Cloudflare Pages free plan, or the nginx Docker image).
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
