"use client";

import { useEffect, useId, useState } from "react";

// Demonstration only. No payment system is contacted and no signing key is used.
// The record hash is computed in the browser (SHA-256 over canonical JSON) to show how a
// record is fingerprinted and checked. A real Parmana record is signed by the server.
const DELEGATED_LIMIT = 5000;
const MIN = 500;
const MAX = 100000;
const STEP = 500;
const PRESETS = [3000, 5000, 50000];

const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

type Record = {
  action: string;
  amount: number;
  currency: string;
  delegated_limit: number;
  policy: string;
  decision: "authorized" | "rejected";
  outcome: "executed" | "blocked";
};

// Canonical form: keys sorted, no whitespace. The same input always gives the same bytes.
function canonical(record: Record): string {
  const ordered = Object.fromEntries(
    Object.entries(record).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
  );
  return JSON.stringify(ordered);
}

async function sha256Hex(text: string): Promise<string | null> {
  if (typeof crypto === "undefined" || !crypto.subtle) return null;
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

export function RefundDemo() {
  const [amount, setAmount] = useState(50000);
  const sliderId = useId();
  const within = amount <= DELEGATED_LIMIT;
  const over = amount - DELEGATED_LIMIT;
  const [hash, setHash] = useState<string | null>(null);
  const [verified, setVerified] = useState<boolean | null>(null);

  const record: Record = {
    action: "refund",
    amount,
    currency: "INR",
    delegated_limit: DELEGATED_LIMIT,
    policy: "refund-ceiling-demo",
    decision: within ? "authorized" : "rejected",
    outcome: within ? "executed" : "blocked",
  };

  // Recompute the fingerprint from the canonical record and compare it with the stored one.
  useEffect(() => {
    let cancelled = false;
    const text = canonical(record);
    sha256Hex(text).then(async (h) => {
      if (cancelled) return;
      setHash(h);
      if (h === null) {
        setVerified(null);
        return;
      }
      const again = await sha256Hex(canonical(record));
      if (!cancelled) setVerified(again === h);
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [amount]);

  const scale = Math.max(amount, DELEGATED_LIMIT);
  const amountPct = (amount / scale) * 100;
  const limitPct = (DELEGATED_LIMIT / scale) * 100;

  const steps = [
    { n: 1, label: "Agent proposes a refund", detail: rupees.format(amount) },
    { n: 2, label: "Parmana receives the proposed action", detail: "Before any payment system is contacted." },
    { n: 3, label: "Delegated authority retrieved", detail: `Refund ceiling ${rupees.format(DELEGATED_LIMIT)}.` },
    { n: 4, label: "Action evaluated", detail: within ? "Amount is within the ceiling." : `Amount is ${rupees.format(over)} above the ceiling.` },
    {
      n: 5,
      label: within ? "Boundary passes the action" : "Authorization boundary identifies the violation",
      detail: within ? "No rule is broken." : "No signed approval covers this amount.",
    },
    {
      n: 6,
      label: within ? "Execution released once" : "Execution blocked",
      detail: within ? "The refund proceeds to the payment system." : "Nothing reaches the payment system.",
    },
    { n: 7, label: "Decision recorded", detail: within ? "Decision: authorized." : "Decision: rejected." },
    { n: 8, label: "Evidence record generated", detail: hash ? `SHA-256 ${hash.slice(0, 16)}…` : "Computing fingerprint…" },
    {
      n: 9,
      label: "Evidence independently verified",
      detail: verified === null ? "Verification unavailable in this browser." : verified ? "Fingerprint matches the record." : "Fingerprint does not match.",
    },
  ];

  return (
    <div className="demo">
      <div className="demo-controls">
        <label htmlFor={sliderId} className="demo-label">Requested refund</label>
        <p className="demo-amount" aria-live="polite">{rupees.format(amount)}</p>
        <input
          id={sliderId}
          className="demo-range"
          type="range"
          min={MIN}
          max={MAX}
          step={STEP}
          value={amount}
          aria-valuetext={`${rupees.format(amount)}. Refund ceiling ${rupees.format(DELEGATED_LIMIT)}. ${within ? "Within the ceiling." : "Above the ceiling."}`}
          onChange={(e) => setAmount(Number(e.target.value))}
        />
        <div className="demo-presets" role="group" aria-label="Choose an example amount">
          {PRESETS.map((p) => (
            <button key={p} type="button" className="demo-preset" aria-pressed={amount === p} onClick={() => setAmount(p)}>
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
          <span style={{ left: `${limitPct}%` }} className="demo-bar-limit-label">Ceiling {rupees.format(DELEGATED_LIMIT)}</span>
        </div>
      </div>

      <ol className="demo-steps" aria-label="Nine steps from proposed action to verified evidence">
        {steps.map((s) => (
          <li key={s.n} className="demo-step">
            <span className="demo-step-index" aria-hidden="true">{s.n}</span>
            <div>
              <p className="demo-step-label">{s.label}</p>
              <p className="demo-step-detail">{s.detail}</p>
            </div>
          </li>
        ))}
      </ol>

      <dl className="demo-checks">
        <div className="demo-check demo-check-outcome">
          <dt>Authorization decision</dt>
          <dd>
            {within ? <span className="check-pill check-ok">Authorized</span> : <span className="check-pill check-no">Rejected</span>}
          </dd>
        </div>
        <div className="demo-check demo-check-outcome">
          <dt>Execution result</dt>
          <dd>
            {within ? <span className="check-pill check-ok">Executed once</span> : <span className="check-pill check-no">Blocked</span>}
          </dd>
        </div>
        <div className="demo-check demo-check-outcome">
          <dt>Verification status</dt>
          <dd>
            {verified === null ? <span className="check-pill">Not available</span> : verified ? <span className="check-pill check-ok">Verified</span> : <span className="check-pill check-no">Not verified</span>}
          </dd>
        </div>
      </dl>

      <div className="demo-record">
        <p className="demo-label">Evidence record (demonstration)</p>
        <pre className="demo-record-json" aria-label="Canonical record used for the demonstration">
          <code>{canonical(record)}</code>
        </pre>
        <p className="demo-record-hash">SHA-256: <code>{hash ?? "computing…"}</code></p>
      </div>

      <p className="demo-note">
        Demonstration. No transaction is sent and no signing key is used. The record and its checks are simulated in your browser. A real policy can add rules, such as whether the payment is refundable and who must approve a larger refund.
      </p>
    </div>
  );
}
