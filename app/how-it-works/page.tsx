import { LifecycleDiagram, ThreeStageDiagram } from "../components/Diagrams";
import { RefundScenario } from "../components/RefundScenario";
import { CtaRow, PrimaryCta, PageHero, Section, SectionHead, TextLink } from "../components/ui";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "How It Works",
  "How Parmana works from business rule to verified action, walked through with a refund: define, receive, check, enforce and prove.",
  "/how-it-works",
);

const steps = [
  {
    name: "Define",
    body: "The business writes the rule: refunds up to ₹5,000 are allowed. Above ₹5,000, a person must approve the specific refund. The rule is saved as a named, versioned policy. A change to it needs a second person to approve.",
  },
  {
    name: "Receive",
    body: "The refund agent proposes a refund of ₹50,000 for one customer case. The request names the action, the amount, the policy it falls under, and a unique transaction identifier.",
  },
  {
    name: "Check",
    body: "Parmana evaluates the request against the policy in effect. The amount is above the limit, so the rule requires an approval. The agent's valid credentials do not change that result.",
  },
  {
    name: "Enforce",
    body: "Without a signed approval for this exact refund, the request is refused and nothing is sent to the payment system. With one, the refund is released once. The approval cannot be reused for another refund.",
  },
  {
    name: "Prove",
    body: "A signed record is produced. It shows what was requested, the rule that decided it, whether the approval was present, and what was released. Anyone with the trusted public key can check the record offline.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero eyebrow="How it works" title="You decide. AI works. Parmana makes sure your decisions are followed.">
        <p>
          The example below is a refund. The same five steps apply to a payment, a vendor transfer or a record change,
          with the rules and systems that belong to that workflow.
        </p>
      </PageHero>

      <Section tone="tint" label="Three stages">
        <SectionHead eyebrow="In short" title="Three stages, and a clear owner for each." />
        <ThreeStageDiagram />
      </Section>

      <Section label="Lifecycle">
        <SectionHead eyebrow="Lifecycle" title="Declared, checked, allowed or blocked, executed, verified." />
        <LifecycleDiagram />
      </Section>

      <Section tone="tint" label="Refund walkthrough">
        <SectionHead eyebrow="Walkthrough" title="The ₹5,000 rule, applied to a refund request.">
          <p>Each step is described for the refund example. Choose an amount and an approval state below to see the outcome.</p>
        </SectionHead>
        <ol className="grid" style={{ listStyle: "none", padding: 0, margin: 0, maxWidth: "none", gap: "1rem" }}>
          {steps.map((s, i) => (
            <li key={s.name} className="card" style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "1.1rem", alignItems: "start" }}>
              <span className="step-number" aria-hidden="true" style={{ marginBottom: 0 }}>
                {i + 1}
              </span>
              <div>
                <h3>{s.name}</h3>
                <p style={{ margin: 0 }}>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="Try the outcomes">
        <div className="split">
          <div>
            <SectionHead eyebrow="Try it" title="What happens at each amount." />
            <p>
              This is an illustration of one rule. It is not a live policy. Real rules are written by the business and
              checked against the policy in effect at the time of the request.
            </p>
            <p className="note">
              A released action is not the same as a verified one. The record shows the decision. Checking the record
              is a separate step, and it confirms the record is intact.
            </p>
          </div>
          <div className="card">
            <RefundScenario />
          </div>
        </div>
      </Section>

      <Section tone="ink" label="Next step">
        <h2>See the same flow with your own rules.</h2>
        <p>Tell us one workflow. We will walk through the decision, the boundary and the record it would leave.</p>
        <CtaRow>
          <PrimaryCta />
          <TextLink href="/architecture">Read the architecture</TextLink>
        </CtaRow>
      </Section>
    </>
  );
}
