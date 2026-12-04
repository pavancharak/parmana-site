import type { Metadata } from "next";
import { CallToAction, PageIntro, SectionHeading, SiteFooter, SiteHeader } from "../components/SiteChrome";
import { positioning } from "../lib/positioning";

const title = "What an Authority Layer Is";
const description = "An authority layer checks whether a request is allowed by the rules behind it, before it reaches the API endpoint. Here is what that means and how it differs from a gateway.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/authority" },
  openGraph: { title, description, url: "/authority", siteName: "Parmana", type: "website" },
};

const questions = [
  ["Who is asking?", "The agent, application or service making the request, and the business it acts for."],
  ["What do they want to do?", "The exact action, such as a refund, a payment or a change to a record."],
  ["On which resource?", "The specific account, order, supplier or system the action touches."],
  ["Under which delegation?", "The rules the business gave that caller, including the limits and who must approve."],
];

const compare = [
  ["API gateway", "Routes traffic, checks who you are, and limits how many requests arrive."],
  ["Parmana", "Checks whether this request is allowed under the authority behind it, and keeps a record."],
];

export default function AuthorityPage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow={positioning.category} title="An authority layer decides whether a request is allowed.">
        <p>An API endpoint answers any request that reaches it. An authority layer sits in front of the endpoint and checks each request against the rules the business set, before the request goes through. The check applies to any caller: an AI agent, an application or a service.</p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="Four questions" title="Each request is checked on four points." text="If the answer to any question is not covered by the rules, the request is refused or held for approval." />
          <div className="business-value-grid">
            {questions.map(([q, a], i) => <article key={q}><span>0{i + 1}</span><h3>{q}</h3><p>{a}</p></article>)}
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap">
          <SectionHeading eyebrow="How it differs" title="A gateway manages traffic. An authority layer manages permission." text="Both can sit in front of an API. They answer different questions, so an organization may use both." />
          <div className="business-value-grid">
            {compare.map(([name, text]) => <article key={name}><h3>{name}</h3><p>{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap narrow">
          <SectionHeading eyebrow="A condition" title="The check only protects routes that go through it." text="An authority layer protects an action only when every route to that action passes through it. Parmana does not yet cover routes that bypass it. The engineering page lists these limits in full." />
        </div>
      </section>

      <CallToAction heading="Map one endpoint and its rules." text="Bring one API endpoint and the rules that should govern it. We will show where the check would sit." />
      <SiteFooter />
    </main>
  );
}
