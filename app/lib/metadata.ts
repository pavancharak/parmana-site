import type { Metadata } from "next";
import { siteName } from "./site";

// Builds consistent metadata for a page: canonical URL, Open Graph and Twitter.
// The layout's title template appends " | Parmana Systems" to `title`.
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | ${siteName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
