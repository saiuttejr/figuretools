#!/usr/bin/env node
/**
 * Tool Scaffolding CLI — figuretools.com
 *
 * Usage:
 *   npm run new-tool <slug> <category>
 *
 * Example:
 *   npm run new-tool compound-annual-growth finance
 *
 * Generates:
 *   - src/tools/<slug>-calculator.njk  (template with form, results, content, and script blocks)
 *   - Adds entry to src/_data/tools.json
 *   - Creates src/formulas/<slug>.html if formulaModule is used
 */

const fs = require("fs");
const path = require("path");

const CATEGORIES = [
  "finance", "health", "utility", "math", "datetime", "business", "education", "converters"
];

// ── Parse args ─────────────────────────────────
const args = process.argv.slice(2);
if (args.length < 2) {
  console.error("Usage: npm run new-tool <slug> <category>");
  console.error("  slug      — e.g. compound-annual-growth (no -calculator suffix)");
  console.error("  category  — one of: " + CATEGORIES.join(", "));
  process.exit(1);
}

const rawSlug = args[0].replace(/-calculator$/, "");
const slug = rawSlug + "-calculator";
const category = args[1];

if (!CATEGORIES.includes(category)) {
  console.error("Invalid category: " + category);
  console.error("Must be one of: " + CATEGORIES.join(", "));
  process.exit(1);
}

// ── Check for conflicts ────────────────────────
const toolFile = path.resolve(__dirname, "../src/tools", slug + ".njk");
if (fs.existsSync(toolFile)) {
  console.error("Tool file already exists: " + toolFile);
  process.exit(1);
}

// ── Generate title from slug ───────────────────
function titleCase(str) {
  return str.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}
const title = titleCase(rawSlug) + " Calculator";
const shortTitle = titleCase(rawSlug);

// ── Generate .njk file ─────────────────────────
const today = new Date().toISOString().slice(0, 10);
const njkContent = `---
title: "${title}"
metaTitle: "${title} — Free Online Tool | figuretools.com"
metaDescription: "Free ${title.toLowerCase()}. Calculate results instantly with a clean, fast, mobile-friendly tool."
description: "Calculate ${rawSlug.replace(/-/g, " ")} values quickly and accurately."
icon: ""
lastUpdated: "${today}"
category: ${category}
permalink: /${category}/${slug}/
---

{% extends "tool.njk" %}

{% block toolInputs %}
<div class="form-group">
  <label for="value1">Value 1</label>
  <div class="input-wrapper has-unit-left">
    <span class="input-unit">₹</span>
    <input type="number" id="value1" placeholder="e.g. 1000" min="0" step="any">
  </div>
  <span class="error-msg" id="value1-error"></span>
</div>
<div class="form-group">
  <label for="value2">Value 2</label>
  <div class="input-wrapper has-unit-right">
    <input type="number" id="value2" placeholder="e.g. 10" min="0" step="any">
    <span class="input-unit-right">%</span>
  </div>
  <span class="error-msg" id="value2-error"></span>
</div>
{% endblock %}

{% block toolResults %}
<div class="result-grid">
  <div class="result-card highlight">
    <div class="result-label">Result</div>
    <div class="result-value" id="mainResult">—</div>
  </div>
  <div class="result-card">
    <div class="result-label">Secondary</div>
    <div class="result-value" id="secondaryResult">—</div>
  </div>
</div>
{% endblock %}

{% block toolContent %}
<h2>How to Use the ${title}</h2>
<p>Enter your values and click Calculate to see the result instantly.</p>

<h2>Formula</h2>
<div class="formula-box">
  <p><strong>Result</strong> = Value 1 × Value 2 / 100</p>
</div>
{% endblock %}

{% block toolScript %}
<script>
function calculate() {
  if (!validateNum("value1", { min: 0, required: true })) return;
  if (!validateNum("value2", { min: 0, required: true })) return;

  var v1 = getNum("value1");
  var v2 = getNum("value2");

  // TODO: Replace with actual formula
  var result = v1 * v2 / 100;

  setResult("mainResult", formatCurrency(Math.round(result)));
  setResult("secondaryResult", formatNumber(result, 2));
  setResult("resultSummary", "Result: " + formatCurrency(Math.round(result)));
  show("results");
}

FT.createCalculator({ formId: "calcForm", calculate: calculate });
</script>
{% endblock %}
`;

fs.writeFileSync(toolFile, njkContent, "utf8");
console.log("✓ Created " + path.relative(process.cwd(), toolFile));

// ── Add to tools.json ──────────────────────────
const toolsJsonPath = path.resolve(__dirname, "../src/_data/tools.json");
const tools = JSON.parse(fs.readFileSync(toolsJsonPath, "utf8"));

// Check if slug already exists
if (tools.find(t => t.slug === slug)) {
  console.log("⚠ Entry already exists in tools.json, skipping");
} else {
  const catLabels = {
    finance: "Finance & Tax", health: "Health & Fitness", utility: "Daily Utilities",
    math: "Math", datetime: "Date & Time", business: "Business",
    education: "Education", converters: "Converters"
  };

  const newEntry = {
    id: slug,
    title: title,
    shortTitle: shortTitle,
    slug: slug,
    category: category,
    categoryLabel: catLabels[category] || category,
    description: "Calculate " + rawSlug.replace(/-/g, " ") + " values quickly and accurately.",
    metaTitle: title + " — Free Online Tool | figuretools.com",
    metaDescription: "Free " + title.toLowerCase() + ". Calculate results instantly with a clean, fast, mobile-friendly tool.",
    formulaModule: rawSlug,
    icon: "",
    inputs: [
      { id: "value1", label: "Value 1", unit: "₹", type: "number", placeholder: "e.g. 1000" },
      { id: "value2", label: "Value 2", unit: "%", type: "number", placeholder: "e.g. 10" }
    ],
    keywords: rawSlug.split("-"),
    subcategory: "",
    trending: false,
    faqs: [],
    lastUpdated: today,
    ctaLabel: "Calculate",
    defaults: { value1: 1000, value2: 10 }
  };

  tools.push(newEntry);
  fs.writeFileSync(toolsJsonPath, JSON.stringify(tools, null, 2) + "\n", "utf8");
  console.log("✓ Added entry to tools.json (" + tools.length + " tools total)");
}

// ── Create formula placeholder ─────────────────
const formulaDir = path.resolve(__dirname, "../src/templates/formulas");
if (!fs.existsSync(formulaDir)) fs.mkdirSync(formulaDir, { recursive: true });
const formulaFile = path.join(formulaDir, rawSlug + ".html");
if (!fs.existsSync(formulaFile)) {
  const formulaContent = `<div class="formula-reference">
  <h4>${title} Formula</h4>
  <p><strong>Result</strong> = Value 1 &times; Value 2 / 100</p>
  <p class="text-muted">Update this formula reference in src/templates/formulas/${rawSlug}.html</p>
</div>
`;
  fs.writeFileSync(formulaFile, formulaContent, "utf8");
  console.log("✓ Created " + path.relative(process.cwd(), formulaFile));
}

console.log("\nNext steps:");
console.log("  1. Edit src/tools/" + slug + ".njk — update inputs, results, and calculate()");
console.log("  2. Edit src/_data/tools.json — refine the entry (description, inputs, keywords, faqs)");
console.log("  3. Edit src/templates/formulas/" + rawSlug + ".html — update formula reference");
console.log("  4. Run: npm run build");
console.log("  5. Run: npm test");
