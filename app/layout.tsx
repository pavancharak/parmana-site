import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { githubUrl, siteName, siteUrl } from "./lib/site";

const title = "Make your existing business systems ready for autonomous execution";
const description =
  "Parmana lets AI agents act across your business systems while every action stays within the authority your business has granted.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${siteName}: ${title}`, template: `%s | ${siteName}` },
  description,
  applicationName: siteName,
  manifest: "/site.webmanifest",
  icons: {
    icon: "/icon.svg",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  authors: [{ name: siteName }],
  robots: { index: true, follow: true },
  openGraph: { siteName, type: "website", title: `${siteName}: ${title}`, description, url: siteUrl, locale: "en_US" },
  twitter: { card: "summary_large_image", title: `${siteName}: ${title}`, description },
};

export const viewport: Viewport = {
  themeColor: "#101B35",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}/icon.svg`,
  description,
  sameAs: [githubUrl],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
