# figuretools.com — Current State Snapshot

> **Last updated**: 2026-04-03
> **Version**: 7.1.0
> **Build output**: 118 files in ~3s (with HTML + CSS minification)
> **Test suite**: 381 tests passing (16 test files)

---

## Overview

figuretools.com is an India-first, SEO-driven static site offering **100 free online calculators and converters** across 8 categories. Built with Eleventy 3.1.5, vanilla CSS/JS, zero framework overhead. Features dark mode, responsive design (6 breakpoints: 1920px, 1440px, 1024px, 768px, 481–768px mid-range, 480px), desktop-optimised 14px root font-size (16px on mobile), max-width container layout (1440px, scaling to 1600px on ultra-wide), mega-menu navigation with subcategory labels and arrow key navigation, "Browse All" nav link, `Ctrl+K` / `/` keyboard shortcut to focus header search, searchable tools directory with `aria-pressed` filter pills and 300ms debounced search, JSON-LD structured data, FAQ schema on all tools, auto-calculate with smart defaults, category-branded accent colors, side-by-side form+results layout, tabbed info bar with full ARIA wiring (role/aria-controls/aria-labelledby), result summary sentences with `role="status"` on results content, enhanced print styles, and professional text-only UI (no emojis). Homepage includes trust bar with decorative dividers marked `aria-hidden`. Tool pages show verified badge and contextual sidebar with related tools from same category. Contact via GitHub issues only. CSS split into 5 partials via `@import` plus 2 page-specific files. Design system includes z-index token scale (7 tokens), spacing scale, typography scale, and easing tokens. Complex tools use fieldset grouping with input constraint hints. JS utilities wrapped in IIFE with `FT` namespace and `createCalculator` factory (with double-init guard and popstate listener). `animateValue()` cancels previous frames before starting. Header search shows zero-results message. Category grid cards use semantic `<article>` elements with `::after` pseudo-element overlay for full-card clickability and `:has(:focus-visible)` progressive enhancement. Build pipeline includes HTML minification (html-minifier-terser transform) and CSS minification (clean-css level 2 post-build, ~24% size reduction). 43 extracted formula modules in `src/js/formulas/` enable testable, importable calculation logic (finance/19, health/9, business/10, converters/5). 381 unit tests across 16 files (vitest + jsdom) covering utils, calculator formulas, data schema validation, Eleventy filters, and all extracted formula modules. GitHub Actions CI with Lighthouse. ESLint v9 + Stylelint for code quality. Tool scaffolding CLI for adding new tools. Full WCAG 2.1 AA compliance: focus-visible states, search ARIA, tab ARIA, filter pill aria-pressed, theme toggle aria-pressed, inline error validation with role="alert", `role="status"` on results, 44px touch targets, body text link underlines, external link announcements, and reduced-motion support.

---

## Architecture

