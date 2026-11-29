import type { Metadata } from "next";
import { CallToAction, PageIntro, SectionHeading, SiteFooter, SiteHeader } from "../components/SiteChrome";

const title = "For Business Leaders";
const description = "How Parmana helps your organization give AI real work while keeping control of the decisions that matter.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/business" },
  openGraph: { title, description, url: "/business", siteName: "Parmana Systems", type: "website" },
};

const questions = [
  { q: "What can an AI decide on its own?", a: "Set clear limits on the decisions and actions you are willing to hand over." },
  { q: "When must a person step in?", a: "Name the situations where a person has to approve before anything happens." },
  { q: "Can we show what happened later?", a: "Keep a record of which rule applied, what was decided, and what was done." },
];

export default function BusinessPage() {
  return (
    <main>
      <SiteHeader />
      <section className="page-hero page-hero-business">
        <div className="wrap narrow">
          <p className="eyebrow">For CEOs, COOs, CFOs, CIOs and business owners</p>
          <h1>Give AI real work. Keep control of the decisions that matter.</h1>
          <p className="page-hero-lede">AI can now issue refunds, make payments, update records and start workflows. Your organization should decide what it may do, how far it can go, and when a person must approve. Parmana makes those decisions firm, and gives you proof that they were followed.</p>
          <div className="cta-row"><a className="button" href="https://cal.com/pavan-charak/" target="_blank" rel="noopener noreferrer">Talk about your needs</a><a className="text-link" href="/use-cases">See examples →</a></div>
        </div>
      </section>

      <section className="block">
        <div className="wrap business-split">
          <div><p className="eyebrow">The real risk</p><h2>An AI may have access and still make a decision you never approved.</h2></div>
          <div className="business-prose">
            <p>Your teams already have spending limits, approval levels, supplier rules and procedures. Those rules say how much each person and each system is allowed to do.</p>
            <p>When AI starts acting, the same rules should apply to it. Being able to reach a payment system does not tell you whether a particular payment is appropriate.</p>
            <p>Parmana turns your rules into checks that run before the action happens.</p>
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap">
          <SectionHeading eyebrow="A simple example" title="The AI can issue refunds. Should it issue this one?" text="The refund system may be open to the AI. Your organization still decides the limit." />
          <div className="business-example">
            <div className="business-example-top"><span>REFUND RULE / EXAMPLE</span><span>YOUR RULE</span></div>
            <div className="business-example-body">
              <div className="refund-amount"><small>The AI asks to refund</small><strong>₹48,000</strong><span>To a customer</span></div>
              <div className="refund-rule"><small>The AI may refund on its own up to</small><strong>₹5,000</strong><span>Above this, a manager must approve</span></div>
              <div className="refund-outcome"><span className="outcome-mark">!</span><div><strong>Manager approval needed</strong><p>The request is above the AI&apos;s limit, so it waits until a manager approves it.</p></div></div>
            </div>
          </div>
          <p className="example-disclaimer">An example only. Each organization sets its own limits and approval rules.</p>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="What you gain" title="Clear rules before action. Clear proof after." text="Parmana makes the limits you set visible, and enforces them across the workflows you choose." />
          <div className="business-value-grid">
            <article><span>01</span><h3>Choose what AI handles alone</h3><p>Decide which tasks the AI can finish by itself and which ones stay with a person.</p></article>
            <article><span>02</span><h3>Apply the same limits every time</h3><p>The same rules apply each time the AI asks, instead of relying on the AI to read its instructions correctly.</p></article>
            <article><span>03</span><h3>Know when approval is needed</h3><p>Anything outside the limits you gave the AI goes to a person before it happens.</p></article>
            <article><span>04</span><h3>Show what was allowed</h3><p>Keep a record that links the rule, the decision and the action, so anyone can check it.</p></article>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <SectionHeading eyebrow="Watching is not enough" title="Knowing what happened is not the same as stopping it." text="Monitoring and logs are useful. On their own, they only record what has already happened." />
          <div className="business-value-grid">
            <article><span>01</span><h3>Write the rules first</h3><p>Write down the limits, amounts, conditions and who must approve, before the AI starts work.</p></article>
            <article><span>02</span><h3>The checker is separate</h3><p>The party that asks for an action should not be the only one who approves it. Changes to the rules should need a second person.</p></article>
            <article><span>03</span><h3>Keep approvals meaningful</h3><p>Keep approvals few and specific. A reviewer who approves everything gives you no real control.</p></article>
            <article><span>04</span><h3>Keep the proof outside the AI</h3><p>A record the AI could edit is just its own account of itself. Proof should come from a source the AI cannot change.</p></article>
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

      <CallToAction heading="Start with one important action." text="Bring a refund, payment, purchase or other workflow. We will show you what limits should apply and how Parmana would enforce them." />
      <SiteFooter />
    </main>
  );
}
