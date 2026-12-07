# Parmana Systems website

The site is a Next.js 15 App Router application for Parmana Systems.

## Positioning

**Your credentials are valid. But is your action authorized?**

Authentication establishes identity. Authorization establishes what an identity is permitted to do. Parmana ensures that delegated authority is enforced before an action reaches execution, and keeps signed evidence that anyone can verify. Parmana is not an authentication provider, an IAM replacement, an API gateway or an AI guardrail.

The site is written for business readers first. Technical detail lives in the developer guide.

## Site map

- `/` — Home: the authority gap, a live authorization demonstration, how Parmana works, and the technical architecture
- `/problem` — Why valid access can still produce unauthorized actions
- `/how-it-works` — How delegated authority is enforced, from credentials to a verifiable record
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
