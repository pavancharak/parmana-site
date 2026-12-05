import type { Metadata } from "next";
import { CallToAction, Hero, Section, SectionHeading } from "./components/SiteChrome";
import { ApprovalVsExecution, LifecycleFlow } from "./components/Diagrams";
import { MermaidDiagram } from "./components/MermaidDiagram";
import { positioning } from "./lib/positioning";
import { siteName } from "./lib/site";

const homeTitle = `${siteName} | ${positioning.tagline}`;
const homeDescription =
  "Parmana Systems makes sure AI agents act only within the authority, limits and approvals your business granted, and proves what was executed.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: { title: homeTitle, description: homeDescription, url: "/", siteName, type: "website" },
  twitter: { card: "summary_large_image", title: homeTitle, description: homeDescription },
};

const architectureMermaid = `flowchart TB
  H["Human authority<br/>who may grant what"] --> G["Grant for one action<br/>amount, account, time window"]
  G --> E["Enforced before execution<br/>anything that differs is refused"]
  E --> X["Released once<br/>only the approved action runs"]
  X --> V["Signed evidence<br/>decision and result, verifiable offline"]
  classDef enforce fill:#e1f0ec,stroke:#0b6e66,stroke-width:2px,color:#084f49
  class E enforce`;

const architectureFallback =
  "Human authority grants access for one action, with its limits. Parmana enforces that grant before execution, refuses anything that differs, releases the approved action once, and records signed evidence.";

const lifecycle = [
  { label: "Authority", text: "The business decides who may grant what, in writing." },
  { label: "Grant", text: "A named approver grants access for one action, with its limits." },
  { label: "Request", text: "An agent proposes an action. It is checked against the grant." },
  { label: "Enforcement", text: "Anything that differs from the grant is refused before it runs." },
  { label: "Release", text: "The approved action is released once, through the gateway." },
  { label: "Evidence", text: "Signed records show what was decided and what ran." },
];

const gapPoints = [
  "Human in the loop says a person was involved. It does not say the person had the authority to decide.",
  "An approval says someone said yes. It does not say which amount, account or conditions they meant.",
  "A log says an approval happened. It does not show that what executed matched it.",
];

const enforcementSteps = [
  {
    title: "Authority is written down",
    text: "Each rule says what an agent may do, up to what amount, and which person or role may grant it.",
  },
  {
    title: "A grant covers one action",
    text: "A named approver grants access to a specific action on a specific resource. The grant is single-use and can expire.",
  },
  {
    title: "The system enforces the grant",
    text: "Before anything runs, the gateway checks the action against the grant. Anything that differs is refused, whatever the agent says.",
  },
  {
    title: "Only the approved action is released",
    text: "Connector credentials stay inside the gateway on supported paths, so an agent cannot reuse them or send a different request.",
  },
  {
    title: "Evidence can be checked by anyone",
    text: "Each decision and release is recorded in a signed record that can be verified offline, without trusting the system that acted.",
  },
];

const capabilities = [
  { title: "Authority rules", text: "Versioned, explicit rules for what each action may do, up to what amount, and who must grant it. If no rule matches, the action is refused." },
  { title: "Per-agent grants", text: "A grant names one agent, one capability, optional limits and an expiry. Grants are opt-in per policy." },
  { title: "Single-use approvals", text: "A named approver signs for one action on one resource. The approval cannot be reused for a second transaction." },
  { title: "Credential isolation", text: "On supported paths, connector credentials stay inside the gateway. The agent never receives them." },
  { title: "Two-person rule changes", text: "A change to a policy, approver or connector is proposed by one person and approved by a different person." },
  { title: "Signed, verifiable records", text: "Decision and release records can be checked with the public key the reviewer chooses to trust." },
];

