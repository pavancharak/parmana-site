// Core public wording for Parmana Systems. Change wording here, not in individual pages.
// Positioning is fixed by the website rebuild brief. Do not reposition the product here.

export const positioning = {
  company: "Parmana Systems",
  category: "Trust infrastructure for delegated business authority",
  // Primary positioning line. Used in the hero, metadata and footer.
  headline: "Delegate the work. Never delegate away your authority.",
  // Central thesis, stated once for pages that need a single summary sentence.
  thesis: "Parmana makes delegated business authority enforceable when autonomous systems act on behalf of a business.",
  summary:
    "Parmana lets businesses delegate critical work to AI agents and software, and enforces the authority they were given at the moment each action is attempted. Every decision is recorded as evidence that anyone can verify.",
  heroSupport:
    "Let AI agents handle payments, refunds and critical business operations. Parmana ensures they execute only within the authority your business has delegated.",
  // Lifecycle used across the whole site.
  lifecycle: [
    {
      label: "Declared",
      question: "What has the business delegated?",
      text: "The business writes the authority it is willing to delegate as explicit, versioned rules: limits, permitted vendors, permitted purposes.",
    },
    {
      label: "Authorized",
      question: "Does this action fall within that authority?",
      text: "Each attempted action is checked against the declared rules. If no rule permits it, it is refused. Where a rule needs a person, a signed approval for that exact action is required.",
    },
    {
      label: "Executed",
      question: "Does only the authorized action proceed?",
      text: "Only an authorized action is released to the business system, once. Valid credentials alone never release an action.",
    },
    {
      label: "Proven",
      question: "Can anyone check what happened?",
      text: "The decision and the outcome are recorded as signed evidence. Anyone can verify the record with the public key they choose to trust.",
    },
  ],
  // The four-question distinction used on the problem page.
  layers: [
    {
      title: "Valid credentials",
      question: "Who or what is acting?",
      text: "The system confirms the agent is who it claims to be.",
    },
    {
      title: "API permissions",
      question: "What can this credential reach?",
      text: "The payment API accepts the request because the credential allows refunds.",
    },
    {
      title: "Delegated business authority",
      question: "What did the business actually permit?",
      text: "Refunds up to ₹5,000, for approved transactions, with a named person for anything larger.",
    },
    {
      title: "Authorized execution",
      question: "Was this action checked against that authority before it ran?",
      text: "Only an action within the delegated authority is released, and the decision is recorded.",
    },
  ],
  footer: "Delegate the work. Never delegate away your authority.",
} as const;
