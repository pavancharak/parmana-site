# Parmana Systems website

The site is a Next.js 15 App Router application for Parmana Systems.

## Positioning

**We make sure AI follows the authority people give it.**

Parmana checks every action an AI takes against the approval behind it, before the action runs. Anything that doesn’t match is stopped, and every decision is recorded in a way anyone can check.

The site is written for business readers first. Technical detail lives in the developer guide.

## Site map

- `/` — Home: what Parmana does and why
- `/problem` — Why approvals aren’t enough
- `/how-it-works` — The path from your rules to a record
- `/platform` — Product: what works today and what doesn’t yet
- `/use-cases` — Six examples of AI acting within an approval
- `/research` — Papers and drafts, with their status
- `/about` — Why we exist, what we believe, the team
- `/contact` — Talk to us
- `/license` — Licensing information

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
