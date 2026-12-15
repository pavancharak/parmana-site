import { HeroPanel } from "../components/HeroPanel";
import { CallToAction, Hero, Section, SectionHeading, StatusTag, type Status } from "../components/SiteChrome";
import { ArchitectureFlow } from "../components/Diagrams";
import { pageMetadata } from "../lib/metadata";
import { coreRepoUrl, connectorsRepoUrl, verifierRepoUrl } from "../lib/site";

export const metadata = pageMetadata(
  "Platform: authority definition, authorization, execution and evidence",
  "The Parmana platform: how business authority is defined, how each action is authorized, how execution is enforced, and how evidence is generated and verified. Each capability is labelled by status.",
  "/platform",
);

type Capability = { title: string; text: string; status: Status };

const pillars: { id: string; title: string; question: string; capabilities: Capability[] }[] = [
  {
    id: "authority",
    title: "Authority definition",
    question: "What has the business delegated?",
    capabilities: [
      { title: "Versioned rules", text: "Permitted actions, limits and conditions are written as explicit, versioned policies. Each decision names the policy version it used.", status: "implemented" },
      { title: "Two-person changes", text: "A change to a policy, an approver or a connector is proposed by one person and approved by a different person.", status: "implemented" },
      { title: "Per-agent grants", text: "A grant names one agent, one capability, optional limits and an expiry. Grants are opt-in; no shipped policy requires one yet.", status: "development" },
    ],
  },
  {
    id: "authorization",
    title: "Authorization evaluation",
    question: "Does this specific action fall within that authority?",
    capabilities: [
      { title: "Deterministic evaluation", text: "Rules are checked in order, and the first matching rule decides. The same request against the same policy gives the same decision.", status: "implemented" },
      { title: "Refusal by default", text: "If no rule matches, the action is refused. Missing facts the policy needs cause a refusal, not a guess.", status: "implemented" },
      { title: "Signed, single-use approvals", text: "Where a rule needs a person, the approval is signed, covers one exact action, and can be used once.", status: "implemented" },
    ],
  },
  {
    id: "execution",
    title: "Execution enforcement",
    question: "Is only the authorized action released?",
    capabilities: [
      { title: "Release at the boundary", text: "Only actions that pass the check are released to the connector, and each is released once.", status: "implemented" },
      { title: "Credential isolation", text: "On supported paths, connector credentials stay inside the gateway, so the agent never receives them.", status: "implemented" },
      { title: "Operator stop", text: "An operator can stop new execution with a kill switch. It does not recall actions already released.", status: "implemented" },
      { title: "Direct calls", text: "Checking actions an agent takes by calling a business system directly, without the gateway.", status: "planned" },
    ],
  },
  {
    id: "evidence",
    title: "Evidence generation",
    question: "What was decided, and what happened?",
    capabilities: [
      { title: "Canonical records", text: "Decision and execution records are serialized in one canonical form before they are signed.", status: "implemented" },
      { title: "Signed records", text: "Records are signed with Ed25519. A record changed after signing fails verification.", status: "implemented" },
      { title: "Unknown outcomes", text: "If a connector does not answer, the record says the outcome is unknown. It does not assume success.", status: "implemented" },
      { title: "Hybrid signatures", text: "Signing alongside a post-quantum algorithm is under development in the SDKs.", status: "development" },
    ],
  },
  {
    id: "verification",
    title: "Independent verification",
    question: "Can someone outside Parmana check the record?",
    capabilities: [
      { title: "Offline verifier", text: "A verifier, available in TypeScript and Python, checks a record against the public key you choose to trust, without access to Parmana.", status: "implemented" },
      { title: "Key ownership", text: "The verifier confirms that a record matches a key. Confirming who owns that key is a separate step for the business.", status: "implemented" },
    ],
  },
];

const heroVisual = (
  <HeroPanel
    caption="Four capabilities, one request path"
    items={[
      { label: "Authority definition", note: "Versioned rules the business writes" },
      { label: "Authorization evaluation", note: "Each action is checked. No matching rule means refused.", tone: "highlight" },
      { label: "Execution enforcement", note: "Only released actions reach the connector, once", tone: "ok" },
      { label: "Evidence generation", note: "A signed record of the decision and the outcome" },
    ]}
  />
);

export default function PlatformPage() {
  return (
    <>
      <Hero
        eyebrow="Platform"
        title="An enforcement boundary between delegated authority and the business systems it protects." visual={heroVisual}
      >
        <p>
          Parmana is organised around five questions. Each capability below is labelled by what exists today. The sections marked planned or in development are not available for use yet.
        </p>
      </Hero>

      <Section tone="light" label="Architecture">
        <SectionHeading
          eyebrow="Request path"
          title="From the business's declared authority to verifiable evidence."
          text={<p>An agent action passes through Parmana before it reaches a business system. Parmana decides, releases once, and records the outcome.</p>}
        />
        <ArchitectureFlow />
      </Section>

      {pillars.map((p, i) => (
        <Section key={p.id} tone={i % 2 === 0 ? "soft" : "light"} label={p.title} id={p.id}>
          <SectionHeading eyebrow={`${i + 1}. ${p.title}`} title={p.question} />
          <ul className="capability-list">
            {p.capabilities.map((c) => (
              <li key={c.title} className="capability">
                <div className="capability-head">
                  <p className="capability-title">{c.title}</p>
                  <StatusTag status={c.status} />
                </div>
                <p className="capability-text">{c.text}</p>
              </li>
            ))}
          </ul>
        </Section>
      ))}

      <Section tone="dark" label="Integration and source">
        <SectionHeading
          eyebrow="Integration"
          title="Send each action through the API or SDK. Read the source."
          text={
            <>
              <p>Developers integrate through an HTTP API with an OpenAPI specification, a TypeScript SDK and a Python SDK. Connectors live in a separate repository.</p>
            </>
          }
        />
        <div className="cta-row">
          <a className="button button-light" href={coreRepoUrl} target="_blank" rel="noopener noreferrer">
            parmana-core on GitHub <span aria-hidden="true">↗</span>
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
          <a className="button button-ghost-light" href={connectorsRepoUrl} target="_blank" rel="noopener noreferrer">
            parmana-connectors <span aria-hidden="true">↗</span>
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
          <a className="button button-ghost-light" href={verifierRepoUrl} target="_blank" rel="noopener noreferrer">
            parmana-verifier <span aria-hidden="true">↗</span>
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
      </Section>

      <Section tone="light" label="Limits">
        <SectionHeading
          eyebrow="Limits"
          title="What Parmana does not do today."
          text={
            <ul className="checklist">
              <li>It checks only actions that leave through its gateway. It does not yet check an agent that calls a business system directly.</li>
              <li>It does not read or judge the text a model produces. It limits what an agent can do, not what it says.</li>
              <li>Code on the same host that can read the server&apos;s environment can still read connector credentials.</li>
              <li>No connector has yet run against a live business system with live money. Live money is off by default.</li>
            </ul>
          }
        />
      </Section>

      <CallToAction
        heading="Ask which of these capabilities your workflow would need."
        text="Describe one action and the system it reaches. We will say which parts exist today, which are in development, and which would need work."
      />
    </>
  );
}
