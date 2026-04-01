# figuretools.com — Active Decisions & Direction

> **Last updated**: 2026-04-01
> **Rule**: Only current decisions still in effect. Superseded items move to `context/logs/`.

---

## Product Direction

- **Identity**: India-first, SEO-driven free utility tools platform
- **Core thesis**: Indian users search for calculators daily; existing tools are bloated — a fast, clean static site captures traffic at near-zero cost
- **Audience**: Indian salaried professionals, freelancers, students, small business owners
- **Moat**: India-specific data accuracy (tax slabs, PT rates, HRA rules), sub-50KB pages, zero framework overhead

---

## Active Decisions

| # | Decision | Rationale |
|---|----------|-----------|
| 1 | Eleventy 3.1.5 + Nunjucks (no React/Vue/Astro) | Static-only site, sub-50KB pages, zero JS framework overhead |
| 2 | Vanilla CSS with custom properties — no Tailwind/SCSS | Fewer dependencies, full design token control, smaller output |
| 3 | Vanilla ES6 JS — no bundler | Calculators are simple forms; no reactivity framework needed |
| 4 | All 100 tools ship in v2 (expanded from 12 in v1) | "Quantity and speed wins" — 4-phase expansion: Phase 1 (12), Phase 2 (+23), Phase 3 (+47), Phase 4 (+18) |
| 5 | System font stack for body text (no web fonts for UI) | Zero font loading latency for body/forms, respects user's OS preferences |
| 6 | `tools.json` as single data source for all tool metadata | Drives sitemap, search, related tools, meta tags from one file |
| 7 | `{% extends %}` over Eleventy `layout:` frontmatter | Nunjucks block inheritance requires extends for multi-block templates |
| 8 | Sidebar + header editorial layout | Matches reference mockup designs provided by user |
| 9 | Blue-white trust palette (`#1a56db` primary) | Professional, trustworthy feel for financial tools |
| 10 | Mobile sidebar as slide-out drawer with backdrop | Better UX than collapsing header nav on small screens |
| 11 | 5 responsive breakpoints: 1920px, 1440px, 1024px, 768px, 480px | Covers ultra-wide, large desktop, tablet landscape, tablet portrait, mobile phone |
| 12 | `html[data-theme="dark"]` for dark mode | CSS variable overrides, single stylesheet, no body class pollution |
| 13 | Inline `<script>` in `<head>` for theme FOUC prevention | Must set data-theme before first paint to prevent flash |
| 14 | localStorage for theme, `prefers-color-scheme` as fallback | Explicit user choice takes priority over OS setting |
| 15 | JSON-LD `WebApplication` schema per tool page | Boosts SERP appearance for calculator-intent queries |
| 16 | Breadcrumb nav + `BreadcrumbList` JSON-LD schema | SEO hierarchy signal + visual navigation aid |
| 17 | Auto-generate related tools from same category | Internal linking multiplier, zero maintenance cost |
| 18 | SVG favicon with "F" lettermark | Lightweight, scales to any resolution, brand-consistent blue |
| 19 | FY 2025-26 and FY 2026-27 tax slabs side-by-side | User requested both financial years |
| 20 | All Indian states' professional tax in salary tool | User requested comprehensive state coverage |
| 21 | Cloudflare Pages for hosting (planned) | Free tier, global CDN, GitHub integration, automatic SSL |
| 22 | AI-drafted 200-300 word SEO content per tool | Content generated during development, to be refined pre-launch |
| 23 | Native `<details>`/`<summary>` for About FAQ | No JavaScript needed, accessible by default, works without CSS |
| 24 | FAQPage JSON-LD schema on About page | Improves search visibility for FAQ-type queries |
| 25 | Hardcoded tool/category counts on About page | Simpler than dynamic counts; about page updates are infrequent |
| 26 | Single generic OG image (og-default.png) as default | Per-tool images excluded from initial scope; `ogImage` frontmatter variable wired for future use |
| 27 | `summary_large_image` Twitter card type | Better social preview with large image vs small summary thumbnail |
| 28 | `lang="en-IN"` + hreflang en-IN/x-default | India-first content; self-referential hreflang; no multilingual planned |
| 29 | PWA manifest without service worker | App installability via manifest.json; full offline PWA deferred to growth phase |
| 30 | Dynamic robots meta tag via frontmatter | Allows 404 and future pages to set noindex/nofollow without template changes |
| 31 | Meta descriptions 150-160 chars, titles ≤60 chars | Optimized for Google SERP display limits to avoid truncation |
| 32 | CSS-only animation system (no JS libraries) | 5 @keyframes, spring cubic-bezier easing, all durations 0.2-0.5s for speed moat |
| 33 | `prefers-reduced-motion` wraps entrance animations; hover transitions not wrapped | Entrance animations are page-level, hover effects are subtle enough to keep |
| 34 | Header glassmorphism with `backdrop-filter: blur(12px)` + `color-mix` | Premium glass effect, degrades gracefully in older browsers |
| 35 | Anton display font for logo only (self-hosted, 18KB woff2) | Ultra-black condensed brand feel; body stays on system font stack for speed |
| 36 | Brand logo: "FIGURETOOLS" all-caps, Anton, black+blue / white+blue | Maximum impact condensed logotype; tried Orbitron (too techy), system mono (too thin) |
| 37 | No full glassmorphism — header-only blur; premium via gradient glow, accent borders, elevation | Frosted cards cause GPU jank on budget Indian phones; zero-cost CSS alternatives achieve premium feel |
| 38 | Design token scales: spacing (--space-1 to --space-16), typography (--text-xs to --text-2xl), easing (--ease-out, --ease-spring) | Eliminate magic numbers; single source of truth for all sizing |
| 39 | Material decelerate easing `cubic-bezier(0.22, 1, 0.36, 1)` as primary `--ease-out` token | Calm editorial feel; replaces bouncy spring that conflicted with professional tone |
| 40 | Auto-calculate with 300ms debounce for simple tools; **calculate button always visible** (both coexist) | Zero-friction UX — results appear as user types; button kept visible for user confidence |
| 41 | Manual calculate kept for 4 complex tools (income-tax, salary, EPF, HRA) | Many inputs + expensive computation; auto-calc would cause jank and premature validation |
| 42 | ~~Conditional sidebar~~ → ~~Dual-sidebar~~ → **No right sidebar; left sidebar only + tabbed info bar on tool pages** | Right sidebar wasted space and forced scrolling; info bar is compact and on-demand |
| 43 | ~~Single-column 680px~~ → **2-column CSS grid (form + results side-by-side, max-width 1100px)** | Results visible immediately without scrolling; uses full available width |
| 44 | `--color-text-muted` contrast fix: #737b8b light / #8293a7 dark | Original values failed WCAG AA (< 4.5:1); new values pass at 4.55:1+ |
| 45 | IntersectionObserver scroll-reveal for homepage sections | Progressive disclosure; no layout shift; graceful fallback (immediate show) |
| 46 | ~~`scrollToResults()` fires only on first reveal~~ → **made no-op** (results always visible side-by-side) | No scrolling needed; function kept for backward compat with 100 existing calls |
| 47 | 8 categories instead of 3 (added Math, DateTime, Business, Education, Converters) | 100 tools need finer grouping for usability and SEO |
| 48 | `categories.json` as separate data file (split from tools.json) | Category metadata (label, tagline, subcategories, order) belongs in its own file |
| 49 | Subcategory grouping within categories (Finance 5, Health 4, Business 3) | Large categories (23 tools in Finance) need sub-sections for scannability |
| 50 | Reusable `category-grid.njk` partial for all 8 category pages | DRY — single template handles subcategory grouping + flat grids, used via `{% include %}` |
| 51 | Mega-menu navigation with all 8 categories | Replaced simple nav links; users can discover any tool from any page in one click |
| 52 | Searchable tools directory page at `/tools/` | Central hub for all 100 tools with client-side filter by name/category |
| 53 | FAQs on all 100 tools (3 Q&A pairs each) | FAQPage JSON-LD boosts SERP presence; consistent coverage across all tools |
| 54 | Trending/badge system in tools.json (trending: true, badge: "Popular") | Highlights high-traffic calculators on homepage and category pages |
| 55 | No decorative emojis anywhere in UI | Emojis made the site look AI-generated; text-only UI is more professional |
| 56 | Kept zodiac symbols (♈♉♊) and check marks (✓/✗) as functional characters | These convey meaning, not decoration; removing them hurts usability |
| 57 | Print stylesheet (`@media print`) strips header/sidebar/footer/buttons | Clean single-column printable output for calculator results |
| 58 | `restoreFromURL()` validates number inputs with `parseFloat` | Prevents NaN injection from malicious/garbage URL parameters |
| 59 | Unit converter lives at `/converters/unit-converter/` with redirect from old `/utility/unit-converter/` | Converters became its own category; old URL preserved for SEO continuity |
| 60 | `eleventy.config.js` custom filters: findCategory, populatedCategories, byCategory, trending, truncate, inr, jsonify | Encapsulate data lookups in config rather than complex Nunjucks logic |
| 61 | 8 category accent color systems via `[data-category]` CSS selectors (light + dark) | Visual differentiation — each category gets unique `--color-primary` family |
| 62 | Inline SVG icons in categories.json using `currentColor` | Icons adapt to accent colors and dark/light mode; no icon library dependency |
| 63 | Smart defaults via `applyDefaults()` pre-filling forms on page load | Empty forms feel dead; pre-filled values show the tool working immediately |
| 64 | Custom CTA labels per tool (e.g., "Estimate Trip Cost") | Generic "Calculate" doesn't communicate what the tool does |
| 65 | Plain-language result summary sentences | Users want a human-readable takeaway, not just raw numbers |
| 66 | Side-by-side form + results (CSS grid `1fr 1fr`) with sticky results column | Results visible without scrolling; full width utilization |
| 67 | Results placeholder before first calculation | Empty results column looks broken; placeholder explains what to do |
| 68 | Horizontal tabbed info bar (Related Tools / About / Formula) replaces right sidebar | Former sidebar content on demand without persistent screen space |
| 69 | `show("results")` auto-triggers `showResults()` | Single call reveals results and hides placeholder; no extra function call needed |
| 70 | Footer label "Company" → "Links" | No company entity behind the project |
| 71 | All feedback/support via GitHub issues (`github.com/saiuttejr/figuretools-feedback/issues`) | No email support; single channel for bug reports, feedback, and suggestions || 72 | Homepage hero: "100+ Free Calculators for India" (not "Accuracy, Defined") | Clarity over cleverness — users should instantly know what the site does |
| 73 | Conditional header search: hidden on homepage (has its own hero search) | Eliminates duplicate search UI and removes ~30-50KB of tools JSON from homepage |
| 74 | Trust bar below hero: "100+ Tools · Updated FY 2025-26 · No Sign-up · Made for India" | Social proof and credibility signals before users scroll |
| 75 | Verified badge on tool pages: "✓ Runs in your browser · Updated {date}" | Builds trust; signals client-side privacy and freshness |
| 76 | Results flash prevention: CSS `data-has-defaults` hides placeholder before JS loads | Avoids FOUC for tools with smart defaults that auto-calculate on page load |
| 77 | Contextual sidebar: shows related tools from same category on tool pages | More relevant than always showing trending tools; encourages category exploration |
| 78 | ~~Contact form via Formspree~~ → Contact via GitHub issues only | Formspree form removed; single support channel simplifies maintenance |
| 79 | Category `longDescription` for SEO intros on category pages | 2-3 sentence unique content per category page improves thin-page SEO |
| 80 | Footer 3 columns (was 4): dropped "Popular Tools" column | Popular tools already accessible via mega-menu; footer was too wide |
| 81 | CSS splitting: global.css + home.css + directory.css | Tool pages (majority of traffic) don't parse ~390 lines of unused homepage/directory CSS |
| 82 | Header `backdrop-filter: blur(4px)` (was 8px) | Reduced GPU load on budget Indian phones; visually similar |
| 83 | Enhanced print: hide form, force results, expand details, overflow tables | Users print calculator results; form and navigation waste paper |
| 84 | Subcategory labels in mega-menu (e.g., "Loans · Investments · Tax") | Helps users decide which category to click without guessing |
| 85 | "Browse All" visible nav link to `/tools/` | Tools directory was hidden behind mega-menu; direct link improves discoverability |
| 86 | `<fieldset class="tool-fieldset">` for complex tools (8+ inputs) | Groups related inputs with legend labels; improves scannability and accessibility |
| 87 | `max-width: 1440px` container on `.app-layout` + `.header-inner`, centred with `margin: 0 auto` | Prevents layout stretching on large monitors; content stays contained and readable |
| 88 | `html { font-size: 14px }` on desktop, `16px` restored at ≤768px | Site felt comfortable at 80% zoom; 14px root scales all rem-based sizes down ~12% while keeping mobile touch targets at 16px |
| 89 | Ultra-wide breakpoint (1920px+) relaxes max-width to 1600px | Gives 4K/ultra-wide users slightly more content width without infinite stretching |
| 90 | Large desktop breakpoint (1440px+) adds generous padding; homepage 1280px+ gets 3-col grids | Makes use of available space on 1440p+ monitors with bigger padding and wider grids |
| 91 | No CSS frameworks (Tailwind/Bootstrap/etc.) | Custom CSS is the moat: ~20KB total, zero build dependency, distinctive brand, full control over design tokens |
| 92 | Tighter card padding (1.5rem → 1.25rem), smaller icons (40px → 36px), reduced hero/heading sizes | Denser information display matches the "80% zoom" comfort level users preferred |
| 87 | Result card hierarchy: non-highlight cards use smaller, muted values | Draws attention to the primary result (highlighted card) first |
| 88 | `showResults()` auto-reveals share bar | Users shouldn't have to trigger sharing separately; it appears with results |
| 89 | IIFE namespace wrapping `utils.js` with `FT` object + backward-compatible global aliases | Avoids global scope pollution; existing 100 tool files continue working via `window.*` aliases |
| 90 | `createCalculator(opts)` factory pattern | Eliminates repeated 6-line boilerplate (button click, autoCalc, restore, defaults, share, reset) in every tool |
| 91 | 3 legacy `validateNum` signatures supported: `(id, {opts})`, `(id, min, max)`, `(id, "errElId", "msg", min)` | 45 existing call sites use positional/string forms; auto-detection avoids breaking changes |
| 92 | `_findErrEl(id)` checks both `id-error` and `idError` conventions | 184 error elements used camelCase; this dual-lookup fixes them without renaming HTML IDs |
| 93 | CSS partials via `@import url()` (not Sass/PostCSS) | Zero build tooling; native CSS imports work in all browsers; keeps the zero-dependency ethos |
| 94 | 5 CSS partials: _variables, _base, _layout, _components, _responsive | Logical separation by concern; _variables always first (tokens), _responsive always last (overrides) |
| 95 | Vitest + jsdom for testing (not Jest/Playwright) | Fast, ESM-native, works with IIFE via indirect `eval`; jsdom sufficient for DOM utility tests |
| 96 | Indirect `eval` to load IIFE into jsdom globals in tests | `new Function()` didn't attach to jsdom's `window`; indirect `eval` runs in the global scope correctly |
| 97 | ESLint v9 flat config (`eslint.config.mjs`) with FT namespace globals | Flat config is the new default; `.mjs` extension avoids module/CommonJS conflicts in Eleventy project |
| 98 | Stylelint with ~20 noisy stylistic rules disabled | `stylelint-config-standard` enables rules that conflict with the codebase's existing conventions (color notation, import notation, etc.) |
| 99 | GitHub Actions CI: lint → build → verify → test + Lighthouse on PRs | Catch regressions before merge; Lighthouse ensures perf/a11y/seo thresholds on key pages |
| 100 | Tool scaffolding CLI (`npm run new-tool <slug> <category>`) | Ensures consistent structure: .njk with `FT.createCalculator`, tools.json entry, formula placeholder |
| 101 | Formula module system: HTML files in `src/templates/formulas/` auto-included via `{% include %}` | Reusable across tools; lives inside Eleventy `includes` dir so they don't render as standalone pages |
| 102 | Dev-only warnings (`_DEV` flag, localhost only) | Logs missing element IDs during development without polluting production console |
| 103 | Auto-clear validation errors on input (one-shot listener) | Removes friction — users don't need to manually dismiss errors before re-typing |
| 104 | Button success flash on first `showResults()` (1200ms "✓ Done") | Micro-feedback confirms calculation completed; only fires once per page load |
| 105 | `_site/` added to `.gitignore` | Build output should not be committed; Cloudflare Pages will build from source |