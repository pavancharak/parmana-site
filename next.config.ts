import type { NextConfig } from "next";

// Routes from earlier versions of the site. Each moves permanently to its new home,
// so existing links and search results keep working.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/problems", destination: "/problem", permanent: true },
      { source: "/business", destination: "/problem", permanent: true },
      { source: "/authority", destination: "/how-it-works", permanent: true },
      { source: "/evidence", destination: "/architecture", permanent: true },
      { source: "/engineering", destination: "/developers", permanent: true },
      { source: "/technology", destination: "/developers", permanent: true },
      { source: "/research", destination: "/about", permanent: true },
      { source: "/vision", destination: "/about", permanent: true },
      { source: "/team", destination: "/about", permanent: true },
      { source: "/careers", destination: "/about", permanent: true },
      { source: "/ai-will-change-human-work", destination: "/about", permanent: true },
      { source: "/use-cases/:slug", destination: "/use-cases", permanent: true },
      { source: "/license", destination: "https://docs.parmanasystems.com/license", permanent: true },
    ];
  },
};

export default nextConfig;
