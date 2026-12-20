import { CheckCircle2, XCircle } from "lucide-react";

const approved = [
  ["Request", "Refund $80 to order #1042"],
  ["Authority", "Refunds up to $200"],
  ["Decision", "Within limit, no approval needed"],
  ["Result", "Released once. Refund sent to the payment system"],
  ["Record", "Request, limit applied, decision and refund reference, signed"],
];

const rejected = [
  ["Request", "Refund $1,500 to order #1077"],
  ["Authority", "Refunds up to $200"],
  ["Decision", "Above limit. Refused"],
  ["Result", "Nothing sent. The payment system is not called"],
  ["Record", "Request, limit applied and refusal reason, signed"],
];

export function RefundCompare() {
  return (
    <div className="compare">
      <Column title="Approved" tone="ok" rows={approved} icon={<CheckCircle2 aria-hidden="true" size={20} />} />
      <Column title="Rejected" tone="no" rows={rejected} icon={<XCircle aria-hidden="true" size={20} />} />
    </div>
  );
}

function Column({
  title,
  tone,
  rows,
  icon,
}: {
  title: string;
  tone: "ok" | "no";
  rows: string[][];
  icon: React.ReactNode;
}) {
  return (
    <article className={`compare-card compare-card--${tone}`}>
      <header>
        {icon}
        <h3>{title}</h3>
      </header>
      <dl>
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
