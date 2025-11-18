<!-- Copilot / AI agent instructions for the Finwise landing page repo -->
# Copilot instructions — Finwise (Next.js + Tailwind)

This file contains concise, actionable guidance for AI coding agents working on this repository. Focus on discoverable patterns, build/test commands, and concrete file examples.

- Project type: Next.js 14 (App Router) + TypeScript + Tailwind CSS. Entry: `src/app`.
- Primary purpose: single-page landing template (modular sections). Content is data-driven from `src/data`.

Quick commands
- Install: `npm install`
- Dev server: `npm run dev` (Next.js dev on localhost:3000)
- Build: `npm run build` then `npm run start` for production preview
- Lint: `npm run lint`

Important architecture notes
- App router: top-level layout and metadata live in `src/app/layout.tsx` and `src/app/page.tsx`.
- UI is componentized under `src/components`. Many sections live in subfolders (e.g. `Benefits/`, `Pricing/`). Follow existing folder and naming conventions when adding components (default export, PascalCase filenames).
- Data-driven content: all editable content (hero, pricing, testimonials, FAQ, site metadata) is in `src/data/*` (examples: `siteDetails.ts`, `hero.ts`, `pricing.ts`). Prefer updating these files rather than hard-coding text in components.
- Absolute imports: `@/` is aliased to `src/` per `tsconfig.json`. Use `import X from '@/components/...'`.

Styling & assets
- Tailwind config: `tailwind.config.ts`. Global styles in `src/app/globals.css`.
- Images and public assets live in `public/images`. Open Graph images referenced from `src/app/layout.tsx`.

Key integrations
- Framer Motion (`framer-motion`) used for animations inside components.
- next/font used for font optimization in `src/app/layout.tsx` (e.g., Manrope, Source Sans).
- Google Analytics optionally injected in `layout.tsx` via `@next/third-parties/google` using `siteDetails.googleAnalyticsId`.

Types & patterns
- Shared types are defined in `src/types.ts`. Use these interfaces for props and data objects (e.g., `IPricing`, `IBenefit`, `IFAQ`).
- Component pattern: small, focused components that pull data from `src/data` and render. Many sections accept `children` (see `Section.tsx`). Reuse `Container.tsx` and `Section.tsx` when creating new page sections.

Testing & CI
- There are no unit tests in the repository. Linting via `next lint` is available. For CI, the repository expects standard Vercel/Next.js behavior.

Conventions & gotchas (explicit)
- Modify content via `src/data/*.ts` files — this is the canonical source of copy and structured content.
- Keep components stateless where possible; animations and interactivity use Framer Motion and small local state only.
- Use the `public/images` folder for static images to leverage Next.js image optimization.
- When adding routes/pages, prefer the App Router conventions (create files under `src/app/<route>/page.tsx`). This repo is primarily a single-page landing page; avoid adding complex API routes unless necessary.

Files to inspect when starting a change
- `src/app/layout.tsx` — global layout, metadata, GA injection
- `src/app/page.tsx` — page composition (hero, logos, benefits, pricing, testimonials)
- `src/data/*` — editable site content
- `src/components/*` — existing component patterns and styling
- `tailwind.config.ts`, `src/app/globals.css` — styling tokens
- `tsconfig.json` — path alias (`@/` -> `src/`)

If you modify behavior or shape of data
- Update `src/types.ts` to keep types in sync.
- Update any components that consume changed fields and run the dev server to validate UI.

Deploy
- Recommended: Vercel (see project README). Keep environment variables (if any) in Vercel dashboard. For local production previews, use `npm run build` -> `npm run start`.

When in doubt
- Prefer small, incremental changes and run `npm run dev` to verify visually.
- Use the repo’s `src/data` files as the source of truth for copy/content changes.

If you see missing documentation here or specifics you'd like added, open a PR on this file or ask the maintainers for clarification.
