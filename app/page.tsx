import type { Metadata } from "next";
import Image from "next/image";
import { CallToAction, Hero, Section, SectionHeading } from "./components/SiteChrome";
import { ApprovalVsExecution, LifecycleFlow } from "./components/Diagrams";
import { MermaidDiagram } from "./components/MermaidDiagram";
import { positioning } from "./lib/positioning";
import { bookingUrl, siteName } from "./lib/site";

const homeTitle = `${siteName} | ${positioning.tagline}`;
const homeDescription =
  "Parmana checks every AI action against your approval before it runs, and keeps signed evidence of what ran, which anyone can verify independently.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: { title: homeTitle, description: homeDescription, url: "/", siteName, type: "website" },
  twitter: { card: "summary_large_image", title: homeTitle, description: homeDescription },
};

const diagram = `flowchart LR
  A["You approve one action"] --> B["Pre-execution control: checked before it runs"]
  B -->|matches| C["Runs once"]
  B -->|differs| D["Stopped"]
  C --> E["Post-execution evidence: signed record"]
  classDef check fill:#e1f0ec,stroke:#0b6e66,stroke-width:2px,color:#084f49
  class B,E check`;

const diagramFallback =
  "You approve one action. Pre-execution control checks it before it runs. If it matches, it runs once. If anything differs, it is stopped. Post-execution evidence keeps a signed record either way.";

const team = [
  { name: "Pavan Dev Singh Charak", role: "Son", photo: "/team/pavan-charak.png", linkedin: "https://www.linkedin.com/in/pavancharak/" },
  { name: "Mohinder Singh Charak", role: "Father", photo: "/team/mohinder-singh-charak.png", linkedin: "https://www.linkedin.com/in/mohinder-singh-charak-b246bb346/" },
];

const steps = [
  { label: "Set your rules", text: "Decide who can approve what, and up to what amount." },
  { label: "AI asks", text: "An AI system asks to do something, such as issue a refund." },
  { label: "You approve", text: "A named person approves that one action, where your rules require it." },
  { label: "Control: check", text: "Right before it runs, the action is compared with the approval." },
  { label: "It runs, once", text: "Only the approved action runs, and only once." },
  { label: "Evidence: record", text: "A signed record of who approved what, and what happened, is kept as evidence anyone can verify independently." },
];

const control = [
  { title: "Clear limits", text: "Write down what each AI system may do, up to what amount, and who must approve it." },
  { title: "One approval, one action", text: "An approval covers one payment or change, and can’t be used twice." },
  { title: "Checked right before it runs", text: "Anything that doesn’t match the approval is stopped, whatever the AI says." },
];

const evidence = [
  { title: "Signed records", text: "Each decision and result is signed when it happens." },
  { title: "Verifiable independently", text: "Anyone can verify the evidence with the public key, without trusting Parmana or your AI system." },
  { title: "Built for regulation", text: "Keeping this record is a regulatory requirement for many businesses. Check which rules apply to you." },
];

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="Parmana"
        title="Can you prove every AI action was checked before it ran, and show it afterwards?"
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
            label="Diagram: you approve one action, pre-execution control checks it before it runs, it runs once if it matches or is stopped if anything differs, and post-execution evidence keeps a signed record."
            fallback={diagramFallback}
          />
        }
      >
        <p>{positioning.summary}</p>
      </Hero>

      <Section tone="soft" label="Two themes">
        <SectionHeading
          eyebrow="Two themes"
          title="Control before the action. Evidence after it."
          text="Parmana is built around these two things, and nothing else on this site is a separate product."
        />
        <div className="grid-2">
          {positioning.pillars.map((p) => (
            <div key={p.title} className="card">
              <p className="h3">{p.title}</p>
              <p className="body-text">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="light" label="How it works">
        <LifecycleFlow
          steps={steps}
          highlight={[3, 5]}
          caption="Control checks each action before it runs. Evidence keeps the signed record afterwards."
        />
      </Section>

      <Section tone="light" label="Pre-execution control">
        <SectionHeading
          eyebrow="Control"
          title="Would your system notice a different action before it runs?"
          text={
            <>
              <p>
                <strong>Did someone approve it?</strong> {positioning.approvalQuestion}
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
          mismatch="The approval was for a smaller refund, to a different account. Control stops this before it runs."
        />
        <ul className="rule-list" style={{ marginTop: "var(--space-5)" }}>
          {control.map((c) => (
            <li key={c.title}>
              <p className="rule-item-title">{c.title}</p>
              <p className="rule-item-text">{c.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="dark" label="Post-execution evidence">
        <SectionHeading
          eyebrow="Evidence"
          title="What evidence could an outsider verify independently next month, without asking you?"
        />
        <ul className="rule-list">
          {evidence.map((e) => (
            <li key={e.title}>
              <p className="rule-item-title">{e.title}</p>
              <p className="rule-item-text">{e.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="soft" label="What it doesn’t do">
        <SectionHeading eyebrow="Limits" title="What would it not cover?" />
        <ul className="checklist">
          <li>Control and evidence cover only the actions that go through Parmana. An AI system that contacts your software directly is not covered yet.</li>
          <li>Parmana doesn’t judge what an AI writes. It limits what the AI can do, not what it says.</li>
          <li>It proves the rules were applied and records what happened. It doesn’t prove the rules were right or lawful.</li>
        </ul>
      </Section>

      <Section id="team" tone="light" label="The team behind Parmana">
        <SectionHeading
          eyebrow="Team"
          title="The team behind Parmana"
          text="Parmana is built by a father and son team: Mohinder Singh Charak, father, and Pavan Dev Singh Charak, son. They are working on the execution trust problem in autonomous systems."
        />
        <div className="grid-2">
          {team.map((m) => (
            <div key={m.name} className="card">
              <Image
                src={m.photo}
                alt={`Photo of ${m.name}`}
                width={160}
                height={160}
                unoptimized
                style={{ borderRadius: "50%", objectFit: "cover", width: 160, height: 160 }}
              />
              <p className="h3" style={{ marginTop: "var(--space-3)" }}>{m.name}</p>
              <p className="body-text">{m.role}</p>
              <p className="body-text">
                <a href={m.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <span aria-hidden="true">↗</span>
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </p>
            </div>
          ))}
        </div>
      </Section>

      <CallToAction
        heading="Which AI action should you control and record first?"
        text="Tell us about one task where an AI would act. We’ll show you how it would be checked before it runs, and what the signed record would look like."
      />
    </>
  );
}
