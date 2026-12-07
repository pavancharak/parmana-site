import type { Metadata } from "next";
import Image from "next/image";
import { AuthorizationDemo } from "./components/AuthorizationDemo";
import { bookingUrl, siteName } from "./lib/site";

const homeTitle = `${siteName} | Your credentials are valid. But is your action authorized?`;
const homeDescription =
  "Valid credentials do not guarantee authorized actions. Parmana enforces the authority your business delegates before an action executes, and keeps verifiable evidence of the decision.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: { title: homeTitle, description: homeDescription, url: "/", siteName, type: "website" },
  twitter: { card: "summary_large_image", title: homeTitle, description: homeDescription },
};

const problemScenarios = [
  {
    title: "Stolen but valid credentials",
    text: "An attacker uses a real user’s credentials. Every login check passes, because the credentials are genuine.",
  },
  {
    title: "Access beyond the job",
    text: "An administrator reaches resources outside their legitimate responsibility. Their role allows the access, so nothing stops it.",
  },
  {
    title: "An API key used out of scope",
    text: "A key issued for one purpose is used for operations it was never meant to cover.",
  },
  {
    title: "An AI agent over its limit",
    text: "An agent with valid credentials issues a refund larger than the amount the business delegated to it.",
  },
  {
    title: "A service account acting unasked",
    text: "An authenticated service account performs an operation that nobody authorized. The system sees a valid identity and a valid request.",
  },
];

const securityLayers = [
  { layer: "Authentication", question: "Who are you?", role: "Confirms the identity behind a request." },
  { layer: "Identity and access management (IAM)", question: "What permissions have been assigned?", role: "Records which roles and permissions an identity holds." },
  { layer: "API gateway", question: "Can this request reach this API?", role: "Controls access to endpoints, and validates credentials and traffic at the edge." },
  { layer: "Policy engine", question: "Does the request satisfy the configured rules?", role: "Evaluates requests against the rules it has been given." },
  { layer: "AI guardrails", question: "Does the model’s proposed behaviour satisfy its constraints?", role: "Shapes and screens what a model proposes to do." },
  { layer: "Parmana", question: "Is this action within the authority the business delegated, and is that authority enforced before execution?", role: "Compares each requested action with the delegated authority, and stops anything outside it before it runs." },
];

const stages = [
  {
    key: "AUTHORITY",
    title: "Define what is delegated",
    text: "The business sets the boundaries: which agent or user may act, for which merchants or systems, up to what amount, and which actions need an explicit approval.",
  },
  {
    key: "AUTHORIZATION",
    title: "Evaluate each request",
    text: "Each requested action is checked against the applicable authority and constraints. The same rules and the same request produce the same decision, and anything the rules do not cover is denied.",
  },
  {
    key: "EXECUTION",
    title: "Enforce before it runs",
    text: "The authorization decision is enforced before the protected operation executes. A denied action does not reach the system it would change.",
  },
  {
    key: "EVIDENCE",
    title: "Record the decision",
    text: "The decision and its result are signed, so anyone with the public key can check that the record has not been changed since it was signed.",
  },
];

const useCases = [
  {
    title: "Banking and financial operations",
    text: "Limits on transfers and approvals that a system or agent may act on, with a record of each decision.",
  },
  {
    title: "Payment processing",
    text: "Refunds and payouts checked against the amount, merchant and conditions the business set.",
  },
  {
    title: "AI-powered refunds",
    text: "An assistant may refund up to a limit, for an eligible transaction, with a named approval for anything above it.",
  },
  {
    title: "Enterprise ERP and CRM workflows",
    text: "Changes to records, pricing or customer data limited to the scope each user or agent was given.",
  },
  {
    title: "Autonomous procurement",
    text: "Purchase orders checked against approved suppliers, budgets and spending categories before they are placed.",
  },
  {
    title: "AI agents accessing business APIs",
    text: "Each call an agent makes to a business API is checked against what the business delegated, not only against its credentials.",
  },
];

const architecture = [
  {
    title: "Authority definition",
    text: "Delegated authority is written down as rules: the actions, amounts, merchants or systems in scope, and the approvals each action needs.",
  },
  {
    title: "Credential and scope validation",
    text: "Parmana confirms who is acting and that the request falls within the scope that identity was given. This complements authentication; it does not replace it.",
  },
  {
    title: "Deterministic authorization",
    text: "Rules are evaluated in order, the first matching rule decides, and no matching rule denies. The same inputs produce the same result.",
  },
  {
    title: "Execution enforcement",
    text: "The decision is applied before the protected operation runs. An action that is not authorized does not reach that operation.",
  },
  {
    title: "Cryptographic signing and verification",
    text: "Each decision is signed with Ed25519 by default. ML-DSA-65, a post-quantum signature, can be configured, and a hybrid mode signs with both. Verification uses the public keys and does not require trusting Parmana’s servers.",
  },
  {
    title: "Tamper-evident evidence",
    text: "Any change to a signed record breaks its signature, so an altered record fails verification.",
  },
  {
    title: "Integration with existing systems",
    text: "Parmana sits in front of the operations you route through it. Your identity provider, API gateway and policy engine keep their roles.",
  },
];

