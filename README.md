# Parmana Systems website

The site is a Next.js 15 App Router application for Parmana Systems.

## Positioning

**Keep business authority intact when AI acts for your business.**

Parmana ensures AI agents execute only within the business authority delegated to them, and produces independently verifiable cryptographic evidence of execution.

Category: Authority enforcement infrastructure for autonomous AI systems.

AUTHORITY → AUTHORIZATION → EXECUTION → EVIDENCE

Wording lives in `app/lib/positioning.ts`. Change it there, not in individual pages. The wording follows the master website rebuild brief.

## Site map

- `/` — Home: valid credentials and valid authority, the four-part model, the architecture, use cases, technology, and The Authority Line invitation
- `/platform` — Platform: the enforcement boundary, what works today and what does not
- `/problem` — The problem, and how Parmana fits alongside existing access controls (comparison table)
- `/use-cases` — Six business workflows: what is implemented in the prototype and what is planned
- `/technology` — Design principles for developers and security researchers, each labelled by status
- `/how-it-works` — Refund walkthrough: a ₹25,000 request against a ₹5,000 delegated limit
- `/evidence` — Evidence and trust: implemented, under development, and planned
- `/ai-will-change-human-work` — Essay: AI and human judgment
- `/careers` — Who Parmana is looking for, and why it is not looking for AI builders
- `/contact` — Talk to us

## Development

Requirements: Node.js 20 or later.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

Build for production:

```bash
npm run build
npm run start
```

## Core implementation

- Next.js App Router
- React 19
- TypeScript
- CSS design system in `app/globals.css`
- Shared navigation and page components in `app/components/SiteChrome.tsx`

## Important content boundaries

The site distinguishes an approval from what actually ran, and a record being intact from proof that the rules were right. Examples are labelled as illustrations.

Primary CTAs currently point to the existing Cal.com booking URL. Developer documentation links to `https://docs.parmanasystems.com`.
