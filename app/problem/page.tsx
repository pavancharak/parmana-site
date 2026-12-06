import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "Why control and evidence matter",
  "Why a person approving an action isn’t enough on its own, and why businesses need control before an action runs and evidence afterwards.",
  "/problem",
);

const failures = [
  {
    theme: "Control",
    title: "Approved by someone without the power to approve",
    text: "An employee allowed to approve payments up to ₹50,000 clicks approve on a ₹1 lakh payment. The record looks fine. It isn’t.",
  },
  {
    theme: "Control",
    title: "The approval is too vague",
    text: "A note says “approved by Head of Operations”. It doesn’t name an amount or an account, and the same approval is used again for a second refund.",
  },
  {
    theme: "Control",
    title: "Things change after approval",
    text: "A supplier payment is approved for one bank account. Before it goes out, the account is changed. The money goes to the new one.",
  },
  {
    theme: "Evidence",
    title: "The reasons get lost",
    text: "A manager approves a refund because the order arrived damaged. The AI receives only “refund order 1842”, without the reason or the limit.",
  },
  {
    theme: "Evidence",
    title: "The record proves very little",
    text: "The log says “approved”. It doesn’t show that the refund that went out was ₹4,00,000 to a new account, or that an outsider could verify it independently.",
  },
];

export default function ProblemPage() {
  return (
    <>
      <Hero eyebrow="Why control and evidence" title="Was the action that ran the one that was approved, and can you prove it?">
        <p>
          AI now issues refunds, pays suppliers and changes records. Two things are needed for each action: control that checks it before it runs, and evidence that shows afterwards what ran.
        </p>
      </Hero>

      <Section tone="light" label="Five ways it goes wrong">
        <SectionHeading
          eyebrow="Where it fails"
          title="Which of these could happen in your business this week?"
        />
        <ol className="rule-list" aria-label="Five ways it goes wrong">
          {failures.map((f, i) => (
            <li key={f.title}>
              <p className="rule-item-title">
                <span className="visually-hidden">{i + 1}. </span>
                {f.title}
              </p>
              <p className="rule-item-text">
                <strong>{f.theme}:</strong> {f.text}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="soft" label="What is needed">
        <SectionHeading
          eyebrow="What is needed"
          title="Two things, in this order"
        />
        <div className="grid-2">
          <div className="card">
            <p className="h3">Pre-execution control</p>
            <p className="body-text">Clear limits, one approval for one action, and a check right before it runs that stops anything different.</p>
          </div>
          <div className="card">
            <p className="h3">Post-execution evidence</p>
            <p className="body-text">Signed evidence of what ran, which anyone can verify independently. For many businesses, this is a regulatory requirement.</p>
          </div>
        </div>
      </Section>

      <CallToAction
        heading="Ask one question before the next AI action goes live."
        text="If the approved action is different from the one that runs, what would catch it before it runs, and what would prove it afterwards? Bring one task and we’ll walk through it."
      />
    </>
  );
}
