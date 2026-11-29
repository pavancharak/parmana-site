import type { Metadata } from "next";
import { SiteFooter, SiteHeader, booking, docs } from "./components/SiteChrome";

const title = "Independent evidence that AI followed your policies";
const description = "Parmana independently checks whether AI agents stayed within the limits your business set, and keeps tamper-proof evidence of what they actually did.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Parmana Systems", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

const pillars = [
  { n: "01", title: "Write the rules", text: "Say in plain terms what the AI may do, how far it can go, and when a person must sign off." },
  { n: "02", title: "Check before it acts", text: "Every request is checked against those rules before anything happens. If no rule allows it, it is stopped." },
  { n: "03", title: "Keep proof", text: "Each decision and each action is recorded with a digital signature. Anyone can later confirm the record has not been changed." },
];

const scenarios = [
  { label: "Refunds", headline: "Being able to issue refunds is not the same as being allowed to issue this one.", detail: "The AI can reach the refund system. Your organization still decides how much it may refund without approval." },
  { label: "Payments", headline: "Being able to make payments does not mean being allowed to pay anyone.", detail: "A payment can be checked against whether the supplier is approved, the amount limit, and whether sign-off is needed." },
  { label: "Infrastructure", headline: "Being able to deploy does not mean being allowed to change live systems.", detail: "Changes can be limited by environment, type of change, approved time window and required sign-off." },
];

export default function Home() {
  return (
    <main>
      <SiteHeader />
      <section className="hero hero-home">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-light">Parmana Systems</p>
            <h1>Independent evidence that <span>AI followed your policies.</span></h1>
            <p className="hero-lede">Know whether every action an AI took was within the limits you set, and whether it was carried out as allowed. We check this separately from the AI itself, so you do not have to take its word for it. Do not just trust that your AI followed the rules. Have proof that it did.</p>
            <div className="cta-row">
              <a className="button button-light" href={booking} target="_blank" rel="noopener noreferrer">Book a call</a>
              <a className="text-link text-link-light" href="/architecture">See how it works <span aria-hidden="true">↗</span></a>
            </div>
            <p className="hero-caption">For business leaders who are accountable for outcomes. For engineers who are responsible for how it runs.</p>
          </div>
          <div className="hero-visual" aria-label="Illustration of an AI request being checked against the limits you set">
            <div className="visual-topline"><span className="pulse" /> CHECKING A LIVE REQUEST</div>
            <div className="visual-request">
              <div className="visual-label">AI REQUEST</div>
              <div className="visual-amount">₹48,000</div>
              <p>Refund a customer</p>
              <div className="visual-meta"><span>Permission to refund</span><b className="status-ok">AVAILABLE</b></div>
              <div className="visual-meta"><span>Your limit for the AI</span><b className="status-warn">LIMIT ₹5,000</b></div>
            </div>
            <div className="visual-down">↓</div>
            <div className="visual-engine">
              <div className="engine-mark">P</div>
              <div><strong>Parmana</strong><small>Checks the request against your rules</small></div>
              <span className="engine-state">CHECKING</span>
            </div>
            <div className="visual-decision">
              <span className="decision-symbol">!</span>
              <div><strong>Approval needed</strong><small>The amount is above what the AI may approve alone</small></div>
            </div>
            <div className="visual-foot">Illustration. Your limits are set by your organization.</div>
          </div>
        </div>
        <div className="hero-gridline" aria-hidden="true" />
      </section>

      <section className="audience-section block">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">Two groups, one goal</p>
            <h2>Business leaders set the limits. Engineers make sure they hold.</h2>
            <p className="section-copy">Parmana lets you write down the limits you set for AI, and gives your engineers a reliable way to enforce them in real systems.</p>
          </div>
          <div className="audience-grid">
            <a className="audience-card audience-business" href="/business">
              <div className="audience-top"><span>01 / BUSINESS LEADERS</span><span className="audience-arrow">↗</span></div>
              <div className="audience-symbol">B</div>
              <h3>Decide what AI may do on its own.</h3>
              <p>Set the limits, decide when a person must approve, and show how you keep control.</p>
              <span className="audience-link">See the business view <b>→</b></span>
            </a>
            <a className="audience-card audience-engineering" href="/engineering">
              <div className="audience-top"><span>02 / ENGINEERS</span><span className="audience-arrow">↗</span></div>
              <div className="audience-symbol">E</div>
              <h3>Make sure the limits are enforced, not just written down.</h3>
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
            <h2>Access tells you what an AI can reach.<br /><span>Limits tell you what it may do.</span></h2>
          </div>
          <div className="problem-copy">
            <p>Login and permission controls matter. They decide which people, services and AI tools can get into a system.</p>
            <p>But an AI with permission to make payments may still not be allowed to pay a particular supplier, go over a set limit, or skip an approval.</p>
            <p>That decision belongs to your organization. It should not depend on how the AI reads its instructions.</p>
            <p>A limit written only in a prompt depends on the AI behaving well. A limit enforced outside the AI still holds when it does not.</p>
          </div>
        </div>
        <div className="wrap distinction-table">
          <div><span>CAN IT ACCESS THIS?</span><strong>Can this tool reach the system at all?</strong></div>
          <div><span>IS IT ALLOWED?</span><strong>Is this specific action within the limits we set?</strong></div>
          <div><span>CAN WE PROVE IT?</span><strong>Can we show what was decided and what was done?</strong></div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">How it works</p>
            <h2>Set the rules. Check every action. Keep proof.</h2>
            <p className="section-copy">Parmana sits between an AI&apos;s request and the system it wants to change.</p>
          </div>
          <div className="pillar-grid">
            {pillars.map((p) => <article className="pillar-card" key={p.n}><span>{p.n}</span><h3>{p.title}</h3><p>{p.text}</p></article>)}
          </div>
          <div className="flow-strip" aria-label="Your rules, decision, action and proof">
            <span>YOUR RULES</span><b>→</b><span>DECISION</span><b>→</b><span>ACTION</span><b>→</b><span>PROOF</span>
          </div>
        </div>
      </section>

      <section className="block block-soft">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">Where it matters</p>
            <h2>Important actions need clear limits.</h2>
            <p className="section-copy">The same idea applies anywhere AI software can change something that matters to your organization.</p>
          </div>
          <div className="scenario-grid">
            {scenarios.map((s) => <article className="scenario-card" key={s.label}><span>{s.label}</span><h3>{s.headline}</h3><p>{s.detail}</p></article>)}
          </div>
          <div className="section-bottom-link"><a className="text-link" href="/use-cases">See more examples <span>→</span></a></div>
        </div>
      </section>

      <section className="closing closing-home">
        <div className="wrap closing-inner">
          <p className="eyebrow eyebrow-light">Parmana Systems</p>
          <h2>Let AI work for your organization. Keep the limits in your hands.</h2>
          <p className="closing-copy">Tell us about one action you need to control. We will show you how the limits would be set and what proof you would get.</p>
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
