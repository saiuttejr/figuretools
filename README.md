# figuretools.com

**100 free tools for everyday calculations. Built for India.**

---

## What It Does

figuretools.com is a collection of **100 free online calculators and converters** across 8 categories, designed specifically for Indian users. No sign-up, no ads (yet), no bloat — just fast, accurate tools.

### Categories (100 tools)

| Category | Tools | Examples |
|----------|-------|----------|
| **Finance & Tax** | 23 | EMI, SIP, Income Tax, GST, EPF, PPF, Salary, Stamp Duty, NPS |
| **Health & Fitness** | 12 | BMI, BMR, TDEE, Calorie, Macro, Body Fat, Ideal Weight, Pace |
| **Math** | 12 | Scientific, Matrix, Standard Deviation, Probability, GCD/LCM |
| **Business** | 12 | Profit Margin, ROI, Break-Even, Invoice, Depreciation, Markup |
| **Daily Utilities** | 11 | Percentage, Age, Discount, Tip, Fuel Cost, Electricity Bill, Paint |
| **Date & Time** | 10 | Date Difference, Time Zone, Work Days, Unix Timestamp, Countdown |
| **Education** | 10 | CGPA, GPA, Grade, Marks Percentage, Scholarship Eligibility |
| **Converters** | 10 | Area, Length, Weight, Temperature, Speed, Volume, Angle, Energy |

### Key Features
- **Side-by-side form + results** — 2-column grid layout; results visible without scrolling
- **Category branding** — 8 accent color systems (green finance, red health, etc.) with SVG icons
- **Smart defaults** — forms pre-filled with sensible values; auto-calculates on load
- **Custom CTA labels** — each tool has a unique button (e.g., "Estimate Trip Cost")
- **Result summaries** — plain-language sentences alongside numeric results
- **Auto-calculate** — simple tools compute results as you type (300ms debounce)
- **Dark mode** — system-preference detection + manual toggle
- **Mega-menu navigation** — browse all 8 categories with tool counts and subcategory labels
- **"Browse All" nav link** — direct access to full tools directory from any page
- **Tabbed info bar** — Related Tools, About, and Formula in horizontal tabs below calculator
- **Tools directory** — searchable, filterable listing of all 100 tools
- **Trust bar** — homepage indicators (100+ tools, FY 2025-26, no sign-up, made for India)
- **Verified badge** — "Runs in your browser · Updated {date}" on every tool page
- **Contextual sidebar** — shows related tools from same category on tool pages
- **Contact** — GitHub issues for feedback and bug reports
- **CSS splitting** — page-specific stylesheets (home.css, directory.css) for faster tool page loads
- **Input grouping** — complex tools use `<fieldset>` with `<legend>` for logical input sections
- **Mobile-first** — 48px touch targets, responsive at 6 breakpoints (including 481–768px mid-range tablets)
- WCAG 2.1 AA accessible — z-index token system, `role="alert"` errors, `role="status"` results, `aria-live` regions, `aria-pressed` toggles, keyboard mega-menu (arrow keys), focus-visible, reduced-motion support, proper tab ARIA, semantic `<article>` cards with `:has()` focus forwarding
- **Shareable results** — pre-filled URL sharing (WhatsApp, clipboard)
- **FAQ schema** — structured FAQ data on every tool for Google rich results
- **Print styles** — clean print output with navigation stripped, results forced visible

