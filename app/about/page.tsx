import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";
import { githubUrl } from "../lib/site";

export const metadata = pageMetadata(
  "About",
  "Why Parmana Systems exists, what we believe, and the team building it.",
  "/about",
);

const beliefs = [
  {
    title: "An approval covers one action",
    text: "An approval is for one specific action, on one item, within its limits. It isn’t a general go-ahead.",
  },
  {
    title: "An AI can’t grant itself more power",
    text: "An AI can only do what the person or role behind it was allowed to do. Permission can be passed on, but never grown.",
  },
  {
    title: "Checks happen outside the AI",
    text: "AI can make mistakes, be misled or be taken over. The check runs outside the AI, before the action happens.",
  },
  {
    title: "Records you can check yourself",
    text: "Someone outside your business should be able to check a record without relying on our word.",
  },
  {
    title: "We say what isn’t covered",
    text: "Every safeguard has limits. We state ours, so you never assume something is protected when it isn’t.",
  },
];

const notRelied = [
  "The AI meaning well. Safe behavior shouldn’t depend on that.",
  "A log the system wrote about itself. A record the AI could change is only its own account.",
  "Access as permission. Being able to use a tool doesn’t mean an action was allowed.",
  "A single click as proof. An approval counts only if the action is checked against it.",
];

const team = [
  {
    name: "Pavan Dev Singh Charak",
    role: "Founder and Product Lead",
    text: "Leads the product and its design. Built the first version of the system that checks what AI may do.",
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
      <Hero eyebrow="About" title="Who should decide what AI is allowed to do?">
        <p>
          We help businesses keep AI within the limits they set. We’re an early-stage company, and we say so plainly.
        </p>
      </Hero>

      <Section tone="light" label="Why we exist">
        <div className="grid-2">
          <div>
            <SectionHeading eyebrow="Why we exist" title="Who checks the AI when it acts for you?" />
          </div>
          <div className="prose">
            <p>
              AI is getting better at taking actions, not just answering questions. It can issue refunds, pay suppliers and change records. Most businesses still control it with settings, written instructions and reports written afterwards. Often, the only check is someone clicking approve.
            </p>
            <p>
              Pavan Dev Singh Charak started Parmana in February 2024, with a simple belief: a business should be able to write its rules for AI clearly, and have them followed every time.
            </p>
            <p>
              That’s what we’re building. We’re clear about what’s finished and what isn’t.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="soft" label="What we believe">
        <SectionHeading
          eyebrow="What we believe"
          title="What must be true before you trust an AI action?"
        />
        <ol className="principles" aria-label="Beliefs">
          {beliefs.map((p) => (
            <li key={p.title}>
              <p className="h3">{p.title}</p>
              <p className="body-text section-copy" style={{ marginTop: 0 }}>{p.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="light" label="What we don’t rely on">
        <SectionHeading eyebrow="What we don’t rely on" title="What do you rely on today that isn’t a safeguard?" />
        <ul className="checklist">
          {notRelied.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </Section>

      <Section tone="dark" label="Mission">
        <p className="eyebrow eyebrow-light">Our mission</p>
        <p className="mission" style={{ color: "var(--color-dark-text)" }}>
          Make sure every action an AI takes stays within the authority people gave it.
        </p>
        <p className="section-copy" style={{ marginTop: "var(--space-6)" }}>
          Over time, we want important AI actions to come with a record of what was allowed and what was done. An auditor, regulator or customer should be able to review that record without needing access to the system.
        </p>
        <p className="section-copy">
          Parmana is open source under the Apache 2.0 license. Anyone can read it, use it and improve it in the open.
        </p>
      </Section>

      <Section tone="soft" label="Team">
        <SectionHeading eyebrow="Team" title="The people building Parmana." />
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
