# figuretools.com — Discussion Diary

> Tracks all sessions, decisions, and evolution of the project.
> This file is the living record. Always append — never overwrite history.

---

## Session 1 — Project Foundation (2026-03-30)

### Context
User shared two project documents (`pitchdoc.md`, `Ideadraft.txt`) describing an India-first utility tools platform called figuretools.com. Technical analysis was requested.

### Decisions Made
- D#1: Eleventy + Nunjucks over Next.js/Astro (static-only, zero framework)
- D#2: Vanilla CSS with custom properties (no Tailwind)
- D#3: Vanilla JS (no React/Vue)
- D#4: All 12 tools in v1 — user said "quantity and speed wins"
- D#5: System font stack
- D#6: `tools.json` as single data source
- D#19: Both FY 2025-26 and FY 2026-27 tax slabs
- D#20: All states professional tax
- D#21: Cloudflare Pages for hosting
- D#22: AI-drafted SEO content per tool

User also decided: placeholder domain (not registered), GitHub for source control, agent picks brand colours, Copilot drafts content.

### Changes Implemented
- Scaffolded full Eleventy project: `eleventy.config.js`, `package.json`, `src/` folder structure
- Created `src/_data/tools.json` with 12 tool definitions
- Created `src/_data/site.json` with site identity
- Built all 12 tool pages in `src/tools/` with full calculation logic + 200-300 word SEO content
- Created `src/templates/base.njk` and `src/templates/tool.njk`
- Created `src/css/global.css` design system
- Created `src/js/utils.js` shared utilities
- Created homepage (`src/index.njk`), category pages, static pages, sitemap, 404, robots.txt
- Git init + first commit

### Bug Found & Fixed
- **Nunjucks block inheritance bug**: `layout: tool.njk` frontmatter uses Eleventy's `{{ content }}` injection, not Nunjucks `{% block %}` inheritance. Fixed by replacing `layout:` with `{% extends %}` in all 12 tool files + homepage.
- **Empty category label**: Added `categoryLabels` lookup dict in `tool.njk`.

### Files Modified
- All files in `src/` created from scratch
- `eleventy.config.js`, `package.json`, `.gitignore`

### Git
- Commit `e72578e`: "Initial commit: 12 tools, category pages, static pages, sitemap, 404"

---

## Session 2 — UI/UX Revamp (2026-03-30)

### Context
User shared 4 UI mockup images (`design1-4.png`) requesting a complete visual overhaul to match the editorial, sidebar-based design shown in the mockups.

### Decisions Made
- D#8: Sidebar + header editorial layout (matching mockups)
- D#9: Blue-white trust palette (`#1a56db` primary)

### Changes Implemented
- Complete rewrite of `src/css/global.css`: sidebar layout, header with nav pills + pill search bar, bento homepage grid, trending tool cards, methodology section, 2-column tool pages, editorial typography
- Updated `src/templates/base.njk`: added sidebar with toolbox section/trending links/explore button/footer, main-nav with active states, live search dropdown
- Updated `src/index.njk`: "Accuracy, *Defined.*" hero, bento grid, trending tools section
- Updated category pages with `cat-hero` + `cat-grid` layouts

### Files Modified
- `src/css/global.css` (full rewrite)
- `src/templates/base.njk` (sidebar + header restructure)
- `src/index.njk` (homepage redesign)
- `src/finance.njk`, `src/health.njk`, `src/utility.njk` (category page redesign)

### Git
- Commit `78d3139`: "UI/UX revamp: sidebar layout, bento homepage, editorial design system"

---

## Session 3 — Mobile/Tablet Responsive (2026-03-30)

### Context
After the UI revamp, the site was not responsive for mobile and tablet viewports.

### Decisions Made
- D#10: Mobile sidebar as slide-out drawer with backdrop overlay
- D#11: 3 responsive breakpoints (1024px, 768px, 480px)

### Changes Implemented
- Added 3 `@media` breakpoint blocks to `global.css`
- Sidebar becomes fixed-position drawer on ≤768px with slide animation
- Added backdrop overlay (`sidebar-backdrop`) with click-to-close
- Added hamburger button (`mobile-menu-btn`) visible on ≤768px
- Added `sidebar-mobile-nav` for nav links inside sidebar on mobile
- Added mobile menu toggle JS with `body` scroll lock
- Adjusted grid layouts, font sizes, padding for all breakpoints

### Files Modified
- `src/css/global.css` (responsive sections)
- `src/templates/base.njk` (hamburger button, backdrop, mobile nav, toggle JS)

### Git
- Commit `9c64a95`: "Mobile/tablet responsive: sidebar drawer, backdrop, mobile nav, touch-friendly sizing"

---

## Session 4 — Dark Mode (2026-03-31)

### Context
User requested dark mode. An analysis subagent audited the codebase and found 92% CSS variable adoption with 7 hardcoded colour instances blocking full dark mode support.

### Decisions Made
- D#12: `html[data-theme="dark"]` attribute approach
- D#13: Inline `<script>` in `<head>` for FOUC prevention
- D#14: localStorage for theme persistence, `prefers-color-scheme` as fallback

### Changes Implemented
- **Phase 1**: Added 10 new CSS variables to `:root` (`--color-on-primary`, `--color-formula-bg/text`, `--color-primary-shadow`, `--color-overlay`, `--color-gauge-*`). Converted all 7 hardcoded colour instances to use variables.
- **Phase 2**: Added `html[data-theme="dark"]` block overriding all `--color-*` tokens with slate-blue dark palette. Added `color-scheme: dark/light`.
- **Phase 3**: Added theme toggle button CSS (`.theme-toggle`, sun/moon icon show/hide rules).
- **Phase 4**: Added flash-prevention inline `<script>` in `<head>` of `base.njk`. Added sun/moon SVG toggle button in header. Added toggle click handler with localStorage persistence.

### Files Modified
- `src/css/global.css` (10 new vars, 7 hardcoded→var conversions, dark mode block, toggle CSS)
- `src/templates/base.njk` (flash-prevention script, toggle button, toggle JS)

### Risks / Open Questions
- Dark mode not yet tested on all 12 tool pages for contrast issues

---

