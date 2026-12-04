import type { Metadata } from "next";
import { SiteFooter, SiteHeader, booking, docs } from "./components/SiteChrome";

const title = "AI can act. You decide what it's allowed to do.";
const description = "Parmana is an independent authority layer for API endpoints. It checks whether each request, from an AI agent, an application or a service, is authorized under the delegation behind it before the request reaches the endpoint, and keeps a record of what happened.";

export const metadata: Metadata = {
  title: { absolute: `Parmana | ${title}` },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Parmana", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

const pillars = [
  { n: "01", title: "Set the rules", text: "Write down what AI may do, how much it may spend or refund, when it may act, and when a person must approve." },
  { n: "02", title: "Check each action", text: "Parmana checks each action that goes through it against your rules before the action happens. If the rules do not allow it, the action is stopped." },
  { n: "03", title: "Keep a record", text: "Each decision and the result the system reports are saved in a record. The record is sealed, so anyone can tell if it was changed later." },
];

const gaps = [
  { n: "01", title: "Access controls", text: "They decide whether an AI can enter a system. They do not show whether your business approved a particular payment or refund." },
  { n: "02", title: "Written instructions", text: "They depend on the AI following them. They cannot stop the AI when it ignores them." },
  { n: "03", title: "Logs and monitoring", text: "They record what happened, often from the AI's own account, and usually after the action is done." },
  { n: "04", title: "Manual approvals", text: "An approval in an email or ticket may not be tied to the exact request it covered, so it can be reused or misapplied." },
];

const scenarios = [
  { label: "Refunds", headline: "Being able to issue refunds does not mean a refund is approved.", detail: "The AI can reach the refund system. Your business still decides how much it may refund alone, and above what amount a named person must sign off." },
  { label: "Payments", headline: "Being able to make payments does not mean every payment is approved.", detail: "A payment can be checked against whether the supplier is approved, the amount limit and the approval rules that apply to it." },
  { label: "Infrastructure", headline: "Being able to change software systems does not mean an AI may change a live system.", detail: "Changes can be limited by the system they touch, such as a test or live system, by the type of change, and by an approved time window." },
];

export default function Home() {
  return (
    <main>
      <SiteHeader />
      <section className="hero hero-home">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-light">Independent authority layer for API endpoints</p>
            <h1>
              AI can act. <span>You decide what it&apos;s allowed to do.</span>
            </h1>
            <p className="hero-lede">
              Define what AI can do. Control what it actually does. Keep proof of what happened.
            </p>
            <p className="hero-lede">
              A request can come from an AI agent, an application or any service acting for your business, such as one issuing a refund or making a payment. Parmana sits between that caller and the API endpoint, and checks whether the requested action is authorized, on that resource, under your delegation, before it executes.
            </p>
            <div className="cta-row">
              <a className="button button-light" href={booking} target="_blank" rel="noopener noreferrer">Book a call</a>
              <a className="text-link text-link-light" href="/architecture">See how it works <span aria-hidden="true">↗</span></a>
            </div>
            <p className="hero-caption">For business leaders who set the rules. For engineers who make sure actions follow them.</p>
          </div>
          <div className="hero-visual" aria-label="Illustration of an AI request checked against business rules">
            <div className="visual-topline"><span className="pulse" /> CHECKING AN AI ACTION</div>
            <div className="visual-request">
              <div className="visual-label">AI ASKS FOR</div>
              <div className="visual-amount">₹48,000</div>
              <p>Refund a customer</p>
              <div className="visual-meta"><span>Refund limit without approval</span><b className="status-warn">UP TO ₹5,000</b></div>
            </div>
            <div className="visual-down">↓</div>
            <div className="visual-engine">
              <div className="engine-mark">P</div>
              <div><strong>Parmana</strong><small>Checks your rules before the action</small></div>
              <span className="engine-state">CHECKING</span>
            </div>
            <div className="visual-decision">
              <span className="decision-symbol">!</span>
              <div><strong>Approval needed</strong><small>The amount is above the limit, so a person must approve it</small></div>
            </div>
            <div className="visual-foot">Illustration. Your organization sets the rules.</div>
          </div>
        </div>
        <div className="hero-gridline" aria-hidden="true" />
      </section>

      <section className="audience-section block">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">For business leaders and engineers</p>
            <h2>Your business sets the rules. Parmana checks each action.</h2>
            <p className="section-copy">Parmana turns your rules into checks. Each check runs before an action reaches the system it would change.</p>
          </div>
          <div className="audience-grid">
            <a className="audience-card audience-business" href="/business">
              <div className="audience-top"><span>01 / BUSINESS LEADERS</span><span className="audience-arrow">↗</span></div>
              <div className="audience-symbol">B</div>
              <h3>Decide what AI can do for you.</h3>
              <p>Set the limits, choose which actions need a person&apos;s approval, and stay in charge as AI acts.</p>
              <span className="audience-link">See the business view <b>→</b></span>
            </a>
            <a className="audience-card audience-engineering" href="/engineering">
              <div className="audience-top"><span>02 / ENGINEERS</span><span className="audience-arrow">↗</span></div>
              <div className="audience-symbol">E</div>
              <h3>Check each action before it runs.</h3>
              <p>See how each request is checked, and how others can review the records.</p>
              <span className="audience-link">See the engineering view <b>→</b></span>
            </a>
          </div>
        </div>
      </section>

      <section className="problem-section block block-dark">
        <div className="wrap problem-grid">
          <div>
            <p className="eyebrow eyebrow-light">The difference</p>
            <h2>Access says which systems AI can reach.<br /><span>Your rules say what it may do.</span></h2>
          </div>
          <div className="problem-copy">
            <p>Login and permission settings control who can get into a system. A person, a service or an AI can have that access.</p>
            <p>Access to a payment system does not mean every payment is approved. An AI may still be barred from paying a particular supplier, spending above a set amount or skipping an approval.</p>
            <p>Your business should decide what is allowed. That decision should not depend on the AI reading its instructions correctly.</p>
            <p>A rule written only in the AI&apos;s instructions depends on the AI following it. A separate check can stop an action even when the AI ignores those instructions.</p>
          </div>
        </div>
        <div className="wrap distinction-table">
          <div><span>CAN IT REACH THIS?</span><strong>Can this AI get into the system at all?</strong></div>
          <div><span>IS IT ALLOWED?</span><strong>Has our business approved this specific action?</strong></div>
          <div><span>CAN WE PROVE IT?</span><strong>Can we show what was decided and what happened?</strong></div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">The problem</p>
            <h2>Access is not approval. Written instructions cannot stop an action.</h2>
            <p className="section-copy">Access controls decide what an AI can reach. Written instructions say what it should do. Logs record what happened. Parmana checks whether a specific action follows the rules your business set, before the action reaches the system.</p>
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
            <p className="section-copy">Parmana sits between the caller and the endpoint. An API gateway manages traffic, authentication and rate limits. Parmana answers a different question: is this requester authorized to perform this action, on this resource, under this delegation? Requests that go through Parmana are checked before anything happens.</p>
          </div>
          <div className="pillar-grid">
            {pillars.map((p) => <article className="pillar-card" key={p.n}><span>{p.n}</span><h3>{p.title}</h3><p>{p.text}</p></article>)}
          </div>
          <div className="flow-strip" aria-label="Your rules, decision, action and record">
            <span>YOUR RULES</span><b>→</b><span>DECISION</span><b>→</b><span>ACTION</span><b>→</b><span>RECORD</span>
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">Where it matters</p>
            <h2>Important actions need clear rules.</h2>
            <p className="section-copy">This matters wherever an AI can change something important in your business.</p>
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
          <h2>Let AI do the work. Keep control with your business.</h2>
          <p className="closing-copy">Pick one real action your AI needs to take. We will show how to set its limits, check the action and keep a record of what happened.</p>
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
