# CONTRIBUTING

## Project Overview

XWORAZMI-Portfolio is a bilingual (EN/FA) static site built with Astro. Contributions are welcome via pull requests.

## Getting Started

1. **Clone** the repository
2. **Install dependencies:** `pnpm install`
3. **Start dev server:** `pnpm dev` (http://localhost:4321)
4. **Build & preview:** `pnpm run build && pnpm run preview`

## Development Conventions

- **Language:** Code in English; user-facing copy in EN/FA (locale files in `src/i18n/lang/`)
- **Content:** Add posts to `src/content/posts/`, lab experiments to `src/content/lab/`, projects to `src/content/projects/`
- **Components:** Place in `src/components/` or `src/layouts/`
- **Styles:** Tailwind utilities + custom CSS variables; do not override global theme variables unnecessarily

## Commit Messages

Follow Conventional Commits (enforced by commitizen):
- `feat:` new feature
- `fix:` bug fix
- `docs:` documentation only
- `style:` formatting (no code change)
- `refactor:` code restructuring (no behavior change)
- `test:` adding/updating tests
- `chore:` maintenance (deps, config)

## Testing

Before submitting a PR:
- `pnpm lint` — 0 errors
- `pnpm test` — all tests pass (unit + e2e)
- `pnpm exec prettier --check .` — or run `pnpm format` first
- Lighthouse scores on critical paths ≥90 (target 100)

## Code Review Checklist

- [ ] No secrets committed (run `gitleaks protect`)
- [ ] No syntax/type errors (`astro check` passes)
- [ ] Accessibility maintained (axe-core, contrast)
- [ ] i18n respected (EN/FA both supported)
- [ ] No breaking changes to public API/routes

## Reporting Issues

Use GitHub Issues. Include:
- Reproducible steps
- Expected vs. actual behavior
- Browser/OS/version
- Screenshot/logs if applicable

## License

MIT — see `LICENSE` file.