```
src/
├── _data/             # 5 JSON files (site.json, tools.json, categories.json, taxConfig.json, ptRates.json)
├── templates/         # 2 layouts (base.njk, tool.njk) + 1 partial (category-grid.njk)
│   └── formulas/      # 10 reusable formula HTML modules
├── tools/             # 100 tool pages
├── css/
│   ├── global.css     # @import hub for 5 partials
│   ├── partials/      # _variables.css (~260L), _base.css (~150L), _layout.css (~215L), _components.css (~1010L), _responsive.css (~200L)
│   ├── home.css       # Homepage-only (~400 lines)
│   └── directory.css  # Directory-only (~80 lines)
├── js/
│   ├── utils.js       # Shared utilities (~545 lines, IIFE namespace, FT object, createCalculator factory)
│   ├── search-data.njk # Generates cacheable /js/search-data.js
│   └── formulas/      # 43 extracted pure-function formula modules
│       ├── finance/   # 19 modules (emi, sip, compound-interest, income-tax, gst, fd, rd, ppf, ...)
│       ├── health/    # 9 modules (bmi, bmr, tdee, body-fat, ideal-weight, heart-rate, ...)
│       ├── business/  # 10 modules (break-even, commission, depreciation, markup, ...)
│       └── converters/ # 5 modules (temperature, length, weight, area, number-system)
├── static/            # 5 files (robots.txt, favicon.svg, og-default.png, manifest.json)
│   └── fonts/         # 1 font file (anton-regular.woff2, 18KB)
└── [pages]            # index, 8 category pages, tools directory, 5 static, sitemap, 404, redirect

tests/                 # vitest + jsdom — 381 tests across 16 test files
├── utils.test.js      # 89 tests (shared utility functions)
├── calculators.test.js # 81 tests (10 flagship calculator formulas)
├── data/              # 28 tests (tools-schema, categories-schema, tax-config)
├── formulas/          # 165 tests (extracted formula modules)
│   ├── finance/       # 7 test files (emi, sip, compound-interest, income-tax, gst, misc, investment)
│   ├── health/        # 1 test file (bmi, bmr, tdee, body-fat, ideal-weight, heart-rate, macros, ...)
│   ├── business/      # 1 test file (break-even, commission, depreciation, ...)
│   └── converters/    # 1 test file (temperature, length, weight, area, number-system)
└── filters/           # 18 tests (Eleventy custom filter validation)
scripts/               # new-tool.js — scaffolding CLI
.github/workflows/     # ci.yml — lint → build → verify → test + Lighthouse on PRs
```

