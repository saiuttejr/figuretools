# Plan: figuretools.com — End-to-End Execution

**Today:** 21 Apr 2026. **Horizon:** 18 months → Oct 2027. **Effort:** ~15 hrs/week.

**TL;DR.** Reposition figuretools from a 100-calculator commodity to **"India's Money Decisions"** platform. Ship Income Tax Optimizer **v0.5 by 7 Jun 2026** (catches Jun–Jul ITR-filing tail), then **v1.0 by 1 Feb 2027** (catches full FY27 tax-planning + filing cycle Feb–Jul). De-emphasize ~30 low-value tools to noindex so the catalog reads as focused. Stack monetization as **Traffic-first → B2B → Premium**: pour energy into SEO depth + embed-driven backlinks + WhatsApp virality + newsletter retention. B2B embeds/API monetize traffic from month 6+. Premium (₹199/yr) ships but is not optimized for conversion — it exists to validate willingness-to-pay, not drive revenue. Target: ₹3–10L/mo by Oct 2027.

---

## Locked Decisions

| Decision | Choice |
|---|---|
| Strategic bet | **A + D primary** (flagship + decision-brand). B layered Phase 4. C parallel Phase 3. |
| Brand | Keep `figuretools.com`. Tagline: *"Don't just calculate. Decide."* |
| Flagship cadence | **v0.5** by 7 Jun 2026 (6 wks), **v1.0** by 1 Feb 2027 |
| Tool catalog | De-emphasize ~30 low-value tools to `noindex,follow` + remove from sitemap & mega-menu |
| Revenue priority | **1. Traffic** (AdSense + affiliate) → **2. B2B** (embeds + API) → **3. Premium** (validation only) |
| Backend | Cloudflare Worker + D1 + Razorpay + Resend (edge-native, ~₹0 fixed) |
| Static-site invariant | Tool pages render correctly with backend offline. Backend = enhancement layer only. |
| Library policy | Zero prod deps for static site. One exception: `pdf-lib` lazy-loaded on Optimizer only. |
| Excluded | Hindi UI (until traffic data justifies); native app; Twitter/LinkedIn creator brand; acquihire moves |

---

## Phase Map (with hard dates)

| Phase | Dates | Theme | Outcome |
|---|---|---|---|
| 0 | 21 Apr – 4 May (Wks 1–2) | Sharpen | Brand pivot live; tool catalog rationalized; analytics/AdSense applied |
| 1 | 5 May – 7 Jun (Wks 3–7) | **Flagship v0.5** | Income Tax Optimizer v0.5 live; embed mode shipped |
| 2 | 8 Jun – 5 Jul (Wks 8–11) | Backend | Worker + D1 + Razorpay + Resend live; embed.js public |
| 3 | 8 Jun – 16 Aug (Wks 8–17, parallel) | Distribution | WhatsApp bot, embed outreach (50 blogs), newsletter, Reddit/Quora seeding |
| 4 | 17 Aug – 25 Oct (Wks 18–27) | Monetization | AdSense + affiliate live; B2B embeds outbound; ₹199 premium soft-launch |
| 5 | 26 Oct 2026 – 31 Jan 2027 (Wks 28–40) | **Flagship v1.0 + Compounding** | v1.0 ships 1 Feb 2027 for FY27 cycle; double down on best Phase 3 channel |
| 6 | Feb 2027 – Oct 2027 | Scale | Hindi UI (if data justifies), API tier (if 3+ embed customers ask), 3 new wedge tools/qtr |

**Critical-path dates**
- **7 Jun 2026** — Flagship v0.5 must be live (ITR deadline 31 Jul; need 8 weeks of indexing + backlinks before peak)
- **1 Feb 2027** — Flagship v1.0 must be live (FY tax-planning starts; salary employees scramble Mar 1–31)

---

## Phase 0 — Sharpen (Wks 1–2, by 4 May 2026)

Foundational repositioning. All cheap, all reversible, all high-leverage.

### Steps

