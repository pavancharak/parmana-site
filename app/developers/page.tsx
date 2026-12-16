import { CtaRow, PageHero, PrimaryCta, Section, SectionHead } from "../components/ui";
import { pageMetadata } from "../lib/metadata";
import { connectorsRepoUrl, coreRepoUrl, docsUrl } from "../lib/site";

export const metadata = pageMetadata(
  "Developers",
  "How to integrate Parmana: the execute endpoint, outcomes and how to handle them, verifying records, SDKs, the CLI and the source repositories.",
  "/developers",
);

const integrationSteps = [
  {
    title: "Ask which policy applies",
    text: "Call the policies-in-effect endpoint with the capability you plan to use. It returns the policy and version in effect, and the facts the rules depend on. Send every fact the rules need.",
  },
  {
    title: "Send one action",
    text: "Call the execute endpoint with a businessTransactionId you choose. That identifier is also the idempotency key: a repeat with the same id returns 409 and never runs twice.",
  },
  {
    title: "Handle the outcome",
    text: "Each response code tells you whether the action was released, refused, or its outcome is unknown. Read the outcome table below before writing the retry logic.",
  },
  {
    title: "Verify the record",
    text: "A released action returns a signed Trust Record. Store it, and verify it against the public key you trust.",
  },
];

const outcomes = [
  { code: "200", meaning: "Approved and released. The body is the signed record." },
  { code: "403 POLICY_DENIED", meaning: "The policy refused. Final. Nothing was released. The refusal is kept and can be read by id." },
  { code: "403 CAPABILITY_NOT_ALLOWED", meaning: "The key may not invoke this action, or may not act for this principal." },
  { code: "503", meaning: "Refused before release. Nothing was executed." },
  { code: "502 EXECUTION_OUTCOME_UNKNOWN", meaning: "Released, but the connector call failed, so the outcome is unknown. Do not resend under a new id. Check the target system, then resolve the intent." },
  { code: "409 AUTHORIZATION_NO_LONGER_VALID", meaning: "Decided, but a fact or grant it rested on expired or was revoked before release. Nothing was sent. Send a new request." },
  { code: "500 EXECUTION_RECORD_INCOMPLETE", meaning: "Released, but the signed record could not be produced. Do not resend. An operator rebuilds the record." },
];

export default function DevelopersPage() {
  return (
    <>
      <PageHero eyebrow="Developers" title="Integrate one action at a time.">
        <p>
          The integration is one call per action, and a clear outcome for each. This page covers the flow, the outcomes
          and the places to start. The full API reference is in the documentation.
        </p>
      </PageHero>

      <Section label="Integration flow">
        <SectionHead eyebrow="Integration" title="Four steps from proposed action to verified record." />
        <ol className="grid grid-4" style={{ listStyle: "none", padding: 0, margin: 0, maxWidth: "none", gap: "1rem" }}>
          {integrationSteps.map((s, i) => (
            <li key={s.title} className="card">
              <span className="step-number" aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p style={{ margin: 0, fontSize: "0.95rem" }}>{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="tint" label="Request shape">
        <div className="split">
          <div>
            <SectionHead eyebrow="The call" title="One action goes to the execute endpoint." />
            <p>
              The request names the action and carries the facts its policy depends on. The server records the
              transaction, evaluates the policy, checks any required approval, releases the action to its connector,
              and returns the signed record. The call runs synchronously. An approved action that calls an external
              system can take 24 to 32 seconds, so set a client timeout of 120 seconds.
            </p>
            <p className="note">
              This is an abbreviated shape. The full schema, with every field, is in the API reference.
            </p>
          </div>
          <pre
            className="card"
            style={{ margin: 0, overflowX: "auto", fontSize: "0.88rem", lineHeight: 1.6, color: "var(--ink)" }}
            aria-label="Abbreviated request to the execute endpoint"
          >
            <code style={{ background: "none", border: "none", padding: 0 }}>
{`POST /execute
Content-Type: application/json

{
  "businessTransactionId": "<uuid you choose>",
  …   // the action, and the facts its policy depends on
}`}
            </code>
          </pre>
        </div>
      </Section>

      <Section label="Outcomes">
        <SectionHead eyebrow="Outcomes" title="What each response means, and what to do next." />
        <div className="table-wrap">
          <table className="compare">
            <thead>
              <tr>
                <th scope="col">Response</th>
                <th scope="col">Meaning</th>
              </tr>
            </thead>
            <tbody>
              {outcomes.map((o) => (
                <tr key={o.code}>
                  <td style={{ fontFamily: "var(--font-mono)", fontSize: "0.88rem" }}>{o.code}</td>
                  <td>{o.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="tint" label="Tools and packages">
        <SectionHead eyebrow="Tools" title="SDKs, CLI and the connector contract." />
        <div className="grid grid-3">
          <article className="card">
            <h3>TypeScript and Python SDKs</h3>
            <p style={{ margin: 0 }}>Both cover the same product API. They are the usual way to call the execute endpoint.</p>
          </article>
          <article className="card">
            <h3>Operator CLI</h3>
            <p style={{ margin: 0 }}>A command-line tool for operators, shipped with the core repository.</p>
          </article>
          <article className="card">
            <h3>Connector SDK</h3>
            <p style={{ margin: 0 }}>
              The contract for writing a connector to a business system. Vendor connectors live in a separate
              repository, and most are not yet built.
            </p>
          </article>
        </div>
      </Section>

      <Section label="Source and documentation">
        <SectionHead eyebrow="Source" title="Read the code and the documentation." />
        <div className="grid grid-3">
          <a className="card card--link" href={docsUrl} target="_blank" rel="noopener noreferrer">
            <h3>Documentation <span aria-hidden="true">↗</span></h3>
            <p style={{ margin: 0, fontSize: "0.95rem" }}>Quickstart, API reference, error catalog and integration guide.<span className="visually-hidden"> (opens in a new tab)</span></p>
          </a>
          <a className="card card--link" href={coreRepoUrl} target="_blank" rel="noopener noreferrer">
            <h3>parmana-core <span aria-hidden="true">↗</span></h3>
            <p style={{ margin: 0, fontSize: "0.95rem" }}>The core packages, API server, SDKs, OpenAPI specification and tests.<span className="visually-hidden"> (opens in a new tab)</span></p>
          </a>
          <a className="card card--link" href={connectorsRepoUrl} target="_blank" rel="noopener noreferrer">
            <h3>parmana-connectors <span aria-hidden="true">↗</span></h3>
            <p style={{ margin: 0, fontSize: "0.95rem" }}>Connector services for business systems.<span className="visually-hidden"> (opens in a new tab)</span></p>
          </a>
        </div>
        <CtaRow>
          <PrimaryCta label="Ask an engineer a question" />
        </CtaRow>
      </Section>
    </>
  );
}
