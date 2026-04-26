# figuretools.com — Current State Snapshot

> **Last updated**: 2026-04-27
> **Version**: 8.1.0
> **Build output**: 120 files (with HTML + CSS minification)
> **Test suite**: 473 tests passing (17 test files)

---

## Recent Changes (2026-04-27 — v8.1.0)

### Phase 4A-D: Decision Layer, Engagement & Monetisation Prep

- **Interpretation tiers on 46 tools** — Data-driven result context cards in `tools.json → tool.njk → .interpretation-card`. Each tool gets title, intro, and 3–5 labelled tiers with range, tone (`good`/`info`/`warn`/`danger`), and plain-language message. Coverage: 12 finance, 8 health, 11 business, plus 15 pre-existing.
- **Slider sync on salary-calculator** — 4 range sliders (annualCTC ₹3L–₹1Cr, basicPercent 10–100%) in both VS-mode columns, wired via `FT.initSliderSync()`.
- **Slider sync on home-loan-eligibility-calculator** — 8 range sliders (monthlySalary, existingEMIs, rate, tenure × 2 VS columns) wired via `FT.initSliderSync()`.
- **WhatsApp share enrichment** — Share handler now appends `#resultSummary` text after URL for richer context.
- **Seasonal urgency banners** — Data-driven banner system in `tool.njk`. Configured per tool in `tools.json` with emoji, message, startMMDD, endMMDD. JS checks date range (supports year-wrap), localStorage dismiss. 3 tools: salary-calculator (Mar–May), income-tax-calculator (Apr–Jul), gst-calculator (Jan–Dec).
- **Category in-grid ad slots** — `ad-slot--cat-mid` inserted after every 2nd subcategory section in `category-grid.njk`.
- **Search icon spinner fix** — Header search SVG: 14×14px stroke-width 2 → 16×16px stroke-width 2.5, `stroke-linecap="round"`.
- **Test hardening** — 3 new schema tests (interpretation tiers, seasonal fields) + 4 new utils tests (initVsMode, WhatsApp share). 473 tests total.

### Previous: v8.0.0 (2026-04-26) — Decision-Brand Repositioning (Phases 0–3)

- **Strategic repositioning** — 67 tools designated "active" decision-making tools; 33 commodity tools de-emphasised (noindex, removed from sitemap/search/directory). `tools.json` updated with `deemphasized` flag and `nextTools[]` cross-linking.
- **Plausible Analytics** — Replaced GA plans with privacy-first Plausible (`script.tagged-events.js`). 5 custom events, 20-cap per session via `FT.track()`.
- **Embed mode** — `?embed=1` strips chrome (header, sidebar, footer) at CSS level before paint. Standalone `embed.js` loader for third-party sites. `/embed/` docs page. Event forwarding via `postMessage`.
- **VS-mode (Compare)** — Side-by-side scenario comparison for financial tools. `initVsMode()` centralised in utils.js. Range sliders synced to text inputs via `initSliderSync()`.
- **FOUC prevention** — Critical CSS expanded (~500 bytes) with `display:none` rules for all JS-toggled elements. CSS loading switched to `media="print" onload` pattern.
- **Ad loader** — `src/js/ad-loader.js` with IntersectionObserver lazy loading, format selection, embed skip, 30s refresh cooldown. Gated on `adsenseApproved` (currently `false` — zero impact).
- **SEO touches** — SearchAction JSON-LD on homepage, CollectionPage schema, `twitter:site` meta tag, SW cache bumped to `ft-v3-2026-04-26`.
- **Blog & newsletter built then killed** — Full blog engine + newsletter signup were implemented, then removed per user decision. Not needed for current phase.

---

## Overview