**0.1 Brand reposition** *(parallel with 0.2, 0.3)*
- Rewrite hero on [src/index.njk](src/index.njk): H1 → "Don't just calculate. Decide." Subhead → "India's money decision tools — opinionated, free, no sign-up."
- Update [src/_data/site.json](src/_data/site.json): `title`, `description`, OG copy.
- Update [src/_data/categories.json](src/_data/categories.json) tagline copy: each category tagline becomes outcome-oriented (Finance: "Make better money calls", Health: "Know your numbers", etc.).
- Update [_site/manifest.json](_site/manifest.json) name/short_name/description.
- Trust bar copy: replace "100+ tools" with "100 decisions, not just numbers."

**0.2 Tool catalog rationalization** *(blocking for SEO submission in 0.5)*
- Audit [src/_data/tools.json](src/_data/tools.json). Score each tool on: (a) search volume potential, (b) intent quality, (c) fit with "money decision" brand, (d) competitive winnability.
- Identify **~30 low-value tools** to de-emphasize. Likely cuts: angle/area/volume/energy converters, paint calculator, fuel cost (low CPM, generic), most education calculators (CGPA/GPA — Google's own widgets dominate). Keep them functional but:
  - Add `deemphasize: true` flag to `tools.json` entry
  - Eleventy template adds `<meta name="robots" content="noindex,follow">` when flag set
  - Exclude from [src/sitemap.njk](src/sitemap.njk)
  - Exclude from mega-menu category counts
  - Exclude from search-data.js
  - Keep direct URL working (don't 404 — preserves existing links if any)
- Outcome: catalog reads as ~70 focused decision tools, not 100 random calculators.

**0.3 Decision-summary pattern on top 10 finance tools** *(parallel with 0.1)*
- Tools: income-tax, emi, sip, gst, hra-exemption, epf, ppf, salary-slip, capital-gains, home-loan
- Each `calculate()` function ends with a prescriptive sentence in `#resultSummary`:
  - Not: "Your EMI is ₹22,400."
  - Yes: "Your EMI is ₹22,400. At this rate, prepaying ₹50K in year 3 saves you ₹1.8L total interest."
- Add new field `decisionSummary` template helper in [src/js/utils.js](src/js/utils.js): `FT.setDecisionSummary(text)`.
- Tests: extend [tests/calculators.test.js](tests/calculators.test.js) to assert decision summaries are non-empty.

**0.4 Analytics & search infra**
- Plausible install (₹700/mo, ~15 min setup) — needed for embed analytics in Phase 4.
- Verify Google Search Console + Bing Webmaster (already done per pitchdoc — just confirm).
- Submit AdSense application now (4-week approval window — application clock starts).

**0.5 SEO hygiene pass**
- Re-run [scripts/minify-assets.js](scripts/minify-assets.js); verify Lighthouse ≥95 mobile on 5 random tool pages.
- Re-submit sitemap to GSC after de-emphasis cuts.
- Add internal links: every kept tool's "Related Tools" sidebar links only to other kept tools (no orphan promotion of de-emphasized tools).

### Verification (Phase 0)
- `curl https://figuretools.com/converters/angle-converter/ | grep noindex` returns match
- `_site/sitemap.xml` URL count drops from 114 → ~85
- Lighthouse mobile ≥95 on 5 sampled pages
- AdSense application submitted (screenshot dashboard)
- Top 10 finance tools render decision summary (manual UI walk)

---

## Phase 1 — Flagship Income Tax Optimizer v0.5 (Wks 3–7, by 7 Jun 2026)

**Why v0.5 first:** ITR filing deadline is 31 Jul 2026. We need the tool indexed + earning backlinks for 6+ weeks before peak. v0.5 ships the *opinionated optimizer* — the wedge — without backend dependencies. v1.0 (Phase 5) adds saved scenarios, multi-year, PDF, and edge cases.

### v0.5 Scope (what ships 7 Jun)

**1.1 Optimizer engine** — pure function, fully testable
- New file: `src/js/formulas/finance/income-tax-optimizer.js`
- Input: gross income, current 80C/80D/NPS/HRA/home-loan-interest, regime preference
- Output: ranked list of actions sorted by ₹-saved-per-₹-invested
  - Example: "Add ₹40,000 to 80C → save ₹12,480 (31% return)" beats "Buy ₹25,000 health insurance → save ₹7,800 (31% return)" only by absolute savings
- Logic: gap analysis vs section caps, regime crossover detection, marginal-rate awareness
- Tests: 40+ vitest cases covering all income brackets, both regimes, all cap edges

**1.2 Two-mode UI**
- Replace [src/tools/income-tax-calculator.njk](src/tools/income-tax-calculator.njk) with mode toggle: **Simple** (current calc, regime side-by-side) | **Optimizer** (gap analysis + ranked recommendations)
- Optimizer mode renders ranked recommendation cards (reuse existing `.result-card` component)
- "Why this matters" expandable note under each recommendation (1-line plain English)

**1.3 Decision summary as first-class output**
- Bold one-liner above results: *"You'll save ₹X by switching to New Regime AND adding ₹Y to 80C. Do this before 31 Jul to apply for FY26."*
- Includes deadline awareness (uses today's date vs ITR deadline)

**1.4 Embed mode** (foundation for Phase 3b backlink farming)
- Add `?embed=1` query param handling in [src/templates/tool.njk](src/templates/tool.njk): hides header/footer/sidebar, sets compact CSS class
- Add to [src/js/utils.js](src/js/utils.js) `createCalculator` factory: postMessage iframe height to parent on result render
- No public embed.js loader yet — that ships in Phase 3 with backend tracking

**1.5 Edge case inputs (lite — gated behind "Advanced" toggle)**
- v0.5 ships: standard deduction toggle (old vs new), home loan interest (24b), 80CCD(1B) NPS top-up
- v0.5 explicitly defers: RSU/ESOP, LTCG/STCG, freelance 44ADA, NRI status (these require more legal accuracy work — go in v1.0)

**1.6 SEO content rewrite for the page**
- 800 words below tool: "Old vs New Regime — How to Choose in 2 Minutes", "Section 80C — What Counts and What Doesn't", "Form 10-IEA — When and How to File"
- 8 FAQ entries (FAQPage schema)
- Internal links from 5 related tools (HRA, salary-slip, EPF, PPF, capital-gains)

### v0.5 Out-of-scope (deferred to v1.0)
- PDF report generation
- Save scenario (no backend dependency in v0.5)
- Multi-year projection
- Full edge cases (RSU/ESOP, LTCG/STCG, freelance, NRI)
- WhatsApp deadline reminders

### Verification (Phase 1, v0.5)
- Manual: 5 sample tax scenarios (₹5L / ₹10L / ₹15L / ₹25L / ₹50L gross) produce sensible ranked recommendations
- Optimizer recommends regime switch when crossover threshold crossed
- `tests/formulas/finance/income-tax.test.js` passes with 40+ new optimizer cases
- `?embed=1` renders calculator-only on 3 tested pages; postMessage fires height events
- Lighthouse mobile ≥90 (slight drop OK due to optimizer JS)
- GSC indexing requested for the new URL within 24 hrs of deploy

---

## Phase 2 — Minimal Backend (Wks 8–11, by 5 Jul 2026)

**Why this phase exists:** Phase 3 (embeds, WhatsApp, newsletter) and Phase 4 (premium, B2B) all need a backend. Building it now unblocks both. Edge-native to keep cost ~₹0.

### Steps

**2.1 Cloudflare Worker scaffold**
- New folder `worker/` with: `index.ts` (Hono router), `wrangler.toml`, `schema.sql` (D1 migrations), `package.json` (separate from root — keep static site deps clean)
- Routes: `/api/health`, `/api/auth/magic-link`, `/api/scenario`, `/api/embed/track`, `/api/wa/webhook`, `/api/razorpay/webhook`, `/api/v1/calculate/*` (stub for Phase 6 API tier)
- Deploy to `api.figuretools.com` (Cloudflare custom domain)

**2.2 D1 schema**
```
users (id, email, premium_until, created_at)
scenarios (id, user_id, tool_slug, payload_json, created_at)
embed_events (host, tool_slug, day, count)  -- aggregated daily
wa_users (phone, last_seen, message_count)
newsletter_subs (email, confirmed_at, unsub_token)
```

**2.3 Auth — passwordless magic links**
- Resend account (free tier 3K emails/mo); SPF/DKIM on figuretools.com
- Magic link flow: email → 15-min signed JWT → set `ft_session` cookie (HttpOnly, Secure, SameSite=Lax, 90-day)
- Cloudflare Turnstile on magic-link request (free, blocks scripted abuse)
- Client-side helper: new file `src/js/auth.js` (lazy-loaded, only on pages with save/premium UI)

**2.4 Razorpay subscriptions**
- Razorpay account + KYC (~3 days)
- ₹199/yr subscription plan; UPI autopay enabled (critical for India retention)
- Webhook → updates `users.premium_until`
- Test mode end-to-end before live mode

**2.5 Static-site contract enforcement**
- Add CI check: build static site, block `api.figuretools.com` in test fetch, verify all 100 tool pages still render and calculate correctly
- This is the "backend optional" invariant. Never break it.

### Verification (Phase 2)
- Worker deployed; `curl https://api.figuretools.com/api/health` returns 200
- Magic link email arrives ≤10s; clicking signs in; cookie set
- Razorpay test mode: complete ₹199 sub via UPI; webhook fires; D1 `premium_until` updated
- Static site renders 100% with `api.*` blocked (CI check passes)
- Turnstile rejects scripted curl to magic-link endpoint

---

## Phase 3 — Distribution Engine (Wks 8–17, by 16 Aug 2026)

**Runs parallel with Phase 2.** Three channels in priority order. **Traffic-first means we over-invest here.**

### 3a. Embed widgets — backlink farming + future B2B funnel (Wks 8–13)

This is the **#1 SEO lever**. Free embed = "Powered by figuretools.com" backlink at scale.

1. **Public loader** `src/static/embed.js` (~3KB, no deps): reads `data-tool` attribute, injects styled iframe pointing to `/{cat}/{slug}/?embed=1`, listens for postMessage height
2. **Embed docs page** `src/pages/embed.njk` — copy-paste integration code, live preview, list of 20 supported tools
3. **Tracking** — embed.js POSTs to `/api/embed/track` (host, tool_slug). Aggregated daily in D1.
4. **Outreach campaign** (the actual work):
   - Build list of 100 mid-DR Indian finance/HR/CA blogs (target DR 20–50)
   - Personal email pitch: "I built a calculator that fits your [post topic]. Free embed, no strings, your readers don't leave your site."
   - Send 10/week × 10 weeks = 100 emails
   - Track in a Google Sheet: contacted, replied, embedded, backlinks earned
   - **Target by Wk 17:** 15 sites embedded = 15 quality backlinks

### 3b. WhatsApp bot — distribution channel Google can't kill (Wks 10–13)

1. **WhatsApp Cloud API setup**: Meta Business account, phone number, webhook to `/api/wa/webhook` (free up to 1K conversations/mo, then ~₹0.40/msg)
2. **Parser**: regex + simple intent classifier for 10 highest-intent tools (EMI, SIP, Tax, GST, Discount, Tip, Currency, Age, BMI, Percentage)
3. **Response template**: result + UTM-tagged link back to the full tool page (drives traffic back to site)
4. **Discovery**: every tool's share-bar gets "Get this on WhatsApp" CTA → opens `wa.me/<number>?text=Hi`
5. **Viral loop**: every WA response includes "Forward this to a friend" with pre-filled deep-link

### 3c. Newsletter — owned channel, retention engine (Wks 11–17, low-effort)

1. **Signup** — single form on top 20 traffic pages + footer everywhere
2. **Confirmation flow** via Resend (double opt-in for deliverability)
3. **Cadence: weekly Friday email** — "This Week's Money Decision"
   - 1 timely tip (Budget update, RBI repo change, deadline alert)
   - 1 tool deep-dive (with deep-link)
   - 1 affiliate-backed product mention (Phase 4 onwards only)
4. **Target by Wk 17:** 500 subscribers (modest, builds compounding)

### 3d. Manual seeding — Reddit + Quora (ongoing, ~2 hrs/week)

1. r/IndiaInvestments, r/personalfinanceindia, r/IndianStreetBets, r/BangaloreMains
2. Quora Spaces: "Personal Finance India", "Income Tax India"
3. Rule: only answer when the tool is genuinely the best answer. Burn-out risk is real.
4. Track click-throughs via UTM parameters

### Verification (Phase 3)
- embed.js loads on a test third-party HTML page; postMessage resizes correctly
- 100 outreach emails sent; ≥15 sites embedded; ≥10 backlinks live (verified via Ahrefs/GSC)
- WhatsApp bot responds to "EMI 25L 8.5% 20yr" within 3s with formatted result + UTM link
- 500 newsletter subscribers; first 4 weekly issues sent; ≥35% open rate
- 30 Reddit/Quora answers posted; ≥200 click-throughs tracked

---

## Phase 4 — Monetization Stack (Wks 18–27, by 25 Oct 2026)

**Order matters: AdSense → Affiliate → B2B → Premium (validation).**

### 4a. AdSense — passive layer (Wk 18+)

- AdSense should be approved by now (applied Phase 0). If not, follow up.
- Slot placement: below-fold on tool pages (1 leaderboard), mid-content on info pages (1 in-content), sticky bottom mobile (1 banner)
- **Hard rule: zero ads above tool fold.** Bounce rate matters more than ad density at this stage.
- Use [src/templates/tool.njk](src/templates/tool.njk) `toolExtra` block to inject ad slot only on tool pages (not flagship Optimizer — keep flagship clean as it's the brand showcase)

### 4b. Affiliate — intent-keyed (Wks 18–22)

| Tool category | Affiliate | Estimated payout | Placement |
|---|---|---|---|
| Income Tax, Salary Slip | ClearTax, TaxBuddy ITR filing | ₹100–500/filing | "File your ITR" button below results, peak Mar–Jul |
| SIP, MF returns | Groww, INDmoney, Kuvera | ₹500–1,500/funded acct | "Start your SIP" CTA in result summary |
| BMI, calorie | HealthifyMe, Cult.fit | ₹50–300/signup | Soft CTA, low priority |
| Insurance | Ditto, PolicyBazaar | ₹800–2,000/lead | "Get a quote" below results on relevant tools |
| Loans | BankBazaar, Paisabazaar CPA | ₹50–500/lead | Below EMI/home-loan results |

- Track all clicks via Plausible custom events
- Affiliate IDs centralized in `src/_data/affiliates.json` (single edit point)

### 4c. B2B embeds — outbound sales (Wks 18–27)

- **Target list:** HR-techs (Keka, RazorpayX Payroll, Pazcare, Pocket HRMS), CA firm websites, payroll vendors, fintech blogs
- **Pricing tiers:**
  - Free: "Powered by figuretools" badge required
  - Starter ₹999/mo: branded color, no badge, 5 tools, basic analytics dashboard
  - Pro ₹4,999/mo: white-label, all tools, custom domain (`calc.theircompany.com`), priority support
- **Sales motion:** 20 cold emails/week, follow-up cadence, demo via embed-docs page
- **Target by Wk 27:** 5 paying customers (~₹15K MRR — small but proves the channel)

### 4d. Premium ₹199/yr — validation, not optimization (Wk 22+)

- Quietly launch in flagship Optimizer only: "Save this scenario" / "Download PDF" gated
- **No paywall popups, no upsells, no email nags.** This is for measuring willingness-to-pay, not for revenue this year.
- Target by Wk 27: 50 paid users (~₹10K MRR, mostly noise — but validates the wedge)
- If conversion >2% of flagship Optimizer users, escalate priority in Phase 6

### Verification (Phase 4)
- AdSense earning ≥₹500/day by Wk 24; ad slots verified below-fold via DOM scan on every tool page
- Affiliate clicks tracked; first ₹1,000 affiliate payout received
- 5 B2B customers paying; first ₹15K MRR invoice cycle complete
- 50 premium subscribers; conversion funnel measured

---

## Phase 5 — Flagship v1.0 + Compounding (Wks 28–40, by 1 Feb 2027)

**Why now:** FY27 tax-planning kicks in Feb 2027 (Budget announced ~1 Feb, salary employees start optimizing investments before 31 Mar). Need v1.0 live by 1 Feb to ride the cycle.

### v1.0 adds (over v0.5)

**5.1 PDF report**
- Lazy-load `pdf-lib` only on "Download Report" click (saves ~50KB on initial load)
- 2-page report: regime comparison, ranked recommendations, Form 10-IEA pre-fill helper, "show your CA" summary
- Premium: no watermark; Free: small "figuretools.com" footer

**5.2 Saved scenarios** (uses Phase 2 backend)
- "Save this scenario" → magic link if not signed in → D1 stores payload
- Free: 1 saved scenario; Premium: unlimited
- Access from any device via session cookie

**5.3 Multi-year projection**
- "What if your salary grows 10%/yr for 5 years?" — table + vanilla SVG chart
- Tax savings compound visualization

**5.4 Full edge cases**
- RSU/ESOP grants (cost-basis + perquisite + capital gains)
- LTCG/STCG capital gains mixing (post-2024 indexation rules)
- Freelance income (44ADA presumptive)
- NRI status flag (different slabs, no rebate)
- Each gets its own input section + 20+ vitest cases

**5.5 WhatsApp deadline reminders** (premium)
- Opt-in: "Remind me 7 days before ITR deadline"
- Worker cron job sends WA template message via Cloud API
- Drives premium retention

**5.6 Compounding from Phase 3 data**
- Identify which Phase 3 channel produced best ROI (embeds vs WA vs newsletter)
- Double down on that channel; deprioritize the others
- Likely winner forecast: embeds (compounding backlinks) — but data decides

### Verification (Phase 5)
- v1.0 deployed by 25 Jan 2027 (1-week buffer)
- PDF generation works; 2-page report under 200KB; pdf-lib NOT loaded on simple/optimizer-only flow (Network tab check)
- Saved scenario round-trips: save on desktop, retrieve on mobile via magic link
- All 4 edge case modules pass vitest with 20+ tests each (80+ new tests)
- WA reminder cron fires for test user 7 days before configured deadline

---

## Phase 6 — Scale (Feb 2027 – Oct 2027)

**Data-driven decisions only. No new bets without evidence.**

1. **Hindi UI toggle** — only if ≥15% traffic from Hindi-belt states (Plausible region report). If yes: phased — categories/tool titles first, FAQ second, full content third.
2. **API tier** — only if ≥3 embed customers ask for programmatic access. ₹2K/mo (10K calls), ₹10K/mo (100K calls). Stub already exists at `/api/v1/calculate/*` from Phase 2.
3. **3 new wedge tools per quarter** — chosen via GSC gap analysis: high-impressions queries we don't yet rank for.
4. **Quarterly Budget config update** — externalized in [src/_data/taxConfig.json](src/_data/taxConfig.json) and `ptRates.json`. Versioned per FY.
5. **Kill rule** — any tool with zero impressions for 90 consecutive days gets noindexed (continue from Phase 0 rationalization).

---

## Effort Allocation (15 hrs/week)

| Activity | Weekly hours | Notes |
|---|---|---|
| Coding (flagship + backend + embeds) | 6 | Heaviest in Phases 1–2; tapers in 4–5 |
| Outreach (embed sales, B2B) | 3 | 10–20 cold emails/week |
| Content (newsletter + Reddit/Quora) | 3 | 1 newsletter + 5 quality answers |
| SEO + analytics review | 1 | Weekly GSC + Plausible review |
| Customer support + bug fixes | 1 | Will grow with traffic |
| Strategy/planning buffer | 1 | Don't skip this |

---

## Critical Files

**Modify (Phase 0–1)**
- [src/index.njk](src/index.njk) — hero copy + tagline pivot
- [src/_data/site.json](src/_data/site.json) — site title/description/OG
- [src/_data/tools.json](src/_data/tools.json) — add `deemphasize` flag (~30 entries) + `decisionSummary` field on top 10
- [src/_data/categories.json](src/_data/categories.json) — outcome-oriented taglines
- [src/sitemap.njk](src/sitemap.njk) — exclude deemphasized tools
- [src/templates/tool.njk](src/templates/tool.njk) — noindex when deemphasized; `?embed=1` mode handling
- [src/tools/income-tax-calculator.njk](src/tools/income-tax-calculator.njk) — Simple/Optimizer mode toggle
- [src/js/utils.js](src/js/utils.js) — embed mode in `createCalculator`; `setDecisionSummary` helper
- [src/js/formulas/finance/income-tax.js](src/js/formulas/finance/income-tax.js) — extend with edge cases (Phase 5)
- [tests/formulas/finance/income-tax.test.js](tests/formulas/finance/income-tax.test.js) — +40 cases v0.5, +80 cases v1.0

**New (Phase 1–5)**
- `src/js/formulas/finance/income-tax-optimizer.js` — ranking engine
- `src/js/auth.js` — client-side magic link UX (Phase 2)
- `src/js/pdf-report.js` — lazy pdf-lib wrapper (Phase 5)
- `src/static/embed.js` — public embed loader (Phase 3a)
- `src/_data/affiliates.json` — centralized affiliate IDs (Phase 4b)
- `src/pages/embed.njk` — B2B integration docs (Phase 3a)
- `worker/index.ts`, `schema.sql`, `wrangler.toml` (Phase 2)
- `worker/handlers/{whatsapp,scenario,auth,embed,razorpay}.ts`

**Reference (don't modify, follow conventions)**
- [/memories/repo/figuretools-template-structure.md](/memories/repo/figuretools-template-structure.md) — full template/CSS/JS conventions
- `FT.createCalculator` factory in [src/js/utils.js](src/js/utils.js) — all new tools must use this

---

## Success Metrics & Kill Criteria

| Metric | Wk 11 (5 Jul) | Wk 27 (25 Oct) | Wk 40 (1 Feb 27) | Oct 2027 |
|---|---|---|---|---|
| Monthly visitors | 5K | 25K | 60K | **150K** |
| Embedded sites | 3 | 15 | 30 | 60 |
| Newsletter subs | 100 | 500 | 1.5K | **5K** |
| WA bot users | 50 | 500 | 2K | 8K |
| AdSense MRR | — | ₹15K | ₹40K | **₹1L** |
| Affiliate MRR | — | ₹10K | ₹40K | **₹1.2L** |
| B2B MRR | — | ₹15K | ₹50K | **₹1.5L** |
| Premium MRR | — | ₹2K | ₹15K | ₹40K (validation) |
| **Total MRR** | — | ₹42K | ₹1.45L | **₹4L+** |

**Kill criteria** — if any of the following hit, we re-plan:
- 7 Jun 2026: flagship v0.5 not live → critical, miss FY26 cycle, slip B2B and brand work to compensate
- 25 Oct 2026: AdSense + Affiliate combined < ₹10K/mo → channel mix wrong, revisit content vs distribution split
- 1 Feb 2027: total MRR < ₹50K → consider going harder on B2B outbound or paid acquisition test
- Oct 2027: total MRR < ₹2L → strategy is wrong; honest re-think (sell? pivot? reduce scope?)

---

## Open Items (not blocking — track and resolve in-flight)

1. **Razorpay KYC** — start in Phase 2 (3-day approval window).
2. **WhatsApp Business verification** — start in Phase 2 alongside Razorpay (parallel workflows, no dependency).
3. **Outreach email template** — draft in Wk 7, polish in Wk 8 before sending. A/B test subject lines after first 30 sends.
4. **De-emphasis list — final 30 tools** — decided in Wk 1 with a scoring spreadsheet; needs ~2 hrs.
5. **Affiliate partner approvals** — apply in Wk 16; some take 2–3 weeks, so start before Phase 4b begins.
