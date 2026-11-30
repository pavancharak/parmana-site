import type { Metadata } from "next";
import "./globals.css";

const siteName = "Parmana";
const tagline = "Give AI agents authority. Keep control of every action.";
const description =
  "Parmana helps businesses define delegated authority, enforce it before covered actions and verify evidence of decisions and outcomes.";

export const metadata: Metadata = {
  metadataBase: new URL("https://parmanasystems.com"),
  title: {
    default: "Parmana | Give AI agents authority. Keep control of every action.",
    template: "%s | Parmana",
  },
  description,
  manifest: "/site.webmanifest",
  icons: {
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  keywords: [
    "AI agent delegation",
    "AI authority",
    "AI approvals",
    "independent verification",
    "AI audit trail",
    "execution evidence",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    siteName,
    type: "website",
    title: "Parmana | Infrastructure for delegating business authority to AI agents",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Parmana | Infrastructure for delegating business authority to AI agents",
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
