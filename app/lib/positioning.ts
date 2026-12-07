// Core public wording for Parmana Systems. Change wording here, not in individual pages.
// Wording follows the website update brief for the trust-infrastructure positioning.
// Do not broaden these lines into generic AI governance or AI security messaging.

export const positioning = {
  company: "Parmana Systems",
  category: "Trust Infrastructure for Decisions",
  headline: "Keep control when AI acts for your business.",
  tagline: "Keep control when AI acts for your business.",
  heroTitle: "When AI acts for your business, make sure it stays within its authority.",
  heroSupport: [
    "Your AI agents may have access to business systems. That does not mean every action they can technically perform is authorized.",
    "Parmana ensures that actions remain within the authority delegated to them and creates independently verifiable evidence of execution.",
  ],
  summary:
    "Parmana ensures that when AI agents and software act on behalf of a business, they exercise only the authority legitimately delegated to them, and that their execution can be independently verified.",
  supporting:
    "AI agents can reason, plan and propose actions. But having valid credentials does not automatically mean they have legitimate authority to perform every action. Parmana provides an independent control layer that ensures delegated business authority is enforced when software executes decisions. It produces cryptographic evidence that execution remained within the authority granted.",
  coreStatement:
    "Existing infrastructure controls access. Parmana ensures delegated human authority is enforced when AI acts, and provides cryptographic evidence that execution stayed within that authority.",
  principle: "AI can propose actions. Business authority determines what it may execute.",
  operatingPrinciple: "AUTHORITY → AUTHORIZATION → EXECUTION → EVIDENCE",
  footer: "Trust Infrastructure for Decisions.",
  credentialLayers: [
    { title: "Authentication", text: "Establishes who or what is making a request." },
    { title: "Access control", text: "Determines what a credential can technically access." },
    { title: "Policy enforcement", text: "Evaluates whether an action satisfies defined rules." },
    { title: "Delegated authority", text: "Establishes what the business has actually permitted an agent to do on its behalf." },
    { title: "Execution evidence", text: "Establishes what happened, and whether it remained within that authority." },
  ],
  stages: [
    {
      label: "Authority",
      question: "What has the business delegated to the agent?",
      title: "The business defines what an agent may do",
      text: "Permitted operations, limits and conditions are written down as explicit, versioned rules. Changes to them are approved by a second person.",
    },
    {
      label: "Authorization",
      question: "Does this specific action fall within that delegated authority?",
      title: "Scope and limits are verified for each action",
      text: "Each proposed action is checked against the delegated rules. If no rule covers it, it is refused. Where a rule needs a person, a signed approval for that exact action is required.",
    },
    {
      label: "Execution",
      question: "Enforced at the execution boundary, before the action reaches the business system.",
      title: "Actions are checked before they reach the protected system",
      text: "Only actions that pass the check are released, once. Connector credentials stay inside the gateway on supported paths, so the agent never receives them.",
    },
    {
      label: "Evidence",
      question: "Cryptographically verifiable proof of the authorization decision and the execution.",
      title: "Signed evidence supports independent verification",
      text: "The authorization decision and its outcome are recorded in a signed form. Anyone can verify the record offline, with the public key they choose to trust.",
    },
  ],
  approvalQuestion: "Did someone approve it?",
  enforcementQuestion:
    "Was the person allowed to approve it, does the approval cover exactly this action, and was anything different stopped before it ran?",
} as const;
