import type { Metadata } from "next";
import { CallToAction, PageIntro, SectionHeading, SiteFooter, SiteHeader } from "../components/SiteChrome";

const title = "Our Vision";
const description = "Humans delegate. Agents act. Our vision is a world where the authority given to AI agents is written down before they act, enforced before each action, and provable afterwards by anyone.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/vision" },
  openGraph: { title, description, url: "/vision", siteName: "Parmana", type: "website" },
  twitter: { card: "summary", title, description },
};

const beliefs = [
  {
    title: "Delegation is written down first",
    text: "What each agent may do, how far it can go, and when a person must approve are decided in advance, not left to the agent to work out.",
  },
  {
    title: "Every action is checked",
    text: "Each important action is compared with the delegation before it happens, and stopped if no rule grants it.",
  },
  {
    title: "Anyone can check the result",
    text: "The record of each decision can be checked by someone outside the system that made it, without having to trust that system or the people who run it.",
  },
];

const refusals = [
  "Trusting the agent's intentions. Safe behavior should not depend on the agent choosing to behave.",
  "Trusting a log the system wrote about itself. A record the agent could change is just the agent's own account.",
  "Treating access as authority. Being able to use a tool does not mean an action was delegated.",
];

export default function VisionPage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="Our vision" title="Humans delegate. Agents act. Parmana proves what happened.">
        <p>
          AI agents are now taking actions that change money, records and systems. The real question is not only whether an agent can act. It is whether every action was delegated to it, and whether anyone can prove that afterwards.
        </p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <SectionHeading
            eyebrow="What we believe"
            title="Three ideas behind Parmana."
            text="These are the ideas the product is built on. It delivers them today in the areas described on our status page."
          />
          <div className="grid-3" style={{ marginTop: 0 }}>
            {beliefs.map((item, i) => (
              <div className="card" key={item.title}>
                <span className="eyebrow" style={{ marginBottom: 8 }}>0{i + 1}</span>
                <h2 style={{ fontSize: "1.25rem" }}>{item.title}</h2>
                <p className="body" style={{ marginTop: 14 }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap">
          <SectionHeading
            eyebrow="What we do not rely on"
            title="Trust should not depend on the agent's word."
            text="Each of these fails when the agent is wrong, misled or compromised. Our approach does not depend on any of them."
          />
          <ul className="checklist">
            {refusals.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading
            eyebrow="Where we are heading"
            title="The direction we are working toward."
            text="This is a direction, not a description of Parmana today. It does not assume that any organization will adopt it."
          />
          <p className="body">
            We would like important agent actions in regulated organizations to come with evidence that they were delegated, and to be checkable by an auditor, regulator or customer who never had access to the system that acted.
          </p>
          <p className="body">
            We hope the rules for giving AI limits will be written by many organizations, regulators and auditors, not by a single company. Parmana is open-source software under the Apache 2.0 license, so the foundation can be shared, examined and improved in the open.
          </p>
        </div>
      </section>

      <CallToAction
        heading="Help build this."
        text="If you work on permissions, audit or AI oversight, we would like to hear from you."
      />
      <SiteFooter />
    </main>
  );
}
