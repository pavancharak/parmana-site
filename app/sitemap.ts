import type { MetadataRoute } from "next";
import { siteUrl } from "./lib/site";

const routes = [
  "/",
  "/problem",
  "/platform",
  "/how-it-works",
  "/architecture",
  "/use-cases",
  "/developers",
  "/about",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
