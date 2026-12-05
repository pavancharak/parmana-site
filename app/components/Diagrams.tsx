import type { ReactNode } from "react";

// Steps from your rules to a record. Shown on the homepage and on How it works.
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
              {isHighlighted ? <span className="flow-badge">Parmana checks here</span> : null}
            </li>
          );
        })}
      </ol>
      <figcaption className="figure-caption">{caption}</figcaption>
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
          <p className="arch-kicker arch-kicker-accent">Parmana checkpoint</p>
          <ol className="arch-steps">
            <li>Reads the request in one standard format</li>
            <li>Checks the request against your dated rules. No matching rule means it is stopped</li>
            <li>Waits for a named person to approve this exact action, where the rules require it</li>
            <li>Issues a one-time go-ahead that expires</li>
          </ol>
        </div>
        <span className="arch-arrow" aria-hidden="true">→</span>
        <div className="arch-node">
          <p className="arch-kicker">Payment or business system link</p>
          <p className="arch-title">Sends the approved action on</p>
          <p className="arch-note">Keeps system passwords on supported paths. The AI system never receives them.</p>
        </div>
        <span className="arch-arrow" aria-hidden="true">→</span>
        <div className="arch-node">
          <p className="arch-kicker">Business system</p>
          <p className="arch-title">Payments, records, workflows</p>
          <p className="arch-note">Carries out the one action that was approved.</p>
        </div>
      </div>
      <div className="arch-evidence">
        <div className="arch-node arch-node-small">
          <p className="arch-kicker">Tamper-proof record</p>
          <p className="arch-note">Keeps the decision, the action and the reported result. Each record is sealed so it cannot be changed unnoticed.</p>
        </div>
        <span className="arch-arrow" aria-hidden="true">→</span>
        <div className="arch-node arch-node-small">
          <p className="arch-kicker">Independent check</p>
          <p className="arch-note">Anyone can check a record without relying on Parmana.</p>
        </div>
      </div>
      <figcaption className="figure-caption">
        Parmana sits in front of the systems it is connected to. Actions that reach a system directly, without passing through Parmana, are outside this check.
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
          <div><dt>Requested amount</dt><dd>₹40,000</dd></div>
          <div><dt>Limit in the rules</dt><dd>Up to ₹40,000, original payment method</dd></div>
          <div><dt>Approver</dt><dd>Named support lead, approval pending</dd></div>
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
