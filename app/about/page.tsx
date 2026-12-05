import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";
import { githubUrl } from "../lib/site";

export const metadata = pageMetadata(
  "About",
  "Why Parmana Systems exists, the authority gap it addresses, its principles, its mission and the team building it.",
  "/about",
);

const principles = [
  {
    title: "Approval binds to one action",
    text: "A grant covers one specific action, its resource and its constraints. It does not cover a general intention to let something happen.",
  },
  {
    title: "An agent cannot create authority",
    text: "An AI agent cannot hold more authority than the person or role that delegated it. Delegation can only narrow what someone already holds.",
  },
  {
    title: "Enforcement happens outside the AI",
    text: "AI can make mistakes, be misled or be compromised. The rules are enforced outside the agent, before the action is released.",
  },
  {
    title: "Records can be checked without trusting the operator",
    text: "Someone outside the system should be able to check the record of a decision without relying on the system owner’s word.",
  },
  {
    title: "Say what is not covered",
    text: "Every control has limits. Parmana states them, so a business never assumes a path is protected when it is not.",
  },
];

const refusals = [
  "Trusting the AI’s intentions. Safe behavior should not depend on the AI choosing to behave well.",
  "Trusting a log the system wrote about itself. A record the AI could change is just the AI’s own account.",
  "Treating access as permission. Being able to use a tool does not mean an action was allowed.",
  "Treating a human click as enforcement. An approval counts only if the system holds the action to it.",
];

const team = [
  {
    name: "Pavan Dev Singh Charak",
    role: "Founder and Product Lead",
    text: "Leads the product and its design. Built the first version of the system that checks what AI agents may do.",
    github: githubUrl,
  },
  {
    name: "Mohinder Singh Charak",
    role: "Co-Founder and Director",
    text: "Co-founder and director of Parmana Systems.",
  },
  {
    name: "K. Venkata Abhigna",
    role: "Partnerships",
    text: "Works with organizations that use AI to automate work in regulated industries.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Hero
        eyebrow="About Parmana Systems"
        title="Human authority should still hold when the action runs."
      >
        <p>
          Parmana Systems builds the enforcement layer for autonomous business systems. We are an early-stage project, and we say so plainly.
        </p>
      </Hero>

      <Section tone="light" label="Why Parmana exists">
        <div className="grid-2">
          <div>
            <SectionHeading eyebrow="Why Parmana exists" title="The missing layer is enforced authority." />
          </div>
          <div className="prose">
            <p>
              AI tools are getting better at taking actions, not only answering questions. They can issue refunds, pay suppliers and change systems. Most businesses still control these tools with access settings, written instructions and reports written after the fact. A person in the loop is often the only control, and it does not hold at execution.
            </p>
            <p>
              Pavan Dev Singh Charak started Parmana in February 2024, with a simple conviction: a business should be able to write its rules for AI agents precisely, and have the system enforce them every time. Until it can, delegating real actions to automated systems is not safe.
            </p>
            <p>
              Parmana Systems is building that layer. We are clear about what is finished and what is not.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="soft" label="The gap">
        <div className="grid-2">
          <div>
            <SectionHeading eyebrow="The gap" title="Approval does not travel with the action." />
          </div>
          <div className="prose">
            <p>
              A person decides with context. That decision is delegated, the context drops away, and the action that runs can differ from the one the approver meant. An approval record can exist for an action that was never what the approver intended, and nothing in the process catches it.
            </p>
            <p>
              <a className="text-link" href="/problem">Read the full problem</a>
            </p>
          </div>
        </div>
      </Section>

      <Section tone="light" label="Our philosophy">
        <SectionHeading
          eyebrow="Philosophy"
          title="Let AI act. Keep the business in control."
          text="As AI moves from answering questions to changing business systems, a business needs a clear record of what the AI was allowed to do, how each action was enforced and what the system released."
        />
        <ol className="principles" aria-label="Principles">
          {principles.map((p) => (
            <li key={p.title}>
              <p className="h3">{p.title}</p>
              <p className="body-text section-copy" style={{ marginTop: 0 }}>{p.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="soft" label="What we do not rely on">
        <SectionHeading
          eyebrow="What we do not rely on"
          title="Good intentions, self-reporting and clicks are not controls."
        />
        <ul className="checklist">
          {refusals.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </Section>

      <Section tone="dark" label="Mission">
        <p className="eyebrow eyebrow-light">Our mission</p>
        <p className="mission" style={{ color: "var(--color-dark-text)" }}>
          Make autonomous systems trustworthy by enforcing human authority over every delegated action.
        </p>
        <p className="section-copy" style={{ marginTop: "var(--space-6)" }}>
          Over the long term, we want important actions taken by AI to come with a record that shows what the business allowed and what was released. An auditor, regulator or customer should be able to review that record without needing access to the system. We hope the rules for AI limits will be written by many organizations, regulators and auditors, not by one company.
        </p>
        <p className="section-copy">
          Parmana is open source software under the Apache 2.0 license. Anyone can read it, use it and improve it in public.
        </p>
      </Section>

      <Section tone="light" label="Team">
        <SectionHeading eyebrow="Team" title="The people building Parmana Systems." />
        <div className="grid-3 team-grid">
          {team.map((person) => (
            <div className="card team-card" key={person.name}>
              <p className="h3">{person.name}</p>
              <p className="team-role">{person.role}</p>
              <p className="body-text">{person.text}</p>
              {person.github ? (
                <p className="small">
                  <a href={person.github} target="_blank" rel="noopener noreferrer">
                    GitHub<span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </Section>

      <CallToAction
        heading="Build with us."
        text="For enterprise work, partnerships or research, start with the contact page."
      />
    </>
  );
}
