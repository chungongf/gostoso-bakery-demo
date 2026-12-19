import type { NextConfig } from "next";

// GitHub Pages project site: https://chungongf.github.io/gostoso-bakery-demo/
const basePath = "/gostoso-bakery-demo";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath,
  assetPrefix: `${basePath}/`,
  trailingSlash: true,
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
