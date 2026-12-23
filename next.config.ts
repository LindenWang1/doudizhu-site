import type { NextConfig } from "next";

const hasAddress = Boolean(process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL);
if (process.env.NODE_ENV === "production" && !hasAddress) {
  console.warn("NEXT_PUBLIC_SITE_URL isn't set, so share links and the sitemap will point to localhost.");
}

const nextConfig: NextConfig = {
  // Each language has its own root layout, so the 404 page has to stand on its own.
  experimental: { globalNotFound: true },
  cacheComponents: true,
  partialPrefetching: true,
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
