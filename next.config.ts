import type { NextConfig } from "next";

// Legacy routes from the previous site. Each one moves permanently to its new home,
// so existing links and search results keep working.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/problems", destination: "/problem", permanent: true },
      { source: "/architecture", destination: "/how-it-works", permanent: true },
      { source: "/authority", destination: "/platform", permanent: true },
      { source: "/engineering", destination: "/platform", permanent: true },
      { source: "/business", destination: "/use-cases", permanent: true },
      { source: "/team", destination: "/about", permanent: true },
      { source: "/vision", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
