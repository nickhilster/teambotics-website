# Teambotics Website

Public Next.js website for Teambotics, deployed through Vercel. The homepage presents one AI consultancy entry point, then shows the workflow method, proposals, products, and carefully labeled prototype work as evidence. Product detail routes remain available.

The homepage lives in `app/(site)/page.tsx` and `components/home/ConsultancyHome.tsx`, with scoped styles in `ConsultancyHome.module.css`. Its English, French Canadian, and Latin American Spanish copy is maintained together in that component. The shared lead form posts to `/api/leads`; a booking URL has not yet been added. Until mail notifications are configured, follow the [manual lead check](docs/operations/lead-check.md).

The earlier product sections remain in `components/home/` but are no longer mounted on the homepage. The consultancy build is reviewed on `testing.teambotics.app` before production deployment.

## Subpage visual design

Use the mounted homepage (`components/home/ConsultancyHome.tsx` and `ConsultancyHome.module.css`) as the visual source of truth for first-party Teambotics subpages. Match its cream/sage palette, Geist typography, large tightly tracked editorial headings, uppercase monospaced eyebrows, generous whitespace, thin rules, and mostly square surfaces. Do not reuse legacy treatments such as neon accents, dark gradient heroes, rounded cards, glows, or heavy shadows. Compare new subpages with the rendered homepage at desktop and mobile sizes. Standalone product microsites are separate design systems unless explicitly approved for alignment.

The `muse.teambotics.app` host is served by this Vercel project. Its page and assets are sourced from the pinned `nickhilster/muse-proposal` revision in `scripts/sync-muse-proposal.mjs`; the prebuild step materializes that source under `public/muse/` without checking in a second editable copy. Update the pinned revision when publishing Muse changes.

## Teambotics Values (blog.teambotics.app/values)

The blog publishes a self-updating "Teambotics Values" page, written for both human readers and AI agents:

- Human page: `https://blog.teambotics.app/values`
- Agent-readable markdown mirror: `https://blog.teambotics.app/values.md`
- Underlying structured data: `https://www.teambotics.app/api/values`

The website API proxies the same reviewed document used by the TeamBotics blog's HTML and Markdown, without a duplicate local values file. Live articles are published in [BLOGS](https://github.com/nickhilster/BLOGS/blob/main/teambotics/PUBLISHING.md); the website editor saves drafts only. Legacy rows and read APIs remain for compatibility and coordinated rollback. Set `VALUES_BLOG_ORIGIN` on an isolated website preview to its paired blog preview. Leave it unset in production.

The blog page (`blog/src/pages/values.astro`) and its markdown mirror (`blog/src/pages/values.md.ts`) both fetch `/api/values` at request time.

This deliberately does not cover posts published directly through the `/admin/blog` self-serve UI without an agent in the loop — the page can go stale after one of those until an agent next touches the blog. If self-serve publishing becomes the normal path rather than the exception, this should move to event-driven synthesis (trigger an LLM call from the admin publish action itself) instead.

## Stack

- Framework: Next.js 16
- UI: React 19, TypeScript, Tailwind CSS 4, custom CSS variables
- Motion: Framer Motion
- Icons: Lucide React
- Analytics: Vercel Analytics and Speed Insights
- AI/data integrations: OpenAI, Neon serverless, Octokit
- Deployment: Vercel

## Local Development

```bash
pnpm install
pnpm dev
```

Open the local Next.js dev server shown by the terminal, usually `http://localhost:3000`.

## Quality Gates

Run these before deployment or merge:

```bash
pnpm translations:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Notes:

- `prebuild` runs `pnpm translations:sync`.
- `pretypecheck` runs `pnpm translations:check`.
- The homepage copy is manually localized in `ConsultancyHome.tsx`. Changes to `lib/i18n/siteMessages.source.ts` or product translation sources require `pnpm translations:sync` and a review of generated translations.
- `pnpm lint` currently reports errors in unrelated existing files; assess changed files separately until the repo-wide lint baseline is fixed.

## Deployment

The release path is the Preview branch `codex/website-overhaul-spec` on `testing.teambotics.app`, followed by a reviewed merge to production for `www.teambotics.app`. The testing hostname is assigned to that branch and receives an `X-Robots-Tag: noindex, nofollow` response header. Verify rendered content and the contact form on each hostname; a successful Vercel build alone is insufficient. The RBH and IKOKI cards contain text only while sanitized visuals are prepared.

## Commit Convention

Use direct, scoped commit messages such as:

```txt
feat: add consultancy homepage
docs: describe staging release path
```

<!-- dyknow-dogfood-marker: 2026-05-24 -->