## Session 5 — SEO Optimisation (2026-03-31)

### Context
User requested SEO optimisation. An analysis subagent audited the entire codebase and identified: JSON-LD missing, no breadcrumbs, no related tools, missing meta tags (og:locale, author, favicon), no skip-to-content link, no aria-live on dynamic results.

### Decisions Made
- D#15: JSON-LD `WebApplication` schema per tool page
- D#16: Breadcrumb nav + `BreadcrumbList` schema
- D#17: Auto-generated related tools from same category
- D#18: SVG favicon with "Z" lettermark

### Changes Implemented
- Added `Organization` JSON-LD schema to `base.njk` (global)
- Added `WebApplication` + `BreadcrumbList` JSON-LD schemas to `tool.njk` (per tool)
- Added visual breadcrumb nav (`<nav class="breadcrumb">`) with CSS styling
- Added related tools sidebar card (auto-generated from tools in same category)
- Added `og:locale` (`en_IN`), `meta author`, favicon links, `seoSchema` block
- Added skip-to-content link (`<a href="#main-content" class="sr-only-focusable">`)
- Added `id="main-content"` to `<main>` element
- Added `aria-live="polite"` to results container
- Created `src/static/favicon.svg` (blue rounded-rect with "Z")
- Added breadcrumb CSS and skip-link CSS to `global.css`

### Files Modified
- `src/templates/base.njk` (meta tags, Organization schema, seoSchema block, favicon, skip-link, main id)
- `src/templates/tool.njk` (WebApplication + BreadcrumbList schemas, breadcrumb nav, related tools, aria-live)
- `src/css/global.css` (breadcrumb + skip-link styles)
- `src/static/favicon.svg` (new file)

### Risks / Open Questions
- No `og:image` or `twitter:image` yet — social shares lack visual preview
- `favicon.ico` link in HTML but .ico file doesn't exist (SVG is primary)
- Contact form has no backend

---

## Session 5 (continued) — Documentation (2026-03-31)

### Context
User provided a PROJECT_DOCUMENTATION_BLUEPRINT.md and requested full project documentation following the 6-layer system.

### Changes Implemented
- Created `context/PROJECT_BLUEPRINT.md` (Layer 1 — Master Blueprint, all 16 sections)
- Created `context/current/APP_STATE.md` (Layer 2 — Current State Snapshot)
- Created `context/current/DECISIONS.md` (Layer 3 — Active Decisions, 22 decisions)
- Created `context/logs/project_discussion_diary.md` (Layer 4 — this file)
- Created `README.md` (Layer 5 — Public-facing)
- Created `CHANGELOG.md` (Layer 6 — Release history)
- Created `deprecated/` folder structure

### Files Modified
- `context/PROJECT_BLUEPRINT.md` (new)
- `context/current/APP_STATE.md` (new)
- `context/current/DECISIONS.md` (new)
- `context/logs/project_discussion_diary.md` (new)
- `README.md` (new)
- `CHANGELOG.md` (new)

---

## Session 6 — About Page Enhancement (2026-03-31)

### Context
User requested planning and implementation of an enhanced about page. The existing about page had 4 basic sections (intro, why we built this, what makes us different, contact). User selected 5 new sections: Team/Founder info, Tool stats, Methodology, FAQ, and Contact CTA.

### Decisions Made
- D#23: Native `<details>`/`<summary>` for FAQ — no JavaScript, accessible by default
- D#24: FAQPage JSON-LD structured data on about page for search visibility
- D#25: Hardcoded tool/category counts (12 tools, 3 categories) rather than dynamic from `tools.json`

### Changes Implemented
- **Stats row**: 3-card flex row showing "12 Tools", "3 Categories", "0 Sign-ups required" with `--color-primary-light` background. Stacks vertically on mobile (≤480px).
- **Methodology section**: 3 bullet points — official sources, cross-checked results, up-to-date for FY 2025-26/2026-27. (Originally had a 4th "Client-side only" bullet, removed during review as redundant with "Private" in the section above.)
- **"Who we are" section**: Small team in India, mission-focused. (Heading refined from "Built by" to "Who we are" during review.)
- **FAQ section**: 5 collapsible `<details>`/`<summary>` items with custom `+`/`−` indicator (no JS). Topics: free, data safety, accuracy, FY support, tool suggestions.
- **Contact CTA block**: Styled card with primary-light background and pill-shaped link to `/contact/`.
- **FAQPage JSON-LD**: 5 Q&A pairs in `{% block seoSchema %}` for Google rich results.
- **CSS**: Added `.about-stats`, `.about-faq`, `.about-cta` styles (~100 lines) after static page rules. Used existing design tokens — works in dark mode.

### Review & Refinements
- Removed redundant "Client-side only" bullet from Methodology (duplicated the "Private" bullet in "What makes us different")
- Changed heading from "Built by" to "Who we are" for better readability
- Replaced `!important` on `.about-cta p` with higher-specificity selector `.static-page .about-cta p`
- Added explicit `font-size: 0.9375rem` on FAQ `<summary>` elements
- Added `margin-bottom: 0` on `.about-cta` for proper spacing

### Files Modified
- `src/about.njk` (enhanced with 5 new sections + FAQPage JSON-LD)
- `src/css/global.css` (~100 lines of new about page styles)

### Git
- Not yet committed

---

## Session 7 — SEO Phase 2: Social Sharing, Hreflang, Meta Optimization, PWA (2026-03-31)

### Context
A comprehensive SEO audit identified remaining gaps after Session 5's SEO work: missing og:image and twitter:image (social previews broken), no hreflang tags, meta descriptions under-length (115-136 chars vs optimal 150-160), some meta titles exceeding 60 chars (SERP truncation), basic 404 page lacking internal links, no PWA manifest, and no sitemap link in `<head>`.

### Decisions Made
- D#26: Single generic OG image (`og-default.png`, 1200×630) as default; `ogImage` frontmatter variable wired for per-page images in future
- D#27: `summary_large_image` Twitter card type over `summary`
- D#28: `lang="en-IN"` + hreflang self-referential (en-IN + x-default); no multilingual
- D#29: PWA manifest (manifest.json) without service worker; full offline deferred
- D#30: Dynamic `robots` meta via frontmatter (defaults to `index, follow`)
- D#31: Meta descriptions 150-160 chars, titles ≤60 chars

