import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteBanner, SiteFooter, SiteHeader } from "./components/SiteChrome";
import { positioning } from "./lib/positioning";
import { githubUrl, siteName, siteUrl } from "./lib/site";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Delegated Authority Enforcement for AI Agents`,
    template: `%s | ${siteName}`,
  },
  description: positioning.summary,
  applicationName: siteName,
  manifest: "/site.webmanifest",
  icons: {
    icon: "/icon.svg",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  keywords: [
    "delegated authority enforcement",
    "AI agent authorization",
    "autonomous system execution integrity",
    "runtime authorization",
    "cryptographic execution evidence",
    "AI agent financial controls",
  ],
  authors: [{ name: siteName }],
  robots: { index: true, follow: true },
  openGraph: {
    siteName,
    type: "website",
    title: `${siteName} | ${positioning.tagline}`,
    description: positioning.summary,
    url: siteUrl,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | ${positioning.tagline}`,
    description: positioning.summary,
  },
};

export const viewport: Viewport = {
  themeColor: "#0E1116",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}/logo-mark.svg`,
  description: positioning.summary,
  sameAs: [githubUrl],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: siteUrl,
  description: positioning.summary,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className={inter.className}>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteBanner />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
