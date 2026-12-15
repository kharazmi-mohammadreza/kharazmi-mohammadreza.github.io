# EXECUTION LOG — XWORAZMI Portfolio

> Running log of every execution session, commands run, files changed, test results, and security notes.
> Newest entries at the top. Paired with `CHECKPOINT.md` (which tracks checkpoint state).

---

## 2026-12-13 — Session 4 (CP-09: SEO & Performance)

**Goal:** Complete CP-09 — Schema.org markup, sitemap/robots, canonical per locale, concise titles, RSS, custom 404, valid semantic HTML.

### Work performed
- **Sitemap (`astro.config.ts`):**
  - Added `i18n` option (`defaultLocale: "en"`, locales `en`/`fa`) → every URL now has `xhtml:link rel="alternate" hreflang="en|fa"` alternates.
  - Added `filter` to exclude `/404/` error pages from sitemap (FA 404 no longer indexed).
- **Home page title (`src/pages/index.astro`):** fixed `XWORAZMI — ${site.description}` (too long) → concise `XWORAZMI — AI-Assisted Software Developer`.
- **Schema.org JSON-LD (`src/layouts/Layout.astro`):**
  - New `structuredData` prop accepted by Layout.
  - Every page renders a single `@graph` JSON-LD block with WebSite (name, url, inLanguage en+fa, SearchAction potentialAction → /search/?q={term}) + Person (name, url, jobTitle).
- **Article Schema.org (`src/layouts/PostLayout.astro`):**
  - PostLayout builds BlogPosting (`@type`, headline, image, datePublished/modified, author Person) WITHOUT duplicate `@context` and forwards it as `structuredData` to Layout → merged into the same `@graph`.
  - Removed standalone duplicate `<script type="application/ld+json">` block.
  - Kept `og:type="article"` + `article:published_time`/`modified_time` meta in head.
- **Build result:** `pnpm run build` → exit 0, **54 pages**, 0 errors / 0 warnings.
- **QA (all 54 dist pages):**
  - 0 broken internal hrefs ✓
  - 54 valid ld+json blocks ✓
  - robots.txt ✓, sitemap-0.xml ✓ (valid, hreflang alternates, no /404/)
  - Home title concise ✓; About/Insights titles concise ✓
  - Canonical locale-aware (EN `.../lab/` vs FA `.../fa/lab/`) ✓

### Remaining / minor
- Optimized images: none yet; OG falls back to default `resolveDefaultOgImagePath` (add per-post/lab og images when assets exist).
- Google Search Console: `<meta name="google-site-verification">` rendered conditionally when `site.googleVerification` is set (owner supplies value).

### Key files touched
- `astro.config.ts`, `src/pages/index.astro`, `src/layouts/Layout.astro`, `src/layouts/PostLayout.astro`
- `CHECKPOINT.md`, `docs/EXECUTION-LOG.md`

---

## 2026-12-13 — Session 3 (CP-07: Insights & Lab)

**Goal:** Complete CP-07 — real Insights articles + Engineering Lab collection/pages, bilingual.

### Work performed
- **Insights rename & content (CP-07):**
  - `posts` route → `insights` (`src/utils/getPostPaths.ts` prefix, `Header.astro`, `Breadcrumb.astro`, `i18n/lang/en.ts` + `fa.ts`).
  - Removed astro-paper sample posts (`_color-schemes`, `_releases`, `examples`).
  - 3 grounded articles: `building-bilingual-static-site-astro.md` (EN), `why-local-first-ai-systems.md` (EN), `building-questionnaire-bot-fa.md` (FA).
- **Lab collection (CP-07):**
  - `src/content.config.ts`: added `lab` collection (category/status enums with defaults, objective/method/findings/caveats/stack, pubDatetime, tags, ogImage, title_fa, description_fa). Default category fixed `research`→`local-llm`.
  - 3 experiments in `src/content/lab/`: `acestep-8gb-vram.md` (complete), `rag-grounded-helpdesk.md` (in-progress), `zap-headless-scan.md` (complete). No fabricated benchmarks; explicit caveats.
  - Lab pages EN+FA: `src/pages/lab/{index,[slug]}.astro`, `src/pages/fa/lab/{index,[slug]}.astro`, `src/pages/lab/_components/LabCard.astro` (locale-aware status/category labels).
  - FA insights pages: `src/pages/fa/insights/[...page].astro`, `src/pages/fa/insights/[...slug]/index.astro` (reuse EN sub-components; RTL).