### Changes Implemented

**Phase 1 — Social Sharing:**
- Created `src/static/og-default.png` (1200×630, brand-color solid placeholder)
- Added `siteImage` field to `src/_data/site.json`
- Added to `base.njk`: `og:image`, `og:image:width`, `og:image:height`, `og:image:alt` tags
- Changed `twitter:card` from `summary` to `summary_large_image`
- Added `twitter:image` tag with same fallback

**Phase 2 — Hreflang & Language:**
- Changed `<html lang="en">` → `<html lang="en-IN">`
- Added `<link rel="alternate" hreflang="en-IN">` and `hreflang="x-default"` self-referential tags

**Phase 3 — Meta Optimization:**
- Extended meta descriptions to 150-160 chars across all 20 pages (.njk frontmatter + tools.json)
- Trimmed meta titles to ≤60 chars across all tool and category pages
- Synced `tools.json` metaTitle/metaDescription with corresponding .njk frontmatter

**Phase 4 — 404 Enhancement:**
- Added popular tool links (EMI, SIP, Income Tax, BMI) to 404 page
- Added category browse links (Finance, Health, Utility)
- Added `robots: "noindex, nofollow"` frontmatter
- Made `robots` meta dynamic in `base.njk` (defaults to `index, follow`)
- Added styled `.error-suggestions` and `.error-links` CSS

**Phase 5 — PWA Manifest:**
- Created `src/static/manifest.json` with app identity, SVG icon, theme/background colors
- Added `<link rel="manifest">` to `base.njk`
- Added `<meta name="theme-color" content="#1a56db">` to `base.njk`

**Phase 6 — Minor SEO:**
- Added `<link rel="sitemap" type="application/xml" href="/sitemap.xml">` to `<head>`

### Files Modified
- `src/templates/base.njk` (og:image, twitter:image, hreflang, lang, manifest, theme-color, sitemap link, dynamic robots)
- `src/_data/site.json` (added siteImage)
- `src/_data/tools.json` (all 12 metaTitle/metaDescription updated)
- `src/404.njk` (popular links, category links, noindex, CSS)
- `src/index.njk`, `src/about.njk`, `src/contact.njk`, `src/privacy.njk`, `src/terms.njk` (meta descriptions extended)
- `src/finance.njk`, `src/health.njk`, `src/utility.njk` (titles trimmed, descriptions extended)
- All 12 `src/tools/*.njk` files (titles trimmed, descriptions extended)
- `src/static/og-default.png` (new file)
- `src/static/manifest.json` (new file)

---

## Session 13 — Category Branding, Smart Defaults & Calculate Button Fix (2026-03-31)

### Context
User reported two issues: (1) many tools don't show a calculate button (hidden by `initAutoCalc()`), and (2) all tools look/feel identical. Requested brainstorming on adding depth and differentiation.

### Discoveries
- `initAutoCalc()` was hiding the calculate button via `.auto-hidden` class on 94/100 tools
- All 100 tools use identical `tool.njk` template with no visual differentiation between categories
- Category colors, icons, smart defaults, and result summaries identified as key differentiators

### Decisions Made
- D61: Calculate button always visible — auto-calc and manual button coexist
- D62: 8 category accent color systems via `[data-category]` CSS selectors
- D63: Inline SVG icons in categories.json using `currentColor`
- D64: Smart defaults via `applyDefaults()` pre-filling forms on load
- D65: Custom CTA labels per tool (e.g., "Estimate Trip Cost")
- D66: Plain-language result summary sentences (98/100 tools)
- User specified: NO emojis — SVG icons only

### Changes Made
- **`src/js/utils.js`**: Removed button hiding from `initAutoCalc()`, added `applyDefaults(formId, calcFn)` function
- **`src/templates/tool.njk`**: Added `data-category` attribute, dynamic CTA label, result summary element, defaults script injection
- **`src/css/global.css`**: Added 8 category accent color blocks (light + dark mode), `.result-summary` styling, `.category-label` icon styling
- **`src/_data/categories.json`**: Added inline SVG `icon` field to all 8 categories
- **`src/_data/tools.json`**: Added `ctaLabel` and `defaults` to all 100 tools (via batch script)
- **`src/tools/*.njk`** (98 files): Added result summary sentence and `applyDefaults` call to each tool's script

### Build Result
117 files, 0 errors

---

## Session 14 — Layout Overhaul & Bug Fixes (2026-03-31)

### Context
User shared screenshots showing category branding working (green finance theme, CTA visible, defaults pre-filled), but identified: (1) user still needs to scroll to see results, (2) right sidebar wastes space. User requested killing the right sidebar and making form+results side-by-side. Subsequently reported 3 bugs: search icon overlap, footer "Company" label incorrect, contact page has fake email.

### Discoveries
- `.tool-main-col` constrained to 720px, `.tool-body` to 680px — wasted horizontal space
- Right sidebar (260px) contained low-value content (About card, Related Tools) that could be tucked into tabs
- Header search icon at `left: 0.625rem` with input `padding-left: 2rem` (desktop) / `1.75rem` (mobile) — tight clearance causing overlap
- Footer had "Company" heading with no company existing
- Contact page had `hello@figuretools.com` email that doesn't exist

### Decisions Made
- D67: Kill right sidebar; move content to horizontal tabbed info bar
- D68: Side-by-side form + results (CSS grid `1fr 1fr`)
- D69: Sticky results column
- D70: Results placeholder before first calculation
- D71: `scrollToResults()` → no-op (backward compat)
- D72: `show("results")` auto-triggers `showResults()`
- D73: Horizontal tab bar (Related Tools / About / Formula)
- D74: Footer "Company" → "Links"
- D75: All feedback/support via GitHub issues only (`github.com/saiuttejr/figuretools-feedback/issues`)

### Changes Made

**Layout Overhaul:**
- **`src/templates/tool.njk`**: Removed `<aside class="tool-right-sidebar">`. Split `.tool-body` into `.tool-form-col` + `.tool-results-col`. Added `.results-placeholder` and `.results-content` wrappers. Added `.tool-info-bar` with 3 tabs and panels. Called `initInfoTabs()` in scripts block.

