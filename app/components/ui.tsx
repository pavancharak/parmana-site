import Link from "next/link";
import type { ReactNode } from "react";
import { bookingUrl } from "../lib/site";

export function BookCallButton({ label = "Request a technical briefing", variant = "primary" }: { label?: string; variant?: "primary" | "ghost" }) {
  return (
    <a className={`btn btn--${variant}`} href={bookingUrl} target="_blank" rel="noopener noreferrer">
      {label}
      <span aria-hidden="true"> →</span>
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

export function LinkButton({ href, label, variant = "ghost" }: { href: string; label: string; variant?: "primary" | "ghost" }) {
  return (
    <Link className={`btn btn--${variant}`} href={href}>
      {label}
    </Link>
  );
}

export function CtaRow({ children }: { children: ReactNode }) {
  return <div className="cta-row">{children}</div>;
}

export function PageHero({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {children && <div className="lede">{children}</div>}
      </div>
    </section>
  );
}

export function Section({
  id,
  title,
  eyebrow,
  intro,
  tone = "default",
  children,
}: {
  id?: string;
  title: string;
  eyebrow?: string;
  intro?: string;
  tone?: "default" | "tint";
  children: ReactNode;
}) {
  return (
    <section id={id} className={`section section--${tone}`} aria-labelledby={id ? `${id}-title` : undefined}>
      <div className="wrap">
        <header className="section-head">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 id={id ? `${id}-title` : undefined}>{title}</h2>
          {intro && <p className="lede">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

export type Status = "live" | "test" | "staging" | "built" | "conceptual" | "planned";

export function StatusTag({ status }: { status: Status }) {
  const labels: Record<Status, string> = {
    live: "Live tests passed",
    test: "Test mode only",
    staging: "Staging only",
    built: "Built, not run live",
    conceptual: "Conceptual",
    planned: "Planned",
  };
  return <span className={`status status--${status}`}>{labels[status]}</span>;
}
