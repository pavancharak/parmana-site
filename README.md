# Parmana Systems website

The site is a Next.js 15 App Router application for Parmana Systems.

## Positioning

**Keep control when AI acts for your business.**

Parmana ensures autonomous systems execute only within the authority your business delegates, and provides cryptographic evidence that they did.

Category: Delegated Authority Enforcement and Execution Integrity.

DECLARED → AUTHORIZED → EXECUTED → PROVEN

Wording lives in `app/lib/positioning.ts`. Change it there, not in individual pages.

## Site map

- `/` — Home: the problem, the four stages, the refund example
- `/platform` — Platform: the enforcement boundary, what works today and what does not
- `/problem` — The problem, and how Parmana relates to existing access controls
- `/how-it-works` — Refund walkthrough: a ₹25,000 request against a ₹5,000 delegated limit
- `/evidence` — Evidence and trust: implemented, under development, and planned
- `/ai-will-change-human-work` — Essay: AI and human judgment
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
