#!/usr/bin/env node
/**
 * IndexNow ping for figuretools.
 * Reads _site/sitemap.xml, extracts <loc> URLs, and submits them to IndexNow.
 * Bing, Yandex, Seznam, Naver and others share the IndexNow protocol.
 *
 * Usage:
 *   node scripts/indexnow-ping.mjs              # submit all sitemap URLs
 *   node scripts/indexnow-ping.mjs url1 url2    # submit specific URLs only
 *
 * Env overrides (optional):
 *   INDEXNOW_KEY     - API key (default: hardcoded below, must match the key file at site root)
 *   INDEXNOW_HOST    - host (default: figuretools.com)
 *   INDEXNOW_ENDPOINT- endpoint (default: https://api.indexnow.org/IndexNow)
 */

import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

// Skip on Vercel preview/development deploys — only ping on production.
// VERCEL_ENV is "production" | "preview" | "development" on Vercel.
// CI runs unrelated to Vercel won't have VERCEL_ENV set, so they proceed normally.
if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
  console.log(`[indexnow] Skipping (VERCEL_ENV=${process.env.VERCEL_ENV}, not production).`);
  process.exit(0);
}

const KEY = process.env.INDEXNOW_KEY || "5aae3a4de02f4ebdac6c5481a5364360";
const HOST = process.env.INDEXNOW_HOST || "figuretools.com";
const ENDPOINT = process.env.INDEXNOW_ENDPOINT || "https://api.indexnow.org/IndexNow";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = resolve(process.cwd(), "_site", "sitemap.xml");
const BATCH_SIZE = 10000; // IndexNow per-request limit

async function urlsFromSitemap() {
  const xml = await readFile(SITEMAP_PATH, "utf8");
  const urls = [];
  const re = /<loc>([^<]+)<\/loc>/g;
  let m;
  while ((m = re.exec(xml)) !== null) {
    urls.push(m[1].trim());
  }
  return urls;
}

async function submit(urls) {
  const body = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  };
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });
  return { status: res.status, text: await res.text().catch(() => "") };
}

async function main() {
  const argv = process.argv.slice(2);
  let urls = argv.length ? argv : await urlsFromSitemap();

  // Only submit URLs on the configured host
  urls = urls.filter(u => {
    try { return new URL(u).host === HOST; } catch { return false; }
  });

  if (urls.length === 0) {
    console.log("[indexnow] No URLs to submit. Skipping.");
    return;
  }

  console.log(`[indexnow] Submitting ${urls.length} URL(s) to ${ENDPOINT}`);
  for (let i = 0; i < urls.length; i += BATCH_SIZE) {
    const batch = urls.slice(i, i + BATCH_SIZE);
    const { status, text } = await submit(batch);
    // 200 = accepted, 202 = accepted (queued), 422 = some URLs invalid
    if (status === 200 || status === 202) {
      console.log(`[indexnow] Batch ${i / BATCH_SIZE + 1}: ${status} OK (${batch.length} URLs)`);
    } else {
      console.error(`[indexnow] Batch ${i / BATCH_SIZE + 1}: ${status} ${text}`);
      process.exitCode = 1;
    }
  }
}

main().catch(err => {
  console.error("[indexnow] Failed:", err.message);
  process.exit(1);
});
