import type { Status } from "../components/SiteChrome";

// One source for the four business use cases. Each page explains the same five things, in the same order.
// Status describes what exists today. Do not raise a status without the evidence named in `statusNote`.

export type UseCase = {
  slug: string;
  name: string;
  summary: string;
  status: Status;
  statusNote: string;
  delegates: string;
  authority: string;
  evaluates: string;
  whenExceeded: string;
  evidence: string;
};

export const useCases: UseCase[] = [
  {
    slug: "payments",
    name: "AI-initiated payments",
    summary: "Let an agent initiate business payments within defined limits and approved conditions.",
    status: "planned",
    statusNote:
      "The policy engine evaluates amount-based rules, as the shipped refund policy does. No payments policy is shipped yet.",
    delegates: "Initiating business payments to payees the business has approved, for purposes the business has named.",
    authority: "A payment limit per payee or per period, the approved payees, and the conditions under which a named person must approve.",
    evaluates: "The amount, the payee, the purpose and whether a required approval exists for this exact payment.",
    whenExceeded: "The payment is refused and does not reach the payment system. A person with the right approval can then decide what happens next.",
    evidence: "A signed record of the decision, the rule it was checked against, and the outcome.",
  },
  {
    slug: "refunds",
    name: "Refund authorization",
    summary: "Let an agent process refunds without giving it unrestricted refund authority.",
    status: "implemented",
    statusNote:
      "The payment-refund policy ships in parmana-core and is covered by tests. The Razorpay connector has been tested in test mode only.",
    delegates: "Issuing refunds for eligible payments, up to the amount the business has set.",
    authority: "A refund ceiling, the eligibility rule for the payment, and a signed manager approval for any refund that needs one.",
    evaluates: "Whether the payment is refundable, whether the amount is within the limit, and whether the approval covers this exact amount.",
    whenExceeded: "A refund above the limit, or without a matching approval, is refused. A refund for a payment that is not refundable is refused.",
    evidence: "A signed record of each refusal and each release. An approval can be used once.",
  },
  {
    slug: "vendor-payments",
    name: "Vendor payments",
    summary: "Delegate vendor transactions while keeping authority over which vendors are permitted and the boundaries of each payment.",
    status: "planned",
    statusNote:
      "No vendor-payment policy or connector is in production. The connector repository holds invoice and refund connectors, tested only against test or simulated services.",
    delegates: "Paying approved vendors for approved purchases, within agreed amounts.",
    authority: "The list of permitted vendors, the amount per invoice or period, and the approver for anything above the limit.",
    evaluates: "Whether the vendor is on the permitted list, and whether the amount is within the limit.",
    whenExceeded: "A payment to an unlisted vendor, or above the limit, is refused. Nothing is sent to the vendor.",
    evidence: "A signed record of the vendor checked, the limit applied and the outcome.",
  },
  {
    slug: "business-operations",
    name: "Business workflows",
    summary: "Let agents carry out operational tasks within the authority the business has granted: records, messages, approvals.",
    status: "development",
    statusNote:
      "Connectors exist for GitHub, Slack and HubSpot. GitHub has passed live tests against a test repository. Slack and HubSpot have not yet run against a live system.",
    delegates: "Operational steps such as updating a deal, posting a message or merging an approved change.",
    authority: "Which systems the agent may act in, which actions it may take in each, and any limits on the records it may change.",
    evaluates: "Whether the requested action is one the business has delegated, against the record it touches, for this exact target.",
    whenExceeded: "An action outside the delegated scope is refused before it reaches the system.",
    evidence: "A signed record of each action checked, its target and its outcome.",
  },
];

export function getUseCase(slug: string): UseCase | undefined {
  return useCases.find((u) => u.slug === slug);
}
