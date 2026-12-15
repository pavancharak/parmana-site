import { positioning } from "../lib/positioning";

// Lifecycle: DECLARED → AUTHORIZED → EXECUTED → PROVEN.
// Rendered as an ordered list so the sequence is read in order by assistive technology.
export function LifecycleFlow({ highlight = [] as number[] }: { highlight?: number[] }) {
  return (
    <ol className="lifecycle" aria-label="Declared, authorized, executed, proven">
      {positioning.lifecycle.map((stage, i) => (
        <li key={stage.label} className={`lifecycle-step${highlight.includes(i) ? " is-highlighted" : ""}`}>
          <span className="lifecycle-index" aria-hidden="true">{i + 1}</span>
          <p className="lifecycle-label">{stage.label}</p>
          <p className="lifecycle-question">{stage.question}</p>
          <p className="lifecycle-text">{stage.text}</p>
        </li>
      ))}
    </ol>
  );
}

// Who does what. The agent proposes, the business delegates, Parmana decides before release.
export function RelationshipDiagram() {
  return (
    <figure className="relationship" aria-labelledby="relationship-caption">
      <div className="relationship-grid">
        <div className="relationship-node">
          <p className="relationship-name">Your business</p>
          <p className="relationship-text">Declares the authority it delegates: limits, vendors, purposes.</p>
        </div>
        <div className="relationship-node">
          <p className="relationship-name">AI agent</p>
          <p className="relationship-text">Proposes an action. It cannot grant itself authority.</p>
        </div>
        <div className="relationship-node relationship-node-core">
          <p className="relationship-name">Parmana</p>
          <p className="relationship-text">Checks each action against the declared authority before it reaches the business system. Records the decision.</p>
        </div>
        <div className="relationship-node">
          <p className="relationship-name">Business system</p>
          <p className="relationship-text">Receives only the actions Parmana has released, once.</p>
        </div>
      </div>
      <figcaption id="relationship-caption" className="diagram-caption">
        On the supported path, the business system receives only actions Parmana has released. The business keeps the rules, and the record of each decision can be verified by the business.
      </figcaption>
    </figure>
  );
}

// Technical architecture, in order of the request path.
const architectureSteps = [
  { title: "Business authority definition", text: "Limits, conditions and approvers, written as explicit, versioned rules." },
  { title: "Agent action request", text: "The agent proposes a specific action, with its amount and target." },
  { title: "Parmana authorization evaluation", text: "Rules are checked in order. No matching rule means refused." },
  { title: "Execution decision", text: "Only a permitted, approved action is released. It is released once." },
  { title: "Protected business system", text: "The connector carries out the released action in the business system." },
  { title: "Verifiable evidence", text: "The decision and the outcome are recorded as a signed record." },
];

export function ArchitectureFlow() {
  return (
    <ol className="architecture" aria-label="Request path from business authority to verifiable evidence">
      {architectureSteps.map((step, i) => (
        <li key={step.title} className={`architecture-step${i === 2 || i === 3 ? " is-core" : ""}`}>
          <span className="architecture-index" aria-hidden="true">{i + 1}</span>
          <div>
            <p className="architecture-title">{step.title}</p>
            <p className="architecture-text">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

// Hero visual: the request path from business authority to evidence.
// Decorative motion is CSS only and stops under prefers-reduced-motion. The list is the accessible version.
const heroPath = [
  { label: "Human business authority", note: "Limits and approvers, set by the business" },
  { label: "Delegated agent authority", note: "What this agent may do, and until when" },
  { label: "Proposed business action", note: "₹50,000 refund requested" },
  { label: "Parmana authorization boundary", note: "Checked against the delegated limit of ₹5,000", boundary: true },
];

export function HeroVisual() {
  return (
    <figure className="hero-diagram" aria-label="Request path: an agent's proposed action is checked at the authorization boundary before execution">
      <ol className="hero-diagram-path">
        {heroPath.map((n, i) => (
          <li key={n.label} className={`hero-node${n.boundary ? " is-boundary" : ""}`}>
            <span className="hero-node-index" aria-hidden="true">{i + 1}</span>
            <div>
              <p className="hero-node-label">{n.label}</p>
              <p className="hero-node-note">{n.note}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="hero-diagram-split">
        <div className="hero-outcome is-blocked">
          <p className="hero-outcome-label">Blocked before execution</p>
          <p className="hero-outcome-note">Refused at the boundary. Nothing reaches the payment system.</p>
        </div>
        <div className="hero-outcome is-authorized">
          <p className="hero-outcome-label">Authorized and executed once</p>
          <p className="hero-outcome-note">A within-limit refund of ₹3,000 is released.</p>
        </div>
      </div>
      <div className="hero-node hero-node-evidence">
        <span className="hero-node-index" aria-hidden="true">5</span>
        <div>
          <p className="hero-node-label">Cryptographic evidence</p>
          <p className="hero-node-note">Each decision and outcome is recorded as a signed record.</p>
        </div>
      </div>
    </figure>
  );
}
