import type { MetadataRoute } from "next";
import { siteUrl } from "./lib/site";

const routes = ["/", "/how-it-works", "/use-cases", "/technology", "/about"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
