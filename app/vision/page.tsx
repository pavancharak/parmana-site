import type { Metadata } from "next";
import { CallToAction, PageIntro, SectionHeading, SiteFooter, SiteHeader } from "../components/SiteChrome";

const title = "Our Vision";
const description = "A future where businesses can hand work to AI without losing control of what it does.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/vision" },
  openGraph: { title, description, url: "/vision", siteName: "Parmana", type: "website" },
  twitter: { card: "summary", title, description },
};

const beliefs = [
  {
    title: "The rules are written down first",
    text: "What each AI may do, how far it can go and when a person must approve are decided in advance. The AI should not have to work them out.",
  },
  {
    title: "Every action is checked",
    text: "Each important action that goes through Parmana is checked against your rules before it happens. If the rules do not allow it, the action is stopped.",
  },
  {
    title: "Anyone can check the record",
    text: "Someone outside the system can check the record of each decision without relying on the system owner's word.",
  },
];

const refusals = [
  "Trusting the AI's intentions. Safe behavior should not depend on the AI choosing to behave well.",
  "Trusting a log the system wrote about itself. A record the AI could change is just the AI's own account.",
  "Treating access as permission. Being able to use a tool does not mean an action was allowed.",
];

export default function VisionPage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="Our vision" title="Let AI act. Keep your business in control.">
        <p>
          As AI moves from answering questions to changing business systems, a business needs more than confidence that its AI behaves well. It needs a clear record of what the AI was allowed to do, how each action was checked and what the system reported.
        </p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <SectionHeading
            eyebrow="What we believe"
            title="Three principles guide our work."
            text="These principles guide the product and how we describe what it can and cannot do today."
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
            title="The AI should not decide what it is allowed to do."
            text="AI can make mistakes, be misled or be compromised. The rules must therefore be checked outside the AI, before the action happens."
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
            We want important actions taken by AI to come with a record that shows what the business allowed. An auditor, regulator or customer should be able to review that record without needing access to the system.
          </p>
          <p className="body">
            We hope the rules for AI limits will be written by many organizations, regulators and auditors, not by one company. Parmana is open source software under the Apache 2.0 license. Anyone can read it, use it and improve it in public.
          </p>
        </div>
      </section>

      <CallToAction
        heading="Help shape AI that acts within business rules."
        text="If you work on access, record keeping or human review, we would like to hear from you."
      />
      <SiteFooter />
    </main>
  );
}
