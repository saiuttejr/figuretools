# Changelog

All notable changes to figuretools.com will be documented in this file.

Format follows [Keep a Changelog](https://keepachangelog.com/) and [Semantic Versioning](https://semver.org/).

---

## [Unreleased]

## [8.1.0] — 2026-04-27

### Added — Phase 4A-D: Decision Layer, Engagement & Monetisation Prep

This release adds the **interpretation tier system**, **slider-synced inputs**, **seasonal urgency banners**, **WhatsApp share enrichment**, **category in-grid ad slots**, **search icon fix**, and **expanded tests**.

**Phase 4A — Slider Sync & Interpretation Tiers**
- **Slider sync on salary-calculator** — 4 range sliders (annualCTC ₹3L–₹1Cr, basicPercent 10–100%) in both VS-mode columns, wired via `FT.initSliderSync()`
- **Slider sync on home-loan-eligibility-calculator** — 8 range sliders (monthlySalary, existingEMIs, rate, tenure × 2 VS columns) wired via `FT.initSliderSync()`
- **Interpretation tiers on 46 tools** — Data-driven result context cards (`tools.json → tool.njk → .interpretation-card`). Each tool gets a title, intro paragraph, and 3–5 labelled tiers with range, tone (`good`/`info`/`warn`/`danger`), and plain-language message. Coverage: 12 finance, 8 health, 11 business, plus 15 pre-existing tools.

**Phase 4B — Share Upgrade & Seasonal Banners**
- **WhatsApp share enrichment** — Share handler now checks for `#resultSummary` element and appends its text after the URL, giving recipients context without visiting the page
- **Seasonal urgency banners** — Data-driven banner system in `tool.njk`. Configured per tool in `tools.json` with `seasonal.emoji`, `seasonal.message`, `seasonal.startMMDD`, `seasonal.endMMDD`. JS checks current date against range (supports year-wrap), respects localStorage dismiss (`seasonal_dismissed_{slug}`). CSS in `_components.css`. 3 tools configured: salary-calculator (Mar–May appraisal season), income-tax-calculator (Apr–Jul ITR filing), gst-calculator (Jan–Dec year-round)

**Phase 4C — Category Ad Slots & Search Fix**
- **Category in-grid ad slots** — `ad-slot--cat-mid` div inserted after every 2nd subcategory section in `category-grid.njk` (finance, health, business pages). Uses `divisibleby(2)` Nunjucks filter with `not loop.last` guard. `aria-hidden="true"`, `data-ad-size="responsive"`.
- **Search icon spinner fix** — Header search SVG was 14×14px with stroke-width 2, making the circle look like a loading spinner. Fixed to 16×16px, stroke-width 2.5, `stroke-linecap="round"` for a crisper magnifying-glass appearance. CSS `.search-icon` dimensions updated to match.

**Phase 4D — Test Hardening**
- **Schema tests** — 3 new tests in `tools-schema.test.js`: interpretation tier structure validation (title, intro, tiers array with label/message/tone), minimum 20 tools with interpretation, seasonal field structure (message, startMMDD/endMMDD as 4-digit strings)
- **Utils tests** — 2 new `describe` blocks in `utils.test.js`: `initVsMode` (3 tests: namespace registration, no-crash on missing elements, toggle compare class) and `WhatsApp share with resultSummary` (1 test: initShareButtons registration)

### Changed
- `src/_data/tools.json` — 46 tools now have `interpretation` object (title, intro, tiers[]); 3 tools have `seasonal` object
- `src/tools/salary-calculator.njk` — 4 range sliders added (2 inputs × 2 VS columns) with `initSliderSync()` calls
- `src/tools/home-loan-eligibility-calculator.njk` — 8 range sliders added (4 inputs × 2 VS columns) with `initSliderSync()` calls
- `src/js/utils.js` — WhatsApp share handler upgraded to append `#resultSummary` text
- `src/templates/tool.njk` — Seasonal banner HTML block + client-side date-range JS with localStorage dismiss
- `src/css/partials/_components.css` — `.seasonal-banner` styles (flex layout, accent background, close button)
- `src/templates/partials/category-grid.njk` — In-grid ad slot after every 2nd subcategory section
- `src/templates/base.njk` — Search icon SVG: 16×16, stroke-width 2.5, stroke-linecap round
- `src/css/partials/_layout.css` — `.header-search .search-icon` dimensions updated to 16px

### Build / Test Status
- **Build**: 120 files (Eleventy 3.1.5)
- **Tests**: 473 tests / 17 files (vitest) — up from 466

## [8.0.0] — 2026-04-26

### Changed — Decision-Brand Repositioning (Phases 0–3)

This release transforms figuretools.com from a generic calculator directory into a **decision-brand** — tools that help users make financial and life decisions, not just crunch numbers. Encompasses Phases 0 (strategic repositioning), 1 (de-emphasize low-value tools), 1.5 (Plausible analytics), 2 (embed mode, vs-mode, cross-linking, slider sync), and 3 (ad loader, FOUC fix, SEO touches).

**Phase 0 — Strategic Repositioning**
- Repositioned 67 tools as "active" decision-making tools; 33 commodity tools de-emphasized (noindex, removed from sitemap/search, hidden from directory)
- `tools.json` updated: `deemphasized: true` flag on 33 tools; `nextTools[]` array for cross-linking decision journeys
- Plausible Analytics integrated (`script.tagged-events.js`) with 5 custom events and 20-cap per session via `FT.track()`

**Phase 1 — Embed Mode & VS-Mode**
- Embed mode via `?embed=1` query param: CSS-level chrome hiding (header, sidebar, footer stripped before paint via `html.is-embed` class)
- `src/static/embed.js` — standalone loader for third-party sites (no FT dependency)
- `src/pages/embed.njk` — embed documentation page
- VS-mode (Compare) pattern for financial tools: side-by-side scenario comparison with toggle
- `initVsMode()` centralized in `utils.js` — eliminates per-tool IIFE duplication
- `initSliderSync()` — range sliders synced to text inputs for tactile scenario exploration
- Embed event forwarding via `postMessage` for analytics on embedding partner sites

**Phase 2 — FOUC Prevention (Critical Fix)**
- Root cause: `global.css` loaded async via `preload+onload`; all visibility-hiding rules (`.hidden`, `.mega-menu`, `.mobile-menu-btn`, `.currency-menu`, `.sidebar`) were ONLY in async CSS — elements flashed visible during load gap
- Fix: expanded `src/templates/critical.css` (~500 bytes) with `display:none` rules for all JS-toggled interactive elements
- Added footer defensive grid rules to critical CSS
- Switched CSS loading from `preload+onload` to `media="print" onload="this.media='all'"` pattern (more reliable async loading)

**Phase 3 — Ad Loader System**
- Created `src/js/ad-loader.js`: IntersectionObserver lazy loading, format selection (leaderboard/medium-rect/responsive), embed skip, `FT_AD_REFRESH` export with 30s cooldown
- Wired into `base.njk` (gated on `site.adsenseApproved === true`, currently `false` — zero impact until approval)
- Ad refresh in `initVsMode()` for in-results slot on compare toggle
- Added `adConfig` to `site.json`: `{ maxSlotsPerPage: 3, refreshOnCompare: true, stickyMobileAnchor: false }`

**Phase 4 — SEO Finishing Touches**
- SearchAction JSON-LD on homepage for Google sitelinks search box (`/tools/?q={search_term}`)
- CollectionPage JSON-LD on homepage
- `twitter:site` meta tag from `site.twitterHandle`
- SW cache bumped to `ft-v3-2026-04-26`

### Added
- `src/js/ad-loader.js` — lazy ad loading with IntersectionObserver
- `src/static/embed.js` — standalone embed loader for third-party sites
- `src/pages/embed.njk` — embed mode documentation page
- `site.json`: `adConfig`, `twitterHandle`, `plausibleDomain` fields
- Eleventy filters: `activeTools`, `activeByCategory`, `toolScope`

### Changed
- `src/templates/critical.css` — expanded with FOUC-preventing display:none rules (~500 bytes added)
- `src/templates/base.njk` — CSS loading strategy (print+onload), ad-loader script tag (gated), twitter:site meta
- `src/js/utils.js` — `~1080 lines` (was ~545): added `FT.track()`, `initVsMode()`, `initSliderSync()`, embed detection, ad refresh on vs-mode toggle
- `src/_data/site.json` — added adConfig, twitterHandle; removed newsletter config
- `src/index.njk` — SearchAction + CollectionPage JSON-LD schemas
- `src/static/sw.js` — cache version `ft-v3-2026-04-26`
- `src/css/partials/_components.css` — embed-mode hiding rules, vs-mode toggle styles, slider-sync styles
- `eleventy.config.js` — `activeTools`, `activeByCategory`, `toolScope` filters added

### Removed (Blog & Newsletter — built then killed)
- Blog engine was built (post.njk, blog.njk, feed.njk, blog collection, readingTime filter, blog CSS, blog nav link, sitemap entries, draft placeholder post) then **removed** per user decision — not needed for current phase
- Newsletter signup was built (partial template, JS handler in utils.js with localStorage queue/honeypot/dedup/Plausible event, newsletter CSS, tool.njk + blog placement) then **removed** per user decision
- Deleted files: `src/templates/post.njk`, `src/blog.njk`, `src/feed.njk`, `src/templates/partials/newsletter-signup.njk`, `src/content/blog/`

### Build / Test Status
- **Build**: 120 files (Eleventy 3.1.5)
- **Tests**: 466 tests / 17 files (vitest)

## [7.3.0] — 2026-04-23

### Changed — Editorial Tool-Page Reskin (Round 1 + Round 2)

**Layout: 3-column → unified Calculator Card + editorial river**

The previous tool-page layout (form | results | meta-rail) felt cramped at 1207px and left the right-side rail dominated by an empty 600px ad slot. Replaced with a unified 2-column Calculator Card and full-width editorial sections below.

- **`tool-card` primitive** — `src/templates/tool.njk` 3-col `.tool-body` wrapper replaced with 2-col `.tool-card` (form left, results right) using a vertical divider. Results column tinted with `var(--color-bg-alt)` so the answer side reads as primary. Form-col padding `clamp(1.25rem, 2.5vw, 2rem)`. Stacks at `<960px` (form on top, divider becomes horizontal). (`src/css/partials/_components.css`, `src/css/partials/_responsive.css`)
- **Meta-rail dropped entirely** — Old `<aside class="tool-meta-rail">` (formula card + half-page ad + TOC + footnote) removed. Bottom `<details id="panelFormula">` accordion also removed. (`src/templates/tool.njk`)
- **Inline `tool-section--formula`** — Formula promoted to a full-width `<section>` with serif H2 (`tool-section__heading`, `var(--font-display)` clamp size), narrow editorial measure (max-width 80ch), and "Reference" eyebrow (`tool-section__eyebrow`). Preserves `#panelFormula` anchor. (`src/templates/tool.njk`, `src/css/partials/_components.css`)
- **`tool-aftercard` editorial river** — Round 2 lifted `.scenario-strip`, `.interpretation-card`, and `.next-step-card` out of the cramped right-half of `.tool-card` into a new full-width `<section class="tool-aftercard hidden" id="toolAftercard">` rendered below the card and above the formula section. Hidden by default; revealed by `showResults()`; re-hidden on reset. Max-width 90ch, vertical flex column, gap `clamp(1.25rem, 2.5vw, 2rem)`. (`src/templates/tool.njk`, `src/js/utils.js`)
- **Result hero promotion** — `.tool-card .result-card.highlight` spans full width of the results grid with display-serif numeric (`var(--font-display)`, `clamp(2rem, 3.5vw + 0.5rem, 3rem)`, weight 600, letter-spacing −0.02em) and a 4px primary accent left-bar. Other `result-card` items collapse to a compact label/value strip below with top border separators. (`src/css/partials/_components.css`)
- **`result-summary` restyled inside card** — Now an italic editorial eyebrow above the hero (`var(--font-display)`, italic, 1rem, secondary color) instead of the legacy beige callout box. (`src/css/partials/_components.css`)
- **Scenario strip full-width restyle** — Inside `.tool-aftercard`, tiles enlarge (`padding: 1rem 0.875rem`, value `font-size: 1.375rem`, gap `0.875rem`) and stack 1-column at `<720px`. (`src/css/partials/_components.css`)
- **Formula section editorial tightening** — `.tool-section--formula .formula-reference` strips its accordion-era chrome (transparent background, no padding, line-height 1.65). H3/H4 use display serif. `pre`/`code`/`.formula-block` get a left-accent callout treatment (3px primary border, `var(--color-bg-alt)` background, padded 1rem/1.25rem). (`src/css/partials/_components.css`)

**Sidebar: auto-collapsing rail on tool pages**

- **`<body data-page-type="tool">` attribute** — `src/templates/base.njk` body tag now emits `data-page-type="tool"` when `isToolPage` is truthy, enabling page-type-scoped CSS.
- **`--sidebar-collapsed-width: 56px`** added to design tokens. (`src/css/partials/_variables.css`)
- **Auto-collapse behavior** — At `min-width: 769px`, `body[data-page-type="tool"] .sidebar` collapses to 56px with all children visibility-hidden. Hover or focus-within expands to 220px with elevated `--shadow-md`. Zero JS, 200ms transition. (`src/css/partials/_layout.css`)
- **Chevron + "Browse" hint** — Collapsed rail shows a `›` chevron at top + small vertical "Browse" label (Round 2 upgrade from the original vertical "Tools" text). Both pseudos fade out on hover/focus. `cursor: pointer` cue on the rail. (`src/css/partials/_layout.css`)

**Empty ad slots no longer take up space**

- **`.ad-slot { display: none }` by default** — Reservations only become visible when AdSense fills the slot (`[data-ad-loaded="true"]`). Removes the empty 300×600 / 728×90 boxes that previously dominated layouts. (`src/css/partials/_editorial.css`)

### Added — Google AdSense Integration (Verification Phase)

- **AdSense loader gated by feature flags** — `src/templates/base.njk` head emits `<meta name="google-adsense-account">` + async `adsbygoogle.js` loader when `site.adsenseClient` is set AND (`site.adsenseApproved` OR `site.adsenseVerifying`). No `<ins>` ad units yet — verification-only mode avoids unfilled boxes during AdSense site review. (`src/templates/base.njk`)
- **Site flags** — `adsenseClient: "ca-pub-2931660375656047"`, `adsenseVerifying: true`, `adsenseApproved: false` added to `src/_data/site.json`. Flip `adsenseApproved` after AdSense approval to switch from verification mode to live ads.
- **`/ads.txt`** — Created at `src/static/ads.txt` (deploys to site root via passthrough) with publisher line `google.com, pub-2931660375656047, DIRECT, f08c47fec0942fa0`.
- **CSP allowlist for AdSense** — `src/static/_headers` Content-Security-Policy expanded with `pagead2.googlesyndication.com`, `*.googlesyndication.com`, `*.googleadservices.com`, `*.google.com`, `*.doubleclick.net`, `*.gstatic.com` across `script-src`, `style-src`, `img-src`, `connect-src`, `frame-src`. (Note: `_headers` is a Netlify/Cloudflare Pages convention; Vercel ignores it. Still applied at the Eleventy level for future deployment portability.)

### Changed — Contact Page Rewrite

- **GitHub-issues-only support model** — `src/contact.njk` rewritten. Removed `hello@figuretools.com` mailto + Formspree placeholder (no inbox infrastructure exists). Two prominent CTAs link to `https://github.com/saiuttejr/figuretools-feedback/issues/new?...` (Report wrong result / Suggest calculator) plus an explicit "Email support is not currently offered" note.

### Fixed — Production Deployment Issues

**Stale Service Worker serving 0-byte cached CSS:**
- **SW version bump** — `VERSION` constant in `src/static/sw.js` advanced from `'ft-v1'` to `'ft-v2-2026-04-23'`. The activate handler deletes any cache key not matching the new version, forcing all clients to re-fetch fresh shell + assets after activation.
- **Auto-update + auto-reload** — `src/templates/base.njk` SW registration now: (a) calls `reg.update()` on every page load to proactively re-check `sw.js`; (b) posts `{ type: 'SKIP_WAITING' }` to any waiting/installed worker so it activates immediately; (c) listens for `controllerchange` and reloads the page once so fresh CSS/JS apply without manual refresh. Existing `SKIP_WAITING` message handler in `sw.js` already supported this contract.

**Font 404 (`/static/fonts/anton-regular.woff2`):**
- Eleventy passthrough mounts `src/static` at site root `/`, so the font deploys to `/fonts/anton-regular.woff2` — not `/static/fonts/...`. Updated all 4 stale references: preload link in `src/templates/base.njk`, `@font-face` `src` in `src/css/partials/_variables.css`, inline critical-CSS `@font-face` in `src/templates/critical.css`, and SW shell precache in `src/static/sw.js`.

**`global.css` deploying as 0 bytes on Vercel (root cause of "site looks broken in production"):**
- `src/css/global.css` is purely a chain of `@import url('partials/_xxx.css')` statements. `clean-css` v5 with `level: 2` was attempting to inline those imports during post-build minification; on Vercel's Linux build environment the inlining failed silently and overwrote `_site/css/global.css` with empty output (locally on Windows it left the file alone — different cwd resolution behavior). Browsers then fetched a 200 OK / 0-byte stylesheet, no styles loaded, page rendered unstyled.
- **Fix in `scripts/minify-assets.js`**: added `inline: false` to the `CleanCSS` constructor (preserves `@import` statements; browser fetches each partial individually) and a defensive guard `result.styles.length > 0` before overwriting any file (never replace a non-empty source with an empty minified output, even when no errors are reported).

### Build / Test Status
- **Build**: 119 files (Eleventy 3.1.5)
- **SEO check**: 118 pages — all required meta + JSON-LD present
- **Tests**: 453 tests / 17 files (vitest)

### Files Modified
- `src/templates/tool.njk` — `.tool-card` 2-col wrapper, meta-rail removed, inline `tool-section--formula`, `tool-aftercard` lifted secondaries
- `src/templates/base.njk` — `data-page-type="tool"` body attr, AdSense loader (gated), font preload path, SW auto-update + auto-reload registration
- `src/templates/critical.css` — `@font-face` path → `/fonts/`
- `src/contact.njk` — GitHub-issues-only rewrite
- `src/_data/site.json` — `adsenseClient`, `adsenseVerifying`, `adsenseApproved` flags
- `src/css/partials/_variables.css` — `--sidebar-collapsed-width`, font src path → `/fonts/`
- `src/css/partials/_layout.css` — sidebar auto-collapse + chevron/Browse hint
- `src/css/partials/_components.css` — `.tool-card`, `.tool-form-col`, `.tool-results-col`, `.tool-section`, `.tool-section--formula`, `.tool-section__eyebrow`, `.tool-section__heading`, `.tool-aftercard`, result hero promotion, scenario-strip restyle, formula section editorial tightening, calc/result chrome neutralization inside the card
- `src/css/partials/_responsive.css` — `<960px` `.tool-card` stack rule, removed legacy `.tool-body`/`.tool-meta-rail` overrides
- `src/css/partials/_editorial.css` — `.ad-slot` hidden until `data-ad-loaded="true"`, standalone `.input-slider` styles
- `src/js/utils.js` — `showResults()` reveals `#toolAftercard`; `initResetButton()` re-hides it
- `src/static/sw.js` — `VERSION` bump, font shell-precache path → `/fonts/`
- `src/static/_headers` — CSP expanded for AdSense origins
- `src/static/ads.txt` — New (publisher verification line)
- `scripts/minify-assets.js` — `inline: false` for CleanCSS + empty-output guard

### Git
- Not yet committed (push triggers Vercel deploy)

## [7.2.0] — 2026-04-03

### Fixed — Security Hardening

**Critical — Remote Code Execution (Scientific Calculator):**
- **`new Function()` eliminated** — Scientific calculator's expression evaluator replaced with a safe recursive descent parser (`safeParse()`). The old approach used `new Function()` with a regex-based sanitizer that was bypassable, allowing arbitrary JavaScript execution via crafted URL parameters. The new parser only supports arithmetic operations (+, −, ×, ÷, ^, %, !), trig/log functions (sin, cos, tan, log, ln, sqrt), and constants (π, e). No code execution path exists. (`src/tools/scientific-calculator.njk`)

**High — Cross-Site Scripting (3 tools):**
- **Bill Split Calculator XSS fix** — Person names from text inputs were concatenated into HTML via `innerHTML` without escaping. Now uses `escapeHtml()`. (`src/tools/bill-split-calculator.njk`)
- **Invoice Calculator XSS fix** — Item names from text inputs were concatenated into HTML via `innerHTML` without escaping. Now uses `escapeHtml()`. (`src/tools/invoice-calculator.njk`)
- **Study Hours Calculator XSS fix** — Subject names from text inputs were concatenated into HTML via `innerHTML` without escaping. Now uses `escapeHtml()`. (`src/tools/study-hours-calculator.njk`)

**Medium — Missing Security Headers:**
- **Cloudflare `_headers` file added** — Applies to all pages on deployment: `Content-Security-Policy` (default-src 'self', script-src 'self' 'unsafe-inline', frame-ancestors 'none'), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera, microphone, geolocation denied). (`src/static/_headers`)

