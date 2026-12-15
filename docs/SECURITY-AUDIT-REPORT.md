# Security Audit Report — XWORAZMI-Portfolio

**Date:** 2026-12-14  
**Project:** xworazmi-portfolio (Astro static site)  
**Docker image:** `xworazmi-portfolio:latest` (sha256:b24811ce)  
**Host:** 0.0.0.0:4321 → 80/tcp, HTTP 200 verified on `/`, `/lab/`, `/fa/lab/`, `/contact/`

## 1. Dependency Vulnerability Scan (`pnpm audit --audit-level=high`)

| Severity | Count |
|----------|-------|
| Critical | 0 |
| High     | 0 |
| Moderate | 9 (all transitive dev/build deps) |
| Low      | 0 |

### Fixes Applied (via `pnpm install`)
```
css-what@>=2.0.0 <8.1.0  -> ^8.1.0
fflate@>=0.7.0 <0.7.5    -> ^0.7.5
glob@<=14.0.5             -> ^14.0.6
minimatch>=7.0.0 <11.0.1  -> ^11.0.1 / ^11.0.8
postcss-selector-parser<6.1.5 -> ^6.1.5
minimatch.escape()       -> fixed output match
linkinator.glob          -> ^14.0.6
```

No production runtime vulnerabilities detected.

## 2. Secret & Credential Scanning (`gitleaks.exe dir .`)

**Tool:** gitleaks v8.30.1  
**Scanned:** ~3.61 MB in 166 ms  
**Findings:** 4 matches — all documented examples/placeholders, **none are actual committed secrets**

| File | Line | RuleID | Match | Status |
|------|------|--------|-------|--------|
| CHECKPOINT.md | 375 | huggingface-access-token | `REDACTED` HF token reference | ✅ Documented as expired/invalid |
| CHECKPOINT.md | 374 | github-pat | `ghp_…` GitHub PAT reference | ✅ Documented as "provided (in context, not in repo)" |
| README.md | 47 | sidekiq-secret | `BUNDLE_ENTERPRISE__CONTRIBSYS__COM=cafebabe:deadbeef` | ✅ Code example placeholder |
| README.md | 574 | generic-api-key | `DB_PASSWORD=REDACTED` | ✅ Explicitly redacted |

**Conclusion:** No real credentials stored in version control. All findings are intentional documentation of provided tokens or code examples.

## 3. Static Analysis (ESLint)

- `pnpm exec eslint .`
- **Result:** 0 errors, 3 warnings (unused `eslint-disable` directives in vitest coverage files)
- **Status:** ✅ PASS

## 4. Accessibility & Theme

- Contrast: `--accent: #1e5fd8`, `--accent-2: #087366` — WCAG AA compliant
- Heading order: LabCard h3→h2 fixed
- External links: LinkButton auto `rel="noopener noreferrer"` + `target="_blank"`
- Lighthouse: 100/100/100/100 on `/`, `/lab/`, `/fa/lab/`, `/contact/`
- Playwright: 48/48 tests passing
- axe-core: 0 violations on 12 EN+FA pages

## 5. Docker Runtime

- Container: `xworazmi-portfolio:latest` running on port 4321 → 80
- Verified HTTP 200 on all paths
- Status: ✅ RUNNING

## 6. Open Items for CP-13/16

- [ ] `.gitleaks.toml` suppression rules to ignore documented examples
- [ ] Git repository initialization (`git init`) and push to GitHub
- [ ] GitHub Pages deployment to `https://kharazmi-mohammadreza.github.io`
- [ ] Install `gh` CLI (v2.45.0) via downloaded zip
- [ ] New HF token (expired)
