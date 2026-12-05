import { CallToAction, Hero, Section, SectionHeading } from "../components/SiteChrome";
import { ApprovalRecordMockup } from "../components/Diagrams";
import { docsUrl, githubUrl } from "../lib/site";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "Platform",
  "Parmana Systems platform for enforcing human authority: written rules, single-use grants, enforcement at the gateway and verifiable evidence, with status and limits stated.",
  "/platform",
);

// Status labels are used consistently: only "Available" items are in the current build.
const modules = [
  {
    title: "Authority rules",
    status: "Available",
    text: "Write the rules that say what each action may do, up to what amount, and when a named person must grant it. Rules are versioned, and a change needs a proposer and a different approver.",
  },
  {
    title: "Per-agent grants",
    status: "Available, opt-in",
    text: "Grant one named agent one capability, with optional limits and an expiry. Grants are optional per policy, and no shipped policy requires one yet.",
  },
  {
    title: "Intent evaluation",
    status: "Available",
    text: "Each request is evaluated against its policy and the facts supplied with it. An agent cannot authorize an action just by declaring facts. Intents are recorded as signed evidence before release.",
  },
  {
    title: "Enforcement at the gateway",
    status: "Available",
    text: "Rules are evaluated in a fixed order, and the first match decides. A request with no matching rule is refused, and anything that cannot be checked fails closed.",
  },
  {
    title: "Single-use human grants",
    status: "Available",
    text: "Where a policy requires sign-off, the action waits for a signed grant from a trusted approver. The grant covers one action and one resource, and can be used once.",
  },
  {
    title: "Release control",
    status: "Available",
    text: "Each approved request gets a signed, single-use, time-limited authorization. Connector credentials stay inside the gateway on supported paths. An operator can stop new execution with a kill switch, which is off unless enabled.",
  },
  {
    title: "Evidence and verification",
    status: "Available",
    text: "Signed records of decisions and releases can be verified offline with a public key. A replay package re-evaluates a recorded decision against its recorded facts.",
  },
];

const notYet = [
  {
    title: "Direct system calls",
    text: "Parmana checks only actions that leave through its gateway. An agent that calls one of your systems directly is not checked yet.",
  },
  {
    title: "Shared replay protection across a fleet",
    text: "Single-use protection is scoped to one nonce store. Across several servers it needs a shared store, which has to be configured.",
  },
  {
    title: "Judging model output",
    text: "Parmana limits what an agent can do. It does not read or judge the text a model produces.",
  },
  {
    title: "Guarantees against a compromised host",
    text: "Code on the same host that can read the server’s configuration can still read connector credentials.",
  },
];

export default function PlatformPage() {
  return (
    <>
      <Hero
        eyebrow="Platform"
        title="The platform that enforces human authority at the point of action."
        actions={
          <>
            <a className="button button-primary" href="/contact">Contact Parmana Systems</a>
            <a className="button button-ghost" href={docsUrl} target="_blank" rel="noopener noreferrer">
              Developer guide <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </>
        }
      >
        <p>
          Written authority, a grant bound to one action, enforcement before release and signed evidence. Each capability is labelled with its status, and the gaps are stated, so you can plan around what the current build does.
        </p>
      </Hero>

      <Section tone="light" label="Capabilities">
        <SectionHeading eyebrow="Capabilities" title="Seven capabilities, each with its status." />
        <ol className="rule-list" aria-label="Platform capabilities">
          {modules.map((m) => (
            <li key={m.title}>
              <div>
                <p className="rule-item-title">{m.title}</p>
                <span className={m.status.startsWith("Available") ? "tag" : "tag tag-muted"} style={{ marginTop: "var(--space-3)" }}>
                  {m.status}
                </span>
              </div>
              <p className="rule-item-text">{m.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="soft" label="Record shape">
        <div className="grid-2" style={{ alignItems: "center" }}>
          <div>
            <SectionHeading
              eyebrow="Evidence"
              title="Each action leaves a record that names the grant behind it."
              text={
                <p>
                  The record ties the request, the policy decision, the approval and the reported result together, so the grant can be shown to match the action that ran.
                </p>
              }
            />
          </div>
          <ApprovalRecordMockup />
        </div>
      </Section>

      <Section tone="dark" label="Developer surfaces">
        <SectionHeading
          eyebrow="For engineers"
          title="An HTTP API, SDKs and a command-line tool."
          text={
            <p>
              The platform exposes an HTTP API with an OpenAPI specification, a TypeScript SDK, a Python SDK and a CLI. The source is open under Apache 2.0.
            </p>
          }
        />
        <div className="cta-row" style={{ marginTop: 0 }}>
          <a className="button button-light" href={docsUrl} target="_blank" rel="noopener noreferrer">
            Read the developer guide <span aria-hidden="true">↗</span>
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
          <a className="button button-ghost-light" href={githubUrl} target="_blank" rel="noopener noreferrer">
            View the code <span aria-hidden="true">↗</span>
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
      </Section>

      <Section tone="light" label="Not yet covered">
        <SectionHeading
          eyebrow="Limits and gaps"
          title="What the platform does not cover yet."
          text="These are stated plainly, so a control is never assumed to cover a path it does not."
        />
        <ul className="rule-list">
          {notYet.map((n) => (
            <li key={n.title}>
              <div>
                <p className="rule-item-title">{n.title}</p>
                <span className="tag tag-warn" style={{ marginTop: "var(--space-3)" }}>Not yet</span>
              </div>
              <p className="rule-item-text">{n.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CallToAction
        heading="Check your workflow against the platform, honestly."
        text="Tell us which paths your agents use. We will show which ones pass through the gateway today, and which do not."
      />
    </>
  );
}
