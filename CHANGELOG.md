# Changelog

All notable changes to figuretools.com will be documented in this file.

Format follows [Keep a Changelog](https://keepachangelog.com/) and [Semantic Versioning](https://semver.org/).

---

## [Unreleased]

## [3.0.0] — 2026-03-31

### Changed — Product Audit & Full UX Overhaul (Phases 1–6)

**Phase 1 — Quick Wins:**
- **Hero rewrite** — Homepage hero changed from "Accuracy, *Defined.*" to "100+ Free Calculators for India" with updated subtitle. (`src/index.njk`)
- **Section rename** — "Browse by Discipline" → "Browse by Category". (`src/index.njk`)
- **Inline style removal** — Removed inline `style` attributes from homepage markup, using CSS classes instead. (`src/index.njk`)
- **Font preload** — Added `<link rel="preload">` for Anton woff2 font in `<head>`. (`src/templates/base.njk`)

**Phase 2 — Homepage & Navigation:**
- **Duplicate search eliminated** — Homepage had two search bars (header + hero). Wrapped header search in `{% if not isHomepage %}` conditional. Global search JSON (~30-50KB) no longer embedded on homepage. (`src/templates/base.njk`, `src/index.njk`)
- **Mega-menu icons** — Category SVG icons now display inside mega-menu cards via `.mega-menu-card-icon`. (`src/templates/base.njk`, `src/css/global.css`)
- **Trust bar** — Added "100+ Tools · Updated for FY 2025-26 · No Sign-up · Made for India" trust indicators below hero. Responsive layout with dot dividers. (`src/index.njk`, `src/css/global.css`)

**Phase 3 — Tool Page UX:**
- **Results flash prevention** — Tools with smart defaults no longer flash "Enter values and click Calculate" placeholder before JS auto-calculates. CSS rule `.calc-results[data-has-defaults] .results-placeholder { display: none }` with `data-has-defaults` attribute on tool template. (`src/templates/tool.njk`, `src/css/global.css`)
- **Verified badge** — Tool pages show "✓ Runs in your browser · Updated {date}" badge under description. (`src/templates/tool.njk`, `src/css/global.css`)
- **Contextual sidebar** — Sidebar now shows related tools from the same category on tool pages instead of always showing trending tools. Falls back to trending on non-tool pages. (`src/templates/base.njk`)
- **Result card hierarchy** — Non-highlighted result cards use smaller, secondary-colored values to create visual hierarchy with the primary result. (`src/css/global.css`)
- **Share bar auto-reveal** — `showResults()` now also reveals the share bar alongside results. (`src/js/utils.js`)

**Phase 4 — Trust, Contact & Content:**
- **Contact form** — Replaced GitHub-issues-only contact page with a Formspree form (Name, Email, Message). GitHub issues kept as secondary option. (`src/contact.njk`, `src/css/global.css`)
- **Category long descriptions** — Added 2-3 sentence SEO introductions (`longDescription`) to all 8 categories, rendered on category pages via `.category-intro`. (`src/_data/categories.json`, `src/templates/partials/category-grid.njk`, `src/css/global.css`)
- **Footer simplified** — Reduced from 4 columns to 3 (removed "Popular Tools" column, merged links). (`src/templates/base.njk`, `src/css/global.css`)

**Phase 5 — Performance & Architecture:**
- **CSS splitting** — Extracted ~330 lines of homepage-only CSS into `src/css/home.css` and ~60 lines of directory-only CSS into `src/css/directory.css`. Tool pages no longer parse these styles. Conditional `<link>` tags via `{% block head %}`. (`src/css/home.css`, `src/css/directory.css`, `src/index.njk`, `src/tools-directory.njk`, `src/css/global.css`)
- **Print styles enhanced** — Print media query now hides form inputs and tab bar, forces results visible, expands `<details>`, makes amortization tables overflow-visible. (`src/css/global.css`)
- **Header blur reduced** — `backdrop-filter` changed from `blur(8px)` to `blur(4px)` for better scroll performance on budget devices. (`src/css/global.css`)

**Phase 6 — Information Architecture:**
- **Subcategories in mega-menu** — Each mega-menu category card now shows subcategory labels (e.g., "Loans · Investments · Tax · Salary & Benefits") in a truncated line via `.mega-menu-subcats`. (`src/templates/base.njk`, `src/css/global.css`)
- **"Browse All" nav link** — Added visible `/tools/` link in desktop nav bar (`.nav-link` class) and mobile sidebar nav for direct directory access. (`src/templates/base.njk`, `src/css/global.css`)
- **Input grouping** — Added `<fieldset class="tool-fieldset">` with `<legend>` to complex tools: aggregate calculator ("Settings" + "Semester Data"), GPA calculator ("Scale" + "Subjects"), grade calculator ("Grade Categories"). New `.tool-fieldset` CSS styles. (`src/tools/aggregate-calculator.njk`, `src/tools/gpa-calculator.njk`, `src/tools/grade-calculator.njk`, `src/css/global.css`)

### Technical
- **CSS files**: 1 → 3 (`global.css` + `home.css` + `directory.css`)
- **Build output**: 117 files, 9 copied (was 7)
- **Build time**: ~0.8s (117 pages)

## [2.3.0] — 2026-03-31

### Fixed — Bug Fixes
- **Search icon overlap** — Increased header search icon `left` from `0.625rem` to `0.75rem` and input `padding-left` from `2rem` to `2.25rem` (mobile: `1.75rem` → `2.125rem`) to prevent icon overlapping placeholder text. (`src/css/global.css`)
- **Footer "Company" label** — Changed to **"Links"** since there is no company behind the project. "Contact Support" link replaced with "Feedback & Support" linking to GitHub issues. (`src/templates/base.njk`)
- **Contact page fake email** — Removed non-existent `hello@figuretools.com` email. Page rewritten as "Feedback & Support" pointing to GitHub issue tracker (`https://github.com/saiuttejr/figuretools-feedback/issues`) as the sole support channel. Updated page title, meta title, and meta description. (`src/contact.njk`)

## [2.2.0] — 2026-03-31

### Changed — Layout Overhaul (Kill Right Sidebar)
- **Right sidebar removed** — `<aside class="tool-right-sidebar">` completely removed from `tool.njk`; all sidebar content (About, Related Tools, Formula) moved to horizontal tab bar below the calculator. (`src/templates/tool.njk`)
- **Side-by-side form + results** — `.tool-body` changed from `flex-direction: column; max-width: 680px` to `display: grid; grid-template-columns: 1fr 1fr`. Form on left, results on right — no scrolling needed to see results. (`src/css/global.css`)
- **Sticky results column** — `.tool-results-col` uses `position: sticky` so results stay visible while scrolling the form. (`src/css/global.css`)
- **Results placeholder** — New `.results-placeholder` element shows "Enter values and click Calculate to see results" before first calculation, replaced by actual results on compute. (`src/templates/tool.njk`, `src/css/global.css`)
- **Info tab bar** — New `.tool-info-bar` with 3 tabs (Related Tools | About | Formula) replaces right sidebar. Tabs switch via `initInfoTabs()`. Related tools displayed in a responsive grid. (`src/templates/tool.njk`, `src/css/global.css`, `src/js/utils.js`)
- **Expanded main column** — `.tool-main-col` max-width increased from `720px` to `1100px` to fill available space. (`src/css/global.css`)
- **`scrollToResults()` made no-op** — Results are always visible side-by-side; function kept for backward compatibility but now just calls `showResults()`. All 100 existing calls unaffected. (`src/js/utils.js`)
- **`show("results")` auto-reveals** — Calling `show("results")` now automatically hides placeholder and shows results content. (`src/js/utils.js`)
- **Responsive stacking** — Grid stacks to single column at ≤1024px; results column loses sticky positioning. (`src/css/global.css`)

## [2.1.1] — 2026-03-31

### Added — Category Branding & Smart Defaults
- **8 category accent color systems** — Each category (finance, health, utility, math, datetime, business, education, converters) gets unique `--color-primary` family via `[data-category]` CSS selectors. Both light and dark mode variants. (`src/css/global.css`)
- **SVG category icons** — Inline SVG icons (dollar, heart, wrench, sigma, clock, briefcase, graduation cap, arrows) added to `categories.json` using `currentColor` for theme adaptation. (`src/_data/categories.json`)
- **Smart defaults** — `applyDefaults(formId, calcFn)` function pre-fills forms with sensible values from `toolData.defaults` and auto-calculates on page load. (`src/js/utils.js`, `src/_data/tools.json`)
- **Custom CTA labels** — Each tool has a unique `ctaLabel` (e.g., "Estimate Trip Cost", "Calculate EMI") instead of generic "Calculate". (`src/_data/tools.json`, `src/templates/tool.njk`)
- **Result summary sentences** — Plain-language `<p class="result-summary">` element populated by each tool's JS with a human-readable sentence (e.g., "Your monthly EMI is ₹21,345 for 20 years"). (`src/templates/tool.njk`, `src/css/global.css`, 98 tool files)
- **Calculate button always visible** — `initAutoCalc()` no longer hides the calculate button; both auto-calc and manual button coexist. (`src/js/utils.js`)

## [2.1.0] — 2026-03-31

### Changed — Dual-Sidebar Layout for Tool Pages
- **Left sidebar now visible on all pages** — category navigation, trending tools, and explore button are no longer hidden on tool pages; consistent navigation across the entire site
- **Sticky right sidebar on tool pages** — 260px sidebar with About card, Related Tools, and optional formula quick-reference; replaces the old 2-column `.tool-aside` at the bottom of tool content
- **New `.tool-layout` flex container** — `.tool-main-col` (flex: 1, max-width 720px) + `.tool-right-sidebar` (260px sticky) replaces the old centered `.tool-page` (max-width 960px)
- **New `toolFormula` Nunjucks block** — tools can override this block to display a formula quick-reference card in the right sidebar
- **BMI Calculator reference implementation** — `toolFormula` block with BMI formula and Indian cutoff ranges as a compact dark-themed card

### Removed
- **`app-layout--no-sidebar` CSS class** — no longer needed; all pages use the same sidebar
- **`sidebar--mobile-only` CSS class** — sidebar is always the full version; mobile drawer behavior unchanged
- **Old `.tool-aside` 2-column grid below content** — replaced by `.tool-right-sidebar`

### Responsive
- **≤1024px**: right sidebar collapses below main content as a horizontal flex-wrap row
- **≤768px**: left sidebar remains as slide-out drawer (unchanged); right sidebar stacks below content

## [2.0.0] — 2026-03-31

### Added — 100-Tool Expansion (Phases 1–4)
- **88 new calculator/converter tools** across 5 new categories, bringing total from 12 to 100
- **Phase 1 (Finance + Converters)**: 16 finance tools (CAGR, Compound Interest, FD, RD, PPF, NPS, Lumpsum, SWP, Inflation, Loan Comparison, Home Loan Eligibility, Simple Interest, Stamp Duty, TDS, Gratuity, Retirement Date) + 10 converters (Area, Length, Weight, Temperature, Speed, Volume, Data Storage, Number System, Angle, Energy)
- **Phase 2 (Health + Math)**: 11 health tools (BMR, TDEE, Calorie, Macro, Ideal Weight, Body Fat, Heart Rate Zone, Pace, Water Intake, Protein Intake, Pregnancy Due Date) + 12 math tools (Average, Fraction, GCD/LCM, Permutation/Combination, Probability, Proportion, Ratio, Scientific, Square Root, Matrix, Standard Deviation, Number to Words)
- **Phase 3 (Business + Education)**: 12 business tools (Profit Margin, ROI, Break-Even, Commission, Cost per Unit, Depreciation, Invoice, Markup, Operating Margin, Partnership Profit Split, Payback Period, Working Capital) + 10 education tools (CGPA to Percentage, Percentage to CGPA, GPA, Grade, Marks Percentage, Aggregate, College Fee, Exam Score, Scholarship Eligibility, Study Hours)
- **Phase 4 (Date/Time + Utility)**: 10 datetime tools (Date Difference, Time Zone Converter, Work Days, Date Formatter, Date to Day, Week Number, Time Duration, Unix Timestamp, Countdown, Age in Days) + 8 utility tools (Tip, Fuel Cost, Electricity Bill, Gold Price, Bill Split, LPG Subsidy, Paint, Rain Water Harvesting)
- **5 new category pages**: `converters.njk`, `math.njk`, `business.njk`, `education.njk`, `datetime.njk`
- **Mega-menu navigation** — dropdown showing all 8 categories with tool counts
- **Tools directory page** (`/tools/`) — searchable, filterable listing of all 100 tools with category pills
- **Subcategory grouping** — Finance (5), Health (4), Business (3) categories group tools into sections
- **`categories.json`** — new data file driving category pages, mega-menu, footer, and sidebar
- **`category-grid.njk`** partial — reusable grid with automatic subcategory grouping
- **FAQs for all 100 tools** — 3 FAQ entries per tool in tools.json, rendered as FAQPage JSON-LD schema
- **Trending/badge system** — tools.json `trending` and `badge` fields for homepage highlighting
- **Print stylesheet** — `@media print` rules strip navigation, sidebar, buttons for clean printouts
- **Unit converter retirement** — old `/utility/unit-converter/` retired with redirect to `/converters/`
- **`restoreFromURL()` hardening** — number inputs validated with `parseFloat` before restoration

### Changed
- **Build output**: 22 pages → 117 pages (100 tools + 8 categories + 9 static pages)
- **Build time**: ~0.35s → ~0.6s (100 tools)
- **Sitemap**: 22 URLs → 114 URLs
- **tools.json**: 12 entries → 100 entries with expanded schema (keywords, faqs, subcategory, trending, badge, lastUpdated)
- **Sitemap dates** updated to 2026-03-31
- **CSS**: ~1700 lines → ~1900 lines (new category grid, mega-menu, directory styles)

### Removed
- **All decorative emoji** — removed from templates, data files, tool frontmatter, inline JS. Site uses text-only labels for a professional, non-AI appearance. Zodiac Unicode symbols (♈♉♊) retained in age calculator as functional data.

---

### Added (UI/UX Revamp — pre-expansion)
- **Design token scales** — spacing (`--space-1` to `--space-16`), typography (`--text-xs` to `--text-2xl`), easing (`--ease-out`, `--ease-spring`) CSS custom properties. (`src/css/global.css`)
- **Auto-calculate** — 8 simple tools (BMI, percentage, discount, unit-converter, age, EMI, GST, SIP) auto-compute results on input with 300ms debounce via `initAutoCalc()`. Calculate button hidden with `.auto-hidden` class. (`src/js/utils.js`, `src/tools/*.njk`)
- **Scroll-reveal** — `.reveal` / `.reveal.visible` CSS + `IntersectionObserver` JS for progressive homepage section disclosure. (`src/css/global.css`, `src/templates/base.njk`)
- **Result pop animation** — `@keyframes resultPop` micro-animation on `.result-value` updates via `setResult()`. (`src/css/global.css`, `src/js/utils.js`)
- **Theme transitions** — `html.theme-transitioning` class (350ms) for smooth dark/light switch without flash. (`src/css/global.css`, `src/templates/base.njk`)
- **Slider sync** — `initSliderSync()` utility keeps `<input type="range">` and text inputs in two-way sync. (`src/js/utils.js`)
- **Animate value** — `animateValue()` count-up utility with ease-out cubic for numeric results. (`src/js/utils.js`)
- **Scroll to results** — `scrollToResults()` with one-shot guard (`_resultsRevealed`) to prevent jitter during auto-calc updates. Reset on form reset. (`src/js/utils.js`)
- **`.btn-secondary`** — secondary button style for reset/clear actions. (`src/css/global.css`)
- **Focus-visible** — keyboard-only focus outline styles on interactive elements. (`src/css/global.css`)
- **Accessible errors** — `validateNum()` sets `role="alert"` on error messages for screen reader announcements. (`src/js/utils.js`)

### Added (Previous)
- **CSS animation system** — 5 `@keyframes` (`fadeInUp`, `fadeIn`, `scaleIn`, `slideDown`, `pulse`), staggered entrance animations for homepage bento/trending/category cards, tool page fade-in, results reveal (scaleIn hero, staggered cards), badge pulse. All wrapped in `@media (prefers-reduced-motion: no-preference)`. Full reduced-motion kill-switch. (`src/css/global.css`)
- **Card hover lift** — spring-bounce `translateY(-4px)` + `shadow-lg` on `.bento-card`, `.trending-card`, `.cat-card` with `cubic-bezier(0.34, 1.56, 0.64, 1)`. Icon scale+rotate on parent hover. (`src/css/global.css`)
- **Button interactions** — hover `translateY(-1px)` with spring easing, active `scale(0.98)`, primary button glow shadow. (`src/css/global.css`)
- **Micro-interactions** — search dropdown slideDown, sidebar link padding-left slide, sidebar explore fill-on-hover, tab button lift, theme toggle rotate(15deg), calculator focus-within glow, related tool links slide. (`src/css/global.css`)
- **Header glassmorphism** — `backdrop-filter: blur(12px)` + `color-mix(in srgb, var(--color-bg) 85%, transparent)` background. (`src/css/global.css`)
- **Mobile sidebar smoothing** — Material Design easing `cubic-bezier(0.4, 0, 0.2, 1)`, backdrop opacity transition replacing `display:none` toggle. (`src/css/global.css`)
- **Theme transition polish** — `body` transition on `background 0.3s, color 0.3s` for smooth dark/light switch. Input focus `border-color`/`box-shadow` transitions upgraded to `0.2s ease`. (`src/css/global.css`)
- **Anton display font** — self-hosted `anton-regular.woff2` (18KB, latin subset) with `@font-face` and `font-display: swap`. Applied to logo only via `--font-display` CSS variable. (`src/css/global.css`, `src/static/fonts/anton-regular.woff2`)
- **Brand logo redesign** — `FIGURETOOLS` in all-caps Anton, split as `<span class="logo-mark">FIGURE</span><span class="logo-accent">TOOLS</span>`. Light: black+blue, Dark: white+blue. (`src/templates/base.njk`, `src/css/global.css`)
- **Hero gradient glow** — soft `radial-gradient` pseudo-element behind homepage hero text using `--color-primary-light`. Auto-adapts to dark mode. (`src/css/global.css`)
- **Left accent borders** — 3px `border-left` in primary blue on `.tool-calculator` and `.result-hero`, softer primary-light on `.info-card` for visual hierarchy. (`src/css/global.css`)

### Changed (UI/UX Revamp)
- **Single-column tool layout** — tools use a focused 680px calculator width within 860px page max-width, info panel moved below calculator as `.tool-aside`. (`src/templates/tool.njk`, `src/css/global.css`)
- **Conditional sidebar** — sidebar hidden on tool pages via `isToolPage` flag; app layout gets `app-layout--no-sidebar` class. (`src/templates/base.njk`, `src/css/global.css`)
- **Unified hover easing** — all card hovers standardized to `var(--ease-out)` (Material decelerate) with `translateY(-2px)`. Tab buttons fixed from hardcoded spring easing. (`src/css/global.css`)
- **WCAG AA color contrast fix** — `--color-text-muted` changed from `#9ca3af`/`#64748b` to `#737b8b`/`#8293a7` (4.55:1+ contrast ratio). (`src/css/global.css`)
- **Mobile touch targets** — form inputs/selects now have `min-height: 48px` on mobile. (`src/css/global.css`)
- **Label consolidation** — all form labels use `--color-text-secondary` (not blue), consistent sizing. (`src/css/global.css`)
- **Results container** — added `tabindex="-1"` and `aria-live="polite"` for accessibility. (`src/templates/tool.njk`)
- **Homepage inline styles removed** — replaced with `.mt-section` utility class. (`src/index.njk`)

### Removed (UI/UX Revamp)
- **Dead CSS** — orphaned `.btn-share`, `.btn-share-blue`, `.btn-copy` rules removed. `.calc-form .btn-outline` replaced with `.btn-secondary`. Duplicate `prefers-reduced-motion` block removed. (`src/css/global.css`)
- **HOT badge pulse** — animation killed for calmer editorial tone. (`src/css/global.css`)

### Fixed (UI/UX Revamp)
- **Auto-calc button hiding** — switched from inline `style.display="none"` (persists through reset) to `.auto-hidden` CSS class (resetable). (`src/js/utils.js`, `src/css/global.css`)
- **Scroll jitter** — `scrollToResults()` now fires only once on first result reveal, prevents constant scrolling during debounced auto-calc. (`src/js/utils.js`)

### Changed — resting shadow upgraded from `shadow-xs` to `shadow-md` for elevated feel. (`src/css/global.css`)
- **Open Graph images** (`og:image`, `og:image:width/height/alt`) on all pages with `og-default.png` (1200×630) as default fallback. Per-page `ogImage` frontmatter variable wired for future use. (`src/templates/base.njk`, `src/static/og-default.png`)
- **Twitter Card upgrade** — changed from `summary` to `summary_large_image` with `twitter:image` tag. (`src/templates/base.njk`)
- **Hreflang tags** — self-referential `en-IN` + `x-default` on all pages for locale targeting. Changed `<html lang="en">` to `<html lang="en-IN">`. (`src/templates/base.njk`)
- **PWA manifest** (`manifest.json`) with app name, SVG icon, theme/background colors, standalone display. (`src/static/manifest.json`, `src/templates/base.njk`)
- **Theme-color meta tag** (`#1a56db`) for browser chrome and PWA. (`src/templates/base.njk`)
- **Sitemap link** in `<head>` — `<link rel="sitemap">` for crawler discovery. (`src/templates/base.njk`)
- **Dynamic robots meta** — defaults to `index, follow`, overridable via `robots` frontmatter variable. (`src/templates/base.njk`)
- **Enhanced 404 page** — popular tool links (EMI, SIP, Income Tax, BMI), category browse links, styled card layout. Added `noindex, nofollow` robots directive. (`src/404.njk`)

### Changed
- **Meta descriptions** extended to 150-160 characters across all 20 pages for optimal Google SERP display. (`src/*.njk`, `src/tools/*.njk`, `src/_data/tools.json`)
- **Meta titles** trimmed to ≤60 characters across all pages to prevent SERP truncation. (`src/*.njk`, `src/tools/*.njk`, `src/_data/tools.json`)
- **`site.json`** — added `siteImage` field for OG image default. (`src/_data/site.json`)

### Previous (Unreleased)
- **Enhanced About page** with 5 new sections: tool stats row (12 tools, 3 categories, 0 sign-ups), methodology (official sources, cross-checked, up-to-date), "Who we are" team section, FAQ (5 collapsible `<details>` items), and styled contact CTA block. (`src/about.njk`, `src/css/global.css`)
- **FAQPage JSON-LD** structured data on About page for Google rich results — 5 Q&A pairs covering pricing, privacy, accuracy, FY support, and tool suggestions. (`src/about.njk`)
- **About page CSS** — `.about-stats` (flex stat cards), `.about-faq` (custom details/summary with +/− indicator), `.about-cta` (primary-light CTA card with pill link), mobile responsive stacking. (`src/css/global.css`)
- **Dark mode** with system preference auto-detection and manual sun/moon toggle in header. Theme persists via localStorage. Flash of unstyled content prevented with inline `<head>` script. All CSS tokens overridden via `html[data-theme="dark"]`. (`src/css/global.css`, `src/templates/base.njk`)
- **JSON-LD structured data**: Organization schema (global), WebApplication schema (per tool), BreadcrumbList schema (per tool). (`src/templates/base.njk`, `src/templates/tool.njk`)
- **Breadcrumb navigation** on all tool pages — Home › Category › Tool. CSS-styled with BreadcrumbList JSON-LD. (`src/templates/tool.njk`, `src/css/global.css`)
- **Related tools section** auto-generated in tool sidebar — shows all tools from the same category. (`src/templates/tool.njk`)
- **SVG favicon** — blue rounded-rect with "Z" lettermark. Linked in `<head>` with `.ico` fallback. (`src/static/favicon.svg`, `src/templates/base.njk`)
- **Skip-to-content link** — visible on keyboard focus for accessibility. (`src/templates/base.njk`, `src/css/global.css`)
- **Meta tags**: `og:locale` (en_IN), `meta author`, favicon link tags. (`src/templates/base.njk`)
- **`aria-live="polite"`** on calculator results container for screen reader announcements. (`src/templates/tool.njk`)
- **Project documentation** following 6-layer blueprint: PROJECT_BLUEPRINT.md, APP_STATE.md, DECISIONS.md, discussion diary, README.md, CHANGELOG.md. (`context/`, `README.md`)

---

## [1.0.0] — 2026-03-30

### Added
- **12 calculator/converter tools** with full computation logic and 200-300 word SEO content each:
  - Finance: EMI, SIP, GST, EPF, Income Tax (Old vs New regime, FY 2025-26 & 2026-27), HRA, Salary Slip (all Indian states PT)
  - Health: BMI (Indian-adjusted cutoffs)
  - Utility: Percentage, Age, Discount, Unit Converter
- **Homepage** with "Accuracy, *Defined.*" hero, search bar, bento grid (Finance/Health/Utility/Unit Conversion), trending tools (EMI HOT, BMI, SIP), methodology section
- **3 category pages** (Finance, Health, Utility) with hero + card grid
- **4 static pages** (About, Contact, Privacy, Terms)
- **XML sitemap** auto-generated from tools.json with priority levels
- **robots.txt** allowing all crawlers with sitemap reference
- **404 error page**
- **Editorial sidebar layout** — sticky sidebar with toolbox/trending links, header with nav pills + live search dropdown
- **Design system** — CSS custom properties for all colours, typography, spacing, shadows, radii
- **Mobile/tablet responsive** — 3 breakpoints (1024/768/480px), sidebar becomes slide-out drawer with backdrop overlay, hamburger menu, mobile nav
- **Shared utilities** — `utils.js` with Indian currency formatting, input validation, URL state persistence, share buttons
- **Open Graph + Twitter Card meta tags** on all pages
- **Canonical URLs** on all pages

### Technical
- Eleventy 3.1.5 with Nunjucks templating
- Zero production dependencies (2 devDependencies)
- 22 static HTML files output in ~0.14 seconds
- Sub-50KB estimated page weight