### Added
- **`escapeHtml()` utility** — New function in `utils.js` (~545 lines) that escapes `& < > " '` for safe HTML string construction. Exposed on `FT` namespace and as global alias. (`src/js/utils.js`)
- **ESLint global** — `escapeHtml` added to ESLint project globals. (`eslint.config.mjs`)

## [7.1.0] — 2026-04-03

### Added — Testing System Overhaul

**Formula Module Extraction:**
- **43 pure-function formula modules** extracted from inline `.njk` `<script>` blocks into `src/js/formulas/` — importable, testable ES modules organized by category:
  - `finance/` — 19 modules: emi, sip, compound-interest, income-tax (calcSlabTax + calcHRA), gst, simple-interest, fd, rd, ppf, nps, cagr, roi, gratuity, home-loan-eligibility, tds, lumpsum, swp, inflation, discount
  - `health/` — 9 modules: bmi (Indian + WHO categories), bmr (Mifflin-St Jeor + Harris-Benedict), tdee, body-fat (US Navy method), ideal-weight (Devine/Robinson/Miller/Hamwi), heart-rate (Karvonen), macros, protein, water-intake
  - `business/` — 10 modules: break-even, commission (flat + tiered), cost-per-unit, depreciation (SLM + WDV), markup, profit-margin, operating-margin, partnership, payback-period (equal + unequal), working-capital
  - `converters/` — 5 modules: temperature, length (incl. Indian units: gaj, hath, angul), weight (kg-based, incl. masha, ratti), area (incl. gunta, cent, kanal, marla), number-system

