import type { Metadata } from "next";
import { CallToAction, PageIntro, SectionHeading, SiteFooter, SiteHeader, docs } from "../components/SiteChrome";

const title = "How Parmana Works";
const description = "How business defined authority is checkd before action, and how permission decisions and what happened after the action are recorded for checking the records independently.";

export const metadata: Metadata = {
  title, description, alternates: { standard: "/architecture" },
  openGraph: { title, description, url: "/architecture", siteName: "Parmana", type: "website" },
};

const stages = [
  { id: "A", title: "The agent", sub: "Asks for an action", desc: "The agent says what it wants to do. Its reasoning is not treated as authority." },
  { id: "B", title: "The request", sub: "A clear, standard form", desc: "The request is tied to a known principal, a known agent, the connected system and the exact action." },
  { id: "C", title: "Your the limits set by the business", sub: "A fixed check", desc: "Your written rules are applied to the request. The answer is allow, refuse, or wait for approval." },
  { id: "D", title: "The check before the action", sub: "Only delegated actions go through", desc: "Only an allowed request, matching the rules exactly, reaches the real system. Refused or waiting requests stop here." },
  { id: "E", title: "The real system", sub: "Where the change happens", desc: "The system carries out the action. Its confirmation is recorded separately from the decision." },
  { id: "F", title: "The proof", sub: "records anyone can check", desc: "The decision and the outcome are saved in sealed records that can be checked independently." },
];

const layers = [
  ["Your the limits set by the business", "Which version of the rules was used, who wrote it, and whether it is properly signed."],
  ["The request", "Who is asking, which agent, what action, which system, and the amount or other details."],
  ["The decision", "A unique decision ID, the result (allow, refuse or wait for approval), the rule used, and the time."],
  ["The outcome", "The reference from the real system, what it reported, and a link back to the decision."],
  ["The seal", "A fingerprint of the record and a digital signature, plus a link to the record before it."],
];

export default function ArchitecturePage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="How it works" title="A business decision becomes an able to be applied check before an action runs.">
        <p>Parmana connects a business defined the limits set by the business to the request an agent wants to execute. The steps below show where authority is checkd, where the action is allowed to proceed, and what record is retained.</p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="The steps" title="The agent proposes. The the limits set by the business governs. The system records." text="The agent supplies the requested action and its context. The business business rules determines whether that action is within what the business allows the agent to do. The check before the action applies the decision before forwarding the request." />
          <div className="deep-architecture">
            {stages.map((s, i) => <div className="deep-stage" key={s.id}><div className="deep-stage-index">{s.id}</div><div className="deep-stage-copy"><span>{s.sub}</span><h3>{s.title}</h3><p>{s.desc}</p></div>{i < stages.length - 1 ? <div className="deep-stage-arrow">↓</div> : null}</div>)}
          </div>
          <p className="technical-note">This is a simplified picture. How it is set up in practice depends on your systems and the tools your agents use.</p>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap">
          <SectionHeading eyebrow="What a check looks like" title="Structured request in. consistent decision out." text="Where the business rules and evaluator are consistent, the same normalized request and version of the business rules produce the same permission result." />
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
          <SectionHeading eyebrow="The proof" title="A record is more than a log line." text="Ordinary logs are useful operational records. Signed, linked record adds integrity checks that can reveal later alteration." />
          <div className="record-model">
            {layers.map(([name, desc], i) => <div className="record-layer" key={name}><span>0{i + 1}</span><strong>{name}</strong><p>{desc}</p></div>)}
          </div>
          <div className="integrity-callout"><strong>How records are sealed</strong><p>Each record record is put into a standard format in a defined format, fingerprinted and signed. records may be linked so that an independent verifier can detect changes to content or chain order. Verification depends on correctly managed trusted keys and keys.</p></div>
        </div>
      </section>

      <section className="block block-dark">
        <div className="wrap">
          <SectionHeading eyebrow="When something is missing or wrong" title="Fail closed when authority or record is uncertain." text="Missing business rules, invalid signatures, incomplete requests and unresolved approvals must never be interpreted as permission to proceed. what the system does for connected system failures must also distinguish a denied action from an action whose outcome is unknown." />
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
          <SectionHeading eyebrow="What the proof does and does not show" title="record that records have not changed has a precise limits." text="A verifier can establish properties of the recorded data and its signatures. It cannot establish facts that were never captured or guarantee that every system route was protected." />
          <div className="trust-grid">
            <article><h3>What a valid record shows</h3><ul><li>Which version of the the limits set by the business was used.</li><li>Which request was checked.</li><li>What the check decided.</li><li>Which outcome was recorded for that decision.</li><li>That the record has not been changed since it was signed.</li></ul></article>
            <article><h3>What it does not show on its own</h3><ul><li>That your the limits set by the business was correct or lawful.</li><li>That every route to a system goes through the check before the action.</li><li>That the real-world outcome happened as intended.</li><li>That the agent is safe from every attack.</li><li>That information the agent gave us was true.</li></ul></article>
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap engineering-cta-grid">
          <div><p className="eyebrow">Next steps</p><h2>Read the setup guide.</h2><p className="section-copy">The developer guide has current setup steps, examples and reference material.</p></div>
          <div className="resource-links"><a href={docs} target="_blank" rel="noopener noreferrer"><span>01</span><strong>Developer guide</strong><b>↗</b></a><a href="/engineering"><span>02</span><strong>For engineers</strong><b>→</b></a></div>
        </div>
      </section>
      <CallToAction heading="Trace one real action through your systems." text="Walk through one agent action from request to the change it makes, and see how the proof is checked." />
      <SiteFooter />
    </main>
  );
}
