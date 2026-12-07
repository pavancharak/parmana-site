import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "Use cases: delegated authority for real business workflows",
  "How Parmana would check AI-initiated refunds, vendor payments, CRM updates, ERP transactions, sensitive record access and multi-system actions, and which of these are implemented today.",
  "/use-cases",
);

type Status = "Implemented in the prototype" | "Planned";

type UseCase = {
  title: string;
  status: Status;
  statusNote: string;
  agentGoal: string;
  authority: string;
  check: string;
  missing: string;
  evidence: string;
};

const useCases: UseCase[] = [
  {
    title: "AI-initiated refunds and payment operations",
    status: "Implemented in the prototype",
    statusNote: "The shipped refund policy and the payment connectors are in the code. The system is an early prototype.",
    agentGoal: "Issue a refund to a customer for a verified transaction.",
    authority: "Refund authority with a limit, for verified transactions and eligible requests. The shipped refund policy requires a signed approval for the exact amount. A per-agent limit grant is available, but the shipped policy does not require it yet.",
    check: "Before execution, the gateway compares the request with the policy and the approvals on record. A signed approval can be used once.",
    missing: "If the amount exceeds the limit, or no approval covers it, the request is refused before the payment system is called. Nothing moves.",
    evidence: "A signed record of the request, the decision, the reason and the outcome. If the connector does not answer, the outcome is recorded as unknown.",
  },
  {
    title: "Vendor payments and financial approvals",
    status: "Planned",
    statusNote: "No vendor payment policy is shipped. The signed approval used for refunds is the intended basis.",
    agentGoal: "Pay an approved supplier invoice.",
    authority: "Payment to a named payee, up to an approved amount, by an approved method.",
    check: "The approval must cover the payee, the amount and the bank details at the time of execution. Any difference from the approved details is a mismatch.",
    missing: "If the amount, payee or account differs from what was approved, the payment is refused. Changes made after approval do not carry the approval forward.",
    evidence: "The approval, the execution attempt, the decision and its reason, in one signed record.",
  },
  {
    title: "CRM updates and customer account operations",
    status: "Planned",
    statusNote: "A CRM connector exists in the connector code. A CRM update policy is not shipped.",
    agentGoal: "Update a customer’s contact details or account status.",
    authority: "Which fields the agent may change, on which accounts, and under which conditions.",
    check: "Each proposed change is checked against the field and account rules before it is written to the CRM.",
    missing: "A change to a field or account outside the delegation is refused and the CRM is not updated.",
    evidence: "A record of the change, the authority it was checked against, and the outcome.",
  },
  {
    title: "ERP transactions and business process execution",
    status: "Planned",
    statusNote: "No ERP policy is shipped. This describes the intended design only.",
    agentGoal: "Post a purchase order or a journal entry as part of a business process.",
    authority: "The transaction types the agent may post, and the limits that apply to each.",
    check: "Each transaction is checked against its type and limit before it is posted.",
    missing: "A transaction outside its type or limit is refused before it reaches the ERP system.",
    evidence: "A signed record of each posted transaction and the authority it was checked against.",
  },
  {
    title: "AI agents accessing sensitive business records",
    status: "Planned",
    statusNote: "Not yet shipped. Access control stays with existing identity and access tools.",
    agentGoal: "Read a customer or employee record in order to answer a request.",
    authority: "Named records, for a named purpose, for a defined period.",
    check: "Each read is checked against the delegated purpose. Parmana does not replace identity or access control. It checks whether this read was delegated.",
    missing: "A read outside the delegated purpose is refused, and the record is not returned.",
    evidence: "A signed record of each access decision, with the purpose it was checked against.",
  },
  {
    title: "Delegated actions across multiple enterprise systems",
    status: "Planned",
    statusNote: "Each action would be checked at its own boundary. Coordinating a sequence across systems is not yet implemented.",
    agentGoal: "Complete a business process that spans a CRM, a payment system and a records system.",
    authority: "Each step delegated separately, with its own limits and conditions.",
    check: "Each action is checked at the boundary of the system it reaches. Parmana does not yet check the sequence as a whole.",
    missing: "A step outside its delegation is refused. Steps that have already run are recorded as they ran.",
    evidence: "A signed record for each step, linked to the authority it was checked against.",
  },
];

export default function UseCasesPage() {
  return (
    <>
      <Hero
        eyebrow="Use cases"
        title="Delegated authority for real business workflows."
      >
        <p>
          For each workflow: what the agent is trying to do, what authority was delegated, how the specific action is checked, what happens when authority is missing or exceeded, and what evidence is kept.
        </p>
      </Hero>

      <Section tone="light" label="Status of each use case">
        <SectionHeading
          eyebrow="Read this first"
          title="Implemented and planned use cases are labelled separately"
          text={<p>Only the refund workflow is implemented, and only in the early prototype. The other use cases describe the intended design. They are not current features.</p>}
        />
      </Section>

      {useCases.map((u) => (
        <Section key={u.title} tone={u.status === "Planned" ? "soft" : "light"} label={u.title}>
          <article className="usecase">
            <div className="usecase-head">
              <p className="eyebrow">{u.status}</p>
              <h2 className="h2">{u.title}</h2>
              <p className="body-text">{u.statusNote}</p>
            </div>
            <dl className="usecase-facts">
              <div>
                <dt>What the agent is trying to do</dt>
                <dd>{u.agentGoal}</dd>
              </div>
              <div>
                <dt>What authority has been delegated</dt>
                <dd>{u.authority}</dd>
              </div>
              <div>
                <dt>How the specific action is checked</dt>
                <dd>{u.check}</dd>
              </div>
              <div>
                <dt>What happens when authority is missing or exceeded</dt>
                <dd>{u.missing}</dd>
              </div>
              <div>
                <dt>What evidence is retained</dt>
                <dd>{u.evidence}</dd>
              </div>
            </dl>
          </article>
        </Section>
      ))}

      <CallToAction
        heading="Start with the workflow that carries the most risk."
        text="Bring one task where an AI agent would act for your business. We’ll show the authority to delegate, the check, and the record it would leave."
      />
    </>
  );
}