---

## Session 8 — Product Audit & UX Overhaul (2026-03-31)

### Context
User requested a comprehensive end-to-end product audit of figuretools.com. Audit was delivered with 9 sections covering diagnosis, problems ranked P0-P3, and recommendations. User approved all findings and requested phased implementation. All 6 phases were implemented, bumping version from 2.3 to 3.0.

### Audit Findings (Summary)
- Homepage hero was generic; lacked trust signals
- No verified/quality indicators on tools
- Sidebar didn't highlight current category on tool pages
- Contact page had no working form
- Category pages lacked introductory context
- Single CSS file (~2100 lines) loading on every page
- Print styles incomplete for tool pages
- Header blur (8px) heavy for budget devices
- Mega-menu lacked subcategory preview
- No direct link to browse all tools
- Complex calculators had ungrouped inputs
- Footer had unnecessary 4th column

### Decisions Made
- D#76: Hero section rewrite with trust-building copy
- D#77: Trust bar below hero (100+ tools, free forever, no signup, India-first)
- D#78: Verified badge on tools with smart defaults (`data-has-defaults`)
- D#79: Contextual sidebar — active category auto-expands on tool pages
- D#80: Contact form with Formspree integration
- D#81: Category intro paragraphs via `longDescription` in categories.json
- D#82: CSS split into 3 files (global/home/directory)
- D#83: Conditional CSS loading via `{% block head %}`
- D#84: Enhanced print styles for tool pages
- D#85: Header backdrop-filter blur reduced 8px → 4px
- D#86: Mega-menu subcategory labels (truncated)
- D#87: "Browse All" nav link to tools directory
- D#88: Fieldset grouping for complex calculator inputs
- D#89: Footer simplified from 4 to 3 columns
- D#90: `showResults()` also reveals share bar
- D#91: Result hierarchy with `.result-primary` / `.result-secondary`

### Implementation Phases

**Phase 1 — Quick Wins:**
- Hero rewrite with India-focused trust copy
- Renamed "Daily Utilities" → "Everyday Tools" across JSON + templates
- Converted inline styles to CSS classes
- Added Anton font preload `<link>` in base.njk

**Phase 2 — Homepage & Navigation:**
- Removed duplicate header search on homepage (hero search is sufficient)
- Added category icons to mega-menu items
- Added trust bar with 4 key stats below hero

**Phase 3 — Tool Page UX:**
- Fixed results flash/timing (share bar reveals with results via `showResults()`)
- Added verified badge (`.tool-verified-badge`) shown when `data-has-defaults` is set
- Made sidebar contextual — active category list auto-expands on tool page
- Added result hierarchy classes (`.result-primary`, `.result-secondary`)

**Phase 4 — Trust, Contact & Content:**
- Added working contact form with Formspree integration (`src/contact.njk`)
- Added `longDescription` to all 8 categories in `categories.json`
- Added category intro rendering in `category-grid.njk` (`.category-intro`)
- Simplified footer from 4 to 3 columns

**Phase 5 — Performance & Architecture:**
- Extracted ~330 lines of homepage CSS into `src/css/home.css`
- Extracted ~60 lines of directory CSS into `src/css/directory.css`
- Reduced global.css to ~1800 lines (shared across all pages)
- Added `{% block head %}` in base.njk for page-specific CSS
- Enhanced print styles: hide form/tabs, show results, amortization table support
- Reduced header blur from 8px to 4px

**Phase 6 — Information Architecture:**
- Added subcategory labels in mega-menu (`.mega-menu-subcats`)
- Added "Browse All" nav link in desktop and mobile navigation
- Added fieldset grouping (`.tool-fieldset`) for aggregate, GPA, and grade calculators

### Files Modified
- `src/index.njk` — hero rewrite, trust bar, `{% block head %}` with home.css
- `src/templates/base.njk` — font preload, Browse All nav link, mega-menu subcategories, contextual sidebar, 3-col footer
- `src/templates/tool.njk` — verified badge, share bar in showResults
- `src/templates/partials/category-grid.njk` — category intro paragraph
- `src/css/global.css` — homepage/directory CSS removed, new classes added, print enhanced, blur reduced
- `src/css/home.css` (NEW) — homepage-only styles + responsive rules + animations
- `src/css/directory.css` (NEW) — directory-page-only styles
- `src/contact.njk` — Formspree form integration
- `src/_data/categories.json` — `longDescription` added to all 8 categories
- `src/js/utils.js` — `showResults()` updated to reveal share bar
- `src/tools/aggregate-calculator.njk` — fieldset grouping
- `src/tools/gpa-calculator.njk` — fieldset grouping
- `src/tools/grade-calculator.njk` — fieldset grouping
- `src/tools-directory.njk` — `{% block head %}` with directory.css

### Build Result
- `npx @11ty/eleventy` — 117 files written, 9 copied, 0 errors
- Version bumped to 3.0.0
- **`src/css/global.css`**: `.tool-layout` changed to flex-column. `.tool-main-col` max-width 720px → 1100px. `.tool-body` changed to CSS grid `1fr 1fr`. Added `.tool-form-col`, `.tool-results-col` (sticky), `.results-placeholder`, `.tool-info-bar`, `.info-tabs`, `.info-tab`, `.info-panel`, `.related-tools-grid` styles. Removed all `.tool-right-sidebar` rules. Updated responsive breakpoints (grid stacks at ≤1024px).
- **`src/js/utils.js`**: Added `showResults()`, `initInfoTabs()`. Made `scrollToResults()` a no-op. Updated `show()` to auto-trigger `showResults()` when called with "results".

**Bug Fixes:**
- **`src/css/global.css`**: Search icon `left` 0.625rem → 0.75rem, input `padding-left` 2rem → 2.25rem (desktop), 1.75rem → 2.125rem (mobile)
- **`src/templates/base.njk`**: Footer "Company" → "Links", "Contact Support" → "Feedback & Support" linking to GitHub issues
- **`src/contact.njk`**: Removed fake email, rewrote as "Feedback & Support" page pointing to GitHub issue tracker. Updated title and meta.

