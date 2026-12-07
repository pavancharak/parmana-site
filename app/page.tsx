import type { Metadata } from "next";
import Image from "next/image";
import { CallToAction, Hero, Section, SectionHeading } from "./components/SiteChrome";
import { AuthorityBoundary, LifecycleFlow, PlatformFlow } from "./components/Diagrams";
import { AuthorizationDemo } from "./components/AuthorizationDemo";
import { positioning } from "./lib/positioning";
import { inquiryUrl, siteName } from "./lib/site";

const homeTitle = "Parmana Systems | Trust Infrastructure for Decisions";
const homeDescription =
  "Keep control when AI acts for your business. Parmana ensures AI agents exercise only the authority delegated to them, and provides cryptographic evidence that execution stayed within it.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: { title: homeTitle, description: homeDescription, url: "/", siteName, type: "website" },
  twitter: { card: "summary_large_image", title: homeTitle, description: homeDescription },
};

const team = [
  { name: "Pavan Dev Singh Charak", role: "Son", photo: "/team/pavan-charak.png", linkedin: "https://www.linkedin.com/in/pavancharak/" },
  { name: "Mohinder Singh Charak", role: "Father", photo: "/team/mohinder-singh-charak.png", linkedin: "https://www.linkedin.com/in/mohinder-singh-charak-b246bb346/" },
];

const refundQuestions = [
  "Was the amount permitted?",
  "Was the transaction eligible?",
  "Was the requested action within its assigned purpose?",
];

const useCaseNames = [
  "AI-initiated refunds and payment operations",
  "Vendor payments and financial approvals",
  "CRM updates and customer account operations",
  "ERP transactions and business process execution",
  "AI agents accessing sensitive business records",
  "Delegated actions across multiple enterprise systems",
];

