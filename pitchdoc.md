

figuretools.com  —  Product & Business Blueprint
## Page 1

figuretools.com
Product & Business Blueprint — v2.0 (Updated 2026-03-31)


Target market
## India (primary)
Initial cost
## ~₹1,200/yr
Status
100 tools live, pre-launch
Revenue model
AdSense + Affiliate


## 1. Project Overview
figuretools.com is a fast, India-first utility platform — a central hub of **100 calculators, converters,
and everyday tools** across 8 categories (Finance, Health, Math, Business, Utility, DateTime,
Education, Converters) built for high-intent search traffic. Every tool lives on its own SEO-optimised
page, loads in under one second, and requires zero sign-up. Revenue comes from display
advertising, with affiliate channels unlocking as the audience grows.

The core thesis is simple: utility-tool searches are among the highest-intent, lowest-friction
queries on the internet. Users want an answer in five seconds, not an experience. The site wins
by being the fastest, cleanest, most India-aware option on the page.


## 2. Positioning & Differentiation
Dozens of tool sites already exist. The ones that win share three traits: ruthless performance,
content depth below each tool, and a geographic angle that global competitors ignore.
figuretools.com competes on all three with a specific India-first focus.

Pillar What it means in practice
India-first tools GST calculator, income tax (old vs new regime), HRA exemption,
SIP, EPF — tools global sites handle poorly or not at all
Sub-1 second load Static HTML/CSS/JS, CDN-served, no framework bloat. Core Web
Vitals green across all tools.
Shareable results Every tool result generates a pre-filled URL (e.g.
?principal=500000&rate=8.5). Easy WhatsApp sharing — enormous
distribution channel in India.

figuretools.com  —  Product & Business Blueprint
## Page 2
Content depth 400–600 words of accurate, readable content below each tool.
Ranks on informational intent, not just the tool keyword. Earns
backlinks organically.
JSON-driven engine One calculation engine reads a config file. Adding a new tool =
adding a JSON entry. Scales to 100+ tools without code duplication.


## 3. Tool Roadmap
3.1 Phase 1 — Flagship Tools (MVP) [COMPLETE]
12 tools launched covering Finance (7), Health (1), and Utility (4).

Tool Why it’s priority
Income Tax Calculator (old vs
new regime)
Most searched finance query in India. No good side-by-side
comparison tool exists.
EMI Calculator High volume, high CPM. Standard but must be faster and cleaner
than NerdWallet/BankBazaar.
SIP Returns Calculator Strongly tied to SEBI-driven MF awareness campaigns. Growing
search trend.
GST Calculator Business users, B2B intent, higher CPM. GST-inclusive vs exclusive
toggle is the differentiator.
HRA Exemption Calculator Salaried users. Highly specific, underserved. Strong backlink
potential from HR/payroll blogs.
EPF Maturity Calculator Long tenure calculations with interest compounding. Most sites get
the formula wrong.
BMI Calculator (Indian scale) WHO BMI cutoffs differ from Indian-population-adjusted ones. This
is the hook.
Age Calculator Evergreen, very high volume. Easy to add date-difference and
zodiac as sub-features.
Percentage Calculator 3-in-1: X% of Y, X is what % of Y, % change. Covers all search
variants.
Discount Calculator E-commerce utility. Add "best price after n% off" variant for festival
season traffic.
## Unit Converter (multi-
category)
Length, weight, temperature, data. One page with tab UI — not
separate pages.

figuretools.com  —  Product & Business Blueprint
## Page 3
Salary Slip Breakdown CTC to in-hand calculator with PF, professional tax, gratuity. Unique,
high-value.

3.2 Phase 2 — Finance & Health Expansion [COMPLETE]
Added 23 tools: 16 Finance + 7 Health. Categories now have subcategory grouping.

3.3 Phase 3 — Math, Business, Education, Converters [COMPLETE]
Added 47 tools across 4 new categories. Mega-menu, tools directory, category-grid partial introduced.

3.4 Phase 4 — DateTime & Final Utilities [COMPLETE]
Added 18 tools (10 DateTime + 8 Utility). Total: 100 tools across 8 categories.
All tools have FAQ schema, shareable URLs, WhatsApp share, and print-friendly output.

3.5 Phase 5 — Growth (Upcoming)
- Hindi and regional language UI toggles
- "Compare" mode: side-by-side EMI across banks, old vs new tax regime summary
- Email newsletter: "Tool of the week"
- AdSense integration and affiliate partnerships


## 4. Flagship Tool: Income Tax Calculator
This is the centrepiece tool. It should be built first, polished longest, and used as the template
for all subsequent finance tools.

