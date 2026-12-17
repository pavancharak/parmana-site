import Link from "next/link";
import { footerGroups, siteName } from "../lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <p style={{ color: "var(--ink)", fontWeight: 650, marginBottom: "0.5rem" }}>{siteName}</p>
            <p style={{ maxWidth: "34ch", fontSize: "0.95rem" }}>
              Execution integrity infrastructure. Parmana makes business decisions enforceable when systems act, and
              provides evidence that anyone can verify.
            </p>
          </div>
          {footerGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer">
                        {link.label}
                        <span className="visually-hidden"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <Link href={link.href}>{link.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-base">
          <p>© {year} {siteName}. Prototype stage. Read the status and limits on the Architecture page.</p>
          <p>
            <Link href="/architecture" style={{ color: "inherit" }}>
              Status and limits
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
