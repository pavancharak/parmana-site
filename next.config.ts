import type { NextConfig } from "next";

// Legacy routes from earlier versions of the site. Each one moves permanently to its new home,
// so existing links and search results keep working.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/problems", destination: "/problem", permanent: true },
      { source: "/business", destination: "/problem", permanent: true },
      { source: "/architecture", destination: "/how-it-works", permanent: true },
      { source: "/authority", destination: "/how-it-works", permanent: true },
      { source: "/engineering", destination: "/developers", permanent: true },
      { source: "/technology", destination: "/developers", permanent: true },
      { source: "/research", destination: "/about", permanent: true },
      { source: "/vision", destination: "/about", permanent: true },
      { source: "/team", destination: "/about#team", permanent: true },
      { source: "/use-cases", destination: "/solutions", permanent: true },
      { source: "/use-cases/:slug", destination: "/solutions/workflows/:slug", permanent: true },
      { source: "/evidence", destination: "/security", permanent: true },
      { source: "/license", destination: "https://docs.parmanasystems.com/license", permanent: true },
    ];
  },
};

export default nextConfig;
