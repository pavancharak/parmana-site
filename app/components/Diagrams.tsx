// Original diagrams for the product. Built from HTML and CSS so they scale,
// stay readable on mobile and are announced properly by screen readers.

type Node = { title: string; text: string; variant?: "core" | "gap" };

function Flow({ nodes, label, stack = false }: { nodes: Node[]; label: string; stack?: boolean }) {
  const cols = nodes.length * 2 - 1;
  // Nodes share the width; arrows take a fixed narrow track.
  const tpl = nodes.map((_, i) => (i < nodes.length - 1 ? "minmax(0,1fr) 1.6rem" : "minmax(0,1fr)")).join(" ");
  return (
    <ol
      className={`flow${stack ? " flow--stack" : ""}`}
      aria-label={label}
      style={{ ["--cols" as string]: cols, ["--tpl" as string]: tpl } as React.CSSProperties}
    >
      {nodes.map((n, i) => (
        <li key={n.title} style={{ display: "contents" }}>
          <div
            className={`flow__node${n.variant === "core" ? " flow__node--core" : ""}${
              n.variant === "gap" ? " flow__node--gap" : ""
            }`}
          >
            <strong>{n.title}</strong>
            <span>{n.text}</span>
          </div>
          {i < nodes.length - 1 ? (
            <span className="flow__arrow" aria-hidden="true">
              →
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

// Home hero: one business decision passes an enforcement point before it reaches the system.
export function DecisionPathDiagram() {
  return (
    <figure className="diagram" style={{ margin: 0 }}>
      <Flow
        stack
        label="A business decision passes an enforcement point before it reaches the system"
        nodes={[
          { title: "Business decision", text: "Refunds up to ₹5,000 are allowed. Above that, a person approves." },
          { title: "Enforcement point", text: "Parmana checks each requested action before it runs.", variant: "core" },
          { title: "Execution system", text: "Only actions the decision permits reach the payment system." },
        ]}
      />
      <figcaption>Illustration. Each action is checked against the decision before it runs.</figcaption>
    </figure>
  );
}

// Problem page: the gap between the decision and execution.
export function MissingLayerDiagram() {
  return (
    <figure className="diagram" style={{ margin: 0 }}>
      <Flow
        label="Business decision, system configuration, action request and execution, with a gap between configuration and execution"
        nodes={[
          { title: "Business decision", text: "What the business allows, limits and approves." },
          { title: "System configuration", text: "Rules, credentials and workflows set up in systems." },
          { title: "Action request", text: "An agent or workflow asks to act." },
          { title: "Execution", text: "The action reaches the system and takes effect." },
        ]}
      />
      <figcaption>
        Each stage is set up separately. The question that is hard to answer at the point of action is whether the
        request follows the decision.
      </figcaption>
    </figure>
  );
}

// Five-step lifecycle, shown as a clean sequence with explanations beside it.
export function LifecycleDiagram() {
  return (
    <figure className="diagram" style={{ margin: 0 }}>
      <Flow
        label="Declared, checked, allowed or blocked, executed, verified"
        nodes={[
          { title: "Declared", text: "Rules and limits are set." },
          { title: "Checked", text: "The request is evaluated." },
          { title: "Allowed or blocked", text: "Permitted actions proceed. Others stop.", variant: "core" },
          { title: "Executed", text: "Only released actions run." },
          { title: "Verified", text: "A signed record can be checked." },
        ]}
      />
      <figcaption>Declared, checked, allowed or blocked, executed, verified.</figcaption>
    </figure>
  );
}

// Architecture: where Parmana sits relative to the agent, the target system and the evidence.
export function ArchitectureDiagram() {
  return (
    <figure className="diagram" style={{ margin: 0 }}>
      <div className="arch" role="img" aria-label="An agent or application sends a request to the Parmana gateway. The gateway checks policy, any required approval, and then releases the action to a connector for the business system. The gateway produces a signed record, which an independent verifier checks with a public key.">
        <div className="arch__lane" style={{ gridTemplateColumns: "1fr" }}>
          <div className="arch__box">
            <strong>Agent or application</strong>
            <span>Proposes an action, such as a refund, payment or record change.</span>
          </div>
        </div>
        <div className="arch__down">request ↓</div>
        <div className="arch__box arch__box--core">
          <strong>Parmana execution gateway</strong>
          <span>
            1. Evaluates the policy in effect. 2. Checks any signed human approval the policy requires.
            3. Issues a signed, single-use authorization. 4. Releases the action only if all checks pass.
          </span>
        </div>
        <div className="arch__down">release to connector ↓</div>
        <div className="arch__box arch__box--outside">
          <strong>Business system</strong>
          <span>The payment, ERP or CRM system that performs the action.</span>
        </div>
        <div className="arch__down">signed record ↓</div>
        <div className="arch__box">
          <strong>Independent verification</strong>
          <span>
            Anyone with the trusted public key can check that a record is intact and matches that key. Verification
            does not prove who controls the key.
          </span>
        </div>
      </div>
      <figcaption>
        Protection applies to actions that leave through the gateway. Actions a system takes without it are outside
        this boundary.
      </figcaption>
    </figure>
  );
}
