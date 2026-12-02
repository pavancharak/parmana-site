import type { Metadata } from "next";
import { CallToAction, SectionHeading, SiteFooter, SiteHeader } from "../components/SiteChrome";

const title = "Set Clear Limits for AI";
const description = "Decide what AI may do for your business, set limits and approval steps, and keep a record of each decision.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/business" },
  openGraph: { title, description, url: "/business", siteName: "Parmana", type: "website" },
};

const delegation = [
  { n: "01", title: "Set the task and its limits", text: "Say what the AI may do, the amounts it may handle and the conditions it must meet." },
  { n: "02", title: "Name who approves what", text: "Decide which actions the AI may finish alone and which need a named person to say yes first." },
  { n: "03", title: "Stop what falls outside", text: "Actions outside the limits are stopped or held for approval. They do not go ahead by default." },
  { n: "04", title: "Review what happened", text: "Keep a record of each decision and result, so someone can check it later." },
];

const questions = [
  { q: "What may AI decide on its own?", a: "Write down which decisions and actions you are handing to the AI, and the limits it must follow." },
  { q: "When must a person step in?", a: "Name the situations where a person has to approve before anything happens." },
  { q: "Can we show what happened later?", a: "Keep a record of which rule applied, what was decided and what was carried out." },
];

export default function BusinessPage() {
  return (
    <main>
      <SiteHeader />
      <section className="page-hero page-hero-business">
        <div className="wrap narrow">
          <p className="eyebrow">Ask first. Keep a record.</p>
          <h1>Give AI work to do. Keep the important decisions with your business.</h1>
          <p className="page-hero-lede">AI agents can take actions in business systems, such as issuing refunds, paying suppliers and changing orders. Your business decides what each agent may do, under what conditions, up to what amount, and when a person must approve. Parmana checks each action that goes through it before the action happens, and keeps a record of the decision.</p>
          <div className="cta-row"><a className="button" href="https://cal.com/pavan-charak/" target="_blank" rel="noopener noreferrer">Talk about your needs</a><a className="text-link" href="/use-cases">See examples →</a></div>
        </div>
      </section>

      <section className="block">
        <div className="wrap business-split">
          <div><p className="eyebrow">The real risk</p><h2>Giving AI access does not mean your business has approved every action it can take.</h2></div>
          <div className="business-prose">
            <p>Your business already sets limits through spending rules, approval levels, supplier lists and working procedures. These define who may do what, under which conditions, and when approval is needed.</p>
            <p>When AI acts for your business, those limits should apply to it too. Access to a payment system does not mean the AI may make every payment.</p>
            <p>Parmana writes those limits down and checks each action against them before it reaches the system.</p>
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap">
          <SectionHeading eyebrow="Delegation" title="Handing work to AI does not mean giving up authority." text="Delegating means giving an AI a specific task with defined limits. You keep the authority to set those limits, to approve anything beyond them and to review what happened." />
          <div className="business-value-grid">
            {delegation.map((d) => <article key={d.n}><span>{d.n}</span><h3>{d.title}</h3><p>{d.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="A simple example" title="The AI can issue refunds. Is this refund within its limits?" text="The AI may have access to the refund system. Your business still decides how much it may refund alone and when a manager must approve." />
          <div className="business-example">
            <div className="business-example-top"><span>REFUND RULES / EXAMPLE</span><span>YOUR RULES</span></div>
            <div className="business-example-body">
              <div className="refund-amount"><small>The AI asks to refund</small><strong>₹48,000</strong><span>To a customer</span></div>
              <div className="refund-rule"><small>The AI may refund alone up to</small><strong>₹5,000</strong><span>Above this, a manager must approve</span></div>
              <div className="refund-outcome"><span className="outcome-mark">!</span><div><strong>Manager approval needed</strong><p>The amount is above what the AI may refund alone, so the request waits for a manager to approve it.</p></div></div>
            </div>
          </div>
          <p className="example-disclaimer">An example only. Each organization sets its own limits and approval rules.</p>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap">
          <SectionHeading eyebrow="What you gain" title="Know what you allowed. Stay in control." text="Parmana helps your team decide what AI may do, what limits it must follow and when a person must approve. It checks each action that goes through it before the action happens." />
          <div className="business-value-grid">
            <article><span>01</span><h3>Choose what AI handles alone</h3><p>Decide which tasks an AI may finish by itself and which ones stay with a person.</p></article>
            <article><span>02</span><h3>Apply the same rules every time</h3><p>The same rules apply each time the AI asks. You do not rely on the AI reading its instructions correctly.</p></article>
            <article><span>03</span><h3>Know when approval is needed</h3><p>Anything outside the limits you set goes to a person for approval.</p></article>
            <article><span>04</span><h3>See what was allowed and what happened</h3><p>Keep a record of the rule, the decision and the action, so someone else can review it.</p></article>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="Watching is not enough" title="A report after the event cannot replace a control before the event." text="Monitoring and logs are useful. On their own, they only show what has already happened." />
          <div className="business-value-grid">
            <article><span>01</span><h3>Set the rules first</h3><p>Write down the limits, amounts, conditions and approvers before the AI starts work.</p></article>
            <article><span>02</span><h3>Keep the checker separate</h3><p>Keep the rules apart from the AI making the request. Review any change to those rules.</p></article>
            <article><span>03</span><h3>Keep approvals meaningful</h3><p>Keep approvals few and specific. A reviewer who approves everything gives you no real control.</p></article>
            <article><span>04</span><h3>Keep records others can check</h3><p>Do not rely only on the AI&apos;s own account of what it did. Keep records that someone else can review.</p></article>
          </div>
        </div>
      </section>

      <section className="block block-dark">
        <div className="wrap business-split">
          <div><p className="eyebrow eyebrow-light">Questions for leadership</p><h2>Before an AI acts, can your organization answer these?</h2></div>
          <div className="leader-questions">
            {questions.map((item, i) => <div key={item.q}><span>0{i + 1}</span><div><h3>{item.q}</h3><p>{item.a}</p></div></div>)}
          </div>
        </div>
      </section>

      <CallToAction heading="Start with one important action." text="Bring a refund, payment, purchase or another process. We will show you how to set the limits and how Parmana checks each action." />
      <SiteFooter />
    </main>
  );
}
