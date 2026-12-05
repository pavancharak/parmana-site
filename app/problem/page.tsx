import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "The problem",
  "Why delegated actions drift from human intent, and why approval records alone do not prove what executed.",
  "/problem",
);

const failures = [
  {
    n: "01",
    title: "Context loss",
    text: "The reasons and limits behind a decision stop travelling with the request.",
    example:
      "A manager approves a refund after reading that the order arrived damaged and that photos are on file. The agent receives only “refund order 1842”. The reason, the photos and the limit do not come with it.",
  },
  {
    n: "02",
    title: "Intent drift",
    text: "The action changes meaning as it moves from a person to a process to a system.",
    example:
      "Finance approves paying an invoice once the goods are received. The condition lives in an email. The payment runs on the due date, before the goods arrive.",
  },
  {
    n: "03",
    title: "Ambiguous delegation",
    text: "A broad instruction is handed to an agent, and nobody defines its edges.",
    example:
      "“Handle billing issues for enterprise accounts” is given to an AI agent. Nobody has said whether that covers credits, plan changes or account closure.",
  },
  {
    n: "04",
    title: "Approval without enforcement",
    text: "An approval is recorded, but nothing checks the action against it when it runs.",
    example:
      "A ticket says “approved by Head of Operations”. It names no amount and no account. The same approval is then reused for a second refund.",
  },
  {
    n: "05",
    title: "Execution mismatch",
    text: "The executed action differs from the approved action, and the system does not notice.",
    example:
      "The approval covers a vendor’s bank change after a verified callback. The change is applied to a different vendor record with a similar name.",
  },
  {
    n: "06",
    title: "Missing evidence",
    text: "Logs show that something ran, but not which approval it came from.",
    example:
      "Six weeks later an auditor asks who approved a $48,000 credit. The chat says “ok”, the system log shows the credit ran, and nothing links the two.",
  },
];

const controls = [
  {
    name: "Access controls",
    answers: "Can this agent reach this system?",
    stops: "They decide whether an agent can enter a system. They do not decide whether a particular payment, refund or change is allowed.",
  },
  {
    name: "Written instructions",
    answers: "Did we tell the agent what to do?",
    stops: "The agent has to follow them. They cannot stop an action, and they do not show that the rules were checked.",
  },
  {
    name: "Logs and monitoring",
    answers: "What did the system report?",
    stops: "They record what happened, often from the agent’s own account, and usually after the action has run.",
  },
  {
    name: "Manual approval by email or ticket",
    answers: "Did someone say yes?",
    stops: "An approval is not tied to the exact request it covered. It can be reused, forgotten or given without checking the details.",
  },
];

export default function ProblemPage() {
  return (
    <>
      <Hero
        eyebrow="The problem"
        title="Approval is not the same as the action it authorized."
        actions={
          <>
            <a className="button button-primary" href="/how-it-works">See how Parmana closes the gap</a>
            <a className="button button-ghost" href="/platform">Explore the platform</a>
          </>
        }
      >
        <p>
          When a decision moves between people, AI agents, APIs and business applications, its original context can disappear. The system may then run something that looks approved but no longer reflects what the person intended.
        </p>
      </Hero>

      <Section tone="light" label="Six ways delegated action drifts">
        <SectionHeading
          eyebrow="How the gap opens"
          title="Six places where intent goes missing."
          text="Each one is ordinary. Together they leave a business unable to show that its systems acted within its authority."
        />
        <div>
          {failures.map((f) => (
            <article key={f.n} className="scenario">
              <p className="scenario-number">{f.n}</p>
              <div>
                <p className="h3">{f.title}</p>
                <p className="section-copy" style={{ marginTop: "var(--space-2)" }}>{f.text}</p>
              </div>
              <div className="scenario-example">
                <strong>Business example</strong>
                {f.example}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="dark" label="Why approval alone is not enough">
        <SectionHeading
          eyebrow="Approval enforcement versus intent enforcement"
          title="Approval enforcement asks whether someone said yes. Intent enforcement asks whether the action that ran was the one approved."
        />
        <ul className="checklist">
          <li>Approval enforcement: did someone approve something?</li>
          <li>Intent enforcement: did the right person approve the right action, for the right reason, under the right constraints, and was that exact action executed?</li>
          <li>Rationale and constraints must stay attached to the approval, or the approval cannot be checked against what runs.</li>
        </ul>
      </Section>

      <Section tone="light" label="What existing controls do">
        <SectionHeading
          eyebrow="Existing controls"
          title="Access, instructions, logs and approvals each answer a different question."
          text="None of them answers whether this exact action was allowed before it happened. Parmana adds that check. It does not replace these controls."
        />
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Control</th>
                <th scope="col">The question it answers</th>
                <th scope="col">Where it stops</th>
              </tr>
            </thead>
            <tbody>
              {controls.map((c) => (
                <tr key={c.name}>
                  <th scope="row">{c.name}</th>
                  <td>{c.answers}</td>
                  <td>{c.stops}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <CallToAction
        heading="See where the gap sits in your organization."
        text="Bring one workflow where an agent acts. We will show where your existing controls stop and what a check against your approvals would add."
      />
    </>
  );
}
