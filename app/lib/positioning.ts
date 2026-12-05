// Core public wording for Parmana Systems. Change wording here, not in individual pages.

export const positioning = {
  tagline: "We ensure human authority is enforceable in AI systems.",
  principle: "Human approval is only meaningful when the system enforces it.",
  summary:
    "AI agents now act for businesses: issuing refunds, paying suppliers, changing records. Parmana makes sure each of those actions stays within the authority, limits and approvals the business granted, and that the action that runs is the one that was approved.",
  footer:
    "Parmana Systems enforces human authority over autonomous business systems. It checks each action against the grant behind it before execution, and keeps signed evidence of what ran.",
  // The distinction the whole site is built around.
  approvalQuestion: "Did a person approve something?",
  enforcementQuestion:
    "Did the approver have the authority to grant it, is the grant bound to this exact action, and did the system refuse anything that differed when it ran?",
} as const;
