import type { Metadata } from "next";
import { CallToAction, PageIntro, SectionHeading, SiteFooter, SiteHeader, docs } from "../components/SiteChrome";

const title = "Check AI Agent Actions Before They Happen";
const description = "Add a check between an AI agent and your business software. Keep records of the decisions and reported results.";

export const metadata: Metadata = {
  title, description, alternates: { standard: "/engineering" },
  openGraph: { title, description, url: "/engineering", siteName: "Parmana", type: "website" },
};

const steps = [
  ["01", "Receive", "The agent sends a request to a check you control. The request identifies who gave the agent permission, which agent is asking, and what it wants to change."],
  ["02", "Normalize", "The request is put into a standard format so it can be checked in the same way each time."],
  ["03", "Check", "The request is checked against your business rules: who is asking, what they want to do, which system, the amount, and any conditions or approvals required."],
  ["04", "Decide", "The answer is one of three: allow, refuse, or wait for approval. The agent does not decide whether it is allowed. Your business rules decide that."],
  ["05", "Act only if allowed", "Only an allowed request reaches the real system. A refused or waiting request goes nowhere."],
  ["06", "Record", "The permission decision and the connected system's reported result are recorded separately. Someone with the right checking keys can review those records."],
];

const principles = [
  { title: "Same facts and rules, same answer", text: "The answer comes from the request details and the business rules, not from the agent deciding what its instructions mean." },
  { title: "Standard format", text: "Requests and records use one standard format. This helps the system give the same answer when the details and rules are the same." },
  { title: "Sealed records", text: "Records can be put in a standard format, given a unique digital fingerprint, signed and linked. A later check can reveal changes to a signed record or a broken link between records." },
  { title: "If unsure, say no", text: "A missing rule, a bad signature, or an unclear approval is never treated as authority to act." },
  { title: "Checked separately", text: "Someone can check the records without using the system that created them. They check the digital fingerprints and signatures against trusted keys." },
  { title: "Clear roles", text: "The agent asks to take an action. Your business rules decide whether it may. Parmana checks the request before the action. Someone else can review the records. These jobs are kept separate." },
];

export default function EngineeringPage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="For engineers, architects and platform teams" title="Check an agent's request before your system makes the change.">
        <p>Parmana checks the request the action an agent wants to take against the rules your business set. It does this before sending a covered request to the connected system. The agent does not decide what it is allowed to do. The decision and the connected system's reported result are saved separately.</p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="The path of one action" title="From request to approved action." text="For Parmana to protect an action, every way of making that change must pass through its check. Any route that skips the check is not protected by it." />
          <div className="pipeline">
            {steps.map(([n, name, text]) => <article className="pipeline-step" key={n}><span className="pipeline-number">{n}</span><div><h3>{name}</h3><p>{text}</p></div><span className="pipeline-connector" aria-hidden="true">↓</span></article>)}
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap">
          <SectionHeading eyebrow="What the system guarantees" title="How the check works" text="These are the rules the system is designed to follow. They do not depend on the agent following its own instructions." />
          <div className="engineering-property-grid">
            {principles.map((p, i) => <article key={p.title}><span>PRINCIPLE / 0{i + 1}</span><h3>{p.title}</h3><p>{p.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="How the parts fit" title="The request, the decision, the action and the record are kept separate." text="The agent cannot approve its own request. The record connects what it asked to do, the decision and the result reported by the connected system." />
          <div className="architecture-diagram">
            <div className="arch-row"><div className="arch-node arch-agent"><span>AGENT REQUEST</span><strong>AI agent or workflow</strong><small>What it wants to do</small></div></div>
            <div className="arch-arrow">↓</div>
            <div className="arch-row">
              <div className="arch-node arch-boundary"><span>CHECK BEFORE ACTION</span><strong>Parmana checks the request</strong><small>Identifies who is asking · checks the format</small><small>Checks your business rules · asks for approval if needed</small></div>
            </div>
            <div className="arch-arrow">↓ ALLOWED ONLY</div>
            <div className="arch-row arch-two">
              <div className="arch-node"><span>THE REAL SYSTEM</span><strong>Your payment, finance or operations system</strong><small>Where the change happens</small></div>
              <div className="arch-node arch-evidence"><span>THE RECORD</span><strong>Record store</strong><small>Decision · outcome · linked and signed</small></div>
            </div>
            <div className="arch-foot">Someone else can check the record later using trusted keys.</div>
          </div>
        </div>
      </section>

      <section className="block block-dark">
        <div className="wrap">
          <SectionHeading eyebrow="When things go wrong" title="If the rules are unclear, do not act." text="When the system is unsure, the answer is no, or the action waits. It is never a yes by default." />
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
          <SectionHeading eyebrow="Before you connect it" title="Put the check before the system makes a change." text="Parmana only checks actions that pass through it." />
          <div className="integration-list">
            <div><span>01</span><p><strong>Send every action you want Parmana to check through it.</strong> Every agent action that changes a system must pass it. Look for other routes that could skip it.</p></div>
            <div><span>02</span><p><strong>Tie each approval to one exact request.</strong> Include who is asking, what they want to do, the target, the amount, and the rule version, so an approval cannot be reused for something else.</p></div>
            <div><span>03</span><p><strong>Handle repeat requests.</strong> Give each request a unique ID so a retry does not run the action twice.</p></div>
            <div><span>04</span><p><strong>An approval is not proof the action worked.</strong> Record the allowed decision and the result from the target system separately.</p></div>
            <div><span>05</span><p><strong>Look after the keys.</strong> Protect the signing keys, plan how to replace them, and decide which keys each checker trusts.</p></div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="What Parmana does not cover" title="Where the check before the action does not reach yet." text="The check holds even when the agent is wrong or misled, because it does not depend on the agent. But it only covers what passes through it. Parmana is evolving. Validate the current release, integration coverage, operational controls and support commitments before using it for production workloads." />
          <div className="integration-list">
            <div><span>01</span><p><strong>Routes outside the check before the action are not checked.</strong> An agent that can reach a system directly is outside the control. Coverage depends on which connections are in place.</p></div>
            <div><span>02</span><p><strong>Code on the same machine can see secrets.</strong> Software running on the same machine as the server may be able to read the keys used to connect to other systems.</p></div>
            <div><span>03</span><p><strong>A signed record does not prove everything.</strong> A valid signature can show that a record has not changed since it was signed. It does not prove that the signing key was safe, that the business rules were right or lawful, or that every way to reach the connected system was covered.</p></div>
            <div><span>04</span><p><strong>Things will change.</strong> The project has not reached its first full release. Pin versions and read the status page before you rely on any behavior in production.</p></div>
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap engineering-cta-grid">
          <div><p className="eyebrow">Developer resources</p><h2>Add the check to the path each action takes.</h2><p className="section-copy">The developer guide explains how to set it up and shows examples.</p></div>
          <div className="resource-links"><a href={docs} target="_blank" rel="noopener noreferrer"><span>01</span><strong>Developer guide</strong><b>↗</b></a><a href="https://github.com/pavancharak" target="_blank" rel="noopener noreferrer"><span>02</span><strong>Code and packages</strong><b>↗</b></a><a href="/architecture"><span>03</span><strong>How it works</strong><b>→</b></a></div>
        </div>
      </section>

      <CallToAction heading="Review the check before the action with your engineering team." text="Bring your agent tools, the path an action takes, and one important action. We will work through how it connects and where the business rules is enforced." />
      <SiteFooter />
    </main>
  );
}
