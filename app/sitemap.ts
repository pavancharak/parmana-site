import type { MetadataRoute } from "next";
import { siteUrl } from "./lib/site";
import { useCases } from "./lib/useCases";

const staticRoutes = [
  "",
  "/problem",
  "/how-it-works",
  "/platform",
  "/solutions",
  "/solutions/fintech",
  "/solutions/enterprise",
  "/security",
  "/developers",
  "/about",
  "/contact",
  "/careers",
  "/ai-will-change-human-work",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    ...staticRoutes,
    ...useCases.map((u) => `/solutions/workflows/${u.slug}`),
  ];
  return routes.map((path) => ({
    url: `${siteUrl}${path || "/"}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