### Files Modified
- `src/templates/tool.njk`
- `src/templates/base.njk`
- `src/css/global.css` (~2100 lines now)
- `src/js/utils.js` (~330 lines now)
- `src/contact.njk`

### Build Result
117 files, 0 errors

### Build
- 22 files, 6 copied, 0.47 seconds (Eleventy 3.1.5)

### Git
- Not yet committed

---

## Session 8 — UI Animation System + Brand Logo (2026-03-31)

### Context
User said "The UI needs a refinement, it still feels like a weekend college project. Very less animations. But remember our website moat is speed and smooth." A full audit confirmed: 0 @keyframes, 0 animation properties, 0 cubic-bezier curves, no prefers-reduced-motion query, no backdrop-filter. All transitions were basic 0.15s.

User also wanted a premium brand logo — tried system mono (too thin), Orbitron (too techy), settled on Anton (ultra-black condensed).

### Decisions Made
- D#32: CSS-only animation system (no JS libraries), 5 @keyframes, spring cubic-bezier, 0.2-0.5s durations
- D#33: `prefers-reduced-motion` wraps entrance animations; hover transitions not wrapped
- D#34: Header glassmorphism with `backdrop-filter: blur(12px)` + `color-mix`
- D#35: Anton display font for logo only (self-hosted, 18KB woff2, `font-display: swap`)
- D#36: Brand logo: "FIGURETOOLS" all-caps, Anton font, FIGURE in black/white + TOOLS in blue

### Changes Implemented

**Phase 1 — Animation System (24 CSS changes):**
- Added 5 `@keyframes`: `fadeInUp`, `fadeIn`, `scaleIn`, `slideDown`, `pulse`
- **Entrance animations** in `@media (prefers-reduced-motion: no-preference)`:
  - `.tool-page` fadeInUp, `.home-hero` fadeInUp, `.static-page` fadeInUp, `.methodology` fadeInUp (delayed)
  - `.bento-card` staggered fadeInUp (5 children, 0.05s increments)
  - `.trending-card` staggered fadeInUp (3 children)
  - `.cat-card` staggered fadeInUp (7 children)
  - `.info-card` fadeIn
- **Card hover lift**: `.bento-card`, `.trending-card`, `.cat-card` — `translateY(-4px)` + `shadow-lg` with spring `cubic-bezier(0.34, 1.56, 0.64, 1)`
- **Icon bounce**: `.bento-card-icon`, `.trending-card-icon` — `scale(1.1) rotate(-3deg)` on parent hover
- **Button interactions**: hover `translateY(-1px)` with spring easing, active `translateY(0) scale(0.98)`, `.btn-primary` glow shadow
- **Results reveal**: `.calc-results` fadeInUp, `.result-hero` scaleIn, `.result-card` staggered fadeInUp (4 children), `.share-bar` fadeIn, `.badge-hot` pulse infinite
- **Micro-interactions**: search dropdown slideDown, sidebar link padding-left slide, sidebar explore fill-on-hover, tab buttons lift, theme toggle rotate(15deg), calculator focus-within glow, related tool links padding-left slide
- **Header glassmorphism**: `backdrop-filter: blur(12px)`, `color-mix(in srgb, var(--color-bg) 85%, transparent)`
- **Mobile sidebar**: Material easing `cubic-bezier(0.4, 0, 0.2, 1)`, backdrop opacity transition replacing `display:none` toggle
- **Theme polish**: `body` transition on background/color, input focus border/box-shadow transitions
- **Reduced motion kill-switch**: `@media (prefers-reduced-motion: reduce)` zeroes all durations

**Phase 2 — Brand Logo:**
- Downloaded Anton Regular woff2 (18KB, latin subset) → `src/static/fonts/`
- Added `@font-face` with `font-display: swap`, `--font-display` CSS variable
- Logo markup: `<span class="logo-mark">FIGURE</span><span class="logo-accent">TOOLS</span>`
- Light: FIGURE `#111827` + TOOLS `#1a56db` | Dark: FIGURE `#ffffff` + TOOLS `#3b82f6`
- Rejected alternatives: system mono (too thin), Orbitron (too sci-fi)

### Files Modified
- `src/css/global.css` (~1600 lines, +300 lines)
- `src/templates/base.njk` (logo markup in header + footer)
- `src/static/fonts/anton-regular.woff2` (new, 18KB)

### Build
- 22 files, 7 copied, 0.29 seconds (Eleventy 3.1.5)

### Git
- Not yet committed

---

## Session 8 (continued) — Premium UI Polish (2026-03-31)

### Context
User asked whether frosted glass or other premium UI styles would work for the site. Analysis concluded: extending glassmorphism to all cards would cause GPU jank on budget Indian phones (Redmi/Realme). Recommended 3 zero-cost CSS-only touches instead.

### Decisions Made
- D#37: No full glassmorphism — header-only `backdrop-filter` is sufficient. Premium feel via gradient glow, accent borders, and elevation hierarchy instead.

### Changes Implemented
- **Hero gradient glow**: `::before` pseudo-element with `radial-gradient(ellipse, var(--color-primary-light), transparent)` behind homepage hero. Adapts to dark mode via CSS variable.
- **Left accent borders**: 3px `border-left: var(--color-primary)` on `.tool-calculator` and `.result-hero`. Softer `border-left: var(--color-primary-light)` on `.info-card`. Signals visual hierarchy.
- **Deeper calculator shadow**: Bumped `.tool-calculator` from `shadow-xs` to `shadow-md` for elevated feel on every tool page.

### Files Modified
- `src/css/global.css` (4 rule changes: hero `::before`, calculator border+shadow, info-card border, result-hero border)

### Build
- 22 files, 7 copied, 0.29 seconds (Eleventy 3.1.5)

### Git
- Not yet committed

---

## Session 15 — Large-Screen Scaling Fix, Density Tuning & Contact Simplification (2026-04-01)

### Context
User reported the site looked fine on small screens but broke on large screens (content stretched infinitely). They also noted the site felt most comfortable at 80% browser zoom and asked whether switching to Tailwind or another CSS framework made sense. A friend had suggested it.

