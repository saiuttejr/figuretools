/**
 * Eleventy data file — exposes the Income Tax engine source code as a string
 * so the income-tax-calculator template can inline it into a browser <script>.
 * Single source of truth: src/js/formulas/finance/income-tax.js.
 *
 * The exported source replaces ES `export` keywords with plain declarations
 * so the inlined block runs as classic browser script. All public symbols
 * become page-local.
 */
const fs = require("fs");
const path = require("path");

module.exports = function () {
  const file = path.resolve(__dirname, "../js/formulas/finance/income-tax.js");
  const raw = fs.readFileSync(file, "utf8");
  // Strip ES module syntax for inline browser use.
  const browserSafe = raw.replace(/\bexport\s+function\b/g, "function");
  return browserSafe;
};
