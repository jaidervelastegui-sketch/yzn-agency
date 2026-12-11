// Release V1 visual evidence from the LOCAL PRODUCTION server (next start).
// Full-document scroll reveals every ScrollTrigger before capture; scroll returns
// to a verified scrollY=0 so fixed navbar is rendered at the top of the image.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const BASE = process.env.YZN_BASE_URL || 'http://localhost:3001';
const OUT = process.env.YZN_OUT_DIR || 'C:\\Users\\Jaide\\Documents\\YZN_Revision_ChatGPT\\ReleaseV1';
const COMPARE = process.env.YZN_COMPARE_DIR || 'C:\\Users\\Jaide\\AppData\\Local\\Temp\\opencode\\release-visual-reduced';
const VALIDATION = path.join(OUT, 'VALIDACION.json');
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(COMPARE, { recursive: true });

const sha256 = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const pngSize = (file) => {
  const b = fs.readFileSync(file);
  if (b.subarray(1, 4).toString() !== 'PNG') throw new Error(`Not PNG: ${file}`);
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
};

const targets = [
  { file: 'HOME_ESCRITORIO.png', url: '/', width: 1920, height: 1080, mobile: false },
  { file: 'HOME_MOVIL.png', url: '/', width: 390, height: 844, mobile: true },
  { file: 'SERVICIOS_ESCRITORIO.png', url: '/servicios', width: 1920, height: 1080, mobile: false },
  { file: 'SERVICIOS_MOVIL.png', url: '/servicios', width: 390, height: 844, mobile: true },
  { file: 'PORTFOLIO_MOVIL.png', url: '/portfolio', width: 390, height: 844, mobile: true },
  { file: 'CONTACTO_MOVIL.png', url: '/', width: 390, height: 844, mobile: true, contact: true },
];

async function revealAndReturn(page) {
  await page.evaluate(async () => {
    const step = Math.max(300, window.innerHeight * 0.5);
    for (let i = 0; i < 60; i++) {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (y >= max - 2) break;
      window.scrollTo(0, Math.min(y + step, max));
      await new Promise((r) => setTimeout(r, 220));
    }
  });
  await page.evaluate(async () => {
    window.scrollTo(0, 0);
    for (let i = 0; i < 60; i++) {
      if (window.scrollY === 0) return;
      await new Promise((r) => setTimeout(r, 100));
    }
    throw new Error(`scrollY did not return to 0 (${window.scrollY})`);
  });
  await page.waitForTimeout(300);
}

async function preflight(page, contactOnly) {
  const data = await page.evaluate(async (contactOnly) => {
    await document.fonts.ready;
    const eff = (el) => {
      let o = 1;
      let n = el;
      while (n && n.nodeType === 1) { o *= Number(getComputedStyle(n).opacity); n = n.parentElement; }
      const s = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return { opacity: Number(o.toFixed(3)), visibility: s.visibility, display: s.display, height: Math.round(r.height) };
    };
    const sels = contactOnly
      ? ['form.contact-card', '#contacto h2', '[data-motion-section="contact"] .contact-grid']
      : ['header.nav', 'form.contact-card', '.steps > li', '.modality-card', 'details.faq-item', '[data-motion-cta]', '#proyectos'];
    const found = {};
    for (const sel of sels) {
      const els = Array.from(document.querySelectorAll(sel));
      found[sel] = els.length ? { count: els.length, first: eff(els[0]), last: eff(els[els.length - 1]) } : { count: 0 };
    }
    return {
      fontsStatus: document.fonts.status,
      brokenImages: Array.from(document.images).filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute('src')),
      scrollY: Math.round(window.scrollY),
      navbarTop: Math.round(document.querySelector('header.nav')?.getBoundingClientRect().top ?? -1),
      found,
    };
  }, contactOnly);
  if (data.fontsStatus !== 'loaded') throw new Error(`fonts: ${data.fontsStatus}`);
  if (data.brokenImages.length) throw new Error(`broken images: ${data.brokenImages.join(', ')}`);
  if (!contactOnly && data.scrollY !== 0) throw new Error(`scrollY=${data.scrollY}`);
  if (!contactOnly && data.navbarTop !== 0) throw new Error(`navbarTop=${data.navbarTop}`);
  for (const [sel, v] of Object.entries(data.found)) {
    if (contactOnly && v.count === 0) continue;
    if (!v.count) continue;
    for (const key of ['first', 'last']) {
      const e = v[key];
      if (!e) continue;
      if (e.opacity < 0.9 || e.visibility !== 'visible' || e.display === 'none' || e.height <= 0) {
        throw new Error(`invisible ${sel} (${key}): ${JSON.stringify(e)}`);
      }
    }
  }
  return data;
}

const browser = await chromium.launch({ headless: true });
const captures = [];
const comparison = [];

for (const t of targets) {
  for (const reduced of [false, true]) {
    const context = await browser.newContext({
      viewport: { width: t.width, height: t.height },
      deviceScaleFactor: 1,
      isMobile: t.mobile,
      hasTouch: t.mobile,
      reducedMotion: reduced ? 'reduce' : 'no-preference',
    });
    const page = await context.newPage();
    await page.goto(`${BASE}${t.url}`, { waitUntil: 'load' });
    try { await page.locator('[class*="z-[100]"]').waitFor({ state: 'detached', timeout: 8000 }); } catch { throw new Error(`loader stayed for ${t.file}`); }
    await page.waitForTimeout(400);

    if (t.contact) {
      await page.locator('#contacto').scrollIntoViewIfNeeded();
      // Keep the fixed navbar from covering the section heading in the viewport capture.
      await page.evaluate(() => window.scrollBy(0, 90));
      await page.waitForTimeout(500);
    } else {
      await revealAndReturn(page);
    }
    const pre = await preflight(page, !!t.contact);

    const name = reduced ? t.file.replace('.png', '_REDUCED.png') : t.file;
    const file = path.join(reduced ? COMPARE : OUT, name);
    if (t.contact) {
      await page.screenshot({ path: file, fullPage: false });
    } else {
      await page.screenshot({ path: file, fullPage: true });
    }
    const rec = {
      file: name,
      url: `${BASE}${t.url}`,
      viewport: { width: t.width, height: t.height, isMobile: t.mobile },
      dimensions: pngSize(file),
      fullPage: !t.contact,
      reducedMotion: reduced,
      capturedAt: new Date().toISOString(),
      sha256: sha256(file),
      preflight: pre,
    };
    if (reduced) comparison.push(rec); else captures.push(rec);
    console.log(`${reduced ? 'COMPARE' : 'CAPTURE'} ${name} ${rec.dimensions.width}x${rec.dimensions.height}`);
    await context.close();
  }
}

await browser.close();

const validation = JSON.parse(fs.readFileSync(VALIDATION, 'utf8'));
validation.captures = captures;
validation.reducedMotionComparison = comparison;
validation.capturesGeneratedAt = new Date().toISOString();
fs.writeFileSync(VALIDATION, JSON.stringify(validation, null, 2));
console.log('Capture metadata written into VALIDACION.json');
