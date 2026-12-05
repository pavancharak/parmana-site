import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "Use cases",
  "Six delegated-action use cases showing where Parmana enforces human authority: refunds, payments, vendor bank changes, customer accounts, enterprise workflows and agent API access.",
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

// Illustrative cases. Each organization sets its own limits, amounts and approval rules.
const cases: UseCase[] = [
  {
    id: "refunds",
    title: "AI initiated refunds",
    scenario: "A support agent receives a request about a delayed order and proposes a refund.",
    intent: "Compensate the customer for the confirmed delay, to the original payment method.",
    authority: "Support leads delegate refunds up to ₹12,000 to the support agent. Larger refunds stay with a person.",
    constraints: "The order is marked delayed. The amount is at most ₹12,000. Only the original payment method. One refund per order.",
    enforcement: "Before the payment connector receives the refund. A refund above ₹12,000 waits for a signed approval from the support lead, for that refund only.",
    verification: "The refund that runs matches the approved order, amount and method. A mismatch is refused, not corrected.",
    evidence: "A decision record, an approval record where one was needed, and a release record linked to the request.",
  },
  {
    id: "payments",
    title: "AI initiated payments",
    scenario: "A finance agent prepares a payment to a supplier to settle invoice INV-2291.",
    intent: "Pay the invoice in full, once the goods have been received.",
    authority: "The finance controller delegates payments to approved suppliers, up to ₹8,00,000 per invoice.",
    constraints: "The supplier is on the approved list. The invoice is matched to a goods receipt. The amount is at most ₹8,00,000. The payment date is after receipt.",
    enforcement: "Before the payment connector releases the payment. A payment to a bank account not on the supplier record is refused until a signed approval covers that change.",
    verification: "Payee, amount and account in the release match the approved invoice and the approved supplier record.",
    evidence: "The decision record with the rule used, the approval where needed, and the release record with the result the connector reported.",
  },
  {
    id: "vendor-payments",
    title: "Vendor payments",
    scenario: "A vendor emails a request to change its bank details, and the agent is asked to apply it.",
    intent: "Apply the change only after the vendor has been confirmed by a call-back to a number already on file.",
    authority: "Two named people must approve a change to vendor bank details. The agent may prepare the change but not approve it.",
    constraints: "A verified call-back is recorded. Both approvals are for this vendor and this account. The change expires if not applied within the approved window.",
    enforcement: "On the vendor master record. A change without both signed approvals is refused. A second, similar vendor record cannot receive the change.",
    verification: "The applied change matches the approved vendor and the approved account, field by field.",
    evidence: "Both approval records, the call-back note, the decision record and the record of the change that was applied.",
  },
  {
    id: "customer-accounts",
    title: "Customer account operations",
    scenario: "A support agent helps a customer who has lost access to their account after a verified identity check.",
    intent: "Restore access for the verified customer, without changing anything else on the account.",
    authority: "The support team may update contact details after identity is verified. Credits above ₹4,000 need a team lead.",
    constraints: "The identity-verified flag is set. Only the email address and phone number may change. Payment methods and plan are out of scope.",
    enforcement: "On each field change. A change to a field outside the allowlist is refused, and a credit above ₹4,000 waits for the team lead.",
    verification: "The record changed only in the approved fields, and the new values match the request.",
    evidence: "A decision record for each change, with the verification flag used and the approver for any credit.",
  },
  {
    id: "workflows",
    title: "Enterprise workflow execution",
    scenario: "An operations agent onboards a contractor: create an account, grant project access and order a laptop.",
    intent: "Onboard one contractor to one project for 90 days, with the equipment needed for that project.",
    authority: "HR operations delegates the three steps, but not admin roles, and not equipment above a set price.",
    constraints: "Access expires at day 90. Equipment is at most ₹1,20,000. No administrator role may be granted.",
    enforcement: "At each step. An admin role grant is refused whatever the workflow says, and an equipment order above ₹1,20,000 waits for approval.",
    verification: "Each step’s release matches the approved step: the same contractor, project, expiry and price.",
    evidence: "One decision record and one release record per step, each traceable to the same onboarding request.",
  },
  {
    id: "agent-apis",
    title: "Agent access to business APIs",
    scenario: "An AI agent calls the company’s internal API to look up orders for support tickets, and to issue refunds.",
    intent: "Look up orders for open tickets. Issue refunds only as in the refunds use case.",
    authority: "A per-agent grant names one capability, refunds, with limits and an expiry. Lookups are a separate grant.",
    constraints: "The grant expires after 30 days. Refund limits apply. Calls must go through the Parmana gateway.",
    enforcement: "At the gateway, before the request reaches the API. A call outside the granted capability, or after expiry, is refused.",
    verification: "Releases use credentials held inside the gateway, so the agent never sees them. The released call matches the granted capability.",
    evidence: "Decision and release records for each call, and the grant that allowed it. Calls made directly to the API are outside this check.",
  },
];

export default function UseCasesPage() {
  return (
    <>
      <Hero
        eyebrow="Use cases"
        title="Where human authority has to hold at the moment an agent acts."
        actions={
          <>
            <a className="button button-primary" href="/how-it-works">How enforcement works</a>
            <a className="button button-ghost" href="/contact">Discuss your workflow</a>
          </>
        }
      >
        <p>
          Each case follows one structure: the scenario, the human intent, the authority delegated, the constraints, the point where Parmana enforces, how the release is verified, and the evidence produced.
        </p>
        <p>These are illustrative examples. Each organization sets its own limits, amounts and approval rules.</p>
      </Hero>

      <Section tone="soft" label="Jump to a use case">
        <SectionHeading eyebrow="Six use cases" title="Pick the workflow closest to yours." />
        <nav aria-label="Use case index" className="usecase-jump">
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
                <p className="eyebrow">Use case {String(i + 1).padStart(2, "0")}</p>
                <h2 className="h2">{c.title}</h2>
              </div>
              <p className="section-copy" style={{ marginTop: 0 }}>{c.scenario}</p>
            </div>
            <dl className="usecase-facts">
              <div>
                <dt>Human intent</dt>
                <dd>{c.intent}</dd>
              </div>
              <div>
                <dt>Delegated authority</dt>
                <dd>{c.authority}</dd>
              </div>
              <div>
                <dt>Constraints</dt>
                <dd>{c.constraints}</dd>
              </div>
              <div className="fact-enforce">
                <dt>Enforcement point</dt>
                <dd>{c.enforcement}</dd>
              </div>
              <div>
                <dt>Execution verification</dt>
                <dd>{c.verification}</dd>
              </div>
              <div>
                <dt>Evidence produced</dt>
                <dd>{c.evidence}</dd>
              </div>
            </dl>
          </article>
        </Section>
      ))}

      <CallToAction
        heading="Start with one workflow."
        text="Pick the use case closest to the work your agents do. We will walk through its intent, authority, constraints and the record it would leave."
      />
    </>
  );
}
