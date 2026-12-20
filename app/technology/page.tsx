import { CtaRow, BookCallButton, PageHero, Section, Status, StatusTag } from "../components/ui";
import { pageMetadata } from "../lib/metadata";

export const metadata = pageMetadata(
  "Technology",
  "Technical overview of Parmana for architects and engineers: agent integration, authority boundaries, policy evaluation, execution control, signed evidence and connector status.",
  "/technology",
);

const layers = [
  {
    title: "Agent integration",
    text: "Applications and agents call Parmana through the TypeScript or Python SDK. Enforcement applies only to actions routed through Parmana.",
  },
  {
    title: "Authorization boundaries",
    text: "Each agent has a grant that names its permitted actions, with limits and an expiry. Grants change only through a two-person approval process.",
  },
  {
    title: "Deterministic policy evaluation",
    text: "Each action is evaluated against one named policy version. Rules are checked in order and the first matching rule decides. If no rule matches, the action is refused.",
  },
  {
    title: "Execution control",
    text: "A permitted action becomes a signed, single-use release that expires after a short time. Before acting, a release is checked for signature, expiry, audience and single use. A kill switch stops new execution, but does not recall actions already released.",
  },
  {
    title: "Cryptographic evidence",
    text: "Each decision produces a signed record of the request, the authority applied, the decision, any approval and the outcome. Changes to a record can be detected.",
  },
  {
    title: "Verification",
    text: "An independent verifier checks a record offline, using only the key you choose to trust. It reports whether the record is intact and was signed by that key.",
  },
];

const connectors: { name: string; does: string; status: Status; note: string }[] = [
  { name: "Razorpay", does: "Refunds", status: "test", note: "Test mode only. Live keys are refused unless explicitly enabled." },
  { name: "Paytm", does: "Refunds", status: "staging", note: "Staging environment only." },
  { name: "GitHub", does: "Read pull requests, merge, comment", status: "live", note: "Live tests passed on a test repository, called directly. Parmana was not in that path." },
  { name: "Slack", does: "Post messages", status: "built", note: "Not yet run against a live workspace." },
  { name: "HubSpot", does: "Read and update deals", status: "built", note: "Not yet run against a live portal." },
  { name: "Zoho Books", does: "Read and create invoices", status: "built", note: "Tested against a simulator. Not yet run against a live organization." },
  { name: "Zerodha", does: "Place orders", status: "built", note: "Paper trading only. No live mode in this release." },
];

export default function TechnologyPage() {
  return (
    <>
      <PageHero eyebrow="Technology" title="How Parmana is built, and what is live today.">
        <p>An overview for architects and engineers. Each capability is described as it is implemented.</p>
      </PageHero>

      <Section title="Architecture in six parts">
        <ol className="layers">
          {layers.map((l, i) => (
            <li key={l.title} className="layer">
              <span className="step-num" aria-hidden="true">{i + 1}</span>
              <div>
                <h3>{l.title}</h3>
                <p>{l.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="tint" title="Integration with business systems" intro="Connectors live in a separate repository, so Parmana core holds no business system passwords or vendor code.">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">System</th>
                <th scope="col">What it does</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {connectors.map((c) => (
                <tr key={c.name}>
                  <th scope="row">{c.name}</th>
                  <td>{c.does}</td>
                  <td>
                    <StatusTag status={c.status} />
                    <span className="small muted status-note">{c.note}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="small muted">
          Planned, not built: Stripe, Salesforce, SAP, ServiceNow, Workday, Jira and databases. Live money is off in this release.
        </p>
      </Section>

      <Section title="Status and limits">
        <ul className="limits">
          <li>The product is at prototype stage. It has not run at production volume.</li>
          <li>It has not had an independent security audit.</li>
          <li>Enforcement covers actions routed through Parmana, not every action in a business system.</li>
          <li>Self-hosted deployment uses Docker Compose.</li>
        </ul>
        <CtaRow>
          <BookCallButton label="Discuss your architecture" />
        </CtaRow>
      </Section>
    </>
  );
}