const useCases = [
  { title: "Refunds and payments", text: "An agent issues a refund or pays a supplier only within the amount, account and approval the business set." },
  { title: "Procurement and invoices", text: "Purchase orders and payments are checked against the approval that covers them, not against a ticket that says “approved”." },
  { title: "Customer account changes", text: "Changes to contact details, access or billing are limited to the fields and steps the grant names." },
  { title: "Agents calling business systems", text: "An agent that calls business APIs can act only through the capabilities, limits and expiry its grant names." },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <Hero
        eyebrow="Human authority, enforced"
        title={positioning.tagline}
        actions={
          <>
            <a className="button button-primary" href="/platform">See how enforcement works</a>
            <a className="button button-ghost" href="/problem">Why approval is not enough</a>
          </>
        }
        visual={
          <MermaidDiagram
            code={architectureMermaid}
            label="Flowchart: human authority grants access for one action. Parmana enforces the grant before execution, releases the approved action once, and records signed evidence."
            fallback={architectureFallback}
          />
        }
      >
        <p>{positioning.summary}</p>
        <p>
          <strong>{positioning.principle}</strong> Parmana checks the action that is about to run against the grant behind it, and refuses anything that differs.
        </p>
      </Hero>

      <Section tone="light" label="How authority reaches execution">
        <LifecycleFlow
          steps={lifecycle}
          highlight={[3]}
          caption="Authority is written down. A grant covers one action. Parmana enforces it before release, and records signed evidence of what ran."
        />
      </Section>

      {/* 2. Human in the loop is not enough */}
      <Section tone="soft" label="Human in the loop is not enough">
        <SectionHeading
          eyebrow="The gap"
          title="A person in the loop is not the same as a person in control."
          text="Involving a person does not, by itself, make an action authorized or safe."
        />
        <ul className="checklist">
          {gapPoints.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </Section>

      {/* 3. Enforcement, not approval */}
      <Section tone="light" label="Enforcement, not approval">
        <SectionHeading
          eyebrow="Enforcement, not approval"
          title="An approval should bind the action that runs, or it proves nothing."
          text={
            <>
              <p>
                <strong>Approval asks:</strong> {positioning.approvalQuestion}
              </p>
              <p>
                <strong>Enforcement asks:</strong> {positioning.enforcementQuestion}
              </p>
            </>
          }
        />
        <ApprovalVsExecution
          approved={{
            title: "What was granted",
            lines: [
              "Action: refund",
              "Resource: order 1842",
              "Amount: up to ₹40,000, original payment method",
              "Reason: damaged on arrival, photos on file",
            ],
          }}
          executed={{
            title: "What the system tried to run",
            lines: [
              "Action: refund",
              "Resource: order 1842",
              "Amount: ₹4,00,000",
              "Method: a new bank account",
            ],
          }}
          mismatch="The approval says yes. The request differs in amount and destination. Parmana refuses it at the gateway, because it does not match the grant."
        />
      </Section>

      {/* 4. How enforcement works */}
      <Section tone="dark" label="How enforcement works">
        <SectionHeading
          eyebrow="How enforcement works"
          title="Five steps from written authority to a record anyone can check."
          text="Parmana sits in front of the paths it connects. It applies the business’s rules before anything runs, and keeps records afterwards."
        />
        <ol className="rule-list" aria-label="Five steps of enforcement">
          {enforcementSteps.map((s, i) => (
            <li key={s.title}>
              <p className="rule-item-title">
                <span className="visually-hidden">{i + 1}. </span>
                {s.title}
              </p>
              <p className="rule-item-text">{s.text}</p>
            </li>
          ))}
        </ol>
        <p style={{ marginTop: "var(--space-7)" }}>
          <a className="text-link" href="/how-it-works">See the full lifecycle and where Parmana runs</a>
        </p>
      </Section>

      {/* 5. Capabilities */}
      <Section tone="soft" label="What the platform does today">
        <SectionHeading
          eyebrow="The platform"
          title="What is built and running today."
          text="Each capability is described with what it does. Its limits are on the platform page."
        />
        <div className="grid-2">
          {capabilities.map((c) => (
            <div key={c.title} className="card">
              <p className="h3">{c.title}</p>
              <p className="body-text">{c.text}</p>
            </div>
          ))}
        </div>
        <p style={{ marginTop: "var(--space-6)" }}>
          <a className="text-link" href="/platform">Read the platform overview, including what is not yet covered</a>
        </p>
      </Section>

      {/* 6. Honest limits */}
      <Section tone="light" label="What Parmana does not do">
        <SectionHeading
          eyebrow="Limits"
          title="Stated up front, so you can judge the fit."
        />
        <ul className="checklist">
          <li>It checks only actions that leave through its gateway. It does not yet check an agent that calls a system directly.</li>
          <li>It does not read or judge the text a model produces. It limits what an agent can do, not what it says.</li>
          <li>It does not prove that your business policy is correct or lawful. It proves the policy was enforced and records what happened.</li>
          <li>Code on the same host that can read the server environment can still read connector credentials.</li>
        </ul>
      </Section>

      {/* 7. Use cases */}
      <Section tone="soft" label="Use cases">
        <SectionHeading eyebrow="Where it applies" title="Where delegated action meets money, records and systems." />
        <ul className="rule-list">
          {useCases.map((u) => (
            <li key={u.title}>
              <p className="rule-item-title">{u.title}</p>
              <p className="rule-item-text">{u.text}</p>
            </li>
          ))}
        </ul>
        <p style={{ marginTop: "var(--space-6)" }}>
          <a className="text-link" href="/use-cases">See each use case with its grant, limits and evidence</a>
        </p>
      </Section>

      {/* 8. Final CTA */}
      <CallToAction
        heading="Human authority only protects a business if the system enforces it."
        text="Bring one workflow where an agent would act. We will go through where its authority, limits and approvals sit today, and where enforcement would apply."
      />
    </>
  );
}
