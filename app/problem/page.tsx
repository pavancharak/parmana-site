import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "The problem",
  "Why a person clicking approve does not keep AI systems within the limits a business set.",
  "/problem",
);

const failures = [
  {
    n: "01",
    title: "Approved by someone without the power to approve",
    text: "The person who approved was not allowed to approve that amount, or went above their own limit.",
    example:
      "An employee allowed to approve payments up to ₹50,000 clicks approve on a ₹1 lakh payment. The record looks valid. It is not.",
  },
  {
    n: "02",
    title: "The approval is too vague",
    text: "The approval names a purpose, not the amount, the account or the conditions it covers.",
    example:
      "A note says “approved by Head of Operations”. It names no amount and no account. The same approval is then used for a second refund.",
  },
  {
    n: "03",
    title: "The request changes after approval",
    text: "Something changes between the approval and the payment, and nothing checks again.",
    example:
      "A supplier payment is approved for one bank account. Before it is sent, the account is changed. The money goes to the new account.",
  },
  {
    n: "04",
    title: "The reasons get lost along the way",
    text: "The reasons and limits behind a decision do not travel with the request.",
    example:
      "A manager approves a refund because the order arrived damaged and photos are on file. The AI system receives only “refund order 1842”.",
  },
  {
    n: "05",
    title: "The record proves little",
    text: "The log shows that an approval happened. It cannot show that what ran matched it.",
    example:
      "The audit trail says “approved”. Nothing in it says the refund that went out was ₹4,00,000 to a new account.",
  },
];

export default function ProblemPage() {
  return (
    <>
      <Hero eyebrow="The problem" title="An approval tells you someone said yes. It does not tell you what happened.">
        <p>
          AI systems now issue refunds, pay suppliers and change business records. Most businesses rely on a person to approve each action. That helps only if the person was allowed to approve it, the approval covers this exact action, and anything different is stopped before it runs.
        </p>
      </Hero>

      <Section tone="light" label="Five ways an approval still fails">
        <SectionHeading
          eyebrow="Five ways it fails"
          title="Each of these passes a quick approval check. Each one is a check that was missing."
        />
        <ol className="rule-list" aria-label="Five ways an approval fails">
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
          title="A check that still holds at the moment the action runs."
          text="Three things a confirmation screen cannot provide."
        />
        <div className="grid-3">
          <div className="card">
            <p className="h3">Written rules</p>
            <p className="body-text">Who may approve which action, up to what limit, written down and dated.</p>
          </div>
          <div className="card">
            <p className="h3">An approval for one action</p>
            <p className="body-text">The approval covers one action on one item, and can be used once.</p>
          </div>
          <div className="card">
            <p className="h3">A check before it runs</p>
            <p className="body-text">The system compares the action that is about to run with the approval, and stops anything different.</p>
          </div>
        </div>
      </Section>

      <CallToAction
        heading="Ask one question before the next AI action goes live."
        text="If the approved action differs from the one that runs, what in your system would catch it? Bring that task and we will walk through it."
      />
    </>
  );
}
