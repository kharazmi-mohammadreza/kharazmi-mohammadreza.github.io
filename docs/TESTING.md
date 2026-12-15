# Testing

## Test Suites

| Suite | Framework | Scope | Result |
|-------|-----------|-------|--------|
| Unit | Vitest | Config, utils, i18n formatting | 6/6 ✅ |
| E2E | Playwright (Chromium + mobile Chrome) | Pages, navigation, i18n, responsive | 48/48 ✅ |
| A11y | axe-core (via Playwright) | EN + FA pages (12 total) | 0 violations ✅ |
| Links | linkinator | Internal links | 0 broken (328 expected GitHub Pages 404s pre-deploy) |
| Lighthouse | lighthouse | `/`, `/lab/`, `/fa/lab/`, `/contact/` | 100/100/100/100 (CP-10) ✅ |

## Commands

```bash
pnpm test:unit      # Vitest unit tests
pnpm test:e2e       # Playwright E2E (Chromium)
pnpm test           # All: unit + e2e
pnpm test:broken    # Linkinator (checks for broken links)
pnpm lint           # ESLint
pnpm format:check   # Prettier check (103 files fail — pending pnpm format)
```

## Test Configuration

- **Playwright:** `playwright.config.ts` — Chromium + mobile Chrome, runs against `http://localhost:4321` (Docker preview)
- **Vitest:** `vitest.config.ts` — jsdom environment for unit tests
- **Lighthouse:** `lighthouserc.json` — 100/100/100/100 thresholds

## What Tests Cover

1. **Page rendering:** Home, blog index, lab index, projects, about, contact, 404
2. **i18n:** EN/FA navigation, locale switching, RTL layout
3. **Content:** Post display, lab chips (status), project cards
4. **Accessibility:** axe-core scan, contrast, heading hierarchy
5. **External links:** LinkButton auto `rel`/`target`
6. **Responsive:** Mobile viewport (375px), desktop (1280px)
7. **Search:** Pagefind index populated (2533 words), search dialog functional
8. **Docker:** HTTP 200 on all critical paths

## Known Gaps

- Prettier: 103 files fail `pnpm format:check` — needs `pnpm format` to normalize (cosmetic, not a functional gate)
- CI workflow: not yet adding GitHub Actions — pending CP-16 deployment
- Test coverage: E2E covers primary paths; deep content assertions limited (by design for static site)

## Definition of Done (QA Gate)

- 48/48 Playwright passing
- 6/6 Vitest passing
- ESLint 0 errors
- Lighthouse 100/100/100/100 on critical pages
- Docker HTTP 200 on `/`, `/lab/`, `/fa/lab/`, `/contact/`
- axe-core 0 violations on 12 pages
