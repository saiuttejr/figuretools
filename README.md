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
| Nunjucks | Templating |
| Vanilla CSS | Design system with custom properties, split into 3 files (~1800 + 330 + 60 lines) |
| Vanilla JavaScript | Calculator logic (100 inline scripts + shared utils ~330 lines) |
| [Anton](https://fonts.google.com/specimen/Anton) | Display font (logo only, self-hosted, 18KB) |

**Zero production dependencies.** Two devDependencies (`@11ty/eleventy`, `vitest`).

---

## Project Structure

```
src/
├── _data/            # tools.json (100 tools, ctaLabel, defaults), categories.json (SVG icons, longDescription), site.json
├── templates/        # base.njk, tool.njk (2-col grid + tabbed info), partials/category-grid.njk
├── tools/            # 100 calculator/converter pages
├── css/              # global.css (~1800 lines), home.css (homepage-only), directory.css (directory-only)
├── js/               # utils.js (~330 lines, shared formatting/validation/auto-calc/tabs/defaults)
├── static/           # robots.txt, favicon.svg, og-default.png, manifest.json
│   └── fonts/        # anton-regular.woff2 (18KB)
└── [pages]           # index, 8 category pages, tools directory, about, contact, privacy, terms, sitemap, 404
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
# → outputs 117 files to _site/ in ~0.8s
```

---

## Features

- 100 tools with full calculation logic, SEO content, and FAQ schema
- 8 category pages with subcategory grouping (Finance, Health, Business)
- Searchable tools directory with category filtering
- Mega-menu navigation with tool counts and subcategory labels per category
- "Browse All" nav link for direct directory access
- Tabbed info bar (Related Tools / About / Formula) replacing right sidebar
- Trust bar on homepage (100+ tools, FY 2025-26, no sign-up, made for India)
- Verified badge on tool pages ("Runs in your browser · Updated {date}")
- Contextual sidebar — related tools from same category on tool pages
- Contact form (Formspree) + GitHub issues for feedback
- CSS splitting — homepage-only and directory-only styles in separate files
- Input grouping with `<fieldset>` for complex tools (aggregate, GPA, grade calculators)
- 8 category accent color systems with SVG icons
- Smart defaults with auto-calculate on page load
- Custom CTA labels and result summary sentences
- Side-by-side form + results layout (CSS grid, sticky results column)
- Dark mode with system preference detection and manual toggle
- CSS animations with `prefers-reduced-motion` support
- Header glassmorphism (backdrop-filter blur, reduced to 4px for performance)
- Anton display font for FIGURETOOLS brand logo
- Mobile-first responsive design (3 breakpoints: 1024px, 768px, 480px)
- JSON-LD structured data (Organization, WebApplication, BreadcrumbList, FAQPage)
- Open Graph + Twitter Card on all pages
- Hreflang tags (en-IN, x-default) for locale targeting
- XML sitemap (114 URLs), robots.txt, canonical URLs
- PWA manifest with theme color
- Print stylesheet with form hiding, results forcing, details expansion
- Sub-50KB page weight, ~0.8s build time for 117 pages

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
