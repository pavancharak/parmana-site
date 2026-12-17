import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { githubUrl, siteName, siteUrl } from "./lib/site";

const headline = "Your business decisions should control AI. Not its prompts.";
const description =
  "Parmana makes sure the business decisions you approve are followed when AI agents act, and provides evidence of what happened.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName}: ${headline}`,
    template: `%s | ${siteName}`,
  },
  description,
  applicationName: siteName,
  manifest: "/site.webmanifest",
  icons: {
    icon: "/icon.svg",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  keywords: [
    "execution integrity",
    "AI agent controls",
    "business decision enforcement",
    "approval enforcement",
    "verifiable execution records",
  ],
  authors: [{ name: siteName }],
  robots: { index: true, follow: true },
  openGraph: {
    siteName,
    type: "website",
    title: `${siteName}: ${headline}`,
    description,
    url: siteUrl,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName}: ${headline}`,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#1c1f23",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}/logo-mark.svg`,
  description,
  sameAs: [githubUrl],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" style={{ flex: 1 }}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
