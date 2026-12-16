import Link from "next/link";
import { bookingUrl } from "../lib/site";

// Shared page primitives. Keep markup here so every page gets the same rhythm.

type SectionProps = {
  id?: string;
  tone?: "default" | "tint" | "ink";
  children: React.ReactNode;
  label?: string;
};

export function Section({ id, tone = "default", children, label }: SectionProps) {
  const toneClass = tone === "tint" ? " section--tint" : tone === "ink" ? " section--ink" : "";
  return (
    <section id={id} className={`section${toneClass}`} aria-label={label}>
      <div className="wrap">{children}</div>
    </section>
  );
}

type HeadProps = {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
  as?: "h1" | "h2";
};

export function SectionHead({ eyebrow, title, children, as = "h2" }: HeadProps) {
  const Heading = as;
  return (
    <div className="section-head">
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <Heading>{title}</Heading>
      {children}
    </div>
  );
}

type PageHeroProps = {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
};

export function PageHero({ eyebrow, title, children }: PageHeroProps) {
  return (
    <div className="page-hero">
      <div className="wrap">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <div className="lede" style={{ maxWidth: "62ch" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

// Primary CTA opens the booking page in a new tab; secondary is an internal link.
export function PrimaryCta({ label = "Discuss Your Use Case", ghost = false }: { label?: string; ghost?: boolean }) {
  return (
    <a
      className={`button ${ghost ? "button--light" : "button--primary"}`}
      href={bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label} <span aria-hidden="true">↗</span>
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

export function CtaRow({ children }: { children: React.ReactNode }) {
  return <div className="button-row">{children}</div>;
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link className="text-link" href={href}>
      {children} <span aria-hidden="true">→</span>
    </Link>
  );
}

export function StatusTag({ status }: { status: "live" | "partial" | "planned" | "blocked" | "accent" }) {
  const map = {
    live: { cls: "tag--live", label: "Built" },
    partial: { cls: "tag--partial", label: "Partly built" },
    planned: { cls: "tag--planned", label: "Planned" },
    blocked: { cls: "tag--blocked", label: "Not in scope" },
    accent: { cls: "tag--accent", label: "Prototype" },
  } as const;
  const s = map[status];
  return <span className={`tag ${s.cls}`}>{s.label}</span>;
}
