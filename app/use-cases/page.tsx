import { CtaRow, BookCallButton, PageHero, Section, StatusTag } from "../components/ui";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "Use Cases",
  "How Parmana keeps AI-driven business actions within authority in banking, payments, enterprise operations, and procurement and finance.",
  "/use-cases",
);

type Status = "live" | "test" | "conceptual" | "planned";

const cases: {
  id: string;
  title: string;
  status: Status;
  statusNote: string;
  rows: [string, string][];
}[] = [
  {
    id: "banking",
    title: "Banking and financial services",
    status: "test",
    statusNote: "Refunds are tested in Razorpay’s test mode. This is not a live bank deployment.",
    rows: [
      ["Business situation", "A bank’s support AI handles customer refund requests."],
      ["What the agent wants", "Refund $1,500 to a customer’s card."],
      ["What the business authorized", "Refunds up to $500 without review. Larger refunds need a supervisor’s approval."],
      ["How Parmana checks", "Compares the amount with the limit, and requires a recorded approval above $500."],
      ["If not permitted", "The refund is held for supervisor approval, or refused. Nothing reaches the payment system."],
      ["Evidence received", "A signed record of the request, the limit applied, the approval and the outcome."],
    ],
  },
  {
    id: "payments",
    title: "Payments and fintech",
    status: "test",
    statusNote: "Refunds are tested in Razorpay’s test mode. Paytm refunds are in staging.",
    rows: [
      ["Business situation", "A fintech sends refunds and payouts through an AI operations agent."],
      ["What the agent wants", "Send a payout to a beneficiary that was just added."],
      ["What the business authorized", "Payouts only to verified beneficiaries, within a daily total."],
      ["How Parmana checks", "Confirms the beneficiary is verified and the daily total is not exceeded."],
      ["If not permitted", "The payout is refused and not released."],
      ["Evidence received", "A signed record of the beneficiary check, the daily total and the decision."],
    ],
  },
  {
    id: "enterprise",
    title: "Enterprise operations",
    status: "live",
    statusNote: "The GitHub connector passed live tests on a test repository, called directly. Parmana was not in that path, so this workflow is conceptual.",
    rows: [
      ["Business situation", "An internal AI assistant helps engineering teams move work forward."],
      ["What the agent wants", "Merge an approved pull request, and leave a comment on it."],
      ["What the business authorized", "Merges only after a named reviewer approves. Comments are allowed."],
      ["How Parmana checks", "Confirms the reviewer’s approval is recorded for this pull request."],
      ["If not permitted", "The merge is refused until the approval exists."],
      ["Evidence received", "A signed record of the request, the approval and the merge result."],
    ],
  },
  {
    id: "procurement",
    title: "Procurement and finance",
    status: "conceptual",
    statusNote: "Conceptual. No procurement connector is live.",
    rows: [
      ["Business situation", "A procurement agent raises purchase orders for a department."],
      ["What the agent wants", "Create a $25,000 purchase order."],
      ["What the business authorized", "Orders within the department’s approved budget. Anything above needs finance approval."],
      ["How Parmana checks", "Compares the order with the remaining budget and the approval rule."],
      ["If not permitted", "The order is held for finance approval, or refused if it exceeds the budget."],
      ["Evidence received", "A signed record of the budget check, the approval and the outcome."],
    ],
  },
];

export default function UseCasesPage() {
  return (
    <>
      <PageHero
        eyebrow="Use cases"
        title="Keep autonomous business actions within authority."
      >
        <p>
          Each example shows the situation, the authority the business set and what Parmana does. Amounts are illustrative.
        </p>
      </PageHero>

      {cases.map((c, i) => (
        <Section key={c.id} id={c.id} tone={i % 2 === 1 ? "tint" : "default"} title={c.title}>
          <div className="usecase">
            <div>
              <StatusTag status={c.status} />
              <p className="small muted usecase-note">{c.statusNote}</p>
            </div>
            <dl className="usecase-rows">
              {c.rows.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>
      ))}

      <section className="final-cta">
        <div className="wrap">
          <h2>Tell us which workflow matters most to you.</h2>
          <CtaRow>
            <BookCallButton />
          </CtaRow>
        </div>
      </section>
    </>
  );
}
