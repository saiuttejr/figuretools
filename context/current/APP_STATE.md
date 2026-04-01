# figuretools.com — Current State Snapshot

> **Last updated**: 2026-04-01
> **Version**: 4.0.0
> **Build output**: 117 files in ~0.8s
> **Test suite**: 170 tests passing

---

## Overview

figuretools.com is an India-first, SEO-driven static site offering **100 free online calculators and converters** across 8 categories. Built with Eleventy 3.1.5, vanilla CSS/JS, zero framework overhead. Features dark mode, responsive design (5 breakpoints: 1920px, 1440px, 1024px, 768px, 480px), desktop-optimised 14px root font-size (16px on mobile), max-width container layout (1440px, scaling to 1600px on ultra-wide), mega-menu navigation with subcategory labels, "Browse All" nav link, searchable tools directory, JSON-LD structured data, FAQ schema on all tools, auto-calculate with smart defaults, category-branded accent colors, side-by-side form+results layout, tabbed info bar, result summary sentences, enhanced print styles, and professional text-only UI (no emojis). Homepage includes trust bar. Tool pages show verified badge and contextual sidebar with related tools from same category. Contact via GitHub issues only. CSS split into 5 partials via `@import` plus 2 page-specific files. Complex tools use fieldset grouping. JS utilities wrapped in IIFE with `FT` namespace and `createCalculator` factory. 170 unit tests (vitest + jsdom). GitHub Actions CI with Lighthouse. ESLint v9 + Stylelint for code quality. Tool scaffolding CLI for adding new tools.

---

## Architecture

```
src/
├── _data/             # 3 JSON files (site.json, tools.json, categories.json)
├── templates/         # 2 layouts (base.njk, tool.njk) + 1 partial (category-grid.njk)
│   └── formulas/      # 10 reusable formula HTML modules
├── tools/             # 100 tool pages
├── css/
│   ├── global.css     # @import hub for 5 partials
│   ├── partials/      # _variables.css (249L), _base.css (135L), _layout.css (306L), _components.css (~908L), _responsive.css (~186L)
│   ├── home.css       # Homepage-only (~400 lines)
│   └── directory.css  # Directory-only (~60 lines)
├── js/                # utils.js (~520 lines, IIFE namespace, FT object, createCalculator factory)
├── static/            # 5 files (robots.txt, favicon.svg, og-default.png, manifest.json)
│   └── fonts/         # 1 font file (anton-regular.woff2, 18KB)
└── [pages]            # index, 8 category pages, tools directory, 5 static, sitemap, 404, redirect

tests/                 # vitest + jsdom (utils.test.js 89 tests, calculators.test.js 81 tests)
scripts/               # new-tool.js — scaffolding CLI
.github/workflows/     # ci.yml — lint → build → verify → test + Lighthouse on PRs
```

| Metric | Value |
|--------|-------|
| Total pages | 117 |
| Tools | 100 (8 categories) |
| Categories | 8 (Finance, Health, Utility, Math, DateTime, Business, Education, Converters) |
| CSS files | 7 (global.css imports 5 partials + home.css ~400L + directory.css ~60L) |
| JS files | 1 (shared, ~520 lines, IIFE + FT namespace) + 100 inline scripts |
| Font files | 1 (Anton Regular, 18KB woff2) |
| Dependencies | 6 devDependencies |
| Build time | ~0.8 seconds |
| Sitemap URLs | 114 |

---

## Tool Distribution

| Category | Count | Subcategories |
|----------|-------|---------------|
| Finance & Tax | 23 | Loans, Investments, Tax, Salary & Benefits, Interest & Growth |
| Health & Fitness | 12 | Body Metrics, Nutrition, Fitness, Women's Health |
| Math | 12 | — |
| Business | 12 | Profitability, Operations, Sales & Commerce |
| Daily Utilities | 11 | — |
| Date & Time | 10 | — |
| Education | 10 | — |
| Converters | 10 | — |
| **Total** | **100** | |

---

## Routes

### Category Pages (8)

| Route | Category | Tools |
|-------|----------|-------|
| `/finance/` | Finance & Tax | 23 |
| `/health/` | Health & Fitness | 12 |
| `/utility/` | Daily Utilities | 11 |
| `/math/` | Math | 12 |
| `/datetime/` | Date & Time | 10 |
| `/business/` | Business | 12 |
| `/education/` | Education | 10 |
| `/converters/` | Converters | 10 |

### Static Pages (9)

| Route | Purpose |
|-------|---------|
| `/` | Homepage (bento grid, trending tools, methodology) |
| `/tools/` | Searchable tools directory (all 100) |
| `/about/` | About page (stats, methodology, team, FAQ, CTA) |
| `/contact/` | Feedback & Support (GitHub issues only) |
| `/privacy/` | Privacy policy |
| `/terms/` | Terms of service |
| `/sitemap.xml` | XML sitemap (114 URLs) |
| `/404.html` | Error page with popular tools |
| `/utility/unit-converter/` | Redirect to /converters/ |

