import type { Metadata } from "next";
import { CallToAction, SectionHeading, SiteFooter, SiteHeader } from "../components/SiteChrome";

const title = "Delegate Authority to AI Agents";
const description = "Define what AI agents may do on your behalf, set the limits and approval points, and retain record of each permission decision.";

export const metadata: Metadata = {
  title, description, alternates: { standard: "/business" },
  openGraph: { title, description, url: "/business", siteName: "Parmana", type: "website" },
};

const questions = [
  { q: "What may an agent decide on its own?", a: "Write the the limits set by the business: the decisions and actions you hand over, and how far each one may go." },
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
          <h1>Give agents work to do. Keep authority with your business.</h1>
          <p className="page-hero-lede">AI agents can now take actions across business systems. Your organization should decide which actions to delegate, under what conditions, within what limits, and when a person must step in. Parmana checks those decisions at the point of action and records what was authorized and what happened.</p>
          <div className="cta-row"><a className="button" href="https://cal.com/pavan-charak/" target="_blank" rel="noopener noreferrer">Talk about your needs</a><a className="text-link" href="/use-cases">See examples →</a></div>
        </div>
      </section>

      <section className="block">
        <div className="wrap business-split">
          <div><p className="eyebrow">The real risk</p><h2>Giving an agent access does not decide what your business has authorized it to do.</h2></div>
          <div className="business-prose">
            <p>Your business already delegates authority through spending limits, approval levels, supplier rules and operating procedures. Those decisions define who may do what, under which conditions, and when approval is required.</p>
            <p>When an AI agent acts on your behalf, those boundaries should apply to it too. Technical access to a payment system is not the same as authority to make a particular payment.</p>
            <p>Parmana makes the delegated boundary explicit and checks each covered request before it reaches the connected system.</p>
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap">
          <SectionHeading eyebrow="A simple example" title="The agent can issue refunds. Was it delegated this one?" text="The refund system may be open to the agent. Your organization still decides the authority it was given." />
          <div className="business-example">
            <div className="business-example-top"><span>REFUND the limits set by the business / EXAMPLE</span><span>YOUR the limits set by the business</span></div>
            <div className="business-example-body">
              <div className="refund-amount"><small>The agent asks to refund</small><strong>₹48,000</strong><span>To a customer</span></div>
              <div className="refund-rule"><small>The agent may refund on its own up to</small><strong>₹5,000</strong><span>Above this, a manager must approve</span></div>
              <div className="refund-outcome"><span className="outcome-mark">!</span><div><strong>Manager approval needed</strong><p>The request is above the agent&apos;s delegated limit, so it waits until a manager approves it.</p></div></div>
            </div>
          </div>
          <p className="example-disclaimer">An example only. Each organization sets its own the limits set by the business and approval rules.</p>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="What you gain" title="Know what you delegated. Control what happens." text="Parmana helps your teams define the actions agents may take, the limits they must respect, and the approvals required. Those rules are checked before covered actions are executed." />
          <div className="business-value-grid">
            <article><span>01</span><h3>Choose what agents handle alone</h3><p>Decide which tasks an agent may finish by itself and which ones stay with a person.</p></article>
            <article><span>02</span><h3>Apply the same the limits set by the business every time</h3><p>The same rules apply each time the agent asks, instead of relying on the agent to read its instructions correctly.</p></article>
            <article><span>03</span><h3>Know when approval is needed</h3><p>Anything outside the authority you delegated goes to a person before it happens.</p></article>
            <article><span>04</span><h3>Show what was delegated and executed</h3><p>Keep a record that links the rule, the decision and the action, so anyone can check it.</p></article>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="Watching is not enough" title="A report after the event cannot replace a control before the event." text="Monitoring and logs are useful. On their own, they only record what has already happened." />
          <div className="business-value-grid">
            <article><span>01</span><h3>Write the the limits set by the business first</h3><p>Write down the limits, amounts, conditions and who must approve, before the agent starts work.</p></article>
            <article><span>02</span><h3>The checker is separate</h3><p>Keep the authority definition separate from the agent making the request. Apply appropriate review to changes in what the business allows the agent to do.</p></article>
            <article><span>03</span><h3>Keep approvals meaningful</h3><p>Keep approvals few and specific. A reviewer who approves everything gives you no real control.</p></article>
            <article><span>04</span><h3>Keep record checked by someone outside the system</h3><p>The agent should not be the sole source of record about its own actions. Preserve signed records that can be checked independently.</p></article>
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

      <CallToAction heading="Start with one consequential action." text="Bring a refund, payment, purchase or other process. We will show you what the limits set by the business should apply and how Parmana would check and stop it." />
      <SiteFooter />
    </main>
  );
}