| Metric | Value |
|--------|-------|
| Total pages | 118 |
| Tools | 100 (8 categories) |
| Categories | 8 (Finance, Health, Utility, Math, DateTime, Business, Education, Converters) |
| CSS files | 7 (global.css imports 5 partials + home.css ~400L + directory.css ~80L) |
| CSS design tokens | Colors, spacing (4px grid), typography, shadows, easing, z-index (7 tokens), radii |
| CSS output | Minified via clean-css level 2 (~53 KB from ~70 KB source, 24% reduction) |
| JS files | 1 (shared, ~545 lines, IIFE + FT namespace) + 100 inline scripts |
| Font files | 1 (Anton Regular, 18KB woff2) |
| Dependencies | 8 devDependencies |
| Responsive breakpoints | 6 (1920px, 1440px, 1024px, 768px, 481–768px, 480px) |
| Build time | ~3 seconds (with HTML + CSS minification) |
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
| Mobile/tablet responsive (6 breakpoints incl. 481–768px mid-range) | Done |
| WCAG 2.1 AA accessibility (ARIA roles, focus-visible, aria-pressed, aria-live, role=alert, role=status) | Done |
| Z-index token system (7 semantic layers) | Done |
| Body text link underlines (tool content, FAQs, info panels, static pages) | Done |
| Disabled state styling for form controls | Done |
| Keyboard navigation in mega-menu (arrow keys, Home, End) | Done |
| Focus management on mega-menu close | Done |
| Browser back/forward URL restore for calculators | Done |
| rAF cancellation for animateValue() | Done |
| Double-init guard for createCalculator() | Done |
| Semantic `<article>` cards with `:has(:focus-visible)` focus forwarding | Done |
| `Ctrl+K` / `/` keyboard shortcut for search | Done |
| Header search zero-results message | Done |
| Directory search debounce (300ms) | Done |
| HTML minification (html-minifier-terser transform) | Done |
| CSS minification (clean-css level 2, ~24% reduction) | Done |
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
| Unit tests | 381 passing (16 test files: utils, calculators, data schemas, formula modules, filters) |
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
| `eleventy.config.js` | SSG config with custom filters (findCategory, populatedCategories, byCategory, trending, truncate, inr, jsonify) + html-minifier-terser transform |
| `src/templates/base.njk` | Master layout (header with "Browse All" nav link, mega-menu with subcategory labels + arrow-key nav, conditional header search with ARIA + zero-results message + `Ctrl+K`/`/` shortcut, contextual sidebar, 3-col footer, theme toggle aria-pressed, focus-managed mega-menu close, font preload, JSON-LD) |
| `src/templates/tool.njk` | Tool template (breadcrumbs, 2-col form+results grid, verified badge, data-has-defaults, `role="status"` on resultsContent, tabbed info bar with full ARIA, FAQ, share bar with aria-labels) |
| `src/templates/partials/category-grid.njk` | Reusable category grid with subcategory grouping, longDescription intros, semantic `<article>` cards |
| `src/css/global.css` | `@import` hub for 5 partials |
| `src/css/partials/_variables.css` | Design tokens: fonts, colors, dark mode, 8 category accents, 7 z-index tokens, theme toggle (~260L) |
| `src/css/partials/_base.css` | Reset, keyframes, scroll-reveal, skip link, breadcrumb, body text link underlines (~150L) |
| `src/css/partials/_layout.css` | Header, mega-menu, app layout, sidebar, main content, z-index tokens, variable-based colors, search-item-empty (~225L) |
| `src/css/partials/_components.css` | All components: forms, buttons, results, cards, tables, info bar, tabs, disabled states, overflow handling, semantic cat-card with `:has()` focus (~1020L) |
| `src/css/partials/_responsive.css` | Media queries (6 breakpoints incl. 481–768px mid-range), print styles (~200L) |
| `src/css/home.css` | Homepage-only styles (~400 lines — hero, search, chips, trust bar, bento, trending, methodology, CTA, responsive incl. large desktop) |
| `src/css/directory.css` | Directory-only styles (~80 lines — directory hero, controls, filters, section, filter-pill focus-visible) |
| `src/js/utils.js` | Shared utilities (~545 lines — IIFE namespace, FT object, createCalculator factory with double-init guard + popstate listener, formatting, validation with 3 legacy signatures, auto-calc, defaults, tabs, sharing, URL restore, rAF cancellation map, dev warnings, button flash) |
| `src/_data/tools.json` | 100 tool definitions (title, slug, category, keywords, faqs, subcategory, trending, badge, ctaLabel, defaults) |
| `src/_data/taxConfig.json` | India income-tax slab configuration for tax calculators |
| `src/_data/ptRates.json` | State-wise professional tax rate data |
| `src/_data/categories.json` | 8 category definitions (label, tagline, description, longDescription, subcategories, order, SVG icon) |
| `src/_data/site.json` | Site identity config (name, URL, description, image) |
| `tests/utils.test.js` | 89 unit tests for shared utility functions (vitest + jsdom) |
| `tests/calculators.test.js` | 81 pure math tests for 10 flagship calculator formulas |
| `tests/data/` | 28 tests — schema validation for tools.json, categories.json, taxConfig.json |
| `tests/formulas/` | 165 tests — extracted formula modules (finance/7 files, health/1, business/1, converters/1) |
| `tests/filters/` | 18 tests — Eleventy custom filter validation (inr, jsonify, truncate, findCategory, etc.) |
| `src/js/formulas/` | 43 pure-function ES modules extracted from inline .njk scripts (finance/19, health/9, business/10, converters/5) |
| `vitest.config.js` | Vitest config with jsdom environment |
| `scripts/new-tool.js` | Tool scaffolding CLI — generates .njk, tools.json entry, formula placeholder |
| `scripts/minify-assets.js` | Post-build CSS minification via clean-css level 2 |
| `.github/workflows/ci.yml` | CI pipeline: lint → build → verify → test + Lighthouse on PRs |
| `eslint.config.mjs` | ESLint v9 flat config with FT namespace globals |
| `.stylelintrc.json` | Stylelint config (stylelint-config-standard, ~20 noisy rules disabled) |
| `.lighthouserc.json` | Lighthouse CI config: 5 key pages, perf/a11y/seo thresholds |