const authoritySteps = [
  "The business delegates authority in explicit, versioned rules.",
  "The AI agent proposes an action. It cannot grant itself authority.",
  "Parmana receives the execution request before it reaches the business system.",
  "A deterministic check confirms that this action falls within the delegated authority.",
  "An authorized action proceeds. An unauthorized or out-of-scope request is denied.",
  "The decision and the outcome are recorded as signed evidence that anyone can verify.",
];

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow={positioning.category}
        title={positioning.heroTitle}
        actions={
          <>
            <a className="button button-primary" href="/platform">Explore Parmana</a>
            <a className="button button-ghost" href="/technology">Explore the Technology</a>
          </>
        }
        visual={<AuthorityBoundary />}
      >
        {positioning.heroSupport.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Hero>

      <Section tone="soft" label="Valid credentials do not mean valid authority">
        <SectionHeading
          eyebrow="The problem"
          title="Valid credentials do not mean valid authority."
          text={<p>{positioning.supporting}</p>}
        />
        <ol className="rule-list" aria-label="Five layers of control">
          {positioning.credentialLayers.map((layer, i) => (
            <li key={layer.title}>
              <p className="rule-item-title">
                <span className="visually-hidden">{i + 1}. </span>
                {layer.title}
              </p>
              <p className="rule-item-text">{layer.text}</p>
            </li>
          ))}
        </ol>
        <div className="card" style={{ marginTop: "var(--space-6)" }}>
          <p className="eyebrow">A payment example</p>
          <p className="body-text">
            An AI agent has valid access to a payment system. It receives a request to issue a refund. The credentials are valid and the API is accessible. The request may even satisfy a generic policy.
          </p>
          <p className="body-text">But was this particular refund within the authority delegated to the agent?</p>
          <ul className="checklist">
            {refundQuestions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
          <p className="body-text">
            Parmana checks that the action is authorized before it executes, and keeps verifiable evidence of what happened afterwards.
          </p>
        </div>
      </Section>

      <Section tone="light" label="Authority, authorization, execution, evidence">
        <SectionHeading
          eyebrow="The four-part model"
          title={positioning.operatingPrinciple}
          text={<p>{positioning.principle} The four stages form one connected model, and each one depends on the one before it.</p>}
        />
        <LifecycleFlow
          steps={positioning.stages.map((s) => ({ label: s.label, text: s.text }))}
          highlight={[1, 2]}
          caption="Parmana enforces the boundary at the authorization and execution stages, and records the outcome as evidence."
        />
      </Section>

      <Section tone="dark" label="Financial refunds">
        <SectionHeading
          eyebrow="Primary use case: refunds"
          title="An agent asks for ₹25,000 against a ₹5,000 delegated limit."
          text={<p>The request is refused before it reaches the payment system, and the decision is recorded. The example is illustrative.</p>}
        />
        <a className="button button-light" href="/how-it-works">See the refund walkthrough</a>
      </Section>

      <div className="home-brief">
        <Section tone="dark" label="Authorization demonstration">
          <SectionHeading
            eyebrow="Illustration"
            title="The same credentials can produce two different outcomes."
            text={<p>Valid credentials establish who is acting. The delegated limit decides whether the action runs. Change the request below to see each check.</p>}
          />
          <AuthorizationDemo />
        </Section>
      </div>

      <Section tone="light" label="Architecture">
        <SectionHeading
          eyebrow="Architecture"
          title="The AI agent proposes. The independent control layer decides whether the action may execute."
          text={
            <>
              <p>Parmana does not control how a model reasons. It checks the action that was proposed, against the authority the business delegated, before that action reaches a business system.</p>
            </>
          }
        />
        <PlatformFlow />
        <ol className="checklist" style={{ marginTop: "var(--space-6)" }} aria-label="Execution flow">
          {authoritySteps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </Section>

      <Section tone="soft" label="Where Parmana fits">
        <SectionHeading
          eyebrow="Relationship to existing tools"
          title="Existing infrastructure controls access. Parmana enforces delegated authority."
          text={
            <>
              <p>{positioning.coreStatement}</p>
              <p>Identity, access control, API gateways, policy engines and AI guardrails stay in place. Parmana works alongside them. It does not replace them, and it does not claim to solve every security problem.</p>
            </>
          }
        />
        <a className="button button-ghost" href="/problem#where-it-fits">Compare the approaches</a>
      </Section>

      <Section tone="light" label="Use cases">
        <SectionHeading
          eyebrow="Use cases"
          title="Built around real business workflows."
          text={<p>Each use case explains what the agent is trying to do, what authority was delegated, how the action is checked, what happens when authority is missing or exceeded, and what evidence is kept. Each one is labelled as implemented or planned.</p>}
        />
        <ul className="checklist">
          {useCaseNames.map((u) => (
            <li key={u}>{u}</li>
          ))}
        </ul>
        <a className="button button-ghost" href="/use-cases" style={{ marginTop: "var(--space-5)" }}>See the use cases</a>
      </Section>

      <Section tone="soft" label="Technical credibility">
        <SectionHeading
          eyebrow="For developers and security researchers"
          title="Deterministic decisions, canonical records, signed evidence."
          text={<p>The technical page describes how authorization decisions are made, how records are signed and verified, and which capabilities are implemented, under development or planned.</p>}
        />
        <a className="button button-ghost" href="/technology">Explore the Technology</a>
      </Section>

      <Section tone="light" label="Research and collaboration">
        <SectionHeading
          eyebrow="Research and collaboration"
          title="The future of autonomous systems requires collective thinking."
          text={
            <p>
              Parmana Systems welcomes researchers, developers, security professionals, students, founders and people from non-technical backgrounds. The problem cannot be solved by technical implementation alone. It also requires understanding business authority, delegation, execution, accountability and evidence.
            </p>
          }
        />
        <div className="card">
          <p className="h3">The Authority Line</p>
          <p className="body-text">
            A private, invitation-only publication for research, technical discussion, contributions and exploration of the problem. It is not openly accessible.
          </p>
          <p className="body-text"><strong>How to join</strong></p>
          <ol className="checklist">
            <li>Submit an email address through the survey.</li>
            <li>Parmana reviews the request.</li>
            <li>Approved applicants receive an invitation.</li>
            <li>After accepting the invitation and gaining access, they can submit responses and take part.</li>
          </ol>
          <div className="cta-row">
            <a className="button button-primary" href={inquiryUrl} target="_blank" rel="noopener noreferrer">
              Request an Invitation <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </Section>

      <Section tone="soft" label="Evidence and trust">
        <SectionHeading
          eyebrow="Evidence and trust"
          title="Evidence that an outsider can verify without trusting Parmana."
          text={<p>Records are canonical, signed with Ed25519, and checked by an offline verifier. Each page of the evidence section marks what is implemented, under development, or planned.</p>}
        />
        <a className="button button-ghost" href="/evidence">Read the evidence section</a>
      </Section>

      <Section id="team" tone="light" label="The team behind Parmana">
        <SectionHeading
          eyebrow="Team"
          title="The team behind Parmana"
          text="Parmana is built by a father and son team: Mohinder Singh Charak, father, and Pavan Dev Singh Charak, son. They are working on trust infrastructure for decisions made by autonomous systems."
        />
        <div className="grid-2">
          {team.map((m) => (
            <div key={m.name} className="card">
              <Image
                src={m.photo}
                alt={`Photo of ${m.name}`}
                width={160}
                height={160}
                unoptimized
                style={{ borderRadius: "50%", objectFit: "cover", width: 160, height: 160 }}
              />
              <p className="h3" style={{ marginTop: "var(--space-3)" }}>{m.name}</p>
              <p className="body-text">{m.role}</p>
              <p className="body-text">
                <a href={m.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn <span aria-hidden="true">↗</span>
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </p>
            </div>
          ))}
        </div>
      </Section>

      <CallToAction
        heading="Which AI action should your business keep control of first?"
        text="Bring one task where an AI agent would act for your business. We’ll show where the delegated limit sits, where the check happens, and what the signed record would contain."
      />
    </>
  );
}
