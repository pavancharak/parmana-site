import { Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "License",
  "How you may use, change and share Parmana Systems software under the Apache 2.0 license, in plain terms.",
  "/license",
);

const licenseUrl = "https://docs.parmanasystems.com/license";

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
    <>
      <Hero eyebrow="License" title="Parmana is licensed under the Apache 2.0 license.">
        <p>
          Parmana is open source. Read the license before you use, change or share it. The license text is the legal document that applies, and the summary below is a plain guide to it.
        </p>
      </Hero>

      <Section tone="light" label="The license">
        <div className="grid-2">
          <div>
            <SectionHeading eyebrow="The license text" title="The Apache License, Version 2.0." />
            <p className="cta-row" style={{ marginTop: "var(--space-5)" }}>
              <a className="button button-primary" href={licenseUrl} target="_blank" rel="noopener noreferrer">
                Read the license <span aria-hidden="true">↗</span>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
          <p className="license-statement">
            The Parmana code is available under the Apache License, Version 2.0, which sets out the permissions, conditions and limits that apply.
          </p>
        </div>
      </Section>

      <Section tone="soft" label="In plain terms">
        <div className="grid-2">
          <div>
            <p className="eyebrow">In plain terms</p>
            <h2 className="h2">What the license allows and asks of you</h2>
          </div>
          <ul className="checklist">
            {plainTerms.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="light" label="Status of this summary">
        <div className="notice" role="note">
          <p>
            <strong>This summary is awaiting legal review.</strong> It was written from the Apache License, Version 2.0 text and has not yet been reviewed by a lawyer or another qualified reviewer. It is not legal advice. If you need certainty for your use, read the full license or ask a lawyer.
          </p>
        </div>
      </Section>
    </>
  );
}
