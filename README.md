# Parmana Systems website

Next.js 15 (App Router), React 19, TypeScript. Static pages, no backend.

## Positioning

**Make your existing business systems ready for autonomous execution.**

Parmana lets AI agents act across business systems while every action stays within the authority the business has granted, and provides evidence of what was authorized and executed.

Shared names, links and navigation live in `app/lib/site.ts`. Metadata helper: `app/lib/metadata.ts`.

## Site map

- `/` Home
- `/how-it-works` The eight-step execution journey, with approved and rejected refunds
- `/use-cases` Four business examples, each labelled by status
- `/technology` Architecture overview, connector status and limits
- `/about` Mission, stage and team

Retired routes redirect in `next.config.ts`. `/contact` opens the booking page.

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

All "Book a Call" and "Connect" actions open the booking page (`bookingUrl`). The site has no form backend.
