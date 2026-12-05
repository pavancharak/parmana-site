import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { LifecycleFlow } from "../components/Diagrams";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "How it works",
  "How Parmana checks AI actions against your rules and approvals before they run, and keeps a record anyone can check.",
  "/how-it-works",
);

const lifecycle = [
  { label: "Your rules", text: "Your business writes who may approve what, and up to what limit." },
  { label: "A request", text: "An AI system or program asks to do something, with its details." },
  { label: "Rule check", text: "The request is checked against your rules. If no rule covers it, it is stopped." },
  { label: "Approval", text: "If a rule needs a person, a named person approves this one action." },
  { label: "Final check", text: "Just before it runs, the action is compared with the approval. Anything different is stopped." },
  { label: "Action", text: "Only the approved action runs, once, through Parmana." },
  { label: "Record", text: "A tamper-proof record of the decision and the result is kept, for anyone to check." },
];

const steps = [
  {
    title: "Write your rules",
    text: "Each rule names the action, what it may do, the amount or scope it allows, and who may approve it. Rules are dated, so every change is visible.",
  },
  {
    title: "Check every request against the rules",
    text: "Every request is checked on every run. If no rule covers it, it is stopped. What an AI system says about itself is not treated as a fact.",
  },
  {
    title: "Get a named approval for one action",
    text: "If a rule needs a person, a trusted person approves that one action on one item. The approval can be used once.",
  },
  {
    title: "Check again just before it runs",
    text: "Right before the action runs, Parmana compares it with the approval. A changed amount, account or item is stopped and must be approved again.",
  },
  {
    title: "Keep a record anyone can check",
    text: "The decision and the result are saved in a tamper-proof record. Anyone can check it without relying on Parmana.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <Hero eyebrow="How it works" title="From your rules to a record anyone can check.">
        <p>
          Parmana sits between the AI system and the business systems it acts on. It does not decide what the AI should do. It decides whether the AI was allowed to do it, and keeps a record of that decision.
        </p>
      </Hero>

      <Section tone="light" label="The full path">
        <LifecycleFlow
          steps={lifecycle}
          highlight={[2, 4]}
          caption="Highlighted: the rule check and the final check, which stop anything that is not allowed."
        />
      </Section>

      <Section tone="soft" label="The five steps">
        <SectionHeading eyebrow="In detail" title="What each step does, and what it stops." />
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
          title="In front of the actions an AI system takes."
          text="Parmana is not an AI model or an AI system. It does not replace your security, your identity checks or your AI governance. It works alongside them, at the point where an AI action would happen."
        />
      </Section>

      <CallToAction
        heading="See one task through all five steps."
        text="Bring a task where an AI system would act. We will show where the rules, the approval and the check would sit."
      />
    </>
  );
}
