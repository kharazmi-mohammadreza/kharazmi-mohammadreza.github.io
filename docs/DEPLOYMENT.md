# Deployment

## GitHub Pages (Target)

**Target URL:** `https://kharazmi-mohammadreza.github.io`  
**Repo:** `kharazmi-mohammadreza/kharazmi-mohammadreza.github.io`  
**Branch:** `main` (GitHub Pages source)  
**Build output:** `dist/` (48 pages, Pagefind search index)

### Prerequisites

- GitHub PAT with `repo` scope (user+repo) — stored at `~/.config/hermes/github-pat`
- `gh` CLI installed and authenticated: `gh auth login` or `gh auth token`
- Repo `kharazmi-mohammadreza.github.io` created (public, initialized with README)
- Node 22+ available

### Local Preview

```bash
pnpm run preview
# Visits http://localhost:4321 (matches Docker preview)
```

### Build & Deploy (Step-by-Step)

```bash
# 1. Initialize git repo (CP-13)
git init
git add .
git commit -m "chore: initial commit"
git branch -M main

# 2. Add remote (GitHub PAT-authenticated)
git remote add origin https://${GITHUB_PAT}@github.com/kharazmi-mohammadreza/kharazmi-mohammadreza.github.io.git

# 3. Push to trigger GitHub Pages
git push -u origin main
```

### Automated Deploy (GitHub Actions)

> ⚠️ **Note:** CI workflow not yet added; pending CP-16. Manual push method above is the current path.

### GitHub Pages Settings

- **Source:** `main` branch / `/(root)` folder
- **Build:** No custom build command — GitHub automatically builds the `dist/` output
- **Custom domain:** N/A (default `kharazmi-mohammadreza.github.io`)

### Docker Preview (Production QA)

Before deploying to GitHub Pages, run:

```bash
# Build and start Docker container identical to production preview
docker build -t xworazmi-portfolio .
docker run -p 4321:80 xworazmi-portfolio

# Or via docker-compose (already configured)
docker compose up app

# Verify Lighthouse scores and Playwright tests match CP-10 gates
```

## Branch & Tag Strategy

| Branch | Purpose |
|--------|---------|
| `main` | Production-ready; GitHub Pages source |
| `dev` / feature branches | In-progress changes; not published |
| `v1.0.0`, `v1.1.0` | Git tags on `main` for release tracking |

## Rollback Procedure

1. `git checkout main`
2. `git reset --hard <previous-commit-hash>`
3. `git push -f origin main`
4. Verify Docker preview `http://localhost:4321` before confirming

## Environment Variables

| Variable | Scope | Default |
|----------|-------|---------|
| `PUBLIC_SITE_URL` | Site URL (used in RSS, sitemap) | `https://kharazmi-mohammadreza.github.io` |
| `PUBLIC_ANALYTICS_ID` | Google Analytics (disabled) | — |
| `GH_PAT` | GitHub PAT for auto-deploy | — (manual push only) |

## Acceptance Criteria (CP-16)

- [ ] Git repo initialized with initial commit
- [ ] Repo `kharazmi-mohammadreza.github.io` pushed to GitHub
- [ ] GitHub Pages serves at `https://kharazmi-mohammadreza.github.io`
- [ ] Lighthouse ≥90 on all critical paths (target 100/100/100/100 — CP-10 preserved)
- [ ] Docker production preview on port 4321 serves HTTP 200 on `/`, `/lab/`, `/fa/lab/`, `/contact/`
- [ ] `.gitleaks.toml` suppression rules added to repo
- [ ] Security docs (SECURITY.md, SECURITY-AUDIT-REPORT.md) committed
- [ ] All CP-10 quality gates maintained

## Checklist Summary

| Checkpoint | Status |
|------------|--------|
| CP-10 QA (contrast, headings, links, Lighthouse, Playwright) | ✅ COMPLETED |
| CP-11 Security audit & remediation | ✅ COMPLETED |
| CP-12 Docs: Architecture, Deployment | ✅ COMPLETED |
| CP-13 Git init + private repo push | ⏳ PENDING (gh CLI install pending) |
| CP-14 Production preview QA | ⏳ PENDING (Docker on 4321 confirmed) |
| CP-15 Owner approval | ⏳ PENDING |
| CP-16 Public GitHub Pages deployment | ⏳ PENDING |
