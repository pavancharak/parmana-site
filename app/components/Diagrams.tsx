import type { ReactNode } from "react";

// Lifecycle from human intent to evidence. Shown on the homepage and on How it works.
// Rendered as an ordered list so screen readers and small screens get the same content.
export function LifecycleFlow({
  steps,
  highlight = [],
  caption,
}: {
  steps: { label: string; text: string }[];
  highlight?: number[];
  caption: string;
}) {
  return (
    <figure className="figure">
      <ol className="flow" aria-label={caption}>
        {steps.map((step, i) => {
          const isHighlighted = highlight.includes(i);
          return (
            <li key={step.label} className={`flow-step${isHighlighted ? " flow-step-highlight" : ""}`}>
              <span className="flow-index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span className="flow-label">{step.label}</span>
              <span className="flow-text">{step.text}</span>
              {isHighlighted ? <span className="flow-badge">Parmana enforces here</span> : null}
            </li>
          );
        })}
      </ol>
      <figcaption className="figure-caption">{caption}</figcaption>
    </figure>
  );
}

// Side by side: what the approval record says, and what actually ran.
export function ApprovalVsExecution({
  approved,
  executed,
  mismatch,
}: {
  approved: { title: string; lines: string[] };
  executed: { title: string; lines: string[] };
  mismatch: string;
}) {
  return (
    <figure className="figure">
      <div className="compare-panels">
        <div className="compare-panel compare-approved">
          <p className="compare-label">{approved.title}</p>
          <dl className="kv">
            {approved.lines.map((line) => {
              const [k, ...v] = line.split(": ");
              return (
                <div key={line}>
                  <dt>{k}</dt>
                  <dd>{v.join(": ")}</dd>
                </div>
              );
            })}
          </dl>
        </div>
        <div className="compare-arrow" aria-hidden="true">≠</div>
        <div className="compare-panel compare-executed">
          <p className="compare-label">{executed.title}</p>
          <dl className="kv">
            {executed.lines.map((line) => {
              const [k, ...v] = line.split(": ");
              return (
                <div key={line}>
                  <dt>{k}</dt>
                  <dd>{v.join(": ")}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
      <figcaption className="figure-caption">{mismatch}</figcaption>
    </figure>
  );
}

// Where Parmana sits: between the caller and the business system.
export function ArchitectureDiagram() {
  return (
    <figure className="figure arch-figure">
      <div className="arch">
        <div className="arch-node">
          <p className="arch-kicker">Caller</p>
          <p className="arch-title">AI agent, application or service</p>
          <p className="arch-note">Proposes an action and names the business it acts for.</p>
        </div>
        <span className="arch-arrow" aria-hidden="true">→</span>
        <div className="arch-boundary">
          <p className="arch-kicker arch-kicker-accent">Parmana gateway</p>
          <ol className="arch-steps">
            <li>Reads the request in one fixed format</li>
            <li>Evaluates the versioned policy. No matching rule means refused</li>
            <li>Waits for a signed approval for this exact action, where the policy requires one</li>
            <li>Issues a single-use, time-limited signed authorization</li>
          </ol>
        </div>
        <span className="arch-arrow" aria-hidden="true">→</span>
        <div className="arch-node">
          <p className="arch-kicker">Connector</p>
          <p className="arch-title">Releases the approved action</p>
          <p className="arch-note">Holds connector credentials on supported paths. The caller never receives them.</p>
        </div>
        <span className="arch-arrow" aria-hidden="true">→</span>
        <div className="arch-node">
          <p className="arch-kicker">Business system</p>
          <p className="arch-title">Payments, records, workflows</p>
          <p className="arch-note">Carries out the one action that was released.</p>
        </div>
      </div>
      <div className="arch-evidence">
        <div className="arch-node arch-node-small">
          <p className="arch-kicker">Signed evidence</p>
          <p className="arch-note">Records the decision, the release and the reported result. Each record is signed.</p>
        </div>
        <span className="arch-arrow" aria-hidden="true">→</span>
        <div className="arch-node arch-node-small">
          <p className="arch-kicker">Independent check</p>
          <p className="arch-note">Anyone with the published public key can verify a record without using Parmana.</p>
        </div>
      </div>
      <figcaption className="figure-caption">
        Parmana sits in front of the paths it is connected to. Actions that reach a system directly, without passing the gateway, are outside this check.
      </figcaption>
    </figure>
  );
}

// Illustrative product mockup: an approval waiting on a named person. Labelled as an illustration.
export function ApprovalRecordMockup() {
  return (
    <figure className="figure">
      <div className="mock">
        <div className="mock-bar">
          <span className="mock-dot" aria-hidden="true" />
          <span className="mock-dot" aria-hidden="true" />
          <span className="mock-dot" aria-hidden="true" />
          <span className="mock-title">Action record</span>
          <span className="mock-status">Waiting for approval</span>
        </div>
        <dl className="mock-body">
          <div><dt>Action</dt><dd>Refund</dd></div>
          <div><dt>Resource</dt><dd>Order 1842</dd></div>
          <div><dt>Requested amount</dt><dd>$500.00</dd></div>
          <div><dt>Limit in policy</dt><dd>Up to $500.00, original payment method</dd></div>
          <div><dt>Approver</dt><dd>Named support lead, signature pending</dd></div>
          <div><dt>Result after release</dt><dd>Reported by the connector, linked to this record</dd></div>
        </dl>
      </div>
      <figcaption className="figure-caption">
        Illustration of the record shape, not a product screenshot. Field names are examples.
      </figcaption>
    </figure>
  );
}

export function Stat({ value, label }: { value: string; label: string }): ReactNode {
  return (
    <div className="stat">
      <p className="stat-value">{value}</p>
      <p className="stat-label">{label}</p>
    </div>
  );
}