export default function HomePage() {
  return (
    <div className="home-brief">
      {/* 1. Hero */}
      <section className="hb-hero" aria-labelledby="hero-title">
        <div className="hb-wrap">
          <p className="hb-eyebrow">Parmana Systems</p>
          <h1 id="hero-title" className="hb-display">Your credentials are valid. But is your action authorized?</h1>
          <p className="hb-lede">
            Your systems authenticate users. Your APIs validate credentials. But who ensures that every requested action stays within the authority your business actually granted?
          </p>
          <div className="hb-actions">
            <a className="hb-button hb-button-primary" href="/how-it-works">Explore How It Works</a>
            <a className="hb-button hb-button-ghost" href="#demonstration">See a Live Demonstration</a>
          </div>
          <p className="hb-tagline">Keep control when software and AI act for your business.</p>
        </div>
      </section>

      {/* 2. Problem */}
      <section className="hb-section" aria-labelledby="problem-title">
        <div className="hb-wrap">
          <p className="hb-eyebrow">The problem</p>
          <h2 id="problem-title" className="hb-h2">Valid access can still produce unauthorized actions.</h2>
          <p className="hb-body">
            Authentication success does not mean authorization success. Each of these actions can pass every identity and access check and still be outside what the business allowed.
          </p>
          <ol className="hb-cards hb-cards-numbered">
            {problemScenarios.map((s, i) => (
              <li key={s.title} className="hb-card">
                <span className="hb-card-index" aria-hidden="true">{i + 1}</span>
                <h3 className="hb-h3">{s.title}</h3>
                <p className="hb-body-sm">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="hb-callout">
            <strong>Authentication establishes identity.</strong> Authorization establishes what an identity is permitted to do. Parmana ensures that delegated authority is enforced before an action reaches execution.
          </p>
        </div>
      </section>

      {/* 3. Demonstration */}
      <section className="hb-section hb-section-alt" aria-labelledby="demo-title">
        <div className="hb-wrap">
          <p className="hb-eyebrow">Demonstration</p>
          <h2 id="demo-title" className="hb-h2">The same credentials, two different outcomes.</h2>
          <p className="hb-body">
            An AI agent has valid API credentials and asks for a refund of ₹50,000. The business delegated up to ₹5,000, for Merchant A only. Change the amount or the merchant to see how the decision changes.
          </p>
          <AuthorizationDemo />
        </div>
      </section>

      {/* 4. Why existing security is not enough */}
      <section className="hb-section" aria-labelledby="layers-title">
        <div className="hb-wrap">
          <p className="hb-eyebrow">Why existing security is not enough</p>
          <h2 id="layers-title" className="hb-h2">Each control answers a different question.</h2>
          <p className="hb-body">
            Authentication, IAM, API gateways, policy engines and AI guardrails are all necessary. None of them, on its own, confirms that a specific action is within the authority the business delegated and that this was enforced before execution.
          </p>
          <div className="hb-table-wrap" role="region" aria-label="Control comparison" tabIndex={0}>
            <table className="hb-table">
              <thead>
                <tr>
                  <th scope="col">Control</th>
                  <th scope="col">Question it answers</th>
                  <th scope="col">What it does</th>
                </tr>
              </thead>
              <tbody>
                {securityLayers.map((row) => (
                  <tr key={row.layer} className={row.layer === "Parmana" ? "hb-row-highlight" : undefined}>
                    <th scope="row">{row.layer}</th>
                    <td>{row.question}</td>
                    <td>{row.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="hb-body-sm hb-note">
            These controls are not incapable of authorization. Parmana addresses one specific problem: enforcing the authority a business has delegated across autonomous execution. It is not an authentication provider, an IAM replacement, an API gateway or an AI guardrail.
          </p>
        </div>
      </section>

      {/* 5. How Parmana works */}
      <section className="hb-section hb-section-alt" aria-labelledby="how-title">
        <div className="hb-wrap">
          <p className="hb-eyebrow">How Parmana works</p>
          <h2 id="how-title" className="hb-h2">Four connected stages, from the business’s delegation to its record.</h2>

          <figure className="hb-diagram" aria-labelledby="diagram-caption">
            <ol className="hb-flow">
              <li className="hb-flow-node">Your system or agent requests an action</li>
              <li className="hb-flow-arrow" aria-hidden="true">→</li>
              <li className="hb-flow-node hb-flow-node-accent">Parmana evaluates the request against the delegated authority</li>
              <li className="hb-flow-arrow" aria-hidden="true">→</li>
              <li className="hb-flow-node">Allowed: the operation runs once</li>
            </ol>
            <p className="hb-flow-branch">Denied: the operation is stopped before execution</p>
            <p className="hb-flow-branch hb-flow-branch-accent">Either way: a signed decision record is kept as evidence</p>
            <figcaption id="diagram-caption" className="hb-body-sm">
              Request path. Parmana sits between the request and the protected operation, and produces a signed record of each decision.
            </figcaption>
          </figure>

          <ol className="hb-stages">
            {stages.map((s, i) => (
              <li key={s.key} className="hb-stage">
                <p className="hb-stage-key">
                  <span className="hb-stage-num" aria-hidden="true">{i + 1}</span> {s.key}
                </p>
                <h3 className="hb-h3">{s.title}</h3>
                <p className="hb-body-sm">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Use cases */}
      <section className="hb-section" aria-labelledby="usecases-title">
        <div className="hb-wrap">
          <p className="hb-eyebrow">Real business applications</p>
          <h2 id="usecases-title" className="hb-h2">Where delegated authority matters.</h2>
          <p className="hb-body-sm hb-note">These are illustrations of where the approach applies, not published customer results.</p>
          <ul className="hb-cards">
            {useCases.map((u) => (
              <li key={u.title} className="hb-card">
                <h3 className="hb-h3">{u.title}</h3>
                <p className="hb-body-sm">{u.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Technical architecture */}
      <section id="architecture" className="hb-section hb-section-alt" aria-labelledby="arch-title">
        <div className="hb-wrap">
          <p className="hb-eyebrow">Technical architecture</p>
          <h2 id="arch-title" className="hb-h2">How the pieces fit together.</h2>
          <ul className="hb-arch">
            {architecture.map((a) => (
              <li key={a.title} className="hb-arch-item">
                <h3 className="hb-h3">{a.title}</h3>
                <p className="hb-body-sm">{a.text}</p>
              </li>
            ))}
          </ul>
          <div className="hb-callout">
            <p>
              <strong>What the signature proves.</strong> It proves that the record has not been altered since it was signed, and that the key holder signed it.
            </p>
            <p>
              <strong>What it does not prove.</strong> A valid signature does not prove that the underlying business event happened as recorded, or that the rules themselves were right or lawful. Integrity of the record and truth of the event are separate questions.
            </p>
          </div>
        </div>
      </section>

      {/* Team (kept so the site’s footer link to /#team still works) */}
      <section id="team" className="hb-section" aria-labelledby="team-title">
        <div className="hb-wrap">
          <p className="hb-eyebrow">Team</p>
          <h2 id="team-title" className="hb-h2">The team behind Parmana</h2>
          <p className="hb-body">
            Parmana is built by a father and son team: Mohinder Singh Charak, father, and Pavan Dev Singh Charak, son. They are working on the execution trust problem in autonomous systems.
          </p>
          <div className="hb-team">
            <div className="hb-card">
              <Image
                src="/team/pavan-charak.png"
                alt="Photo of Pavan Dev Singh Charak"
                width={120}
                height={120}
                unoptimized
                style={{ borderRadius: "50%", objectFit: "cover", width: 120, height: 120 }}
              />
              <h3 className="hb-h3">Pavan Dev Singh Charak</h3>
              <p className="hb-body-sm">Son</p>
              <p className="hb-body-sm">
                <a href="https://www.linkedin.com/in/pavancharak/" target="_blank" rel="noopener noreferrer">
                  LinkedIn <span aria-hidden="true">↗</span>
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </p>
            </div>
            <div className="hb-card">
              <Image
                src="/team/mohinder-singh-charak.png"
                alt="Photo of Mohinder Singh Charak"
                width={120}
                height={120}
                unoptimized
                style={{ borderRadius: "50%", objectFit: "cover", width: 120, height: 120 }}
              />
              <h3 className="hb-h3">Mohinder Singh Charak</h3>
              <p className="hb-body-sm">Father</p>
              <p className="hb-body-sm">
                <a href="https://www.linkedin.com/in/mohinder-singh-charak-b246bb346/" target="_blank" rel="noopener noreferrer">
                  LinkedIn <span aria-hidden="true">↗</span>
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Final CTA */}
      <section className="hb-final" aria-labelledby="final-title">
        <div className="hb-wrap">
          <h2 id="final-title" className="hb-h2">Your systems already know who has access.</h2>
          <p className="hb-lede">Make sure they know what that access actually permits.</p>
          <div className="hb-actions">
            <a className="hb-button hb-button-primary" href={bookingUrl} target="_blank" rel="noopener noreferrer">
              Request a Demonstration <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <a className="hb-button hb-button-ghost" href="#architecture">Explore the Technical Architecture</a>
          </div>
        </div>
      </section>
    </div>
  );
}
