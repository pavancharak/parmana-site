import type { Metadata } from "next";
import "./globals.css";

const siteName = "Parmana";
const tagline = "Let AI agents work for your business. Keep control of what they can do.";
const description =
  "Parmana helps businesses set clear limits for AI agents, check actions before they happen and keep records of the decisions and reported results.";

export const metadata: Metadata = {
  metadataBase: new URL("https://parmanasystems.com"),
  title: {
    default: "Parmana | Let AI agents work for your business. Keep control of what they can do.",
    template: "%s | Parmana",
  },
  description,
  manifest: "/site.webmanifest",
  icons: {
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  keywords: [
    "AI agent business rules",
    "AI agent limits",
    "AI approvals",
    "records others can check",
    "AI audit trail",
    "records of what happened",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    siteName,
    type: "website",
    title: "Parmana | A way to keep control as AI agents act for your business",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Parmana | A way to keep control as AI agents act for your business",
    description,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: siteName,
              url: "https://parmanasystems.com",
              slogan: tagline,
              description,
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
