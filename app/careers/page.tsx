import { Hero, Section } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "Who we are looking for",
  "Parmana Systems is not looking for AI builders. We are looking for people who can challenge assumptions, investigate problems and define what a solution must accomplish.",
  "/careers",
);

const questions = [
  "Do we understand the problems businesses are actually facing?",
  "Do we understand how authority is delegated inside an organisation?",
  "Do we understand what regulators, auditors and business leaders expect when AI systems start taking real-world actions?",
  "Do we understand the difference between building something that works and establishing that it operated within the authority it was given?",
];

export default function CareersPage() {
  return (
    <>
      <Hero eyebrow="Careers" title="We are not looking for AI builders.">
        <p>
          Not because building AI systems is unimportant. But because we believe the biggest challenge ahead is not building more AI.
        </p>
      </Hero>

      <Section tone="light" label="Our position">
        <article className="essay">
          <p>AI can already help us build applications, agents, APIs and deterministic control layers.</p>
          <p>The harder questions are elsewhere.</p>
          <ul className="rule-list">
            {questions.map((q) => (
              <li key={q}>
                <p className="rule-item-text">{q}</p>
              </li>
            ))}
          </ul>
          <p>
            That is where we want to focus.
          </p>

          <h2 className="essay-heading">Who we want</h2>
          <p>
            We want people who can challenge assumptions, investigate problems, understand business realities, engage with
            stakeholders and help define what the solution must actually accomplish.
          </p>
          <p>
            Developers, researchers, auditors, regulatory professionals, business operators and critical thinkers can all
            contribute. But simply knowing how to build an AI agent is not what we are looking for.
          </p>

          <h2 className="essay-heading">What we are doing</h2>
          <p>
            We are not assembling a team to build another AI product. We are bringing together people who can help us solve
            a problem that the industry has not fully understood yet.
          </p>
        </article>
      </Section>

      <Section tone="soft" label="Get in touch">
        <p>
          If this describes the work you want to do, <a href="/contact">talk to us</a>.
        </p>
      </Section>
    </>
  );
}
