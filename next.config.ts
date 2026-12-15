import type { NextConfig } from "next";

// Static export: `next build` writes plain HTML/CSS/JS to `out/`, so the site can live on any
// static host (e.g. GitHub Pages). Set BASE_PATH only if it is served from a sub-folder.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.BASE_PATH || undefined,
  images: { unoptimized: true },
  // Compile Tailwind CSS with its Turbopack loader (the Next.js 16 starter's setup).
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"] },
    },
  },
};

export default nextConfig;
