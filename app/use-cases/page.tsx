import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "Examples",
  "Six examples of AI acting on money, records and business systems, and how Parmana keeps each action within the approval given.",
  "/use-cases",
);

type UseCase = {
  id: string;
  title: string;
  scenario: string;
  intent: string;
  authority: string;
  constraints: string;
  enforcement: string;
  verification: string;
  evidence: string;
};

// Illustrative examples. Each organization sets its own limits, amounts and approval rules.
const cases: UseCase[] = [
  {
    id: "refunds",
    title: "What stops a refund above your limit?",
    scenario: "A support assistant receives a message about a delayed order and suggests a refund.",
    intent: "Compensate the customer for the confirmed delay, back to the original payment method.",
    authority: "Support leads let the support assistant issue refunds up to ₹12,000. Larger refunds stay with a person.",
    constraints: "The order is marked as delayed. The amount is at most ₹12,000. Only the original payment method. One refund per order.",
    enforcement: "Before the payment system receives the refund. A refund above ₹12,000 waits for the support lead to approve that one refund.",
    verification: "The refund that goes out matches the approved order, amount and payment method. A mismatch is stopped, not fixed up.",
    evidence: "A record of the decision, the approval where one was needed, and the result reported back by the payment system.",
  },
  {
    id: "payments",
    title: "What stops a payment to the wrong account?",
    scenario: "A finance assistant prepares a payment to a supplier for invoice INV-2291.",
    intent: "Pay the invoice in full, once the goods have arrived.",
    authority: "The finance controller lets the assistant pay approved suppliers, up to ₹8,00,000 per invoice.",
    constraints: "The supplier is on the approved list. The invoice matches a goods receipt. The amount is at most ₹8,00,000. The payment date is after the goods arrived.",
    enforcement: "Before the payment system sends the money. A payment to a bank account not on the supplier’s record is stopped until someone approves that change.",
    verification: "The payee, amount and account in the payment match the approved invoice and the approved supplier record.",
    evidence: "The record of the decision with the rule used, the approval where needed, and the result reported back by the payment system.",
  },
  {
    id: "vendor-payments",
    title: "Who really confirmed this bank change?",
    scenario: "A supplier emails asking to change its bank details, and the assistant is asked to make the change.",
    intent: "Make the change only after the supplier is confirmed by calling a number already on file.",
    authority: "Two named people must approve a change to supplier bank details. The assistant may prepare the change but cannot approve it.",
    constraints: "A confirmation call is recorded. Both approvals are for this supplier and this account. The change expires if it is not made within the approved time.",
    enforcement: "On the supplier’s record. A change without both approvals is stopped. A second, similar supplier record cannot receive it.",
    verification: "The change that is made matches the approved supplier and the approved account, field by field.",
    evidence: "Both approval records, the note of the confirmation call, the record of the decision, and the record of the change that was made.",
  },
  {
    id: "customer-accounts",
    title: "What else could change along with an email address?",
    scenario: "A support assistant helps a customer who has lost access to their account, after checking their identity.",
    intent: "Restore access for the verified customer, without changing anything else on the account.",
    authority: "The support team may update contact details once identity is checked. Credits above ₹4,000 need a team lead.",
    constraints: "The identity check is marked as done. Only the email address and phone number may change. Payment methods and plan are out of scope.",
    enforcement: "On each change. A change to any field outside the allowed list is stopped, and a credit above ₹4,000 waits for the team lead.",
    verification: "The record changed only in the approved fields, and the new values match the request.",
    evidence: "A record of each change, with the identity check used and the approver for any credit.",
  },
  {
    id: "workflows",
    title: "Does step three still match what was approved?",
    scenario: "An operations assistant sets up a new contractor: creates an account, gives access to a project and orders a laptop.",
    intent: "Set up one contractor on one project for 90 days, with the equipment that project needs.",
    authority: "HR operations lets the assistant do these three steps, but not give administrator roles, and not order equipment above a set price.",
    constraints: "Access ends after 90 days. Equipment costs at most ₹1,20,000. No administrator role may be given.",
    enforcement: "At each step. An administrator role is stopped whatever the task says, and an equipment order above ₹1,20,000 waits for approval.",
    verification: "Each step matches the approved step: the same contractor, project, end date and price.",
    evidence: "One decision record and one result record for each step, all linked to the same onboarding request.",
  },
  {
    id: "agent-apis",
    title: "Can an AI keep using a permission after it ends?",
    scenario: "An AI system looks up orders for support tickets, and issues refunds through your business software.",
    intent: "Look up orders for open tickets. Issue refunds only as in the refunds example.",
    authority: "The AI system gets one permission for refunds, with limits and an end date. Looking up orders is a separate permission.",
    constraints: "The permission ends after 30 days. The refund limits apply. Requests must go through Parmana.",
    enforcement: "At Parmana, before the request reaches your software. A request outside the permission, or after it has ended, is stopped.",
    verification: "Payments and changes use passwords kept inside Parmana, so the AI system never sees them. The request that goes through matches the permission.",
    evidence: "A decision record and a result record for each request, and the permission that allowed it. Requests sent straight to your software are outside this check.",
  },
];

export default function UseCasesPage() {
  return (
    <>
      <Hero
        eyebrow="Examples"
        title="Which AI action in your business would you least want to run unchecked?"
        actions={
          <>
            <a className="button button-primary" href="/how-it-works">How it works</a>
            <a className="button button-ghost" href="/contact">Talk to us</a>
          </>
        }
      >
        <p>
          Each example shows what was wanted, what was allowed, the limits, where the check happens, how the result is confirmed, and the record kept.
        </p>
        <p>These are examples. Each organization sets its own limits, amounts and approval rules.</p>
      </Hero>

      <Section tone="soft" label="Jump to an example">
        <SectionHeading eyebrow="Six examples" title="Pick the one closest to yours." />
        <nav aria-label="Example index" className="usecase-jump">
          {cases.map((c) => (
            <a key={c.id} href={`#${c.id}`}>{c.title}</a>
          ))}
        </nav>
      </Section>

      {cases.map((c, i) => (
        <Section key={c.id} id={c.id} tone="light" label={c.title}>
          <article className="usecase">
            <div className="usecase-head">
              <div>
                <p className="eyebrow">Example {String(i + 1).padStart(2, "0")}</p>
                <h2 className="h2">{c.title}</h2>
              </div>
              <p className="section-copy" style={{ marginTop: 0 }}>{c.scenario}</p>
            </div>
            <dl className="usecase-facts">
              <div>
                <dt>What you wanted</dt>
                <dd>{c.intent}</dd>
              </div>
              <div>
                <dt>What you allowed</dt>
                <dd>{c.authority}</dd>
              </div>
              <div>
                <dt>Limits</dt>
                <dd>{c.constraints}</dd>
              </div>
              <div className="fact-enforce">
                <dt>Where the check happens</dt>
                <dd>{c.enforcement}</dd>
              </div>
              <div>
                <dt>How the result is confirmed</dt>
                <dd>{c.verification}</dd>
              </div>
              <div>
                <dt>Record kept</dt>
                <dd>{c.evidence}</dd>
              </div>
            </dl>
          </article>
        </Section>
      ))}

      <CallToAction
        heading="Start with one task."
        text="Pick the example closest to your work. We’ll walk through who approves it, the limits, and the record it would leave."
      />
    </>
  );
}
