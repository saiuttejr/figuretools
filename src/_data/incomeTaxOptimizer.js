/**
 * Eleventy data file — exposes the Income Tax Optimizer source as a string for
 * inlining into the income-tax-calculator template. Single source of truth:
 * src/js/formulas/finance/income-tax-optimizer.js.
 *
 * The exported source strips ES `import`/`export` keywords so the inlined block
 * runs as classic browser script. The optimizer's import of income-tax.js is
 * removed because the engine source is inlined separately above it.
 */
const fs = require("fs");
const path = require("path");

module.exports = function () {
  const file = path.resolve(__dirname, "../js/formulas/finance/income-tax-optimizer.js");
  const raw = fs.readFileSync(file, "utf8");
  // Strip the `import { ... } from "./income-tax.js";` line(s) — engine inlined separately.
  // Strip `export ` prefix from declarations.
  return raw
    .replace(/^\s*import\s+[^;]+;\s*$/gm, "")
    .replace(/\bexport\s+function\b/g, "function");
};
