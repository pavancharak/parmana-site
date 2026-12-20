import { RefundCompare } from "../components/RefundCompare";
import { CtaRow, BookCallButton, PageHero, Section } from "../components/ui";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "How It Works",
  "How Parmana checks every AI-initiated business action against your authority, before it runs, and records what happened.",
  "/how-it-works",
);

const steps = [
  { title: "Business defines authority", text: "Leaders set what an agent may do, the limits, the conditions and when a person must approve." },
  { title: "Agent identity and request", text: "Each agent has its own identity. It asks Parmana to perform an action, such as a refund." },
  { title: "Authority verification", text: "Parmana confirms the agent holds a current grant for that kind of action." },
  { title: "Policy evaluation", text: "Rules are checked in order against the amount and conditions. If no rule allows the action, it is refused." },
  { title: "Human approval when required", text: "If a rule needs a person, the action waits for an approval recorded for that exact action." },
  { title: "Execution control", text: "Only an allowed action is released, as a single-use permission that expires quickly." },
  { title: "Evidence generation", text: "Parmana records the request, the authority, the decision, any approval and the result, and signs the record." },
  { title: "Independent verification", text: "Anyone holding the key you trust can check a record offline and confirm it has not been changed." },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="From business decision to verified execution."
      >
        <p>Eight steps, from the rule your business sets to the record that proves what happened.</p>
      </PageHero>

      <Section title="The journey of one action">
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title} className="step">
              <span className="step-num" aria-hidden="true">{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="small muted">Parmana applies to actions routed through it. Actions that bypass Parmana are not checked by it.</p>
      </Section>

      <Section tone="tint" title="Example: an AI support agent asks for a refund." intro="The same agent, with the same grant, gets one approved and one rejected refund. The amounts are illustrative.">
        <RefundCompare />
      </Section>

      <section className="final-cta">
        <div className="wrap">
          <h2>See the journey with your own use case.</h2>
          <CtaRow>
            <BookCallButton />
          </CtaRow>
        </div>
      </section>
    </>
  );
}
