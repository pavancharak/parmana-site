import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "Why approvals aren’t enough",
  "Why a person clicking approve doesn’t keep AI within the limits you set, and what is missing.",
  "/problem",
);

const failures = [
  {
    title: "Approved by someone without the power to approve",
    text: "An employee allowed to approve payments up to ₹50,000 clicks approve on a ₹1 lakh payment. The record looks fine. It isn’t.",
  },
  {
    title: "The approval is too vague",
    text: "A note says “approved by Head of Operations”. It doesn’t name an amount or an account, and the same approval is used again for a second refund.",
  },
  {
    title: "Things change after approval",
    text: "A supplier payment is approved for one bank account. Before it goes out, the account is changed. The money goes to the new one.",
  },
  {
    title: "The reasons get lost",
    text: "A manager approves a refund because the order arrived damaged. The AI receives only “refund order 1842”, without the reason or the limit.",
  },
  {
    title: "The record proves very little",
    text: "The log says “approved”. It doesn’t show that the refund that went out was ₹4,00,000 to a new account.",
  },
];

export default function ProblemPage() {
  return (
    <>
      <Hero eyebrow="Why approvals aren’t enough" title="An approval says someone agreed. It doesn’t say what happened.">
        <p>
          AI now issues refunds, pays suppliers and changes records. Most businesses rely on a person to approve each action. That only works if the approval matches the action that actually runs, and anything different is stopped.
        </p>
      </Hero>

      <Section tone="light" label="Five ways approvals fail">
        <SectionHeading
          eyebrow="Five ways it goes wrong"
          title="Each one passes a quick check. Each one is a gap."
        />
        <ol className="rule-list" aria-label="Five ways approvals fail">
          {failures.map((f, i) => (
            <li key={f.title}>
              <p className="rule-item-title">
                <span className="visually-hidden">{i + 1}. </span>
                {f.title}
              </p>
              <p className="rule-item-text">{f.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="soft" label="What is missing">
        <SectionHeading
          eyebrow="What is missing"
          title="A check that still holds when the action happens."
        />
        <div className="grid-3">
          <div className="card">
            <p className="h3">Clear rules</p>
            <p className="body-text">Who can approve what, up to what limit, written down.</p>
          </div>
          <div className="card">
            <p className="h3">One approval for one action</p>
            <p className="body-text">The approval covers one item, and can be used once.</p>
          </div>
          <div className="card">
            <p className="h3">A check before it runs</p>
            <p className="body-text">The action is compared with the approval right before it goes, and anything different is stopped.</p>
          </div>
        </div>
      </Section>

      <CallToAction
        heading="Ask one question before the next AI action goes live."
        text="If the approved action is different from the one that runs, what in your business would catch it? Bring one task and we’ll walk through it."
      />
    </>
  );
}
