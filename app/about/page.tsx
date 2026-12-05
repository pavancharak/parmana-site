import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";
import { githubUrl } from "../lib/site";

export const metadata = pageMetadata(
  "About",
  "Why Parmana Systems exists, what we believe, our mission and the team building it.",
  "/about",
);

const principles = [
  {
    title: "An approval covers one action",
    text: "An approval covers one specific action, on one item, with its limits. It does not cover a general wish for something to happen.",
  },
  {
    title: "An AI system cannot grant itself power",
    text: "An AI system cannot have more permission than the person or role that gave it. Permission can only be handed on in smaller pieces.",
  },
  {
    title: "Checks happen outside the AI",
    text: "AI can make mistakes, be misled or be taken over. The rules are checked outside the AI system, before the action runs.",
  },
  {
    title: "Records can be checked without trusting us",
    text: "Someone outside the business should be able to check the record of a decision without relying on the word of the people who run the system.",
  },
  {
    title: "We say what is not covered",
    text: "Every safeguard has limits. We state ours, so no business assumes a task is protected when it is not.",
  },
];

const refusals = [
  "Trusting that the AI means well. Safe behavior should not depend on the AI choosing to behave well.",
  "Trusting a log the system wrote about itself. A record the AI could change is only the AI’s own account.",
  "Treating access as permission. Being able to use a tool does not mean an action was allowed.",
  "Treating a single click as proof. An approval counts only if the system holds the action to it.",
];

const team = [
  {
    name: "Pavan Dev Singh Charak",
    role: "Founder and Product Lead",
    text: "Leads the product and its design. Built the first version of the system that checks what AI systems may do.",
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
      <Hero eyebrow="About Parmana Systems" title="A person’s approval should still hold when the action happens.">
        <p>
          Parmana Systems keeps AI systems within the limits businesses set. We are an early-stage project, and we say so plainly.
        </p>
      </Hero>

      <Section tone="light" label="Why Parmana exists">
        <div className="grid-2">
          <div>
            <SectionHeading eyebrow="Why Parmana exists" title="The missing piece is a check that holds the approval in place." />
          </div>
          <div className="prose">
            <p>
              AI tools are getting better at taking actions, not only answering questions. They can issue refunds, pay suppliers and change systems. Most businesses still control them with access settings, written instructions and reports written afterwards. A person clicking approve is often the only control, and nothing checks the action when it runs.
            </p>
            <p>
              Pavan Dev Singh Charak started Parmana in February 2024, with a simple belief: a business should be able to write its rules for AI precisely, and have the system follow them every time. Until it can, letting automated systems take real actions is not safe.
            </p>
            <p>
              Parmana Systems is building that check. We are clear about what is finished and what is not.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="soft" label="The gap">
        <div className="grid-2">
          <div>
            <SectionHeading eyebrow="The gap" title="An approval often does not follow the action." />
          </div>
          <div className="prose">
            <p>
              A person decides with the full picture. The task is then handed to a system, the picture gets lost along the way, and the action that runs can differ from what the person meant. The record can show an approval for something the approver never intended, and nothing catches it.
            </p>
            <p>
              <a className="text-link" href="/problem">Read the full problem</a>
            </p>
          </div>
        </div>
      </Section>

      <Section tone="light" label="What we believe">
        <SectionHeading
          eyebrow="What we believe"
          title="Let AI act. Keep the business in control."
          text="As AI moves from answering questions to changing business systems, a business needs a clear record of what the AI was allowed to do, how each action was checked, and what was actually done."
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
          title="Good intentions, self-reports and a single click are not safeguards."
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
          Make autonomous systems trustworthy by making sure every action they take stays within the authority people gave them.
        </p>
        <p className="section-copy" style={{ marginTop: "var(--space-6)" }}>
          Over time, we want important actions taken by AI to come with a record of what the business allowed and what was done. An auditor, regulator or customer should be able to review that record without needing access to the system. We hope the rules for AI will be written by many organizations, regulators and auditors, not by one company.
        </p>
        <p className="section-copy">
          Parmana is open source software under the Apache 2.0 license. Anyone can read it, use it and improve it in the open.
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

      <CallToAction heading="Work with us." text="For business use, partnerships or research, start with the contact page." />
    </>
  );
}
