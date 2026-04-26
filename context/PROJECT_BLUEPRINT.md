# figuretools.com — Project Blueprint & Continuity Document

> **Classification**: INTERNAL

---

## §0 — Document Governance

### Mandatory Update Rule
**All contributors MUST update this document** when making any of the following changes:
- Adding, removing, or renaming tools, routes, data files, or environment variables
- Changing the tech stack, deployment topology, or build pipeline
- Making architectural decisions or reversing previous ones
- Modifying core algorithms, design tokens, or business logic

### Single Source of Truth Declaration
This document **supersedes all other documentation**. When a conflict exists between
this document and any other file, **this document is authoritative**.

### Version History
| Date | Version | Author | Changes |
|------|---------|--------|---------|
| 2026-04-27 | 8.1 | figuretools team | Phase 4A-D: Interpretation tiers on 46 tools, slider sync on salary-calculator (4) + home-loan-eligibility (8), WhatsApp share enrichment (#resultSummary), seasonal urgency banners (3 tools), category in-grid ad slots, search icon fix (16px, stroke-width 2.5), 7 new tests. 120 files, 473 tests |
| 2026-04-26 | 8.0 | figuretools team | Decision-Brand Repositioning (Phases 0–3): 67 active / 33 de-emphasised tools, Plausible Analytics, embed mode (?embed=1), VS-mode compare, ad-loader.js (dormant), FOUC fix (expanded critical.css, media=print CSS loading), SearchAction + CollectionPage schemas, twitter:site meta, nextTools[] cross-linking, initVsMode/initSliderSync/FT.track in utils.js (~1080 lines), 3 new Eleventy filters. Blog + newsletter built then removed. 120 files, 466 tests |
| 2026-04-23 | 7.3 | figuretools team | Editorial tool-page reskin: 3-col → 2-col .tool-card, editorial river (.tool-aftercard), formula promoted inline, sidebar auto-collapse on tool pages, empty ad slots hidden, AdSense verification mode, contact page rewrite, production fixes (SW version bump, font path, clean-css inline:false). 119 files, 453 tests |
| 2026-04-03 | 7.1 | figuretools team | Testing system overhaul: 43 formula modules extracted to src/js/formulas/ (finance/19, health/9, business/10, converters/5). 14 new test files. Test suite expanded from 170 to 381 tests. test:coverage script added. Converter modules updated with Indian units (gaj, hath, angul, masha, ratti, gunta, cent, kanal, marla) |
| 2026-04-02 | 7.0 | figuretools team | SEO & Performance Audit v7.0.0: --color-text-muted contrast re-fix (#5f6775/#9ba8b9), role=status on resultsContent, semantic article cat-cards with :has(:focus-visible), header search zero-results, directory search debounce, Ctrl+K search shortcut, HTML minification (html-minifier-terser), CSS minification (clean-css level 2, ~24% reduction). 8 devDependencies |
| 2026-04-02 | 6.1 | figuretools team | Footer branding, education tool ID fixes (5 tools), CSS variable fixes (3 tools), mobile search/unit icon overlap fixes |
| 2026-04-02 | 6.0 | figuretools team | UX Audit v6.0.0: focus-visible states, search dropdown ARIA, tab ARIA, filter pill aria-pressed, theme toggle aria-pressed, error ID standardization, touch targets, link underlines, disabled states, z-index tokens, mid-range tablet breakpoint, mega-menu arrow keys, popstate listener, rAF cancellation, double-init guard |
| 2026-04-01 | 5.0 | figuretools team | UX Audit v5.0.0: NaN guard, Enter key, 100-tool createCalculator migration, external search data, taxConfig/ptRates data files, Copy Results + Print buttons, clipboard error handling, directory section hiding, sidebar focus management, mega-menu Escape fix, keyboard tab nav, search debounce, mobile result grid fix, reduced-motion shake guard, winner accessibility fix || 2026-03-31 | 3.0 | figuretools team | Product audit UX overhaul: hero rewrite, trust bar, verified badge, contextual sidebar, contact form (Formspree), CSS splitting (3 files), mega-menu subcategories, Browse All nav link, fieldset grouping, print enhancements, header blur reduced to 4px, category intros |
| 2026-03-31 | 2.3 | figuretools team | Bug fixes: search icon overlap, footer "Company" label, contact page fake email replaced with GitHub issues link |
| 2026-03-31 | 2.2 | figuretools team | Layout overhaul: killed right sidebar, side-by-side form+results grid, tabbed info bar, results placeholder, sticky results column |
| 2026-03-31 | 2.1.1 | figuretools team | Category branding (8 accent color systems, SVG icons), smart defaults, custom CTA labels, result summary sentences, calculate button always visible || 2026-03-31 | 2.1 | figuretools team | Dual-sidebar layout for tool pages — left category nav + sticky right sidebar (About, Related Tools, formula quick-ref) |
| 2026-03-31 | 2.0 | figuretools team | 100 tools across 8 categories, mega-menu, tools directory, subcategory grouping, FAQs on all tools, emoji removal, print stylesheet, URL hardening |
| 2026-03-31 | 1.3 | figuretools team | UI/UX Revamp — design tokens, auto-calculate, single-column tools, scroll-reveal, a11y hardening |
| 2026-03-31 | 1.2 | figuretools team | SEO Phase 2 — og:image, hreflang, meta optimization, 404 enhancement, PWA manifest |
| 2026-03-31 | 1.0 | figuretools team | Initial creation — documenting full codebase state |

---

## §1 — Project Identity

| Field | Value |
|-------|-------|
| **Product Name** | figuretools.com |
| **Tagline** | Fast, free tools for everyday calculations |
| **Mission** | Be the #1 India-first, SEO-driven utility tools platform — accurate, instant, zero sign-up |
| **Core Thesis** | Indian users search for "EMI calculator", "GST calculator", "salary breakup" daily. Existing tools are bloated, ad-heavy, or inaccurate. A fast, clean, SEO-optimised static site can capture this traffic at near-zero cost. |
| **Domain** | figuretools.com (registered) |
| **Live URL** | Not deployed yet |
| **Repo** | GitHub (local only, 3 commits on `master`) |
| **License** | TBD |
| **Target Audience** | Indian salaried professionals, freelancers, students, small business owners |
| **Business Model** | Organic SEO traffic → ad monetisation (later phase) |
| **Competitive Moat** | 100 tools, India-specific data (tax slabs, PT rates, HRA rules), sub-50KB pages, static-first architecture, all-in-one site |

### Glossary

| Term | Definition |
|------|------------|
| **Tool** | A single calculator/converter page (e.g., EMI Calculator, BMI Calculator) |
| **Category** | Grouping of tools: `finance`, `health`, `utility`, `math`, `datetime`, `business`, `education`, `converters` |
| **Design tokens** | CSS custom properties in `:root` that define the visual system |
| **Bento grid** | The homepage layout style with mixed-size cards |
| **FOUC** | Flash of unstyled content — prevented for dark mode via inline `<script>` |

---

## §2 — Architecture Overview

### Monorepo Structure

```
figuretools/
├── eleventy.config.js          # Eleventy v3.1.5 configuration (7 custom filters)
├── package.json                # npm — 8 devDeps (eleventy, vitest, jsdom, eslint, stylelint, stylelint-config-standard, html-minifier-terser, clean-css)
├── src/                        # Source — all authoring happens here
│   ├── _data/                  # Global data files
│   │   ├── site.json           # Site identity (name, URL, description, adConfig, twitterHandle, plausibleDomain)
│   │   ├── tools.json      # 100 tool definitions (title, slug, category, keywords, faqs, deemphasized, nextTools[], interpretation, seasonal)
│   │   ├── categories.json     # 8 category definitions (label, tagline, subcategories, order)
│   │   ├── taxConfig.json      # Income tax slab configs per FY (2025-26, 2026-27)
│   │   └── ptRates.json        # Professional tax monthly rates by state (28 states)
│   ├── templates/              # Nunjucks layouts
│   │   ├── base.njk            # Master layout: header, mega-menu, sidebar, footer, search, theme toggle
│   │   ├── tool.njk            # Tool page template: breadcrumbs, JSON-LD, related tools
│   │   └── partials/
│   │       └── category-grid.njk  # Reusable category grid with subcategory grouping + in-grid ad slots
│   ├── tools/                  # 100 individual tool pages (each extends tool.njk, uses FT.createCalculator)
│   ├── css/
│   │   └── global.css          # @import hub for 5 CSS partials
│   │       └── partials/       # _variables.css, _base.css, _layout.css, _components.css, _responsive.css
│   │   ├── home.css            # Homepage-only styles (~400 lines)
│   │   └── directory.css       # Directory-only styles (~80 lines)
│   ├── js/
│   │   ├── utils.js            # Shared utilities (~1080 lines, IIFE-namespaced FT object, track, initVsMode, initSliderSync)
│   │   ├── ad-loader.js        # Lazy ad loading with IntersectionObserver (gated on adsenseApproved)
│   │   ├── search-data.njk     # Generates cacheable /js/search-data.js (37 KB tool index)
│   │   └── formulas/           # 44 extracted pure-function formula modules
│   │       ├── finance/        # 19 modules (emi, sip, compound-interest, income-tax, gst, ...)
│   │       ├── health/         # 9 modules (bmi, bmr, tdee, body-fat, ideal-weight, ...)
│   │       ├── business/       # 10 modules (break-even, commission, depreciation, ...)
│   │       └── converters/     # 5 modules (temperature, length, weight, area, number-system)
│   ├── static/                 # Passthrough files → site root
│   │   ├── robots.txt
│   │   ├── _headers            # Cloudflare Pages security headers (CSP, X-Frame-Options, etc.)
│   │   ├── ads.txt             # AdSense publisher verification
│   │   ├── embed.js            # Standalone embed loader for third-party sites
│   │   ├── favicon.svg
│   │   ├── og-default.png      # Social sharing image (1200×630)
│   │   ├── manifest.json       # PWA manifest
│   │   └── fonts/              # Anton Regular woff2 (18KB)
│   ├── index.njk               # Homepage (bento grid, trending, methodology)
│   ├── finance.njk             # Category page (23 tools, 5 subcategories)
│   ├── health.njk              # Category page (12 tools, 4 subcategories)
│   ├── utility.njk             # Category page (11 tools)
│   ├── math.njk                # Category page (12 tools)
│   ├── datetime.njk            # Category page (10 tools)
│   ├── business.njk            # Category page (12 tools, 3 subcategories)
│   ├── education.njk           # Category page (10 tools)
│   ├── converters.njk          # Category page (10 tools)
│   ├── tools-directory.njk     # Searchable directory of all 100 tools
│   ├── about.njk               # Static page
│   ├── contact.njk             # Static page
│   ├── privacy.njk             # Static page
│   ├── terms.njk               # Static page
│   ├── sitemap.njk             # XML sitemap (~107 active URLs)
│   └── 404.njk                 # Error page
├── _site/                      # Build output (120 files)
├── context/                    # Project documentation (this folder)
├── ui_designs/                 # Reference mockup images
├── tests/                      # Vitest tests — 473 tests across 17 files
│   ├── utils.test.js           # 89 tests (shared utility functions)
│   ├── calculators.test.js     # 81 tests (10 flagship calculator formulas)
│   ├── data/                   # 28 tests (tools-schema, categories-schema, tax-config)
│   ├── formulas/               # 165 tests (extracted formula modules)
│   │   ├── finance/            # 7 test files (emi, sip, compound-interest, income-tax, gst, misc, investment)
│   │   ├── health/             # 1 test file (bmi, bmr, tdee, body-fat, ideal-weight, heart-rate, macros, ...)
│   │   ├── business/           # 1 test file (break-even, commission, depreciation, markup, ...)
│   │   └── converters/         # 1 test file (temperature, length, weight, area, number-system)
│   └── filters/                # 18 tests (Eleventy custom filter validation)
├── scripts/                    # new-tool.js — scaffolding CLI (npm run new-tool <slug> <category>)
│                               # minify-assets.js — post-build CSS minification (clean-css level 2)
└── deprecated/                 # Archived documents
```

### Tech Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| SSG | Eleventy | 3.1.5 | Static site generation |
| Templating | Nunjucks | (bundled) | Template inheritance, loops, conditionals |
| Styling | Vanilla CSS | — | Custom properties design system, no framework |
| JavaScript | Vanilla JS | ES6 | Calculator logic, theme toggle, search |
| Testing | Vitest | 3.x | 473 unit tests (utils, formulas, data schemas, filters) |
| Hosting | Cloudflare Pages | — | Planned deployment target |
| VCS | Git | — | 3 commits on `master` branch |

### Data Flow

```
tools.json ──→ Eleventy ──→ tool.njk (per tool)         ──→ _site/[category]/[slug]/index.html
categories.json ─→ Eleventy ──→ category-grid.njk (per cat) ──→ _site/[category]/index.html
site.json  ──→ Eleventy ──→ base.njk (global)           ──→ _site/**/*.html
taxConfig.json ──→ Eleventy ──→ income-tax-calculator.njk ──→ _site/finance/income-tax-calculator/
ptRates.json ──→ Eleventy ──→ salary-calculator.njk      ──→ _site/finance/salary-calculator/
tools.json ──→ searchData filter ──→ search-data.njk    ──→ _site/js/search-data.js
                         ──→ sitemap.njk                ──→ _site/sitemap.xml
```

### Deployment Topology

```
Source (src/) → Eleventy build → _site/ (static HTML/CSS/JS) → Cloudflare Pages CDN (planned)
```

No server, no database, no API. Pure static output.

---

## §3 — File Reference

### Templates

| File | Purpose |
|------|---------|
| `src/templates/base.njk` | Master layout — `<html lang="en-IN">`, `<head>` (meta, OG with og:image, Twitter Card with summary_large_image, twitter:site, hreflang en-IN/x-default, JSON-LD Organization, favicon, manifest, theme-color, sitemap link, Plausible script, flash-prevention script, Anton font preload, FOUC-preventing critical CSS inlined, `media="print" onload` async CSS loading, `{% block head %}` for page-specific CSS), ad-loader.js script (gated on adsenseApproved), header (logo, mega-menu with all 8 categories + subcategory labels, "Browse All" nav link, search, theme toggle, hamburger), sidebar (category nav with contextual active-category expansion on tool pages, toolbox trending tools, explore button, footer links), `<main>`, 3-column footer, global search JS, mobile menu JS, theme toggle JS. Dynamic `robots` meta tag. Embed-mode detection (`?embed=1` → `html.is-embed` class). |
| `src/templates/tool.njk` | Tool page template — extends base.njk. Sets `isToolPage = true`. Adds `seoSchema` block (WebApplication + BreadcrumbList + FAQPage JSON-LD), breadcrumb nav. Uses `.tool-layout` with `.tool-main-col` (max-width 1100px) containing: category label with SVG icon, h1, description, verified badge, seasonal banner (date-gated with localStorage dismiss), `.tool-body` 2-column CSS grid (`.tool-form-col` left, `.tool-results-col` right with sticky results + share bar), `.tool-aftercard` editorial river (scenario strip, interpretation card with data-driven tiers from tools.json, next-step card), `.tool-info-bar` (tabbed: Related Tools / About / Formula), `.tool-content` section with FAQs, `nextTools[]` cross-links. VS-mode compare toggle. Embed branding. Ad slots (gated). Blocks: `toolInputs`, `toolResults`, `toolContent`, `toolFormula`, `toolSidebar`, `toolScript`. |
| `src/templates/partials/category-grid.njk` | Reusable category grid — groups tools by subcategory (if defined) or renders flat grid. Renders category intro paragraph from `longDescription` when available. Inserts `ad-slot--cat-mid` responsive ad placeholder after every 2nd subcategory section. Used by all 8 category pages via `{% include %}`. |

### Tools (100 total)

100 tool pages across 8 categories. Each tool file is at `src/tools/[slug].njk`, extends `tool.njk`, and implements up to 5 blocks: `toolInputs`, `toolResults`, `toolContent`, `toolScript`, and optionally `toolFormula` (displays a quick-reference card in the right sidebar).

| Category | Count | Examples |
|----------|-------|----------|
| Finance & Tax | 23 | emi-calculator, sip-calculator, income-tax-calculator, fd-calculator, ppf-calculator, nps-calculator |
| Health & Fitness | 12 | bmi-calculator, calorie-calculator, bmr-calculator, body-fat-calculator, pregnancy-due-date |
| Math | 12 | scientific-calculator, quadratic-solver, matrix-calculator, statistics-calculator |
| Business | 12 | profit-margin-calculator, gst-calculator, invoice-generator, break-even-calculator |
| Daily Utilities | 11 | age-calculator, discount-calculator, tip-calculator, fuel-cost-calculator |
| Date & Time | 10 | date-difference-calculator, countdown-calculator, timezone-converter, work-hours-calculator |
| Education | 10 | gpa-calculator, grade-calculator, exam-score-calculator, cgpa-calculator |
| Converters | 10 | unit-converter, currency-converter, number-system-converter, color-converter |

### CSS

| File | Size | Purpose |
|------|------|---------|
| `src/css/global.css` | ~1800 lines | Shared design system: tokens (`:root` with spacing/typography/easing scales), dark mode (`html[data-theme="dark"]`), 8 category accent color systems (`[data-category]` selectors, light+dark), theme transitions, reset, header (blur 4px), mega-menu (with `.mega-menu-subcats`), sidebar, tool pages (2-column form+results grid, tabbed info bar, results placeholder, sticky results column), forms, buttons, fieldset grouping (`.tool-fieldset`), results (with pop animation, result-summary), tabs, tables, category pages with subcategory grouping + intros, tools directory, static pages, contact form, breadcrumbs, skip-link, scroll-reveal, print stylesheet (enhanced for tool pages), utilities, verified badge, `.nav-link`, reduced-motion guard |
| `src/css/home.css` | ~400 lines | Homepage-only styles: hero, search bar, search chips, "Browse All →" chip, trust bar, section labels/headers, bento grid/cards/tags, trending grid/cards, methodology section, home CTA. Includes homepage responsive rules (1024/768/480px) and entrance animations. Loaded conditionally via `{% block head %}` in `index.njk`. |
| `src/css/directory.css` | ~80 lines | Directory-page-only styles: directory hero, controls, filters, filter pills, search, sections, count badge, match count, empty state. Loaded conditionally via `{% block head %}` in `tools-directory.njk`. |

### JavaScript

| File | Size | Exports |
|------|------|---------|
| `src/js/utils.js` | ~1080 lines | `formatINR()`, `formatCurrency()`, `formatNumber()`, `getNum()`, `getVal()`, `setResult()`, `show()`, `hide()`, `validateNum()`, `clearErrors()`, `buildShareURL()`, `restoreFromURL()`, `initShareButtons()`, `initResetButton()`, `initSliderSync()`, `initAutoCalc()`, `applyDefaults()`, `animateValue()`, `showResults()`, `scrollToResults()` (no-op), `initInfoTabs()`, `createCalculator()`, `escapeHtml()`, `FT.track()` (Plausible events, 20-cap/session), `initVsMode()` (compare toggle, ad refresh), embed detection |
| `src/js/ad-loader.js` | ~60 lines | `FT_AD_REFRESH()` (IntersectionObserver lazy ad loading, format selection, embed skip, 30s refresh cooldown; gated on `window.adsbygoogle`) |
| `src/static/embed.js` | ~30 lines | Standalone embed loader for third-party sites (creates iframe with `?embed=1`, no FT dependency) |
| `src/js/search-data.njk` | generates ~37 KB | Eleventy template that outputs `/js/search-data.js` — cacheable `var FT_SEARCH_DATA = [...]` with 8 trimmed fields per tool via `searchData` filter |
| `src/js/formulas/` | 44 modules | Pure-function ES modules extracted from inline `.njk` scripts. Organized by category: `finance/` (19), `health/` (9), `business/` (10), `converters/` (5), +1 new. Each module exports named functions with zero DOM dependencies. |

### Data

| File | Purpose |
|------|---------|
| `src/_data/site.json` | Site identity: `siteName`, `siteUrl`, `siteDescription`, `siteTagline`, `author`, `siteImage`, `adsenseClient`, `adsenseApproved`, `adsenseVerifying`, `adConfig` (maxSlotsPerPage, refreshOnCompare, stickyMobileAnchor), `twitterHandle`, `plausibleDomain` |
| `src/_data/tools.json` | 100 tool definitions: `title`, `shortTitle`, `slug`, `category`, `categoryLabel`, `description`, `metaTitle`, `metaDescription`, `icon`, `keywords[]`, `faqs[]`, `subcategory`, `trending`, `badge`, `lastUpdated`, `ctaLabel`, `defaults`, `deemphasized` (33 tools), `nextTools[]` (cross-links), `interpretation` (46 tools — title, intro, tiers[]), `seasonal` (3 tools — emoji, message, startMMDD, endMMDD) |
| `src/_data/categories.json` | 8 category definitions: `id`, `label`, `shortLabel`, `icon` (inline SVG using currentColor), `tagline`, `description`, `longDescription` (multi-sentence category intro for category pages), `permalink`, `subcategories[]`, `order` |
| `src/_data/taxConfig.json` | Income tax slab configurations per FY (2025-26, 2026-27): old/new regime slabs with limits and rates, standard deductions, rebate limits and maximums. Uses 1000000000 as upper bound (JSON-safe Infinity substitute). |
| `src/_data/ptRates.json` | Professional tax monthly rates by Indian state code (28 states). Values in ₹/month (0–208 range). Used by salary-calculator for state-wise PT deduction. |

### Eleventy Config

| Feature | Implementation |
|---------|---------------|
| Passthrough copy | `src/css`, `src/js`, `src/formulas`, `src/static` → root (includes robots.txt, _headers, ads.txt, embed.js, favicon.svg, og-default.png, manifest.json, fonts/) |
| Collections | `tools` — glob `src/tools/*.njk` |
| Custom filters | `findCategory` (lookup category by id), `populatedCategories` (categories with tools), `byCategory` (filter tools), `trending` (filter trending tools), `inr` (Indian currency), `truncate` (text trim), `jsonify` (JSON.stringify), `searchData` (trim tools to 8 search-relevant fields), `activeTools` (filter out de-emphasised), `activeByCategory` (active tools by category), `toolScope` (tool visibility scope) |
| Directories | Input: `src/`, Output: `_site/`, Includes: `templates/`, Data: `_data/` |

---

## §4 — Data Architecture

### Data Sources

| Source | Format | Records | Purpose |
|--------|--------|---------|---------|
| `src/_data/tools.json` | JSON array | 100 tools | Tool registry — drives sitemap, search, related tools, meta tags, FAQs |
| `src/_data/categories.json` | JSON array | 8 categories | Category definitions — label, tagline, subcategories, order |
| `src/_data/site.json` | JSON object | 1 | Global site config — name, URL, description || `src/_data/taxConfig.json` | JSON object | 2 FYs | Income tax slab configs (old/new regime) per financial year |
| `src/_data/ptRates.json` | JSON object | 28 states | Professional tax monthly rates by state code |
### No Database

This is a fully static site. All data is either:
1. In JSON data files (tools.json, site.json) — read at build time by Eleventy
2. Hardcoded in individual .njk tool files (calculation logic, SEO content)
3. Computed client-side in JavaScript (calculator results)

No migrations. No seeds. No API calls.

---

## §5 — External Services & Keys

| Service | Purpose | Status | Config |
|---------|---------|--------|--------|
| Cloudflare Pages | Static hosting + CDN | Planned | Not configured |
| GitHub | Source control | Local only | Not pushed |
| Google Search Console | SEO monitoring | Planned | Not configured |
| Plausible Analytics | Privacy-first event tracking | Active | `script.tagged-events.js` in base.njk, 5 custom events (Calculate, Share, Compare, Theme, Error), 20-cap per session via `FT.track()` |
| Google AdSense | Ad monetisation | Verifying | `ca-pub-2931660375656047`, gated on `adsenseApproved` flag (currently false), `ad-loader.js` IntersectionObserver lazy loading, `/ads.txt` published |

**Environment variables**: None. The site is entirely static with no secrets.

---

## §6 — Core Algorithms & Logic

All calculation logic is **inline in each tool's .njk file** within a `<script>` tag.

| Tool | Algorithm |
|------|-----------|
| EMI | Standard reducing-balance EMI formula: `EMI = P × r × (1+r)^n / ((1+r)^n - 1)` |
| SIP | Compound interest with optional annual step-up |
| Income Tax | Old vs New regime comparison with FY 2025-26 & FY 2026-27 slabs, 80C/80D/80CCD deductions |
| HRA | Min-of-three rule: actual HRA, rent - 10% basic, 50%/40% of basic (metro/non-metro) |
| Salary | CTC → in-hand with PF, HRA, professional tax (all Indian states), gratuity |
| GST | Add/remove GST at 5%/12%/18%/28% with CGST/SGST split |
| EPF | Year-wise compounding with annual salary increment |
| BMI | Weight(kg) / Height(m)² with Indian-adjusted cutoffs |
| Age | Date difference in years/months/days with zodiac sign |
| Percentage | X% of Y, what % X is of Y, percentage change |
| Discount | Original × (1 - discount%) with savings |
| Unit Converter | Lookup-table conversions for length, weight, temperature, data |

---

## §7 — UI/UX & Design System

### Color Palette (Light Mode)

| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | `#1a56db` | Links, buttons, accents |
| `--color-primary-hover` | `#1445b5` | Button hover states |
| `--color-primary-light` | `#e8effc` | Active sidebar, highlight cards |
| `--color-primary-pale` | `#f0f5ff` | Hover backgrounds |
| `--color-accent` | `#0ea5e9` | Secondary accent |
| `--color-success` | `#16a34a` | Positive values, badges |
| `--color-warning` | `#f59e0b` | Warnings |
| `--color-danger` | `#dc2626` | Errors, "HOT" badge |
| `--color-text` | `#111827` | Primary text |
| `--color-text-secondary` | `#6b7280` | Secondary text |
| `--color-text-muted` | `#5f6775` | Labels, hints (WCAG AA compliant, ~5.2:1) |
| `--color-bg` | `#ffffff` | Page background |
| `--color-bg-alt` | `#f8f9fb` | Cards, alternate rows |
| `--color-border` | `#e5e7eb` | Borders |
| `--color-card-bg` | `#ffffff` | Card backgrounds |

### Dark Mode Palette

Activated via `html[data-theme="dark"]`. Overrides all `--color-*` tokens.

| Token | Dark Value |
|-------|-----------|
| `--color-primary` | `#3b82f6` |
| `--color-bg` | `#0f172a` |
| `--color-bg-alt` | `#1e293b` |
| `--color-text` | `#f1f5f9` |
| `--color-text-secondary` | `#94a3b8` |
| `--color-text-muted` | `#9ba8b9` |
| `--color-border` | `#334155` |
| `--color-card-bg` | `#1e293b` |

### Typography

| Token | Value |
|-------|-------|
| `--font-sans` | System font stack (system-ui, Segoe UI, Roboto, etc.) |
| `--font-serif` | Georgia, Times New Roman — hero accent only |
| `--font-mono` | SF Mono, Cascadia Code, Consolas |

### Spacing & Radius

| Token | Value |
|-------|-------|
| `--radius-xs` | 4px |
| `--radius-sm` | 6px |
| `--radius-md` | 10px |
| `--radius-lg` | 16px |
| `--radius-xl` | 20px |
| `--radius-pill` | 999px |

### Layout

| Property | Value |
|----------|-------|
| Left sidebar width | 200px (visible on all pages, slide-out drawer on mobile) |
| Header height | 56px (sticky) |
| Max page width (with sidebar) | 1120px |
| Max tool main column width | 1100px |
| Tool body layout | 2-column CSS grid (form + results side-by-side), stacks at ≤1024px |
| Tool info bar | Tabbed horizontal bar (Related Tools / About / Formula) below calculator |
| Breakpoints | 1024px (tablet landscape), 768px (tablet portrait), 480px (mobile) |

### Dark Mode Strategy

- `html[data-theme="dark"]` attribute approach
- Inline `<script>` in `<head>` reads localStorage → falls back to `prefers-color-scheme` → sets attribute before paint (no FOUC)
- Sun/moon toggle in header between search and hamburger
- `localStorage.setItem('theme', ...)` for persistence

---

## §8 — Routes & Pages

### All Routes (120 pages)

| Route Pattern | Count | Type |
|---------------|-------|------|
| `/[category]/[tool-slug]/` | 100 | Tool pages (67 active, 33 de-emphasised with noindex) |
| `/finance/`, `/health/`, `/utility/`, `/math/`, `/datetime/`, `/business/`, `/education/`, `/converters/` | 8 | Category pages |
| `/` | 1 | Homepage (SearchAction + CollectionPage schemas) |
| `/tools/` | 1 | Searchable tools directory (67 active tools) |
| `/about/`, `/contact/`, `/privacy/`, `/terms/` | 4 | Static pages |
| `/embed/` | 1 | Embed mode documentation |
| `/sitemap.xml` | 1 | XML sitemap (~107 active URLs) |
| `/404.html` | 1 | Error page |
| `/utility/unit-converter/` | 1 | Redirect to /converters/ |
| `/ads.txt` | 1 | AdSense publisher verification |
| `/js/search-data.js` | 1 | Generated tool search index |

---

## §9 — Authentication & Security

No authentication. No user accounts. No sessions. No cookies (except localStorage for theme preference).

### Security Posture

| Concern | Status |
|---------|--------|
| User data collection | None — no forms submitted to a server |
| XSS | Mitigated — `escapeHtml()` utility for all innerHTML paths with user text; recursive descent parser for scientific calculator (no eval/new Function) |
| CORS | N/A — no API |
| CSP | Configured via `_headers` file (Cloudflare/Netlify convention) — expanded for AdSense origins (pagead2.googlesyndication.com, etc.) |
| External links | `rel="noopener"` on WhatsApp share links |
| HTTPS | Enforced by Cloudflare Pages (when deployed) |
| Embed mode | `postMessage` origin validation for event forwarding to parent frames |

---

## §10 — Build & Deployment

### Build Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start dev server with live reload (`npx @11ty/eleventy --serve`) |
| `npm run build` | Production build (`npx @11ty/eleventy`) → outputs 120 files to `_site/` |
| `npm run test` | Run Vitest unit tests (473 tests across 17 files) |

### Build Output

- 117 HTML files + 1 XML sitemap + 2 additional pages (embed docs, ads.txt)
- 1 CSS file (`global.css`, hub importing 6 partials) + 2 page-specific CSS files (home.css, directory.css)
- 2 JS files (`utils.js` ~1080 lines + `ad-loader.js`) + 1 standalone (`embed.js`) + 1 generated JS file (`search-data.js`, ~37 KB)
- Static assets: `robots.txt`, `_headers`, `ads.txt`, `embed.js`, `favicon.svg`, `og-default.png`, `manifest.json`, `fonts/`
- Build time: ~3 seconds (with HTML + CSS minification)

### Deployment Target

Cloudflare Pages — not yet configured. Plan:
1. Push to GitHub
2. Connect Cloudflare Pages to repo
3. Build command: `npm run build`
4. Output directory: `_site`

---

## §11 — Development Workflow

### Dev Setup

```bash
git clone [repo-url]
cd toolsz
npm install            # installs eleventy + vitest
npm run dev            # localhost:8080 with live reload
```

### Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `@11ty/eleventy` | ^3.0.0 | Static site generator |
| `vitest` | ^3.0.0 | Test runner (381 tests across 16 files) |
| `jsdom` | latest | DOM environment for vitest |
| `eslint` | ^9.0.0 | JavaScript linting (flat config) |
| `stylelint` | ^17.0.0 | CSS linting |
| `stylelint-config-standard` | latest | Stylelint rule preset |
| `html-minifier-terser` | latest | HTML + inline JS/CSS minification (Eleventy transform) |
| `clean-css` | latest | CSS minification (post-build, level 2) |

Zero production dependencies. 8 devDependencies.

### Coding Conventions

- **Templates**: Nunjucks with `{% extends %}` inheritance (not `layout:` frontmatter)
- **CSS**: Single file, CSS custom properties for all colours, no preprocessor
- **JS**: Vanilla ES6, no bundler, inline `<script>` per tool + shared `utils.js`
- **Data**: JSON files in `src/_data/`, accessed as global variables in templates
- **Naming**: Tool files use kebab-case matching the slug

---

## §12 — Decision Log

| # | Session | Decision | Rationale |
|---|---------|----------|-----------|
| 1 | 1 | Eleventy + Nunjucks over Next.js/Astro | Static-only site, sub-50KB pages, zero JS framework overhead |
| 2 | 1 | Vanilla CSS over Tailwind | Fewer dependencies, full design token control, smaller output |
| 3 | 1 | Vanilla JS over React/Vue | Calculators are simple forms — no need for reactivity framework |
| 4 | 1 | All 100 tools in v2 (expanded from 12 in v1) | "Quantity and speed wins" — 4-phase expansion |
| 5 | 1 | System font stack | Zero font loading latency, respects user's OS |
| 6 | 1 | tools.json as single data source | Drives sitemap, search, related tools, meta tags from one file |
| 7 | 1 | `{% extends %}` over `layout:` frontmatter | Nunjucks block inheritance requires extends, not Eleventy layout |
| 8 | 2 | Sidebar + header editorial layout | Matches reference mockup designs (design1-4.png) |
| 9 | 2 | Blue-white trust palette | Agent's pick — professional, trustworthy for financial tools |
| 10 | 3 | Mobile sidebar as slide-out drawer | Better UX than collapsing header on mobile |
| 11 | 3 | 3 breakpoints (1024/768/480) | Covers tablet landscape, tablet portrait, mobile |
| 12 | 4 | `html[data-theme]` for dark mode | CSS variable overrides, no separate stylesheet, no body class |
| 13 | 4 | Inline `<script>` in `<head>` for FOUC prevention | Must set theme before first paint |
| 14 | 4 | `prefers-color-scheme` as fallback only | localStorage takes priority for explicit user choice |
| 15 | 5 | JSON-LD WebApplication schema per tool | Boosts SERP appearance for calculator queries |
| 16 | 5 | Breadcrumb nav + BreadcrumbList schema | SEO hierarchy signal + UX navigation aid |
| 17 | 5 | Auto-generated related tools from same category | Internal linking multiplier, zero maintenance |
| 18 | SVG favicon with "F" lettermark | Lightweight, scales to any size, brand-consistent blue |
| 19 | 1 | Both FY 2025-26 and FY 2026-27 tax slabs | User requested side-by-side comparison |
| 20 | 1 | All states professional tax in salary tool | User requested comprehensive coverage |
| 21 | 1 | Cloudflare Pages for hosting | Free tier, global CDN, GitHub integration |
| 22 | 1 | Copilot drafts 200-300 word SEO content per tool | Content generated during development, refined later |
| 23 | 6 | Native `<details>`/`<summary>` for About FAQ | No JS needed, accessible by default |
| 24 | 6 | FAQPage JSON-LD schema on About page | Improves search visibility for FAQ queries |
| 25 | 6 | Hardcoded tool/category counts on About page | Simpler than dynamic; about page updates infrequently |
| 26 | 7 | Single generic OG image as default (og-default.png) | Per-tool images excluded from scope; `ogImage` frontmatter variable wired for future use |
| 27 | 7 | `summary_large_image` Twitter card type | Better social preview with large image vs small thumbnail |
| 28 | 7 | `lang="en-IN"` + hreflang en-IN/x-default | India-first content; no multilingual support planned |
| 29 | 7 | PWA manifest without service worker | App installability via manifest; full offline PWA deferred to Phase 7 |
| 30 | 7 | Dynamic robots meta tag via frontmatter | Allows 404 and future pages to set noindex without template changes |
| 31 | 7 | Meta descriptions 150-160 chars, titles ≤60 chars | Optimized for Google SERP display limits |
| 32 | 8 | CSS-only animation system (no JS libraries) | 6 @keyframes, Material decelerate easing, all durations 0.2-0.5s for speed moat |
| 33 | 8 | `prefers-reduced-motion` wraps entrance animations; hover transitions not wrapped | Entrance animations are page-level, hover effects are subtle enough to keep |
| 34 | 8 | Header glassmorphism with `backdrop-filter: blur(4px)` + `color-mix` | Reduced from 8px to 4px — lighter blur for performance on budget devices |
| 35 | 8 | Anton display font for logo only (self-hosted, 18KB woff2) | Ultra-black condensed brand feel; body stays on system font stack for speed |
| 36 | 8 | Brand logo: "FIGURETOOLS" all-caps, Anton, black+blue / white+blue | Maximum impact condensed logotype |
| 37 | 8 | No full glassmorphism — header-only blur | Frosted cards cause GPU jank on budget Indian phones |
| 38 | 9 | Design token scales (spacing, typography, easing) | Eliminate magic numbers; consistent spacing/font-size system |
| 39 | 9 | Material decelerate `cubic-bezier(0.22, 1, 0.36, 1)` as `--ease-out` | Calm editorial feel; bouncy spring conflicted with professional tone |
| 40 | 9 | Auto-calculate (300ms debounce) for 8 simple tools | Zero-friction UX; results appear as user types |
| 41 | 9 | Manual calculate kept for 4 complex tools | Many inputs + expensive computation; auto-calc would cause jank |
| 42 | 9 | ~~Conditional sidebar: hidden on tool pages~~ | ~~Tool pages need focused single-column layout~~ — **Reversed in v2.1**: left sidebar now visible on all pages for consistent navigation |
| 43 | 9 | ~~Single-column tool layout (680px calc, 860px page)~~ | ~~Reduces cognitive load; info moves below calculator~~ — **Revised in v2.1**: dual-sidebar layout (left nav 200px + main 720px + right sidebar 260px) uses whitespace productively |
| 54 | 12 | Dual-sidebar layout for tool pages | Left category nav + sticky right sidebar (About, Related Tools, formula quick-ref). Eliminates wasted whitespace on wide screens. Right sidebar collapses below content at ≤1024px. |
| 55 | 12 | `toolFormula` block for per-tool quick reference | Optional block; tools override to show formula and key thresholds in right sidebar (e.g., BMI cutoffs) |
| 44 | 9 | `--color-text-muted` contrast fix (#737b8b / #8293a7) | Original values failed WCAG AA; new values pass at 4.55:1+ |
| 45 | 10 | IntersectionObserver scroll-reveal for homepage | Progressive disclosure; graceful fallback |
| 46 | 10 | `scrollToResults()` fires only on first reveal | Prevents scroll jitter during auto-calc updates |
| 47 | 11 | 8 categories (added Math, DateTime, Business, Education, Converters) | 100 tools need finer grouping |
| 48 | 11 | `categories.json` as separate data file | Category metadata belongs in its own file |
| 49 | 11 | Subcategory grouping within categories | Large categories need sub-sections for scannability |
| 50 | 11 | Reusable `category-grid.njk` partial | DRY — single template handles subcategory + flat grids |
| 51 | 11 | Mega-menu navigation | Users discover any tool from any page in one click |
| 52 | 11 | Searchable tools directory at `/tools/` | Central hub for all 100 tools with client-side filter |
| 53 | 11 | FAQs on all 100 tools (3 Q&A each) | FAQPage JSON-LD boosts SERP presence consistently |
| 54 | 11 | Trending/badge system in tools.json | Highlights high-traffic calculators on homepage |
| 55 | 12 | No decorative emojis in UI | Text-only UI is more professional |
| 56 | 12 | Kept zodiac symbols and check marks as functional characters | These convey meaning, not decoration |
| 57 | 12 | Print stylesheet strips chrome | Clean printable calculator output |
| 58 | 12 | `restoreFromURL()` validates with parseFloat | Prevents NaN injection from URL parameters |
| 59 | 11 | Unit converter redirect from old URL | SEO continuity when converters became its own category |
| 60 | 11 | 7 custom Eleventy filters | Encapsulate data lookups in config |
| 61 | 13 | Calculate button always visible (auto-calc + manual coexist) | Users expect a clickable button; hiding it was confusing |
| 62 | 13 | 8 category accent color systems via `[data-category]` CSS | Visual differentiation per category (green finance, red health, etc.) |
| 63 | 13 | Inline SVG icons in categories.json using `currentColor` | Icons adapt to accent colors and dark/light mode; no icon library |
| 64 | 13 | Smart defaults via `applyDefaults()` pre-filling forms | Empty forms feel dead; pre-filled values show the tool working immediately |
| 65 | 13 | Custom CTA labels per tool (e.g., "Estimate Trip Cost") | Generic "Calculate" doesn't communicate what the tool does |
| 66 | 13 | Plain-language result summary sentences | Users want a human-readable takeaway, not just raw numbers |
| 67 | 14 | Kill right sidebar; move content to tabbed info bar | Sidebar wasted space and forced scrolling to see results |
| 68 | 14 | Side-by-side form + results (CSS grid `1fr 1fr`) | Results visible immediately without scrolling; full width utilization |
| 69 | 14 | Sticky results column | Results stay visible while filling longer forms |
| 70 | 14 | Results placeholder before first calculation | Empty results column looks broken; placeholder explains what to do |
| 71 | 14 | `scrollToResults()` → no-op (backward compat kept) | Results always visible; 100 existing calls kept working |
| 72 | 14 | `show("results")` auto-triggers `showResults()` | Single call reveals results; no extra function needed in tool scripts |
| 73 | 14 | Horizontal tab bar (Related Tools / About / Formula) | Former sidebar content on demand without persistent screen space |
| 74 | 14 | Footer "Company" → "Links" | No company entity behind the project |
| 75 | 14 | All feedback/support via GitHub issues only | No email; `github.com/saiuttejr/figuretools-feedback/issues` is sole channel |
| 76 | 15 | Hero section rewrite with trust-building copy | Old hero was generic; new copy emphasizes "100+ free calculators" and India focus |
| 77 | 15 | Trust bar below hero (100+ tools, free forever, no signup, India-first) | Social proof and value props visible immediately |
| 78 | 15 | Verified badge on tools with smart defaults | Signals pre-configured quality; shown via `data-has-defaults` attribute |
| 79 | 15 | Contextual sidebar — active category auto-expands on tool pages | Users see related tools without switching context |
| 80 | 15 | Contact form with Formspree integration | Real form submission without backend; replaces display-only placeholder |
| 81 | 15 | Category intro paragraphs via `longDescription` in categories.json | Context-setting copy above tool grids; improves SEO and user orientation |
| 82 | 15 | CSS split into 3 files (global/home/directory) | Homepage CSS (~330 lines) only loads on homepage; directory CSS (~60 lines) only on directory page |
| 83 | 15 | Conditional CSS loading via `{% block head %}` | Page-specific `<link>` tags avoid loading unused styles |
| 84 | 15 | Enhanced print styles for tool pages | Hide form/tabs, force-show results, handle amortization tables |
| 85 | 15 | Header backdrop-filter blur reduced 8px → 4px | Lighter blur for better performance on budget devices |
| 86 | 15 | Mega-menu subcategory labels (truncated) | Quick preview of available subcategories without expanding menu |
| 87 | 15 | "Browse All" nav link to tools directory | Direct access to searchable/filterable tool listing |
| 88 | 15 | Fieldset grouping for complex calculator inputs | Visual organization of related inputs (e.g., Settings + Semester Data in aggregate calc) |
| 89 | 15 | Footer simplified from 4 to 3 columns | Removed redundant column; cleaner layout |
| 90 | 15 | `showResults()` also reveals share bar | Single call handles both result display and share functionality |
| 91 | 15 | Result hierarchy with `.result-primary` / `.result-secondary` | Visual distinction between main result and supporting details |
| 92 | 16 | `getNum()` returns 0 instead of NaN | Prevents silent NaN propagation across all 100 tools; `validateNum()` still catches empty fields separately |
| 93 | 16 | All 100 tools migrated to `createCalculator` factory | Eliminates per-tool boilerplate inconsistency; centralises button click, Enter key, autoCalc, URL restore, defaults, share/reset |
| 94 | 16 | External search data in cacheable JS file | Removes ~37 KB inline JSON from every non-homepage HTML page; browser caches tool index across navigations |
| 95 | 16 | Tax config and PT rates as separate data files | Enables FY updates without editing calculator JS; single source of truth for tax slabs and state rates |
| 96 | 16 | Copy Results + Print buttons in share bar | Users need results beyond the page — for sharing with family, printing for records |
| 97 | 16 | Clipboard `.catch()` with user feedback | Clipboard API fails silently in iframes and non-HTTPS; user deserves failure feedback |
| 98 | 16 | Directory section auto-hiding on search | Empty section headings over empty grids looked broken; restore sections when search clears |
| 99 | 16 | WhatsApp URL >1500 chars falls back to base URL | Long param strings get truncated by WhatsApp; base URL is more useful than a broken link |
| 139 | 20 | De-emphasise 33 low-value commodity tools (noindex, hide from sitemap/search/directory) | Focus catalog on 67 decision-making tools; commodity tools still accessible via direct URL |
| 140 | 20 | Plausible Analytics over Google Analytics | Privacy-first, no cookie consent needed, lighter script, tagged-events variant |
| 141 | 20 | Embed mode via `?embed=1` with CSS-level chrome hiding | `html.is-embed` hides header/sidebar/footer before paint; third-party sites get clean tool UI |
| 142 | 20 | `embed.js` as standalone loader (no FT dependency) | Third-party embedding sites don't need our full stack |
| 143 | 20 | VS-mode (Compare) pattern for financial tools | Layer 2 decision-making: side-by-side scenario comparison |
| 144 | 20 | `initVsMode()` centralised in utils.js | Eliminates per-tool IIFE duplication for compare logic |
| 145 | 20 | Range sliders synced to text inputs via `initSliderSync()` | Tactile exploration of scenarios |
| 146 | 20 | `nextTools[]` cross-linking in tools.json | Connected decision journeys |
| 147 | 20 | IntersectionObserver for ad loading | No layout shift, no unfilled boxes |
| 148 | 20 | Ad loader gated on `adsenseApproved` flag | Zero impact until AdSense approval |
| 149 | 20 | `FT.track()` with 20-cap per session | Prevents Plausible event flooding |
| 150 | 20 | Embed event forwarding via `postMessage` | Analytics for embedding partners |
| 151 | 20 | Critical CSS expanded for FOUC prevention (~500 bytes) | Hide JS-toggled elements before async CSS loads |
| 152 | 20 | `media="print" onload` over `preload+onload` for async CSS | More reliable cross-browser async loading |
| 153 | 20 | SearchAction JSON-LD on homepage | Google sitelinks search box |
| 154 | 20 | `twitter:site` meta tag | Brand attribution in Twitter card previews |
| 155 | 20 | Ad refresh on vs-mode toggle with 30s cooldown | AdSense policy compliance |
---

## §13 — Risk Register

| # | Risk | Severity | Mitigation |
|---|------|----------|------------|
| 1 | Tax slab data becomes outdated | High | Extracted to `taxConfig.json` for easy annual update; add `lastUpdated` badges |
| 2 | ~~No unit tests yet~~ | ~~Medium~~ | Resolved — 170 tests (89 utils + 81 calculators) |
| 3 | ~~Domain not registered~~ | ~~Medium~~ | Resolved — figuretools.com registered |
| 4 | ~~No CSP headers~~ | ~~Low~~ | Resolved — `_headers` file with CSP, X-Frame-Options, Referrer-Policy, expanded for AdSense origins |
| 5 | ~~No analytics~~ | ~~Medium~~ | Resolved — Plausible Analytics active with 5 custom events |
| 6 | ~~Single CSS file may grow~~ | ~~Low~~ | Resolved — CSS split into 6 partials + 2 page-specific files (8 total) |
| 7 | OG image is a branded placeholder | Low | Replace with designed image before launch |

---

## §14 — Roadmap

### Phase 1: Foundation ✅ (Complete)
- 12 tools built with full calculation logic
- Homepage, 3 category pages, static pages
- XML sitemap, robots.txt, 404 page
- Git initialized with 3 commits

### Phase 2: UI/UX ✅ (Complete)
- Editorial design system with sidebar layout
- Bento homepage with trending tools
- Mobile/tablet responsive (3 breakpoints)
- Slide-out sidebar drawer with backdrop

### Phase 3: Dark Mode ✅ (Complete)
- CSS variable overrides for all tokens
- Sun/moon toggle with localStorage persistence
- FOUC prevention via inline script
- `prefers-color-scheme` auto-detection fallback

### Phase 4: SEO ✅ (Complete)
- JSON-LD schemas (Organization, WebApplication, BreadcrumbList, FAQPage)
- Breadcrumb navigation on all tool pages
- Related tools auto-generated
- Open Graph + Twitter Card meta
- Hreflang tags, PWA manifest, dynamic robots meta
- Meta descriptions 150-160 chars, titles ≤60 chars

### Phase 5: UI/UX Revamp ✅ (Complete)
- Design token scales, Material decelerate easing
- Auto-calculate on simple tools (300ms debounce)
- ~~Single-column tool layout, conditional sidebar~~ → replaced by dual-sidebar layout in v2.1
- IntersectionObserver scroll-reveal, theme transitions
- WCAG AA contrast fixes, accessible errors

### Phase 5b: Dual-Sidebar Layout ✅ (Complete)
- Left category-nav sidebar visible on all pages (was hidden on tool pages)
- Sticky right sidebar on tool pages: formula quick-ref, About card, Related Tools
- `.tool-layout` flex container (`.tool-main-col` + `.tool-right-sidebar`)
- New `toolFormula` Nunjucks block for per-tool quick reference
- Right sidebar collapses below content at ≤1024px
- BMI Calculator updated as reference implementation with formula + Indian cutoffs

### Phase 5c: Category Branding & Smart Defaults ✅ (Complete)
- 8 category accent color systems via `[data-category]` CSS selectors (light + dark)
- Inline SVG category icons using `currentColor`
- Calculate button always visible (auto-calc + manual coexist)
- Smart defaults with `applyDefaults()` pre-filling forms on load
- Custom CTA labels per tool (e.g., "Estimate Trip Cost")
- Plain-language result summary sentences on 98/100 tools

### Phase 5d: Layout Overhaul ✅ (Complete)
- Right sidebar killed; content moved to horizontal tabbed info bar
- Side-by-side form + results (CSS grid `1fr 1fr`), sticky results column
- Results placeholder before first calculation
- `scrollToResults()` made no-op; `show("results")` auto-reveals
- Main column expanded from 720px to 1100px
- Responsive: grid stacks at ≤1024px

### Phase 5e: Bug Fixes ✅ (Complete)
- Search icon overlap fixed (increased padding)
- Footer "Company" → "Links"
- Contact page email replaced with GitHub issues link

### Phase 5f: Product Audit UX Overhaul ✅ (Complete)
- Hero section rewrite with trust-building copy
- Trust bar with key stats below hero
- Verified badge on tools with smart defaults
- Contextual sidebar (active category auto-expands on tool pages)
- Contact form with Formspree integration
- Category intro paragraphs via `longDescription`
- CSS split into 3 files: global.css (~1800 lines), home.css (~330 lines), directory.css (~60 lines)
- Enhanced print styles (hide form/tabs, show results, amortization table support)
- Header blur reduced from 8px to 4px for performance
- Mega-menu subcategory labels
- "Browse All" nav link to tools directory
- Fieldset grouping for complex calculator inputs
- Footer simplified to 3 columns
- Results flash/timing fix (share bar reveals with results)

### Phase 6: 100-Tool Expansion ✅ (Complete)
- Phase 6a: Finance & Health expansion (+23 tools = 35)
- Phase 6b: Math, Business, Education, Converters (+47 tools = 82)
- Phase 6c: DateTime & final Utilities (+18 tools = 100)
- 8 categories with subcategory grouping
- Mega-menu navigation, tools directory
- `categories.json` + `category-grid.njk` partial
- FAQs populated on all 100 tools (300 Q&A pairs)
- Emoji removal for professional text-only UI
- Print stylesheet, URL parameter hardening

### Phase 7: Testing ✅ (Complete)
- 170 Vitest + jsdom unit tests (89 utils + 81 calculator formulas)
- Edge cases: zero inputs, missing elements, NaN handling, boundary values
- ESLint v9 flat config + Stylelint for code quality
- GitHub Actions CI (lint → build → verify → test) + Lighthouse CI on PRs

### Phase 7b: UX Audit & Improvement ✅ (Complete)
- Phase 1: 5 critical fixes (NaN guard, Enter key, mobile grid, winner a11y, reduced-motion)
- Phase 2: 6 navigation fixes (hero CTA, directory UX, mega-menu escape, sidebar focus, search debounce, section hiding)
- Phase 3: 100-tool createCalculator migration + keyboard tab nav + NPS hint
- Phase 4: External search data + externalized tax config & PT rates
- Phase 5: Copy Results + Print buttons + WhatsApp URL guard + clipboard error handling
- Quality audit: 2 issues found and fixed (clipboard catch, directory section hiding)

### Phase 7c: SEO, Performance & Discoverability Audit ✅ (Complete)
- `--color-text-muted` contrast re-fixed: `#5f6775` light (~5.2:1) / `#9ba8b9` dark (~5.1:1)
- `role="status"` on `#resultsContent` for screen reader result announcements
- Semantic `<article class="cat-card">` with `::after` overlay and `:has(:focus-visible)` + `@supports` fallback
- Header search zero-results message ("No tools found. Try a different term.")
- Directory search debounced at 300ms
- `Ctrl+K` / `/` keyboard shortcut to focus header search
- HTML minification via `html-minifier-terser` Eleventy transform
- CSS minification via `clean-css` level 2 post-build (~24% reduction, ~16.7 KB saved)
- Build script updated: `npm run build` = Eleventy + post-build minification
- 2 new devDependencies (`html-minifier-terser`, `clean-css`), total now 8

### Phase 8: Deploy 🚧 (Planned)
- Push to GitHub
- Connect Cloudflare Pages
- Configure custom domain + SSL
- Submit sitemap to Google Search Console

### Phase 8b: Decision-Brand Repositioning ✅ (Complete — v8.0.0)
- **Phase 0**: Strategic repositioning — 67 active tools, 33 de-emphasised (noindex, hidden from sitemap/search/directory)
- **Phase 1**: Tool catalog focus — `deemphasized` flag in tools.json, `nextTools[]` cross-linking for decision journeys
- **Phase 1.5**: Plausible Analytics — privacy-first event tracking, 5 custom events, 20-cap per session
- **Phase 2**: Embed mode (`?embed=1`), VS-mode compare, range slider sync, embed.js standalone loader, /embed/ docs
- **Phase 3A**: Ad loader (ad-loader.js, IntersectionObserver, gated on adsenseApproved)
- **Phase 3D**: FOUC fix (expanded critical.css, media="print" onload CSS loading)
- **Phase 3E**: SEO touches (SearchAction JSON-LD, CollectionPage, twitter:site, SW cache bump)
- **Phase 3B/C**: Blog engine + newsletter (built then removed per user decision — deferred)
- **Phase 4A-D**: Interpretation tiers (46 tools), slider sync (salary-calculator 4, home-loan-eligibility 8), WhatsApp share enrichment, seasonal urgency banners (3 tools), category in-grid ad slots, search icon fix, 7 new tests
- Build: 120 files, 473 tests across 17 files

### Phase 9: Growth (Future)
- Blog section for SEO content (scaffolding exists, can be re-added)
- Newsletter signup (code can be re-added from git history)
- Ad monetisation — flip `adsenseApproved: true` after AdSense approval
- Per-tool OG images
- Hindi/regional language support
- Full PWA offline support with service worker

---

## §15 — Known Issues

| # | Issue | Severity | Notes |
|---|-------|----------|-------|
| 1 | ~~No unit tests~~ | ~~Medium~~ | Resolved — 170 tests passing |
| 2 | ~~`favicon.ico` link in HTML but file doesn't exist~~ | ~~Low~~ | Resolved — using SVG favicon only, .ico link removed |
| 3 | Related tools section shows all same-category tools | Low | Consider limiting to 3-4 most relevant |
| 4 | ~~No `og:image` or `twitter:image`~~ | ~~Medium~~ | Resolved — og:image and twitter:image added with default fallback |
| 5 | ~~Contact page has no backend~~ | ~~Low~~ | Resolved — Formspree form integration added (replace `YOUR_FORM_ID` with actual ID) |
| 6 | OG default image is a solid-color placeholder | Low | Replace with designed branded image before launch |
| 7 | `--ease-spring` token defined but unused | Trivial | Keep for potential future use or remove in cleanup |
| 8 | ~~Formspree `YOUR_FORM_ID` placeholder still in contact.njk~~ | ~~Medium~~ | Resolved — Formspree removed, GitHub issues is sole contact method |
| 9 | ~~Scientific calculator used `new Function()` for expression eval~~ | ~~Critical~~ | Resolved — replaced with safe recursive descent parser (v7.2) |
| 10 | ~~XSS via innerHTML in bill-split, invoice, study-hours calculators~~ | ~~High~~ | Resolved — user strings now escaped via `escapeHtml()` (v7.2) |
| 11 | ~~No security headers for deployment~~ | ~~Medium~~ | Resolved — `_headers` file added with CSP, X-Frame-Options, etc. (v7.2) |
| 12 | ~~FOUC on slow connections (mega-menu, sidebar, mobile-menu-btn flash)~~ | ~~High~~ | Resolved — critical.css expanded with display:none rules for all JS-toggled elements; CSS loading switched to media="print" onload (v8.0) |
| 13 | Blog/newsletter planned but deferred | Low | Built in v8.0 then removed per user decision; can be re-added in future phase |

---

## §16 — Changelog

| Date | Version | Changes |
|------|---------|---------|
| 2026-04-27 | 8.1 | Phase 4A-D: Interpretation tiers on 46 tools, slider sync (salary-calculator 4, home-loan-eligibility 8), WhatsApp share enrichment (#resultSummary), seasonal urgency banners (3 tools), category in-grid ad slots, search icon fix (16px, stroke-width 2.5), 7 new tests. 120 files, 473 tests |
| 2026-04-26 | 8.0 | Decision-Brand Repositioning (Phases 0–3): 67 active / 33 de-emphasised tools, Plausible Analytics, embed mode, VS-mode compare, ad-loader.js (dormant), FOUC fix, SearchAction + CollectionPage schemas, twitter:site meta, nextTools cross-linking, 3 new Eleventy filters. Blog + newsletter built then removed. 120 files, 466 tests |
| 2026-04-23 | 7.3 | Editorial Tool-Page Reskin: 3-col → 2-col .tool-card, editorial river, formula promoted inline, sidebar auto-collapse, empty ad slots hidden, AdSense verification, contact rewrite, production fixes. 119 files, 453 tests |
| 2026-04-03 | 7.2 | Security Hardening: scientific calculator RCE fix (`new Function()` → safe recursive descent parser), XSS fixes in bill-split/invoice/study-hours calculators (`escapeHtml()`), `escapeHtml()` utility added to utils.js (~545 lines), Cloudflare `_headers` file (CSP, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy), ESLint config updated with `escapeHtml` global. 381 tests, 118 files |
| 2026-04-02 | 7.0 | SEO, Performance & Discoverability Audit: --color-text-muted re-fixed (#5f6775/#9ba8b9, ~5.2:1), role="status" on resultsContent, semantic article cat-cards with :has(:focus-visible) + @supports fallback, header search zero-results message, directory search 300ms debounce, Ctrl+K / slash search shortcut, HTML minification (html-minifier-terser transform), CSS minification (clean-css level 2, ~24% reduction). 8 devDependencies, 170 tests, 118 files |
| 2026-04-02 | 6.1 | Footer branding (Dev by Contra with GitHub/LinkedIn links), education tool result summary ID fixes (5 tools), CSS variable name fixes (3 tools), search icon + currency/unit icon mobile overlap fixes | 2026-04-01 | 5.0 | UX Audit v5.0.0: getNum NaN→0 guard, Enter key on all tools, 100-tool createCalculator migration, external search-data.js, taxConfig.json + ptRates.json data files, Copy Results + Print buttons, clipboard error handling, directory section auto-hiding, sidebar focus management, mega-menu Escape fix, keyboard tab nav, search debounce, mobile result grid fix, reduced-motion shake guard, winner a11y checkmark. 170 tests, 118 files, 0.45s build |
| 2026-04-01 | 4.0 | Engineering Foundation v4.0.0: Vitest + jsdom (170 tests), IIFE namespace (FT object), createCalculator factory (3 tools), CSS 5-partition split, 3-signature validateNum, auto-clear errors, button flash, GitHub Actions CI + Lighthouse, ESLint v9 + Stylelint, tool scaffolding CLI, formula module system |
| 2026-04-01 | 3.1 | Large-Screen Scaling: max-width 1440px containment, ultra-wide 1920px breakpoint, root font-size 14px on desktop (16px mobile), header 52px, density tuning, Formspree removed, GitHub issues primary contact || 2026-03-31 | 3.0 | Product Audit UX Overhaul: hero rewrite, trust bar, verified badge, contextual sidebar, contact form (Formspree), CSS split into 3 files (global/home/directory), mega-menu subcategory labels, Browse All nav link, fieldset grouping for complex tools, enhanced print styles, header blur 8px→4px, category intros via longDescription, footer simplified to 3 columns, results flash fix |
| 2026-03-31 | 2.1 | Dual-Sidebar Layout: left category nav visible on all pages, sticky right sidebar on tool pages (260px, About + Related Tools + formula quick-ref), `.tool-layout` flex container, `toolFormula` block, BMI calculator reference implementation, right sidebar collapses at ≤1024px |
| 2026-03-31 | 2.0 | 100-Tool Expansion: 100 tools across 8 categories, mega-menu, tools directory, subcategory grouping, categories.json, category-grid.njk partial, FAQs on all tools, emoji removal, print stylesheet, restoreFromURL hardening |
| 2026-03-31 | 1.3 | UI/UX Revamp: design tokens, auto-calculate (8 tools), single-column tool layout, conditional sidebar, scroll-reveal, theme transitions, result pop animations, WCAG AA contrast fix, accessible errors, mobile touch targets, dead CSS cleanup |
| 2026-03-31 | 1.2 | SEO Phase 2: og:image, twitter:image, hreflang, meta optimization, 404 enhancement, PWA manifest |
| 2026-03-31 | 1.1 | About page enhancement: stats row, methodology, team, FAQ with `<details>`, CTA block, FAQPage JSON-LD |
| 2026-03-31 | 1.0 | Initial Blueprint creation covering all 22 pages, 12 tools, design system, SEO, dark mode |
