import { HeroPanel } from "../components/HeroPanel";
import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "How it works: from declared authority to independent verification",
  "How Parmana works in seven steps: declared authority, agent intent, authorization evaluation, execution enforcement, execution result, cryptographic evidence and independent verification.",
  "/how-it-works",
);

// Seven steps, in the order the request travels. Each has a plain-language account and
// technical detail that stays collapsed until someone asks for it.
const steps = [
  {
    stage: "1",
    title: "Declared authority",
    text: "The business writes what it delegates: a refund ceiling of ₹5,000, eligible payments only, and a named approver for anything larger.",
    detail: [
      "Rules are explicit, versioned policies. Each decision names the policy version it used.",
      "A change to a policy is proposed by one person and approved by a different person.",
    ],
  },
  {
    stage: "2",
    title: "Agent intent",
    text: "The agent proposes a refund of ₹50,000 for an eligible payment. The request is sent to Parmana before any payment system is contacted.",
    detail: [
      "The agent's proposed action carries the facts the policy needs: the action, the amount and the target.",
      "Valid credentials identify the agent. They do not, on their own, release anything.",
    ],
  },
  {
    stage: "3",
    title: "Authorization evaluation",
    text: "Parmana checks the proposal against the declared authority. The amount is ₹45,000 above the ₹5,000 ceiling, and no signed approval covers ₹50,000. No rule permits the action.",
    detail: [
      "Rules are checked in order, and the first matching rule decides. The same request against the same policy gives the same decision.",
      "If no rule matches, or a fact the policy needs is missing, the action is refused.",
    ],
  },
  {
    stage: "4",
    title: "Execution enforcement",
    text: "The decision is enforced at the boundary. The refund is not released, and it does not reach the payment system.",
    detail: [
      "Only an action that passes the check is released to its connector, and each release happens once.",
      "On supported paths, connector credentials stay inside the gateway, so the agent never receives them.",
    ],
  },
  {
    stage: "5",
    title: "Execution result",
    text: "The outcome is recorded as blocked. If a connector does not answer for an approved action, the record says the outcome is unknown. It does not assume success.",
    detail: [
      "A repeated release gets the first answer back. The action does not run twice.",
      "An operator can stop new execution with a kill switch. It does not recall actions already released.",
    ],
  },
  {
    stage: "6",
    title: "Cryptographic evidence",
    text: "The decision and the outcome are recorded as one signed record. The record names the rule it was checked against.",
    detail: [
      "Records are serialized in one canonical form before they are signed, and signed with Ed25519.",
      "A record changed after signing fails verification.",
    ],
  },
  {
    stage: "7",
    title: "Independent verification",
    text: "Anyone with the public key the business chooses to trust can check the record. The check does not require access to Parmana.",
    detail: [
      "An offline verifier, available in TypeScript and Python, checks a record against a public key.",
      "The verifier confirms that a record matches a key. Confirming who owns that key is a separate step for the business.",
    ],
  },
];

const approvedPath = [
  "A manager approves a refund of exactly ₹50,000, as a signed approval for that action.",
  "The agent submits the same request. The approval matches the amount and the action.",
  "The action is released once. The approval is consumed and cannot authorize a second refund.",
  "The record shows the approval, the decision and the release.",
];

const heroVisual = (
  <HeroPanel
    caption="Four stages, in order"
    items={[
      { label: "Declared", note: "What has the business delegated?" },
      { label: "Authorized", note: "Does this action fall within that authority?", tone: "highlight" },
      { label: "Executed", note: "Does only the authorized action proceed?", tone: "ok" },
      { label: "Proven", note: "Can anyone check what happened?" },
    ]}
  />
);

export default function HowItWorksPage() {
  return (
    <>
      <Hero eyebrow="How it works" title="From declared authority to independent verification, in seven steps." visual={heroVisual}>
        <p>
          Each action follows the same path. The example below is illustrative. It shows the mechanism, not a live transaction, and it uses the same figures as the refund demonstration on the homepage.
        </p>
      </Hero>

      <Section tone="light" label="The seven steps" id="walkthrough">
        <SectionHeading
          eyebrow="Worked example"
          title="A ₹50,000 refund against a ₹5,000 delegated ceiling is refused before it is released."
          text={<p>The business allows its agent to refund up to ₹5,000. The agent asks for ₹50,000. Expand a step for the technical detail.</p>}
        />
        <ol className="steps" aria-label="Seven steps from declared authority to independent verification">
          {steps.map((s) => (
            <li key={s.title} className="step">
              <p className="step-stage">Step {s.stage}</p>
              <p className="step-title">{s.title}</p>
              <p className="step-text">{s.text}</p>
              <details className="tech-details">
                <summary>Technical detail</summary>
                <ul className="checklist">
                  {s.detail.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ol>
        <p className="note">
          Illustration. The rule and amounts are chosen for this example. The shipped refund policy in the open-source core checks refundability and requires a signed approval for the exact amount. It is not a limit-based rule like this one.
        </p>
      </Section>

      <Section tone="soft" label="The approved path">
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

      <Section tone="light" label="Where enforcement happens">
        <SectionHeading
          eyebrow="Enforcement boundary"
          title="The check happens before the action reaches the business system."
          text={
            <>
              <p>
                On supported paths, the agent sends its action to Parmana. Parmana decides, and only a released action goes on to the connector that carries it out.
              </p>
              <p>
                Parmana cannot see or stop an action an agent takes by calling a business system directly. The limits of the boundary are stated on the <a href="/security">security and trust page</a>.
              </p>
            </>
          }
        />
      </Section>

      <CallToAction
        heading="Walk through your own workflow."
        text="Bring one action an agent would take for your business. We will map its seven steps: where the authority is declared, where the check happens, and what the record would show."
      />
    </>
  );
}
