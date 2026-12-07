import type { Metadata } from "next";
import Image from "next/image";
import { CallToAction, Hero, Section, SectionHeading } from "./components/SiteChrome";
import { AuthorityBoundary, LifecycleFlow } from "./components/Diagrams";
import { AuthorizationDemo } from "./components/AuthorizationDemo";
import { positioning } from "./lib/positioning";
import { siteName } from "./lib/site";

const homeTitle = "Parmana Systems | Delegated Authority Enforcement for AI Agents";
const homeDescription =
  "Keep control when AI acts for your business. Parmana enforces delegated authority at execution and provides cryptographic evidence that actions stayed within approved limits.";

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

const problems = [
  { title: "Technical access is not business authorization.", text: "An agent that can reach the refunds API has not been given the authority to refund any customer, for any amount." },
  { title: "Human approval does not guarantee scope.", text: "An approved refund can still run for a different amount or to a different account." },
  { title: "Activity logs do not prove authorization.", text: "A log that says “refund issued” does not show that the refund was within what was delegated." },
];

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="Parmana Systems"
        title={positioning.headline}
        actions={
          <>
            <a className="button button-primary" href="/platform">Explore the Platform</a>
            <a className="button button-ghost" href="/how-it-works">See How It Works</a>
          </>
        }
        visual={<AuthorityBoundary />}
      >
        <p>{positioning.summary}</p>
      </Hero>

      <Section tone="soft" label="The problem">
        <SectionHeading
          eyebrow="The problem"
          title="Giving AI the ability to act does not mean giving it unlimited authority."
          text={<p>Access controls, policy engines and AI guardrails each have a job. None of them, on its own, checks that a specific action is within what the business delegated, or proves afterwards that it was.</p>}
        />
        <ul className="rule-list">
          {problems.map((p) => (
            <li key={p.title}>
              <p className="rule-item-title">{p.title}</p>
              <p className="rule-item-text">{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="light" label="Declared, authorized, executed, proven">
        <SectionHeading
          eyebrow="Operating principle"
          title={positioning.principle}
          text={<p>{positioning.operatingPrinciple}</p>}
        />
        <LifecycleFlow
          steps={positioning.stages.map((s) => ({ label: s.label, text: s.text }))}
          highlight={[1, 2]}
          caption="Parmana checks each action at the authorized and executed stages, and records the outcome as evidence."
        />
      </Section>

      <Section tone="dark" label="Financial refunds">
        <SectionHeading
          eyebrow="Primary use case: refunds"
          title="An agent asks for ₹25,000 against a ₹5,000 delegated limit."
          text={<p>The request is refused before it reaches the payment system, and the decision is recorded. The walkthrough shows each check.</p>}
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

      <Section tone="light" label="Complements existing infrastructure">
        <SectionHeading
          eyebrow="Relationship to existing tools"
          title="Existing infrastructure controls access. Parmana enforces delegated authority."
          text={<p>Identity, access control, policy engines and guardrails stay in place. Parmana sits after them, in front of the actions an agent takes, and checks each one against what the business delegated.</p>}
        />
        <a className="button button-ghost" href="/problem">Compare the approaches</a>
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
          text="Parmana is built by a father and son team: Mohinder Singh Charak, father, and Pavan Dev Singh Charak, son. They are working on execution integrity for autonomous systems."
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
