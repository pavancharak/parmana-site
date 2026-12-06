// Core public wording for Parmana Systems. Change wording here, not in individual pages.

export const positioning = {
  tagline: "Keep AI within the authority you give it.",
  principle: "Parmana checks every action before it runs, and stops anything that doesn’t match your approval.",
  summary:
    "AI now takes real actions for your business: refunds, supplier payments, changes to records. Parmana makes sure each action matches the approval you gave, before it happens, so leaders can show with evidence, not just logs, that a decision was carried through to execution.",
  footer:
    "Parmana Systems helps leaders keep AI within the limits they set, and show with evidence that each decision was carried through. Each action is checked before it runs, and every decision is recorded.",
  pillars: [
    {
      title: "Pre-execution control",
      text: "Every action is checked against your approval right before it runs. Anything that doesn’t match is stopped.",
    },
    {
      title: "Post-execution evidence",
      text: "Each decision and result is recorded in a signed form that an outsider can check without relying on us. Keeping this record is a regulatory requirement for many businesses.",
    },
  ],
  approvalQuestion: "Did someone approve it?",
  enforcementQuestion:
    "Was the person allowed to approve it, does the approval cover exactly this action, and was anything different stopped before it ran?",
} as const;