- **Schema/layout fixes:**
  - `content.config.ts`: posts `pubDatetime`/`modDatetime` → `z.coerce.date()` (quoted YAML string dates).
  - `PostLayout.astro`: added `dir` prop forwarded to `Layout` (RTL post pages).
  - `Header.astro`: "Projects" nav now locale-aware (`پروژه‌ها` in FA).
  - `contact.astro`: removed unused imports.

### Build result
- `pnpm run build` → exit 0, **40 HTML pages**, 0 errors / 0 warnings; pagefind indexes en + fa.
- dist contains `/lab/`, `/lab/{...}`, `/fa/lab/...`, `/insights/...`, `/fa/insights/...`.

### Verification
- DOM: FA `<html dir="rtl" lang="fa">`; nav labels correct in both locales (verified via `textContent`, not OCR).
- hreflang symmetric EN↔FA on insight detail pages.
- Lab card labels localized (تکمیل‌شده/در حال انجام/ام‌ال‌ام محلی/امنیت vs Complete/In progress/Local LLM/Security).
- Secrets scan on `src/content`: no credentials; only anti-leak guidance strings.

### Remaining / minor
- Language-switch link on **404 pages only** points to `/404/` (GH Pages serves root 404 as `404.html`). Cosmetic; non-indexed.
- Lab detail renders frontmatter fields (not markdown body); acceptable.
- Insights EN-primary; one FA article. Optional more FA posts.
- **QA:** broken-link audit across all 54 dist pages → 0 real broken internal links. FA utility pages (tags, tags/[tag], archives, search, 404) added; `Layout` orphan `favicon.ico` link removed.

### Key files touched
- `src/content.config.ts`, `src/content/posts/{3}.md`, `src/content/lab/{3}.md`
- `src/pages/lab/index.astro`, `src/pages/lab/[slug].astro`, `src/pages/lab/_components/LabCard.astro`
- `src/pages/fa/lab/index.astro`, `src/pages/fa/lab/[slug].astro`
- `src/pages/fa/insights/[...page].astro`, `src/pages/fa/insights/[...slug]/index.astro`
- `src/layouts/PostLayout.astro`, `src/components/Header.astro`, `src/pages/contact.astro`
- `CHECKPOINT.md`, `docs/EXECUTION-LOG.md`

---

## 2026-12-13 — Session 2 (Resume from context compaction)

**Goal:** Continue portfolio build; keep checkpoint current so work can resume without redoing.

### Environment
- Node `v24.21.0` · pnpm `12.15.0` · git `2.56.1`
- Project: `E:\Agent-Hermes\XWORAZMI-Portfolio`
- Build: `pnpm run build` = `astro check && astro build && pagefind --site dist && node copy-pagefind.mjs`

### Work performed (this session)

#### Bilingual architecture & RTL (CP-06)
- Created FA pages under `src/pages/fa/`: `index.astro`, `about.astro`, `contact.astro`, `projects/index.astro`, `projects/[slug].astro` — all set `dir="rtl"` on Layout.
- `src/layouts/Layout.astro`: added optional `dir` prop; `<html dir>` uses it.
- `src/pages/fa/index.astro`: Persian hero, focus chips, CTA → `/fa/projects` `/fa/about`.
- Verified: `/fa/` renders `lang="fa" dir="rtl"`; `/` renders `lang="en" dir="ltr"`.

#### Language switcher (CP-04/CP-06)
- `src/components/Header.astro`: added EN↔FA switcher using `getRelativeLocaleUrl`.
- Added "Contact" nav link (locale-aware).
- EN home switcher → `href="/fa/"`; FA home switcher → "English".
- `src/pages/projects/_components/ProjectCard.astro`: made locale-aware (links + status/label text adapt to EN/FA).

#### Homepage (CP-04)
- `src/pages/index.astro`: restored `<Header/>` + `<Footer/>` (were missing in a prior rewrite).
- `src/pages/fa/index.astro`: added Header + Footer.
- `src/components/home/PostsIndex.astro`: latest-5 posts list component.

#### SEO (CP-09)
- `src/layouts/Layout.astro`: added `hreflang` alternates (en / fa / x-default) with correct locale-prefix stripping.
  - Bug found & fixed: on `/fa/` pages, naive `getRelativeLocaleUrl` double-prefixed (`/fa/fa/`). Fixed by stripping current-locale prefix before computing alternates.
  - Verified symmetric hreflang in both EN and FA dist HTML.
