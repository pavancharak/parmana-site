import type { Metadata } from "next";
import { CallToAction, Hero, Section, SectionHeading } from "./components/SiteChrome";
import { ApprovalVsExecution, LifecycleFlow } from "./components/Diagrams";
import { MermaidDiagram } from "./components/MermaidDiagram";
import { positioning } from "./lib/positioning";
import { siteName } from "./lib/site";

const homeTitle = `${siteName} | ${positioning.tagline}`;
const homeDescription =
  "Parmana Systems keeps AI systems within the limits your business sets, checks each action before it happens, and keeps a record of what was done.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: { title: homeTitle, description: homeDescription, url: "/", siteName, type: "website" },
  twitter: { card: "summary_large_image", title: homeTitle, description: homeDescription },
};

const architectureMermaid = `flowchart TB
  H["Your business sets the rules<br/>who may approve what, and up to what limit"] --> G["A person approves one action<br/>amount, account, time limit"]
  G --> E["Checked before it runs<br/>anything different is stopped"]
  E --> X["Runs once<br/>only the approved action"]
  X --> V["Signed record<br/>what was decided and what happened"]
  classDef check fill:#e1f0ec,stroke:#0b6e66,stroke-width:2px,color:#084f49
  class E check`;

const architectureFallback =
  "Your business sets the rules and a person approves one action within them. Parmana checks the action before it runs, stops anything different, lets the approved action run once, and keeps a signed record.";

const steps = [
  { label: "Your rules", text: "Your business writes down who may approve what, and up to what limit." },
  { label: "A request", text: "An AI system asks to do something, such as issue a refund." },
  { label: "Approval", text: "If the rules need it, a named person approves that one action." },
  { label: "Check", text: "Before it runs, the action is compared with the approval. Anything different is stopped." },
  { label: "Action", text: "Only the approved action runs, and only once." },
  { label: "Record", text: "A tamper-proof record shows who approved what, and what happened." },
];

const gapPoints = [
  "Having a person involved does not prove the person was allowed to decide.",
  "An approval says someone said yes. It does not show the amount, the account or the conditions they had in mind.",
  "A log says an approval happened. It does not show that what ran matched it.",
];

const checkSteps = [
  {
    title: "Your rules are written down",
    text: "Each rule says what an AI system may do, up to what amount, and which person may approve it.",
  },
  {
    title: "An approval covers one action",
    text: "A named person approves one specific action, such as one refund to one account. It can be used once and it expires.",
  },
  {
    title: "The check happens before anything runs",
    text: "The system compares the action with the approval. If anything differs, the action is stopped, whatever the AI system says.",
  },
  {
    title: "Only the approved action runs",
    text: "The approved action goes ahead, and the passwords and keys for your business systems stay with Parmana, not with the AI system.",
  },
  {
    title: "Anyone can check the record",
    text: "Each decision and result is saved in a tamper-proof record that can be checked without trusting Parmana.",
  },
];

const capabilities = [
  { title: "Clear rules", text: "Written, dated rules for what each action may do, up to what amount, and who must approve it. If no rule covers an action, it is stopped." },
  { title: "Limited permissions for each AI system", text: "Each AI system is given only the actions it needs, with limits and an end date. Permissions are optional for each rule." },
  { title: "Approvals used once", text: "A named person approves one action on one item. The approval cannot be reused for a second payment or refund." },
  { title: "Passwords kept out of reach", text: "On the paths Parmana supports, your system passwords stay inside Parmana. The AI system never sees them." },
  { title: "Two people for rule changes", text: "A change to a rule, an approver or a connected system is proposed by one person and approved by a different person." },
  { title: "Records anyone can check", text: "Records of decisions and actions can be checked with a public key, without relying on us." },
];