### Discoveries
- `.app-layout` and `.main-content` had no max-width container — layout stretched to full viewport on wide monitors
- `.header-inner`, `.footer-inner` were capped at 1120px but content area was unbounded
- No `min-width` (large-screen) media queries existed — only `max-width` breakdowns
- At 80% zoom the overall density felt right, meaning the 16px root font-size was too generous for desktop
- Contact page had a Formspree form (`YOUR_FORM_ID` placeholder) that was never functional

### Decisions Made
- D#87: `max-width: 1440px` container on `.app-layout` + `.header-inner`, centred
- D#88: `html { font-size: 14px }` desktop, `16px` restored ≤768px
- D#89: Ultra-wide breakpoint (1920px+) relaxes to 1600px
- D#90: Large desktop breakpoint (1440px+) for generous padding; homepage 1280px+ for 3-col grids
- D#91: No CSS frameworks — custom CSS is the moat
- D#92: Tighter card/heading/icon sizing across the board
- D#78 superseded: Contact form removed, GitHub issues only

### Changes Implemented

**Phase 1 — Large-Screen Container Fix:**
- `.app-layout`: added `max-width: 1440px; margin: 0 auto`
- `.header-inner`: added `max-width: 1440px; margin: 0 auto`
- `.main-content`: removed `max-width: 1120px` (parent container handles it)
- `.footer-inner`, `.footer-bottom`: bumped from `1120px` to `1440px`
- `.mega-menu-grid`: bumped from `960px` to `1200px`
- New `@media (min-width: 1440px)`: more generous padding on `.main-content`, wider category grids
- New `@media (min-width: 1920px)`: relaxes all containers to `1600px`
- New `@media (min-width: 1280px)` in home.css: hero text scales up, bento/trending go 3-col

**Phase 2 — Root Font-Size & Density Tuning:**
- `html { font-size: 14px }` (was 16px) — scales all rem-based sizing down ~12%
- `@media (max-width: 768px) { html { font-size: 16px } }` — restores mobile touch target sizing
- `--header-height`: 56px → 52px
- Hero heading: 2.75rem → 2.5rem, hero padding: 3rem → 2.5rem
- Section headers: 1.5rem → 1.375rem
- Tool page h1: 2rem → 1.75rem, margin-bottom: 2rem → 1.5rem
- Tool description: 1rem → 0.9375rem
- Category page h1: 2rem → 1.75rem
- All card padding: 1.5rem → 1.25rem (bento, trending, category, calculator)
- Bento card icons: 40px → 36px, font-size: 1.25rem → 1.125rem
- Trending card h3: 1rem → 0.9375rem
- Homepage large desktop (1280px+): hero font-size 3.25rem → 2.75rem, subtitle max-width → 520px

**Phase 3 — Contact Page Simplification:**
- Removed Formspree contact form entirely (name, email, message fields, submit button)
- Removed "Other ways to reach us" section
- Made GitHub issue link the primary and only contact method ("Open a GitHub Issue" as h2 with primary button)
- Kept bug report guidance and tool suggestion sections

### Files Modified
- `src/css/global.css` (~15 changes: container max-widths, root font-size, header height, tool/category heading sizes, card padding, 2 new large-screen breakpoints, 1 new mobile font-size restore)
- `src/css/home.css` (~10 changes: hero sizing, bento/trending card tightening, section header sizing, large desktop breakpoint adjustments)
- `src/contact.njk` (form removed, GitHub issues as sole contact method)

### Build Result
117 files, 0 errors

### Git
- Not yet committed

---

## Session 16 — Security Audit & Hardening (2026-04-03)

### Context
Full security audit performed across the entire codebase. The project is a pure static site (Eleventy 3.x, vanilla JS, no backend/database/auth), which eliminates most server-side vulnerability classes. However, client-side risks were found: one critical code execution vulnerability, three XSS injection points, and missing deployment security headers.

### Discoveries
- Scientific calculator used `new Function()` to evaluate user expressions. The regex-based sanitizer was bypassable because it operated at the character level, not the token level — characters from allowed words (e.g., `c`, `o`, `n`, `s`, `t`, `r` from "constructor") could be recombined to form dangerous identifiers
- Bill-split, invoice, and study-hours calculators concatenated user-supplied text (person names, item names, subject names) into HTML strings via `innerHTML` without escaping
- All three XSS vectors were URL-triggerable: `restoreFromURL()` populates text inputs from URL query parameters, and `createCalculator()` auto-runs the calculate function on restore — a crafted URL auto-executes the XSS payload
- `restoreFromURL()` does strip `<>"'&` characters from non-number inputs, partially mitigating the XSS — but defense should be at the output point, not input
- No `_headers` file existed for Cloudflare Pages deployment — no CSP, X-Frame-Options, or other security headers
- No secrets, credentials, API keys, or PII found in the repository
- No external API calls, fetch/XHR requests, or third-party scripts loaded
- All `| safe` filter usages in Nunjucks templates operate on developer-controlled data (SVG icons, JSON config)
- Several tools use `innerHTML` with computed numeric values only (EMI, SIP, PPF, etc.) — safe but anti-pattern

### Decisions Made
- D#137: Safe recursive descent parser for scientific calculator (no `new Function()` / `eval`)
- D#138: `escapeHtml()` utility for all innerHTML paths with user text
- D#139: Cloudflare `_headers` file for security headers

### Changes Implemented

**Critical Fix — Scientific Calculator RCE:**
- Removed `sanitizeExpr()` regex-based sanitizer and `new Function()` evaluator
- Replaced with `safeParse()` — a recursive descent parser supporting: `+−×÷^%!`, `sin/cos/tan` (degrees), `log/ln/sqrt/√`, `π/e` constants
- Parser structure: `parseExpr → parseTerm → parsePower → parseUnary → parsePostfix → parsePrimary`
- Only handles numbers, operators, parentheses, and named functions — no property access, no string construction, no code execution path

**High Fixes — XSS in 3 Calculators:**
- Added `escapeHtml()` to `src/js/utils.js` (escapes `& < > " '` to HTML entities)
- Exposed on `FT` namespace and as global alias
- Applied `escapeHtml(s.name)` in bill-split calculator (person names)
- Applied `escapeHtml(lineItems[j].name)` in invoice calculator (item names)
- Applied `escapeHtml(s.name)` in study-hours calculator (subject names)

