// Core public wording for Parmana Systems. Change wording here, not in individual pages.
// Locked messaging: do not dilute, broaden or reposition these lines.

export const positioning = {
  headline: "Keep control when AI acts for your business.",
  tagline: "Keep control when AI acts for your business.",
  summary:
    "Parmana ensures autonomous systems execute only within the authority your business delegates, and provides cryptographic evidence that they did.",
  category: "Delegated Authority Enforcement and Execution Integrity.",
  principle: "AI can propose actions. Businesses delegate authority. Parmana ensures execution stays within that authority.",
  operatingPrinciple: "DECLARED → AUTHORIZED → EXECUTED → PROVEN",
  footer: "Delegated Authority Enforcement and Execution Integrity.",
  stages: [
    {
      label: "Declared",
      title: "The business defines what an agent may do",
      text: "Permitted operations, limits and conditions are written down as explicit, versioned rules. Changes to them are approved by a second person.",
    },
    {
      label: "Authorized",
      title: "Scope and limits are verified for each action",
      text: "Each proposed action is checked against the delegated rules. If no rule covers it, it is refused. Where a rule needs a person, a signed approval for that exact action is required.",
    },
    {
      label: "Executed",
      title: "Actions are checked before they reach the protected system",
      text: "Only actions that pass the check are released, once. Connector credentials stay inside the gateway on supported paths, so the agent never receives them.",
    },
    {
      label: "Proven",
      title: "Signed evidence supports independent verification",
      text: "The authorization decision and its outcome are recorded in a signed form. Anyone can verify the record offline, with the public key they choose to trust.",
    },
  ],
  approvalQuestion: "Did someone approve it?",
  enforcementQuestion:
    "Was the person allowed to approve it, does the approval cover exactly this action, and was anything different stopped before it ran?",
} as const;
