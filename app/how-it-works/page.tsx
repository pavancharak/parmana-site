import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { LifecycleFlow } from "../components/Diagrams";
import { pageMetadata } from "../lib/metadata";
import { positioning } from "../lib/positioning";

export const metadata = pageMetadata(
  "How it works: declared, authorized, executed, proven",
  "How Parmana works in four stages: the business declares authority, each action is authorized against it, only authorized actions are executed, and the outcome is proven with signed evidence.",
  "/how-it-works",
);

const walkthrough = [
  {
    stage: "Declared",
    title: "The business writes its rule",
    text: "For this example, the business writes a rule in plain terms: refunds up to ₹5,000 for eligible payments are released; a larger refund needs a signed approval for that exact amount, usable once.",
  },
  {
    stage: "Authorized",
    title: "The agent requests ₹25,000",
    text: "The request arrives with the payment it refers to. Parmana checks it against the rule. The amount is above ₹5,000, and no signed approval covers ₹25,000. No rule permits the action, so it is refused.",
  },
  {
    stage: "Executed",
    title: "Nothing is released",
    text: "The refund does not reach the payment system. The agent's credentials were valid throughout, but they never made the refund authorized.",
  },
  {
    stage: "Proven",
    title: "The refusal is recorded",
    text: "A signed record shows the request, the rule it failed, and the outcome. The refusal is kept as evidence rather than dropped from the log.",
  },
];

const approvedPath = [
  "A manager approves a refund of exactly ₹25,000, as a signed approval for that action.",
  "The agent submits the same request. The approval matches the amount and the action.",
  "The action is released once. The approval is then consumed and cannot authorize a second refund.",
  "The record shows the approval, the decision and the release.",
];

export default function HowItWorksPage() {
  return (
    <>
      <Hero
        eyebrow="How it works"
        title="Declared, authorized, executed, proven."
      >
        <p>
          Parmana follows each delegated action through four stages. The walkthrough below is illustrative. It shows the mechanism, not a live transaction.
        </p>
      </Hero>

      <Section tone="light" label="The four stages">
        <SectionHeading
          eyebrow="The lifecycle"
          title="Business authority is declared first, and every action is checked against it."
          text={<p>{positioning.lifecycle.map((s) => s.text).join(" ")}</p>}
        />
        <LifecycleFlow />
      </Section>

      <Section tone="soft" label="Worked example" id="walkthrough">
        <SectionHeading
          eyebrow="Worked example"
          title="A refund above the delegated limit is refused before it reaches the payment system."
          text={<p>A business allows its agent to refund up to ₹5,000. The agent asks for ₹25,000.</p>}
        />
        <ol className="steps" aria-label="Refund walkthrough">
          {walkthrough.map((w) => (
            <li key={w.stage} className="step">
              <p className="step-stage">{w.stage}</p>
              <p className="step-title">{w.title}</p>
              <p className="step-text">{w.text}</p>
            </li>
          ))}
        </ol>
        <p className="note">
          Illustration. The rule and amounts are chosen for this example. The shipped refund policy in the open-source core checks refundability and requires a signed approval for the exact amount. It is not a limit-based rule like this one.
        </p>
      </Section>

      <Section tone="light" label="The approved path">
        <SectionHeading
          eyebrow="The approved path"
          title="The same refund is released only when an approval covers exactly that action."
          text={<p>An approval is a signed statement from a trusted person about one action. It is not a general permission.</p>}
        />
        <ol className="steps-ordered">
          {approvedPath.map((s) => (
            <li key={s}>
              <p>{s}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="soft" label="Where enforcement happens">
        <SectionHeading
          eyebrow="Enforcement boundary"
          title="The check happens before the action reaches the business system."
          text={
            <>
              <p>
                On supported paths, the agent sends its action to Parmana. Parmana decides, and only a released action goes on to the connector that carries it out.
              </p>
              <p>
                Parmana cannot see or stop an action an agent takes by calling a business system directly. The limits of the boundary are stated on the platform and evidence pages.
              </p>
            </>
          }
        />
      </Section>

      <CallToAction
        heading="Walk through your own workflow."
        text="Bring one action an agent would take for your business. We will map its stages: where the authority is declared, where the check happens, and what the record would show."
      />
    </>
  );
}