**Medium Fix — Security Headers:**
- Created `src/static/_headers` (deployed to site root via Eleventy passthrough)
- Headers: `Content-Security-Policy` (default-src 'self', script-src/style-src 'self' 'unsafe-inline', frame-ancestors 'none'), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera/microphone/geolocation denied)

**Config Update:**
- `eslint.config.mjs` — Added `escapeHtml: "readonly"` to project globals

### Files Modified
- `src/js/utils.js` (~545 lines, was ~530) — `escapeHtml()` function + namespace/global exports
- `src/tools/scientific-calculator.njk` — `sanitizeExpr()` + `new Function()` → `safeParse()` recursive descent parser
- `src/tools/bill-split-calculator.njk` — `escapeHtml(s.name)` in innerHTML
- `src/tools/invoice-calculator.njk` — `escapeHtml(lineItems[j].name)` in innerHTML
- `src/tools/study-hours-calculator.njk` — `escapeHtml(s.name)` in innerHTML
- `src/static/_headers` — New file (Cloudflare Pages security headers)
- `eslint.config.mjs` — `escapeHtml` global added

### Build Result
118 files, 0 errors, 381 tests passing

### Git
- Not yet committed


---

## Session 2026-04-23 — Editorial Tool-Page Reskin + AdSense + Production Fixes

### Context
User reported "too many visual bugs, so much visual space unused" on tool pages (esp. `/finance/income-tax-calculator/`, `/finance/emi-calculator/`) and a broken contact page lacking feedback infra. Standing trust mode, no git push.

### Round 1 — Editorial reskin (shipped)
- 3-col `.tool-body` (form | results | meta-rail) was cramped at 1207px — sticky chaos, dark formula card dominance, 600px empty ad slot. Replaced with unified 2-col `.tool-card` primitive.
- `<aside class="tool-meta-rail">` deleted entirely (formula card + half-page ad + TOC + footnote). Bottom `<details id="panelFormula">` accordion deleted.
- Formula promoted to inline `<section class="tool-section tool-section--formula">` with serif H2, 80ch editorial measure, "Reference" eyebrow.
- Sidebar auto-collapses to 56px on tool pages via `body[data-page-type="tool"]` + `--sidebar-collapsed-width` token; expands on hover/focus. Pure CSS.
- `.ad-slot { display: none }` until AdSense fills (`[data-ad-loaded="true"]`).
- Contact page rewritten as GitHub-issues-only support (mailto + Formspree removed — no inbox infra exists).

### Round 2 — Editorial river polish (shipped)
- Even after Round 1, calc-card right half still had 6 stacked components (placeholder/summary/4-card grid/amortization/scenario-strip/interpretation/next-step) crammed in ~480px. Lifted scenario-strip + interpretation-card + next-step-card out of `#resultsContent` into a new full-width `<section class="tool-aftercard hidden" id="toolAftercard">` between `.tool-card` and the formula section.
- `showResults()` reveals `#toolAftercard`; `initResetButton()` re-hides it.
- `.tool-card .result-card.highlight` promoted to display-serif numeric hero (`var(--font-display)`, clamp 2–3rem, weight 600, ls −0.02em) with 4px primary accent left-bar; spans full `.result-grid` width. Other result cards collapse to compact label/value strip with top borders.
- `.tool-card .result-summary` restyled as italic editorial eyebrow (no more beige callout box).
- Scenario strip enlarged for full-width context (1.375rem values, 1rem padding); 1-col stack at `<720px`.
- Sidebar collapsed-state hint upgraded from vertical "Tools" to chevron `›` + vertical "Browse" label + `cursor: pointer`.
- `tool-section--formula .formula-reference` stripped of accordion-era chrome; H3/H4 use display serif; pre/code get callout treatment (3px primary border, `--color-bg-alt` bg).

### AdSense (verification phase shipped)
- User provided publisher script `ca-pub-2931660375656047`. Recommended verification-only mode (loader + meta tag, no `<ins>` units) so the AdSense crawler can verify ownership without showing unfilled boxes.
- Wired `site.adsenseClient`, `site.adsenseVerifying`, `site.adsenseApproved` flags. `base.njk` head emits `<meta name="google-adsense-account">` + async loader gated on `client && (verifying || approved)`.
- Created `src/static/ads.txt` with `google.com, pub-2931660375656047, DIRECT, f08c47fec0942fa0`.
- Expanded CSP in `src/static/_headers` for AdSense origins (`*.googlesyndication.com`, `*.googleadservices.com`, `*.google.com`, `*.doubleclick.net`, `*.gstatic.com` across script/style/img/connect/frame).
- Note discovered later: `_headers` is a Netlify/Cloudflare convention; Vercel ignores it. Left in place for portability.

### Production crisis (live site rendered unstyled)
After deploy, user reported `https://www.figuretools.com` looked completely broken (logo + content visible, no styling). Local dev was fine.

**Diagnostic chain:**
1. Suspected SW caching first — DevTools showed CSS responses had Size 0 B, "Fulfilled by ServiceWorker". Bumped `VERSION` constant in `src/static/sw.js` (`ft-v1` → `ft-v2-2026-04-23`) so activate handler purges old caches.
2. Spotted secondary bug: shell precache + preload + `@font-face` referenced `/static/fonts/anton-regular.woff2`, but Eleventy `addPassthroughCopy({ "src/static": "/" })` mounts assets at root → font actually deploys to `/fonts/anton-regular.woff2`. Fixed in 4 places (sw.js, base.njk preload, critical.css inline @font-face, _variables.css @font-face).
3. Added auto-update + auto-reload to `base.njk` SW registration (`reg.update()` on every load, `SKIP_WAITING` postMessage to waiting workers, `controllerchange` listener triggers single reload).
4. User cleared site data, still broken. Re-probed live URLs with `Invoke-WebRequest`. Found root cause: `https://www.figuretools.com/css/global.css` returned **200 OK with 0 bytes**. Other CSS/JS files were fine.
5. `src/css/global.css` is purely `@import url('partials/_xxx.css')` chain. `clean-css` v5 with `level: 2` was attempting to inline those `@import`s during post-build minification; on Vercel's Linux build env the inlining failed silently and overwrote the file with empty output (locally on Windows it left it alone — different cwd resolution).
6. Fix in `scripts/minify-assets.js`: added `inline: false` to `CleanCSS` constructor (preserves `@import`s) + defensive guard `result.styles.length > 0` before overwriting any file.