**Test Suite Expansion (170 → 381 tests):**
- **14 new test files** added (16 total), organized into `tests/formulas/`, `tests/data/`, `tests/filters/`:
  - `tests/data/` — 3 files: tools-schema (9 tests), categories-schema (6 tests), tax-config (13 tests) — validate JSON data file structure, uniqueness, cross-references
  - `tests/formulas/finance/` — 7 files: emi (8), sip (5), compound-interest (6), income-tax (14), gst (5), misc-finance (17), investment (11) — covering FD, RD, PPF, NPS, SWP, CAGR, ROI, gratuity, home-loan, TDS, lumpsum, inflation, discount
  - `tests/formulas/health/` — 1 file (38 tests): BMI, BMR, TDEE, body fat, ideal weight, heart rate zones, macros, protein, water intake
  - `tests/formulas/business/` — 1 file (22 tests): break-even, commission, depreciation, markup, profit-margin, operating-margin, partnership, payback-period, working-capital
  - `tests/formulas/converters/` — 1 file (39 tests): temperature, length (incl. Indian units), weight (incl. Indian units), area (incl. Indian units), number-system, null-safety for invalid units
  - `tests/filters/` — 1 file (18 tests): Eleventy custom filter validation (inr, jsonify, truncate, findCategory, populatedCategories, byCategory, trending, searchData)
