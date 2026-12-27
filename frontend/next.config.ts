import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable Next.js Cache Components
  cacheComponents: true,

  // Enable Partial Prefetching
  partialPrefetching: true,

  // Allow local network access during development
  allowedDevOrigins: [
    "192.168.2.1",
  ],

  // Image optimization
  images: {
    qualities: [75, 90, 100],

    formats: [
      "image/avif",
      "image/webp",
    ],
  },
};

export default nextConfig;