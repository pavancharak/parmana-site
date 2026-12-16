import Link from "next/link";
import { CtaRow, PrimaryCta, Section, SectionHead, StatusTag, TextLink } from "./components/ui";
import { DecisionPathDiagram, LifecycleDiagram } from "./components/Diagrams";
import { pageMetadata } from "./lib/metadata";
import { bookingUrl, docsUrl } from "./lib/site";

export const metadata = pageMetadata(
  "Make sure your systems follow your decisions",
  "Business leaders decide what autonomous systems may do. Parmana makes those decisions enforceable when systems act, and gives independently verifiable evidence of what happened.",
  "/",
);

const steps = [
  { title: "Define", text: "The business sets rules, limits, conditions and required approvals." },
  { title: "Receive", text: "An autonomous system requests an action." },
  { title: "Check", text: "Parmana evaluates the request against the rules that apply." },
  { title: "Enforce", text: "Permitted actions proceed. Prohibited actions are blocked. Required approvals are respected." },
  { title: "Prove", text: "A signed record is produced that anyone can verify with a public key." },
];

const where = [
  { href: "/use-cases", title: "Customer refunds", text: "Refund limits, and a person's sign-off above them." },
  { href: "/use-cases", title: "Payments and transfers", text: "Amount caps, approved payees and approval thresholds." },
  { href: "/use-cases", title: "Procurement and vendor payments", text: "Only approved vendors, within approved budgets." },
  { href: "/use-cases", title: "Banking operations", text: "Actions that must never happen, and actions that need sign-off." },
  { href: "/use-cases", title: "Enterprise workflows", text: "Automated changes to records that need an audit trail." },
  { href: "/use-cases", title: "Agents in business applications", text: "What an agent may do in each system, and no more." },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero">
        <div className="wrap hero__grid">
          <div>
            <span className="eyebrow">Execution integrity infrastructure</span>
            <h1>Make sure your systems follow your decisions.</h1>
            <p className="lede">
              Business leaders decide what their systems are allowed to do. Parmana helps ensure those decisions are
              enforced when autonomous systems execute actions, with verifiable evidence of what happened.
            </p>
            <CtaRow>
              <PrimaryCta />
              <Link className="button button--ghost" href="/platform">
                Explore the Platform
              </Link>
            </CtaRow>
          </div>
          <DecisionPathDiagram />
        </div>
      </section>

      {/* Principle and outcome */}
      <Section tone="ink" label="Principle and outcome">
        <div className="split">
          <div>
            <span className="eyebrow">Run your business at AI speed</span>
            <h2>Keep your decisions in control.</h2>
            <p>
              Parmana ensures that business decisions are enforced at the point of execution, so autonomous systems
              operate within the boundaries defined by the business.
            </p>
          </div>
          <div>
            <p style={{ color: "#fff", fontWeight: 600, fontSize: "1.15rem", marginBottom: "1.5rem" }}>
              What the business decides is what the system must enforce.
            </p>
            <ul style={{ paddingLeft: "1.1em", marginBottom: "1.25rem" }}>
              <li>Business-defined rules are enforced before each action is released.</li>
              <li>Required human approvals are checked before release, for actions that go through Parmana.</li>
              <li>Actions outside the permitted boundaries are blocked.</li>
              <li>Execution produces verifiable evidence.</li>
            </ul>
            <p className="note" style={{ borderColor: "#4a5058", color: "#a9adb4" }}>
              These guarantees hold for actions routed through Parmana’s gateway. Actions a system takes without it are
              outside this boundary.
            </p>
          </div>
        </div>
      </Section>

      {/* 2. The problem */}
      <Section tone="tint" label="The problem">
        <SectionHead
          eyebrow="The problem"
          title="Your systems can have permission to act without having permission to perform every action."
        >
          <p>
            Access tells you a system is able to call a service. It does not tell you that the specific action it is
            requesting is one the business has allowed.
          </p>
        </SectionHead>
        <div className="grid grid-3">
          <article className="card">
            <h3>The rule</h3>
            <p>A company allows an AI agent to issue customer refunds up to ₹5,000. Above ₹5,000, a person must approve.</p>
          </article>
          <article className="card">
            <h3>The request</h3>
            <p>
              The agent has valid API credentials and requests a refund of <strong>₹50,000</strong>. The request is
              well formed and authenticated.
            </p>
          </article>
          <article className="card">
            <h3>The gap</h3>
            <p>
              The payment system may accept it, because the credentials are valid. The business never permitted that
              refund, and nothing at the point of action checked that it did.
            </p>
          </article>
        </div>
        <p className="lede" style={{ marginTop: "2.25rem", color: "var(--ink)", fontWeight: 600 }}>
          The problem is not whether a system can execute an action. The problem is whether it executes only what the
          business has allowed.
        </p>
      </Section>

      {/* 3. The missing layer */}
      <Section label="The missing layer">
        <SectionHead
          eyebrow="The missing layer"
          title="Business decisions must reach the point where actions happen."
        >
          <p>
            Organizations already use identity systems, API gateways, policy engines and approval workflows. Each one
            answers part of the question. None of them, on its own, gives a single guarantee that every autonomous
            action followed the business decision at the moment it ran.
          </p>
        </SectionHead>
        <p style={{ marginBottom: "1rem" }}>
          The question that is missing: <strong style={{ color: "var(--ink)" }}>does the requested action actually
          follow the business decision?</strong>
        </p>
        <LifecycleDiagram />
      </Section>

      {/* 4. The Parmana solution */}
      <Section tone="ink" label="The Parmana solution">
        <div className="split">
          <div>
            <span className="eyebrow">The Parmana solution</span>
            <h2>Put your business decisions into the execution path.</h2>
            <p>
              Parmana sits between the requesting system and the system that acts. It checks each requested action
              against the rules the business defined, before the action reaches the target system.
            </p>
            <p>
              It does not replace the controls you already run. It carries the business decision into the step where
              the action happens, across autonomous systems and several business applications.
            </p>
          </div>
          <ul className="grid" style={{ listStyle: "none", padding: 0, margin: 0, maxWidth: "none", gap: "1rem" }}>
            <li className="card" style={{ background: "rgba(255,255,255,0.04)", borderColor: "#34393f" }}>
              <h3 style={{ color: "#fff" }}>Permitted actions proceed</h3>
              <p style={{ margin: 0 }}>If the action matches a rule that allows it, it is released once.</p>
            </li>
            <li className="card" style={{ background: "rgba(255,255,255,0.04)", borderColor: "#34393f" }}>
              <h3 style={{ color: "#fff" }}>Prohibited actions are blocked</h3>
              <p style={{ margin: 0 }}>If no rule allows it, it is refused. Nothing is sent to the target system.</p>
            </li>
            <li className="card" style={{ background: "rgba(255,255,255,0.04)", borderColor: "#34393f" }}>
              <h3 style={{ color: "#fff" }}>Approvals are required</h3>
              <p style={{ margin: 0 }}>Where a rule needs a person, a signed approval for that exact action must exist.</p>
            </li>
          </ul>
        </div>
      </Section>

      {/* 5. How it works */}
      <Section label="How it works">
        <SectionHead eyebrow="How it works" title="Five steps from business rule to verified action.">
          <p>Each step is checked before the next one runs.</p>
        </SectionHead>
        <ol className="grid grid-4" style={{ listStyle: "none", padding: 0, margin: 0, maxWidth: "none", gap: "1rem" }}>
          {steps.map((s, i) => (
            <li key={s.title} className="card">
              <span className="step-number" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{s.title}</h3>
              <p style={{ margin: 0, fontSize: "0.95rem" }}>{s.text}</p>
            </li>
          ))}
        </ol>
        <div style={{ marginTop: "2rem" }}>
          <TextLink href="/how-it-works">Walk through the refund example step by step</TextLink>
        </div>
      </Section>

      {/* 6. Why existing infrastructure is not enough */}
      <Section tone="tint" label="Existing infrastructure">
        <SectionHead
          eyebrow="Complementary, not a replacement"
          title="Existing infrastructure answers different questions."
        >
          <p>Parmana is designed to sit alongside these systems. Each one still does its own job.</p>
        </SectionHead>
        <div className="table-wrap">
          <table className="compare">
            <thead>
              <tr>
                <th scope="col">Infrastructure</th>
                <th scope="col">What it does</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Identity and access (IAM)</td>
                <td>Manages who or what a system is, and what it can access.</td>
              </tr>
              <tr>
                <td>API gateway</td>
                <td>Controls and routes API traffic.</td>
              </tr>
              <tr>
                <td>Policy engine</td>
                <td>Evaluates the rules it is configured with.</td>
              </tr>
              <tr>
                <td>Approval workflow</td>
                <td>Routes requests to people for approval.</td>
              </tr>
              <tr>
                <td>AI guardrails</td>
                <td>Controls aspects of AI inputs and outputs.</td>
              </tr>
              <tr className="is-parmana">
                <td>Parmana</td>
                <td>
                  Makes sure the business decision is enforced at the point an action executes, and produces evidence
                  anyone can verify.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      {/* 7. Where it matters */}
      <Section label="Where it matters">
        <SectionHead eyebrow="Where it matters" title="Places where a wrong action has a real cost.">
          <p>Each use case starts from a business decision, the violation to prevent, and how Parmana enforces it.</p>
        </SectionHead>
        <div className="grid grid-3">
          {where.map((w) => (
            <Link key={w.title} href={w.href} className="card card--link">
              <h3>{w.title}</h3>
              <p style={{ margin: 0, fontSize: "0.95rem" }}>{w.text}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* 8. Evidence and verification */}
      <Section tone="tint" label="Evidence and verification">
        <div className="split">
          <div>
            <span className="eyebrow">Evidence and verification</span>
            <h2>Do not just record what happened. Prove what was permitted and what actually happened.</h2>
            <p>
              Each released action produces a signed record. The record states what was requested, which rule decided
              it, whether an approval was needed and present, and what was released. Refusals are recorded too.
            </p>
            <p>
              Anyone holding the trusted public key can check, offline, that a record is intact and matches that key.
              Verification shows integrity. It does not prove who controls the key.
            </p>
            <TextLink href="/architecture">See how verification works</TextLink>
          </div>
          <div className="card">
            <h3>What a record answers</h3>
            <ul style={{ paddingLeft: "1.1em", marginBottom: 0 }}>
              <li>What was requested, and when</li>
              <li>Which rule decided it, and the version in effect</li>
              <li>Whether a required approval was present</li>
              <li>What was released, or why it was refused</li>
              <li>Whether the record has been changed since it was signed</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Status strip: honest about stage */}
      <Section label="Status">
        <div className="callout">
          <p style={{ color: "var(--ink)", fontWeight: 600, marginBottom: "0.4rem" }}>
            Parmana is at prototype stage.
          </p>
          <p style={{ marginBottom: "0.75rem" }}>
            We do not claim sustained production volume, high availability, or an independent security audit. The
            Architecture page lists what is built, what is partly built, and what is planned.
          </p>
          <TextLink href="/architecture">Read the status and limits</TextLink>
        </div>
      </Section>

      {/* 9. Final CTA */}
      <Section tone="ink" label="Next step">
        <div className="split" style={{ alignItems: "center" }}>
          <h2 style={{ marginBottom: 0 }}>
            Give autonomous systems the ability to act without losing control of what they are allowed to do.
          </h2>
          <div>
            <p>Bring one workflow. We will walk through the decision, the boundary and the evidence for it.</p>
            <CtaRow>
              <a className="button button--light" href={bookingUrl} target="_blank" rel="noopener noreferrer">
                Discuss Your Use Case <span aria-hidden="true">↗</span>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
              <a className="button button--ghost" style={{ color: "#fff", borderColor: "#5a6068" }} href={docsUrl} target="_blank" rel="noopener noreferrer">
                Explore Developer Documentation <span aria-hidden="true">↗</span>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </CtaRow>
          </div>
        </div>
      </Section>
    </>
  );
}
