/**
 * Post-build asset minifier.
 * 1. Bundles CSS partials into a single global.css (eliminates @import waterfall).
 * 2. Minifies all CSS files (clean-css level 2).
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

// --- Step 1: Bundle CSS @imports into single file ---
const globalCssPath = path.join(SITE_DIR, "css", "global.css");
if (fs.existsSync(globalCssPath)) {
  const globalSrc = fs.readFileSync(globalCssPath, "utf8");
  const cssDir = path.dirname(globalCssPath);
  // Replace @import url('partials/X.css') with file contents
  const bundled = globalSrc.replace(
    /@import\s+url\(['"]?([^'")\s]+)['"]?\)\s*;/g,
    (match, relPath) => {
      const partialPath = path.join(cssDir, relPath);
      if (fs.existsSync(partialPath)) {
        const content = fs.readFileSync(partialPath, "utf8");
        // Remove the partial file — it's now inlined
        fs.unlinkSync(partialPath);
        return `/* --- ${relPath} --- */\n${content}`;
      }
      console.warn(`[bundle] partial not found: ${partialPath}`);
      return match; // keep original if missing
    }
  );
  fs.writeFileSync(globalCssPath, bundled);
  // Clean up empty partials/ directory if it exists and is empty
  const partialsDir = path.join(cssDir, "partials");
  if (fs.existsSync(partialsDir)) {
    const remaining = fs.readdirSync(partialsDir);
    if (remaining.length === 0) {
      fs.rmdirSync(partialsDir);
    }
  }
  console.log(`Bundled CSS partials into global.css (eliminated @import waterfall)`);
}

// --- Step 2: Minify all CSS files ---
const cssFiles = walk(SITE_DIR, ".css");
let cssSaved = 0;
for (const file of cssFiles) {
  const src = fs.readFileSync(file, "utf8");
  const result = new CleanCSS({ level: 2 }).minify(src);
  if (!result.errors.length && result.styles.length > 0) {
    fs.writeFileSync(file, result.styles);
    cssSaved += src.length - result.styles.length;
  } else if (result.errors.length) {
    console.warn(`[minify-assets] skipped ${file}:`, result.errors.join("; "));
  }
}

console.log(
  `Minified ${cssFiles.length} CSS files (saved ~${(cssSaved / 1024).toFixed(1)} KB)`
);