- **`test:coverage`** npm script added for coverage reporting

### Changed
- **`package.json`** — Added `test:coverage` script

## [7.0.0] — 2026-04-02

### Added — SEO, Performance & Discoverability Audit (Phases 1–3)

**Phase 1 — Critical Accessibility Fixes:**
- **Color contrast fix** — `--color-text-muted` updated from `#737b8b` (4.1:1) to `#5f6775` (~5.2:1 on white) in light mode, and from `#8293a7` to `#9ba8b9` (~5.1:1 on `#0f172a`) in dark mode. Now passes WCAG AA 1.4.3 Contrast Minimum. (`_variables.css`)
- **Results `role="status"`** — Added `role="status"` to `#resultsContent` (inner results div) so screen readers properly announce calculation results when they appear. Placed on inner div to avoid double-announcements with parent `aria-live="polite"`. (`tool.njk`)
- **Card semantics** — Category grid cards refactored from `<a><h3>` to `<article class="cat-card"><h3><a>` pattern. Full-card clickability maintained via `::after` pseudo-element overlay. Focus outline on card when inner link focused, with `@supports selector(:has(*))` progressive enhancement and `:focus-visible` fallback for older browsers. (`category-grid.njk`, `tools-directory.njk`, `_components.css`)

**Phase 2 — Search Infrastructure Improvements:**
- **Zero-results message** — Header search dropdown now shows "No tools found. Try a different term." when no matches, instead of silently hiding. New `.search-item-empty` CSS class. (`base.njk`, `_layout.css`)
- **Directory search debounce** — `/tools/` page search filter now debounced at 300ms to prevent jank when filtering 100+ cards on slower devices. (`tools-directory.njk`)
- **`Ctrl+K` / `/` search shortcut** — Global keyboard shortcut focuses header search input. Guards against firing in `<input>`, `<textarea>`, and `contenteditable` elements. (`base.njk`)

**Phase 3 — Build Pipeline & Performance:**
- **HTML minification** — Eleventy transform via `html-minifier-terser` minifies all HTML output including inline JS and CSS (collapseWhitespace, removeComments, minifyJS, minifyCSS). (`eleventy.config.js`)
- **CSS minification** — Post-build `clean-css` level 2 minification of all CSS files in `_site/`. Saves ~16.7 KB (24% reduction) across 8 CSS files. New `scripts/minify-assets.js`. (`scripts/minify-assets.js`, `package.json`)
- **Build script** — `npm run build` now runs Eleventy then `node scripts/minify-assets.js` for production-ready output. (`package.json`)

### Changed
- **`_variables.css`** — `--color-text-muted` updated (light: `#5f6775`, dark: `#9ba8b9`) for WCAG AA compliance
- **`_components.css`** — `.cat-card` refactored: `position: relative`, `:has(:focus-visible)` hover/focus, `h3 a::after` overlay, `@supports` progressive enhancement (~1020L)
- **`_layout.css`** — Added `.search-item-empty` style (~225L)
- **`tool.njk`** — `role="status"` on `#resultsContent` instead of outer `#results` div
- **`base.njk`** — Search zero-results DOM, `Ctrl+K`/`/` shortcut with `isContentEditable` guard
- **`category-grid.njk`** — `<a class="cat-card">` → `<article class="cat-card"><h3><a>` (both subcategory and flat grid variants)
- **`tools-directory.njk`** — Same card semantic fix + 300ms debounce on search input
- **`eleventy.config.js`** — Added `html-minifier-terser` transform
- **`package.json`** — Build script includes post-build minification; added `html-minifier-terser` and `clean-css` devDependencies (now 8 total)

