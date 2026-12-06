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
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <a className="button button-primary button-small" href="/contact">Contact</a>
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
                      <a href={link.href}>{link.label}</a>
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
          <span>© {new Date().getFullYear()} {siteName}. Licensed under Apache 2.0.</span>
          <span>Early stage. Read the limits before you rely on any control.</span>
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
  tone = "light",
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  actions?: ReactNode;
  visual?: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <section className={`hero hero-${tone}`}>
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
  align = "start",
}: {
  eyebrow?: string;
  title: string;
  text?: ReactNode;
  id?: string;
  align?: "start" | "center";
}) {
  return (
    <div className={`section-heading section-heading-${align}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 id={id} className="h2">{title}</h2>
      {text ? <div className="section-copy">{text}</div> : null}
    </div>
  );
}

export function CallToAction({
  heading,
  text,
  primary = { href: "/contact", label: "Contact Parmana Systems" },
  secondary = { href: bookingUrl, label: "Book a call", external: true },
}: {
  heading: string;
  text: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string; external?: boolean };
}) {
  return (
    <section className="section section-dark closing">
      <div className="wrap closing-inner">
        <p className="eyebrow eyebrow-light">Parmana Systems</p>
        <h2 className="h2 h2-light">{heading}</h2>
        <p className="closing-copy">{text}</p>
        <div className="cta-row">
          <a className="button button-light" href={primary.href}>{primary.label}</a>
          <a
            className="button button-ghost-light"
            href={secondary.href}
            {...(secondary.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {secondary.label}
            {secondary.external ? <span aria-hidden="true"> ↗</span> : null}
          </a>
        </div>
      </div>
    </section>
  );
}