Why this is the moat
India has two coexisting tax regimes (old and new) introduced in Budget 2020, updated in 2023 and
- Most people do not know which one saves them more money. No clean, accurate, side-by-side
comparison tool exists for salaried employees.

A well-built version of this tool will earn natural backlinks from personal finance blogs, CA firms, and
HR portals — the highest-quality links for a new domain.

Required inputs
- Gross annual CTC
- HRA received + rent paid + city type (metro/non-metro)
- Section 80C investments (PF, PPF, ELSS, LIC)
- Section 80D (health insurance premium)

figuretools.com  —  Product & Business Blueprint
## Page 4
- NPS (80CCD 1B, up to ₹50,000 additional)
- Standard deduction (auto-applied: ₹50,000 old / ₹75,000 new from FY25-26)

## Output
- Taxable income under both regimes
- Tax + surcharge + cess under both regimes
- In-hand monthly salary under both regimes
- Clear recommendation: "You save ₹X,XXX with the New Regime"
- Shareable URL with all inputs pre-filled


## 5. Technical Architecture
## 5.1 Stack
## Layer Decision
Frontend Vanilla HTML/CSS/JS (no framework). Fastest possible load.
Framework adds 50–200KB with zero user benefit for a calculator.
Templating 11ty (Eleventy) or plain HTML with a build script. Each tool page is
generated from a JSON config at build time.
Hosting Vercel or Cloudflare Pages (free tier). Edge CDN means sub-100ms
TTFB globally.
Analytics Plausible (privacy-first, lightweight, ₹700/mo) or GA4 (free).
Plausible preferred — no cookie banner needed.
Search Console Google Search Console + Bing Webmaster from day 1. Track
impressions before traffic.

5.2 JSON-Driven Tool Engine
Every tool is defined by a JSON config. The build step generates the HTML page. This is the
architectural decision that separates a 10-tool site from a 100-tool site without extra engineering
cost.

Example config entry (EMI calculator)
## { "id": "emi-calculator",
"title": "EMI Calculator",
## "slug": "/finance/emi-calculator",
## "category": "finance",

figuretools.com  —  Product & Business Blueprint
## Page 5
"inputs": [{"id": "principal", "label": "Loan Amount", "unit": "₹", "type": "number"},
{"id": "rate", "label": "Interest Rate", "unit": "%", "type": "number"},
{"id": "tenure", "label": "Tenure", "unit": "months", "type": "number"}],
## "formula": "emi",
## "content_file": "emi-calculator.md" }


- SEO Strategy
SEO is the only acquisition channel at launch. The strategy has three layers: on-page signals,
content depth, and link acquisition. All three must work together — tools alone will not rank
against established domains.

6.1 On-Page Essentials
- URL structure: /category/tool-name (e.g. /finance/emi-calculator)
- Title tag: "EMI Calculator — Free Online Tool | figuretools.com"
- Meta description: answer the search intent in 155 chars
- H1 matches the target keyword exactly
- Schema.org markup: FAQPage for the Q&A section, SoftwareApplication for the tool
- Sitemap.xml auto-generated at build, submitted on day 1
- Core Web Vitals: LCP < 1.5s, CLS = 0, INP < 100ms

6.2 Content Template (Per Tool Page)
## Section Content
Tool (above fold) Calculator UI. Instant results. No ads above fold.
How to use (150 words) Step-by-step in plain language. Targets "how to use X calculator"
queries.
What is X (150 words) Plain-language explainer. Targets "what is EMI" informational intent.
Formula & example (100
words)
Show the actual formula and a worked example. Earns featured
snippets.
India-specific context (100
words)
RBI guidelines, Indian norms, applicable laws. Makes content
genuinely unique.
FAQ (5 questions) Schema-marked. Each question targets a long-tail keyword variant.

## 6.3 Link Acquisition

figuretools.com  —  Product & Business Blueprint
## Page 6
- Guest posts on Hindi personal finance blogs (Jagoinvestor, Stable Investor) — Indian
finance niche has many mid-DR sites that accept genuine contributions
- Submit tools to Indian startup directories: Product Hunt, BetaList, IndianStartups.io
- Answer Quora and Reddit (r/IndiaInvestments) questions with tool links where genuinely
helpful
- Reach out to CA firms and payroll software companies for calculator embed partnerships


## 7. Monetisation
7.1 Phase 1 — AdSense (Month 0–6)
Apply for AdSense after publishing 15+ content-rich pages. Approval typically takes 2–4 weeks
once content threshold is met. Finance tools in India command ₹20–50 CPM — significantly
above the Indian average of ₹10–15.

