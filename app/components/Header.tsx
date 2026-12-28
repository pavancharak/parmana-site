"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { bookingUrl, navItems, siteName } from "../lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label={`${siteName}, home`} onClick={() => setOpen(false)}>
          <Image src="/icon.svg" alt="" width={28} height={28} unoptimized />
          <span>Parmana</span>
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          {navItems.map((item) =>
            item.external ? (
              <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">
                {item.label}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            ) : (
              <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="header-actions">
          <a className="btn btn--primary btn--small" href={bookingUrl} target="_blank" rel="noopener noreferrer">
            Request a technical briefing
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true">{open ? "×" : "☰"}</span>
          </button>
        </div>
      </div>

      <nav id="mobile-nav" className={`nav-mobile${open ? " is-open" : ""}`} aria-label="Mobile">
        <div className="wrap">
          {navItems.map((item) =>
            item.external ? (
              <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                {item.label}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            ) : (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ),
          )}
          <a className="btn btn--primary" href={bookingUrl} target="_blank" rel="noopener noreferrer">
            Request a technical briefing
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
