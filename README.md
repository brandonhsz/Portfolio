# Portfolio — Brandon Hernández

Personal portfolio built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.
The site is fully static: content lives in typed files under `src/data/`, with no database or API.

## Getting started

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
pnpm lint
pnpm typecheck
```

## Editing content

- Projects: `src/data/projects.ts`
- Skills: `src/data/skills.ts` (icons from `react-icons/si`)
- Social links: `src/data/social.ts`

## Deploy

Hosted on Cloudflare Pages (project `brandonhsz-portfolio`) at https://brandon.topolabs.app.
The site is a static export (`out/`):

```bash
pnpm run deploy   # next build && wrangler pages deploy
```
