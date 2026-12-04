import type { Metadata } from "next";
import { CallToAction, PageIntro, SectionHeading, SiteFooter, SiteHeader, docs } from "../components/SiteChrome";

const title = "Check Requests Before They Reach Your Systems";
const description = "Put an independent check in front of your API endpoints. Each request, from an AI agent, an application or a service, is checked against the limits behind it. Records of each decision are kept.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/engineering" },
  openGraph: { title, description, url: "/engineering", siteName: "Parmana", type: "website" },
};

const steps = [
  ["01", "Receive", "The agent sends its request to Parmana. The request says which business gave the permission, which agent is asking and what it wants to change."],
  ["02", "Prepare the request", "The request is written in one fixed format, so every request is checked the same way."],
  ["03", "Check", "The request is checked against your rules: who is asking, what they want to do, which system, the amount, and any conditions or approvals required."],
  ["04", "Decide", "The answer is allow, refuse or wait for approval. The agent does not decide this. Your rules do."],
  ["05", "Act only if allowed", "Only an allowed request reaches the real system. A refused or waiting request goes nowhere."],
  ["06", "Record", "The decision and the result the system reports are saved as separate records. A person with the right keys can check them later."],
];

const principles = [
  { title: "Same request, same rules, same answer", text: "The answer comes from the request and your rules. It does not depend on how the agent reads them." },
  { title: "One fixed format", text: "Requests and records use one standard format. The same details under the same rules give the same answer." },
  { title: "Sealed records", text: "Each record is signed with a secret key and linked to the record before it. A later check shows if a record was changed or removed." },
  { title: "If unsure, say no", text: "A missing rule, a bad signature or an unclear approval never counts as permission to act." },
  { title: "Checked without the original system", text: "Anyone can check the records without using the system that made them. They use a published key that can confirm a record is genuine but cannot create new records." },
  { title: "Separate roles", text: "The agent asks. Your rules decide. Parmana checks the request before the action. Others review the records. These jobs are kept separate." },
];

