/**
 * Generate PWA PNG icons from src/static/favicon.svg.
 * Outputs to src/static/:
 *   - icon-192.png             (192x192, transparent)
 *   - icon-512.png             (512x512, transparent)
 *   - icon-512-maskable.png    (512x512, 80% safe-zone, brand-color background)
 *   - apple-touch-icon-180.png (180x180, white background, no transparency)
 * Run: node scripts/generate-pwa-icons.js
 */
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const STATIC_DIR = path.join(__dirname, "..", "src", "static");
const SRC_SVG = path.join(STATIC_DIR, "favicon.svg");
const BRAND = "#1a56db";
const WHITE = "#ffffff";

if (!fs.existsSync(SRC_SVG)) {
  console.error(`Source SVG not found: ${SRC_SVG}`);
  process.exit(1);
}

const svgBuffer = fs.readFileSync(SRC_SVG);

async function makeStandard(size, outName) {
  const out = path.join(STATIC_DIR, outName);
  await sharp(svgBuffer, { density: 384 })
    .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toFile(out);
  console.log(`  ${outName} (${size}x${size})`);
}

async function makeMaskable(size, outName) {
  // Maskable icons need a safe zone: art occupies the inner ~80% (Android masks the rest).
  const out = path.join(STATIC_DIR, outName);
  const inner = Math.round(size * 0.8);
  const innerBuffer = await sharp(svgBuffer, { density: 384 })
    .resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: BRAND,
    },
  })
    .composite([{ input: innerBuffer, gravity: "center" }])
    .png({ compressionLevel: 9 })
    .toFile(out);
  console.log(`  ${outName} (${size}x${size}, maskable)`);
}

async function makeApple(size, outName) {
  // iOS requires opaque background; use white for contrast.
  const out = path.join(STATIC_DIR, outName);
  const inner = Math.round(size * 0.85);
  const innerBuffer = await sharp(svgBuffer, { density: 384 })
    .resize(inner, inner, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .png()
    .toBuffer();
  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: WHITE,
    },
  })
    .composite([{ input: innerBuffer, gravity: "center" }])
    .png({ compressionLevel: 9 })
    .toFile(out);
  console.log(`  ${outName} (${size}x${size}, apple)`);
}

(async () => {
  console.log("Generating PWA icons from favicon.svg…");
  await makeStandard(192, "icon-192.png");
  await makeStandard(512, "icon-512.png");
  await makeMaskable(512, "icon-512-maskable.png");
  await makeApple(180, "apple-touch-icon-180.png");
  console.log("Done.");
})().catch((err) => {
  console.error("Icon generation failed:", err);
  process.exit(1);
});
