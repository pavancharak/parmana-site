import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "The problem",
  "Why human approval alone does not keep AI agents within the authority a business granted.",
  "/problem",
);

const failures = [
  {
    n: "01",
    title: "Approval without authority",
    text: "The person who approved did not hold the power to grant that action, or granted more than their limit.",
    example:
      "An employee approved up to ₹50,000 clicks Approve on a ₹1 lakh payment. The approval looks valid in the record. It is not.",
  },
  {
    n: "02",
    title: "Grant not bound to the action",
    text: "The approval names a general purpose, not the amount, account or conditions it covers.",
    example:
      "A ticket says “approved by Head of Operations”. It names no amount and no account. The same approval is reused for a second refund.",
  },
  {
    n: "03",
    title: "Change after approval",
    text: "The request changes between approval and execution, and nothing checks it again.",
    example:
      "A supplier payment is approved for one bank account. Before it runs, the beneficiary is changed. The payment goes to the new account.",
  },
  {
    n: "04",
    title: "Context lost in delegation",
    text: "The reasons and limits behind a decision stop travelling with the request.",
    example:
      "A manager approves a refund because the order arrived damaged and photos are on file. The agent receives only “refund order 1842”.",
  },
  {
    n: "05",
    title: "A record that proves little",
    text: "The log shows an approval happened. It cannot show that what ran matched it.",
    example:
      "The audit trail says “approved”. Nothing in it says the released refund was ₹4,00,000 to a new account.",
  },
];

export default function ProblemPage() {
  return (
    <>
      <Hero
        eyebrow="The problem"
        title="Approval tells you someone said yes. It does not tell you what ran."
      >
        <p>
          AI agents now issue refunds, pay suppliers and change business records. Most businesses answer the risk with a person in the loop. That helps only if the person had the authority, the approval covers this exact action, and the system refuses anything that differs when it runs.
        </p>
      </Hero>

      <Section tone="light" label="Five failure modes">
        <SectionHeading
          eyebrow="Failure modes"
          title="Five ways a human approval still allows the wrong action."
          text="Each one passes a simple approval check. Each one is an enforcement problem."
        />
        <ol className="rule-list" aria-label="Five failure modes">
          {failures.map((f) => (
            <li key={f.n}>
              <p className="rule-item-title">
                <span className="visually-hidden">{f.n}. </span>
                {f.title}
              </p>
              <p className="rule-item-text">{f.text}</p>
              <p className="body-text" style={{ marginTop: "var(--space-2)" }}>
                <em>Example:</em> {f.example}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="soft" label="What is missing">
        <SectionHeading
          eyebrow="What is missing"
          title="Authority that holds at the moment of execution."
          text="Businesses need three things a confirmation screen cannot provide."
        />
        <div className="grid-3">
          <div className="card">
            <p className="h3">Written authority</p>
            <p className="body-text">Which person or role may grant which action, up to what limit, written down and versioned.</p>
          </div>
          <div className="card">
            <p className="h3">A grant bound to the action</p>
            <p className="body-text">The approval covers one action on one resource, and is usable once.</p>
          </div>
          <div className="card">
            <p className="h3">Enforcement at execution</p>
            <p className="body-text">The system checks the action that is about to run, and refuses anything that differs from the grant.</p>
          </div>
        </div>
      </Section>

      <CallToAction
        heading="Ask one question before the next agent action goes live."
        text="If the approved action differs from the one that runs, what in your system would catch it? Bring that workflow and we will walk through it."
      />
    </>
  );
}