export default function EngineeringPage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="For engineers, architects and platform teams" title="Check an AI agent's request before your system makes the change.">
        <p>Parmana sits in front of an API endpoint. It checks each request, from an AI agent, an application or a service, against the limits your business set, before sending an allowed request on. The caller does not decide what it is allowed to do. The decision and the result the system reports are saved as separate records.</p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="The path of one action" title="From request to approved action." text="For Parmana to protect an action, every route that makes that change must go through the check. Any route that skips the check is not protected by it." />
          <div className="pipeline">
            {steps.map(([n, name, text]) => <article className="pipeline-step" key={n}><span className="pipeline-number">{n}</span><div><h3>{name}</h3><p>{text}</p></div><span className="pipeline-connector" aria-hidden="true">↓</span></article>)}
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap">
          <SectionHeading eyebrow="What the system guarantees" title="How the check works" text="These are the rules the system is built to follow. They do not depend on the agent following its own instructions." />
          <div className="engineering-property-grid">
            {principles.map((p, i) => <article key={p.title}><span>PRINCIPLE / 0{i + 1}</span><h3>{p.title}</h3><p>{p.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="How the parts fit" title="The request, the decision, the action and the record are kept separate." text="The agent cannot approve its own request. The record links what the agent asked to do, the decision and the result the system reported." />
          <div className="architecture-diagram">
            <div className="arch-row"><div className="arch-node arch-agent"><span>AGENT REQUEST</span><strong>AI agent or workflow</strong><small>What it wants to do</small></div></div>
            <div className="arch-arrow">↓</div>
            <div className="arch-row">
              <div className="arch-node arch-boundary"><span>CHECK BEFORE ACTION</span><strong>Parmana checks the request</strong><small>Identifies who is asking · checks the format</small><small>Checks your rules · asks for approval if needed</small></div>
            </div>
            <div className="arch-arrow">↓ ALLOWED ONLY</div>
            <div className="arch-row arch-two">
              <div className="arch-node"><span>THE REAL SYSTEM</span><strong>Your payment, finance or operations system</strong><small>Where the change happens</small></div>
              <div className="arch-node arch-evidence"><span>THE RECORD</span><strong>Record store</strong><small>Decision · result · linked and signed</small></div>
            </div>
            <div className="arch-foot">Anyone can check the record later, using the public keys.</div>
          </div>
        </div>
      </section>

      <section className="block block-dark">
        <div className="wrap">
          <SectionHeading eyebrow="When things go wrong" title="If the rules are unclear, do not act." text="When the system is unsure, the answer is no or the action waits. It is never a yes by default." />
          <div className="failure-grid">
            <div><code>No rules available</code><strong>Stop or wait</strong><p>Without a rule, the agent is not allowed to act.</p></div>
            <div><code>Signature does not match</code><strong>Refuse</strong><p>Rules that cannot be verified cannot allow anything.</p></div>
            <div><code>Approval still pending</code><strong>Do not act yet</strong><p>The action runs only after the approval is confirmed.</p></div>
            <div><code>Record has been altered</code><strong>Mark as unverified</strong><p>A record that fails its check is never shown as proof.</p></div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="Before you connect it" title="Check the request before the system makes a change." text="Parmana only checks actions that go through it." />
          <div className="integration-list">
            <div><span>01</span><p><strong>Send every action through Parmana.</strong> Every agent action that changes a system must pass through it. Look for other routes that could skip it.</p></div>
            <div><span>02</span><p><strong>Tie each approval to one exact request.</strong> Include who is asking, what they want to do, the target, the amount and the version of the rules. An approval then cannot be reused for something else.</p></div>
            <div><span>03</span><p><strong>Plan for repeat requests.</strong> Give each request a unique ID, so a retry does not run the action twice.</p></div>
            <div><span>04</span><p><strong>An approval is not proof the action worked.</strong> Record the decision and the result the system reports as separate records.</p></div>
            <div><span>05</span><p><strong>Protect the keys.</strong> Guard the secret keys used to sign records, plan how to replace them, and decide which public keys each checker trusts.</p></div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="What Parmana does not cover" title="Where the check does not reach yet." text="The check holds even when the agent is wrong or misled, because it does not depend on the agent. But it only covers what goes through it. Parmana is still evolving. Test the current release, the connections it covers, your operating controls and support terms before using it for live work." />
          <div className="integration-list">
            <div><span>01</span><p><strong>Routes outside the check are not checked.</strong> An agent that can reach a system directly is outside the control. Coverage depends on which connections are in place.</p></div>
            <div><span>02</span><p><strong>Software on the same machine can see secrets.</strong> Software running on the same machine as the server may be able to read the keys used to connect to other systems.</p></div>
            <div><span>03</span><p><strong>A signed record does not prove everything.</strong> A valid signature shows that a record has not changed since it was signed. It does not prove that the signing key was kept safe, that your rules were right or lawful, or that every route to the system was covered.</p></div>
            <div><span>04</span><p><strong>Things will change.</strong> The project has not reached its first full release. Lock to specific versions and read the status page before relying on any behavior in production.</p></div>
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap engineering-cta-grid">
          <div><p className="eyebrow">Developer resources</p><h2>Add the check to the path each action takes.</h2><p className="section-copy">The developer guide explains how to set it up, with examples.</p></div>
          <div className="resource-links"><a href={docs} target="_blank" rel="noopener noreferrer"><span>01</span><strong>Developer guide</strong><b>↗</b></a><a href="https://github.com/pavancharak" target="_blank" rel="noopener noreferrer"><span>02</span><strong>Code and packages</strong><b>↗</b></a><a href="/architecture"><span>03</span><strong>How it works</strong><b>→</b></a></div>
        </div>
      </section>

      <CallToAction heading="Review the check with your engineering team." text="Bring your agent tools, the path an action takes and one important action. We will work through how it connects and where your rules are checked." />
      <SiteFooter />
    </main>
  );
}