### Lessons
- Static-site generators with passthrough copies often have a mismatch between source paths (`src/static/fonts/...`) and deployed paths (`/fonts/...`). Always grep for the source path in templates before assuming URLs.
- `clean-css` `level: 2` silently inlines `@import` statements. For multi-file CSS architectures, always set `inline: false` or risk environment-dependent breakage.
- Never overwrite a non-empty source file with empty minified output even when no errors are reported. Defensive `result.styles.length > 0` check is cheap insurance.
- Service workers with stale-while-revalidate are double-edged: they make site recoverable from outages but also persist broken state. Always pair version bumps with auto-reload-on-`controllerchange` so users don't have to manually clear site data.
- `_headers` file convention is Netlify/Cloudflare-Pages-specific. Vercel ignores it silently. For Vercel, headers go in `vercel.json` (not yet ported).

### Files Modified
See CHANGELOG `[7.3.0]` entry for full list (16 files across templates, partials, JS, static, scripts, _data).

### Build Result
119 files written, SEO check OK on 118 pages, 453 tests passing across 17 files.

### Git
- `.git` directory was removed mid-session (user-initiated).
- Repo connected to Vercel via different git remote — pushes to that remote trigger redeploys.
- Not yet committed at session end.

### Pending Follow-ups
- After AdSense approval: flip `adsenseVerifying: false` + `adsenseApproved: true`; add `<ins class="adsbygoogle">` units to homepage leaderboard slot, category top + mid slots; consider new editorial slot between `.tool-card` and `.tool-aftercard` on tool pages (highest-intent, post-result position).
- Optional: port `_headers` CSP to `vercel.json` for parity on the live host.
- Optional: add AdSense + cookies disclosure to `/privacy` before going live (Google policy requirement).

---

## Session 2026-04-26 — Decision-Brand Evolution (Phases 0–3) + FOUC Fix

### Context
Continuation of strategic repositioning. Phases 0, 1, 1.5, 2 were completed in prior sessions. This session planned and implemented Phase 3 (Content & Revenue Infrastructure + FOUC fix + SEO touches).

### Phase 3 — Implemented

**Phase D (FOUC Fix — Critical)**
- Root cause: global.css loads async via preload+onload; all visibility-hiding rules (`.hidden`, `.mega-menu display:none`, `.mobile-menu-btn display:none`, `.currency-menu` positioning) were ONLY in async CSS. During load gap, mega-menu cards, currency dropdown, mobile hamburger, sidebar, and footer rendered unstyled/visible.
- Fix: expanded `src/templates/critical.css` (~500 bytes) with `display:none` rules for all JS-toggled interactive elements. Added footer defensive grid. Switched to `media="print" onload` pattern.

**Phase A (Ad Loader System)**
- Created `src/js/ad-loader.js`: IntersectionObserver lazy loading, format selection, embed skip, `FT_AD_REFRESH` export with 30s cooldown.
- Wired in `base.njk` (gated on `adsenseApproved=true`, currently `false`).
- Added ad refresh in `initVsMode()` for in-results slot.
- Added `adConfig` to `site.json`.

**Phase B + C (Blog Engine + Newsletter) — Created then Killed**
- Built complete blog engine: `post.njk` template, `blog.njk` listing, `feed.njk` Atom feed, blog collection in `eleventy.config.js`, `readingTime` filter, blog CSS, blog nav link, sitemap integration, draft placeholder post.
- Built newsletter signup: partial template, JS handler in `utils.js` (localStorage queue, honeypot, dedup, Plausible Subscribe event), newsletter CSS, placement in `tool.njk` + blog.
- User decided to kill both — all blog and newsletter code removed. Files deleted: `post.njk`, `blog.njk`, `feed.njk`, `newsletter-signup.njk`, `src/content/blog/`. All inline references reverted.

**Phase E (SEO Touches)**
- SearchAction JSON-LD on homepage for sitelinks search box.
- CollectionPage JSON-LD on homepage.
- `twitter:site` meta tag from `site.twitterHandle`.
- SW cache bumped to `ft-v3-2026-04-26`.

### Decisions Made
- Blog and newsletter deferred — not needed for current phase. Can be re-added later.
- FOUC fix prioritised as most visible user-facing issue.
- Ad loader shipped but dormant (gated on `adsenseApproved`).

### Build Result
120 files written, 466 tests passing across 17 files.

### Files Modified
- `src/templates/critical.css` — expanded with FOUC-preventing display:none rules
- `src/templates/base.njk` — CSS loading (print+onload), ad-loader script tag, twitter:site meta, feed link removed, blog nav removed
- `src/js/ad-loader.js` — NEW: lazy ad loading with IntersectionObserver
- `src/js/utils.js` — ad refresh in initVsMode(), newsletter code removed
- `src/_data/site.json` — adConfig, twitterHandle added; newsletter config removed
- `src/index.njk` — SearchAction + CollectionPage JSON-LD schemas
- `src/static/sw.js` — cache version `ft-v3-2026-04-26`
- `src/css/partials/_components.css` — blog CSS removed, newsletter CSS removed
- `eleventy.config.js` — blog collection removed, readingTime filter removed
- `src/sitemap.njk` — blog entries removed

### Files Deleted
- `src/templates/post.njk`, `src/blog.njk`, `src/feed.njk`
- `src/templates/partials/newsletter-signup.njk`
- `src/content/blog/_hello.md`

### Git
- `.git` directory was removed in prior session.
- Not yet committed.

### Pending Follow-ups
- After AdSense approval: flip `adsenseApproved: true` to activate ad-loader.js across all tool pages.
- Blog/newsletter can be re-added if needed in future phase.
- Documentation fully updated to v8.0.0 this session.
