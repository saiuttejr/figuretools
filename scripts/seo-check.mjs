#!/usr/bin/env node
/**
 * SEO regression check.
 * Walks _site/ and asserts every HTML page has the required SEO surface.
 * Exits non-zero on first violation. Run after `npm run build`.
 *
 * Checks per page:
 *  - <title> non-empty
 *  - <meta name="description"> non-empty, ≤ 200 chars
 *  - <link rel="canonical"> present, absolute URL
 *  - <meta property="og:title"> + og:description + og:image
 *  - At least one <script type="application/ld+json"> block, JSON-parseable
 */
import { readFileSync, readdirSync, statSync } from "fs";
import { join } from "path";

const SITE = "_site";
/** Path patterns to skip (HTML fragments, not full pages). */
const SKIP_PATTERNS = [/^\/formulas\//, /^\/offline\//];
const errors = [];
let pages = 0;

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const s = statSync(full);
    if (s.isDirectory()) out.push(...walk(full));
    else if (name.endsWith(".html")) out.push(full);
  }
  return out;
}

function pick(html, re) {
  const m = html.match(re);
  return m ? m[1].trim() : null;
}

const files = walk(SITE);
for (const f of files) {
  const rel = f.replace(/\\/g, "/").replace(`${SITE}/`, "/");
  if (SKIP_PATTERNS.some((re) => re.test(rel))) continue;
  pages++;
  const html = readFileSync(f, "utf8");
  // Skip meta-refresh redirect stubs (still need title + canonical, checked below).
  const isRedirect = /<meta\s+http-equiv=["']refresh["']/i.test(html);
  const fail = (msg) => errors.push(`${rel} → ${msg}`);

  const title = pick(html, /<title>([^<]+)<\/title>/i);
  if (!title) fail("missing <title>");

  const desc = pick(html, /<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
  if (!desc && !isRedirect) fail("missing meta description");
  else if (desc && desc.length > 200) fail(`meta description too long (${desc.length} chars)`);

  const canonical = pick(html, /<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
  if (!canonical) fail("missing canonical");
  else if (!/^https?:\/\//.test(canonical)) fail(`canonical not absolute: ${canonical}`);

  const ogt = pick(html, /<meta\s+property=["']og:title["']\s+content=["']([^"']+)["']/i);
  const ogd = pick(html, /<meta\s+property=["']og:description["']\s+content=["']([^"']+)["']/i);
  const ogi = pick(html, /<meta\s+property=["']og:image["']\s+content=["']([^"']+)["']/i);
  if (!ogt && !isRedirect) fail("missing og:title");
  if (!ogd && !isRedirect) fail("missing og:description");
  if (!ogi && !isRedirect) fail("missing og:image");

  const jsonldBlocks = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)];
  if (jsonldBlocks.length === 0) {
    // 404, offline, redirect stubs may legitimately skip schema
    if (!/404|offline/i.test(rel) && !isRedirect) fail("missing JSON-LD schema block");
  } else {
    for (const [i, b] of jsonldBlocks.entries()) {
      try { JSON.parse(b[1].trim()); }
      catch (e) { fail(`JSON-LD block #${i + 1} unparseable: ${e.message}`); }
    }
  }
}

if (errors.length) {
  console.error(`\nSEO check FAILED — ${errors.length} issue(s) across ${pages} pages:\n`);
  for (const e of errors.slice(0, 50)) console.error("  ✗ " + e);
  if (errors.length > 50) console.error(`  ...and ${errors.length - 50} more`);
  process.exit(1);
}

console.log(`SEO check OK — ${pages} pages, all required meta + JSON-LD present.`);