## [6.1.0] — 2026-04-02

### Added
- **Footer branding** — "Dev by **Contra**" with GitHub and LinkedIn SVG icon links in footer-bottom-left. Flex layout with copyright on right, stacks vertically on mobile. (`base.njk`, `_components.css`, `_responsive.css`)

### Fixed
- **Education tool result summaries silent fail** — 5 tools had wrong element IDs in `_sf` summary functions (`percentResult` → `percentageResult`, `requiredScore` → `requiredResult`, `totalFees` → `totalFeesResult`, `overallGrade` → `avgResult`), causing summary text to silently return empty. (`cgpa-to-percentage-calculator.njk`, `marks-percentage-calculator.njk`, `exam-score-calculator.njk`, `college-fee-calculator.njk`, `grade-calculator.njk`)
- **Wrong CSS variable names in inline styles** — `var(--border)` → `var(--color-border)` in college-fee and study-hours dynamic tables; `var(--text-secondary)` → `var(--color-text-muted)` and `var(--primary)` → `var(--color-primary)` in scholarship-eligibility results. (`college-fee-calculator.njk`, `study-hours-calculator.njk`, `scholarship-eligibility-calculator.njk`)
- **Search icon overlapping placeholder text on mobile** — Generic 480px input `padding` shorthand was overriding `.header-search input` padding-left, causing search icon to sit on top of text. (`_responsive.css`)
- **Currency/unit icon overlapping input text on mobile** — Same 480px `padding` shorthand was overriding `.has-unit-left` (₹ prefix) and `.has-unit-right` (% / months suffix) padding, causing symbols to overlap input values. Added explicit mobile overrides for unit-prefixed inputs. (`_responsive.css`)

## [6.0.0] — 2026-04-02

### Added — UI/UX Audit & Accessibility Overhaul (Phases 1–4)

**Phase 1 — Critical Accessibility (WCAG 2.1 AA):**
- **Focus-visible states** — `:focus-visible` with `2px solid var(--color-primary)` on all interactive elements: `.btn*`, `.info-tab`, `.related-tool-link`, `.footer-col a`, `.cat-card`, `.main-nav a`, `.mega-menu-trigger`, `.nav-link`, `.mega-menu-card`, `.sidebar-link`, `.home-chip`, `.bento-card`, `.trending-card`, `.filter-pill`. (`_components.css`, `_layout.css`, `home.css`, `directory.css`)
- **Search dropdown ARIA** — `role="listbox"`, `aria-controls`, `aria-autocomplete="list"` on search inputs; `role="option"` on dropdown items. Both homepage and header search. (`base.njk`, `index.njk`)
- **Tab ARIA wiring** — Info bar tabs now have `id`, `role="tab"`, `aria-controls`, `aria-selected`; panels have `role="tabpanel"`, `aria-labelledby`. (`tool.njk`)
- **Filter pill `aria-pressed`** — Directory filter pills toggle `aria-pressed="true/false"` via JS. Match count and empty state have `aria-live="polite"`. (`tools-directory.njk`)
- **Theme toggle `aria-pressed`** — Synced on init and click. (`base.njk`)
- **Error ID standardization** — Date-difference and GPA calculator error IDs changed to kebab-case (`startDate-error`, `credits1-error`); proper `showDateErr`/`clearDateErr` with `role="alert"`. (`date-difference-calculator.njk`, `gpa-calculator.njk`)
- **Touch targets** — Theme toggle min 44×44px; `.tab-btn` min-height 44px at mobile. (`_variables.css`, `_responsive.css`)
- **Search labels** — `aria-label` on all search inputs. (`index.njk`, `tools-directory.njk`)
- **External links** — `aria-label` with "(opens in new tab)" on all `target="_blank"` links. (`about.njk`, `contact.njk`, `tool.njk`)
- **Decorative elements** — `aria-hidden="true"` on SVG icons, trust bar dividers, category icons. (`index.njk`, `about.njk`, `tool.njk`)

**Phase 2 — High-Priority UX Friction:**
- **Body text link underlines** — Links in `.tool-content`, `.static-page`, `.tool-faqs`, `.info-panel` now have `text-decoration: underline` with subtle `text-decoration-color` that darkens on hover (WCAG 2.4.4). (`_base.css`)
- **Hardcoded color removal** — `.logo-mark` uses `var(--color-text)`, dark mode uses `var(--color-bg)` and `var(--color-primary)`; print styles use `var(--color-border)` and `var(--color-text-muted)`. (`_layout.css`, `_responsive.css`)
- **Disabled state styling** — `input:disabled`, `select:disabled`, `textarea:disabled` get `opacity: 0.5; cursor: not-allowed`; `.btn:disabled` adds `pointer-events: none`. (`_components.css`)
- **Input constraint hints** — EMI calculator shows "Min ₹1,000", "0.1% – 50%", "1 – 600 months" via `.input-hint` spans. (`emi-calculator.njk`)
- **Date swap notification** — Date-difference calculator shows "Note: Start date was after end date — dates were swapped for calculation" in result summary. (`date-difference-calculator.njk`)
- **Inline error placement** — Percentage calculator divide-by-zero and zero-change errors now appear as inline validation with `role="alert"` and `aria-invalid` instead of fake results. (`percentage-calculator.njk`)
- **GPA max subjects feedback** — Shows "Maximum 8 subjects reached" message when limit hit, instead of silently hiding button. (`gpa-calculator.njk`)
- **Mega-menu arrow key navigation** — ArrowDown/ArrowUp/Home/End cycle through `a[role="menuitem"]` elements with `e.preventDefault()`. (`base.njk`)
- **Semantic stats** — About page stats converted from `<div>/<span>` to `<dl>/<dt>/<dd>` with CSS `order: -1` to keep number visually first. (`about.njk`, `_components.css`)
- **404 link structure** — Links wrapped in `<nav aria-label>` with `<ul>/<li>` structure. (`404.njk`)

**Phase 3 — Polish & Quality-of-Life:**
- **Z-index token system** — 7 tokens added to `:root`: `--z-skip` (9999), `--z-dropdown` (300), `--z-header` (200), `--z-mega-menu` (190), `--z-overlay` (180), `--z-sidebar` (150), `--z-sidebar-backdrop` (140). All 9 hardcoded z-index values replaced. (`_variables.css`, `_layout.css`, `_base.css`, `_responsive.css`, `home.css`)
- **Button transition normalization** — `.btn` mixed `0.15s`/`0.2s` standardized to `0.2s var(--ease-out)`. (`_components.css`)
- **Amortization table responsive height** — `max-height: 320px` → `min(80vh, 320px)`. (`_components.css`)
- **Result hero overflow protection** — `.result-hero-value` gets `overflow-wrap: break-word; word-break: break-word`. (`_components.css`)
- **Smart percentage formatting** — `smartFmt()` helper uses 0 decimals for whole numbers, 2 for fractions. No more "100.00" for clean results. (`percentage-calculator.njk`)
- **BMI classList fix** — `el.className = "result-value " + color` replaced with `classList.remove/add` to avoid clobbering existing classes. (`bmi-calculator.njk`)
- **GPA scale grade mapping** — Changing grading scale now proportionally maps selected grades to new scale positions instead of resetting. (`gpa-calculator.njk`)
- **Comparison table base overflow** — `display: block; overflow-x: auto` moved from responsive-only to base rule. (`_components.css`)
- **Header search flexible width** — `width: 240px` → `max-width: 240px; width: 100%`. (`_layout.css`)

