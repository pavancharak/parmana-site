import { HeroPanel } from "../components/HeroPanel";
import Link from "next/link";
import { CallToAction, Hero, Section, SectionHeading, StatusTag } from "../components/SiteChrome";
import { pageMetadata } from "../lib/metadata";
import { useCases } from "../lib/useCases";

export const metadata = pageMetadata(
  "Solutions: fintech, enterprise and regulated businesses",
  "How financial institutions, enterprises and regulated businesses keep autonomous agents within the authority they delegate, and how each action is recorded and verified.",
  "/solutions",
);

const segments = [
  {
    href: "/solutions/fintech",
    title: "Fintech and payments",
    question: "How do you let an agent move money without giving it unlimited refund or payment authority?",
    text: "Refund ceilings, eligibility rules and named approvals for larger amounts, checked before any payment system receives the request.",
  },
  {
    href: "/solutions/enterprise",
    title: "Enterprise operations",
    question: "How do you let agents act across ERP, CRM and internal APIs under one set of rules?",
    text: "One authority model for the systems an agent can reach, with each action checked against the record it touches before it runs.",
  },
  {
    href: "#regulated",
    title: "Regulated businesses",
    question: "How do you show an auditor what was authorized, what ran, and that the record was not changed?",
    text: "Signed decision and execution records that an outside party can verify with the public key the business chooses to trust.",
  },
];

const heroVisual = (
  <HeroPanel
    caption="Three segments, one authority model"
    items={[
      { label: "Fintech and payments", note: "Refund ceilings and named approvals" },
      { label: "Enterprise operations", note: "One authority model across ERP, CRM and APIs" },
      { label: "Regulated businesses", note: "Records an outside party can verify", tone: "highlight" },
    ]}
  />
);

export default function SolutionsPage() {
  return (
    <>
      <Hero
        eyebrow="Solutions"
        title="Where delegated authority matters most." visual={heroVisual}
      >
        <p>
          Each solution starts from the business problem. It explains why existing access controls are not enough on their own, where Parmana sits, and what the business gains. Status labels show what exists today.
        </p>
      </Hero>

      <Section tone="light" label="Solutions by segment">
        <SectionHeading eyebrow="Segments" title="Choose the business that matches your agents." />
        <div className="grid-cards">
          {segments.map((s) => (
            <article key={s.title} className="card card-link">
              <h2 className="h3">{s.title}</h2>
              <p className="body-text">{s.question}</p>
              <p className="body-text">{s.text}</p>
              <Link className="card-link-target" href={s.href}>
                Read the solution <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="soft" id="regulated" label="Regulated businesses">
        <SectionHeading
          eyebrow="Regulated businesses"
          title="Establish accountability, and let an outside party check the execution."
          text={
            <>
              <p>
                A regulated business has to show that an action was permitted at the time it happened, not only that a system log says it happened. Logs written by the system that acted cannot show, on their own, that the rule was right.
              </p>
              <p>
                Parmana records each decision and each release as a signed record. The record names the policy version it used. Anyone with the public key can verify it offline, without access to Parmana.
              </p>
            </>
          }
        />
        <ul className="checklist">
          <li>Where Parmana operates: between the agent and the business system, on actions that pass through its gateway.</li>
          <li>What the business gains: a record of each refusal and release that can be checked independently.</li>
          <li>What is not claimed: certification, regulatory approval or an independent audit. The site does not claim them.</li>
        </ul>
        <div className="cta-row" style={{ marginTop: "var(--space-6)" }}>
          <Link className="button button-ghost" href="/security">How the evidence is verified</Link>
        </div>
      </Section>

      <Section tone="light" label="Business workflows">
        <SectionHeading
          eyebrow="Workflows"
          title="Each workflow, labelled by what exists today."
          text={<p>The workflow pages describe what is delegated, what is checked, and what is recorded. Planned workflows are marked as designs.</p>}
        />
        <div className="grid-cards">
          {useCases.map((u) => (
            <article key={u.slug} className="card card-link">
              <StatusTag status={u.status} />
              <h3 className="h3">{u.name}</h3>
              <p className="body-text">{u.summary}</p>
              <Link className="card-link-target" href={`/solutions/workflows/${u.slug}`}>
                Read the workflow <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </Section>

      <CallToAction
        heading="Choose the workflow where authority matters most."
        text="Describe one workflow. We will map its delegated authority, the check it needs, and the record it would produce."
      />
    </>
  );
}
