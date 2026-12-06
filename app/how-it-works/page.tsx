import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { LifecycleFlow } from "../components/Diagrams";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "How it works",
  "How Parmana controls each AI action before it runs, and keeps signed evidence that anyone can verify independently.",
  "/how-it-works",
);

const path = [
  { label: "Your rules", text: "You write down who can approve what, and up to what limit." },
  { label: "AI request", text: "An AI system asks to do something, with the details." },
  { label: "Rule check", text: "The request is checked against your rules. If no rule covers it, it is stopped." },
  { label: "Approval", text: "If a rule needs a person, a named person approves this one action." },
  { label: "Control: final check", text: "Right before it runs, the action is compared with the approval. Anything different is stopped." },
  { label: "It runs", text: "Only the approved action runs, once." },
  { label: "Evidence: record", text: "The decision and the result are signed, so anyone can verify them independently." },
];

const control = [
  {
    title: "Write your rules",
    text: "Each rule says what an action can do, the amount or scope it allows, and who can approve it. Changes to rules are dated.",
  },
  {
    title: "Check every request",
    text: "Every request is checked against your rules. If no rule covers it, it is stopped. What an AI says about itself doesn’t count as proof.",
  },
  {
    title: "Check again just before it runs",
    text: "If the amount, the account or the item has changed, it is stopped and must be approved again.",
  },
];

const evidence = [
  {
    title: "Sign the decision and the result",
    text: "Each decision and what happened are signed when they occur, so the record can’t be altered quietly afterwards.",
  },
  {
    title: "Verify without trusting us",
    text: "Anyone can check a record with the public key. They don’t need access to Parmana or your AI system.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <Hero eyebrow="How it works" title="What stops an action before it runs, and what proves it afterwards?">
        <p>
          Parmana sits between the AI and the systems it acts on. Control decides whether the AI was allowed to act, before it runs. Evidence keeps a signed record of that decision and its result.
        </p>
      </Hero>

      <Section tone="light" label="The full path">
        <LifecycleFlow
          steps={path}
          highlight={[4, 6]}
          caption="The final check is where control stops anything not allowed. The signed record is the evidence."
        />
      </Section>

      <Section tone="soft" label="Pre-execution control">
        <SectionHeading eyebrow="Control" title="What happens before an action runs?" />
        <ol className="steps-ordered">
          {control.map((s) => (
            <li key={s.title}>
              <p className="h3">{s.title}</p>
              <p className="section-copy" style={{ marginTop: "var(--space-2)" }}>{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="light" label="Post-execution evidence">
        <SectionHeading eyebrow="Evidence" title="What evidence can anyone verify independently?" />
        <ol className="steps-ordered">
          {evidence.map((s) => (
            <li key={s.title}>
              <p className="h3">{s.title}</p>
              <p className="section-copy" style={{ marginTop: "var(--space-2)" }}>{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CallToAction
        heading="See one task go through control and evidence."
        text="Bring a task where an AI would act. We’ll show where your rules and approvals sit, and what the signed record would show."
      />
    </>
  );
}
