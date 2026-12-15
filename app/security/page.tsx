import { HeroPanel } from "../components/HeroPanel";
import { CallToAction, Hero, Section, SectionHeading, StatusTag } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";
import { coreRepoUrl } from "../lib/site";

export const metadata = pageMetadata(
  "Security and trust: what is implemented, verified and still open",
  "How Parmana connects authorization decisions to execution evidence, how that evidence is verified, the testing behind it, and what is not yet implemented or independently audited.",
  "/security",
);

const implemented = [
  "Authorization decisions are deterministic: the first matching rule decides, and each decision names the policy version it used.",
  "Records are canonical and signed with Ed25519. A record changed after signing fails verification.",
  "An offline verifier, in TypeScript and Python, checks a record against a public key you choose, without access to Parmana.",
  "A signed approval covers one exact action and is consumed once.",
  "If a connector does not answer, the record says the outcome is unknown. It does not assume success.",
];

const testing = [
  "Continuous integration runs the build, lint, type checks and the test suite on every push.",
  "An evaluation suite runs 16 attack scenarios. The scenarios and the result are published in the repository.",
  "Fault-injection tests make the storage and signing steps fail on purpose, and check that nothing is released.",
  "Mutation testing breaks the security code on purpose and checks that the tests notice. Fuzz tests send damaged requests and require a clear refusal.",
  "A threat model lists each threat, the control that addresses it, and the risk that remains.",
];

const notClaimed = [
  "Independent audit. Internal reviews have traced the execution path. These were not independent audits.",
  "Regulatory approval or certification. Standards are mapped, not certified: OWASP, the EU AI Act, the NIST AI RMF, ISO/IEC 42001 and RBI guidance.",
  "Sustained production volume, high availability, or multi-tenant production operation.",
  "Live business transactions. No connector has yet run end to end against a live business system.",
];

const heroVisual = (
  <HeroPanel
    caption="From record to independent check"
    items={[
      { label: "Canonical record", note: "One fixed form before anything is signed" },
      { label: "Ed25519 signature", note: "A record changed after signing fails", tone: "highlight" },
      { label: "Offline verification", note: "Checked with the public key you trust", tone: "ok" },
      { label: "Unknown outcome", note: "A silent connector is recorded as unknown, not success" },
    ]}
  />
);

export default function EvidencePage() {
  return (
    <>
      <Hero
        eyebrow="Security and trust"
        title="Evidence that an outsider can verify, without trusting Parmana." visual={heroVisual}
      >
        <p>
          Parmana connects the authorization decision with the outcome in one signed record. This page states what is implemented, what was tested, and what has not been shown.
        </p>
      </Hero>

      <Section tone="light" label="Implemented">
        <SectionHeading
          eyebrow="Implemented"
          title="Capabilities in the current code"
          text={<p>These are in the code and covered by tests in the open-source repository. They are the basis of the claims on this site. <StatusTag status="implemented" /></p>}
        />
        <ul className="checklist">
          {implemented.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Section>

      <Section tone="soft" label="Testing">
        <SectionHeading
          eyebrow="Testing"
          title="How the code is tested, and what those tests do and do not show."
          text={<p>Test results are published with the source. To reproduce them, follow the quick start in the repository.</p>}
        />
        <ul className="checklist">
          {testing.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="cta-row" style={{ marginTop: "var(--space-6)" }}>
          <a className="button button-ghost" href={`${coreRepoUrl}/blob/main/docs/dev/STATUS-AND-EVIDENCE.md`} target="_blank" rel="noopener noreferrer">
            Status and evidence in the repository <span aria-hidden="true">↗</span>
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
          <a className="button button-ghost" href={`${coreRepoUrl}/blob/main/docs/internal/CLAIMS.md`} target="_blank" rel="noopener noreferrer">
            Claims you can check <span aria-hidden="true">↗</span>
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
      </Section>

      <Section tone="light" label="Try it yourself">
        <SectionHeading
          eyebrow="Reproduce"
          title="Run the build, the tests and the evaluation on your own machine."
          text={<p>The repository runs without a configuration file or credentials. It needs Node.js 24.</p>}
        />
        <pre className="code-block" aria-label="Quick start commands">
          <code>{`git clone https://github.com/pavancharak/parmana-core.git
cd parmana-core
npm ci
npm run build
npm test
npm run evaluate`}</code>
        </pre>
      </Section>

      <Section tone="soft" label="Under development and planned">
        <div className="grid-2">
          <div>
            <SectionHeading eyebrow="In development" title="Parts that exist but are not yet default" />
            <ul className="checklist">
              <li>Per-agent authority grants are implemented and opt-in. No shipped policy requires them yet.</li>
              <li>Hybrid signing alongside Ed25519 is under development in the SDKs.</li>
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Planned" title="Not yet implemented" />
            <ul className="checklist">
              <li>Checking actions that agents take by calling business systems directly, without the gateway.</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="light" label="Not claimed">
        <SectionHeading
          eyebrow="Not claimed"
          title="What this evidence does not establish."
          text={<p>The site will not present these as achieved.</p>}
        />
        <ul className="checklist">
          {notClaimed.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="note">
          Parmana is an early-stage prototype. It has not been independently audited and is not certified or approved by any regulator. Read the stated limits before you rely on any control.
        </p>
      </Section>

      <CallToAction
        heading="Ask for a walkthrough of one record."
        text="We will trace one action from the declared rule to the outcome, and you can verify the record with the public key you choose."
      />
    </>
  );
}
