import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { PlatformFlow } from "../components/Diagrams";
import { pageMetadata } from "../lib/metadata";
import { docsUrl, githubUrl } from "../lib/site";

export const metadata = pageMetadata(
  "Technology: deterministic authorization and signed execution evidence",
  "The design principles behind Parmana: deterministic authorization decisions, canonical records, Ed25519 signing, trust-root verification, fail-closed enforcement and immutable evidence. Each is labelled by its status.",
  "/technology",
);

type Status = "Implemented" | "Under development" | "Planned";

const principles: { title: string; status: Status; text: string }[] = [
  {
    title: "Deterministic authorization decisions",
    status: "Implemented",
    text: "Policies are evaluated in order, and the first matching rule decides. The same request against the same policy gives the same decision. If no rule matches, the action is refused.",
  },
  {
    title: "Canonical records",
    status: "Implemented",
    text: "Authorization and execution records are serialized in one canonical form before they are signed, so the same content always produces the same bytes.",
  },
  {
    title: "Cryptographic signing and verification",
    status: "Implemented",
    text: "Records are signed with Ed25519. A record that is changed after signing fails verification.",
  },
  {
    title: "Trust-root based verification",
    status: "Implemented",
    text: "The verifier checks a record against the public key you choose to trust. It does not establish who owns that key. Confirming the key is a separate step for the business.",
  },
  {
    title: "Fail-closed enforcement",
    status: "Implemented",
    text: "In the gateway, policy and signal binding is fail-closed: if the state cannot be read, the action is not executed. Any opt-out has to be explicitly named. If a connector does not answer, the outcome is recorded as unknown rather than assumed to be successful.",
  },
  {
    title: "Immutable evidence records",
    status: "Implemented",
    text: "Trust records are stored as immutable headers, and status changes are appended as history rather than overwritten.",
  },
  {
    title: "Independent verification",
    status: "Implemented",
    text: "An offline verifier, available in TypeScript and Python, checks a record without access to Parmana or to your AI system.",
  },
  {
    title: "API and SDK integration",
    status: "Implemented",
    text: "Actions reach Parmana through the gateway API. Connectors are built with connector SDKs in TypeScript and Python.",
  },
];

const underDevelopment = [
  "Per-agent authority grants are implemented and opt-in. They are not yet required by the shipped policies.",
  "Hybrid signatures alongside Ed25519 are under development in the SDKs.",
];

const planned = [
  "Parmana checking actions that agents take by calling business systems directly, without the gateway.",
  "Connector coverage and policy templates for the full set of use cases on the use-cases page.",
];

const resources = [
  { href: docsUrl, label: "Developer guide", note: "Setup, API and SDK reference." },
  { href: `${githubUrl}/parmana-core`, label: "parmana-core on GitHub", note: "Gateway, policy engine, signing and storage code." },
  { href: `${githubUrl}/parmana-connectors`, label: "parmana-connectors on GitHub", note: "Connector code for supported systems." },
  { href: `${githubUrl}/parmana-verifier`, label: "parmana-verifier on GitHub", note: "The offline verifier." },
];

export default function TechnologyPage() {
  return (
    <>
      <Hero
        eyebrow="Technology"
        title="Deterministic decisions, canonical records, signed evidence."
        actions={
          <>
            <a className="button button-primary" href={docsUrl} target="_blank" rel="noopener noreferrer">
              Developer guide <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <a className="button button-ghost" href="/how-it-works">See a worked example</a>
          </>
        }
      >
        <p>
          For developers and security researchers. Each principle below is labelled with its current status. Nothing is listed as implemented unless it is in the code and covered by tests.
        </p>
      </Hero>

      <Section tone="light" label="Design principles">
        <SectionHeading
          eyebrow="Design principles"
          title="How an authorization decision is made, recorded and checked"
        />
        <ul className="rule-list">
          {principles.map((p) => (
            <li key={p.title}>
              <p className="eyebrow">{p.status}</p>
              <p className="rule-item-title">{p.title}</p>
              <p className="rule-item-text">{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="soft" label="Where the boundary sits">
        <SectionHeading
          eyebrow="Execution architecture"
          title="The agent proposes. The gateway decides. The evidence is verified separately."
          text={<p>The gateway sits between the agent and the business system. It is the only path to the system for supported connectors. Authorization is checked before execution, and the signed record is verifiable afterwards.</p>}
        />
        <PlatformFlow />
      </Section>

      <Section tone="light" label="Under development and planned">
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

      <Section tone="soft" label="Resources">
        <SectionHeading
          eyebrow="Resources"
          title="Code, documentation and demonstrations"
          text={<p>The repositories below are public. The developer guide holds the API and SDK reference. The worked refund example and the authorization demonstration on the home page are illustrations, not a deployed system.</p>}
        />
        <ul className="rule-list">
          {resources.map((r) => (
            <li key={r.href}>
              <p className="rule-item-title">
                <a href={r.href} target="_blank" rel="noopener noreferrer">
                  {r.label} <span aria-hidden="true">↗</span>
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </p>
              <p className="rule-item-text">{r.note}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CallToAction
        heading="Review the design with us before you integrate."
        text="Tell us which system your agent would call and what authority it needs. We’ll walk through the policy, the check, and the record it would produce."
      />
    </>
  );
}
