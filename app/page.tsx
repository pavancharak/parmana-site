import Link from "next/link";
import { CtaRow, PrimaryCta, Section, SectionHead, TextLink } from "./components/ui";
import { DecisionPathDiagram, PromptGapDiagram, ThreeStageDiagram } from "./components/Diagrams";
import { RefundExample } from "./components/RefundExample";
import { pageMetadata } from "./lib/metadata";
import { bookingUrl } from "./lib/site";

export const metadata = pageMetadata(
  "Your business decisions should control AI, not its prompts",
  "Parmana makes sure the business decisions you approve are followed when AI agents act, and provides evidence of what happened.",
  "/",
);

const benefits = [
  {
    title: "Business decisions stay in control",
    text: "The rules your leaders set decide what AI may do. The wording of a prompt does not.",
  },
  {
    title: "Changes to approved requirements can be enforced",
    text: "When a decision changes, the new version is what gets checked for actions that pass through Parmana.",
  },
  {
    title: "AI cannot widen its own permissions",
    text: "An AI agent cannot expand the actions it is allowed to take, for actions that pass through Parmana.",
  },
  {
    title: "Human approvals are enforced",
    text: "Actions that need a person’s approval are held until that approval exists.",
  },
  {
    title: "What was authorized can be verified",
    text: "Businesses can check what was authorized and what actually happened.",
  },
  {
    title: "Confidence to give AI real work",
    text: "Clear boundaries that are enforced make it easier to let AI do work that matters.",
  },
];

const responsibilities = [
  "Business leaders make decisions.",
  "People approve actions where required.",
  "AI performs the permitted work.",
  "Parmana ensures the required checks and approvals are enforced before execution.",
];

