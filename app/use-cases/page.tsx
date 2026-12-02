import type { Metadata } from "next";
import { CallToAction, PageIntro, SectionHeading, SiteFooter, SiteHeader } from "../components/SiteChrome";

const title = "Examples of Clear Limits for AI";
const description = "Examples of important actions where your business can set limits for AI and keep a record of each decision.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/use-cases" },
  openGraph: { title, description, url: "/use-cases", siteName: "Parmana", type: "website" },
};

const cases = [
  { n: "01", category: "FINANCE", title: "Customer refunds", risk: "The AI asks for a refund above the amount it may approve alone.", rule: "The refund amount, the customer's status, the reason and the amount the AI may approve alone.", control: "Refunds within your limits can go ahead. Anything above them waits for a person to approve." },
  { n: "02", category: "PAYMENTS", title: "Supplier payments", risk: "The AI starts a payment to a supplier or account that is not approved for this kind of payment.", rule: "Whether the supplier is approved, the amount, the currency and the purpose of the payment.", control: "Payments go ahead only when the supplier and the payment meet your rules." },
  { n: "03", category: "PURCHASING", title: "Purchase orders", risk: "The AI places or changes an order that goes past its budget or its approval level.", rule: "The budget, the supplier, the contract terms and the spending limit you set.", control: "Orders above your limits wait for a person's approval." },
  { n: "04", category: "OPERATIONS", title: "Customer and company records", risk: "The AI changes records that have nothing to do with the task it was given.", rule: "Who owns each record, which fields may change and which steps are allowed.", control: "Changes are limited to the fields and records the task covers." },
  { n: "05", category: "INFRASTRUCTURE", title: "Live system changes", risk: "An AI with access to change software systems tries to make a change outside the approved limits.", rule: "The system, the type of change, the approved time window and who must sign off.", control: "Changes outside the approved limits are stopped. Approved changes still need the right sign-off." },
  { n: "06", category: "SEVERAL STEPS", title: "Tasks across several systems", risk: "The AI uses several tools in a row and ends up doing something your business did not allow.", rule: "The purpose of the task, the total amounts involved and the order of the steps.", control: "Each step is checked against the same rules, and the whole process is recorded." },
  { n: "07", category: "DISPUTES", title: "Dispute management", risk: "The AI offers a refund or credit above what it may approve alone, or closes a case without enough information for a person to review.", rule: "The type of dispute, the amount in question, the evidence on file and the settlement limit you set.", control: "Settlements within your limits can go ahead and are recorded. Larger or unclear cases go to a person, with the evidence attached." },
];

export default function UseCasesPage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="Examples" title="Give AI specific tasks, not unlimited access.">
        <p>From refunds and supplier payments to infrastructure changes, your business defines what AI may do and under which conditions. Parmana checks each action that goes through it and records the decision and the reported result.</p>
      </PageIntro>
      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="Real situations" title="Start with the business decision you need to keep." text="These are examples, not ready made rules. Your organization sets its own limits, conditions, approvers and exceptions." />
          <div className="usecase-grid">
            {cases.map((c) => <article key={c.n} className="usecase-card"><div className="usecase-top"><span>{c.n}</span><span>{c.category}</span></div><h2>{c.title}</h2><div><small>THE PROBLEM</small><p>{c.risk}</p></div><div><small>WHAT THE AI MAY DO</small><p>{c.rule}</p></div><div><small>WHAT HAPPENS</small><p>{c.control}</p></div></article>)}
          </div>
        </div>
      </section>
      <section className="block block-soft">
        <div className="wrap usecase-bottom">
          <div><p className="eyebrow">For business teams</p><h2>Which action should stay with a person?</h2><p>Identify the business consequence, the limit and the conditions that need human judgment.</p></div>
          <div><p className="eyebrow">For engineering teams</p><h2>Where can the action be stopped or allowed?</h2><p>Find every route that can make the change. Each covered route must pass the check.</p></div>
        </div>
      </section>
      <CallToAction heading="Pick one workflow to start." text="We can write down the limits for one important action and show where Parmana checks it." />
      <SiteFooter />
    </main>
  );
}
