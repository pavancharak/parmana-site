import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { ApprovalVsExecution } from "../components/Diagrams";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "The problem: valid credentials do not mean valid authority",
  "Why technical access, human approval and activity logs do not show that an AI agent stayed within the authority a business delegated, and where Parmana fits alongside existing controls.",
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

const comparison = [
  { existing: "IAM", focus: "Delegated business authority, which states what the business permitted the agent to do." },
  { existing: "API gateways", focus: "Whether a specific action is authorized, not only whether the caller may reach the endpoint." },
  { existing: "Policy engines", focus: "Enforcement of authority in the execution context, at the point the action runs." },
  { existing: "AI guardrails", focus: "Authority that does not depend on the AI model’s reasoning." },
  { existing: "Audit logs", focus: "Cryptographically verifiable execution evidence, not a record that anyone can edit." },
];

export default function ProblemPage() {
  return (
    <>
      <Hero
        eyebrow="The problem"
        title="Valid credentials do not mean valid authority."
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
          text={<p>The question is not whether the agent was able to act. It is whether the action that ran matched the delegated authority. The example is illustrative.</p>}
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

      <Section id="where-it-fits" tone="light" label="Where Parmana fits">
        <SectionHeading
          eyebrow="Complementary, not competing"
          title="Existing infrastructure controls access. Parmana enforces delegated authority."
          text={<p>Parmana is designed to work alongside the controls below. It does not replace them. It addresses the question they leave open: whether this specific action was delegated, checked before it ran, and recorded.</p>}
        />
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Existing infrastructure</th>
                <th scope="col">Parmana’s focus</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.existing}>
                  <th scope="row">{row.existing}</th>
                  <td>{row.focus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="body-text" style={{ marginTop: "var(--space-5)" }}>
          Parmana does not claim to solve every security problem, prompt injection attack or abnormal agent behaviour. Its scope is the enforcement of delegated authority at execution, and the evidence of that enforcement. An action that reaches a business system without passing through Parmana is outside that scope.
        </p>
      </Section>

      <CallToAction
        heading="Which action would you want checked against its authority before it runs?"
        text="Bring one task where an AI agent would act for your business. We’ll show where the delegated limit would sit, and what the record would show afterwards."
      />
    </>
  );
}
