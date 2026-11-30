import type { Metadata } from "next";
import { CallToAction, PageIntro, SectionHeading, SiteFooter, SiteHeader } from "../components/SiteChrome";

const title = "Why Access and Monitoring Are Not Enough";
const description = "Understand the gap between technical access, instructions, business what the business allows the agent to do and proof of action.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/problems" },
  openGraph: { title, description, url: "/problems", siteName: "Parmana", type: "website" },
};

const approaches = [
  {
    n: "01",
    name: "Access controls",
    answers: "Can this agent reach this system?",
    problem: "They decide whether an agent can enter a system. They do not decide whether a particular payment, refund or change is allowed.",
  },
  {
    n: "02",
    name: "Written instructions and prompts",
    answers: "Did we tell the agent what to do?",
    problem: "A rule in a prompt depends on the agent following it. It cannot stop an action, and it does not show that the business rule was checked.",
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
  "Nothing checks each action against the business rules before it happens.",
  "The record of the decision is not independent of the system that made it.",
  "An approval cannot be shown to match the exact action that was executed.",
  "Nothing shows later whether each action followed the business rules.",
];

export default function ProblemsPage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="The problem" title="Can the agent reach it? That is not the same as being authorized to do it.">
        <p>Organizations already use sign in systems, access settings, working rules, prompts, approvals and activity records. Each has a purpose. The missing question is simple: did the business allow this exact action before it happened?</p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="What teams use today" title="Existing controls solve different problems." text="These tools are not substitutes for one another. Parmana adds a check to see whether each action follows the business rules. It does not replace sign in systems, access settings, workflow tools or activity records." />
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
          <SectionHeading eyebrow="The gap" title="The missing link is between the rules your business sets and the action the agent wants to take." text="Parmana is designed to connect the business rules set by the company, the specific request, the decision and the reported result." />
          <ul className="checklist">
            {gaps.map((g) => <li key={g}>{g}</li>)}
          </ul>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="How Parmana differs" title="Check each action before it happens. Keep a record afterwards." text="Parmana checks covered requests against the rules your business set before sending them to connected systems. It complements access controls and logs. It does not protect routes that bypass the check before the action." />
        </div>
      </section>

      <CallToAction heading="See where the gap is in your organization." text="Bring one agent workflow. We will show where the existing controls stop and what a check against the business rules would add." />
      <SiteFooter />
    </main>
  );
}
