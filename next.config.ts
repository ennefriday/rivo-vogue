import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    // A short list of widths keeps the number of generated variants (and cost) down.
    deviceSizes: [480, 640, 828, 1080, 1440, 1920],
    imageSizes: [96, 160, 256, 384],
    qualities: [75],
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  async redirects() {
    return [
      { source: "/academy", destination: "/services/fashion-academy", permanent: false },
    ];
  },
};

export default nextConfig;
