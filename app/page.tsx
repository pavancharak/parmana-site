import type { Metadata } from "next";
import { SiteFooter, SiteHeader, booking, docs } from "./components/SiteChrome";

const title = "Infrastructure for delegating business authority to AI agents";
const description = "Humans delegate. Agents act. Parmana enforces the delegation and proves what happened.";

export const metadata: Metadata = {
  title: { absolute: `Parmana | ${title}` },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Parmana", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

const pillars = [
  { n: "01", title: "Delegate", text: "Write down exactly what an agent may do, up to what amount, in which circumstances, and when a person must approve." },
  { n: "02", title: "Enforce", text: "Every action is checked against that delegation before it runs. If no rule grants it, it is stopped." },
  { n: "03", title: "Prove", text: "Each decision and each release is recorded with a digital signature. Anyone can check the record later without trusting Parmana or the agent." },
];

const gaps = [
  { n: "01", title: "Access controls", text: "They say whether an agent can reach a system. They do not say whether a particular payment or refund was delegated." },
  { n: "02", title: "Written instructions", text: "A rule in a prompt depends on the agent following it. Nothing enforces it at the point of action." },
  { n: "03", title: "Logs and monitoring", text: "They record what happened, often from the agent's own account, and usually after the action has run." },
  { n: "04", title: "Manual approvals", text: "An approval in email or a ticket is not tied to the exact request it covered, so it can be reused or misapplied." },
];

const scenarios = [
  { label: "Refunds", headline: "Being able to issue refunds is not the same as being delegated this one.", detail: "The agent can reach the refund system. Your organization still decides how much it may refund alone, and above which amount a named person signs off." },
  { label: "Payments", headline: "Being able to make payments does not mean being delegated to pay anyone.", detail: "A payment can be checked against whether the supplier is approved, the amount limit and the approval rules that apply to it." },
  { label: "Infrastructure", headline: "Being able to deploy does not mean being delegated to change live systems.", detail: "Changes can be limited by environment, type of change and approved time window, with sign-off where your rules require it." },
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
              Humans delegate. <span>Agents act.</span> Parmana enforces the delegation and proves what happened.
            </h1>
            <p className="hero-lede">
              Your organization decides what each AI agent may do on its behalf. Parmana checks every action against that delegation before it runs, and keeps signed evidence of what was decided and what was executed.
            </p>
            <div className="cta-row">
              <a className="button button-light" href={booking} target="_blank" rel="noopener noreferrer">Book a call</a>
              <a className="text-link text-link-light" href="/architecture">See how it works <span aria-hidden="true">↗</span></a>
            </div>
            <p className="hero-caption">For business leaders who delegate the authority. For engineers who make sure it is enforced.</p>
          </div>
          <div className="hero-visual" aria-label="Illustration of an agent request checked against its delegation">
            <div className="visual-topline"><span className="pulse" /> CHECKING A DELEGATED ACTION</div>
            <div className="visual-request">
              <div className="visual-label">AGENT REQUEST</div>
              <div className="visual-amount">₹48,000</div>
              <p>Refund a customer</p>
              <div className="visual-meta"><span>Delegated to the agent</span><b className="status-ok">AVAILABLE</b></div>
              <div className="visual-meta"><span>Delegated amount, alone</span><b className="status-warn">UP TO ₹5,000</b></div>
            </div>
            <div className="visual-down">↓</div>
            <div className="visual-engine">
              <div className="engine-mark">P</div>
              <div><strong>Parmana</strong><small>Enforces the delegation before the action</small></div>
              <span className="engine-state">CHECKING</span>
            </div>
            <div className="visual-decision">
              <span className="decision-symbol">!</span>
              <div><strong>Approval needed</strong><small>The amount is above what the agent was delegated alone</small></div>
            </div>
            <div className="visual-foot">Illustration. Delegations are set by your organization.</div>
          </div>
        </div>
        <div className="hero-gridline" aria-hidden="true" />
      </section>

      <section className="audience-section block">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">Two groups, one delegation</p>
            <h2>Business sets the authority. Engineering makes it hold.</h2>
            <p className="section-copy">Parmana lets your organization write down the authority it delegates to AI, and gives engineers a reliable way to enforce it in real systems.</p>
          </div>
          <div className="audience-grid">
            <a className="audience-card audience-business" href="/business">
              <div className="audience-top"><span>01 / BUSINESS LEADERS</span><span className="audience-arrow">↗</span></div>
              <div className="audience-symbol">B</div>
              <h3>Decide what agents may do on your behalf.</h3>
              <p>Set the delegation, decide when a person must approve, and show how the authority is kept.</p>
              <span className="audience-link">See the business view <b>→</b></span>
            </a>
            <a className="audience-card audience-engineering" href="/engineering">
              <div className="audience-top"><span>02 / ENGINEERS</span><span className="audience-arrow">↗</span></div>
              <div className="audience-symbol">E</div>
              <h3>Make sure the delegation is enforced, not just written down.</h3>
              <p>See how checks happen before an action runs, how decisions are recorded, and how anyone can verify them.</p>
              <span className="audience-link">See the engineering view <b>→</b></span>
            </a>
          </div>
        </div>
      </section>

      <section className="problem-section block block-dark">
        <div className="wrap problem-grid">
          <div>
            <p className="eyebrow eyebrow-light">The difference</p>
            <h2>Access tells you what an agent can reach.<br /><span>Delegation tells you what it may do.</span></h2>
          </div>
          <div className="problem-copy">
            <p>Login and permission controls matter. They decide which people, services and agents can get into a system.</p>
            <p>But an agent with access to payments may still not be delegated to pay a particular supplier, go over a set amount, or skip an approval.</p>
            <p>That authority belongs to your organization. It should not depend on how the agent reads its instructions.</p>
            <p>A rule written only in a prompt depends on the agent behaving well. A delegation enforced outside the agent still holds when it does not.</p>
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
            <h2>Existing approaches answer the wrong question.</h2>
            <p className="section-copy">Access controls, written instructions, logs and manual approvals each do something useful. None of them checks whether a specific action was delegated, before it runs, and proves it afterwards.</p>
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
            <h2>Delegate. Enforce. Prove.</h2>
            <p className="section-copy">Parmana sits between an agent&apos;s request and the system it wants to change.</p>
          </div>
          <div className="pillar-grid">
            {pillars.map((p) => <article className="pillar-card" key={p.n}><span>{p.n}</span><h3>{p.title}</h3><p>{p.text}</p></article>)}
          </div>
          <div className="flow-strip" aria-label="Delegation, decision, action and proof">
            <span>DELEGATION</span><b>→</b><span>DECISION</span><b>→</b><span>ACTION</span><b>→</b><span>PROOF</span>
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">Where it matters</p>
            <h2>Important actions need clear delegation.</h2>
            <p className="section-copy">The same idea applies anywhere an AI agent can change something that matters to your organization.</p>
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
          <h2>Delegate the work. Keep the authority in your hands.</h2>
          <p className="closing-copy">Tell us about one action you need to delegate. We will show you how the delegation would be written and what proof you would get.</p>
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
