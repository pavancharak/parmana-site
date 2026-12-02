import type { Metadata } from "next";
import { CallToAction, PageIntro, SectionHeading, SiteFooter, SiteHeader, docs } from "../components/SiteChrome";

const title = "How Parmana Works";
const description = "How Parmana checks what your business allows an AI agent to do before an action happens, and keeps a record of the decision and the result.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/architecture" },
  openGraph: { title, description, url: "/architecture", siteName: "Parmana", type: "website" },
};

const stages = [
  { id: "A", title: "The agent", sub: "Asks for an action", desc: "The agent says what it wants to do. Its own reasoning does not give it permission." },
  { id: "B", title: "The request", sub: "One clear, fixed format", desc: "The request names the business that gave permission, the agent, the system it would change and the exact action." },
  { id: "C", title: "Your rules", sub: "A fixed check", desc: "Your written rules are applied to the request. The answer is allow, refuse or wait for approval." },
  { id: "D", title: "The check", sub: "Only allowed actions go through", desc: "Only a request that follows the rules reaches the system. Refused and waiting requests stop here." },
  { id: "E", title: "The real system", sub: "Where the change happens", desc: "The system carries out the action and reports the result. That report is recorded separately from the decision." },
  { id: "F", title: "The record", sub: "Records others can review", desc: "The decision and the reported result are saved in sealed records. Someone else can check them later." },
];

const layers = [
  ["Your rules", "Which version of the rules was used, who wrote them, and whether they are properly signed."],
  ["The request", "Who is asking, which agent, what action, which system, and the amount or other details."],
  ["The decision", "A unique decision ID, the result (allow, refuse or wait for approval), the rule used and the time."],
  ["The result", "The reference from the real system, what it reported, and a link back to the decision."],
  ["The seal", "A digital signature on the record, plus a link to the record before it."],
];

export default function ArchitecturePage() {
  return (
    <main>
      <SiteHeader />
      <PageIntro eyebrow="How it works" title="Your business rules are checked before an action happens.">
        <p>Parmana checks the action an AI agent wants to take against the limits your business set. These steps show how each request is checked, when it can go ahead and what record is kept.</p>
      </PageIntro>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="The steps" title="The agent asks. Your rules decide. Parmana keeps a record." text="The agent sends the action it wants and the details needed to check it. Your rules decide whether it is allowed. Parmana checks before sending the request to the system." />
          <div className="deep-architecture">
            {stages.map((s, i) => <div className="deep-stage" key={s.id}><div className="deep-stage-index">{s.id}</div><div className="deep-stage-copy"><span>{s.sub}</span><h3>{s.title}</h3><p>{s.desc}</p></div>{i < stages.length - 1 ? <div className="deep-stage-arrow">↓</div> : null}</div>)}
          </div>
          <p className="technical-note">This is a simplified picture. The setup in practice depends on your systems and the tools your agents use.</p>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap">
          <SectionHeading eyebrow="What a check looks like" title="The same request and rules always give the same answer." text="A request checked against the same version of your rules gives the same result every time." />
          <div className="contract-layout">
            <div className="contract-card">
              <div className="code-head"><span>THE REQUEST</span><span>EXAMPLE</span></div>
              <pre><code>{JSON.stringify({request_id:"req_...",agent:{agent_id:"agent_...",organization_id:"org_..."},action:{type:"refund.issue",order:"order_...",amount:48000,currency:"INR"},case_id:"case_...",approval:null,rules_version:"refund-rules:v3"},null,2)}</code></pre>
              <p className="code-foot">Example only. This is not a published format.</p>
            </div>
            <div className="contract-card">
              <div className="code-head"><span>THE ANSWER</span><span>EXAMPLE</span></div>
              <pre><code>{JSON.stringify({decision_id:"dec_...",request_id:"req_...",result:"approval_needed",rules_version:"refund-rules:v3",reasons:["AMOUNT_ABOVE_AI_LIMIT"],record_id:"rec_..."},null,2)}</code></pre>
              <p className="code-foot">Example only. The answer is always tied to the exact request.</p>
            </div>
          </div>
          <p className="technical-note">In these examples, the request ID links the answer to one request. The rules version shows which set of rules was used. The record ID points to the saved record. The reasons list says why the answer was given.</p>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="The record" title="A sealed record gives more than an ordinary activity log." text="An ordinary log records what a system says happened. A sealed record also shows whether it has been changed since it was made." />
          <div className="evidence-model">
            {layers.map(([name, desc], i) => <div className="evidence-layer" key={name}><span>0{i + 1}</span><strong>{name}</strong><p>{desc}</p></div>)}
          </div>
          <div className="integrity-callout"><strong>How records are sealed</strong><p>Each record is saved in one standard format and signed with a secret key. A digital signature can only be made with that key, and anyone with the matching public key can check it. Each record also links to the one before it, so a checker can spot later changes or missing records. This depends on keeping the secret keys safe.</p></div>
        </div>
      </section>

      <section className="block block-dark">
        <div className="wrap">
          <SectionHeading eyebrow="When something is missing or wrong" title="Stop when the rules or records are unclear." text="If the rules are missing, a signature is invalid, details are incomplete or approval is still pending, the action does not go ahead. If the connected system fails, the record says whether the action was stopped or whether its result is unknown." />
          <div className="failure-matrix">
            <div className="matrix-head"><span>WHAT HAPPENS</span><span>WHAT THE SYSTEM DOES</span></div>
            <div><code>The rules version is unknown</code><strong>Refuse the request. It never falls back to looser rules.</strong></div>
            <div><code>The rules are not properly signed</code><strong>Reject them. Rules that cannot be verified cannot allow anything.</strong></div>
            <div><code>Information is missing</code><strong>Return a refusal. The system never guesses missing facts.</strong></div>
            <div><code>An approval is required</code><strong>Hold the action until a named person approves that exact request.</strong></div>
            <div><code>The real system does not reply</code><strong>Do not report success until the real system confirms it.</strong></div>
            <div><code>A record fails its check</code><strong>Mark it as unverified. It is never shown as proof.</strong></div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="What the record does and does not show" title="A sealed record has clear limits." text="Anyone checking the records can see whether the saved information and signatures match. This cannot prove facts that were never recorded, or that every route into the system was covered." />
          <div className="trust-grid">
            <article><h3>What a checked record can show</h3><ul><li>Which version of the business rules was used.</li><li>Which request was checked.</li><li>What the check decided.</li><li>Which result was recorded for that decision.</li><li>That the record has not changed since it was sealed.</li></ul></article>
            <article><h3>What it cannot prove by itself</h3><ul><li>That your rules were correct or lawful.</li><li>That every route to a system goes through the check.</li><li>That the actual result happened as intended.</li><li>That the AI is safe from every attack.</li><li>That information the AI gave us was true.</li></ul></article>
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap engineering-cta-grid">
          <div><p className="eyebrow">Next steps</p><h2>Read the setup guide.</h2><p className="section-copy">The developer guide has current setup steps, examples and reference material.</p></div>
          <div className="resource-links"><a href={docs} target="_blank" rel="noopener noreferrer"><span>01</span><strong>Developer guide</strong><b>↗</b></a><a href="/engineering"><span>02</span><strong>For engineers</strong><b>→</b></a></div>
        </div>
      </section>
      <CallToAction heading="Trace one real action through your systems." text="Follow one AI action from the request to the change it makes, and see how the record is checked." />
      <SiteFooter />
    </main>
  );
}
