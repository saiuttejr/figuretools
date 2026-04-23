/**
 * Post-build asset minifier.
 * Minifies CSS and JS files in _site/ after Eleventy build.
 * Run: node scripts/minify-assets.js
 */
const fs = require("fs");
const path = require("path");
const CleanCSS = require("clean-css");

const SITE_DIR = path.join(__dirname, "..", "_site");

function walk(dir, ext) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full, ext));
    } else if (entry.name.endsWith(ext)) {
      results.push(full);
    }
  }
  return results;
}

// Minify CSS
const cssFiles = walk(SITE_DIR, ".css");
let cssSaved = 0;
for (const file of cssFiles) {
  const src = fs.readFileSync(file, "utf8");
  const result = new CleanCSS({ level: 2 }).minify(src);
  if (!result.errors.length) {
    fs.writeFileSync(file, result.styles);
    cssSaved += src.length - result.styles.length;
  }
}

console.log(
  `Minified ${cssFiles.length} CSS files (saved ~${(cssSaved / 1024).toFixed(1)} KB)`
);
