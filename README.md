# figuretools.com

**Fast, free tools for everyday calculations. Built for India.**

---

## What It Does

figuretools.com is a collection of 12 free online calculators and converters designed specifically for Indian users. No sign-up, no ads (yet), no bloat — just fast, accurate tools.

### Finance Tools (7)
- **EMI Calculator** — Home, car, and personal loan EMI with amortization schedule
- **SIP Calculator** — Mutual fund SIP returns with optional yearly step-up
- **GST Calculator** — Add or remove GST at 5%, 12%, 18%, 28% with CGST/SGST split
- **EPF Calculator** — Provident Fund maturity with year-wise compounding
- **Income Tax Calculator** — Old vs New regime comparison for FY 2025-26 & 2026-27
- **HRA Calculator** — HRA exemption using the min-of-three rule (metro/non-metro)
- **Salary Calculator** — CTC to in-hand breakdown with PF, HRA, professional tax (all states)

### Health Tools (1)
- **BMI Calculator** — Body Mass Index with Indian-adjusted cutoffs

### Utility Tools (4)
- **Percentage Calculator** — X% of Y, what % X is of Y, percentage change
- **Age Calculator** — Exact age in years/months/days with zodiac sign
- **Discount Calculator** — Final price after discount with savings
- **Unit Converter** — Length, weight, temperature, data units

---

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| [Eleventy](https://www.11ty.dev/) 3.1.5 | Static site generator |
| Nunjucks | Templating |
| Vanilla CSS | Design system with custom properties + animations |
| Vanilla JavaScript | Calculator logic |
| [Anton](https://fonts.google.com/specimen/Anton) | Display font (logo only, self-hosted, 18KB) |

**Zero production dependencies.** Two devDependencies (`@11ty/eleventy`, `vitest`).

---

## Project Structure

```
src/
├── _data/          # tools.json (12 tools), site.json
├── templates/      # base.njk, tool.njk
├── tools/          # 12 calculator pages
├── css/            # global.css (~1600 lines)
├── js/             # utils.js (shared formatting/validation)
├── static/         # robots.txt, favicon.svg, og-default.png, manifest.json
│   └── fonts/      # anton-regular.woff2 (18KB)
└── [pages]         # index, finance, health, utility, about, contact, privacy, terms, sitemap, 404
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
# → outputs 22 files to _site/
```

---

## Features

- 12 tools with full calculation logic and inline SEO content
- Dark mode with system preference detection and manual toggle
- CSS animations: entrance fades, card hover lift, button interactions, results reveal, micro-interactions
- `prefers-reduced-motion` accessible — all animations disabled for users who prefer reduced motion
- Header glassmorphism (backdrop-filter blur)
- Anton display font for FIGURETOOLS brand logo
- Premium UI touches: hero gradient glow, accent borders, elevated calculator card
- Mobile-first responsive design (3 breakpoints)
- JSON-LD structured data (Organization, WebApplication, BreadcrumbList, FAQPage)
- Open Graph images and Twitter Card (summary_large_image) on all pages
- Hreflang tags (en-IN, x-default) for locale targeting
- Enhanced About page with stats, methodology, team, FAQ, CTA
- Enhanced 404 page with popular tool links and category navigation
- XML sitemap, robots.txt, canonical URLs, Open Graph tags
- PWA manifest with theme color
- Meta descriptions (150-160 chars) and titles (≤60 chars) optimized for Google SERP
- Skip-to-content accessibility link, aria-live on results
- Sub-50KB page weight, ~0.47s build time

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