**Phase 4 — Nice-to-Have Refinements:**
- **Date-diff checkbox helper text** — "Adds 1 day to the total (useful for rental or event durations)" below include-end-date checkbox. (`date-difference-calculator.njk`)
- **Trending badge `aria-label`** — `aria-label="Trending: {{ t.badge }}"` on homepage trending badges. (`index.njk`)
- **Percentage change wording** — Result label changed from "% Change from X to Y" to "Increase/Decrease from X to Y" with formula in note. (`percentage-calculator.njk`)
- **GPA running credit total** — Live "Total credits: N" display with `aria-live="polite"`, updates on every credit input. (`gpa-calculator.njk`)
- **Focus return on mega-menu close** — `closeMega()` returns focus to trigger button when menu was actually open (guarded with `wasOpen` flag). (`base.njk`)
- **Popstate URL param restore** — `createCalculator` adds `popstate` listener to restore inputs and recalculate on browser back/forward. (`utils.js`)
- **Animation frame cancellation** — `animateValue()` cancels previous `requestAnimationFrame` before starting new animation via `_animFrames` map. (`utils.js`)
- **Double-init guard** — `createCalculator()` sets `data-ft-init` on form and bails with warning on second call. (`utils.js`)
- **Mid-range tablet breakpoint** — New `(min-width: 481px) and (max-width: 768px)` media query with 2-column grids for results, categories, forms, and footer. (`_responsive.css`)

### Changed
- **`_variables.css`** — Added 7 z-index tokens; theme toggle min 44×44px
- **`_base.css`** — Added body text link underlines; skip link uses `var(--z-skip)`
- **`_layout.css`** — All z-index values use tokens; logo colors use variables; header search flexible width
- **`_components.css`** — Disabled states; `.btn` transition normalized; result-hero overflow; comparison table overflow-x; amort table responsive height; about-stat `order: -1`
- **`_responsive.css`** — Z-index tokens; mid-range tablet breakpoint; removed redundant comparison-table rule; `.tab-btn` touch target
- **`home.css`** — Home search dropdown uses `var(--z-dropdown)`
- **`directory.css`** — Filter pill `:focus-visible`
- **`utils.js`** — ~530 → ~545 lines (rAF cancellation map, double-init guard, popstate listener, duplicate `var form` removed)
- **`base.njk`** — Mega-menu arrow keys, `wasOpen` focus guard, search ARIA, theme toggle `aria-pressed`
- **`tool.njk`** — Tab ARIA wiring, WhatsApp `aria-label`, category icon `aria-hidden`
- **Responsive breakpoints** — 5 → 6 (added 481–768px mid-range tablet)
- **Build output** — 118 files in ~1.5s

### Fixed
- **Focus invisible** on keyboard navigation across all interactive elements
- **Missing ARIA roles** on search dropdowns, tabs, filter pills, theme toggle
- **Hardcoded hex colors** in logo and print styles (dark mode inconsistency)
- **No disabled state** styling on inputs/buttons
- **Date-difference silent swap** — no user notification when dates were reordered
- **Percentage calculator fake result errors** — divide-by-zero shown as result instead of validation error
- **BMI className clobber** — `el.className =` replaced all classes on result element
- **GPA scale change wipe** — changing scale reset all grades to first option
- **Arbitrary z-index values** — 7 unhierarchied values replaced with semantic tokens
- **Mixed button transition timings** — 0.15s and 0.2s in same shorthand
- **Amortization table too short** on small viewports (fixed 320px max-height)
- **Result hero value overflow** on narrow screens with large numbers
- **Percentage "100.00"** display for whole-number results
- **Comparison table horizontal scroll** only at mobile breakpoint (now base rule)
- **Header search fixed width** causing shrink issues
- **Mega-menu focus steal** — `closeMega()` called `trigger.focus()` even when menu wasn't open
- **Duplicate `var form`** declaration in `createCalculator()`
- **About page `<dd>` before `<dt>`** — invalid HTML spec ordering (fixed with CSS `order: -1`)
- **Overlapping `requestAnimationFrame`** calls in `animateValue()`

## [5.0.0] — 2026-04-01

### Added — UX Audit & Improvement (Phases 1–5)

**Phase 1 — Critical Fixes:**
- **NaN guard in `getNum()`** — returns `0` instead of `NaN` for missing/invalid inputs, preventing silent calculation failures across all 100 tools. (`src/js/utils.js`)
- **Enter key triggers calculate** — `createCalculator` factory adds `keydown` listener on form; pressing Enter runs `calcFn()` with `preventDefault()`. (`src/js/utils.js`)
- **Mobile result grid fix** — `.result-grid` switches to `grid-template-columns: 1fr` at ≤768px; `.result-hero-value` scales to `2rem`. (`src/css/partials/_responsive.css`)
- **Color-only winner fix** — `.comparison-table .winner::before { content: "✓ " }` adds non-color visual indicator alongside green highlight. Income tax recommendation text also prefixed with "✓ ". (`src/css/partials/_components.css`, `src/tools/income-tax-calculator.njk`)
- **Reduced-motion guard for shake** — `input.input-error` shake animation wrapped in `@media (prefers-reduced-motion: no-preference)`. (`src/css/partials/_components.css`)

**Phase 2 — Navigation & Discovery:**
- **"Browse All →" hero chip** — primary-colored chip in homepage hero links to `/tools/` directory. Search placeholder updated to "Try 'EMI calculator' or 'BMI'". (`src/index.njk`, `src/css/home.css`)
- **Directory match count & empty state** — live "X of Y tools" counter below search; empty state message when no tools match filter + search. (`src/tools-directory.njk`, `src/css/directory.css`)
- **Directory section hiding** — sections with all cards filtered out by search are now hidden (not just empty grids). (`src/tools-directory.njk`)
- **Mega-menu Escape focus return** — Escape key now only closes mega-menu if open, then returns focus to trigger button. (`src/templates/base.njk`)
- **Mobile sidebar focus management** — separate `openSidebar()`/`closeSidebar()` functions; scroll lock on `documentElement`; focus-on-open to first link; focus-on-close to burger button; Escape key handler. (`src/templates/base.njk`)
- **Search debounce** — global header search debounced at 300ms via `setTimeout`. (`src/templates/base.njk`)

