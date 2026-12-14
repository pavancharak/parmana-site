import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { MobileNav } from "./MobileNav";
import { positioning } from "../lib/positioning";
import { bookingUrl, externalLinks, footerGroups, primaryNav, siteBanner, siteName } from "../lib/site";

export function SiteBanner() {
  if (!siteBanner.text) return null;

  return (
    <div className="site-banner">
      <div className="wrap site-banner-inner">
        <p>{siteBanner.text}</p>
        <Link href={siteBanner.href}>
          {siteBanner.linkLabel} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="wordmark" href="/" aria-label={`${siteName} home`}>
          <Image src="/logo-mark.svg" alt="" width={28} height={28} unoptimized />
          <span>{siteName}</span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <ul>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <Link className="button button-primary button-small" href="/contact">Discuss a pilot</Link>
          <MobileNav items={primaryNav} bookingHref={bookingUrl} />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <Link className="wordmark" href="/" aria-label={`${siteName} home`}>
              <Image src="/logo-mark.svg" alt="" width={28} height={28} unoptimized />
              <span>{siteName}</span>
            </Link>
            <p>{positioning.footer}</p>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <p className="footer-heading">{group.title}</p>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="footer-heading">Resources</p>
              <ul>
                {externalLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label} <span aria-hidden="true">↗</span>
                      <span className="visually-hidden"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
                    Book a call <span aria-hidden="true">↗</span>
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {siteName}. Source code under Apache 2.0.</span>
          <span>Early-stage prototype. Read the stated limits before you rely on any control.</span>
        </div>
      </div>
    </footer>
  );
}

export function Hero({
  eyebrow,
  title,
  children,
  actions,
  visual,
  id,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  actions?: ReactNode;
  visual?: ReactNode;
  id?: string;
}) {
  return (
    <section className="hero" id={id}>
      <div className={`wrap hero-inner${visual ? " hero-split" : ""}`}>
        <div className="hero-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display">{title}</h1>
          {children ? <div className="lede">{children}</div> : null}
          {actions ? <div className="cta-row">{actions}</div> : null}
        </div>
        {visual ? <div className="hero-visual">{visual}</div> : null}
      </div>
    </section>
  );
}

export function Section({
  id,
  tone = "light",
  children,
  label,
}: {
  id?: string;
  tone?: "light" | "soft" | "dark";
  children: ReactNode;
  label?: string;
}) {
  return (
    <section id={id} className={`section section-${tone}`} aria-label={label}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  id,
}: {
  eyebrow?: string;
  title: string;
  text?: ReactNode;
  id?: string;
}) {
  return (
    <div className="section-heading">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 id={id} className="h2">{title}</h2>
      {text ? <div className="section-copy">{text}</div> : null}
    </div>
  );
}

// Status labels. Every capability on the site carries one of these, and they mean the same thing everywhere.
export const statusLabels = {
  implemented: "Implemented",
  demonstrable: "Demonstrable",
  development: "In development",
  planned: "Planned",
} as const;

export type Status = keyof typeof statusLabels;

export function StatusTag({ status }: { status: Status }) {
  return <span className={`status status-${status}`}>{statusLabels[status]}</span>;
}

export function CallToAction({
  heading,
  text,
  primary = { href: "/contact", label: "Discuss a pilot" },
  secondary = { href: "/developers", label: "Explore the developer documentation" },
}: {
  heading: string;
  text: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  const secondaryExternal = secondary.href.startsWith("http");
  return (
    <section className="section section-dark closing" aria-labelledby="closing-heading">
      <div className="wrap closing-inner">
        <p className="eyebrow eyebrow-light">Next step</p>
        <h2 id="closing-heading" className="h2 h2-light">{heading}</h2>
        <p className="closing-copy">{text}</p>
        <div className="cta-row">
          <Link className="button button-light" href={primary.href}>{primary.label}</Link>
          {secondaryExternal ? (
            <a className="button button-ghost-light" href={secondary.href} target="_blank" rel="noopener noreferrer">
              {secondary.label} <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          ) : (
            <Link className="button button-ghost-light" href={secondary.href}>{secondary.label}</Link>
          )}
        </div>
      </div>
    </section>
  );
}
