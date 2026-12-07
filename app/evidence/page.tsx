import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "Evidence and trust: cryptographic execution evidence",
  "How Parmana records authorization decisions and outcomes as canonical, signed evidence that anyone can verify independently, and what is not yet implemented.",
  "/evidence",
);

const implemented = [
  {
    title: "Deterministic authorization",
    text: "Policies are evaluated in order, and the first matching rule decides. The same request against the same policy gives the same decision.",
  },
  {
    title: "Canonical records",
    text: "Authorization and execution records are serialized in one canonical form before they are signed, so the same content always gives the same bytes.",
  },
  {
    title: "Cryptographic signing and verification",
    text: "Records are signed with Ed25519. A record that is changed after signing fails verification.",
  },
  {
    title: "Independent verification",
    text: "An offline verifier, available in TypeScript and Python, checks a record against a public key without access to Parmana or your AI system.",
  },
  {
    title: "Single use",
    text: "A signed approval is consumed once. Its nonce is recorded, so the same approval cannot authorize a second action.",
  },
  {
    title: "Unknown outcomes are recorded as unknown",
    text: "If a connector cannot be reached or does not answer, the record says the outcome is unknown. It does not assume success.",
  },
];

const underDevelopment = [
  "Per-agent authority grants are implemented and opt-in. They are not yet required by the shipped policies.",
  "Hybrid signatures alongside Ed25519 are under development in the SDKs.",
];

const planned = [
  "Parmana checking actions that agents take by calling business systems directly, without the gateway.",
];

export default function EvidencePage() {
  return (
    <>
      <Hero
        eyebrow="Evidence and trust"
        title="Cryptographic evidence that an outsider can verify without trusting Parmana."
      >
        <p>
          Parmana connects the authorization decision with the outcome, in one signed record. Each capability below is labelled by its current status.
        </p>
      </Hero>

      <Section tone="light" label="Implemented">
        <SectionHeading
          eyebrow="Implemented"
          title="Capabilities in the current prototype"
          text={<p>These are in the code and covered by tests. They are the basis of the claims on this site.</p>}
        />
        <ul className="rule-list">
          {implemented.map((i) => (
            <li key={i.title}>
              <p className="rule-item-title">{i.title}</p>
              <p className="rule-item-text">{i.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="soft" label="Traceability and limits">
        <SectionHeading
          eyebrow="Traceability"
          title="From declared authority to the outcome"
          text={
            <>
              <p>
                A record ties the declared rule, the authorization decision and the execution outcome together, so a reviewer can trace one action back to the authority it was checked against.
              </p>
              <p>
                The verifier confirms that a record matches the key you choose to trust. It does not establish who owns that key. Confirming the key is a separate step for the business.
              </p>
            </>
          }
        />
      </Section>

      <Section tone="light" label="Under development">
        <div className="grid-2">
          <div>
            <SectionHeading eyebrow="Under development" title="In progress" />
            <ul className="checklist">
              {underDevelopment.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Planned" title="Not yet implemented" />
            <ul className="checklist">
              {planned.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="soft" label="Status">
        <SectionHeading
          eyebrow="Status"
          title="An early prototype, stated plainly"
          text={<p>Parmana is an early prototype. It has not been independently audited, and it is not certified or approved by any regulator. Read the limits before you rely on any control.</p>}
        />
      </Section>

      <CallToAction
        heading="Check the evidence yourself before you rely on it."
        text="Ask for a walkthrough of one record, from the declared rule to the outcome, and verify it with the public key you choose."
      />
    </>
  );
}
