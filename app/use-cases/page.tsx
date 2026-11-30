import type { Metadata } from "next";
import { CallToAction, PageIntro, SectionHeading, SiteFooter, SiteHeader } from "../components/SiteChrome";

const title = "Important Actions That Need Clear Limits";
const description = "Examples of important actions where a business can set limits for an agent and keep a record of the decision.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/use-cases" },
  openGraph: { title, description, url: "/use-cases", siteName: "Parmana", type: "website" },
};

const cases = [
  { n: "01", category: "FINANCE", title: "Customer refunds", risk: "The agent can call the refund system, but asks for an amount above what it was delegated to refund alone.", rule: "The refund amount, the customer's status, the reason, and the amount the agent may approve alone.", control: "Refunds within the the rules you set go through. Anything above it waits for a person to approve." },
  { n: "02", category: "PAYMENTS", title: "Supplier payments", risk: "The agent starts a payment to a supplier or account that has not been approved for this kind of payment.", rule: "Whether the supplier is approved, the amount, the currency and the purpose of the payment.", control: "Payments go ahead only when the supplier and the payment meet your rules." },
  { n: "03", category: "PURCHASING", title: "Purchase orders", risk: "The agent places or changes an order that goes past its budget or its approval level.", rule: "The budget, the supplier, the contract terms and the spending authority delegated to the agent.", control: "Orders above the the limits you set go to a person before anything is committed." },
  { n: "04", category: "OPERATIONS", title: "Customer and company records", risk: "The agent changes records that have nothing to do with the task it was given.", rule: "Who owns each record, which fields may change, and which steps are allowed.", control: "Changes are limited to the fields and records the task covers." },
  { n: "05", category: "INFRASTRUCTURE", title: "Live system changes", risk: "An agent with access to deploy software tries to make a change outside the approved scope.", rule: "The environment, type of change, system, approved time window, and who must sign off.", control: "Changes outside the approved scope are blocked. Approved changes still need the right sign-off." },
  { n: "06", category: "MULTI-STEP WORK", title: "Tasks across several systems", risk: "An agent chains several tools together and reaches a result that none of them was delegated to allow on its own.", rule: "The purpose of the task, the total amounts involved, and the order of the steps.", control: "Each step is checked against the same the rules you set, and the whole chain is recorded." },
  { n: "07", category: "DISPUTES", title: "Dispute management", risk: "The agent settles a customer dispute with a refund or credit above what it was delegated to agree alone, or closes a case without the evidence a person would need.", rule: "The type of dispute, the amount in question, the evidence on file, and the settlement authority delegated to the agent.", control: "Settlements within the the rules you set go through, with the evidence recorded. Larger or unclear cases go to a person, with the evidence attached." },
];

export default function UseCasesPage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="Examples" title="Give agents specific tasks, not unlimited access.">
        <p>From refunds and supplier payments to infrastructure changes, the business defines what the agent may do and under which conditions. Parmana checks covered requests before they reach the connected system and records the decision and reported outcome.</p>
      </PageIntro>
      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="Real situations" title="Start with the business decision you need to preserve." text="These are examples, not ready made rules. Your organization sets its own limits, conditions, approval roles and exceptions." />
          <div className="usecase-grid">
            {cases.map((c) => <article key={c.n} className="usecase-card"><div className="usecase-top"><span>{c.n}</span><span>{c.category}</span></div><h2>{c.title}</h2><div><small>THE PROBLEM</small><p>{c.risk}</p></div><div><small>WHAT YOU DELEGATE</small><p>{c.rule}</p></div><div><small>WHAT HAPPENS</small><p>{c.control}</p></div></article>)}
          </div>
        </div>
      </section>
      <section className="block block-soft">
        <div className="wrap usecase-bottom">
          <div><p className="eyebrow">For business teams</p><h2>Which action should remain with a person?</h2><p>Identify the business consequence, the boundary and the conditions that require human judgment.</p></div>
          <div><p className="eyebrow">For engineering teams</p><h2>Where can the action be stopped or allowed?</h2><p>Identify every route that can trigger the change. Covered routes must pass through the permission check.</p></div>
        </div>
      </section>
      <CallToAction heading="Pick one workflow to start." text="We can map the the rules you set and the check before an action for one important action, before you extend it to other workflows." />
      <SiteFooter />
    </main>
  );
}
