import type { Metadata } from "next";
import { CallToAction, PageIntro, SectionHeading, SiteFooter, SiteHeader } from "../components/SiteChrome";

const title = "The Problems With Existing Approaches";
const description = "Why access controls, written instructions and monitoring do not show that an AI agent acted within the authority delegated to it.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/problems" },
  openGraph: { title, description, url: "/problems", siteName: "Parmana", type: "website" },
};

const approaches = [
  {
    n: "01",
    name: "Access controls",
    answers: "Can this agent reach this system?",
    problem: "They are a yes or no on access. They cannot tell whether a particular payment, refund or change was delegated, so an agent with valid access can still act beyond its authority.",
  },
  {
    n: "02",
    name: "Written instructions and prompts",
    answers: "Did we tell the agent what to do?",
    problem: "A rule written in a prompt depends on the agent reading and following it. It is not enforced at the point of action, and it leaves no independent record that the rule was applied.",
  },
  {
    n: "03",
    name: "Logs and monitoring",
    answers: "What did the agent or the system report?",
    problem: "They record what happened, often from the agent's own account. A log can be incomplete or edited, and it usually shows up after the action has already run.",
  },
  {
    n: "04",
    name: "Manual approval in email or tickets",
    answers: "Did someone say yes?",
    problem: "An approval is not tied to the exact request it covered. It can be reused, forgotten or given without checking the details, and nothing links it to the action that followed.",
  },
];

const gaps = [
  "Nothing checks each action against the delegation before it runs.",
  "The record of the decision is not independent of the system that made it.",
  "An approval cannot be shown to match the exact action that was executed.",
  "Nothing shows, later, that the delegation was followed in each case.",
];

export default function ProblemsPage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="The problem" title="Existing approaches answer the wrong question.">
        <p>Most organizations already have some of the controls an AI agent needs. The gap is that none of them checks whether a specific action was delegated, before it runs, and proves it afterwards.</p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="What teams use today" title="Four common approaches, and where each one stops." text="Each is useful for something. None of them answers whether this action was delegated to the agent." />
          <div className="usecase-grid">
            {approaches.map((a) => (
              <article key={a.n} className="usecase-card">
                <div className="usecase-top"><span>{a.n}</span><span>{a.answers}</span></div>
                <h2>{a.name}</h2>
                <div><small>WHERE IT STOPS</small><p>{a.problem}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="block block-dark">
        <div className="wrap">
          <SectionHeading eyebrow="The gap" title="What is missing in each case." text="These are the properties Parmana is built to provide." />
          <ul className="checklist">
            {gaps.map((g) => <li key={g}>{g}</li>)}
          </ul>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="How Parmana differs" title="Check before the action. Prove it afterwards." text="Parmana sits between the agent's request and the system it would change. It is not a replacement for access controls or logs. It adds the check they do not make." />
        </div>
      </section>

      <CallToAction heading="See where the gap is in your organization." text="Bring one agent workflow. We will show where the existing controls stop and what a delegation check would add." />
      <SiteFooter />
    </main>
  );
}
