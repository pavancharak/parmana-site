import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "./components/SiteChrome";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Section tone="light" label="Page not found">
      <div className="not-found">
        <p className="eyebrow">404</p>
        <h1 className="h1">This page is not here.</h1>
        <p className="section-copy">
          The page may have moved. These are the main places to start.
        </p>
        <nav aria-label="Suggested pages" className="usecase-jump" style={{ marginTop: "var(--space-6)" }}>
          <Link href="/">Home</Link>
          <Link href="/problem">Why approvals aren’t enough</Link>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/platform">Product</Link>
          <Link href="/use-cases">Examples</Link>
          <Link href="/research">Research</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </Section>
  );
}
