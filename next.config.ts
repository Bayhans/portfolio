import type { NextConfig } from "next";

// The site is served from https://bayhans.github.io/portfolio/ (GitHub Pages project site)
const basePath = "/portfolio";

const nextConfig: NextConfig = {
  // Static HTML export for GitHub Pages
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // Cache Components and Partial Prefetching are not supported with static exports
  cacheComponents: false,
  partialPrefetching: false,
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
