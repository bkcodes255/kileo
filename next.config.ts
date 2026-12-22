import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static, so the build writes plain files to out/ and
  // Cloudflare serves them with no server behind them.
  output: "export",
  // The export has no image optimizer. The images in public/ are already
  // compressed WebP files.
  images: { unoptimized: true },
};

export default nextConfig;
