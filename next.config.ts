import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // GitHub Pages serves the site from /<repo>/, so the Pages workflow sets NEXT_PUBLIC_BASE_PATH.
  basePath: process.env.CX_PREVIEW ? undefined : process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  assetPrefix: process.env.CX_PREVIEW ? "/__CX__" : undefined,
  distDir: process.env.CX_PREVIEW ? ".next-preview" : ".next",
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
