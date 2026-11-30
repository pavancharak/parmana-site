import type { Metadata } from "next";
import { CallToAction, SectionHeading, SiteFooter, SiteHeader } from "../components/SiteChrome";

const title = "Set Clear Limits for AI Agents";
const description = "Decide what AI agents may do for your business, set limits and approval steps, and keep a record of each decision.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/business" },
  openGraph: { title, description, url: "/business", siteName: "Parmana", type: "website" },
};

const questions = [
  { q: "What may an agent decide on its own?", a: "Write down which decisions and actions you are handing to the agent, and the limits it must follow." },
  { q: "When must a person step in?", a: "Name the situations where a person has to approve before anything happens." },
  { q: "Can we show what happened later?", a: "Keep a record of which rule applied, what was decided, and what was executed." },
];

export default function BusinessPage() {
  return (
    <main>
      <SiteHeader />
      <section className="page-hero page-hero-business">
        <div className="wrap narrow">
          <p className="eyebrow">For CEOs, COOs, CFOs, CIOs and business owners</p>
          <h1>Give agents work to do. Keep the important decisions with your business.</h1>
          <p className="page-hero-lede">AI agents can now take actions across business systems. Your organization decides which actions an agent may take, under what conditions, within what limits, and when a person must approve. Parmana checks each covered action before it reaches the connected system and records the decision and reported result.</p>
          <div className="cta-row"><a className="button" href="https://cal.com/pavan-charak/" target="_blank" rel="noopener noreferrer">Talk about your needs</a><a className="text-link" href="/use-cases">See examples →</a></div>
        </div>
      </section>

      <section className="block">
        <div className="wrap business-split">
          <div><p className="eyebrow">The real risk</p><h2>Giving an agent access does not mean your business has approved every action it can take.</h2></div>
          <div className="business-prose">
            <p>Your business already sets limits through spending rules, approval levels, supplier lists and working procedures. Those decisions define who may do what, under which conditions, and when approval is required.</p>
            <p>When an AI agent acts on your behalf, those boundaries should apply to it too. Access to a payment system does not mean the agent may make every payment.</p>
            <p>Parmana makes those limits clear and checks each covered request before it reaches the connected system.</p>
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap">
          <SectionHeading eyebrow="A simple example" title="The agent can issue refunds. Is this refund within its limits?" text="The agent may have access to the refund system. Your organization still decides how much it may refund and when a manager must approve." />
          <div className="business-example">
            <div className="business-example-top"><span>REFUND RULES / EXAMPLE</span><span>YOUR RULES</span></div>
            <div className="business-example-body">
              <div className="refund-amount"><small>The agent asks to refund</small><strong>₹48,000</strong><span>To a customer</span></div>
              <div className="refund-rule"><small>The agent may refund on its own up to</small><strong>₹5,000</strong><span>Above this, a manager must approve</span></div>
              <div className="refund-outcome"><span className="outcome-mark">!</span><div><strong>Manager approval needed</strong><p>The request is above the amount the agent may refund alone, so it waits for a manager's approval.</p></div></div>
            </div>
          </div>
          <p className="example-disclaimer">An example only. Each organization sets its own limits and approval rules.</p>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="What you gain" title="Know what you allowed. Stay in control." text="Parmana helps your team decide what agents may do, what limits they must follow, and when a person must approve. It checks covered actions before they happen." />
          <div className="business-value-grid">
            <article><span>01</span><h3>Choose what agents handle alone</h3><p>Decide which tasks an agent may finish by itself and which ones stay with a person.</p></article>
            <article><span>02</span><h3>Apply the same rules every time</h3><p>The same rules apply each time the agent asks, instead of relying on the agent to read its instructions correctly.</p></article>
            <article><span>03</span><h3>Know when approval is needed</h3><p>Anything outside the limits you set goes to a person for approval.</p></article>
            <article><span>04</span><h3>See what was allowed and what happened</h3><p>Keep a record of the rule, the decision and the action, so someone else can review it.</p></article>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="Watching is not enough" title="A report after the event cannot replace a control before the event." text="Monitoring and logs are useful. On their own, they only record what has already happened." />
          <div className="business-value-grid">
            <article><span>01</span><h3>Set the rules first</h3><p>Write down the limits, amounts, conditions and who must approve, before the agent starts work.</p></article>
            <article><span>02</span><h3>The checker is separate</h3><p>Keep the rules separate from the agent making the request. Review changes to those rules.</p></article>
            <article><span>03</span><h3>Keep approvals meaningful</h3><p>Keep approvals few and specific. A reviewer who approves everything gives you no real control.</p></article>
            <article><span>04</span><h3>Keep records others can check</h3><p>Do not rely only on the agent's own account of what it did. Keep signed records that someone else can review.</p></article>
          </div>
        </div>
      </section>

      <section className="block block-dark">
        <div className="wrap business-split">
          <div><p className="eyebrow eyebrow-light">Questions for leadership</p><h2>Before an agent acts, can your organization answer these?</h2></div>
          <div className="leader-questions">
            {questions.map((item, i) => <div key={item.q}><span>0{i + 1}</span><div><h3>{item.q}</h3><p>{item.a}</p></div></div>)}
          </div>
        </div>
      </section>

      <CallToAction heading="Start with one consequential action." text="Bring a refund, payment, purchase or other process. We will show you how to set the limits and how Parmana checks each action." />
      <SiteFooter />
    </main>
  );
}
