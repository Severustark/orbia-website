# orbia-website — CLAUDE.md

Marketing site for Orbia (get-orbia.com). Astro 7, static pages + one server route (`/api/demo`). No business logic.

## Commands
- `pnpm dev` — http://localhost:4321
- `pnpm build` then `pnpm start` — production server (Node adapter)
- `pnpm check` — astro check (types); must pass with 0 errors

## Stack
- Astro 7, TypeScript strict, Tailwind CSS 4 (tokens only in `src/styles/global.css` `@theme`)
- Fonts: Inter Tight Variable (sans), JetBrains Mono Variable (labels) via Fontsource, self-hosted
- MDX content collection `blog` (`src/content.config.ts`)
- Demo form: `src/pages/demo.astro` (client) → `src/pages/api/demo.ts` (server, Resend email), schema in `src/lib/demo.ts`
- Env vars via `astro:env` (declared in `astro.config.mjs`), never `import.meta.env` for secrets

## Rules
- Copy lives in `src/data/site.ts`; pages read from it. Change text there, not inline, when it already exists there.
- Brand colors: use token classes (`text-mars`, `bg-ink`, `bg-sand`, `bg-navy`, `text-muted`, `text-mars-deep` for small accent text on light backgrounds). No raw hex in new markup.
- Headlines follow the house style: two short contrasting sentences, one phrase wrapped in `<span class="mark">` (mars). Eyebrow above in `.eyebrow` mono caps.
- Every page starts with a dark hero (`PageHero`) and ends with `CTASection`.
- Every section that summarizes a deeper page links to it (`link-arrow`).
- Animations: plain CSS or a small inline `<script>`; must respect `prefers-reduced-motion` and pause off screen. No animation libraries.
- Accessibility: real buttons/links, labels on inputs, visible focus, text contrast ≥ 4.5:1 (white text on mars only at large sizes; use `text-ink` for small text on mars).
- Product UI mockups use sample data and carry an "Illustrative example" label.
- Demo form must stay company-email-only (client check + server check + MX lookup).

## Workflow
- One change per branch/PR. Before finishing: `pnpm check && pnpm build` green, click through the changed pages at 1440 px and 390 px.