- Confirmed `robots.txt` (Allow: /, sitemap) and `sitemap-index.xml` + `sitemap-0.xml` (49 URLs incl. `/fa/*`).

#### Persian font (CP-03)
- Vazirmatn (Arabic subset) already wired via `astro:assets` `<Font cssVariable="--font-vazirmatn">`.
- `src/styles/global.css`: added `html[dir="rtl"] body { font-family: var(--font-vazirmatn), var(--font-inter), ... }` so Persian uses Vazirmatn as primary.

#### Contact (CP-08)
- `src/pages/contact.astro` (EN) + `src/pages/fa/contact.astro` (FA RTL): email + GitHub + Hugging Face; no backend form, no visitor-data collection.
- Added "Contact" to header nav.

#### Content accuracy
- `src/content/projects/university-smart-helpdesk-bot.md`: sanitized case study (no confidential data, no invented results).
- `src/content/pages/about.md`: evidence-based bio (Economics degree, university admin experience, self-directed Python/AI learning). No invented CS degree, AI certs, or years-of-dev claims.

### Build result
- `pnpm run build` → **50 HTML pages**, `dist/` with EN + FA locales, pagefind search index, 404, robots, sitemap, RSS.
- `astro check` clean (0 errors, 0 warnings).
- Visual QA (browser screenshots): EN LTR home clean; FA RTL home clean (hero 2-line, chips, CTAs, nav all correct).

### Remaining (next session)
1. **CP-07 Insights/Lab** — replace astro-paper sample posts with 1–2 real XWORAZMI posts; add `/lab/` Engineering Lab section + collection.
2. **CP-09 SEO tail** — Schema.org (Person/WebSite/Article); per-page locale-aware `canonicalURL` for FA pages; verify OG image.
3. **CP-10 Testing** — Vitest unit, Playwright E2E, axe-core a11y, Lighthouse CI, broken-link.
4. **CP-11 Security** — Gitleaks, `npm audit`, zizmor, actionlint; `docs/SECURITY.md` + audit report.
5. **CP-12 Docs** — README.md + README.fa.md; ARCHITECTURE/DEPLOYMENT/TESTING/ATTRIBUTION/CHANGELOG.
6. **CP-13 Git/GitHub** — `git init`, `.gitignore`, private repo `kharazmi-mohammadreza.github.io` push, Actions (pinned SHAs).
7. **CP-14–16** — production preview, owner approval, public repo + Pages deploy.

### Key files touched (this session)
- `src/pages/index.astro`, `src/pages/fa/index.astro`, `src/pages/fa/about.astro`, `src/pages/fa/contact.astro`, `src/pages/fa/projects/index.astro`, `src/pages/fa/projects/[slug].astro`, `src/pages/contact.astro`
- `src/components/Header.astro`, `src/components/home/PostsIndex.astro`
- `src/layouts/Layout.astro`
- `src/pages/projects/_components/ProjectCard.astro`
- `src/styles/global.css`
- `CHECKPOINT.md`

---

## 2026-12-13 — Session 1 (Starter selection & scaffolding)

**Goal:** Select and scaffold the astro-paper base; set up brand identity.

### Work performed
- Inspected astro-paper, devportfolio, al-folio, academicpages (license + maintenance).
- Chose **astro-paper** as base (MIT, maintained, Astro + i18n + Tailwind v4).
- Cloned/configured into `E:\Agent-Hermes\XWORAZMI-Portfolio`.
- Configured `astro.config.mjs` i18n: `{ defaultLocale: "en", locales: ["en","fa"], defaultLang: "en", prefixDefaultLocale: false }`.
- `astro-paper.config.ts`: site identity (XWORAZMI, headline, tagline), socials (GitHub + email), profile.
- `src/config.ts`: resolved config (posts, features, socials, projects collection).
- `src/i18n/lang/fa.ts` + `en.ts`: UI translation strings.
- `src/content/projects/university-smart-helpdesk-bot.md` + `src/content/pages/about.md`: initial content.
- `src/pages/projects/*`, `src/pages/projects/_components/ProjectCard.astro`.

### Build result
- `pnpm run build` → 48 HTML pages (before fa pages + contact added in session 2).

---

## Resumption protocol

1. Read `CHECKPOINT.md` (status matrix + per-checkpoint state).
2. Read this log's latest session to see what was just done and what remains.
3. Jump to the **first PENDING checkpoint** and execute.
4. After each checkpoint, update both `CHECKPOINT.md` and this log before moving on.
5. Never redo a checkpoint marked COMPLETED unless its evidence is missing/stale.
