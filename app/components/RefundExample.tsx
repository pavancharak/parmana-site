"use client";

import { useState } from "react";

// Illustration of the refund decision used on the homepage. The limit is an example, not a live policy.
const LIMIT = 5000;
const attempts = [2000, 4000, 8000];

const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function RefundExample() {
  const [index, setIndex] = useState(0);
  const amount = attempts[index];
  const allowed = amount <= LIMIT;

  return (
    <div>
      <p id="attempt-question" style={{ marginBottom: "0.5rem", fontWeight: 600, color: "var(--ink)" }}>
        The AI agent attempts a refund of
      </p>
      <div className="scenario__controls" role="group" aria-labelledby="attempt-question">
        {attempts.map((a, i) => (
          <button
            key={a}
            type="button"
            className="amount-button"
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            {formatINR(a)}
          </button>
        ))}
      </div>

      <ol className="check-steps" aria-label="How Parmana checks this action">
        <li>
          <strong>Request received.</strong> The agent asks to refund {formatINR(amount)}.
        </li>
        <li>
          <strong>Compared with the decision.</strong> The business allows refunds up to {formatINR(LIMIT)} automatically.
          Above that, a person must approve.
        </li>
        <li>
          <strong>Outcome.</strong>{" "}
          {allowed
            ? "The amount is within the limit, so the action is allowed."
            : "The amount is above the limit, and no approval exists, so the action is stopped."}
        </li>
      </ol>

      <div
        className={`scenario__result scenario__result--${allowed ? "allow" : "hold"}`}
        role="status"
        aria-live="polite"
      >
        <strong>{allowed ? "Allowed" : "Requires human approval"}</strong>
        <p>
          {allowed
            ? `${formatINR(amount)} is within the automatic limit. Parmana allows the action and records what was released.`
            : `${formatINR(amount)} is above the automatic limit. Parmana holds it. It is not sent to the payment system until a person approves it.`}
        </p>
      </div>

      <p className="note" style={{ marginTop: "1.25rem" }}>
        Parmana does not decide refunds. The business set the limit. Parmana checks each action against it. This is an
        illustration, and it applies to actions that pass through Parmana.
      </p>
    </div>
  );
}