**Phase 3 — Consistency & Polish:**
- **100 tools migrated to `createCalculator` factory** — all tool files now use `FT.createCalculator({ calculate })` instead of manual boilerplate (button click, initShareButtons, initResetButton, restoreFromURL, applyDefaults). Handled 6 boilerplate variants via bulk migration. (`src/tools/*.njk`)
- **4 special tool migrations** — age-calculator and bill-split-calculator use `onInit`; matrix-calculator and scientific-calculator use `autoCalc: false`. (`src/tools/*.njk`)
- **4 inline-arrow refactors** — income-tax, salary, epf, hra calculators refactored from anonymous arrow functions to named `function calculate()` for `createCalculator` compatibility. (`src/tools/*.njk`)
- **Keyboard arrow navigation for info tabs** — Left/Right/Home/End keys navigate between info bar tabs with proper `tabindex` management. (`src/js/utils.js`)
- **NPS cap hint improvement** — error-msg element added below NPS input; hint text updated to "Maximum ₹50,000 per year (auto-capped)". (`src/tools/income-tax-calculator.njk`)

**Phase 4 — Architecture & Data:**
- **External search data** — inline `{{ tools | jsonify }}` replaced with cacheable `/js/search-data.js` (37.2 KB) generated via Eleventy template + `searchData` filter trimming to 8 fields. (`src/js/search-data.njk`, `eleventy.config.js`, `src/templates/base.njk`, `src/index.njk`)
- **Externalized tax config** — income tax slab data extracted to `src/_data/taxConfig.json` (FY 2025-26 and 2026-27 slabs, rebates, standard deductions). (`src/_data/taxConfig.json`, `src/tools/income-tax-calculator.njk`)
- **Externalized PT rates** — professional tax monthly rates for 28 states extracted to `src/_data/ptRates.json`. (`src/_data/ptRates.json`, `src/tools/salary-calculator.njk`)

**Phase 5 — Smart Features:**
- **Copy Results button** — copies `innerText` of results section (with h1 header) to clipboard. (`src/templates/tool.njk`, `src/js/utils.js`)
- **Print button** — `onclick="window.print()"` using existing `@media print` CSS rules. (`src/templates/tool.njk`)
- **WhatsApp URL length guard** — falls back to base URL (without params) when share URL exceeds 1500 characters. (`src/js/utils.js`)
- **Clipboard error handling** — both Copy Link and Copy Results buttons now have `.catch()` handlers showing "⚠ Failed" feedback if clipboard access is denied. (`src/js/utils.js`)

### Changed
- **`utils.js`** — ~520 lines → ~530 lines (Enter key handler, keyboard tabs, copy results, clipboard catch, URL guard)
- **`getNum()` return value** — `NaN` → `0` for invalid inputs
- **Search data loading** — inline JSON → external cacheable `.js` file
- **Directory filter logic** — coordinated category + search filtering with section auto-hiding
- **Share bar** — 2 buttons → 4 buttons (Copy Link, Copy Results, Print, Share)
- **Build output** — 117 → 118 files (added `/js/search-data.js`)
- **Data files** — 3 → 5 (added `taxConfig.json`, `ptRates.json`)
- **`eleventy.config.js`** — 7 → 8 custom filters (added `searchData`)
- **3 unit tests updated** — `getNum` tests now expect `0` instead of `NaN`

### Fixed
- **NaN propagation** in all calculators — missing inputs now compute as `0` instead of `NaN`
- **Enter key not triggering calculation** on any tool
- **Result grid overflow** on mobile devices (768px and below)
- **Color-only winner indication** in income tax comparison table
- **Shake animation playing** when user prefers reduced motion
- **Mega-menu Escape** firing when menu was closed
- **Sidebar scroll leak** — body could scroll behind open mobile sidebar
- **Sidebar focus trap** — no focus management on open/close
- **Search performance** — no debounce on global search keystroke handler
- **Empty section headers** visible in directory when search filtered all cards
- **Clipboard silent failure** — no user feedback when clipboard access denied

### Technical
- **Test suite**: 170 tests (89 utils + 81 calculators) — all passing
- **Build output**: 118 files in ~0.45s
- **Lint**: 0 errors (ESLint + Stylelint)

## [4.0.0] — 2026-04-01

### Added — Engineering Foundation (Code Quality Phases 1–6)

**Phase 1 — Testing Foundation:**
- **Vitest + jsdom** test infrastructure — `vitest.config.js` with jsdom environment for DOM-dependent utility testing. (`vitest.config.js`)
- **89 utility tests** (`tests/utils.test.js`) — comprehensive coverage of `formatINR`, `formatCurrency`, `formatNumber`, `getNum`, `getVal`, `setResult`, `show`/`hide`, `validateNum` (22 tests including 3 legacy signatures, camelCase error IDs, custom messages, auto-clear, ARIA attributes), `clearErrors`, `buildShareURL`, `restoreFromURL`, `showResults`, `scrollToResults`, `initSliderSync`, `initAutoCalc`, `applyDefaults`, `initInfoTabs`, `FT` namespace, `createCalculator` factory.
- **81 calculator formula tests** (`tests/calculators.test.js`) — pure math tests for 10 flagship tools: EMI (7), SIP (5), Income Tax with slabs/rebate/surcharge/HRA (17), Compound Interest (6), BMI (8), Age (8), GST (7), HRA (4), Percentage (8), Profit Margin (7).

**Phase 2 — JavaScript Architecture:**
- **IIFE namespace** — `utils.js` wrapped in IIFE; all functions organized under `window.FT` object. (`src/js/utils.js`)
- **Backward-compatible global aliases** — Existing 100 tool files continue calling functions as globals (e.g., `validateNum`); aliases map to `FT.*` equivalents. (`src/js/utils.js`)
- **`createCalculator` factory** — eliminates 6-line boilerplate per tool: wires button click, autoCalc (300ms debounce), restoreFromURL, applyDefaults, share buttons, reset button. (`src/js/utils.js`)
- **Dev-only warnings** — `_DEV` flag (localhost only) + `_warn()` helper logs missing element IDs to console. (`src/js/utils.js`)
- **3 tools migrated** to `FT.createCalculator`: GST, BMI, Percentage calculators. (`src/tools/gst-calculator.njk`, `src/tools/bmi-calculator.njk`, `src/tools/percentage-calculator.njk`)

**Phase 3 — CSS Architecture:**
- **5 CSS partials** — monolithic `global.css` (~1900 lines) split into `_variables.css` (249L), `_base.css` (135L), `_layout.css` (306L), `_components.css` (~908L), `_responsive.css` (~186L) via `@import`. (`src/css/partials/`)
- **14 dead CSS selectors removed** — `.content-cols`, `.tab-bar`/`.tab-btn`/`.tab-panel`, `.amort-section-header`, `.btn-export`, `.view-more-link`, `.precise-result` (5 selectors), `.tool-aside`, `.info-card-accent`, empty `.footer-bottom {}`. (`src/css/partials/_components.css`)

