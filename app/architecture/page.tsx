import { ArchitectureDiagram } from "../components/Diagrams";
import { PageHero, PrimaryCta, Section, SectionHead, StatusTag, TextLink } from "../components/ui";
import { pageMetadata } from "../lib/metadata";
import { docsUrl } from "../lib/site";

export const metadata = pageMetadata(
  "Architecture",
  "Parmana's architecture: the enforcement point, integration points, cryptographic integrity, evidence verification, and the status and limits of each part.",
  "/architecture",
);

const components = [
  {
    name: "Policy evaluation",
    what: "Deterministic rules, first match wins. An action with no matching rule is refused. A request missing a fact that a rule depends on is refused, and the missing facts are named.",
    status: "accent" as const,
  },
  {
    name: "Execution gateway",
    what: "Releases an action once, under a signed authorization that is single-use and time-limited. Rejected, forged, tampered, expired or replayed authorizations do not release.",
    status: "accent" as const,
  },
  {
    name: "Human approval",
    what: "Signed approvals, checked for the exact action, where a policy requires one. Approver keys are added and revoked through the two-person process.",
    status: "accent" as const,
  },
  {
    name: "Signed execution records",
    what: "Ed25519 signatures by default. The record is bound to the authorization it came from.",
    status: "accent" as const,
  },
  {
    name: "Offline verification",
    what: "A verifier checks a record using only the public key you trust. It shows integrity and that the record matches the key. It does not show who controls the key.",
    status: "accent" as const,
  },
  {
    name: "Governance",
    what: "Policy changes need a maker and a different checker. Approved changes are stored durably, and approval history is hash-chained.",
    status: "accent" as const,
  },
  {
    name: "Kill switch",
    what: "Stops new execution, and the stop survives restarts. It does not recall actions already released.",
    status: "accent" as const,
  },
  {
    name: "Self-hosted deployment",
    what: "Docker Compose, one command to start. Checked running without an internet route.",
    status: "accent" as const,
  },
  {
    name: "SDKs and CLI",
    what: "TypeScript and Python SDKs cover the same product API. A CLI supports operators.",
    status: "accent" as const,
  },
  {
    name: "Post-quantum signing (ML-DSA-65)",
    what: "Built and tested as an option. Not the default. Not wired into any deployed environment. Signatures are randomized by design.",
    status: "partial" as const,
  },
  {
    name: "Cloud key custody (AWS KMS)",
    what: "Opt-in key provider for the gateway signing key. Local PEM files remain the default. Other key services are not implemented.",
    status: "partial" as const,
  },
  {
    name: "Business system connectors",
    what: "A refund connector has been run end to end against a mock service. Other systems are not connected.",
    status: "partial" as const,
  },
  {
    name: "Direct-access enforcement",
    what: "Enforcement for agents that hold their own credentials and call systems directly. Not built.",
    status: "planned" as const,
  },
  {
    name: "Independent security audit",
    what: "Internal reviews have been run. No independent security audit has been completed.",
    status: "planned" as const,
  },
];

export default function ArchitecturePage() {
  return (
    <>
      <PageHero eyebrow="Architecture" title="Where enforcement sits, and what it can prove.">
        <p>
          This page describes the integration points, the cryptographic record and the verification step. It also
          states what is built, what is partly built, and what is not yet built.
        </p>
      </PageHero>

      <Section label="Enforcement point">
        <div className="split">
          <div>
            <SectionHead eyebrow="Enforcement point" title="The gateway is the only path to a connected system." />
            <p>
              An agent or application sends each action to Parmana through the API or an SDK. The gateway evaluates the
              policy, checks any required approval, and only then releases the action to a connector. A refused action
              never reaches the business system.
            </p>
            <p>
              The protection holds within the boundary the deployment defines. Actions a system takes outside that
              boundary are not checked.
            </p>
          </div>
          <ArchitectureDiagram />
        </div>
      </Section>

      <Section tone="tint" label="Integration points">
        <SectionHead eyebrow="Integration" title="Three ways a system connects.">
          <p>The integration points below describe the intended architecture. Each is labelled with its current status.</p>
        </SectionHead>
        <div className="grid grid-3">
          <article className="card">
            <h3>Request API</h3>
            <p>
              An agent sends a request to the execute endpoint with a transaction identifier it chooses. The response is
              the signed record, or a refusal with a reason. <StatusTag status="accent" />
            </p>
          </article>
          <article className="card">
            <h3>SDKs and CLI</h3>
            <p>
              TypeScript and Python libraries wrap the same API. The CLI supports operators. <StatusTag status="accent" />
            </p>
          </article>
          <article className="card">
            <h3>Connectors</h3>
            <p>
              Each target system gets a connector that carries out the released action. One refund connector has run
              against a mock service. <StatusTag status="partial" />
            </p>
          </article>
        </div>
      </Section>

      <Section label="Cryptographic integrity">
        <div className="split">
          <div>
            <SectionHead eyebrow="Integrity" title="Signed records, bound to the decision." />
            <p>
              Each released action is recorded with the request, the policy version, the decision, any approval, and
              the outcome. The record is signed. Changing any part of it breaks the signature.
            </p>
            <p>
              Signing keys are held as local key files by default, with an opt-in AWS KMS provider. Keys are looked up
              by identifier, and their expiry and revocation status are checked.
            </p>
          </div>
          <div className="card">
            <h3>Verification in four questions</h3>
            <ol style={{ paddingLeft: "1.2em", marginBottom: 0 }}>
              <li>Is the record intact, unchanged since it was signed?</li>
              <li>Was it signed by a key I trust?</li>
              <li>Does the approval it cites match this exact action?</li>
              <li>Did the policy in effect allow it, under the version named?</li>
            </ol>
          </div>
        </div>
      </Section>

      <Section tone="tint" label="Status">
        <SectionHead eyebrow="Status" title="Built, partly built and planned." />
        <ul className="status-list" aria-label="Architecture components and status">
          {components.map((c) => (
            <li key={c.name}>
              <strong>{c.name}</strong>
              <p>{c.what}</p>
              <StatusTag status={c.status} />
            </li>
          ))}
        </ul>
        <p className="note" style={{ marginTop: "1.5rem" }}>
          Parmana is at prototype stage. The internal assessment is Technology Readiness Level 6. Sustained volume,
          high availability and multi-tenant production operation are not claimed.
        </p>
      </Section>

      <Section label="Limits">
        <SectionHead eyebrow="Limits, stated up front" title="What Parmana does not guarantee." />
        <ul>
          <li>It checks only actions that leave through its gateway. Direct calls by an agent with its own credentials are not checked.</li>
          <li>Code on the same host that can read the server’s environment may read connector credentials. Key custody through cloud key services is opt-in, and other key services are not built.</li>
          <li>It limits what an agent can do. It does not judge what the agent says.</li>
          <li>The kill switch stops new execution. It does not recall released actions.</li>
          <li>Verification shows a record matches a key. It cannot prove who owns the key.</li>
          <li>There has been no independent security audit.</li>
        </ul>
        <p>
          The full list of claims and their evidence is in the{" "}
          <a href={docsUrl} target="_blank" rel="noopener noreferrer">
            developer documentation
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
          .
        </p>
        <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <PrimaryCta />
          <TextLink href="/developers">Explore the developer documentation</TextLink>
        </div>
      </Section>
    </>
  );
}
