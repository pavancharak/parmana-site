import type { Metadata } from "next";
import { CallToAction, PageIntro, SectionHeading, SiteFooter, SiteHeader, docs } from "../components/SiteChrome";

const title = "check and stop what the business allows the agent to do in Software";
const description = "Integrate an independent permission check between AI agent requests and business systems, and retain verifiable records of decisions and outcomes.";

export const metadata: Metadata = {
  title, description, alternates: { standard: "/engineering" },
  openGraph: { title, description, url: "/engineering", siteName: "Parmana", type: "website" },
};

const steps = [
  ["01", "Receive", "The agent's requested action arrives at an check before the action you control. The request is tied to a known principal, a known agent, and the exact system and action it targets."],
  ["02", "Normalize", "The request is turned into a standard, fixed format, so the same request always gets the same check."],
  ["03", "Check", "The request is compared with your the limits set by the business: who is asking, what they want to do, which system, the amount, and any conditions or approvals required."],
  ["04", "Decide", "The answer is one of three: allow, refuse, or wait for approval. The agent is never asked whether it has authority. The the limits set by the business answers that."],
  ["05", "Act only if allowed", "Only an allowed request reaches the real system. A refused or waiting request goes nowhere."],
  ["06", "Record", "The permission decision and later system outcome are distinct events. Their records can be verified by a party holding the relevant trust material."],
];

const principles = [
  { title: "Fixed rules, same answer every time", text: "permission is checkd from structured request data and explicit business rules rules, not from the agent interpreting its own prompt." },
  { title: "Standard format", text: "Requests and records are written in one standard format before they are checked or sealed, so the same content always produces the same result." },
  { title: "Sealed records", text: "records can be standardly encoded, fingerprinted, digitally signed and linked. checking the records independently can detect changes to signed content and broken links in the record chain." },
  { title: "If unsure, say no", text: "A missing rule, a bad signature, or an unclear approval is never treated as authority to act." },
  { title: "Checked separately", text: "The check of a record can be run separately from the system that made it. A checker recalculates the fingerprints and confirms the chain against the keys you trust." },
  { title: "Clear roles", text: "The agent proposes. Your the limits set by the business decides. The check before the action controls the action. The checker verifies the record. These jobs are kept apart." },
];

