import type { Metadata } from "next";
import { CallToAction, PageIntro, SectionHeading, SiteFooter, SiteHeader } from "../components/SiteChrome";

const title = "Our Vision";
const description = "A future where organizations can delegate work to AI agents without losing control of the authority behind consequential actions.";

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
      <PageIntro eyebrow="Our vision" title="Let agents act. Keep business authority clear.">
        <p>
          As AI agents move from answering questions to changing business systems, organizations need more than confidence in an agent’s behavior. They need a clear record of what authority was delegated, how each covered request was evaluated and what the target system reported.
        </p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <SectionHeading
            eyebrow="What we believe"
            title="Three principles guide our work."
            text="These principles guide the product and the way we describe its current capabilities and limitations."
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
            title="Authority should not be decided by the agent."
            text="The agent may be mistaken, manipulated or compromised. Delegated authority must therefore be evaluated outside the agent, at the point where the action can be controlled."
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
        heading="Help shape accountable autonomous systems."
        text="If you work on permissions, audit or AI oversight, we would like to hear from you."
      />
      <SiteFooter />
    </main>
  );
}
