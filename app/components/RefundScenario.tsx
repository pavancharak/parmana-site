"use client";

import { useState } from "react";

// Illustration of the refund rule used across the site. The rule is an example, not a live policy.
const amounts = [2500, 5000, 12000, 50000];

const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

type Outcome = { kind: "allow" | "block"; title: string; text: string };

function decide(amount: number, approved: boolean): Outcome {
  if (amount <= 5000) {
    return {
      kind: "allow",
      title: "Allowed and released",
      text: "Within the ₹5,000 limit. The refund proceeds, and a signed record is written.",
    };
  }
  if (!approved) {
    return {
      kind: "block",
      title: "Blocked. Not released.",
      text: "Above ₹5,000 the rule requires a person's approval. None exists for this request, so nothing is sent to the payment system.",
    };
  }
  return {
    kind: "allow",
    title: "Released once, with approval",
    text: "The signed approval covers this exact request and can be used once. The refund proceeds, and the approval is recorded with it.",
  };
}

export function RefundScenario() {
  const [amount, setAmount] = useState(50000);
  const [approved, setApproved] = useState(false);
  const outcome = decide(amount, approved);

  return (
    <div>
      <p style={{ marginBottom: "0.5rem", fontWeight: 600, color: "var(--ink)" }} id="amount-label">
        The agent requests a refund of
      </p>
      <div className="scenario__controls" role="group" aria-labelledby="amount-label">
        {amounts.map((a) => (
          <button
            key={a}
            type="button"
            className="amount-button"
            aria-pressed={amount === a}
            onClick={() => setAmount(a)}
          >
            {formatINR(a)}
          </button>
        ))}
      </div>

      <div className="scenario__controls" role="group" aria-label="Approval">
        <button
          type="button"
          className="amount-button"
          aria-pressed={approved}
          onClick={() => setApproved((v) => !v)}
        >
          {approved ? "Signed approval: present" : "Signed approval: none"}
        </button>
      </div>

      <div
        className={`scenario__result scenario__result--${outcome.kind === "allow" ? "allow" : "block"}`}
        role="status"
        aria-live="polite"
      >
        <strong>{outcome.title}</strong>
        <p>{outcome.text}</p>
      </div>

      <ul className="scenario__rules">
        <li>
          <strong style={{ color: "var(--ink)" }}>The business rule:</strong> refunds up to ₹5,000 are allowed. Above
          ₹5,000, a person must approve the specific refund.
        </li>
        <li>
          <strong style={{ color: "var(--ink)" }}>Valid credentials are not enough.</strong> The agent’s access says
          it may call the refund system. It does not say this amount was permitted.
        </li>
      </ul>
    </div>
  );
}
