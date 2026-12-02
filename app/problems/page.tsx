import type { Metadata } from "next";
import { CallToAction, PageIntro, SectionHeading, SiteFooter, SiteHeader } from "../components/SiteChrome";

const title = "Why Access and Logs Are Not Enough";
const description = "Access, written instructions and logs answer different questions. None of them shows whether your business approved an action before it happened.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/problems" },
  openGraph: { title, description, url: "/problems", siteName: "Parmana", type: "website" },
};

const approaches = [
  {
    n: "01",
    name: "Access controls",
    answers: "Can this AI reach this system?",
    problem: "They decide whether an AI can enter a system. They do not decide whether a particular payment, refund or change is allowed.",
  },
  {
    n: "02",
    name: "Written instructions",
    answers: "Did we tell the AI what to do?",
    problem: "The AI has to follow them. They cannot stop an action, and they do not show that your rules were checked.",
  },
  {
    n: "03",
    name: "Logs and monitoring",
    answers: "What did the AI or the system report?",
    problem: "They record what happened, often from the AI's own account. A log can be incomplete or edited, and it usually appears after the action has run.",
  },
  {
    n: "04",
    name: "Manual approval by email or ticket",
    answers: "Did someone say yes?",
    problem: "An approval is not tied to the exact request it covered. It can be reused, forgotten or given without checking the details.",
  },
];

const gaps = [
  "Nothing checks each action against your rules before it happens.",
  "The record of the decision is not separate from the system that made it.",
  "An approval cannot be shown to match the exact action that was carried out.",
  "Nothing shows later whether each action followed your rules.",
];

export default function ProblemsPage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="The problem" title="Can the AI reach the system? That is not the same as being allowed to act.">
        <p>Businesses already use sign in systems, access settings, written instructions, approvals and activity logs. Each has a purpose. The missing question is simple: did the business allow this exact action before it happened?</p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="What teams use today" title="Existing controls solve different problems." text="These tools do not replace one another. Parmana adds a check that each action follows your business rules. It does not replace sign in systems, access settings, workflow tools or activity logs." />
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
          <SectionHeading eyebrow="The gap" title="The missing link is between the rules your business sets and the action the AI wants to take." text="Parmana connects the rules your business sets, the specific request, the decision and the result the system reports." />
          <ul className="checklist">
            {gaps.map((g) => <li key={g}>{g}</li>)}
          </ul>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="How Parmana differs" title="Check each action before it happens. Keep a record afterwards." text="Parmana checks each action that goes through it against your rules before sending it on, and keeps a record. It works alongside access controls and logs. It does not protect routes that bypass the check." />
        </div>
      </section>

      <CallToAction heading="See where the gap is in your organization." text="Bring one AI workflow. We will show where your existing controls stop and what a check against your rules would add." />
      <SiteFooter />
    </main>
  );
}
