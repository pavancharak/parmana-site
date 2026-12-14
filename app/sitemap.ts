import type { MetadataRoute } from "next";
import { siteUrl } from "./lib/site";
import { useCases } from "./lib/useCases";

const staticRoutes = [
  "",
  "/problem",
  "/how-it-works",
  "/platform",
  "/use-cases",
  "/evidence",
  "/developers",
  "/about",
  "/contact",
  "/careers",
  "/ai-will-change-human-work",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    ...staticRoutes,
    ...useCases.map((u) => `/use-cases/${u.slug}`),
  ];
  return routes.map((path) => ({
    url: `${siteUrl}${path || "/"}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
