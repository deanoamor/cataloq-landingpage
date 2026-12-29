import type { NextConfig } from "next";

// Diisi oleh workflow GitHub Pages (mis. "/cataloq-landingpage"); kosong saat lokal.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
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
  ...(basePath && {
    output: "export",
    // belum didukung bersama export statis
    cacheComponents: false,
    partialPrefetching: false,
    basePath,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};

export default nextConfig;
