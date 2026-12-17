import { ArchitectureDiagram } from "../components/Diagrams";
import { CtaRow, PrimaryCta, PageHero, Section, SectionHead, StatusTag, TextLink } from "../components/ui";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "Platform",
  "The Parmana platform: business rules, checks before each action, approvals, records of each decision and independent verification. What is built, and what is not.",
  "/platform",
);

const capabilities = [
  {
    title: "Business rules, evaluated in order",
    text: "Each action is evaluated against one named policy version. The first matching rule decides. If no rule matches, the action is refused.",
    status: "accent" as const,
  },
  {
    title: "Checks before each action",
    text: "Parmana releases an action only when the rule allows it. Each release is a single-use permission that expires after a short time.",
    status: "accent" as const,
  },
  {
    title: "Human approvals",
    text: "Where a rule requires a person, the approval must be recorded for that exact action. It can be used once.",
    status: "accent" as const,
  },
  {
    title: "Records of each decision",
    text: "Each released or refused action produces a record of the request, the decision, the approval and the outcome. Changes to a record can be detected.",
    status: "accent" as const,
  },
  {
    title: "Independent verification",
    text: "A verifier checks a record offline, using only the key you choose to trust. It reports whether the record is intact and was signed by that key.",
    status: "accent" as const,
  },
  {
    title: "Two-person approval for rule changes",
    text: "A rule change is proposed by one person and approved by a different listed checker. Each approval is logged in a history that shows any tampering.",
    status: "accent" as const,
  },
  {
    title: "Kill switch",
    text: "An operator can stop new execution. It does not recall actions that were already released.",
    status: "accent" as const,
  },
  {
    title: "Per-agent authority grants",
    text: "An agent's grant can carry limits and an expiry. Grants are changed through the two-person process.",
    status: "accent" as const,
  },
  {
    title: "TypeScript and Python SDKs, and a CLI",
    text: "Both SDKs cover the same product API. The CLI supports operators.",
    status: "accent" as const,
  },
  {
    title: "Self-hosted deployment",
    text: "Docker Compose starts the stack with one command. It has been checked running without an internet route.",
    status: "accent" as const,
  },
  {
    title: "Post-quantum signing (ML-DSA-65)",
    text: "Available as an option in the Node packages. Not the default, and not used in any deployed environment today.",
    status: "partial" as const,
  },
  {
    title: "Key custody in a cloud key service",
    text: "AWS KMS integration exists and is opt-in. The default is local key files. Other key services are not implemented.",
    status: "partial" as const,
  },
  {
    title: "Business system connectors",
    text: "A refund connector has been run end to end against a mock service, not a live payment system. Connectors for Stripe, Salesforce, SAP, ServiceNow, Workday, Jira and databases are planned.",
    status: "partial" as const,
  },
  {
    title: "Enforcement for agents with their own credentials",
    text: "Parmana checks only actions routed through it. An agent that calls a system directly, with its own credentials, is outside that check today.",
    status: "planned" as const,
  },
];

export default function PlatformPage() {
  return (
    <>
      <PageHero eyebrow="Platform" title="Make sure approved decisions are followed when AI acts.">
        <p>
          Parmana is the layer between an autonomous system’s request and the system that acts. It enforces the rules
          the business defined, and produces evidence of each decision. Each capability below is labelled with its
          status.
        </p>
      </PageHero>

      <Section label="Capabilities">
        <SectionHead eyebrow="Capabilities" title="What the platform does, and how far each part has got.">
          <p>
            Status labels: <StatusTag status="accent" /> is built and tested in the prototype. <StatusTag status="partial" />{" "}
            is built but not the default or not in any deployed environment. <StatusTag status="planned" /> is not built.
          </p>
        </SectionHead>
        <ul className="status-list" aria-label="Platform capabilities and status">
          {capabilities.map((c) => (
            <li key={c.title}>
              <strong>{c.title}</strong>
              <p>{c.text}</p>
              <StatusTag status={c.status} />
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="tint" label="Execution flow">
        <SectionHead eyebrow="Execution flow" title="One action, from request to verified record.">
          <p>The same path runs for every action routed through Parmana.</p>
        </SectionHead>
        <ArchitectureDiagram />
      </Section>

      <Section label="Boundaries">
        <div className="split">
          <div>
            <SectionHead eyebrow="Boundaries" title="What the platform does not do." />
            <ul>
              <li>It does not decide what an agent should do. The business defines the rules.</li>
              <li>It does not judge the text a model produces. It limits which actions run.</li>
              <li>It does not check actions that bypass Parmana.</li>
              <li>It does not recall an action that was already released.</li>
              <li>It does not prove that a key belongs to a particular organization. It shows that a record matches the key you trust.</li>
            </ul>
          </div>
          <div className="card">
            <h3>Stated plainly</h3>
            <p>
              Parmana can show that an action routed through it was refused or released under a named rule. It cannot
              make an unrouted action impossible. That is why the boundary is part of every explanation we give.
            </p>
            <TextLink href="/architecture">Read the architecture and its limits</TextLink>
          </div>
        </div>
      </Section>

      <Section tone="ink" label="Next step">
        <h2>Walk through the platform with one of your workflows.</h2>
        <p>Bring one action, the rule that governs it and the systems it touches. We will show what would be checked, and what the record would say.</p>
        <CtaRow>
          <PrimaryCta />
        </CtaRow>
      </Section>
    </>
  );
}
