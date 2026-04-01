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
- **Contact form** — Formspree-powered feedback form + GitHub issues
- **CSS splitting** — page-specific stylesheets (home.css, directory.css) for faster tool page loads
- **Input grouping** — complex tools use `<fieldset>` with `<legend>` for logical input sections
- **Mobile-first** — 48px touch targets, responsive at 3 breakpoints
- **Accessible** — `role="alert"` errors, `aria-live` results, keyboard focus-visible, reduced-motion support
- **Shareable results** — pre-filled URL sharing (WhatsApp, clipboard)
- **FAQ schema** — structured FAQ data on every tool for Google rich results
- **Print styles** — clean print output with navigation stripped, results forced visible

---

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| [Eleventy](https://www.11ty.dev/) 3.1.5 | Static site generator |
| Nunjucks | Templating (3-level inheritance: base → tool → page) |
| Vanilla CSS | Design system with custom properties, 5 partials via `@import` + 2 page-specific files |
| Vanilla JavaScript | Calculator logic (100 inline scripts + shared utils ~530 lines, IIFE-namespaced `FT` object) |
| [Vitest](https://vitest.dev/) 3.x + jsdom | 170 unit tests (utils + 10 flagship calculator formulas) |
| [ESLint](https://eslint.org/) 9.x | JS linting (flat config) |
| [Stylelint](https://stylelint.io/) 17.x | CSS linting (stylelint-config-standard) |
| [Anton](https://fonts.google.com/specimen/Anton) | Display font (logo only, self-hosted, 18KB) |
| GitHub Actions | CI pipeline (lint → build → verify → test + Lighthouse on PRs) |

**Zero production dependencies.** Six devDependencies (`@11ty/eleventy`, `vitest`, `jsdom`, `eslint`, `stylelint`, `stylelint-config-standard`).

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
│   ├── home.css      # Homepage-only styles (~400 lines)
│   └── directory.css # Directory-only styles (~80 lines)
├── js/               # utils.js (~530 lines — IIFE namespace, FT object, createCalculator factory)
│                     # search-data.njk → generates /js/search-data.js (cacheable tool index)
├── static/           # robots.txt, favicon.svg, og-default.png, manifest.json
│   └── fonts/        # anton-regular.woff2 (18KB)
└── [pages]           # index, 8 category pages, tools directory, about, contact, privacy, terms, sitemap, 404

tests/                # vitest + jsdom (utils.test.js, calculators.test.js — 170 tests)
scripts/              # new-tool.js — scaffolding CLI (npm run new-tool <slug> <category>)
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

# Build
npm run build
# → outputs 118 files to _site/ in ~0.5s

# Test (170 unit tests)
npm test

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
- Mega-menu navigation with tool counts, subcategory labels, and Escape key focus return
- "Browse All" nav link + homepage hero chip for direct directory access
- Tabbed info bar (Related Tools / About / Formula) replacing right sidebar
- Trust bar on homepage (100+ tools, FY 2025-26, no sign-up, made for India)
- Verified badge on tool pages ("Runs in your browser · Updated {date}")
- Contextual sidebar — related tools from same category on tool pages
- Contact via GitHub issues for feedback
- CSS splitting — homepage-only and directory-only styles in separate files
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
- Sub-50KB page weight, ~0.5s build time for 118 pages
- 170 unit tests (vitest + jsdom) covering shared utils and 10 flagship calculator formulas
- ESLint v9 flat config + Stylelint for code quality
- GitHub Actions CI (lint → build → verify → test) with Lighthouse CI on PRs
- Tool scaffolding CLI (`npm run new-tool`) generates .njk, tools.json entry, and formula module
- IIFE-namespaced JS (`FT` object) with `createCalculator` factory (all 100 tools migrated) and backward-compatible global aliases
- CSS split into 5 partials via `@import` (_variables, _base, _layout, _components, _responsive)
- Keyboard arrow/Home/End navigation for info bar tabs
- Formula module system — 10 reusable HTML formula panels auto-included via `{% include %}`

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
