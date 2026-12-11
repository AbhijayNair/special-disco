import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export to ./out, deployed to GitHub Pages.
  // Note: cacheComponents and partialPrefetching are not supported with
  // `output: "export"`, so they are intentionally left off.
  output: "export",
  images: {
    // No image optimization server on GitHub Pages.
    unoptimized: true,
  },
  reactCompiler: true,
};

export default nextConfig;
