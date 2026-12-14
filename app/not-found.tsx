import Link from "next/link";
import { Hero } from "./components/SiteChrome";
import { pageMetadata } from "./lib/metadata";

export const metadata = pageMetadata("Page not found", "The page you asked for is not on this site.", "/");

export default function NotFound() {
  return (
    <Hero eyebrow="Error 404" title="This page is not on the site.">
      <p>The address may have changed, or it may never have existed.</p>
      <div className="cta-row" style={{ marginTop: "var(--space-5)" }}>
        <Link className="button button-primary" href="/">Go to the home page</Link>
        <Link className="button button-ghost" href="/problem">Read the problem</Link>
      </div>
    </Hero>
  );
}
