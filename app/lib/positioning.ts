// Core public wording for Parmana Systems. Change wording here, not in individual pages.
// Wording follows the master website rebuild brief. Change wording here, not in pages.

export const positioning = {
  company: "Parmana Systems",
  category: "Authority enforcement infrastructure for autonomous AI systems",
  // Primary positioning line. Used in the hero, metadata and footer.
  headline: "Keep business authority intact when AI acts for your business.",
  // Central thesis, stated once for pages that need a single summary sentence.
  thesis: "Parmana ensures AI agents execute only within the business authority delegated to them and produces independently verifiable cryptographic evidence of execution.",
  summary:
    "Parmana ensures AI agents execute only within the business authority delegated to them, and produces independently verifiable cryptographic evidence of execution.",
  // Supporting statement under the headline.
  supporting: "Make sure every action stays within what your business allows.",
  tagline: "Provable AI execution.",
  philosophy: "AI can propose. Business authority determines what is permitted. Parmana ensures execution respects that authority.",
  heroSupport:
    "AI agents can have valid credentials and still execute actions your business never authorized. Parmana enforces delegated business authority before execution and produces independently verifiable cryptographic evidence.",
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
  footer: "Make sure every action stays within what your business allows.",
} as const;
