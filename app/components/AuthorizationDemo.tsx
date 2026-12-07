"use client";

import { useId, useState } from "react";

// An illustration of the business rules in the scenario. It runs only in the browser.
// It does not call Parmana, does not send a request anywhere, and does not
// execute a refund. It shows how a delegated limit is compared with a requested action.

const DELEGATED_MAX = 5000;
const DELEGATED_MERCHANT = "Merchant A";

const merchants = ["Merchant A", "Merchant B"] as const;

const formatInr = (value: number) => `₹${value.toLocaleString("en-IN")}`;

type Decision = {
  authorized: boolean;
  reasons: string[];
};

export function decide(input: {
  amount: number;
  merchant: string;
  eligible: boolean;
  permissionDelegated: boolean;
}): Decision {
  const reasons: string[] = [];
  if (!(input.amount > 0)) {
    reasons.push("The requested amount must be greater than zero.");
  } else if (input.amount > DELEGATED_MAX) {
    reasons.push(`The requested amount (${formatInr(input.amount)}) is above the delegated maximum (${formatInr(DELEGATED_MAX)}).`);
  }
  if (input.merchant !== DELEGATED_MERCHANT) {
    reasons.push(`The merchant (${input.merchant}) is outside the delegated scope (${DELEGATED_MERCHANT}).`);
  }
  if (!input.eligible) {
    reasons.push("The transaction is not marked as eligible for a refund.");
  }
  if (!input.permissionDelegated) {
    reasons.push("Execution has not been explicitly delegated to this agent.");
  }
  return { authorized: reasons.length === 0, reasons };
}

export function AuthorizationDemo() {
  const id = useId();
  const [amount, setAmount] = useState(50000);
  const [merchant, setMerchant] = useState<string>("Merchant A");
  const [eligible, setEligible] = useState(true);
  const [permissionDelegated, setPermissionDelegated] = useState(true);

  const decision = decide({ amount, merchant, eligible, permissionDelegated });
  const amountValid = Number.isFinite(amount) && amount > 0;

  return (
    <div className="demo" id="demonstration">
      <div className="demo-controls">
        <p className="demo-note">
          Illustration only. This page compares the requested action with the authority below. It does not call Parmana and does not run a refund.
        </p>

        <div className="demo-field">
          <label htmlFor={`${id}-amount`}>Requested refund (₹)</label>
          <input
            id={`${id}-amount`}
            type="number"
            inputMode="numeric"
            min={1}
            step={500}
            value={Number.isFinite(amount) ? amount : ""}
            onChange={(e) => setAmount(e.target.valueAsNumber)}
            aria-invalid={!amountValid}
            aria-describedby={`${id}-amount-hint`}
          />
          <span id={`${id}-amount-hint`} className="demo-hint">
            Delegated maximum: {formatInr(DELEGATED_MAX)}
          </span>
        </div>

        <div className="demo-field">
          <label htmlFor={`${id}-merchant`}>Merchant in the request</label>
          <select id={`${id}-merchant`} value={merchant} onChange={(e) => setMerchant(e.target.value)}>
            {merchants.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <span className="demo-hint">Delegated scope: {DELEGATED_MERCHANT}</span>
        </div>

        <div className="demo-check">
          <input id={`${id}-eligible`} type="checkbox" checked={eligible} onChange={(e) => setEligible(e.target.checked)} />
          <label htmlFor={`${id}-eligible`}>Transaction is eligible for refund</label>
        </div>

        <div className="demo-check">
          <input
            id={`${id}-permission`}
            type="checkbox"
            checked={permissionDelegated}
            onChange={(e) => setPermissionDelegated(e.target.checked)}
          />
          <label htmlFor={`${id}-permission`}>Execution is explicitly delegated to the agent</label>
        </div>
      </div>

      <div className="demo-stages" aria-live="polite">
        <div className="demo-stage demo-stage-ok">
          <p className="demo-stage-label">Credentials</p>
          <p className="demo-stage-value">VALID</p>
          <p className="demo-stage-text">The agent presents valid API credentials.</p>
        </div>
        <div className="demo-stage demo-stage-ok">
          <p className="demo-stage-label">API authentication</p>
          <p className="demo-stage-value">SUCCESSFUL</p>
          <p className="demo-stage-text">The request is accepted as coming from this agent.</p>
        </div>
        <div className="demo-stage">
          <p className="demo-stage-label">Requested action</p>
          <p className="demo-stage-value">{amountValid ? formatInr(amount) : "Enter an amount"} refund</p>
          <p className="demo-stage-text">Merchant: {merchant}</p>
          <p className="demo-stage-text">Delegated authority: up to {formatInr(DELEGATED_MAX)}, {DELEGATED_MERCHANT} only</p>
        </div>
        <div className={`demo-stage ${decision.authorized ? "demo-stage-ok" : "demo-stage-deny"}`}>
          <p className="demo-stage-label">Authorization result</p>
          <p className="demo-stage-value">{decision.authorized ? "ALLOWED" : "DENIED"}</p>
          {decision.reasons.length > 0 ? (
            <ul className="demo-reasons">
              {decision.reasons.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          ) : (
            <p className="demo-stage-text">Every condition in the delegated authority is met.</p>
          )}
        </div>
        <div className={`demo-stage ${decision.authorized ? "demo-stage-ok" : "demo-stage-deny"}`}>
          <p className="demo-stage-label">Execution result</p>
          <p className="demo-stage-value">{decision.authorized ? "WOULD PROCEED" : "BLOCKED"}</p>
          <p className="demo-stage-text">
            {decision.authorized
              ? "In a live system the action would run once, and a signed record would be kept."
              : "The action would be stopped before it reaches execution."}
          </p>
        </div>
      </div>
    </div>
  );
}
