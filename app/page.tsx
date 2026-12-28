import { ArrowRight, BadgeCheck, FileText, Play, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { HeroFlow, StageFlow } from "./components/Diagrams";
import { CtaRow, BookCallButton, LinkButton, Section } from "./components/ui";
import { pageMetadata } from "./lib/metadata";

export const metadata = pageMetadata(
  "Autonomy at machine speed. Control by design. Accountability by proof.",
  "Parmana is execution control infrastructure. It ensures autonomous systems act only within the authority your business has granted, and proves what happened.",
  "/",
);

const challenges = [
  { who: "Refund agent", what: "Tries to refund $1,500. Its limit is $200.", result: "Stopped" },
  { who: "Procurement agent", what: "Raises a purchase order above the approved budget.", result: "Stopped" },
  { who: "Payment agent", what: "Sends a payment that needs finance approval.", result: "Held until approved" },
];

const stages = [
  { name: "Authority", text: "Your business defines what each autonomous system is allowed to do.", icon: <FileText size={20} /> },
  { name: "Authorization", text: "Parmana validates each requested action against that authority before it runs.", icon: <ShieldCheck size={20} /> },
  { name: "Execution", text: "Only approved actions reach the business system, for actions routed through the gateway.", icon: <Play size={20} /> },
  { name: "Evidence", text: "You receive a record of what was authorized, what was executed and what happened.", icon: <BadgeCheck size={20} /> },
];

const systems = ["Payment platforms", "ERP systems", "CRM systems", "Banking applications", "Procurement platforms", "Internal APIs"];

const useCases = [
  { title: "Payments", text: "AI-initiated payments follow approved limits and conditions.", status: "Refunds in test mode" },
  { title: "Banking and refunds", text: "Refunds stay within the financial limits you authorize.", status: "Refunds in test mode" },
  { title: "Procurement", text: "Purchase orders stay within approved budgets and delegated authority.", status: "Conceptual" },
  { title: "Finance", text: "Financial actions follow the approvals your business requires.", status: "Conceptual" },
  { title: "Enterprise operations", text: "AI-driven business actions stay within organisational authority.", status: "GitHub connector tested directly" },
];

export default function HomePage() {
  return (
    <>
      <section className="hero hero--a">
        <div className="wrap hero-inner">
          <h1>Autonomy at machine speed. Control by design. Accountability by proof.</h1>
          <p className="lede">
            Parmana is execution control infrastructure. It ensures autonomous systems act only within the authority your
            business has granted, and proves what happened.
          </p>
          <CtaRow>
            <BookCallButton />
            <LinkButton href="/how-it-works" label="See How It Works" />
          </CtaRow>
          <HeroFlow />
        </div>
      </section>

      <Section title="AI can propose. Systems can execute. But who ensures the action is authorized?" intro="Having access to a system does not mean an autonomous system should be allowed to perform every action in it. Identity systems, API gateways and policy engines answer different questions.">
        <ul className="card-grid card-grid--3">
          {challenges.map((c) => (
            <li key={c.who} className="card">
              <h3>{c.who}</h3>
              <p>{c.what}</p>
              <p className="tag-line">{c.result}</p>
            </li>
          ))}
        </ul>
        <p className="closing">Your business decisions should remain in control, even when AI executes.</p>
        <p className="muted small">Examples are illustrative.</p>
      </Section>

      <Section tone="tint" title="Authority is defined by the business. Parmana enforces it before execution." intro="Parmana sits between an autonomous system's request and the business system, and checks each action first.">
        <StageFlow stages={stages} />
        <p className="small muted">Restricted actions are stopped or sent for approval. Parmana records the decision and the execution.</p>
      </Section>

      <Section title="You don’t need to replace your business software to prepare for AI." intro="Parmana is designed to work alongside the systems you already run.">
        <ul className="chips" aria-label="Systems Parmana is designed for">
          {systems.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </Section>

      <Section tone="tint" title="Prepare every business function for autonomous execution.">
        <ul className="card-grid card-grid--5">
          {useCases.map((u) => (
            <li key={u.title} className="card card--compact">
              <h3>{u.title}</h3>
              <p>{u.text}</p>
              <p className="small muted">{u.status}</p>
            </li>
          ))}
        </ul>
        <p className="cta-inline">
          <Link href="/use-cases">
            See the use cases <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </p>
      </Section>

      <Section title="Giving AI access is easy. Keeping business authority in control is essential.">
        <div className="compare-table" role="table" aria-label="How Parmana differs from access and policy tools">
          <div className="compare-row" role="row">
            <p role="cell"><strong>Access systems</strong></p>
            <p role="cell">Decide who or what can reach a resource.</p>
          </div>
          <div className="compare-row" role="row">
            <p role="cell"><strong>Business policies</strong></p>
            <p role="cell">Describe what should be permitted.</p>
          </div>
          <div className="compare-row compare-row--highlight" role="row">
            <p role="cell"><strong>Parmana</strong></p>
            <p role="cell">Checks that each AI-initiated action is within the authority granted, and records the evidence.</p>
          </div>
        </div>
        <p className="small muted">
          Parmana adds an execution control layer. It does not replace identity systems, API gateways, policy engines or AI models.
        </p>
      </Section>

      <section className="final-cta">
        <div className="wrap">
          <h2>Build autonomous systems without surrendering business authority.</h2>
          <p className="lede">Keep your existing systems. Let autonomous systems act. Keep authority, and proof of it, in your hands.</p>
          <CtaRow>
            <BookCallButton />
            <LinkButton href="/about#team" label="Talk to Our Team" variant="ghost" />
          </CtaRow>
        </div>
      </section>
    </>
  );
}
