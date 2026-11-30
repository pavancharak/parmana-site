import type { Metadata } from "next";
import { CallToAction, PageIntro, SectionHeading, SiteFooter, SiteHeader } from "../components/SiteChrome";

const title = "Why Access and Monitoring Are Not Enough";
const description = "Understand the gap between technical access, instructions, business what the business allows the agent to do and proof of action.";

export const metadata: Metadata = {
  title, description, alternates: { standard: "/problems" },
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
    problem: "A rule written in a prompt depends on the agent reading and following it. It is not check and stopd at the point of action, and it leaves no independent record that the rule was applied.",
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
  "Nothing checks each action against the the limits set by the business before it runs.",
  "The record of the decision is not independent of the system that made it.",
  "An approval cannot be shown to match the exact action that was executed.",
  "Nothing shows, later, that the the limits set by the business was followed in each case.",
];

export default function ProblemsPage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="The problem" title="Can the agent reach it? That is not the same as being authorized to do it.">
        <p>Organizations already use identity systems, permissions, process rules, prompts, approvals and logs. Each serves a purpose. The missing question is whether this exact action is within the authority the business delegated, at the moment it is about to happen.</p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="What teams use today" title="Existing controls solve different problems." text="These tools are not substitutes for one another. Parmana is designed to add an action level the limits set by the business check, not replace identity, access management, process systems or monitoring." />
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
          <SectionHeading eyebrow="The gap" title="The missing connection is between what the business allows the agent to do and the exact action." text="Parmana is designed to connect the business defined the limits set by the business, the specific request, the permission decision and the later outcome." />
          <ul className="checklist">
            {gaps.map((g) => <li key={g}>{g}</li>)}
          </ul>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="How Parmana differs" title="check and stop the boundary before action. Retain record afterwards." text="Parmana checks covered requests against what the business allows the agent to do before forwarding them to connected systems. It complements access controls and logs. It does not protect routes that bypass the check before the action." />
        </div>
      </section>

      <CallToAction heading="See where the gap is in your organization." text="Bring one agent process. We will show where the existing controls stop and what a the limits set by the business check would add." />
      <SiteFooter />
    </main>
  );
}
