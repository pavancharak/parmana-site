import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { LifecycleFlow } from "../components/Diagrams";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "How it works: authority, authorization, execution and evidence",
  "How Parmana enforces the authority a business delegates before an action executes, and keeps signed evidence that anyone can verify independently.",
  "/how-it-works",
);

const path = [
  { label: "Credentials", text: "The agent or user presents valid credentials. This establishes identity, not permission." },
  { label: "Authority", text: "The business has defined what is delegated: actions, amounts, merchants or systems, and any approvals required." },
  { label: "Authorization", text: "The requested action is evaluated against that authority. If no rule permits it, it is denied." },
  { label: "Execution", text: "The decision is enforced before the protected operation runs. A denied action does not reach it." },
  { label: "Evidence", text: "The decision and its result are signed, so anyone with the public key can verify them independently." },
];

const stages = [
  {
    key: "1. Authority",
    title: "Define the boundaries",
    text: "The business writes down what it delegates: which agent or user may act, for which merchants or systems, up to what amount, and which actions need an explicit approval. Changes to these rules are dated.",
  },
  {
    key: "2. Authorization",
    title: "Evaluate each request",
    text: "Each requested action is checked against the applicable authority and constraints. Rules are evaluated in order, the first matching rule decides, and a request no rule covers is denied.",
  },
  {
    key: "3. Execution",
    title: "Enforce before it runs",
    text: "The authorization decision is enforced before the protected operation executes. What the AI says about itself is not treated as proof of authority.",
  },
  {
    key: "4. Evidence",
    title: "Record the decision",
    text: "The decision and the result are signed when they occur, so the record cannot be changed quietly afterwards. Anyone can verify it with the public key, without trusting Parmana or your AI system.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <Hero
        eyebrow="How it works"
        title="Credentials establish access. Delegated authority defines what may be done. Parmana enforces it at execution."
      >
        <p>
          Parmana sits between the requesting system and the operation it would change. It checks each request against the authority the business delegated, enforces that decision before anything runs, and keeps a signed record of it.
        </p>
      </Hero>

      <Section tone="light" label="The request path">
        <LifecycleFlow
          steps={path}
          highlight={[1, 3]}
          caption="Valid credentials are the start of the path, not the end. Authorization and execution decide whether the action runs."
        />
      </Section>

      <Section tone="soft" label="Four stages">
        <SectionHeading eyebrow="Four connected stages" title="From the business’s delegation to a verifiable record." />
        <ol className="steps-ordered">
          {stages.map((s) => (
            <li key={s.key}>
              <p className="h3">
                <span className="visually-hidden">Stage </span>
                {s.key}: {s.title}
              </p>
              <p className="section-copy" style={{ marginTop: "var(--space-2)" }}>{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="light" label="What Parmana is not">
        <SectionHeading
          eyebrow="Scope"
          title="Parmana addresses one specific gap, and works alongside existing controls."
          text="Authentication, IAM, API gateways, policy engines and AI guardrails each answer a different question. Parmana is not an authentication provider, an IAM replacement, an API gateway or an AI guardrail. It enforces the authority a business delegated, at the point of execution."
        />
      </Section>

      <CallToAction
        heading="See one delegated action go through authorization and evidence."
        text="Bring a task where software or an AI agent would act. We’ll show where its delegated authority sits, and what the signed record would show."
      />
    </>
  );
}