export default function EngineeringPage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="For engineers, architects and platform teams" title="Put an permission check between the agent request and the action your system performs.">
        <p>Parmana checks structured requests against business defined the limits set by the business before a covered action is sent to its connected system. The agent proposes an action; it does not determine its own authority. Decisions and reported what happened after the action are recorded separately so they can be inspected and verified.</p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="The path of one action" title="From request to controlled action." text="For a control to protect an action, every relevant route to that action must pass through the check before the action. Direct routes that bypass it remain outside its coverage." />
          <div className="pipeline">
            {steps.map(([n, name, text]) => <article className="pipeline-step" key={n}><span className="pipeline-number">{n}</span><div><h3>{name}</h3><p>{text}</p></div><span className="pipeline-connector" aria-hidden="true">↓</span></article>)}
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap">
          <SectionHeading eyebrow="What the system guarantees" title="The engineering properties behind the check before the action." text="These are requirements the system is built to meet. They do not depend on the agent behaving well." />
          <div className="engineering-property-grid">
            {principles.map((p, i) => <article key={p.title}><span>PRINCIPLE / 0{i + 1}</span><h3>{p.title}</h3><p>{p.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="How the parts fit" title="the limits set by the business, checking and stopping actions, action and proof are kept apart." text="Keeping the decision outside the agent means a mistake or misuse by the agent cannot change the outcome. The record links the request, the decision and the action." />
          <div className="architecture-diagram">
            <div className="arch-row"><div className="arch-node arch-agent"><span>UNTRUSTED REQUEST</span><strong>AI agent or process</strong><small>What it wants to do</small></div></div>
            <div className="arch-arrow">↓</div>
            <div className="arch-row">
              <div className="arch-node arch-boundary"><span>check before the action</span><strong>Parmana checks</strong><small>Identifies who is asking · checks the format</small><small>Compares with your the limits set by the business · asks for approval if needed</small></div>
            </div>
            <div className="arch-arrow">↓ ALLOWED ONLY</div>
            <div className="arch-row arch-two">
              <div className="arch-node"><span>THE REAL SYSTEM</span><strong>Your payment, finance or operations system</strong><small>Where the change happens</small></div>
              <div className="arch-node arch-record"><span>THE RECORD</span><strong>Proof store</strong><small>Decision · outcome · linked and signed</small></div>
            </div>
            <div className="arch-foot">Anyone can check the record later, using the keys you choose to trust.</div>
          </div>
        </div>
      </section>

      <section className="block block-dark">
        <div className="wrap">
          <SectionHeading eyebrow="When things go wrong" title="Uncertainty must never become authority." text="When the system is unsure, the answer is no, or the action waits. It is never a yes by default." />
          <div className="failure-grid">
            <div><code>No rules available</code><strong>Stop or wait</strong><p>Without a rule, nothing is delegated.</p></div>
            <div><code>Signature does not match</code><strong>Refuse</strong><p>Rules that cannot be verified cannot allow anything.</p></div>
            <div><code>Approval still pending</code><strong>Do not act yet</strong><p>The action runs only after the approval is verified.</p></div>
            <div><code>Record has been altered</code><strong>Mark as unverified</strong><p>A broken record is never shown as proof.</p></div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="Before you connect it" title="Put the check before the action where the changes happen." text="The check before the action only protects the paths that go through it." />
          <div className="integration-list">
            <div><span>01</span><p><strong>Route every relevant action through the check before the action.</strong> Every agent action that changes a system must pass it. Look for other routes that could skip it.</p></div>
            <div><span>02</span><p><strong>Tie each approval to one exact request.</strong> Include who is asking, what they want to do, the target, the amount, and the rule version, so an approval cannot be reused for something else.</p></div>
            <div><span>03</span><p><strong>Handle repeat requests.</strong> Give each request a unique ID so a retry does not run the action twice.</p></div>
            <div><span>04</span><p><strong>An approval is not proof the action worked.</strong> Record the allowed decision and the result from the connected system separately.</p></div>
            <div><span>05</span><p><strong>Look after the keys.</strong> Protect the signing keys, plan how to replace them, and decide which keys each checker trusts.</p></div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="Current limits" title="Where the check before the action does not reach yet." text="The check before the action holds even when the agent is wrong or misled, because it does not depend on the agent. But it only covers what passes through it. Parmana is evolving. Validate the current release, integration coverage, operational controls and support commitments before using it for production workloads." />
          <div className="integration-list">
            <div><span>01</span><p><strong>Routes outside the check before the action are not checked.</strong> An agent that can reach a system directly is outside the control. Coverage depends on which connections are in place.</p></div>
            <div><span>02</span><p><strong>Code on the same machine can see secrets.</strong> Software running on the same machine as the server may be able to read the keys used to connect to other systems.</p></div>
            <div><span>03</span><p><strong>A valid record is not the whole truth.</strong> A valid signature supports integrity and attribution to a key. It does not by itself prove that the key was trustworthy, that the business rules was correct or lawful, or that every route to the connected system was covered.</p></div>
            <div><span>04</span><p><strong>Things will change.</strong> The project is before its first full release. Pin versions and read the status page before you rely on any behavior in production.</p></div>
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap engineering-cta-grid">
          <div><p className="eyebrow">Developer resources</p><h2>Build the checking and stopping actions path into your process.</h2><p className="section-copy">The developer guide has setup steps, examples and reference material.</p></div>
          <div className="resource-links"><a href={docs} target="_blank" rel="noopener noreferrer"><span>01</span><strong>Developer guide</strong><b>↗</b></a><a href="https://github.com/pavancharak" target="_blank" rel="noopener noreferrer"><span>02</span><strong>Code and packages</strong><b>↗</b></a><a href="/architecture"><span>03</span><strong>How it works</strong><b>→</b></a></div>
        </div>
      </section>

      <CallToAction heading="Review the check before the action with your engineering team." text="Bring your agent tools, the path an action takes, and one important action. We will work through how it connects and where the the limits set by the business is check and stopd." />
      <SiteFooter />
    </main>
  );
}
