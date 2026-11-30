import type { Metadata } from "next";
import { CallToAction, PageIntro, SectionHeading, SiteFooter, SiteHeader, docs } from "../components/SiteChrome";

const title = "How It Works";
const description = "How Parmana enforces an agent's delegated authority, keeps proof of each decision, and lets anyone verify that proof.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/architecture" },
  openGraph: { title, description, url: "/architecture", siteName: "Parmana", type: "website" },
};

const stages = [
  { id: "A", title: "The agent", sub: "Asks for an action", desc: "The agent says what it wants to do. Its reasoning is not treated as authority." },
  { id: "B", title: "The request", sub: "A clear, standard form", desc: "The request is tied to a known principal, a known agent, the target system and the exact action." },
  { id: "C", title: "Your delegation", sub: "A fixed check", desc: "Your written rules are applied to the request. The answer is allow, refuse, or wait for approval." },
  { id: "D", title: "The enforcement point", sub: "Only delegated actions go through", desc: "Only an allowed request, matching the rules exactly, reaches the real system. Refused or waiting requests stop here." },
  { id: "E", title: "The real system", sub: "Where the change happens", desc: "The system carries out the action. Its confirmation is recorded separately from the decision." },
  { id: "F", title: "The proof", sub: "Records anyone can check", desc: "The decision and the outcome are saved in sealed records that can be checked independently." },
];

const layers = [
  ["Your delegation", "Which version of the rules was used, who wrote it, and whether it is properly signed."],
  ["The request", "Who is asking, which agent, what action, which system, and the amount or other details."],
  ["The decision", "A unique decision ID, the result (allow, refuse or wait for approval), the rule used, and the time."],
  ["The outcome", "The reference from the real system, what it reported, and a link back to the decision."],
  ["The seal", "A fingerprint of the record and a digital signature, plus a link to the record before it."],
];

export default function ArchitecturePage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="How it works" title="The check happens before the action, not after.">
        <p>This page explains how Parmana works, step by step. It is written for platform teams, security teams and anyone responsible for connecting AI agents to real systems.</p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="The steps" title="The agent asks. Your delegation decides. The proof stays." text="The agent is a request, not the authority. Your delegation decides. The enforcement point controls the action." />
          <div className="deep-architecture">
            {stages.map((s, i) => <div className="deep-stage" key={s.id}><div className="deep-stage-index">{s.id}</div><div className="deep-stage-copy"><span>{s.sub}</span><h3>{s.title}</h3><p>{s.desc}</p></div>{i < stages.length - 1 ? <div className="deep-stage-arrow">↓</div> : null}</div>)}
          </div>
          <p className="technical-note">This is a simplified picture. How it is set up in practice depends on your systems and the tools your agents use.</p>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap">
          <SectionHeading eyebrow="What a check looks like" title="Facts in, a clear answer out." text="The same facts and the same rules always give the same answer." />
          <div className="contract-layout">
            <div className="contract-card">
              <div className="code-head"><span>THE REQUEST</span><span>EXAMPLE</span></div>
              <pre><code>{JSON.stringify({request_id:"req_...",agent:{agent_id:"agent_...",organization_id:"org_..."},action:{type:"refund.issue",order:"order_...",amount:48000,currency:"INR"},case_id:"case_...",approval:null,rules_version:"refund-rules:v3"},null,2)}</code></pre>
              <p className="code-foot">Example only. Not a published format.</p>
            </div>
            <div className="contract-card">
              <div className="code-head"><span>THE ANSWER</span><span>EXAMPLE</span></div>
              <pre><code>{JSON.stringify({decision_id:"dec_...",request_id:"req_...",result:"approval_needed",rules_version:"refund-rules:v3",reasons:["AMOUNT_ABOVE_AI_LIMIT"],record_id:"rec_..."},null,2)}</code></pre>
              <p className="code-foot">Example only. The answer is always tied to the exact request.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="The proof" title="A record is more than a log line." text="A log line can be edited. A proof record is sealed, so changes show up when it is checked." />
          <div className="evidence-model">
            {layers.map(([name, desc], i) => <div className="evidence-layer" key={name}><span>0{i + 1}</span><strong>{name}</strong><p>{desc}</p></div>)}
          </div>
          <div className="integrity-callout"><strong>How records are sealed</strong><p>Each record is written in one standard format, given a unique fingerprint, and signed with a digital signature. Each record also points to the one before it. Anyone with the keys you trust can check that nothing has been changed.</p></div>
        </div>
      </section>

      <section className="block block-dark">
        <div className="wrap">
          <SectionHeading eyebrow="When something is missing or wrong" title="Decide in advance what happens when things go wrong." text="A reliable enforcement point needs a clear answer for missing rules, bad data and unavailable systems." />
          <div className="failure-matrix">
            <div className="matrix-head"><span>WHAT HAPPENS</span><span>WHAT THE SYSTEM DOES</span></div>
            <div><code>The rules version is unknown</code><strong>Refuse the request. It never falls back to looser rules.</strong></div>
            <div><code>The rules are not properly signed</code><strong>Reject them. Unverified rules cannot allow anything.</strong></div>
            <div><code>Information is missing</code><strong>Return a refusal. The system never guesses missing facts.</strong></div>
            <div><code>An approval is required</code><strong>Hold the action until a named person approves that exact request.</strong></div>
            <div><code>The real system does not reply</code><strong>Do not report success until the real system confirms it.</strong></div>
            <div><code>A record fails its check</code><strong>Mark it as unverified. It is never shown as proof.</strong></div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="What the proof does and does not show" title="A valid record is not proof of everything." text="Be clear about what a record establishes, and what remains your responsibility." />
          <div className="trust-grid">
            <article><h3>What a valid record shows</h3><ul><li>Which version of the delegation was used.</li><li>Which request was checked.</li><li>What the check decided.</li><li>Which outcome was recorded for that decision.</li><li>That the record has not been changed since it was signed.</li></ul></article>
            <article><h3>What it does not show on its own</h3><ul><li>That your delegation was correct or lawful.</li><li>That every route to a system goes through the enforcement point.</li><li>That the real-world outcome happened as intended.</li><li>That the agent is safe from every attack.</li><li>That information the agent gave us was true.</li></ul></article>
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap engineering-cta-grid">
          <div><p className="eyebrow">Next steps</p><h2>Read the setup guide.</h2><p className="section-copy">The developer guide has current setup steps, examples and reference material.</p></div>
          <div className="resource-links"><a href={docs} target="_blank" rel="noopener noreferrer"><span>01</span><strong>Developer guide</strong><b>↗</b></a><a href="/engineering"><span>02</span><strong>For engineers</strong><b>→</b></a></div>
        </div>
      </section>
      <CallToAction heading="Bring one action from your own system." text="Walk through one agent action from request to the change it makes, and see how the proof is checked." />
      <SiteFooter />
    </main>
  );
}
