import type { Metadata } from "next";
import { CallToAction, Hero, Section, SectionHeading } from "./components/SiteChrome";
import { ApprovalVsExecution, LifecycleFlow } from "./components/Diagrams";
import { MermaidDiagram } from "./components/MermaidDiagram";
import { positioning } from "./lib/positioning";
import { siteName } from "./lib/site";

export const metadata: Metadata = {
  title: { absolute: `${siteName} | Keep human intent intact when AI acts for your business` },
  description:
    "Parmana Systems keeps delegated actions within the authority, intent and constraints a business set, and records evidence of what executed.",
  alternates: { canonical: "/" },
  openGraph: {
    title: `${siteName} | Keep human intent intact when AI acts for your business`,
    description:
      "Parmana Systems keeps delegated actions within the authority, intent and constraints a business set, and records evidence of what executed.",
    url: "/",
    siteName,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | Keep human intent intact when AI acts for your business`,
    description:
      "Parmana Systems keeps delegated actions within the authority, intent and constraints a business set, and records evidence of what executed.",
  },
};

const architectureMermaid = `flowchart TB
  I["Human intent<br/>what should happen, and why"] --> A["Authority<br/>who may delegate what"]
  A --> C["Constraints<br/>amounts, limits, time windows"]
  C --> P["Approval<br/>named person, this action only"]
  P --> E["Enforce before execution<br/>refuse anything that does not match"]
  E --> X["Execution<br/>released once"]
  X --> V["Evidence<br/>signed decision and result records"]
  classDef enforce fill:#e1f0ec,stroke:#0b6e66,stroke-width:2px,color:#084f49
  class E enforce`;

const architectureFallback =
  "Human intent, then authority, then constraints, then a named approval for this action. Parmana enforces before execution: anything that does not match the approval is refused. The released action is recorded as signed evidence.";

const lifecycle = [
  { label: "Human intent", text: "What the person wants done, and why." },
  { label: "Authority", text: "Who holds the power to decide, and what they may delegate." },
  { label: "Constraints", text: "Amounts, limits, time windows and conditions." },
  { label: "Approval", text: "A named person signs off on this exact action." },
  { label: "Enforcement", text: "The check before execution. Anything that does not match is refused." },
  { label: "Execution", text: "The action the system carries out, released once." },
  { label: "Evidence", text: "Signed records of the decision and the result." },
];

const driftSteps = [
  "A person decides with the full context in front of them.",
  "The decision is delegated to an agent, a workflow or a system.",
  "Part of the context drops out as the instruction passes along.",
  "The instruction is interpreted in a way the person did not mean.",
  "An approval is recorded, so the process looks complete.",
  "The action that runs is not the one that was intended, and nobody can show it.",
];

const approach = [
  { name: "Authority", text: "The business decides who may authorize what, and records it in writing." },
  { name: "Intent", text: "The purpose behind the decision travels with the request." },
  { name: "Constraints", text: "The limits attached to the approval stay attached, from amount to time window." },
  { name: "Approval", text: "A named approver signs for one action, on one resource, usable once." },
  { name: "Enforcement", text: "Parmana checks each action against that approval before it runs." },
  { name: "Execution", text: "Only the approved action is released to the connected system." },
  { name: "Evidence", text: "Signed records show what was decided and what the system reported." },
];

const howSteps = [
  { title: "Define the intended action", text: "Name the action, the resource it touches and the result the person wants." },
  { title: "Establish the responsible authority", text: "Show which person or role delegated the power to act, and the limits of that power." },
  { title: "Check constraints", text: "Apply the written rules to the request. No matching rule means the action is refused." },
  { title: "Enforce before execution", text: "Hold anything that needs approval, and release only what matches the approval." },
  { title: "Capture evidence", text: "Save signed records of the decision and the result, so someone else can check them later." },
];

const capabilities = [
  { title: "Authority definition", text: "Versioned rules that say what each action may do, up to what amount, and who must approve it." },
  { title: "Delegation and scope", text: "Named grants for a specific agent, with one capability, optional limits and an expiry." },
  { title: "Intent and policy evaluation", text: "Each request is judged against its policy. An agent's own statement of facts is not treated as a business fact." },
  { title: "Execution enforcement", text: "Single-use, time-limited authorizations, and connector credentials kept inside the gateway on supported paths." },
  { title: "Decision and execution evidence", text: "Signed records of the decision and the released action, linked to the request." },
  { title: "Independent verification", text: "Records can be checked with a published public key, without relying on the system that acted." },
];

const useCases = [
  { title: "Payments and refunds", text: "An agent issues a refund or pays a supplier only within the limits and approvals the business set." },
  { title: "Financial operations", text: "Purchase orders, credits and adjustments are checked against budgets and approval levels before they run." },
  { title: "Customer account changes", text: "Updates to contact details, access or billing are limited to the fields and steps the task covers." },
  { title: "Enterprise workflow automation", text: "Multi-step workflows check every step against the same rules, with one record per step." },
  { title: "AI agents operating business applications", text: "An agent calling business APIs can act only through the capabilities and expiry its grant names." },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <Hero
        eyebrow="Intent enforcement for autonomous business systems"
        title={positioning.tagline}
        actions={
          <>
            <a className="button button-primary" href="/platform">Explore the platform</a>
            <a className="button button-ghost" href="/problem">Understand the problem</a>
          </>
        }
        visual={
          <MermaidDiagram
            code={architectureMermaid}
            label="Flowchart: human intent passes through authority, constraints and approval. Parmana enforces before execution, then records signed evidence."
            fallback={architectureFallback}
          />
        }
      >
        <p>{positioning.summary}</p>
        <p>
          Human approval only matters when the system enforces what was approved. Parmana checks the action that is about to run against that approval, then records what happened.
        </p>
      </Hero>
      <Section tone="light" label="How intent flows through Parmana">
        <LifecycleFlow
          steps={lifecycle}
          highlight={[4]}
          caption="Human intent passes through authority, constraints and approval. Parmana enforces the approved action before execution, then records evidence of the result."
        />
      </Section>

      {/* 2. The trust deficit */}
      <Section tone="soft" label="The trust deficit">
        <div className="rule-list">
          <div className="rule-item">
            <SectionHeading
              eyebrow="The trust deficit"
              title="Context does not survive delegation."
            />
            <div className="prose">
              <p>
                Decisions are made with context: the customer’s history, the reason for the change, the limit that applies. When the decision is delegated, that context can be left behind. Approval does not guarantee faithful execution, and organizations cannot easily show whether the executed action matches the intended action.
              </p>
              <ol className="checklist" style={{ marginTop: "var(--space-5)" }}>
                {driftSteps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </Section>

      {/* 3. Approval is not enforcement */}
      <Section tone="light" label="Approval is not enforcement">
        <SectionHeading
          eyebrow="Approval is not enforcement"
          title="An approval record shows that someone said yes. It does not show what ran."
          text={
            <>
              <p>
                <strong>Approval enforcement</strong> asks: {positioning.approvalQuestion}
              </p>
              <p>
                <strong>Intent enforcement</strong> asks: {positioning.enforcementQuestion}
              </p>
            </>
          }
        />
        <ApprovalVsExecution
          approved={{
            title: "What was approved",
            lines: [
              "Action: refund",
              "Resource: order 1842",
              "Amount: up to $500, original payment method",
              "Reason: damaged on arrival, photos on file",
            ],
          }}
          executed={{
            title: "What the system executed",
            lines: [
              "Action: refund",
              "Resource: order 1842",
              "Amount: $5,000",
              "Method: a new bank account",
            ],
          }}
          mismatch="The approval record says yes. The executed refund is a different amount to a different account. Without intent enforcement, nothing in the process catches this."
        />
        <p className="section-copy" style={{ marginTop: "var(--space-6)" }}>
          The rationale and the constraints must stay attached to the approval. Parmana keeps them bound to one action, so the system can check the release against exactly what was approved.
        </p>
      </Section>

      {/* 4. The Parmana approach */}
      <Section tone="dark" label="The Parmana approach">
        <SectionHeading
          eyebrow="The Parmana approach"
          title="Seven elements keep a decision intact from intent to evidence."
          text="Each element is a step a business can point to. Parmana binds them together, so the approved action is the action that runs."
        />
        <ol className="rule-list" aria-label="Seven elements of the Parmana approach">
          {approach.map((a, i) => (
            <li key={a.name}>
              <p className="rule-item-title">
                <span className="visually-hidden">{i + 1}. </span>
                {a.name}
              </p>
              <p className="rule-item-text">{a.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 5. How it works */}
      <Section tone="light" label="How it works">
        <SectionHeading
          eyebrow="How it works"
          title="Five steps, from the decision to the record."
          text={
            <p>
              Parmana sits in front of the paths it is connected to. It applies the business’s written rules before anything runs, and keeps records afterwards.
            </p>
          }
        />
        <ol className="steps-ordered">
          {howSteps.map((s) => (
            <li key={s.title}>
              <p className="h3">{s.title}</p>
              <p className="section-copy" style={{ marginTop: "var(--space-2)" }}>{s.text}</p>
            </li>
          ))}
        </ol>
        <p style={{ marginTop: "var(--space-7)" }}>
          <a className="text-link" href="/how-it-works">See the full lifecycle and where Parmana operates</a>
        </p>
      </Section>

      {/* 6. Product capabilities */}
      <Section tone="soft" label="Product capabilities">
        <SectionHeading
          eyebrow="Product capabilities"
          title="What the platform does today."
          text="Each capability is described with what it does. Limits are on the platform page."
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

      {/* 7. Use cases */}
      <Section tone="light" label="Use cases">
        <SectionHeading eyebrow="Use cases" title="Where delegated action meets real money, records and systems." />
        <ul className="rule-list">
          {useCases.map((u) => (
            <li key={u.title}>
              <p className="rule-item-title">{u.title}</p>
              <p className="rule-item-text">{u.text}</p>
            </li>
          ))}
        </ul>
        <p style={{ marginTop: "var(--space-6)" }}>
          <a className="text-link" href="/use-cases">See each use case with its intent, constraints and evidence</a>
        </p>
      </Section>

      {/* 8. Why now */}
      <Section tone="soft" label="Why now">
        <SectionHeading eyebrow="Why now" title="Agents are moving from suggesting to acting." />
        <div className="grid-3">
          <div className="card">
            <p className="h3">Recommendations are becoming actions</p>
            <p className="body-text">AI agents now issue refunds, change records and call partners’ systems, not only draft replies.</p>
          </div>
          <div className="card">
            <p className="h3">Approval processes were built for people</p>
            <p className="body-text">Email approvals and tickets were designed for human workflows. They rarely bind to the exact action that follows.</p>
          </div>
          <div className="card">
            <p className="h3">Authority has to be enforceable</p>
            <p className="body-text">Businesses need the authority they delegate to hold at execution, including when an agent is the one acting.</p>
          </div>
        </div>
      </Section>

      {/* 9. Final CTA */}
      <CallToAction
        heading="A human decision has value only when the system preserves its intent and enforces it through execution."
        text="Bring one workflow where an agent or a system would act. We will talk through where its authority, limits and approvals sit today."
      />
    </>
  );
}