---

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| [Eleventy](https://www.11ty.dev/) 3.1.5 | Static site generator |
| Nunjucks | Templating (3-level inheritance: base → tool → page) |
| Vanilla CSS | Design system with custom properties, 5 partials via `@import` + 2 page-specific files, 7 z-index tokens |
| Vanilla JavaScript | Calculator logic (100 inline scripts + shared utils ~545 lines, IIFE-namespaced `FT` object, rAF cancellation, double-init guard) |
| [Vitest](https://vitest.dev/) 3.x + jsdom | 381 unit tests (utils, calculator formulas, data schemas, Eleventy filters, 43 extracted formula modules) |
| [ESLint](https://eslint.org/) 9.x | JS linting (flat config) |
| [Stylelint](https://stylelint.io/) 17.x | CSS linting (stylelint-config-standard) |
| [Anton](https://fonts.google.com/specimen/Anton) | Display font (logo only, self-hosted, 18KB) |
| [html-minifier-terser](https://github.com/terser/html-minifier-terser) | HTML + inline JS/CSS minification (Eleventy transform) |
| [clean-css](https://github.com/clean-css/clean-css) | CSS minification (post-build, level 2, ~24% size reduction) |
| GitHub Actions | CI pipeline (lint → build → verify → test + Lighthouse on PRs) |

**Zero production dependencies.** Eight devDependencies (`@11ty/eleventy`, `vitest`, `jsdom`, `eslint`, `stylelint`, `stylelint-config-standard`, `html-minifier-terser`, `clean-css`).

---

## Project Structure

```
src/
├── _data/            # tools.json (100 tools), categories.json (SVG icons), site.json,
│                     # taxConfig.json (income tax slabs), ptRates.json (professional tax)
├── templates/        # base.njk, tool.njk (2-col grid + tabbed info), partials/
│   └── formulas/     # 10 reusable formula HTML modules (auto-included via toolData.formulaModule)
├── tools/            # 100 calculator/converter .njk pages (all use FT.createCalculator factory)
├── css/
│   ├── global.css    # @import hub for 5 partials
│   ├── partials/     # _variables.css, _base.css, _layout.css, _components.css, _responsive.css
│                     # (~260L + ~150L + ~215L + ~1020L + ~200L) — z-index tokens, disabled states, overflow handling
│   ├── home.css      # Homepage-only styles (~400 lines)
│   └── directory.css # Directory-only styles (~80 lines)
├── js/
│   ├── utils.js      # Shared utilities (~545 lines — IIFE namespace, FT object, createCalculator factory)
│   ├── search-data.njk  # Generates /js/search-data.js (cacheable tool index)
│   └── formulas/     # 43 extracted pure-function formula modules (testable outside browser)
│       ├── finance/  # 19 modules (emi, sip, compound-interest, income-tax, gst, fd, rd, ppf, ...)
│       ├── health/   # 9 modules (bmi, bmr, tdee, body-fat, ideal-weight, heart-rate, macros, ...)
│       ├── business/ # 10 modules (break-even, commission, depreciation, markup, profit-margin, ...)
│       └── converters/ # 5 modules (temperature, length, weight, area, number-system)
├── static/           # robots.txt, favicon.svg, og-default.png, manifest.json
│   └── fonts/        # anton-regular.woff2 (18KB)
└── [pages]           # index, 8 category pages, tools directory, about, contact, privacy, terms, sitemap, 404

tests/                # vitest + jsdom — 381 tests across 16 test files
├── utils.test.js     # 89 tests — shared utility functions
├── calculators.test.js # 81 tests — 10 flagship calculator formulas
├── data/             # 28 tests — schema validation (tools.json, categories.json, taxConfig.json)
├── formulas/         # 165 tests — extracted formula modules
│   ├── finance/      # 7 test files (emi, sip, compound-interest, income-tax, gst, misc, investment)
│   ├── health/       # 1 test file (bmi, bmr, tdee, body-fat, ideal-weight, heart-rate, macros, protein, water)
│   ├── business/     # 1 test file (break-even, commission, depreciation, markup, profit-margin, ...)
│   └── converters/   # 1 test file (temperature, length, weight, area, number-system)
└── filters/          # 18 tests — Eleventy custom filter validation
scripts/              # new-tool.js — scaffolding CLI (npm run new-tool <slug> <category>)
#                     # minify-assets.js — post-build CSS minification (clean-css level 2)
.github/workflows/    # ci.yml — lint → build → verify → test + Lighthouse on PRs
```

---

## Getting Started

```bash
# Clone
git clone <repo-url>
cd toolsz

# Install
npm install

# Develop (live reload)
npm run dev

# Build (with HTML + CSS minification)
npm run build
# → outputs 118 files to _site/ in ~3s (includes post-build CSS minification)

# Test (381 unit tests)
npm test

# Test with coverage
npm run test:coverage

# Lint (JS + CSS)
npm run lint

# Full CI pipeline (lint → build → test)
npm run ci

# Scaffold a new tool
npm run new-tool <slug> <category>
# e.g. npm run new-tool compound-annual-growth finance
# → Creates .njk template, tools.json entry, and formula placeholder
```

---

## Features

- 100 tools with full calculation logic, SEO content, and FAQ schema
- 8 category pages with subcategory grouping (Finance, Health, Business)
- Searchable tools directory with category filtering, match count, and empty state
- Mega-menu navigation with tool counts, subcategory labels, arrow-key keyboard nav, and Escape key focus return
- "Browse All" nav link + homepage hero chip for direct directory access
- `Ctrl+K` / `/` keyboard shortcut to focus header search from anywhere
- Header search zero-results message ("No tools found. Try a different term.")
- Directory search debounced (300ms) to prevent jank on slower devices
- Tabbed info bar (Related Tools / About / Formula) with full ARIA wiring (role="tab", aria-controls, aria-labelledby)
- Trust bar on homepage (100+ tools, FY 2025-26, no sign-up, made for India)
- Verified badge on tool pages ("Runs in your browser · Updated {date}")
- Contextual sidebar — related tools from same category on tool pages
- Contact via GitHub issues for feedback
- CSS splitting — homepage-only and directory-only styles in separate files
- Z-index token system (7 semantic layers — skip-link through sidebar-backdrop)
- Disabled state styling for inactive form controls
- Body text link underlines for WCAG 1.4.1 compliance
- Browser back/forward URL state restore for calculators
- Input grouping with `<fieldset>` for complex tools (aggregate, GPA, grade calculators)
- 8 category accent color systems with SVG icons
- Smart defaults with auto-calculate on page load
- Enter key triggers calculation on all tools
- Custom CTA labels and result summary sentences
- Side-by-side form + results layout (CSS grid, sticky results column)
- Dark mode with system preference detection and manual toggle
- CSS animations with `prefers-reduced-motion` support
- Header glassmorphism (backdrop-filter blur, reduced to 4px for performance)
- Anton display font for FIGURETOOLS brand logo
- Mobile-first responsive design (5 breakpoints: 1920px, 1440px, 1024px, 768px, 480px)
- JSON-LD structured data (Organization, WebApplication, BreadcrumbList, FAQPage)
- Open Graph + Twitter Card on all pages
- Hreflang tags (en-IN, x-default) for locale targeting
- XML sitemap (114 URLs), robots.txt, canonical URLs
- PWA manifest with theme color
- Print stylesheet with form hiding, results forcing, details expansion (Print button in share bar)
- Copy Results button (copies result text to clipboard)
- WhatsApp share URL length guard (falls back to base URL when >1500 chars)
- External cacheable search data (/js/search-data.js) instead of inline JSON
- Externalized tax config (taxConfig.json) and professional tax rates (ptRates.json)
- Mobile sidebar with scroll lock, focus management, and Escape key support
- Sub-50KB page weight, ~3s build time for 118 pages (with HTML + CSS minification)
- HTML minification via html-minifier-terser (collapseWhitespace, removeComments, minifyJS, minifyCSS)
- CSS minification via clean-css level 2 (~24% size reduction, ~16.7 KB saved)
- 381 unit tests (vitest + jsdom) covering shared utils, 10 flagship calculators, 43 extracted formula modules, 3 data schema validators, and Eleventy filter logic
- ESLint v9 flat config + Stylelint for code quality
- GitHub Actions CI (lint → build → verify → test) with Lighthouse CI on PRs
- Tool scaffolding CLI (`npm run new-tool`) generates .njk, tools.json entry, and formula module
- IIFE-namespaced JS (`FT` object) with `createCalculator` factory (all 100 tools migrated) and backward-compatible global aliases
- CSS split into 5 partials via `@import` (_variables, _base, _layout, _components, _responsive)
- Keyboard arrow/Home/End navigation for info bar tabs
- Semantic `<article>` cards in category grids with full-card clickability via `::after` pseudo-element and `:has(:focus-visible)` with `@supports` fallback
- Formula module system — 10 reusable HTML formula panels auto-included via `{% include %}`
- Extracted formula library — 43 pure-function JS modules in `src/js/formulas/` (finance/19, health/9, business/10, converters/5) for testable, importable calculation logic

---

## Documentation

Internal project documentation lives in `context/`:

| Document | Purpose |
|----------|---------|
| `context/PROJECT_BLUEPRINT.md` | Complete source of truth |
| `context/current/APP_STATE.md` | Current state snapshot |
| `context/current/DECISIONS.md` | Active architectural decisions |
| `context/logs/project_discussion_diary.md` | Session-by-session history |

---

## Author

Built by the figuretools.com team.
