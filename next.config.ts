import type { NextConfig } from "next";

/**
 * GitHub Pages serves a project site from /<repo-name>/. The deploy workflow
 * passes that prefix in PAGES_BASE_PATH (empty for a <user>.github.io repo or a
 * custom domain), so local dev keeps working at the root.
 */
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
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
