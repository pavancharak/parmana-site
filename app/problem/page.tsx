import Link from "next/link";
import { MissingLayerDiagram } from "../components/Diagrams";
import { CtaRow, PrimaryCta, PageHero, Section, SectionHead, TextLink } from "../components/ui";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "The Problem",
  "Business decisions about what autonomous systems may do are not always enforced when those systems act. Why that gap exists, and what closing it requires.",
  "/problem",
);

export default function ProblemPage() {
  return (
    <>
      <PageHero eyebrow="The problem" title="A prompt is not a business decision.">
        <p>
          Leaders define what their systems may do, how much they may spend, which actions need approval and what
          must never happen. A developer can describe those decisions in a prompt, but a prompt is an instruction, not the decision itself. Business decisions change, and an AI agent may keep working from old instructions or make wrong assumptions. The decisions only matter if the AI that acts follows them.
        </p>
      </PageHero>

      <Section label="What leaders decide">
        <div className="split">
          <div>
            <SectionHead eyebrow="The business decision" title="What leaders decide about autonomous systems." />
            <ul>
              <li>What actions a system can perform.</li>
              <li>How much money it can spend or transfer.</li>
              <li>Which actions require a person’s approval.</li>
              <li>Which conditions must be met first.</li>
              <li>What actions must never happen.</li>
            </ul>
            <p>
              These are business decisions. They are only meaningful if the systems executing actions actually follow
              them, at the moment each action runs.
            </p>
          </div>
          <div className="card">
            <h3>Two questions that sound alike</h3>
            <p>
              <strong style={{ color: "var(--ink)" }}>Can this system perform this action?</strong> That is a question
              about access, and access controls answer it.
            </p>
            <p style={{ marginBottom: 0 }}>
              <strong style={{ color: "var(--ink)" }}>Did the business allow this action, in this amount, for this
              case, without the required approval?</strong> That is a question about the decision, and it has to be
              answered where the action happens.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="tint" label="A worked example">
        <SectionHead eyebrow="Example" title="A refund of ₹50,000, where the limit is ₹5,000.">
          <p>
            A company allows an AI agent to issue customer refunds up to ₹5,000. A refund above ₹5,000 requires human
            approval. The agent has valid API credentials and sends a request for ₹50,000.
          </p>
        </SectionHead>
        <div className="grid grid-2">
          <article className="card">
            <h3>What goes wrong without enforcement</h3>
            <p>
              The payment system checks that the credentials are valid, and they are. It may accept the request. The
              approval that the business required never happened, and nothing at the point of action noticed.
            </p>
          </article>
          <article className="card">
            <h3>What changes with enforcement</h3>
            <p style={{ marginBottom: 0 }}>
              The request is checked against the ₹5,000 rule before it reaches the payment system. It is above the
              limit and has no approval, so it is blocked. Nothing is released, and the refusal is recorded.
            </p>
          </article>
        </div>
        <p className="lede" style={{ marginTop: "2rem", color: "var(--ink)", fontWeight: 600 }}>
          The problem is not whether a system can execute an action. The problem is whether it executes only what the
          business has allowed.
        </p>
        <TextLink href="/how-it-works">Walk through the same refund step by step</TextLink>
      </Section>

      <Section label="The missing layer">
        <SectionHead
          eyebrow="The missing layer"
          title="Business decisions must reach the point where actions happen."
        >
          <p>
            The business decision is set in one place. The system configuration is set in another. The action request
            arrives later, and the execution happens last. Each stage can be correct on its own, and still not
            guarantee that the action that ran matched the decision.
          </p>
        </SectionHead>
        <MissingLayerDiagram />
      </Section>

      <Section tone="tint" label="Why this is hard with autonomous systems">
        <div className="grid grid-3">
          <article className="card">
            <h3>Many paths</h3>
            <p>An agent may reach a payment system, a CRM and an ERP through separate integrations, each with its own rules.</p>
          </article>
          <article className="card">
            <h3>Fast actions</h3>
            <p>Autonomous systems act in seconds, often without a person watching each step.</p>
          </article>
          <article className="card">
            <h3>Hard to reconstruct</h3>
            <p>After the fact, logs show that something ran. They rarely show which decision allowed it, and whether that decision was current.</p>
          </article>
        </div>
      </Section>

      <Section label="What closing the gap requires">
        <SectionHead eyebrow="What closing the gap requires" title="A check at the point of action, and proof of the result.">
          <p>
            Organizations need a reliable way to carry business decisions to the point where actions happen, and a record that
            an auditor or a counterparty can verify without trusting the system that produced it.
          </p>
        </SectionHead>
        <ol className="grid grid-3" style={{ listStyle: "none", padding: 0, margin: 0, maxWidth: "none" }}>
          <li className="card">
            <span className="step-number" aria-hidden="true">1</span>
            <h3>Decide in advance</h3>
            <p style={{ margin: 0 }}>Rules, limits and approvals are written down and versioned.</p>
          </li>
          <li className="card">
            <span className="step-number" aria-hidden="true">2</span>
            <h3>Check each action</h3>
            <p style={{ margin: 0 }}>Each requested action is evaluated against those rules before it runs.</p>
          </li>
          <li className="card">
            <span className="step-number" aria-hidden="true">3</span>
            <h3>Keep the proof</h3>
            <p style={{ margin: 0 }}>The decision and the outcome are recorded so they can be checked later.</p>
          </li>
        </ol>
        <CtaRow>
          <PrimaryCta />
          <Link className="button button--ghost" href="/platform">
            Explore the Platform
          </Link>
        </CtaRow>
      </Section>
    </>
  );
}
