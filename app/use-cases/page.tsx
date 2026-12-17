import { CtaRow, PrimaryCta, PageHero, Section, SectionHead, StatusTag } from "../components/ui";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "Use Cases",
  "Business workflows where a decision must hold at the point of action: refunds, payments, procurement, banking operations, enterprise workflows and agents in business applications.",
  "/use-cases",
);

type UseCase = {
  title: string;
  decision: string;
  violation: string;
  enforcement: string;
  status: "accent" | "planned";
  statusNote: string;
};

const useCases: UseCase[] = [
  {
    title: "Customer refunds",
    decision: "Refunds up to ₹5,000 are allowed. Above ₹5,000, a person approves the specific refund.",
    violation: "An agent with valid credentials issues a ₹50,000 refund that no one approved.",
    enforcement:
      "The request is checked against the limit. Without a signed approval for that refund, it is refused and not sent to the payment system. The refusal is recorded.",
    status: "accent",
    statusNote: "Prototype scenario, run against a mock refund service.",
  },
  {
    title: "Payments and transfers",
    decision: "Payments go only to approved payees, within a per-transfer cap, and transfers above the cap need a second approver.",
    violation: "An agent pays a new, unapproved account, or splits one transfer into several under the cap.",
    enforcement:
      "Each payment is checked against the payee list and the cap. A transfer that needs a second approver is released only with that approval for that transfer.",
    status: "planned",
    statusNote: "Illustration. No payment connector is built.",
  },
  {
    title: "Procurement and vendor payments",
    decision: "Purchases are made only from approved vendors, within the budget for the cost centre, and new vendors need a sign-off.",
    violation: "An agent orders from a vendor that was never approved, or goes over budget in one purchase order.",
    enforcement:
      "The vendor and the budget are checked before the order is released. A new vendor is refused until the sign-off exists, and the reason is recorded.",
    status: "planned",
    statusNote: "Illustration. No procurement connector is built.",
  },
  {
    title: "Banking operations",
    decision: "Some actions are never permitted for automated systems. Others need a named approver, and the rules change only through a two-person process.",
    violation: "An automated process changes a customer limit, or a rule is changed without a second person's approval.",
    enforcement:
      "Prohibited actions have no matching rule, so they are refused. Rule changes need a maker and a different checker, and each change is recorded.",
    status: "accent",
    statusNote: "The policy change process is built. Banking connectors are not.",
  },
  {
    title: "Enterprise workflow automation",
    decision: "Automated steps may update records only in the ways the process owner defined, and only where the record stays auditable.",
    violation: "A workflow changes a record in a way the process owner did not define, and no one can show who or what decided it.",
    enforcement:
      "Each change is checked against the defined step. The decision and the outcome form a signed record that an auditor can verify with the public key.",
    status: "planned",
    statusNote: "Illustration of the pattern. No workflow connector is built.",
  },
  {
    title: "Agents in business applications",
    decision: "An agent may use a business application for the tasks it was granted, within the limits of its grant, and until the grant expires.",
    violation: "An agent acts beyond its grant, or keeps acting after the grant has expired.",
    enforcement:
      "Each request is checked against the agent's grant, its limits and its expiry before the action is released. Grants are set through the two-person process.",
    status: "accent",
    statusNote: "Per-agent grants are built. Enforcement for agents that call systems directly is not.",
  },
];

export default function UseCasesPage() {
  return (
    <>
      <PageHero eyebrow="Use cases" title="Where a business decision must hold when AI acts.">
        <p>
          Each case starts from a business decision, the violation it prevents and the enforcement step that checks it.
          Labels show what is built today.
        </p>
      </PageHero>

      <Section label="Use cases">
        <SectionHead eyebrow="Use cases" title="Six workflows, with status on each.">
          <p>
            <StatusTag status="accent" /> means the mechanism is built and tested in the prototype. <StatusTag status="planned" />{" "}
            means the scenario is an illustration and the connector is not built.
          </p>
        </SectionHead>
        <div className="grid grid-2">
          {useCases.map((u) => (
            <article key={u.title} className="card" style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: "1rem" }}>
                <h3 style={{ marginBottom: 0 }}>{u.title}</h3>
                <StatusTag status={u.status} />
              </div>
              <dl style={{ margin: 0, display: "grid", gap: "0.8rem" }}>
                <div>
                  <dt style={{ fontWeight: 600, color: "var(--ink)", fontSize: "0.9rem" }}>The business decision</dt>
                  <dd style={{ margin: 0, color: "var(--ink-soft)", fontSize: "0.95rem" }}>{u.decision}</dd>
                </div>
                <div>
                  <dt style={{ fontWeight: 600, color: "var(--ink)", fontSize: "0.9rem" }}>The violation to prevent</dt>
                  <dd style={{ margin: 0, color: "var(--ink-soft)", fontSize: "0.95rem" }}>{u.violation}</dd>
                </div>
                <div>
                  <dt style={{ fontWeight: 600, color: "var(--ink)", fontSize: "0.9rem" }}>How Parmana enforces it</dt>
                  <dd style={{ margin: 0, color: "var(--ink-soft)", fontSize: "0.95rem" }}>{u.enforcement}</dd>
                </div>
              </dl>
              <p className="note" style={{ marginTop: "auto", marginBottom: 0 }}>{u.statusNote}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="ink" label="Next step">
        <h2>Bring one workflow and its rules.</h2>
        <p>We will show which decision needs enforcing, what would be checked, and what the record would say.</p>
        <CtaRow>
          <PrimaryCta />
        </CtaRow>
      </Section>
    </>
  );
}
