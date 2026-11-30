import type { Metadata } from "next";
import { CallToAction, PageIntro, SectionHeading, SiteFooter, SiteHeader, docs } from "../components/SiteChrome";

const title = "For Engineers";
const description = "How Parmana enforces an agent's delegated authority before each action runs, keeps the rules outside the agent, and records proof that anyone can verify.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/engineering" },
  openGraph: { title, description, url: "/engineering", siteName: "Parmana", type: "website" },
};

const steps = [
  ["01", "Receive", "The agent's requested action arrives at an enforcement point you control. The request is tied to a known principal, a known agent, and the exact system and action it targets."],
  ["02", "Normalize", "The request is turned into a standard, fixed format, so the same request always gets the same check."],
  ["03", "Check", "The request is compared with your delegation: who is asking, what they want to do, which system, the amount, and any conditions or approvals required."],
  ["04", "Decide", "The answer is one of three: allow, refuse, or wait for approval. The agent is never asked whether it has authority. The delegation answers that."],
  ["05", "Act only if allowed", "Only an allowed request reaches the real system. A refused or waiting request goes nowhere."],
  ["06", "Record", "The decision and the outcome are saved as a record that can be checked later by anyone with the public key."],
];

const principles = [
  { title: "Fixed rules, same answer every time", text: "Each check is a fixed calculation on structured data. The decision is never left to an agent's reading of a prompt." },
  { title: "Standard format", text: "Requests and records are written in one standard format before they are checked or sealed, so the same content always produces the same result." },
  { title: "Sealed records", text: "Each record gets a unique fingerprint and a digital signature. Records are also linked to each other, so changing one would break the chain." },
  { title: "If unsure, say no", text: "A missing rule, a bad signature, or an unclear approval is never treated as authority to act." },
  { title: "Checked separately", text: "The check of a record can be run separately from the system that made it. A checker recalculates the fingerprints and confirms the chain against the keys you trust." },
  { title: "Clear roles", text: "The agent proposes. Your delegation decides. The enforcement point controls the action. The checker verifies the record. These jobs are kept apart." },
];

export default function EngineeringPage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="For engineers, architects and platform teams" title="An enforcement point between what the agent asks for and what your systems do.">
        <p>Parmana independently checks whether each agent action was delegated before it runs, without relying on the agent&apos;s own account of what it did. It keeps the delegation outside the agent, enforces the decision where the action would happen, and saves a record that anyone can verify.</p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="The path of one action" title="From request to controlled action." text="The enforcement point must sit on the only path to the system being changed. A check the agent can skip is not a control." />
          <div className="pipeline">
            {steps.map(([n, name, text]) => <article className="pipeline-step" key={n}><span className="pipeline-number">{n}</span><div><h3>{name}</h3><p>{text}</p></div><span className="pipeline-connector" aria-hidden="true">↓</span></article>)}
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap">
          <SectionHeading eyebrow="What the system guarantees" title="The properties that matter at the enforcement point." text="These are requirements the system is built to meet. They do not depend on the agent behaving well." />
          <div className="engineering-property-grid">
            {principles.map((p, i) => <article key={p.title}><span>PRINCIPLE / 0{i + 1}</span><h3>{p.title}</h3><p>{p.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="How the parts fit" title="Delegation, enforcement, action and proof are kept apart." text="Keeping the decision outside the agent means a mistake or misuse by the agent cannot change the outcome. The record links the request, the decision and the action." />
          <div className="architecture-diagram">
            <div className="arch-row"><div className="arch-node arch-agent"><span>UNTRUSTED REQUEST</span><strong>AI agent or workflow</strong><small>What it wants to do</small></div></div>
            <div className="arch-arrow">↓</div>
            <div className="arch-row">
              <div className="arch-node arch-boundary"><span>ENFORCEMENT POINT</span><strong>Parmana checks</strong><small>Identifies who is asking · checks the format</small><small>Compares with your delegation · asks for approval if needed</small></div>
            </div>
            <div className="arch-arrow">↓ ALLOWED ONLY</div>
            <div className="arch-row arch-two">
              <div className="arch-node"><span>THE REAL SYSTEM</span><strong>Your payment, finance or operations system</strong><small>Where the change happens</small></div>
              <div className="arch-node arch-evidence"><span>THE RECORD</span><strong>Proof store</strong><small>Decision · outcome · linked and signed</small></div>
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
          <SectionHeading eyebrow="Before you connect it" title="Put the enforcement point where the changes happen." text="The enforcement point only protects the paths that go through it." />
          <div className="integration-list">
            <div><span>01</span><p><strong>Route every relevant action through the enforcement point.</strong> Every agent action that changes a system must pass it. Look for other routes that could skip it.</p></div>
            <div><span>02</span><p><strong>Tie each approval to one exact request.</strong> Include who is asking, what they want to do, the target, the amount, and the rule version, so an approval cannot be reused for something else.</p></div>
            <div><span>03</span><p><strong>Handle repeat requests.</strong> Give each request a unique ID so a retry does not run the action twice.</p></div>
            <div><span>04</span><p><strong>An approval is not proof the action worked.</strong> Record the allowed decision and the result from the target system separately.</p></div>
            <div><span>05</span><p><strong>Look after the keys.</strong> Protect the signing keys, plan how to replace them, and decide which keys each checker trusts.</p></div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="Current limits" title="Where the enforcement point does not reach yet." text="The enforcement point holds even when the agent is wrong or misled, because it does not depend on the agent. But it only covers what passes through it. Parmana is at prototype stage, and its limits are listed here so you do not have to find them yourself." />
          <div className="integration-list">
            <div><span>01</span><p><strong>Routes outside the enforcement point are not checked.</strong> An agent that can reach a system directly is outside the control. Coverage depends on which connections are in place.</p></div>
            <div><span>02</span><p><strong>Code on the same machine can see secrets.</strong> Software running on the same machine as the server may be able to read the keys used to connect to other systems.</p></div>
            <div><span>03</span><p><strong>A valid record is not the whole truth.</strong> A valid record shows it was not changed after it was signed. It does not show that the key belongs to Parmana, or that your rules were correct or lawful.</p></div>
            <div><span>04</span><p><strong>Things will change.</strong> The project is before its first full release. Pin versions and read the status page before you rely on any behavior in production.</p></div>
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap engineering-cta-grid">
          <div><p className="eyebrow">Developer resources</p><h2>Move from design to a working setup.</h2><p className="section-copy">The developer guide has setup steps, examples and reference material.</p></div>
          <div className="resource-links"><a href={docs} target="_blank" rel="noopener noreferrer"><span>01</span><strong>Developer guide</strong><b>↗</b></a><a href="https://github.com/pavancharak" target="_blank" rel="noopener noreferrer"><span>02</span><strong>Code and packages</strong><b>↗</b></a><a href="/architecture"><span>03</span><strong>How it works</strong><b>→</b></a></div>
        </div>
      </section>

      <CallToAction heading="Review the enforcement point with your engineering team." text="Bring your agent tools, the path an action takes, and one important action. We will work through how it connects and where the delegation is enforced." />
      <SiteFooter />
    </main>
  );
}