const useCases = [
  { title: "Refunds and payments", text: "An AI system issues a refund or pays a supplier only within the amount, account and approval you set." },
  { title: "Buying and invoices", text: "Purchases and supplier payments are checked against the approval that covers them, not against a note that says “approved”." },
  { title: "Customer account changes", text: "Changes to contact details, access or billing are limited to the fields and steps the permission names." },
  { title: "AI systems using your software", text: "An AI system that works with your business software can do only what its permission allows, and only until the permission expires." },
];

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="Human authority, enforced"
        title={positioning.tagline}
        actions={
          <>
            <a className="button button-primary" href="/platform">See what Parmana does</a>
            <a className="button button-ghost" href="/problem">Why approval is not enough</a>
          </>
        }
        visual={
          <MermaidDiagram
            code={architectureMermaid}
            label="Diagram: your business sets the rules, a person approves one action, Parmana checks it before it runs, the approved action runs once, and a signed record is kept."
            fallback={architectureFallback}
          />
        }
      >
        <p>{positioning.summary}</p>
        <p>
          <strong>{positioning.principle}</strong> Parmana checks each action against the approval behind it, stops anything different, and keeps a record.
        </p>
      </Hero>

      <Section tone="light" label="How a decision reaches the action">
        <LifecycleFlow
          steps={steps}
          highlight={[3]}
          caption="Your rules come first. A person approves one action. Parmana checks the action before it runs, and keeps a record of what happened."
        />
      </Section>

      <Section tone="soft" label="Having a person involved is not enough">
        <SectionHeading
          eyebrow="The gap"
          title="A person being involved is not the same as a person being in control."
          text="Asking someone to click approve does not, on its own, make an action allowed or safe."
        />
        <ul className="checklist">
          {gapPoints.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </Section>

      <Section tone="light" label="Approval and the check">
        <SectionHeading
          eyebrow="Approval and the check"
          title="An approval should cover the action that actually runs, or it proves nothing."
          text={
            <>
              <p>
                <strong>The approval asks:</strong> {positioning.approvalQuestion}
              </p>
              <p>
                <strong>The check asks:</strong> {positioning.enforcementQuestion}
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
          mismatch="The approval said yes to a smaller refund, to a different account. Parmana stops this request, because it does not match the approval."
        />
      </Section>

      <Section tone="dark" label="How the check works">
        <SectionHeading
          eyebrow="How the check works"
          title="Five steps, from your rules to a record anyone can check."
          text="Parmana sits in front of the systems it connects. It checks each action against your rules before it runs, and keeps records afterwards."
        />
        <ol className="rule-list" aria-label="Five steps of the check">
          {checkSteps.map((s, i) => (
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
          <a className="text-link" href="/how-it-works">See each step in more detail</a>
        </p>
      </Section>

      <Section tone="soft" label="What the platform does today">
        <SectionHeading
          eyebrow="The platform"
          title="What is working today."
          text="Each feature is described plainly. Its limits are on the platform page."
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
          <a className="text-link" href="/platform">Read the full platform page, including what is not yet covered</a>
        </p>
      </Section>

      <Section tone="light" label="What Parmana does not do">
        <SectionHeading eyebrow="Limits" title="Stated up front, so you can judge the fit." />
        <ul className="checklist">
          <li>It checks only the actions that go through Parmana. It does not yet check an AI system that contacts your software directly.</li>
          <li>It does not read or judge what an AI system writes. It limits what the system can do, not what it says.</li>
          <li>It does not prove that your rules are right or lawful. It proves the rules were applied and records what happened.</li>
          <li>Anyone with access to the server’s settings can still read the passwords for your business systems.</li>
        </ul>
      </Section>

      <Section tone="soft" label="Use cases">
        <SectionHeading eyebrow="Where it applies" title="Where AI acts on money, records and systems." />
        <ul className="rule-list">
          {useCases.map((u) => (
            <li key={u.title}>
              <p className="rule-item-title">{u.title}</p>
              <p className="rule-item-text">{u.text}</p>
            </li>
          ))}
        </ul>
        <p style={{ marginTop: "var(--space-6)" }}>
          <a className="text-link" href="/use-cases">See each example with its rules, limits and record</a>
        </p>
      </Section>

      <CallToAction
        heading="Human approval protects a business only if the check is real."
        text="Bring one task where an AI system would act. We will go through who may approve it, what limits apply, and what the check would record."
      />
    </>
  );
}
