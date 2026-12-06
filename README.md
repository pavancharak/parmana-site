# Parmana Systems website

The site is a Next.js 15 App Router application for Parmana Systems.

## Positioning

**Two themes:** pre-execution control and post-execution evidence.

- **Pre-execution control.** Every action is checked against a policy a person has approved, right before it runs. Anything that doesn’t match is stopped.
- **Post-execution evidence.** Each decision and result is recorded in a signed form that anyone can verify independently, without relying on Parmana. For many organisations, keeping this record is a regulatory requirement.

The site is written for business readers first. Technical detail lives in the developer guide.

## Site map

- `/` — Home: the two themes, how it works, the team
- `/problem` — Control and evidence: why approvals aren’t enough
- `/how-it-works` — The path from your rules to a signed record
- `/ai-will-change-human-work` — Essay: AI will change human work; it will not replace human judgment
- `/contact` — Talk to us, and the short survey

The team section is on the home page (`/#team`). The footer and the banner above the header link to the essay.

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
