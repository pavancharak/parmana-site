import type { Metadata } from "next";
import { SiteFooter, SiteHeader, booking, docs } from "./components/SiteChrome";

const title = "Give AI agents authority. Keep control of every action.";
const description = "Your business defines what AI agents may do. Parmana checks actions against that authority before action and creates record of what was authorized and what happened.";

export const metadata: Metadata = {
  title: { absolute: `Parmana | ${title}` },
  description,
  alternates: { standard: "/" },
  openGraph: { title, description, url: "/", siteName: "Parmana", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

const pillars = [
  { n: "01", title: "Delegate", text: "Write down exactly what an agent may do, up to what amount, in which circumstances, and when a person must approve." },
  { n: "02", title: "check and stop", text: "Every action is checked against that the limits set by the business before it runs. If no rule grants it, it is stopped." },
  { n: "03", title: "Prove", text: "Each decision and each release is recorded with a digital signature. Anyone can check the record later without trusting Parmana or the agent." },
];

const gaps = [
  { n: "01", title: "Access controls", text: "They say whether an agent can reach a system. They do not say whether a particular payment or refund was delegated." },
  { n: "02", title: "Written instructions", text: "A rule in a prompt depends on the agent following it. Nothing checks and stops it at the point of action." },
  { n: "03", title: "Logs and monitoring", text: "They record what happened, often from the agent's own account, and usually after the action has run." },
  { n: "04", title: "Manual approvals", text: "An approval in email or a ticket is not tied to the exact request it covered, so it can be reused or misapplied." },
];

const scenarios = [
  { label: "Refunds", headline: "Being able to issue refunds is not the same as being delegated this one.", detail: "The agent can reach the refund system. Your organization still decides how much it may refund alone, and above which amount a named person signs off." },
  { label: "Payments", headline: "Being able to make payments does not mean being delegated to pay anyone.", detail: "A payment can be checked against whether the supplier is approved, the amount limit and the approval rules that apply to it." },
  { label: "computer systems", headline: "Being able to deploy does not mean being delegated to change live systems.", detail: "Changes can be limited by environment, type of change and approved time window, with sign-off where your rules require it." },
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
              Give AI agents authority. <span>Keep control of every action.</span>
            </h1>
            <p className="hero-lede">
              Your business decides what each AI agent may do on its behalf. Parmana checks each action sent through it against that what the business allows the agent to do before action, then creates signed record of the decision and outcome.
            </p>
            <div className="cta-row">
              <a className="button button-light" href={booking} target="_blank" rel="noopener noreferrer">Book a call</a>
              <a className="text-link text-link-light" href="/architecture">See how it works <span aria-hidden="true">↗</span></a>
            </div>
            <p className="hero-caption">For business leaders defining authority. For engineers enforcing it at the point of action.</p>
          </div>
          <div className="hero-visual" aria-label="Illustration of an agent request checked against its the limits set by the business">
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
              <div><strong>Parmana</strong><small>checks and stops the the limits set by the business before the action</small></div>
              <span className="engine-state">CHECKING</span>
            </div>
            <div className="visual-decision">
              <span className="decision-symbol">!</span>
              <div><strong>Approval needed</strong><small>The amount is above what the agent was delegated alone</small></div>
            </div>
            <div className="visual-foot">Illustration. the limits set by the businesss are set by your organization.</div>
          </div>
        </div>
        <div className="hero-gridline" aria-hidden="true" />
      </section>

      <section className="audience-section block">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">Two groups, one the limits set by the business</p>
            <h2>Your business defines the authority. Parmana checks and stops it.</h2>
            <p className="section-copy">Parmana turns business decisions about what the business allows the agent to do into able to be applied rules. It gives engineering teams a reliable way to check actions before they reach connected systems.</p>
          </div>
          <div className="audience-grid">
            <a className="audience-card audience-business" href="/business">
              <div className="audience-top"><span>01 / BUSINESS LEADERS</span><span className="audience-arrow">↗</span></div>
              <div className="audience-symbol">B</div>
              <h3>Define what authority your agents receive.</h3>
              <p>Set the boundaries, define when human approval is required, and retain control as agents act.</p>
              <span className="audience-link">See the business view <b>→</b></span>
            </a>
            <a className="audience-card audience-engineering" href="/engineering">
              <div className="audience-top"><span>02 / ENGINEERS</span><span className="audience-arrow">↗</span></div>
              <div className="audience-symbol">E</div>
              <h3>check and stop authority before an action reaches a business system.</h3>
              <p>See how each request is checked, how permission is bound to action, and how the resulting record can be independently verified.</p>
              <span className="audience-link">See the engineering view <b>→</b></span>
            </a>
          </div>
        </div>
      </section>

      <section className="problem-section block block-dark">
        <div className="wrap problem-grid">
          <div>
            <p className="eyebrow eyebrow-light">The difference</p>
            <h2>Access tells you what an agent can reach.<br /><span>the limits set by the business tells you what it may do.</span></h2>
          </div>
          <div className="problem-copy">
            <p>Login and permission controls matter. They decide which people, services and agents can get into a system.</p>
            <p>But an agent with access to payments may still not be delegated to pay a particular supplier, go over a set amount, or skip an approval.</p>
            <p>That authority belongs to your organization. It should not depend on how the agent reads its instructions.</p>
            <p>A rule written only in a prompt depends on the agent behaving well. A the limits set by the business check and stopd outside the agent still holds when it does not.</p>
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
            <h2>Access is not authority. Instructions are not checking and stopping actions.</h2>
            <p className="section-copy">Access controls determine what an agent can reach. Prompts describe what it should do. Logs record what happened. Parmana checks whether a specific action falls within the authority the business delegated, before the action is executed through it.</p>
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
            <h2>Define. check and stop. Verify.</h2>
            <p className="section-copy">Parmana sits between an agent&apos;s request and the connected system. It checks the request against business authority before action.</p>
          </div>
          <div className="pillar-grid">
            {pillars.map((p) => <article className="pillar-card" key={p.n}><span>{p.n}</span><h3>{p.title}</h3><p>{p.text}</p></article>)}
          </div>
          <div className="flow-strip" aria-label="the limits set by the business, decision, action and proof">
            <span>the limits set by the business</span><b>→</b><span>DECISION</span><b>→</b><span>ACTION</span><b>→</b><span>PROOF</span>
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">Where it matters</p>
            <h2>Important actions need clear the limits set by the business.</h2>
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
          <h2>Let agents do the work. Keep authority with your business.</h2>
          <p className="closing-copy">Choose one real action your agent needs to take. We will show how to define its authority, check and stop the boundary and verify the resulting records of what happened.</p>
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
