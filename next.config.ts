import type { NextConfig } from "next";

// Legacy routes from the previous site. Each one moves permanently to its new home,
// so existing links and search results keep working.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/problems", destination: "/problem", permanent: true },
      { source: "/architecture", destination: "/how-it-works", permanent: true },
      { source: "/authority", destination: "/how-it-works", permanent: true },
      { source: "/engineering", destination: "/how-it-works", permanent: true },
      { source: "/platform", destination: "/how-it-works", permanent: true },
      { source: "/business", destination: "/problem", permanent: true },
      { source: "/use-cases", destination: "/problem", permanent: true },
      { source: "/research", destination: "/", permanent: true },
      { source: "/about", destination: "/", permanent: true },
      { source: "/team", destination: "/", permanent: true },
      { source: "/vision", destination: "/", permanent: true },
      { source: "/license", destination: "https://docs.parmanasystems.com/license", permanent: true },
    ];
  },
};

export default nextConfig;