**Phase 4 — Validation & UX:**
- **3 legacy `validateNum` signatures** — supports `(id, {opts})`, `(id, min, max)`, and `(id, "errElId", "msg", min)` for backward compat with 45 existing call sites. (`src/js/utils.js`)
- **Dual error element lookup** — `_findErrEl(id)` checks both `id-error` (kebab) and `idError` (camelCase) conventions, fixing 184 previously broken error displays. (`src/js/utils.js`)
- **Auto-clear on input** — one-shot `input` listener clears validation error when user starts typing; uses `_ftClearBound` flag to avoid duplicate listeners. (`src/js/utils.js`)
- **Button success flash** — `showResults()` flashes calculate button to "✓ Done" with `btn-success-flash` class on first reveal (1200ms). (`src/js/utils.js`, `src/css/partials/_components.css`)
- **Shake animation** — invalid inputs get `@keyframes shake` animation via `.input-error` class. (`src/css/partials/_components.css`)
- **Tip calculator rewrite** — fixed wrong `validateNum` signature + wrong return check; rewritten with `FT.createCalculator`. (`src/tools/tip-calculator.njk`)

**Phase 5 — Infrastructure:**
- **GitHub Actions CI** (`.github/workflows/ci.yml`) — `lint:js` → `lint:css` → `build` → verify 100+ HTML files → `test` on push/PR to main. Lighthouse CI on PRs (5 key pages, thresholds: perf ≥0.9 warn, a11y ≥0.9 error, seo ≥0.9 error).
- **ESLint v9 flat config** (`eslint.config.mjs`) — `js.configs.recommended` with FT namespace globals. Rules: `no-unused-vars` (warn), `no-undef` (error), `no-redeclare` (error).
- **Stylelint** (`.stylelintrc.json`) — `stylelint-config-standard` with ~20 noisy stylistic rules disabled.
- **npm scripts** — `lint:js`, `lint:css`, `lint`, `ci`, `new-tool` added. (`package.json`)
- **3 deprecated `clip` properties** → `clip-path: inset(50%)`. (`src/css/partials/_base.css`, `src/css/partials/_responsive.css`)

**Phase 6 — Advanced:**
- **Tool scaffolding CLI** (`scripts/new-tool.js`) — `npm run new-tool <slug> <category>` generates .njk template (with `FT.createCalculator` pattern), adds `tools.json` entry, creates formula placeholder in `src/templates/formulas/`.
- **Formula module system** — 10 reusable HTML formula panels (`emi`, `sip`, `compound-interest`, `gst`, `bmi`, `simple-interest`, `percentage`, `discount`, `hra`, `cagr`) auto-included via `{% include %}` based on `toolData.formulaModule`. (`src/templates/tool.njk`, `src/templates/formulas/`)
- **Lighthouse CI config** (`.lighthouserc.json`) — audits 5 key pages with performance, accessibility, best-practices, and SEO thresholds.

### Changed
- **`utils.js`** — ~330 lines → ~520 lines (IIFE wrapper, FT namespace, createCalculator, _findErrEl, auto-clear, button flash, dev warnings)
- **`global.css`** — monolithic file → 5 `@import` partials
- **devDependencies** — 2 → 6 (`eslint`, `jsdom`, `stylelint`, `stylelint-config-standard` added)
- **Formulas** — moved from `src/formulas/` to `src/templates/formulas/` (inside includes dir, no longer render as standalone pages)

### Removed
- **14 dead CSS selectors** across partials
- **3 deprecated `clip` properties** (replaced with `clip-path`)
- **Stale `src/formulas/` directory** (post-move cleanup)

### Fixed
- **184 broken error displays** — `_findErrEl()` now checks both error ID conventions
- **45 broken `validateNum` calls** — 3 legacy signature patterns now all supported
- **Tip calculator** — wrong signature + wrong return check rewritten
- **Redundant `show("shareBar"); scrollToResults()` calls** in GST, BMI, Percentage calculators — removed (already handled by `show("results")`)
- **`createCalculator` duplicate `onInit()` call** — hoisted above if/else branch
- **`_resultsRevealed` declaration order** — moved to top of IIFE with other module state
- **`.gitignore` missing `_site/`** entry added
- **`new-tool.js` missing formula step** in "Next steps" output

### Technical
- **Test suite**: 170 tests (89 utils + 81 calculators), 2 files, ~8s
- **CSS architecture**: 5 partials + 2 page-specific files (7 total)
- **Build pipeline**: lint → build → verify → test (CI) + Lighthouse on PRs
- **Build output**: 117 files in ~0.8s (unchanged)

## [3.1.0] — 2026-04-01

### Changed — Large-Screen Scaling & Density Tuning

**Large-Screen Container Fix:**
- **App layout containment** — `.app-layout` and `.header-inner` now have `max-width: 1440px; margin: 0 auto`, preventing infinite stretching on wide monitors. (`src/css/global.css`)
- **Footer containers widened** — `.footer-inner` and `.footer-bottom` bumped from `1120px` to `1440px` to match layout. (`src/css/global.css`)
- **Mega-menu grid widened** — from `960px` to `1200px` max-width. (`src/css/global.css`)
- **`.main-content` max-width removed** — parent container handles containment; content now uses full width within the 1440px shell. (`src/css/global.css`)
- **New large desktop breakpoint (1440px+)** — more generous padding on `.main-content`, wider category grids. (`src/css/global.css`)
- **New ultra-wide breakpoint (1920px+)** — relaxes all containers to `1600px`. (`src/css/global.css`)
- **Homepage large desktop (1280px+)** — hero scales up, bento and trending grids go to 3 columns. (`src/css/home.css`)

**Desktop Density Tuning (the "80% zoom" fix):**
- **Root font-size** — `html { font-size: 14px }` on desktop (was 16px), scaling all rem-based sizes down ~12%. Restored to `16px` at ≤768px for mobile touch targets. (`src/css/global.css`)
- **Header height** — `--header-height` reduced from `56px` to `52px`. (`src/css/global.css`)
- **Hero tightened** — heading `2.75rem` → `2.5rem`, padding `3rem 0 2rem` → `2.5rem 0 1.5rem`. (`src/css/home.css`)
- **Section headers** — `1.5rem` → `1.375rem`. (`src/css/home.css`)
- **Tool page headings** — h1 `2rem` → `1.75rem`, description `1rem` → `0.9375rem`. (`src/css/global.css`)
- **Category page headings** — h1 `2rem` → `1.75rem`. (`src/css/global.css`)
- **Card padding** — `1.5rem` → `1.25rem` across bento, trending, category, and calculator cards. (`src/css/home.css`, `src/css/global.css`)
- **Bento icons** — `40px` → `36px`, icon font-size `1.25rem` → `1.125rem`. (`src/css/home.css`)
- **Trending card h3** — `1rem` → `0.9375rem`. (`src/css/home.css`)

**Contact Page Simplified:**
- **Formspree form removed** — contact form (name, email, message fields) completely removed. (`src/contact.njk`)
- **GitHub issues as sole contact method** — "Open a GitHub Issue" is now the primary h2 with a primary-style button link. (`src/contact.njk`)

### Technical
- **Breakpoints**: 3 → 5 (`1920px`, `1440px`, `1024px`, `768px`, `480px`)
- **CSS files**: global.css ~1900 lines, home.css ~400 lines
- **Build output**: 117 files, ~1s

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
