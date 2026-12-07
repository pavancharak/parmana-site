import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { LifecycleFlow } from "../components/Diagrams";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "How it works: a refund request checked before it runs",
  "A worked example: an AI agent asks for a ₹25,000 refund against a ₹5,000 delegated limit, and Parmana refuses it before execution and records the decision.",
  "/how-it-works",
);

const walkthrough = [
  {
    label: "Authority",
    text: "The business delegates refund authority to the agent: up to ₹5,000, only for verified transactions, only for eligible refund requests.",
  },
  {
    label: "Requested",
    text: "The agent asks to refund ₹25,000 on a verified transaction.",
  },
  {
    label: "Authorization: checked",
    text: "Parmana compares the request with the delegated rules and the approvals on record. ₹25,000 is above the ₹5,000 limit, and no approval covers that amount.",
  },
  {
    label: "Refused before execution",
    text: "The request is rejected. Nothing is sent to the payment system, so no money moves.",
  },
  {
    label: "Evidence",
    text: "The decision, the reason and the request are recorded in a signed form. Anyone can verify the record offline.",
  },
];

const value = [
  "Prevent refunds above the delegated amount.",
  "Enforce delegated financial limits on each action, not just on access.",
  "Prevent unauthorized transactions from being executed.",
  "Preserve signed evidence for audits and investigations.",
  "Let an outside reviewer verify the authorization and execution record independently.",
];

export default function HowItWorksPage() {
  return (
    <>
      <Hero
        eyebrow="How it works"
        title="A ₹25,000 refund request, checked against a ₹5,000 delegated limit."
      >
        <p>
          This is the primary demonstration of the platform. The example is illustrative. It shows how the four stages apply to one financial action.
        </p>
      </Hero>

      <Section tone="light" label="The walkthrough">
        <LifecycleFlow
          steps={walkthrough}
          highlight={[2, 3]}
          caption="Parmana checks the request against the delegated authority before it runs. A request outside that authority is refused, and the record is kept."
        />
      </Section>

      <Section tone="soft" label="Business value">
        <SectionHeading
          eyebrow="Business value"
          title="What this gives a finance or risk leader"
          text={<p>Each action is checked against the limit the business set, and each decision leaves evidence behind. Parmana does not prevent every fraud or attack. It enforces the authority that was delegated, and records what happened.</p>}
        />
        <ul className="checklist">
          {value.map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
      </Section>

      <Section tone="light" label="Scope of this example">
        <SectionHeading
          eyebrow="Scope"
          title="What this example does and does not show"
        />
        <ul className="checklist">
          <li>It covers actions that go through the Parmana gateway. An agent that calls the payment system directly is not covered yet.</li>
          <li>The shipped refund policy requires a signed approval for the exact amount. A delegated limit is enforced through an authority grant, which is available but not required by the shipped policy.</li>
          <li>It proves what was checked and what happened. It does not prove that the limit itself was the right one.</li>
        </ul>
      </Section>

      <CallToAction
        heading="See one refund go through the checks."
        text="Bring a payment task where an AI agent would act. We’ll show where the delegated limit sits, and what the signed record would contain."
      />
    </>
  );
}
