# figuretools.com — Current State Snapshot

> **Last updated**: 2026-03-31
> **Version**: 3.0.0
> **Build output**: 117 files in ~0.8s

---

## Overview

figuretools.com is an India-first, SEO-driven static site offering **100 free online calculators and converters** across 8 categories. Built with Eleventy 3.1.5, vanilla CSS/JS, zero framework overhead. Features dark mode, responsive design (3 breakpoints), mega-menu navigation with subcategory labels, "Browse All" nav link, searchable tools directory, JSON-LD structured data, FAQ schema on all tools, auto-calculate with smart defaults, category-branded accent colors, side-by-side form+results layout, tabbed info bar, result summary sentences, enhanced print styles, and professional text-only UI (no emojis). Homepage includes trust bar. Tool pages show verified badge and contextual sidebar with related tools from same category. Contact via Formspree form + GitHub issues. CSS split into 3 files (global, home, directory) for optimal loading. Complex tools use fieldset grouping.

---

## Architecture

```
src/
├── _data/             # 3 JSON files (site.json, tools.json, categories.json)
├── templates/         # 2 layouts (base.njk, tool.njk) + 1 partial (category-grid.njk)
├── tools/             # 100 tool pages
├── css/               # 3 files (global.css ~1800 lines, home.css ~330 lines, directory.css ~60 lines)
├── js/                # 1 file (utils.js, ~330 lines)
├── static/            # 5 files (robots.txt, favicon.svg, og-default.png, manifest.json)
│   └── fonts/         # 1 font file (anton-regular.woff2, 18KB)
└── [pages]            # index, 8 category pages, tools directory, 5 static, sitemap, 404, redirect
```

| Metric | Value |
|--------|-------|
| Total pages | 117 |
| Tools | 100 (8 categories) |
| Categories | 8 (Finance, Health, Utility, Math, DateTime, Business, Education, Converters) |
| CSS files | 3 (global ~1800 lines, home ~330 lines, directory ~60 lines) |
| JS files | 1 (shared, ~330 lines) + 100 inline scripts |
| Font files | 1 (Anton Regular, 18KB woff2) |
| Dependencies | 2 devDependencies |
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
| `/contact/` | Feedback & Support (Formspree form + GitHub issues) |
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
| Unit tests | Not started |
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
| `src/css/global.css` | Shared design system (~1800 lines, light + dark tokens, 8 category accents, 3 breakpoints, animations, enhanced print, fieldset styles) |
| `src/css/home.css` | Homepage-only styles (~330 lines — hero, search, chips, trust bar, bento, trending, methodology, CTA, responsive) |
| `src/css/directory.css` | Directory-only styles (~60 lines — directory hero, controls, filters, section) |
| `src/js/utils.js` | Shared utilities (~330 lines — formatting, validation, auto-calc, defaults, tabs, sharing, URL restore) |
| `src/_data/tools.json` | 100 tool definitions (title, slug, category, keywords, faqs, subcategory, trending, badge, ctaLabel, defaults) |
| `src/_data/categories.json` | 8 category definitions (label, tagline, description, longDescription, subcategories, order, SVG icon) |
| `src/_data/site.json` | Site identity config (name, URL, description, image) |
