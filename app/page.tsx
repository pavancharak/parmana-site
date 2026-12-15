import type { Metadata } from "next";
import Link from "next/link";
import { CallToAction, Hero, Section, SectionHeading, StatusTag } from "./components/SiteChrome";
import { ArchitectureFlow, HeroVisual, LifecycleFlow, RelationshipDiagram } from "./components/Diagrams";
import { RefundDemo } from "./components/RefundDemo";
import { positioning } from "./lib/positioning";
import { siteName } from "./lib/site";
import { useCases } from "./lib/useCases";

const homeTitle = "Parmana Systems | Keep business authority intact when AI acts for your business.";
const homeDescription =
  "AI agents can have valid credentials and still execute actions your business never authorized. Parmana enforces delegated business authority before execution and produces independently verifiable cryptographic evidence.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: { title: homeTitle, description: homeDescription, url: "/", siteName, type: "website" },
  twitter: { card: "summary_large_image", title: homeTitle, description: homeDescription },
};

const infrastructureRows = [
  {
    layer: "Identity",
    question: "Who is acting?",
    existing: "Establishes identity and credentials.",
    parmana: "Relies on identity. Does not replace it.",
  },
  {
    layer: "Access",
    question: "What can it reach?",
    existing: "Grants access to systems and APIs.",
    parmana: "Relies on access. Does not replace it.",
  },
  {
    layer: "Authority",
    question: "Was this action delegated?",
    existing: "Not represented. Valid access is treated as sufficient.",
    parmana: "Represents delegated business authority as explicit, versioned rules.",
  },
  {
    layer: "Evidence",
    question: "What happened, and was it within authority?",
    existing: "Logs system activity, usually written by the system that acted.",
    parmana: "Produces signed decision and execution records that anyone can verify.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="AUTHORITY ENFORCEMENT INFRASTRUCTURE"
        title={positioning.headline}
        visual={<HeroVisual />}
        actions={
          <>
            <Link className="button button-primary" href="/how-it-works">Explore how Parmana works</Link>
            <a className="button button-ghost" href="#refund-demonstration">See the refund demonstration</a>
          </>
        }
      >
        <p>{positioning.heroSupport}</p>
      </Hero>

      <Section tone="soft" label="The problem" id="problem">
        <SectionHeading
          eyebrow="The problem"
          title="Access is not authority."
          text={
            <>
              <p>
                Your systems know which credentials can reach an API. Do they know how much business authority you actually delegated to the agent that uses those credentials?
              </p>
              <p>A valid credential answers who is acting. It does not answer whether the action was permitted.</p>
            </>
          }
        />
        <ol className="ladder" aria-label="Four questions, from credentials to authorized execution">
          {positioning.layers.map((layer, i) => (
            <li key={layer.title} className="ladder-step">
              <span className="ladder-index" aria-hidden="true">{i + 1}</span>
              <p className="ladder-title">{layer.title}</p>
              <p className="ladder-question">{layer.question}</p>
              <p className="ladder-text">{layer.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="dark" label="A practical example" id="refund-example">
        <SectionHeading
          eyebrow="A practical example"
          title="An agent can have access and still lack authority."
          text={
            <p>
              The business delegates refunds up to ₹5,000. The agent has valid credentials and the payment API accepts its requests. Change the requested refund below and see which checks it passes.
            </p>
          }
        />
        <div id="refund-demonstration" className="demo-frame">
          <RefundDemo />
        </div>
      </Section>

      <Section tone="light" label="Business authority travels with every action" id="model">
        <SectionHeading
          eyebrow="The solution"
          title="Business authority must travel with every delegated action."
          text={
            <p>
              Parmana follows each action through four stages. Each stage depends on the one before it, and the last one produces the evidence.
            </p>
          }
        />
        <LifecycleFlow highlight={[1, 2]} />
        <div className="home-subsection">
          <p className="eyebrow">Who does what</p>
          <RelationshipDiagram />
        </div>
      </Section>

      <Section tone="soft" label="Critical business operations" id="use-cases">
        <SectionHeading
          eyebrow="Use cases"
          title="Delegate work that matters."
          text={
            <p>
              Each use case states what the business delegates, what authority is defined, what Parmana evaluates, what happens when a request exceeds that authority, and what evidence is produced. Each is labelled by what exists today.
            </p>
          }
        />
        <div className="grid-cards">
          {useCases.map((u) => (
            <article key={u.slug} className="card card-link">
              <StatusTag status={u.status} />
              <h3 className="h3">{u.name}</h3>
              <p className="body-text">{u.summary}</p>
              <Link className="card-link-target" href={`/solutions/workflows/${u.slug}`}>
                Read the use case <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="light" label="Why existing infrastructure is not enough" id="existing-infrastructure">
        <SectionHeading
          eyebrow="Alongside existing infrastructure"
          title="Access infrastructure was not designed to represent delegated business authority."
          text={
            <p>
              Identity systems, API gateways and policy engines remain important, and Parmana depends on them. Parmana addresses the one layer they do not cover: whether a specific action was within the authority the business delegated.
            </p>
          }
        />
        <div className="table-wrap">
          <table className="compare">
            <caption className="visually-hidden">Comparison of existing infrastructure and Parmana</caption>
            <thead>
              <tr>
                <th scope="col">Layer</th>
                <th scope="col">Question it answers</th>
                <th scope="col">Existing infrastructure</th>
                <th scope="col">Parmana</th>
              </tr>
            </thead>
            <tbody>
              {infrastructureRows.map((r) => (
                <tr key={r.layer}>
                  <th scope="row">{r.layer}</th>
                  <td>{r.question}</td>
                  <td>{r.existing}</td>
                  <td>{r.parmana}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note">
          Parmana does not replace identity, access control, API gateways or policy engines. It sits in front of the actions an agent takes. It does not check actions an agent takes by calling a business system directly, without passing through Parmana.
        </p>
      </Section>

      <Section tone="soft" label="Evidence" id="evidence">
        <SectionHeading
          eyebrow="Evidence"
          title="Authority should not end with an approval. It must be provable in execution."
          text={
            <>
              <p>
                Parmana records each decision and each release in a signed form. The record ties the authority it was checked against to what actually ran. Anyone can verify it offline with the public key they choose to trust.
              </p>
              <p>
                <StatusTag status="implemented" /> Signed records, offline verification, single-use approvals.{" "}
                <StatusTag status="development" /> Some signing options are still in development.{" "}
                <StatusTag status="planned" /> Checking actions taken without passing through Parmana.
              </p>
            </>
          }
        />
        <Link className="button button-ghost" href="/security">See what is implemented and what is not</Link>
      </Section>

      <Section tone="light" label="Architecture" id="architecture">
        <SectionHeading
          eyebrow="Architecture"
          title="An independent authority enforcement layer."
          text={
            <>
              <p>
                The business defines authority. The agent proposes an action. Parmana checks the action against that authority before the business system receives it, and records the outcome.
              </p>
              <p>
                Integration: send the agent&apos;s action through Parmana&apos;s HTTP API or its TypeScript or Python SDK. A connector carries out the released action in the business system.
              </p>
            </>
          }
        />
        <ArchitectureFlow />
        <Link className="button button-ghost" href="/developers" style={{ marginTop: "var(--space-6)" }}>Read the developer documentation</Link>
      </Section>

      <Section tone="dark" label="About Parmana" id="about">
        <SectionHeading
          eyebrow="Why Parmana exists"
          title="The question is who decides what an AI system may do, and whether it stayed within that decision."
          text={
            <p>
              {siteName} is building the layer that lets a business hand real work to software without handing over the decisions behind it. Read the founding thesis, and the team behind it.
            </p>
          }
        />
        <Link className="button button-ghost-light" href="/about">About Parmana</Link>
      </Section>

      <CallToAction
        heading="Give your agents the freedom to work. Keep your authority intact."
        text="Start with one critical workflow. Define what your agents are allowed to do. Enforce that authority when they act."
      />
    </>
  );
}
