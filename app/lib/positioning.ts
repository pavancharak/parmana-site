// Single source of truth for Parmana's public positioning.
// Change wording here, not in individual pages.

export const positioning = {
  category: "Independent authority layer for API endpoints",
  descriptor:
    "Parmana is an independent authority layer for API endpoints. It checks whether each request is authorized under the authority behind it before the request reaches the endpoint.",
  headline: "Requests from people and machines are checked against your authority.",
  headlineEmphasis: "Before they reach your system.",
  footer:
    "Parmana is an independent authority layer for API endpoints. It checks each request against the limits your business set, before the request reaches the system, and keeps records others can review.",
} as const;
