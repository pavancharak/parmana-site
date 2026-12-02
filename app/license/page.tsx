import type { Metadata } from "next";
import { SiteFooter, SiteHeader, PageIntro } from "../components/SiteChrome";

const title = "License";
const description = "How you may use, change and share Parmana under the Apache 2.0 license, in plain terms.";
const licenseUrl = "https://docs.parmanasystems.com/license";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/license" },
  openGraph: { title, description, url: "/license", siteName: "Parmana", type: "website" },
  twitter: { card: "summary", title, description },
};

const plainTerms = [
  "You may use Parmana for any purpose, including inside a business.",
  "You may change Parmana and share your changes.",
  "If you share Parmana or a changed copy, you must include the license and keep the copyright and attribution notices.",
  "Files you change should be marked as changed.",
  "Contributors give you a patent license for their contributions, subject to the license terms.",
  "The license does not let you use the Parmana name or logo as your own brand.",
  "The software is provided as is, without a warranty.",
];

export default function LicensePage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="License" title="Parmana is licensed under the Apache 2.0 license.">
        <p>Read the license before you use, change or share Parmana. The license text is the legal document that applies. The summary below is a plain guide to it.</p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <div className="license-highlight" role="note">
            <p className="license-statement">
              The Parmana code is made available under the Apache License, Version 2.0. The license text sets out the permissions, conditions and limits that apply.
            </p>
            <div className="cta-row">
              <a className="button" href={licenseUrl} target="_blank" rel="noopener noreferrer">Read the license</a>
            </div>
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap split-text">
          <div>
            <p className="eyebrow">In plain terms</p>
            <h2>What the license allows and asks of you</h2>
          </div>
          <ul className="checklist">
            {plainTerms.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <p className="body">This page is a summary, not legal advice. If you need certainty for your use, read the full license or ask a lawyer.</p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