---

## Features Status

| Feature | Status |
|---------|--------|
| 100 calculator/converter tools | Done |
| 8 category pages with subcategory grouping | Done |
| Mega-menu navigation | Done |
| Searchable tools directory | Done |
| FAQ schema on all 100 tools | Done |
| Trending/badge system | Done |
| Homepage with bento grid | Done |
| Dark mode + toggle | Done |
| JSON-LD schemas (Org, WebApp, Breadcrumb, FAQ) | Done |
| Open Graph + Twitter Card | Done |
| Hreflang tags (en-IN, x-default) | Done |
| XML sitemap (114 URLs) | Done |
| PWA manifest | Done |
| Print stylesheet | Done |
| Mobile/tablet responsive (3 breakpoints) | Done |
| Accessible (aria, role, focus-visible, reduced-motion) | Done |
| Auto-calculate (simple tools) | Done |
| Smart defaults (pre-filled forms) | Done |
| Category accent color branding | Done |
| Custom CTA labels per tool | Done |
| Result summary sentences | Done (98/100 tools) |
| Side-by-side form+results layout | Done |
| Tabbed info bar (Related/About/Formula) | Done |
| Scroll-reveal animations | Done |
| Shareable results (URL, WhatsApp) | Done |
| Emoji removal (professional text-only UI) | Done |
| Unit tests | 170 passing (89 utils + 81 calculators) |
| Linting (ESLint + Stylelint) | Clean (0 errors) |
| GitHub Actions CI | Active (lint → build → verify → test + Lighthouse on PRs) |
| Tool scaffolding CLI | Done (`npm run new-tool`) |
| Formula module system | Done (10 reusable formula HTML panels) |
| GitHub push | Not done |
| Cloudflare deployment | Not done |

---

## Key Files

| File | Purpose |
|------|---------|
| `eleventy.config.js` | SSG config with custom filters (findCategory, populatedCategories, byCategory, trending, truncate, inr, jsonify) |
| `src/templates/base.njk` | Master layout (header with "Browse All" nav link, mega-menu with subcategory labels, conditional header search, contextual sidebar, 3-col footer, font preload, JSON-LD) |
| `src/templates/tool.njk` | Tool template (breadcrumbs, 2-col form+results grid, verified badge, data-has-defaults, tabbed info bar, FAQ, share bar) |
| `src/templates/partials/category-grid.njk` | Reusable category grid with subcategory grouping and longDescription intros |
| `src/css/global.css` | `@import` hub for 5 partials |
| `src/css/partials/_variables.css` | Design tokens: fonts, colors, dark mode, 8 category accents, theme toggle (249L) |
| `src/css/partials/_base.css` | Reset, keyframes, scroll-reveal, skip link, breadcrumb (135L) |
| `src/css/partials/_layout.css` | Header, mega-menu, app layout, sidebar, main content (306L) |
| `src/css/partials/_components.css` | All components: forms, buttons, results, cards, tables, info bar, tabs (~908L) |
| `src/css/partials/_responsive.css` | Media queries (5 breakpoints), print styles (~186L) |
| `src/css/home.css` | Homepage-only styles (~400 lines — hero, search, chips, trust bar, bento, trending, methodology, CTA, responsive incl. large desktop) |
| `src/css/directory.css` | Directory-only styles (~60 lines — directory hero, controls, filters, section) |
| `src/js/utils.js` | Shared utilities (~520 lines — IIFE namespace, FT object, createCalculator factory, formatting, validation with 3 legacy signatures, auto-calc, defaults, tabs, sharing, URL restore, dev warnings, button flash) |
| `src/_data/tools.json` | 100 tool definitions (title, slug, category, keywords, faqs, subcategory, trending, badge, ctaLabel, defaults) |
| `src/_data/categories.json` | 8 category definitions (label, tagline, description, longDescription, subcategories, order, SVG icon) |
| `src/_data/site.json` | Site identity config (name, URL, description, image) |
| `tests/utils.test.js` | 89 unit tests for shared utility functions (vitest + jsdom) |
| `tests/calculators.test.js` | 81 pure math tests for 10 flagship calculator formulas |
| `vitest.config.js` | Vitest config with jsdom environment |
| `scripts/new-tool.js` | Tool scaffolding CLI — generates .njk, tools.json entry, formula placeholder |
| `.github/workflows/ci.yml` | CI pipeline: lint → build → verify → test + Lighthouse on PRs |
| `eslint.config.mjs` | ESLint v9 flat config with FT namespace globals |
| `.stylelintrc.json` | Stylelint config (stylelint-config-standard, ~20 noisy rules disabled) |
| `.lighthouserc.json` | Lighthouse CI config: 5 key pages, perf/a11y/seo thresholds |
