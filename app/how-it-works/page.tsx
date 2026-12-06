import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { LifecycleFlow } from "../components/Diagrams";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "How it works",
  "How Parmana checks each AI action against your rules and approvals before it runs, and keeps a record anyone can check.",
  "/how-it-works",
);

const path = [
  { label: "Your rules", text: "You write down who can approve what, and up to what limit." },
  { label: "AI request", text: "An AI system asks to do something, with the details." },
  { label: "Rule check", text: "The request is checked against your rules. If no rule covers it, it is stopped." },
  { label: "Approval", text: "If a rule needs a person, a named person approves this one action." },
  { label: "Final check", text: "Right before it runs, the action is compared with the approval. Anything different is stopped." },
  { label: "It runs", text: "Only the approved action runs, once." },
  { label: "Record", text: "The decision and the result are signed, so anyone can check them without relying on us." },
];

const steps = [
  {
    title: "Write your rules",
    text: "Each rule says what an action can do, the amount or scope it allows, and who can approve it. Changes to rules are dated, so you always know what applied.",
  },
  {
    title: "Check every request",
    text: "Every request is checked against your rules. If no rule covers it, it is stopped. What an AI says about itself doesn’t count as proof.",
  },
  {
    title: "Get approval for one action",
    text: "When a rule needs a person, a trusted person approves that single action. The approval can be used once.",
  },
  {
    title: "Check again just before it runs",
    text: "If the amount, the account or the item has changed, it is stopped and must be approved again.",
  },
  {
    title: "Keep a record anyone can check",
    text: "The decision and the result are signed. Anyone can check them with the public key, without relying on us.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <Hero eyebrow="How it works" title="What stands between a yes and the action that runs?">
        <p>
          Parmana sits between the AI and the systems it acts on. It doesn’t decide what the AI should do. It decides whether the AI was allowed to do it, and keeps a record of that decision.
        </p>
      </Hero>

      <Section tone="light" label="The full path">
        <LifecycleFlow
          steps={path}
          highlight={[2, 4]}
          caption="The rule check and the final check are where anything not allowed is stopped."
        />
      </Section>

      <Section tone="soft" label="Five steps">
        <SectionHeading eyebrow="In detail" title="What happens at each step, and what would stop it?" />
        <ol className="steps-ordered">
          {steps.map((s) => (
            <li key={s.title}>
              <p className="h3">{s.title}</p>
              <p className="section-copy" style={{ marginTop: "var(--space-2)" }}>{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="light" label="Where it fits">
        <SectionHeading
          eyebrow="Where it fits"
          title="Where does this fit with what you already have?"
          text="Parmana isn’t an AI model, and it doesn’t replace your security, identity checks or AI policies. It works at the point where an AI action would happen."
        />
      </Section>

      <CallToAction
        heading="See one task go through all five steps."
        text="Bring a task where an AI would act. We’ll show where your rules, approvals and checks would sit."
      />
    </>
  );
}
