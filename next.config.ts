import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.PAGES_BUILD === "true" ? "export" : undefined,
  trailingSlash: true,
  devIndicators: false,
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
