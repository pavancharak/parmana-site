import type { Metadata } from "next";
import { SiteFooter, SiteHeader, booking, docs } from "./components/SiteChrome";

const title = "Let AI agents work for your business. Keep control of what they can do.";
const description = "Your business decides what each AI agent may do. Parmana checks each action before it reaches the connected system and keeps a record of the decision and what happened.";

export const metadata: Metadata = {
  title: { absolute: `Parmana | ${title}` },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Parmana", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

const pillars = [
  { n: "01", title: "Set the rules", text: "Write down what an agent may do, how much it may spend or refund, when it may act, and when a person must approve." },
  { n: "02", title: "Check each action", text: "Parmana checks each covered action against your rules before it happens. If the rules do not allow it, the action is stopped." },
  { n: "03", title: "Keep a record", text: "Each decision and reported result is saved in a signed record. Others can check whether the record has changed." },
];

const gaps = [
  { n: "01", title: "Access controls", text: "They say whether an agent can reach a system. They do not say whether a particular payment or refund was delegated." },
  { n: "02", title: "Written instructions", text: "A rule in a prompt depends on the agent following it. Nothing enforces it at the point of action." },
  { n: "03", title: "Logs and monitoring", text: "They record what happened, often from the agent's own account, and usually after the action has run." },
  { n: "04", title: "Manual approvals", text: "An approval in email or a ticket is not tied to the exact request it covered, so it can be reused or misapplied." },
];

const scenarios = [
  { label: "Refunds", headline: "Being able to issue refunds does not mean this refund was approved.", detail: "The agent can reach the refund system. Your organization still decides how much it may refund alone, and above which amount a named person signs off." },
  { label: "Payments", headline: "Being able to make payments does not mean every payment is approved.", detail: "A payment can be checked against whether the supplier is approved, the amount limit and the approval rules that apply to it." },
  { label: "Infrastructure", headline: "Being able to deploy software does not mean an agent may change a live system.", detail: "Changes can be limited by environment, type of change and approved time window, with sign-off where your rules require it." },
];

export default function Home() {
  return (
    <main>
      <SiteHeader />
      <section className="hero hero-home">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-light">{title}</p>
            <h1>
              Let AI agents work for your business. <span>Keep control of what they can do.</span>
            </h1>
            <p className="hero-lede">
              Your business decides what each AI agent may do on its behalf. Parmana checks each action sent through it against those rules before it reaches the connected system. It then keeps a signed record of the decision and the reported result.
            </p>
            <div className="cta-row">
              <a className="button button-light" href={booking} target="_blank" rel="noopener noreferrer">Book a call</a>
              <a className="text-link text-link-light" href="/architecture">See how it works <span aria-hidden="true">↗</span></a>
            </div>
            <p className="hero-caption">For business leaders setting the rules. For engineers making sure actions follow them.</p>
          </div>
          <div className="hero-visual" aria-label="Illustration of an agent request checked against its delegation">
            <div className="visual-topline"><span className="pulse" /> CHECKING A DELEGATED ACTION</div>
            <div className="visual-request">
              <div className="visual-label">AGENT REQUEST</div>
              <div className="visual-amount">₹48,000</div>
              <p>Refund a customer</p>
              <div className="visual-meta"><span>Allowed without approval</span><b className="status-ok">AVAILABLE</b></div>
              <div className="visual-meta"><span>Amount allowed without approval</span><b className="status-warn">UP TO ₹5,000</b></div>
            </div>
            <div className="visual-down">↓</div>
            <div className="visual-engine">
              <div className="engine-mark">P</div>
              <div><strong>Parmana</strong><small>Checks the business rules before the action</small></div>
              <span className="engine-state">CHECKING</span>
            </div>
            <div className="visual-decision">
              <span className="decision-symbol">!</span>
              <div><strong>Approval needed</strong><small>The amount is above what the agent may do without approval</small></div>
            </div>
            <div className="visual-foot">Illustration. Delegations are set by your organization.</div>
          </div>
        </div>
        <div className="hero-gridline" aria-hidden="true" />
      </section>

      <section className="audience-section block">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">For business leaders and engineers</p>
            <h2>Your business sets the rules. Parmana checks each action.</h2>
            <p className="section-copy">Parmana turns business decisions about delegated authority into enforceable rules. It gives engineering teams a reliable way to check actions before they reach connected systems.</p>
          </div>
          <div className="audience-grid">
            <a className="audience-card audience-business" href="/business">
              <div className="audience-top"><span>01 / BUSINESS LEADERS</span><span className="audience-arrow">↗</span></div>
              <div className="audience-symbol">B</div>
              <h3>Choose what your agents may do.</h3>
              <p>Set the boundaries, define when human approval is required, and retain control as agents act.</p>
              <span className="audience-link">See the business view <b>→</b></span>
            </a>
            <a className="audience-card audience-engineering" href="/engineering">
              <div className="audience-top"><span>02 / ENGINEERS</span><span className="audience-arrow">↗</span></div>
              <div className="audience-symbol">E</div>
              <h3>Check each action before it reaches a business system.</h3>
              <p>See how each request is checked and how others can review the records.</p>
              <span className="audience-link">See the engineering view <b>→</b></span>
            </a>
          </div>
        </div>
      </section>

      <section className="problem-section block block-dark">
        <div className="wrap problem-grid">
          <div>
            <p className="eyebrow eyebrow-light">The difference</p>
            <h2>Access tells you which systems an agent can enter.<br /><span>Business rules say what it may do.</span></h2>
          </div>
          <div className="problem-copy">
            <p>Login and permission controls matter. They decide which people, services and agents can get into a system.</p>
            <p>But an agent with access to payments may still not be delegated to pay a particular supplier, go over a set amount, or skip an approval.</p>
            <p>That authority belongs to your organization. It should not depend on how the agent reads its instructions.</p>
            <p>A rule written only in a prompt depends on the agent behaving well. A separate check can stop an action even when the agent ignores its instructions.</p>
          </div>
        </div>
        <div className="wrap distinction-table">
          <div><span>CAN IT ACCESS THIS?</span><strong>Can this agent reach the system at all?</strong></div>
          <div><span>IS IT DELEGATED?</span><strong>Is this specific action within the authority we gave?</strong></div>
          <div><span>CAN WE PROVE IT?</span><strong>Can we show what was decided and what was executed?</strong></div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">The problem</p>
            <h2>Access is not approval. Instructions alone cannot stop an action.</h2>
            <p className="section-copy">Access controls determine what an agent can reach. Prompts describe what it should do. Logs record what happened. Parmana checks whether a specific action follows the rules your business set before the action reaches the connected system.</p>
          </div>
          <div className="pillar-grid">
            {gaps.map((g) => <article className="pillar-card" key={g.n}><span>{g.n}</span><h3>{g.title}</h3><p>{g.text}</p></article>)}
          </div>
          <div className="section-bottom-link"><a className="text-link" href="/problems">Read the full comparison <span>→</span></a></div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">How it works</p>
            <h2>Set the rules. Check each action. Keep a record.</h2>
            <p className="section-copy">Parmana sits between an agent&apos;s request and the connected system. It checks the request against the rules your business set before the action happens.</p>
          </div>
          <div className="pillar-grid">
            {pillars.map((p) => <article className="pillar-card" key={p.n}><span>{p.n}</span><h3>{p.title}</h3><p>{p.text}</p></article>)}
          </div>
          <div className="flow-strip" aria-label="Delegation, decision, action and proof">
            <span>BUSINESS RULES</span><b>→</b><span>DECISION</span><b>→</b><span>ACTION</span><b>→</b><span>PROOF</span>
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">Where it matters</p>
            <h2>Important actions need clear rules.</h2>
            <p className="section-copy">This matters anywhere an AI agent can change something important in your business.</p>
          </div>
          <div className="scenario-grid">
            {scenarios.map((s) => <article className="scenario-card" key={s.label}><span>{s.label}</span><h3>{s.headline}</h3><p>{s.detail}</p></article>)}
          </div>
          <div className="section-bottom-link"><a className="text-link" href="/use-cases">See more examples <span>→</span></a></div>
        </div>
      </section>

      <section className="closing closing-home">
        <div className="wrap closing-inner">
          <p className="eyebrow eyebrow-light">Parmana</p>
          <h2>Let agents do the work. Keep control with your business.</h2>
          <p className="closing-copy">Choose one real action your agent needs to take. We will show how to set its limits, check the action and keep a record of what happened.</p>
          <div className="cta-row">
            <a className="button button-light" href={booking} target="_blank" rel="noopener noreferrer">Book a call</a>
            <a className="text-link text-link-light" href={docs} target="_blank" rel="noopener noreferrer">Technical guide ↗</a>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
