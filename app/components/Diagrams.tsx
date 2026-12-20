import { Bot, Database, ShieldCheck } from "lucide-react";

// Home hero: agent -> Parmana -> business systems, with the three outcomes and the evidence record.
export function HeroFlow() {
  return (
    <figure className="hero-flow" aria-label="An AI agent sends a request through Parmana to a business system. Parmana allows, stops or holds each action and records the outcome.">
      <div className="flow-row">
        <div className="flow-node">
          <Bot aria-hidden="true" size={22} />
          <strong>AI agent</strong>
          <span>Requests a refund of $80</span>
        </div>
        <span className="flow-arrow" aria-hidden="true">→</span>
        <div className="flow-node flow-node--core">
          <ShieldCheck aria-hidden="true" size={22} />
          <strong>Parmana</strong>
          <ul>
            <li>Within authority → proceeds</li>
            <li>Over limit → stopped</li>
            <li>Needs approval → waits</li>
          </ul>
        </div>
        <span className="flow-arrow" aria-hidden="true">→</span>
        <div className="flow-node">
          <Database aria-hidden="true" size={22} />
          <strong>Your systems</strong>
          <span>Payments, ERP, CRM, banking</span>
        </div>
      </div>
      <figcaption className="flow-record">Every decision leaves a signed record of what was asked, what applied and what happened.</figcaption>
    </figure>
  );
}

export function StageFlow({
  stages,
}: {
  stages: { name: string; text: string; icon: React.ReactNode }[];
}) {
  return (
    <ol className="stage-flow">
      {stages.map((s, i) => (
        <li key={s.name} className="stage-card">
          <span className="stage-num" aria-hidden="true">{i + 1}</span>
          <span className="stage-icon" aria-hidden="true">{s.icon}</span>
          <h3>{s.name}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
