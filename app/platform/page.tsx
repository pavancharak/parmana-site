import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { LifecycleFlow, PlatformFlow } from "../components/Diagrams";
import { positioning } from "../lib/positioning";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "Platform: an enforcement boundary between business authority and execution",
  "How Parmana declares delegated authority, authorizes each action, enforces it before execution, and proves the outcome with signed evidence.",
  "/platform",
);

const stages = positioning.stages.map((s) => ({ label: s.label.toUpperCase(), text: s.text }));

const today = [
  "Versioned policies with explicit rules, evaluated in order. If no rule matches, the action is refused.",
  "Signed approvals for a specific action and amount, usable once.",
  "Per-agent authority grants with limits, opt-in per policy.",
  "Connector credentials held inside the gateway on supported paths, so the agent never receives them.",
  "Signed records that anyone can verify offline with the public key they trust.",
  "An operator kill switch that refuses new execution, off unless enabled.",
];

const notYet = [
  "Actions that an agent takes by calling your systems directly, without passing through Parmana. Planned.",
  "Protection against a process on the same host reading connector credentials. Known gap.",
  "Sustained volume, high availability and multi-tenant production operation. Not yet claimed.",
];

export default function PlatformPage() {
  return (
    <>
      <Hero
        eyebrow="Platform"
        title="An enforcement boundary between business authority and machine execution."
        actions={
          <>
            <a className="button button-primary" href="/how-it-works">See How It Works</a>
            <a className="button button-ghost" href="/evidence">Read the evidence</a>
          </>
        }
      >
        <p>{positioning.category}</p>
      </Hero>

      <Section tone="light" label="Four stages">
        <SectionHeading
          eyebrow="Authority, authorization, execution, evidence"
          title={positioning.operatingPrinciple}
          text={<p>Each stage answers one question the business needs answered before an AI-driven action can be trusted.</p>}
        />
        <LifecycleFlow
          steps={stages.map((s) => ({ label: s.label, text: s.text }))}
          highlight={[1, 2]}
          caption="Authorization and execution are where Parmana enforces the boundary. Authority sets the limits, and evidence records the outcome."
        />
      </Section>

      <Section tone="soft" label="How Parmana works">
        <SectionHeading
          eyebrow="How it works"
          title="Business authority, enforced at the boundary, proven afterwards."
          text={<p>An action is either authorized and proceeds, or unauthorized and is rejected before it reaches the protected system.</p>}
        />
        <PlatformFlow />
      </Section>

      <Section tone="light" label="Available today and limits">
        <div className="grid-2">
          <div>
            <SectionHeading eyebrow="Implemented" title="What works in the current prototype" />
            <ul className="checklist">
              {today.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Not yet" title="What is not covered yet" />
            <ul className="checklist">
              {notYet.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CallToAction
        heading="See how a delegated action would be enforced in your business."
        text="Bring one workflow. We’ll show the authority to declare, where the boundary sits, and what the evidence would look like."
      />
    </>
  );
}
