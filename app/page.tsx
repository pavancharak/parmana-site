import type { Metadata } from "next";
import { CallToAction, Hero, Section, SectionHeading } from "./components/SiteChrome";
import { ApprovalVsExecution, LifecycleFlow } from "./components/Diagrams";
import { MermaidDiagram } from "./components/MermaidDiagram";
import { positioning } from "./lib/positioning";
import { bookingUrl, siteName } from "./lib/site";

const homeTitle = `${siteName} | ${positioning.tagline}`;
const homeDescription =
  "Parmana checks every action an AI takes against the approval you gave, before it runs. Anything different is stopped, and every decision is recorded.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: { title: homeTitle, description: homeDescription, url: "/", siteName, type: "website" },
  twitter: { card: "summary_large_image", title: homeTitle, description: homeDescription },
};

const diagram = `flowchart LR
  A["You approve one action"] --> B["Parmana checks it"]
  B -->|matches| C["Runs once"]
  B -->|differs| D["Stopped"]
  C --> E["Record anyone can check"]
  classDef check fill:#e1f0ec,stroke:#0b6e66,stroke-width:2px,color:#084f49
  class B check`;

const diagramFallback =
  "You approve one action. Parmana checks it before it runs. If it matches, it runs once. If anything differs, it is stopped. Either way, a record is kept.";

const steps = [
  { label: "Set your rules", text: "Decide who can approve what, and up to what amount." },
  { label: "AI asks", text: "An AI system asks to do something, such as issue a refund." },
  { label: "You approve", text: "A named person approves that one action, where your rules require it." },
  { label: "We check", text: "Right before it runs, the action is compared with the approval." },
  { label: "It runs, once", text: "Only the approved action runs, and only once." },
  { label: "Record", text: "A record of who approved what, and what happened, is kept for anyone to check." },
];

const gaps = [
  {
    title: "Being involved isn’t being in control",
    text: "A person clicking approve doesn’t, on its own, make an action allowed.",
  },
  {
    title: "An approval can be vague",
    text: "“Approved” doesn’t say how much, to which account, or on what conditions.",
  },
  {
    title: "Things change after approval",
    text: "The amount or the account can change between approval and payment, and nothing checks again.",
  },
];

const benefits = [
  { title: "Clear limits", text: "Write down what each AI system may do, up to what amount, and who must approve it." },
  { title: "One approval, one action", text: "An approval covers one payment or change, and can’t be used twice." },
  { title: "Stopped before it runs", text: "Anything that doesn’t match the approval is stopped, whatever the AI says." },
  { title: "Records anyone can check", text: "Each decision is recorded in a way that can be checked without trusting us." },
];

const examples = [
  { title: "Refunds", text: "An AI system issues refunds only up to the amount and to the account you set." },
  { title: "Supplier payments", text: "Payments go out only to approved suppliers, against an approved invoice." },
  { title: "Customer accounts", text: "Changes to contact details or access are limited to the fields you allow." },
  { title: "Your business software", text: "An AI system can do only what its permission allows, and only until it expires." },
];

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="Parmana"
        title="If your AI issued a $5,000 refund tonight, could anyone verify it matched your decision, without relying on you or on us?"
        actions={
          <>
            <a className="button button-primary" href={bookingUrl} target="_blank" rel="noopener noreferrer">
              Talk to us <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <a className="button button-ghost" href="/how-it-works">See how it works</a>
          </>
        }
        visual={
          <MermaidDiagram
            code={diagram}
            label="Diagram: you approve one action, Parmana checks it, it runs once if it matches, is stopped if anything differs, and a record is kept."
            fallback={diagramFallback}
          />
        }
      >
        <p>{positioning.summary}</p>
      </Hero>

      <Section tone="soft" label="The core problem">
        <SectionHeading
          eyebrow="The core problem"
          title="Decisions can be enforced in AI systems, yet no outsider can check that they were."
          text={
            <p>
              Most businesses can’t show, in a form anyone can verify, that an AI action matched the decision behind it. The record usually comes from the system that acted, and the approval is often kept apart from what ran. Parmana’s aim is a signed record that anyone can verify with a public key, without relying on Parmana.
            </p>
          }
        />
      </Section>

      <Section tone="light" label="How it works">
        <LifecycleFlow
          steps={steps}
          highlight={[3]}
          caption="You set the rules and approve each action. Parmana checks it right before it runs, and keeps a record."
        />
      </Section>

      <Section tone="soft" label="Approval alone is not enough">
        <SectionHeading
          eyebrow="Ask yourself"
          title="Who approved this, and what exactly did they agree to?"
          text="Most AI actions today rely on a person saying yes. That helps only if the approval is tied to the action that actually runs."
        />
        <div className="grid-3">
          {gaps.map((g) => (
            <div key={g.title} className="card">
              <p className="h3">{g.title}</p>
              <p className="body-text">{g.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="light" label="What the approval is checked against">
        <SectionHeading
          eyebrow="Test it"
          title="Would your system notice the difference?"
          text={
            <>
              <p>
                <strong>Did someone approve it?</strong> Yes, a person did.
              </p>
              <p>
                <strong>Does the approval match the action?</strong> {positioning.enforcementQuestion}
              </p>
            </>
          }
        />
        <ApprovalVsExecution
          approved={{
            title: "What was approved",
            lines: [
              "Action: refund",
              "Item: order 1842",
              "Amount: up to ₹40,000, to the original payment method",
              "Reason: arrived damaged, photos on file",
            ],
          }}
          executed={{
            title: "What the system tried to do",
            lines: [
              "Action: refund",
              "Item: order 1842",
              "Amount: ₹4,00,000",
              "Method: a new bank account",
            ],
          }}
          mismatch="The approval was for a smaller refund, to a different account. Parmana stops this, because it doesn’t match."
        />
      </Section>

      <Section tone="dark" label="What you get">
        <SectionHeading
          eyebrow="What you get"
          title="What could an outsider verify next month, without asking you?"
        />
        <ul className="rule-list">
          {benefits.map((b) => (
            <li key={b.title}>
              <p className="rule-item-title">{b.title}</p>
              <p className="rule-item-text">{b.text}</p>
            </li>
          ))}
        </ul>
        <p style={{ marginTop: "var(--space-7)" }}>
          <a className="text-link" href="/platform">See the product and what it covers today</a>
        </p>
      </Section>

      <Section tone="soft" label="Where it helps">
        <SectionHeading eyebrow="Examples" title="Where would this matter in your business?" />
        <ul className="rule-list">
          {examples.map((e) => (
            <li key={e.title}>
              <p className="rule-item-title">{e.title}</p>
              <p className="rule-item-text">{e.text}</p>
            </li>
          ))}
        </ul>
        <p style={{ marginTop: "var(--space-6)" }}>
          <a className="text-link" href="/use-cases">See each example in detail</a>
        </p>
      </Section>

      <Section tone="light" label="What it doesn’t do">
        <SectionHeading eyebrow="Limits" title="What would it not catch?" />
        <ul className="checklist">
          <li>It checks only the actions that go through Parmana. An AI system that contacts your software directly is not checked yet.</li>
          <li>It doesn’t judge what an AI writes. It limits what the AI can do, not what it says.</li>
          <li>It doesn’t prove your rules are right or lawful. It proves the rules were applied, and records what happened.</li>
        </ul>
      </Section>

      <CallToAction
        heading="Which AI action should you check first?"
        text="Tell us about one task where an AI would act. We’ll show you who approves it, what limits apply, and what the record would look like."
      />
    </>
  );
}