figuretools.com is an India-first, SEO-driven **decision-brand** offering **100 free online calculators and converters** (67 active, 33 de-emphasised) across 8 categories. Built with Eleventy 3.1.5, vanilla CSS/JS, zero framework overhead. Features dark mode, responsive design (6 breakpoints), Plausible Analytics with 5 custom events, embed mode (`?embed=1` strips chrome for third-party embedding), VS-mode compare pattern for financial tools, FOUC-free async CSS loading (critical CSS expanded, `media="print" onload` pattern), IntersectionObserver ad loader (dormant until AdSense approval), interpretation tiers on 46 tools (data-driven result context cards with tone-based styling), seasonal urgency banners (date-gated with localStorage dismiss), category in-grid ad slots between subcategory sections, SearchAction JSON-LD for sitelinks search box, mega-menu navigation with subcategory labels and arrow key navigation, `Ctrl+K` / `/` keyboard shortcut to focus header search, searchable tools directory (active tools only), JSON-LD structured data, FAQ schema on all tools, auto-calculate with smart defaults, category-branded accent colors, side-by-side form+results layout, tabbed info bar with full ARIA, result summary sentences with `role="status"`, enhanced print styles, and professional text-only UI. Homepage includes trust bar and CollectionPage schema. Tool pages show verified badge, contextual sidebar, and `nextTools[]` cross-links. CSS split into 6 partials via `@import` plus 2 page-specific files. JS utilities wrapped in IIFE with `FT` namespace (~1080 lines) including `createCalculator` factory, `FT.track()`, `initVsMode()`, `initSliderSync()`, embed detection, and ad refresh. 44 formula modules in `src/js/formulas/` enable testable, importable calculation logic. 473 unit tests across 17 files (vitest + jsdom). GitHub Actions CI with Lighthouse. ESLint v9 + Stylelint. Full WCAG 2.1 AA compliance.

---

## Architecture

