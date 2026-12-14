"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string };

// Mobile navigation: a disclosure button that controls a panel.
// Closes on Escape and on route change.
export function MobileNav({ items, bookingHref }: { items: Item[]; bookingHref: string }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="mobile-nav">
      <button
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="visually-hidden">{open ? "Close menu" : "Open menu"}</span>
        <span className="menu-toggle-bars" aria-hidden="true" />
      </button>
      <div id={panelId} className="mobile-panel" hidden={!open}>
        <nav aria-label="Mobile navigation">
          <ul>
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link className="button button-primary button-block" href="/contact">Discuss a pilot</Link>
        <a className="button button-ghost button-block" href={bookingHref} target="_blank" rel="noopener noreferrer">
          Book a call <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