Traffic milestone Estimated monthly revenue
10,000 monthly visitors ₹2,000 – ₹5,000
30,000 monthly visitors ₹6,000 – ₹15,000
100,000 monthly visitors ₹20,000 – ₹50,000
300,000 monthly visitors ₹60,000 – ₹1,50,000

Ad placement plan: one leaderboard below the tool result, one responsive in-content unit mid-
way through the content, one sticky mobile banner (bottom). No ads above the tool fold —
bounce rate matters more than ad density at this stage.

7.2 Phase 2 — Affiliate (Month 4+)
- Mutual fund tools: Groww, Zerodha affiliate for SIP/MF sign-ups (₹500–1,500 per funded
account)
- Insurance tools: PolicyBazaar / Ditto affiliate for health/term insurance (₹800–2,000 per
lead)
- Loans: BankBazaar or PaisaBazaar CPA for loan inquiry leads
- Tax filing: ClearTax or TaxBuddy affiliate for ITR filing season (March–July peak)

## 7.3 Phase 3 — Newsletter / Email
A weekly email ("This week's most useful tool") with 5,000+ subscribers becomes a direct
affiliate channel with no algorithm dependency. Capture emails via a lightweight inline subscribe
form on high-traffic pages. Target: 5,000 subscribers by month 12.

figuretools.com  —  Product & Business Blueprint
## Page 7


## 8. Development & Launch Plan

## Phase Deliverable Status
0 Setup & architecture DONE
1 MVP — 12 core tools DONE (12 tools)
2 Finance & Health expansion DONE (+23 tools = 35)
3 Math, Business, Education, Converters DONE (+47 tools = 82)
4 DateTime & final Utilities DONE (+18 tools = 100)
5 Monetisation & growth NOT STARTED


## 9. Risks & Mitigations

Risk 1: Google SERP features displace tool clicks
Google’s native calculators (EMI, BMI, unit converters) appear in SERPs and satisfy zero-click intent.
Mitigation: rank on informational queries (“how is EMI calculated”, “old vs new tax regime India”) not
just tool keywords. Content depth is the moat, not the calculator itself.

Risk 2: New domain sandbox (6–12 months to rank)
New .com domains rarely rank well before 6 months regardless of content quality. Mitigation: start
link acquisition in month 1, not month 6. Even 5–10 quality backlinks from Indian finance blogs in the
first 3 months measurably accelerates exit from sandbox.

Risk 3: AdSense approval delay

figuretools.com  —  Product & Business Blueprint
## Page 8
AdSense requires substantial content and good UX before approval. Plan for zero ad revenue for the
first 4 months. The site runs at ₹100/month (domain amortised) so this is not a business risk — just a
timeline one.

Risk 4: High competition for generic tool keywords
Mitigation: do NOT target “EMI calculator” head term initially. Target “EMI calculator with prepayment
India”, “EMI calculator with processing fee”, “home loan EMI 2025”. Long-tail keywords are winnable
in months 3–6; head terms in month 9+.


## 10. Success Metrics

## Metric Target Current
Indexed pages (Month 2) 12+ pages 117 pages built (pre-index)
Tools published 100 100 (DONE)
Search impressions (Month 3) 1,000+/month Pending launch
Organic clicks (Month 6) 3,000–5,000/month Pending launch
Monthly visitors (Month 9) 20,000–50,000 Pending launch
AdSense revenue (Month 6) ₹2,000+/month Pending launch
Affiliate revenue (Month 9) ₹5,000+/month Pending launch
Email subscribers (Month 12) 5,000+ Not started
Core Web Vitals All green on all tool pages


## 11. Cost Summary

## Item Cost
Domain: figuretools.com ₹1,200 / year (~₹100/month)
Hosting (Vercel / Cloudflare
## Pages)
₹0 — free tier covers static sites easily
Analytics (Plausible) ₹700/month (optional — GA4 is free)

figuretools.com  —  Product & Business Blueprint
## Page 9
CDN ₹0 — Cloudflare free tier
Total monthly burn (minimal) ~₹100/month
Total monthly burn (with
## Plausible)
## ~₹800/month

This is effectively a zero-cost business to run. The only real investment is time.


- Domain Decision: figuretools.com

Recommendation: Register it
figuretools.com clearly communicates breadth ("all") and the core value proposition ("fast"). The .com
extension is the correct choice for an SEO-driven, ad-monetised site targeting a broad audience.

Registration cost (₹1,200/yr) is negligible relative to the project’s potential. Domain names do not
rank — content and links do — so do not let domain choice become a blocking decision.

If open: register today. Alternatives to consider if unavailable: fasttools.in, calcfast.com, toolsfast.in.

figuretools.com
Document version 1.0  •  Refined with strategic enhancements