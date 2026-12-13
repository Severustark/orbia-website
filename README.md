# Orbia website (get-orbia.com)

Multi-page marketing site for Orbia. Astro 7 + Tailwind CSS 4. Pages are static HTML; only the demo form endpoint (`/api/demo`) runs on the server.

| Page | Path | Contents |
| --- | --- | --- |
| Home | `/` | Hero, animated integration flow, problems → results, solution, Closed-Loop, difference, orbit, artifacts, FAQ teaser |
| Products | `/products` | Dev-ready spec, engineering ticket, decision record, how a spec is made |
| Platform | `/platform` | Integrations (full flow), Closed-Loop, Memory Explorer, knowledge graph orbit, security |
| Solutions | `/solutions` | Problems → results, comparison table, by role |
| FAQ | `/faq` | 9 questions, grouped, FAQPage schema |
| Company | `/company` | Why now, vision, principles, design partners, contact |
| Blog | `/blog`, `/blog/[slug]` | MDX posts in `src/content/blog`, RSS at `/rss.xml` |
| Demo | `/demo` | Company-email-only form → email to the team |
| Legal | `/legal/privacy`, `/legal/terms`, `/legal/kvkk` | **Drafts — have them reviewed before launch** |

## Run it on Ubuntu with VS Code

```bash
# 1. Node 22+ (Node 24 LTS recommended) and pnpm
curl -fsSL https://fnm.vercel.app/install | bash   # then reopen the terminal
fnm install 24 && fnm default 24
corepack enable

# 2. Install and start
cd orbia-website
pnpm install
pnpm dev            # http://localhost:4321
```

Open the folder in VS Code and accept the recommended extensions (Astro, Tailwind, MDX, Prettier, Claude Code).

Without email settings, demo requests in `pnpm dev` are saved to `.data/leads.jsonl` so you can test the form.

## Demo form → your inbox

The form only accepts company addresses: personal domains (Gmail, Hotmail, Outlook, Yahoo, iCloud, Yandex and more, see `freeEmailDomains` in `src/data/site.ts`) are rejected in the browser and again on the server, and the server checks the domain has mail (MX) records.

Delivery uses [Resend](https://resend.com):

1. Create a Resend account and verify the `get-orbia.com` domain (add the DNS records it shows).
2. Create an API key.
3. `cp .env.example .env` and fill in `RESEND_API_KEY`, `DEMO_NOTIFY_EMAIL` (your team inbox, comma separated for several) and `DEMO_FROM_EMAIL`.
4. Restart the server. Each request arrives as an email with *reply-to* set to the visitor, and the visitor gets a short confirmation (turn off with `DEMO_SEND_CONFIRMATION=false`).

Also protected: hidden honeypot field, 5 requests per IP per 10 minutes, server-side validation.

## Build and deploy

The site deploys to [Netlify](https://www.netlify.com) with the Netlify adapter (`@astrojs/netlify`). Static pages are served from the CDN; only `/api/demo` runs as a Netlify Function.

```bash
pnpm build          # output in dist/ (functions in .netlify/)
```

- **Continuous deploy:** the Netlify site is linked to the GitHub repo. Every push to `main` triggers a production deploy (build command `pnpm build`, publish directory `dist`, both set in `netlify.toml`). Pull requests get deploy previews.
- **Environment variables:** set `RESEND_API_KEY`, `DEMO_NOTIFY_EMAIL`, `DEMO_FROM_EMAIL` and `DEMO_SEND_CONFIRMATION` under *Site configuration → Environment variables* (or `netlify env:set NAME value`). Never commit `.env`. Redeploy after changing them.
- **Manual deploy from your machine:** `npx netlify-cli deploy --build --prod`.
- **Local preview of the Netlify build:** `npx netlify-cli serve`.
- **Domain:** `get-orbia.com` is added under *Domain management* once DNS is ready.

## Where to change things

| What | Where |
| --- | --- |
| Colors, fonts, buttons | `src/styles/global.css` (`@theme` tokens: `mars #e05633`, `ink`, `sand`, `navy`…) |
| Menu, footer, all copy blocks, FAQ, free-email list | `src/data/site.ts` |
| Page content | `src/pages/*.astro` |
| Animations | `src/components/anim/*` (IntegrationFlow, OrbitSystem, LoopCycle, ProblemToggle, HeroTracker) |
| Blog posts | add an `.mdx` file to `src/content/blog/` |
| Images, logos, tool icons | `public/images/` |

All animations respect *prefers-reduced-motion* and pause when off screen.

## Before launch

- [ ] Replace TODOs in `src/data/site.ts` (contact email, LinkedIn, X)
- [ ] Legal texts reviewed (`src/pages/legal/*`), KVKK company title and address filled in
- [ ] Resend domain verified, `.env` set on the server, one test request sent
- [ ] `public/images/og-default.jpg` checked (social share image)
- [ ] DNS for get-orbia.com pointed to the new host
