"use client";

import { useId, useState } from "react";

// Illustration only. Nothing is sent to any payment system. The values are fixed for this example.
const DELEGATED_LIMIT = 5000;
const MIN = 500;
const MAX = 100000;
const STEP = 500;
const PRESETS = [2500, 5000, 5500, 25000, 50000];

const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export function RefundDemo() {
  const [amount, setAmount] = useState(50000);
  const sliderId = useId();
  const within = amount <= DELEGATED_LIMIT;
  const over = amount - DELEGATED_LIMIT;

  // Bar scale: the wider of the request and the limit fills the track.
  const scale = Math.max(amount, DELEGATED_LIMIT);
  const amountPct = (amount / scale) * 100;
  const limitPct = (DELEGATED_LIMIT / scale) * 100;

  return (
    <div className="demo">
      <div className="demo-controls">
        <label htmlFor={sliderId} className="demo-label">
          Requested refund
        </label>
        <p className="demo-amount" aria-live="polite">{rupees.format(amount)}</p>
        <input
          id={sliderId}
          className="demo-range"
          type="range"
          min={MIN}
          max={MAX}
          step={STEP}
          value={amount}
          aria-valuetext={`${rupees.format(amount)}. Delegated limit ${rupees.format(DELEGATED_LIMIT)}. ${within ? "Within the limit." : "Exceeds the limit."}`}
          onChange={(e) => setAmount(Number(e.target.value))}
        />
        <div className="demo-presets" role="group" aria-label="Choose an example amount">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              className="demo-preset"
              aria-pressed={amount === p}
              onClick={() => setAmount(p)}
            >
              {rupees.format(p)}
            </button>
          ))}
        </div>
      </div>

      <div className="demo-bar" aria-hidden="true">
        <div className="demo-bar-track">
          <div className={`demo-bar-fill${within ? " is-within" : " is-exceeded"}`} style={{ width: `${amountPct}%` }} />
          <div className="demo-bar-limit" style={{ left: `${limitPct}%` }} />
        </div>
        <div className="demo-bar-legend">
          <span>₹0</span>
          <span style={{ left: `${limitPct}%` }} className="demo-bar-limit-label">
            Limit {rupees.format(DELEGATED_LIMIT)}
          </span>
        </div>
      </div>

      <dl className="demo-checks">
        <div className="demo-check">
          <dt>Credentials</dt>
          <dd><span className="check-pill check-ok">Valid</span> The agent is who it claims to be.</dd>
        </div>
        <div className="demo-check">
          <dt>API permission</dt>
          <dd><span className="check-pill check-ok">Granted</span> The payment API accepts refund requests from this credential.</dd>
        </div>
        <div className="demo-check">
          <dt>Delegated authority</dt>
          <dd>
            {within ? (
              <><span className="check-pill check-ok">Within</span> {rupees.format(amount)} is within the {rupees.format(DELEGATED_LIMIT)} limit.</>
            ) : (
              <><span className="check-pill check-no">Exceeded</span> {rupees.format(amount)} is {rupees.format(over)} above the {rupees.format(DELEGATED_LIMIT)} limit.</>
            )}
          </dd>
        </div>
        <div className="demo-check demo-check-outcome">
          <dt>Outcome</dt>
          <dd>
            {within ? (
              <><span className="check-pill check-ok">Released once</span> The action proceeds, and a signed record is written.</>
            ) : (
              <><span className="check-pill check-no">Execution denied</span> The request is refused before it reaches the payment system. The refusal is recorded.</>
            )}
          </dd>
        </div>
      </dl>

      <p className="demo-note">
        Illustration. No transaction is sent. This example checks only the amount. A real policy can add rules, such as whether the payment is refundable and who must approve a larger refund.
      </p>
    </div>
  );
}