```
src/
├── _data/             # 5 JSON files (site.json, tools.json, categories.json, taxConfig.json, ptRates.json)
├── templates/         # 2 layouts (base.njk, tool.njk) + 2 partials (category-grid.njk, critical.css)
│   └── formulas/      # 10 reusable formula HTML modules
├── tools/             # 100 tool pages
├── pages/             # embed.njk (embed docs)
├── css/
│   ├── global.css     # @import hub for 6 partials
│   ├── partials/      # _variables.css (~260L), _base.css (~150L), _layout.css (~215L), _components.css (~1100L), _responsive.css (~200L), _editorial.css
│   ├── home.css       # Homepage-only (~400 lines)
│   └── directory.css  # Directory-only (~80 lines)
├── js/
│   ├── utils.js       # Shared utilities (~1080 lines, IIFE namespace, FT object, createCalculator factory, track, initVsMode, initSliderSync)
│   ├── ad-loader.js   # Lazy ad loading with IntersectionObserver (gated on adsenseApproved)
│   ├── search-data.njk # Generates cacheable /js/search-data.js
│   └── formulas/      # 44 extracted pure-function formula modules
│       ├── finance/   # 19 modules (emi, sip, compound-interest, income-tax, gst, fd, rd, ppf, ...)
│       ├── health/    # 9 modules (bmi, bmr, tdee, body-fat, ideal-weight, heart-rate, ...)
│       ├── business/  # 10 modules (break-even, commission, depreciation, markup, ...)
│       └── converters/ # 5 modules (temperature, length, weight, area, number-system)
├── static/            # 5 files (robots.txt, favicon.svg, og-default.png, manifest.json, embed.js)
│   └── fonts/         # 1 font file (anton-regular.woff2, 18KB)
└── [pages]            # index, 8 category pages, tools directory, 5 static, sitemap, 404, redirect, embed

tests/                 # vitest + jsdom — 473 tests across 17 test files
├── utils.test.js      # 95 tests (shared utility functions + initVsMode + WhatsApp share)
├── calculators.test.js # 81 tests (10 flagship calculator formulas)
├── data/              # 31 tests (tools-schema incl. interpretation tiers + seasonal fields, categories-schema, tax-config)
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
| Total pages | 120 |
| Tools | 100 (67 active, 33 de-emphasised) across 8 categories |
| Tools with interpretation tiers | 46 |
| Tools with seasonal banners | 3 |
| Categories | 8 (Finance, Health, Utility, Math, DateTime, Business, Education, Converters) |
| CSS files | 8 (global.css imports 6 partials + home.css ~400L + directory.css ~80L) |
| CSS design tokens | Colors, spacing (4px grid), typography, shadows, easing, z-index (7 tokens), radii |
| CSS output | Minified via clean-css level 2 (~53 KB from ~70 KB source, 24% reduction) |
| JS files | 2 shared (utils.js ~1080 lines + ad-loader.js) + 1 standalone (embed.js) + 100 inline scripts |
| Font files | 1 (Anton Regular, 18KB woff2) |
| Dependencies | 8 devDependencies |
| Responsive breakpoints | 6 (1920px, 1440px, 1024px, 768px, 481–768px, 480px) |
| Build time | ~3 seconds (with HTML + CSS minification) |
| Sitemap URLs | ~107 (active tools + static pages, de-emphasised tools excluded) |
| Eleventy filters | 11 (findCategory, populatedCategories, byCategory, trending, inr, truncate, jsonify, searchData, activeTools, activeByCategory, toolScope) |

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

### Static Pages (10)

| Route | Purpose |
|-------|---------|
| `/` | Homepage (bento grid, trending tools, methodology, SearchAction + CollectionPage schemas) |
| `/tools/` | Searchable tools directory (67 active tools) |
| `/about/` | About page (stats, methodology, team, FAQ, CTA) |
| `/contact/` | Feedback & Support (GitHub issues only) |
| `/privacy/` | Privacy policy |
| `/terms/` | Terms of service |
| `/embed/` | Embed mode documentation |
| `/sitemap.xml` | XML sitemap (~107 URLs, active tools only) |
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
| Unit tests | 473 passing (17 test files: utils, calculators, data schemas, formula modules, filters) |
| Linting (ESLint + Stylelint) | Clean (0 errors) |
| GitHub Actions CI | Active (lint → build → verify → test + Lighthouse on PRs) |
| Tool scaffolding CLI | Done (`npm run new-tool`) |
| Formula module system | Done (10 reusable formula HTML panels) |
| GitHub push | Not done |
| Cloudflare deployment | Not done |
| Plausible Analytics (tagged events, 5 custom events, 20-cap/session) | Done |
| Embed mode (?embed=1 strips chrome, embed.js standalone loader, /embed/ docs) | Done |
| VS-mode compare pattern for financial tools | Done |
| Range slider sync (initSliderSync) | Done |
| nextTools[] cross-linking in tools.json | Done |
| FOUC prevention (expanded critical.css, media=print onload CSS) | Done |
| Ad loader (IntersectionObserver, gated on adsenseApproved) | Done (dormant) |
| SearchAction JSON-LD on homepage | Done |
| CollectionPage JSON-LD on homepage | Done |
| twitter:site meta tag | Done |
| De-emphasised tools (33 noindex, hidden from sitemap/search/directory) | Done |
| FT.track() with 20-cap per session | Done |
| Interpretation tiers (46 tools with data-driven result context cards) | Done |
| Seasonal urgency banners (3 tools with date-gated display + dismiss) | Done |
| WhatsApp share enrichment (appends #resultSummary text) | Done |
| Slider sync on salary-calculator (4 sliders) + home-loan-eligibility (8 sliders) | Done |
| Category in-grid ad slots (after every 2nd subcategory) | Done |
| Search icon fix (16px, stroke-width 2.5, linecap round) | Done |
| Blog engine | Deferred (built then removed) |
| Newsletter signup | Deferred (built then removed) |

---

## Key Files

| File | Purpose |
|------|---------|
| `eleventy.config.js` | SSG config with custom filters (findCategory, populatedCategories, byCategory, trending, truncate, inr, jsonify, searchData, activeTools, activeByCategory, toolScope) + html-minifier-terser transform |
| `src/templates/base.njk` | Master layout (header, mega-menu, sidebar, footer, search, theme toggle, Plausible script, ad-loader script gated on adsenseApproved, twitter:site meta, CSS loaded via media="print" onload pattern, FOUC-preventing critical CSS inlined) |
| `src/templates/tool.njk` | Tool template (breadcrumbs, 2-col form+results grid, verified badge, data-has-defaults, seasonal banner with date-gated JS + localStorage dismiss, `role="status"` on resultsContent, tabbed info bar with full ARIA, FAQ, share bar with aria-labels) |
| `src/templates/partials/category-grid.njk` | Reusable category grid with subcategory grouping, longDescription intros, semantic `<article>` cards, in-grid ad slots after every 2nd subcategory |
| `src/css/global.css` | `@import` hub for 5 partials |
| `src/css/partials/_variables.css` | Design tokens: fonts, colors, dark mode, 8 category accents, 7 z-index tokens, theme toggle (~260L) |
| `src/css/partials/_base.css` | Reset, keyframes, scroll-reveal, skip link, breadcrumb, body text link underlines (~150L) |
| `src/css/partials/_layout.css` | Header, mega-menu, app layout, sidebar, main content, z-index tokens, variable-based colors, search-item-empty (~225L) |
| `src/css/partials/_components.css` | All components: forms, buttons, results, cards, tables, info bar, tabs, disabled states, overflow handling, semantic cat-card with `:has()` focus (~1020L) |
| `src/css/partials/_responsive.css` | Media queries (6 breakpoints incl. 481–768px mid-range), print styles (~200L) |
| `src/css/home.css` | Homepage-only styles (~400 lines — hero, search, chips, trust bar, bento, trending, methodology, CTA, responsive incl. large desktop) |
| `src/css/directory.css` | Directory-only styles (~80 lines — directory hero, controls, filters, section, filter-pill focus-visible) |
| `src/js/utils.js` | Shared utilities (~1080 lines — IIFE namespace, FT object, createCalculator factory with double-init guard + popstate listener, formatting, validation, auto-calc, defaults, tabs, sharing, URL restore, rAF cancellation, FT.track(), initVsMode(), initSliderSync(), embed detection, ad refresh, escapeHtml) |
| `src/js/ad-loader.js` | Lazy ad loading with IntersectionObserver — format selection, embed skip, FT_AD_REFRESH export with 30s cooldown |
| `src/static/embed.js` | Standalone embed loader for third-party sites (no FT dependency) |
| `src/_data/tools.json` | 100 tool definitions (title, slug, category, keywords, faqs, subcategory, trending, badge, ctaLabel, defaults, deemphasized, nextTools[], interpretation (46 tools), seasonal (3 tools)) |
| `src/_data/taxConfig.json` | India income-tax slab configuration for tax calculators |
| `src/_data/ptRates.json` | State-wise professional tax rate data |
| `src/_data/categories.json` | 8 category definitions (label, tagline, description, longDescription, subcategories, order, SVG icon) |
| `src/_data/site.json` | Site identity config (name, URL, description, image, adsenseClient, adsenseApproved, adsenseVerifying, adConfig, twitterHandle, plausibleDomain) |
| `tests/utils.test.js` | 95 unit tests for shared utility functions incl. initVsMode and WhatsApp share (vitest + jsdom) |
| `tests/calculators.test.js` | 81 pure math tests for 10 flagship calculator formulas |
| `tests/data/` | 31 tests — schema validation for tools.json (incl. interpretation tiers, seasonal fields), categories.json, taxConfig.json |
| `tests/formulas/` | 165 tests — extracted formula modules (finance/7 files, health/1, business/1, converters/1) |
| `tests/filters/` | 18 tests — Eleventy custom filter validation (inr, jsonify, truncate, findCategory, etc.) |
| `src/js/formulas/` | 44 pure-function ES modules extracted from inline .njk scripts (finance/19, health/9, business/10, converters/5, +1 new) |
| `vitest.config.js` | Vitest config with jsdom environment |
| `scripts/new-tool.js` | Tool scaffolding CLI — generates .njk, tools.json entry, formula placeholder |
| `scripts/minify-assets.js` | Post-build CSS minification via clean-css level 2 |
| `.github/workflows/ci.yml` | CI pipeline: lint → build → verify → test + Lighthouse on PRs |
| `eslint.config.mjs` | ESLint v9 flat config with FT namespace globals |
| `.stylelintrc.json` | Stylelint config (stylelint-config-standard, ~20 noisy rules disabled) |
| `.lighthouserc.json` | Lighthouse CI config: 5 key pages, perf/a11y/seo thresholds |