const existingTools = [
  { tool: "Identity and access management (IAM)", does: "Controls who or what a system is, and what it can access." },
  { tool: "Databases", does: "Store information." },
  { tool: "API gateways", does: "Control access to APIs." },
  { tool: "AI guardrails", does: "Help guide how an AI behaves." },
  { tool: "Policy engines", does: "Evaluate the rules they are configured with." },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="hero">
        <div className="wrap hero__grid">
          <div>
            <span className="eyebrow">For business leaders</span>
            <h1>Your business decisions should control AI. Not its prompts.</h1>
            <p className="lede">
              As AI starts doing real work, businesses need to make sure their decisions are followed every time an
              action happens.
            </p>
            <p className="lede">
              Parmana makes sure AI acts within what your business has approved, and provides proof of what happened.
            </p>
            <div className="hero-example">
              <strong>In practice</strong>
              <p>
                Your rule says refunds over ₹5,000 need a person’s approval. An AI agent tries to refund ₹8,000. Parmana
                holds that refund until someone approves it, and records what happened.
              </p>
            </div>
            <CtaRow>
              <Link className="button button--primary" href="/platform">
                Explore Parmana
              </Link>
              <Link className="button button--ghost" href="/how-it-works">
                See How It Works
              </Link>
            </CtaRow>
          </div>
          <DecisionPathDiagram />
        </div>
      </section>

      {/* 2. The problem */}
      <Section tone="tint" label="The problem">
        <SectionHead eyebrow="The problem" title="A prompt is not a business decision.">
          <p>
            A developer can tell an AI agent what to do. But that instruction does not necessarily represent the latest
            decision made by business leadership.
          </p>
          <p>
            Business decisions change. Business requirements evolve. AI agents may continue operating with old
            instructions or make incorrect assumptions. Businesses need their actual decisions, rather than AI
            instructions, to determine what gets executed.
          </p>
        </SectionHead>
        <PromptGapDiagram />
      </Section>

      {/* 3. A real business example */}
      <Section label="A real business example">
        <SectionHead eyebrow="A real business example" title="Imagine AI handling your refunds.">
          <p>
            Imagine an online business. Its leadership has decided that refunds up to ₹5,000 can happen automatically,
            and that anything above requires human approval. The AI agent tries three refunds. Choose one to see how
            Parmana checks it before it runs.
          </p>
        </SectionHead>
        <div className="grid grid-2" style={{ alignItems: "start" }}>
          <div className="card">
            <h3>Business decision</h3>
            <p style={{ marginBottom: 0 }}>
              Refunds up to ₹5,000 are allowed automatically. Anything above requires human approval.
            </p>
          </div>
          <div className="card">
            <RefundExample />
          </div>
        </div>
      </Section>

      {/* 4. How it works */}
      <Section tone="tint" label="How it works">
        <SectionHead
          eyebrow="How it works"
          title="You decide. AI works. Parmana makes sure your decisions are followed."
        />
        <ThreeStageDiagram />
        <p className="note" style={{ marginTop: "1.75rem" }}>
          Parmana does not make business decisions. Business leaders remain responsible for them. Developers build and
          configure AI agents. Parmana makes sure the approved decisions are followed when the work is carried out.
        </p>
        <div style={{ marginTop: "1.5rem" }}>
          <TextLink href="/how-it-works">See the process step by step</TextLink>
        </div>
      </Section>

      {/* 5. Why existing tools are not enough */}
      <Section label="Existing tools">
        <SectionHead
          eyebrow="Existing tools"
          title="Giving AI access is not the same as controlling what it does."
        >
          <p>
            Most organizations already run tools that answer important questions, and each one does its own job. Access
            tells you that a system may use a service. It does not tell you that the specific action being requested is
            one the business has approved.
          </p>
        </SectionHead>
        <div className="table-wrap">
          <table className="compare">
            <thead>
              <tr>
                <th scope="col">Existing tool</th>
                <th scope="col">What it does</th>
              </tr>
            </thead>
            <tbody>
              {existingTools.map((t) => (
                <tr key={t.tool}>
                  <td>{t.tool}</td>
                  <td>{t.does}</td>
                </tr>
              ))}
              <tr className="is-parmana">
                <td>Parmana</td>
                <td>Makes sure approved business decisions are followed when AI performs actions, and proves the outcome.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="callout" style={{ marginTop: "2rem" }}>
          <p style={{ color: "var(--ink)", fontWeight: 600, marginBottom: "0.4rem" }}>
            Parmana addresses a different requirement.
          </p>
          <p style={{ marginBottom: 0 }}>
            It focuses on enforcing approved business decisions at the point where an action is executed, and on
            proving what happened. It is designed to sit alongside the tools you already use.
          </p>
        </div>
      </Section>

      {/* 6. Business value */}
      <Section tone="tint" label="Business value">
        <SectionHead eyebrow="Business value" title="Let AI work faster without losing control of your business.">
          <p>The benefits below apply to actions that pass through Parmana. Actions taken outside it are not checked.</p>
        </SectionHead>
        <ul className="grid grid-3" style={{ listStyle: "none", padding: 0, margin: 0, maxWidth: "none" }}>
          {benefits.map((b) => (
            <li key={b.title} className="card">
              <h3>{b.title}</h3>
              <p style={{ margin: 0, fontSize: "0.95rem" }}>{b.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 7. Human responsibility */}
      <Section label="Human responsibility">
        <div className="split">
          <div>
            <span className="eyebrow">Human responsibility</span>
            <h2>AI can do the work. People remain in control.</h2>
            <p>
              Parmana does not remove people from decisions. Business leaders still decide what is allowed, and people
              still approve the actions that need approval. Parmana makes sure those decisions and approvals are
              enforced before anything is executed.
            </p>
          </div>
          <ol className="card" style={{ paddingLeft: "3.25rem" }}>
            {responsibilities.map((r) => (
              <li key={r} style={{ margin: "0.6rem 0", color: "var(--ink)" }}>
                {r}
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* 8. Closing CTA */}
      <Section tone="ink" label="Next step">
        <div className="split" style={{ alignItems: "center" }}>
          <div>
            <h2 style={{ marginBottom: "0.5rem" }}>Let AI work at machine speed. Keep your business decisions in control.</h2>
          </div>
          <div>
            <p>Your business decides what is allowed. Parmana makes sure those decisions are followed when AI acts.</p>
            <CtaRow>
              <Link className="button button--light" href="/platform">
                Discover Parmana
              </Link>
              <a className="button button--ghost section-cta-ghost" href={bookingUrl} target="_blank" rel="noopener noreferrer">
                Discuss Your Use Case <span aria-hidden="true">↗</span>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </CtaRow>
            <p className="note" style={{ borderColor: "#4a5058", color: "#a9adb4", marginTop: "1.5rem" }}>
              Parmana is at prototype stage. The{" "}
              <Link href="/architecture" style={{ color: "#fff" }}>
                status and limits page
              </Link>{" "}
              lists what is built, what is partly built and what is planned.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
