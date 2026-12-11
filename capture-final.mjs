// Generates final evidence directly from the local production server (next start).
// Captures: URL, viewport, real PNG dimensions, timestamp and SHA-256, all in code.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const BASE = process.env.YZN_BASE_URL || 'http://localhost:3001';
const OUT = process.env.YZN_OUT_DIR || 'C:\\Users\\Jaide\\Documents\\YZN_Revision_ChatGPT\\Cierre08A';
const REPO = process.env.YZN_REPO || 'C:\\Users\\Jaide\\Documents\\Proyectos Personales\\yzn-agency';
const VALIDATION = path.join(OUT, 'VALIDACION_REAL.json');
fs.mkdirSync(OUT, { recursive: true });

function sha256(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

function pngDimensions(file) {
  const buf = fs.readFileSync(file);
  if (buf.subarray(1, 4).toString() !== 'PNG') throw new Error(`Not a PNG: ${file}`);
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

const targets = [
  { file: 'HOME_ESCRITORIO_FULL.png', url: `${BASE}/`, width: 1920, height: 1080, isMobile: false },
  { file: 'HOME_MOVIL_FULL.png', url: `${BASE}/`, width: 390, height: 844, isMobile: true },
  { file: 'SERVICIOS_ESCRITORIO_FULL.png', url: `${BASE}/servicios`, width: 1920, height: 1080, isMobile: false },
  { file: 'SERVICIOS_MOVIL_FULL.png', url: `${BASE}/servicios`, width: 390, height: 844, isMobile: true },
  { file: 'PORTFOLIO_MOVIL.png', url: `${BASE}/portfolio`, width: 390, height: 844, isMobile: true },
];

const browser = await chromium.launch({ headless: true });
const captures = [];

for (const target of targets) {
  const context = await browser.newContext({
    viewport: { width: target.width, height: target.height },
    deviceScaleFactor: 1,
    isMobile: target.isMobile,
    hasTouch: target.isMobile,
  });
  const page = await context.newPage();
  await page.goto(target.url, { waitUntil: 'load' });

  // Loader must disappear before any capture.
  try {
    await page.locator('[class*="z-[100]"]').waitFor({ state: 'detached', timeout: 8000 });
  } catch {
    throw new Error(`Loader did not dismiss for ${target.file}`);
  }

  const preflight = await page.evaluate(async () => {
    await document.fonts.ready;
    const brokenImages = Array.from(document.images)
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.getAttribute('src'));
    const main = document.querySelector('main');
    const h1 = document.querySelector('h1');
    return {
      fontsStatus: document.fonts.status,
      fontCount: document.fonts.size,
      brokenImages,
      mainVisible: !!main && getComputedStyle(main).visibility === 'visible',
      h1Opacity: h1 ? Number(getComputedStyle(h1).opacity) : -1,
      sections: document.querySelectorAll('section[id]').length,
    };
  });
  if (preflight.fontsStatus !== 'loaded') throw new Error(`Fonts not loaded: ${target.file}`);
  if (preflight.brokenImages.length) throw new Error(`Broken images: ${target.file} ${preflight.brokenImages}`);
  if (!preflight.mainVisible || preflight.h1Opacity < 0.9) {
    throw new Error(`Content not visible: ${target.file} ${JSON.stringify(preflight)}`);
  }

  // Progressive scroll (triggers ScrollTrigger) and return to the top.
  await page.evaluate(async () => {
    const step = Math.max(400, window.innerHeight * 0.8);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 130));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 400));
  });

  const file = path.join(OUT, target.file);
  await page.screenshot({ path: file, fullPage: true });
  const dim = pngDimensions(file);
  captures.push({
    file: target.file,
    url: target.url,
    viewport: { width: target.width, height: target.height, isMobile: target.isMobile },
    dimensions: dim,
    fullPage: true,
    capturedAt: new Date().toISOString(),
    sha256: sha256(file),
    preflight,
  });
  console.log(`CAPTURED ${target.file} ${dim.width}x${dim.height}`);
  await context.close();
}

// Open Graph image: copied from the official file in public/ and hashed from the final bytes.
const ogSrc = path.join(REPO, 'public', 'og-image.png');
const ogDst = path.join(OUT, 'OG_IMAGE.png');
fs.copyFileSync(ogSrc, ogDst);
const ogDim = pngDimensions(ogDst);
captures.push({
  file: 'OG_IMAGE.png',
  url: `${BASE}/og-image.png`,
  viewport: null,
  dimensions: ogDim,
  fullPage: false,
  capturedAt: new Date().toISOString(),
  sha256: sha256(ogDst),
  source: 'public/og-image.png (official logo, no private audiovisual resources)',
});
console.log(`OG_IMAGE ${ogDim.width}x${ogDim.height}`);

await browser.close();

const validation = JSON.parse(fs.readFileSync(VALIDATION, 'utf8'));
validation.captures = captures;
validation.capturesGeneratedAt = new Date().toISOString();
fs.writeFileSync(VALIDATION, JSON.stringify(validation, null, 2));
console.log(`Metadata written into ${VALIDATION}`);
