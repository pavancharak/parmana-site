import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { ArchitectureDiagram, LifecycleFlow } from "../components/Diagrams";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "How it works",
  "The full lifecycle from human intent to evidence, and exactly where Parmana operates and what it controls.",
  "/how-it-works",
);

const lifecycle = [
  { label: "Human intent", text: "A person decides what should happen and why." },
  { label: "Authority", text: "The business records who may decide, and what they may delegate." },
  { label: "Constraints", text: "Limits, amounts, windows and conditions are written down." },
  { label: "Approval", text: "Where the policy requires one, a named approver signs for this exact action." },
  { label: "Enforcement", text: "Parmana checks the request against the policy and the approval before it runs." },
  { label: "Execution", text: "Only the approved action is released, once, to the connected system." },
  { label: "Evidence", text: "Signed records of the decision and the reported result are kept for later checks." },
];

const steps = [
  {
    title: "The caller asks",
    text: "An AI agent, application or service sends a request in one fixed format. The request names the business it acts for, the action and the resource.",
  },
  {
    title: "The policy is evaluated",
    text: "Parmana applies the business’s versioned rules. Rules are checked in order, and the first matching rule decides. If no rule matches, the action is refused.",
  },
  {
    title: "A person approves, where required",
    text: "If the rule needs a person, the request waits for a signed approval from a trusted approver. That approval covers one action and one resource, and can be used once.",
  },
  {
    title: "The release is authorized",
    text: "An approved request receives a signed authorization that is single-use and valid only for a short window.",
  },
  {
    title: "The connector releases the action",
    text: "On supported paths, the connector holds the credentials and releases only the approved action. The calling agent never receives those credentials.",
  },
  {
    title: "The records are kept",
    text: "The decision and the release are saved as signed records. Anyone with the published public key can check them without using Parmana’s running system.",
  },
];

const inScope = [
  "Actions that leave through the Parmana gateway and reach a connected system.",
  "Checking each request against the policy and approvals the business has defined.",
  "Refusing anything that no rule allows, and anything that waits for an approval that has not been given.",
  "Holding connector credentials away from the calling agent, on supported paths.",
  "Producing signed records of decisions and releases that can be verified offline.",
];

const outOfScope = [
  "Actions that reach a business system directly, without passing the gateway. These are not checked yet.",
  "The content of what a model writes or says. Parmana limits what an agent can do, not what it says.",
  "Who a person is outside the approval itself. Identity and access management still matter.",
  "Code running on the same host that can read the server’s configuration can still reach connector credentials.",
  "Whether the business’s rules were wise or lawful. Parmana enforces the rules that were written.",
];

export default function HowItWorksPage() {
  return (
    <>
      <Hero
        eyebrow="How it works"
        title="From a human decision to verifiable execution."
        actions={
          <>
            <a className="button button-primary" href="/platform">See the platform capabilities</a>
            <a className="button button-ghost" href="/use-cases">See the use cases</a>
          </>
        }
      >
        <p>
          Human intent moves through authority, constraints and approval. Parmana enforces the approved action before it executes, then records evidence of what happened.
        </p>
      </Hero>

      <Section tone="light" label="The lifecycle">
        <SectionHeading
          eyebrow="The lifecycle"
          title="Seven stages, one chain."
          text="Each stage hands the next one a fixed, checkable input. The chain breaks if a stage is missing, so nothing runs by default."
        />
        <LifecycleFlow
          steps={lifecycle}
          highlight={[4, 5]}
          caption="Parmana enforces at the enforcement and execution stages. Authority, constraints and approval are the inputs it checks against."
        />
      </Section>

      <Section tone="soft" label="Step by step">
        <SectionHeading
          eyebrow="Step by step"
          title="What happens to one request."
          text="The same steps apply to refunds, payments, record changes and workflow steps."
        />
        <ol className="steps-ordered">
          {steps.map((s) => (
            <li key={s.title}>
              <p className="h3">{s.title}</p>
              <p className="section-copy" style={{ marginTop: "var(--space-2)" }}>{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="light" label="Architecture">
        <SectionHeading
          eyebrow="Where Parmana operates"
          title="In front of the systems it is connected to."
          text={
            <p>
              Parmana is not an AI model and does not decide what an agent should do. It decides whether a requested action was allowed, and it records that decision.
            </p>
          }
        />
        <ArchitectureDiagram />
      </Section>

      <Section tone="dark" label="Scope and limits">
        <div className="grid-2">
          <div>
            <p className="eyebrow eyebrow-light">What Parmana controls</p>
            <h2 className="h3">Actions routed through the gateway</h2>
            <ul className="checklist" style={{ marginTop: "var(--space-5)" }}>
              {inScope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow eyebrow-light">What it does not control</p>
            <h2 className="h3">Limits you should plan around</h2>
            <ul className="checklist" style={{ marginTop: "var(--space-5)" }}>
              {outOfScope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CallToAction
        heading="Map your workflow onto these stages."
        text="We will go through one workflow step by step: who delegates, what is checked, where the approval sits and what the record would show."
      />
    </>
  );
}
