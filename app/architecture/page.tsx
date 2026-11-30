import type { Metadata } from "next";
import { CallToAction, PageIntro, SectionHeading, SiteFooter, SiteHeader, docs } from "../components/SiteChrome";

const title = "How Parmana Works";
const description = "How Parmana checks what a business allows an AI agent to do before an action, and keeps records of the decision and reported result.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/architecture" },
  openGraph: { title, description, url: "/architecture", siteName: "Parmana", type: "website" },
};

const stages = [
  { id: "A", title: "The agent", sub: "Asks for an action", desc: "The agent says what it wants to do. Its own reasoning does not give it permission." },
  { id: "B", title: "The request", sub: "A clear, standard form", desc: "The request identifies the person or business that gave permission, the agent, the connected system and the exact action." },
  { id: "C", title: "Your business rules", sub: "A fixed check", desc: "Your written rules are applied to the request. The answer is allow, refuse, or wait for approval." },
  { id: "D", title: "The check before the action", sub: "Only allowed actions go through", desc: "Only a request that follows the rules reaches the connected system. Requests that are refused or waiting for approval stop here." },
  { id: "E", title: "The real system", sub: "Where the change happens", desc: "The system carries out the action. Its confirmation is recorded separately from the decision." },
  { id: "F", title: "The proof", sub: "Records others can review", desc: "The decision and reported result are saved in signed records that someone else can review." },
];

const layers = [
  ["Your business rules", "Which version of the rules was used, who wrote it, and whether it is properly signed."],
  ["The request", "Who is asking, which agent, what action, which system, and the amount or other details."],
  ["The decision", "A unique decision ID, the result (allow, refuse or wait for approval), the rule used, and the time."],
  ["The outcome", "The reference from the real system, what it reported, and a link back to the decision."],
  ["The seal", "A unique digital mark and signature for the record, plus a link to the record before it."],
];

export default function ArchitecturePage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="How it works" title="Your business rules are checked before an action happens.">
        <p>Parmana checks the action an agent wants to take against the limits your business set. These steps show how the request is checked, when it can go ahead, and what record is kept.</p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="The steps" title="The agent asks. Your rules decide. Parmana keeps a record." text="The agent sends the action it wants to take and the details needed to check it. Your business rules decide whether it is allowed. Parmana checks before sending the request to the connected system." />
          <div className="deep-architecture">
            {stages.map((s, i) => <div className="deep-stage" key={s.id}><div className="deep-stage-index">{s.id}</div><div className="deep-stage-copy"><span>{s.sub}</span><h3>{s.title}</h3><p>{s.desc}</p></div>{i < stages.length - 1 ? <div className="deep-stage-arrow">↓</div> : null}</div>)}
          </div>
          <p className="technical-note">This is a simplified picture. How it is set up in practice depends on your systems and the tools your agents use.</p>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap">
          <SectionHeading eyebrow="What a check looks like" title="A clear request goes in. The same facts and rules give the same answer." text="When the same request is checked against the same version of the business rules, the result is the same." />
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
          <SectionHeading eyebrow="The proof" title="A signed record adds more than an ordinary activity log." text="Ordinary logs record what a system says happened. Signed records can help show whether someone changed the record later." />
          <div className="evidence-model">
            {layers.map(([name, desc], i) => <div className="evidence-layer" key={name}><span>0{i + 1}</span><strong>{name}</strong><p>{desc}</p></div>)}
          </div>
          <div className="integrity-callout"><strong>How records are signed and linked</strong><p>Each record is saved in a standard format and signed. Records can be linked so someone checking them can spot later changes or missing records. This depends on keeping the signing and checking keys safe.</p></div>
        </div>
      </section>

      <section className="block block-dark">
        <div className="wrap">
          <SectionHeading eyebrow="When something is missing or wrong" title="Stop when the rules or records are unclear." text="If the business rules are missing, a signature is invalid, details are incomplete or approval is still pending, the action must not go ahead. If the connected system fails, the record must say whether the action was stopped or whether its result is unknown." />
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
          <SectionHeading eyebrow="What the proof does and does not show" title="A signed record has clear limits." text="A person checking the records can see whether the saved information and signatures match. This cannot prove facts that were never recorded or guarantee that every way into the connected system was covered." />
          <div className="trust-grid">
            <article><h3>What a checked record can show</h3><ul><li>Which version of the business rules was used.</li><li>Which request was checked.</li><li>What the check decided.</li><li>Which outcome was recorded for that decision.</li><li>That the record has not been changed since it was signed.</li></ul></article>
            <article><h3>What it cannot prove by itself</h3><ul><li>That your business rules were correct or lawful.</li><li>That every route to a system goes through the check before the action.</li><li>That the real-world outcome happened as intended.</li><li>That the agent is safe from every attack.</li><li>That information the agent gave us was true.</li></ul></article>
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
