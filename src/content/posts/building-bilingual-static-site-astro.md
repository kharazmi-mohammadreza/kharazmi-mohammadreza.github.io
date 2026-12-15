---
title: "Building a Bilingual Static Site with Astro: i18n + RTL Decisions"
description: "How a Persian/English developer portfolio is structured with Astro i18n, manual locale routing, and RTL layout — and why."
author: "XWORAZM"
pubDatetime: "2026-12-10T09:00:00Z"
modDatetime: "2026-12-13T09:00:00Z"
tags:
  - Astro
  - i18n
  - Frontend
  - RTL
draft: false
---

This article documents real design decisions made while building this portfolio. It is not a
tutorial for a specific tool; it is a record of trade-offs so the reasoning is
reproducible.

## The constraint

The site must be a single deployable static site serving two languages:

- **English** (LTR) at the root: `/about`, `/projects`, `/insights`
- **Persian** (RTL) under a prefix: `/fa/`, `/fa/projects`, `/fa/insights`

Astro's i18n helper works well for routing, but it assumes a consistent prefix
strategy. When `prefixDefaultLocale: false` (the default), the English locale is
served at the root and only the secondary locale gets a prefix. That means
`getStaticPaths`-driven locale generation does **not** automatically emit
English variants — only the prefixed locale.

## Decision: manual locale pages

Instead of fighting the routing, I authored the Persian pages by hand under
`src/pages/fa/`, each passing `dir="rtl"` to the shared `Layout`. The English
pages stay at the root. This is explicit and easy to audit.

```tsx
// src/pages/fa/about.astro (frontmatter)
---
import Layout from "@/layouts/Layout.astro";
---
<Layout title="..." dir="rtl">
  <!-- ... -->
</Layout>
```

The `Layout` then emits `<html lang="fa" dir="rtl">` for the RTL variant.

## Decision: hreflang with prefix stripping

`<link rel="alternate" hreflang>` is the standard for language alternates. A
naive use of `getRelativeLocaleUrl` from an already-prefixed `/fa/` page
double-applies the prefix, producing `/fa/fa/...`. The fix is to strip the
current-locale prefix before computing alternates:

```ts
const currentPath = Astro.url.pathname;
const strip = Astro.currentLocale === "fa" ? currentPath.replace(/^\/fa/, "") : currentPath;
// alternates computed from `strip`, not `currentPath`
```

Verified in `dist/`: EN and FA pages emit symmetric `en` / `fa` / `x-default`
alternates.

## Decision: locale-aware cards

The shared project card renders links and labels. Under a locale route, both the
`href` and the human-readable labels must resolve for that locale. The card reads
`Astro.currentLocale` and branches label strings accordingly, keeping one
component for both languages.

## Why this is better than a framework i18n module

For a small, content-driven personal site, a dedicated i18n framework adds
runtime JS and indirection. A static two-language split is:

- Fully verifiable in the build output (`dist/`),
- Genuinely localized per page, not just translated labels,
- Cheap to audit for correctness and RTL regressions.

The trade-off is duplicated page files for the secondary locale. At this scale
(5 pages), the duplication cost is lower than the tooling complexity.
