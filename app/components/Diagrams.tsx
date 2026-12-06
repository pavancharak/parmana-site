import type { ReactNode } from "react";

// Stages from declared authority to proven evidence. Shown on the home page and the Platform page.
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
              {isHighlighted ? <span className="flow-badge">Enforced here</span> : null}
            </li>
          );
        })}
      </ol>
      <figcaption className="figure-caption">{caption}</figcaption>
    </figure>
  );
}

// Hero visual: delegated authority, the agent, the enforcement boundary, the protected system and evidence.
// Plain structure, no illustration. The text carries the whole meaning.
export function AuthorityBoundary() {
  return (
    <figure className="figure arch-figure" aria-label="Diagram of delegated authority, an AI agent, the enforcement boundary and signed evidence">
      <div className="arch" style={{ gridTemplateColumns: "1fr" }}>
        <div className="arch-node">
          <p className="arch-kicker">Declared by the business</p>
          <p className="arch-title">Refunds up to ₹5,000, verified transactions only</p>
        </div>
        <span className="arch-arrow" aria-hidden="true">↓</span>
        <div className="arch-node">
          <p className="arch-kicker">AI agent</p>
          <p className="arch-title">Requests a ₹25,000 refund</p>
          <p className="arch-note">Having access to the refunds API does not change the limit.</p>
        </div>
        <span className="arch-arrow" aria-hidden="true">↓</span>
        <div className="arch-boundary">
          <p className="arch-kicker arch-kicker-accent">Parmana enforcement boundary</p>
          <p className="arch-title">Is it within the delegated authority?</p>
          <p className="arch-note">Not within it: refused, and nothing is released.</p>
        </div>
        <span className="arch-arrow" aria-hidden="true">↓</span>
        <div className="arch-node">
          <p className="arch-kicker">Protected business system</p>
          <p className="arch-title">Receives only approved actions, once</p>
        </div>
      </div>
      <div className="arch-evidence" style={{ gridTemplateColumns: "1fr" }}>
        <div className="arch-node arch-node-small">
          <p className="arch-kicker">Signed evidence</p>
          <p className="arch-note">The decision and its outcome, verifiable offline by anyone.</p>
        </div>
      </div>
    </figure>
  );
}

// Platform flow: business authority to independent verification, with the two possible outcomes.
export function PlatformFlow() {
  return (
    <figure className="figure arch-figure">
      <div className="arch">
        <div className="arch-node">
          <p className="arch-kicker">Business authority</p>
          <p className="arch-title">Delegated permission</p>
          <p className="arch-note">What the agent may do, up to what limit, and who must approve.</p>
        </div>
        <span className="arch-arrow" aria-hidden="true">→</span>
        <div className="arch-node">
          <p className="arch-kicker">AI agent or application</p>
          <p className="arch-title">Proposes an action</p>
          <p className="arch-note">It can propose. It cannot grant itself authority.</p>
        </div>
        <span className="arch-arrow" aria-hidden="true">→</span>
        <div className="arch-boundary">
          <p className="arch-kicker arch-kicker-accent">Parmana enforcement boundary</p>
          <ol className="arch-steps">
            <li>Authorization verification: the action is checked against the delegated rules and approvals</li>
            <li>Only a match passes. Anything else stops here</li>
          </ol>
        </div>
        <span className="arch-arrow" aria-hidden="true">→</span>
        <div className="arch-node">
          <p className="arch-kicker">Protected business system</p>
          <p className="arch-title">Executes the action, once</p>
          <p className="arch-note">Reached only through the boundary.</p>
        </div>
      </div>
      <div className="compare-panels" style={{ marginTop: "var(--space-5)" }}>
        <div className="compare-panel compare-approved">
          <p className="compare-label">AUTHORIZED</p>
          <p className="body-text">The action satisfies the delegated authority and proceeds to execution. The outcome is recorded.</p>
        </div>
        <div className="compare-panel compare-executed">
          <p className="compare-label">UNAUTHORIZED</p>
          <p className="body-text">The request is rejected before it reaches the protected system. The refusal is recorded.</p>
        </div>
      </div>
      <div className="arch-evidence">
        <div className="arch-node arch-node-small">
          <p className="arch-kicker">Execution evidence</p>
          <p className="arch-note">Authorization decision and outcome, in one signed record.</p>
        </div>
        <span className="arch-arrow" aria-hidden="true">→</span>
        <div className="arch-node arch-node-small">
          <p className="arch-kicker">Independent verification</p>
          <p className="arch-note">Anyone can check the record with the public key they trust.</p>
        </div>
      </div>
      <figcaption className="figure-caption">
        The boundary sits in front of the systems it is connected to. An action that reaches a system without passing through Parmana is outside this check.
      </figcaption>
    </figure>
  );
}

// Side by side: what was approved, and what the system tried to do.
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

// Illustrative record: an approval waiting on a named person. Labelled as an illustration.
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
          <div><dt>Requested amount</dt><dd>₹25,000</dd></div>
          <div><dt>Delegated limit</dt><dd>₹5,000, verified transactions only</dd></div>
          <div><dt>Approver</dt><dd>Named approver, approval pending</dd></div>
          <div><dt>Result after it runs</dt><dd>Reported back by the payment system, linked to this record</dd></div>
        </dl>
      </div>
      <figcaption className="figure-caption">
        Illustration of what a record looks like, not a product screenshot. The field names are examples.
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
