import type { NextConfig } from "next";
import { bookingUrl } from "./app/lib/site";

// Routes from earlier versions of the site move permanently, so existing links keep working.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/problem", destination: "/", permanent: true },
      { source: "/problems", destination: "/", permanent: true },
      { source: "/business", destination: "/", permanent: true },
      { source: "/platform", destination: "/technology", permanent: true },
      { source: "/architecture", destination: "/technology", permanent: true },
      { source: "/developers", destination: "/technology", permanent: true },
      { source: "/engineering", destination: "/technology", permanent: true },
      { source: "/authority", destination: "/how-it-works", permanent: true },
      { source: "/evidence", destination: "/technology", permanent: true },
      { source: "/use-cases/:slug", destination: "/use-cases", permanent: true },
      { source: "/contact", destination: bookingUrl, permanent: false },
      { source: "/research", destination: "/about", permanent: true },
      { source: "/vision", destination: "/about", permanent: true },
      { source: "/team", destination: "/about", permanent: true },
      { source: "/careers", destination: "/about", permanent: true },
      { source: "/ai-will-change-human-work", destination: "/about", permanent: true },
      { source: "/license", destination: "https://docs.parmanasystems.com/license", permanent: true },
    ];
  },
};

export default nextConfig;
