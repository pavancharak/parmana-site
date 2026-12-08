import type { MetadataRoute } from "next";
import { siteUrl } from "./lib/site";

// Only public, indexable pages. Legacy routes redirect and are not listed.
export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number; changeFrequency: "monthly" | "yearly" }[] = [
    { path: "", priority: 1, changeFrequency: "monthly" },
    { path: "/platform", priority: 0.9, changeFrequency: "monthly" },
    { path: "/problem", priority: 0.9, changeFrequency: "monthly" },
    { path: "/use-cases", priority: 0.8, changeFrequency: "monthly" },
    { path: "/how-it-works", priority: 0.9, changeFrequency: "monthly" },
    { path: "/technology", priority: 0.8, changeFrequency: "monthly" },
    { path: "/evidence", priority: 0.8, changeFrequency: "monthly" },
    { path: "/ai-will-change-human-work", priority: 0.6, changeFrequency: "yearly" },
    { path: "/careers", priority: 0.6, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
  ];
  return routes.map((r) => ({
    url: `${siteUrl}${r.path}`,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
