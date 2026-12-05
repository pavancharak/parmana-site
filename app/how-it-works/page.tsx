import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { LifecycleFlow } from "../components/Diagrams";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "How it works",
  "How Parmana enforces human authority from written rules through a single-use grant to a signed record of what ran.",
  "/how-it-works",
);

const lifecycle = [
  { label: "Authority", text: "The business writes who may grant what, and up to what limit." },
  { label: "Request", text: "An agent or system proposes an action with its parameters." },
  { label: "Policy check", text: "Rules are applied to the request. No matching rule means refusal." },
  { label: "Grant", text: "If a rule needs a person, a named approver grants access for this action." },
  { label: "Enforcement", text: "Before release, the action is compared with the grant. Any difference is refused." },
  { label: "Release", text: "Only the approved action is released, once, through the gateway." },
  { label: "Evidence", text: "A signed record of the decision and the release is kept for independent checking." },
];

const steps = [
  {
    title: "Write the authority",
    text: "Each rule names the action, what it may do, the amount or scope it allows, and which person or role may grant it. Rules are versioned, so a change is visible.",
  },
  {
    title: "Check each request against the rules",
    text: "Every proposed action is evaluated against the rules on every call. If no rule matches, the action is refused. An agent’s own statement is not treated as a business fact.",
  },
  {
    title: "Bind the grant to the action",
    text: "A rule that needs a person waits for a signed grant from a trusted approver. The grant covers one action on one resource, and is usable once.",
  },
  {
    title: "Enforce at release",
    text: "Immediately before execution, the gateway compares the action with the grant. Changed amounts, accounts or resources are refused and must be granted again.",
  },
  {
    title: "Record and verify",
    text: "The decision and the release are written as signed records. Anyone can verify them offline, using the public key they choose to trust.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <Hero
        eyebrow="How it works"
        title="From written authority to a record anyone can check."
      >
        <p>
          Parmana sits between the caller and the systems it acts on. It does not decide what an agent should do. It decides whether the agent was allowed to do it, and records that decision.
        </p>
      </Hero>

      <Section tone="light" label="The lifecycle">
        <LifecycleFlow
          steps={lifecycle}
          highlight={[3, 5]}
          caption="Highlighted: the grant is bound to one action, and enforcement happens immediately before release."
        />
      </Section>

      <Section tone="soft" label="The five steps">
        <SectionHeading eyebrow="In detail" title="What each step does, and what it refuses." />
        <ol className="steps-ordered">
          {steps.map((s) => (
            <li key={s.title}>
              <p className="h3">{s.title}</p>
              <p className="section-copy" style={{ marginTop: "var(--space-2)" }}>{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="light" label="Where it sits">
        <SectionHeading
          eyebrow="Scope"
          title="In front of the actions an agent takes, not around them."
          text="Parmana is not an AI model or an agent. It does not replace identity and access management, AI security or AI governance. It sits after them, in front of the actions the agent performs."
        />
      </Section>

      <CallToAction
        heading="See one workflow through all five steps."
        text="Bring a workflow where an agent would act. We will show where the rules, the grant and the enforcement point would sit."
      />
    </>
  );
}
