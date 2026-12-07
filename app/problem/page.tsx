import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { ApprovalVsExecution } from "../components/Diagrams";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "The problem: giving AI authority without unlimited risk",
  "Why technical access, human approval and activity logs do not show that an AI agent stayed within the authority a business delegated.",
  "/problem",
);

const problems = [
  {
    title: "Technical access is not business authorization.",
    text: "An agent that can reach the refunds system can also reach refunds it was never meant to issue. Access answers whether it can connect. It does not answer whether this action is within what the business delegated.",
  },
  {
    title: "Human approval does not guarantee that execution follows the approved scope.",
    text: "A person approves a refund of ₹5,000 to the original card. The approved details change before execution, and the refund goes out for more, or to a different account.",
  },
  {
    title: "Activity logs do not necessarily prove that execution was authorized.",
    text: "The log says “refund issued”. It does not show which approval covered the amount, whether that approval was still valid, or whether anything differed from it.",
  },
];

const examples = [
  { title: "Refund above the delegated limit", text: "An agent attempts a ₹25,000 refund when its authority stops at ₹5,000." },
  { title: "Unauthorized customer account", text: "An agent attempts to modify a customer record it was not delegated to change." },
  { title: "Expired or revoked authority", text: "An agent reuses a refund approval that has expired or been revoked." },
  { title: "Changed after authorization", text: "A supplier payment is approved for one bank account, and the account is changed before it runs." },
];

export default function ProblemPage() {
  return (
    <>
      <Hero
        eyebrow="The problem"
        title="Giving AI the ability to act does not mean giving it unlimited authority."
      >
        <p>
          AI can propose actions. Businesses delegate authority. What is missing for most businesses is a check that the action which runs is the one that was authorized, and a record that proves it.
        </p>
      </Hero>

      <Section tone="light" label="Three problems">
        <SectionHeading eyebrow="Three problems" title="Where existing approaches stop short" />
        <ol className="rule-list" aria-label="Three problems">
          {problems.map((p, i) => (
            <li key={p.title}>
              <p className="rule-item-title">
                <span className="visually-hidden">{i + 1}. </span>
                {p.title}
              </p>
              <p className="rule-item-text">{p.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="soft" label="Attempted and authorized execution">
        <SectionHeading
          eyebrow="Attempted or authorized"
          title="An attempted action is not an authorized one"
          text={<p>The question is not whether the agent was able to act. It is whether the action that ran matched the delegated authority.</p>}
        />
        <ApprovalVsExecution
          approved={{
            title: "Authorized",
            lines: [
              "Action: refund",
              "Order: 1842",
              "Amount: up to ₹5,000",
              "Method: original payment method",
            ],
          }}
          executed={{
            title: "Attempted",
            lines: [
              "Action: refund",
              "Order: 1842",
              "Amount: ₹25,000",
              "Method: a new bank account",
            ],
          }}
          mismatch="The attempt differs from what was authorized. Parmana refuses it before it reaches the payment system."
        />
        <ul className="rule-list" style={{ marginTop: "var(--space-5)" }}>
          {examples.map((e) => (
            <li key={e.title}>
              <p className="rule-item-title">{e.title}</p>
              <p className="rule-item-text">{e.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="light" label="Existing infrastructure">
        <SectionHeading
          eyebrow="Complementary, not competing"
          title="Existing infrastructure controls access. Parmana enforces delegated authority."
          text={<p>Parmana does not replace the tools below. It sits after them, and checks the one thing they leave open: whether the action was delegated.</p>}
        />
        <div className="grid-2">
          <div className="card">
            <p className="h3">Identity and access management</p>
            <p className="body-text">Establishes who an identity is and what it can reach.</p>
          </div>
          <div className="card">
            <p className="h3">API gateways</p>
            <p className="body-text">Control access to API endpoints and traffic.</p>
          </div>
          <div className="card">
            <p className="h3">Policy engines</p>
            <p className="body-text">Evaluate the authorization rules that are configured.</p>
          </div>
          <div className="card">
            <p className="h3">AI guardrails</p>
            <p className="body-text">Attempt to constrain what a model says and does.</p>
          </div>
          <div className="card" style={{ gridColumn: "1 / -1" }}>
            <p className="h3">Parmana</p>
            <p className="body-text">
              Enforces delegated business authority when an autonomous system executes an action, and keeps cryptographic evidence that the action stayed within it.
            </p>
          </div>
        </div>
      </Section>

      <CallToAction
        heading="Which action would you want checked against its authority before it runs?"
        text="Bring one task where an AI agent would act for your business. We’ll show where the delegated limit would sit, and what the record would show afterwards."
      />
    </>
  );
}
