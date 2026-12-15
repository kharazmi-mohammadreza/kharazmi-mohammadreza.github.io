# Architecture

## Overview

XWORAZMI-Portfolio is a bilingual (EN/FA) static site built with Astro, using the AstroPaper template (v7.2.1 → customized). It serves as a professional portfolio with blog posts, lab experiments, and project pages.

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Framework | Astro 7.x (static site generator) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) + custom CSS variables |
| Content | Markdown/MDX (Astro content collections) |
| i18n | Custom i18n with EN/FA locales, RTL support |
| Search | Pagefind (client-side full-text index) |
| Images | Sharp (OG image generation) |
| Build | `pnpm run build` → `astro check && astro build && pagefind --site dist` |
| Deployment | Docker (preview on 4321) + GitHub Pages (pending) |

## Directory Structure

```
src/
├── assets/
│   ├── icons/          # SVG icons (UI + socials)
│   └── images/         # Blog images, OG graphics
├── components/
│   ├── home/           # Home page sections (PostsIndex)
│   ├── Breadcrumb.astro
│   ├── Card.astro
│   ├── Datetime.astro
│   ├── Footer.astro
│   ├── Header.astro
│   ├── LinkButton.astro   # External links auto rel/target
│   ├── Main.astro
│   ├── Pagination.astro
│   ├── ResponsiveTable.astro
│   ├── Socials.astro
│   └── Tag.astro
├── content/
│   ├── lab/            # Lab experiments (3 published)
│   ├── pages/          # Static pages (about)
│   ├── posts/          # Blog posts (EN/FA)
│   └── projects/       # Project showcases (1 published)
├── custom/             # Body/Head overrides (AdSense disabled)
├── i18n/
│   ├── format.ts
│   ├── index.ts
│   ├── lang/
│   │   ├── en.ts
│   │   └── fa.ts
│   └── types.ts
├── layouts/
│   └── Layout.astro    # Root layout with i18n, meta, theme
├── pages/              # File-based routing (Astro)
├── scripts/            # Client-side scripts (search, theme toggle)
├── styles/
│   ├── global.css
│   ├── theme.css       # CSS variables (light/dark)
│   └── typography.css
├── types/              # TS types (config, content)
└── utils/              # Helpers (slugify, filters, toc)
```

## Routing

- `/` — Home (EN, default locale)
- `/fa/` — Home (FA, RTL)
- `/posts/` — Blog index
- `/posts/[slug]/` — Individual post
- `/lab/` — Lab experiments index
- `/lab/[slug]/` — Individual experiment
- `/projects/` — Projects index
- `/projects/[slug]/` — Individual project
- `/about/` / `/fa/about/` — About page
- `/contact/` — Contact form page
- `/404/` — Not found

## Content Collections

Defined in `src/content.config.ts`:
- `posts` — Blog articles with frontmatter (title, description, tags, pubDatetime, draft, lang)
- `lab` — Lab experiment entries (status chip, tags)
- `projects` — Project showcases
- `pages` — Static pages (about)

## i18n Architecture

- Default locale: `en` (no prefix)
- Secondary locale: `fa` (prefix `/fa/`, RTL)
- Locale files: `src/i18n/lang/en.ts`, `src/i18n/lang/fa.ts`
- Type safety: `src/i18n/types.ts`
- Routing: `src/config.ts` → `i18n.defaultLocale`, `i18n.fallbackLocale`

## Theme System

- CSS variables in `src/styles/theme.css`:
  - `--foreground`, `--background`, `--accent`, `--accent-2`, `--muted`, `--border`
  - Light/dark variants via `[data-theme="dark"]`
- Accent colors (WCAG AA compliant on light theme):
  - `--accent: #1e5fd8`
  - `--accent-2: #087366`
- No JS flash: inline theme script in `Layout.astro` checks `localStorage` before paint

## Build Pipeline

```
pnpm run build
  ├── astro check    (TypeScript validation)
  ├── astro build    (static generation → dist/)
  ├── pagefind --site dist  (search index)
  └── node copy-pagefind.mjs  (copy index to dist/pagefind/)
```

Output: `dist/` (48 pages, Pagefind index, 2533 words indexed)

## Docker

- Multi-stage build (node:22 → nginx:alpine)
- `compose.yaml` maps 4321 → 80
- Image: `xworazmi-portfolio:latest` (sha256:b24811ce)
- Health check: `wget -q -O /dev/null http://localhost/ || exit 1`

## Commit Convention

Conventional Commits enforced via commitizen (`cz.yaml`):
- `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`, `chore:`

## Testing

- Unit: Vitest (6/6 pass)
- E2E: Playwright Chromium + mobile Chrome (48/48 pass)
- A11y: axe-core (0 violations on 12 EN+FA pages)
- Links: linkinator (0 internal broken; 328 expected GitHub Pages 404s pre-deploy)
- Lighthouse: 100/100/100/100 on `/`, `/lab/`, `/fa/lab/`, `/contact/`
