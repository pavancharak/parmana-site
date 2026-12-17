# Parmana Systems website

Next.js 15 (App Router), React 19, TypeScript. Static pages, no backend.

## Positioning

**Make sure your systems follow your decisions.**

Parmana is execution integrity infrastructure. It makes business decisions enforceable when autonomous systems act, and provides evidence that anyone can verify.

Wording for the homepage and pages lives in each page file. Shared names, links and navigation live in `app/lib/site.ts`.

## Site map

- `/` Home
- `/problem` The problem: access versus permission to act
- `/platform` Platform: capabilities, each labelled by status
- `/how-it-works` Five steps, with an interactive refund example
- `/architecture` Enforcement point, integration points, cryptographic integrity, status and limits
- `/use-cases` Six business workflows
- `/developers` Integration flow, execute outcomes, SDKs, repositories
- `/about` Why Parmana exists, stage, team
- `/contact` Discuss your use case

Retired routes redirect in `next.config.ts`.

## Development

Requirements: Node.js 20 or later.

```bash
npm ci
npm run dev        # http://localhost:3000
npm run check      # typecheck, lint, production build
npm run start      # serve the production build
```

## Content rules

- Claims must match the implementation. Label each capability as built, partly built or planned.
- Do not claim production volume, audits, customers, certifications or regulatory approval unless they are documented.
- Enforcement applies to actions routed through the gateway. Say so wherever enforcement is described.
- Refund examples are illustrations, not live policies.

## Links

Primary CTA opens the booking page (`bookingUrl`). Enquiries go to the survey (`inquiryUrl`). The site has no form backend.
