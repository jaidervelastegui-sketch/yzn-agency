// Final night-operation captures: local production (same code as release commit)
// plus a real screenshot of the password-protected Preview URL.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const BASE = 'http://localhost:3001';
const PREVIEW = 'https://yzn-agency-k3b5g4zlv-alexisger25-1433s-projects.vercel.app';
const OUT = 'C:\\Users\\Jaide\\Documents\\YZN_Revision_ChatGPT\\Operacion_Nocturna';
const FILE = path.join(OUT, '04_VALIDACION_FINAL.json');
const sha = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const dims = (f) => {
  const b = fs.readFileSync(f);
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
};

const targets = [
  { file: 'HOME_ESCRITORIO.png', path: '/', w: 1920, h: 1080, full: true },
  { file: 'HOME_MOVIL.png', path: '/', w: 390, h: 844, full: true },
  { file: 'SERVICIOS_ESCRITORIO.png', path: '/servicios', w: 1920, h: 1080, full: true },
  { file: 'SERVICIOS_MOVIL.png', path: '/servicios', w: 390, h: 844, full: true },
  { file: 'CONTACTO_MOVIL.png', path: '/', w: 390, h: 844, full: false, contact: true },
];

const browser = await chromium.launch({ headless: true });
const captures = [];
for (const t of targets) {
  const c = await browser.newContext({
    viewport: { width: t.w, height: t.h },
    isMobile: t.w < 500,
    hasTouch: t.w < 500,
    deviceScaleFactor: 1,
  });
  const p = await c.newPage();
  await p.goto(`${BASE}${t.path}`, { waitUntil: 'load' });
  try { await p.locator('[class*="z-[100]"]').waitFor({ state: 'detached', timeout: 8000 }); } catch { throw new Error(`loader ${t.file}`); }
  if (t.contact) {
    await p.locator('#contacto').scrollIntoViewIfNeeded();
    await p.evaluate(() => window.scrollBy(0, 90));
    await p.waitForTimeout(700);
  } else {
    await p.evaluate(async () => {
      const step = Math.max(300, innerHeight * 0.5);
      for (let i = 0; i < 60; i++) {
        const y = scrollY;
        const max = document.documentElement.scrollHeight - innerHeight;
        if (y >= max - 2) break;
        scrollTo(0, Math.min(y + step, max));
        await new Promise((r) => setTimeout(r, 200));
      }
      scrollTo(0, 0);
      for (let i = 0; i < 60; i++) { if (scrollY === 0) break; await new Promise((r) => setTimeout(r, 100)); }
    });
  }
  await p.evaluate(() => document.fonts.ready);
  const pre = await p.evaluate(() => ({
    scrollY: Math.round(scrollY),
    navTop: Math.round(document.querySelector('header.nav').getBoundingClientRect().top),
    brokenImages: Array.from(document.images).filter((i) => !i.complete || i.naturalWidth === 0).length,
  }));
  if (!t.contact && (pre.scrollY !== 0 || pre.navTop !== 0)) throw new Error(`preflight ${t.file}: ${JSON.stringify(pre)}`);
  if (pre.brokenImages) throw new Error(`broken images ${t.file}`);
  const file = path.join(OUT, t.file);
  await p.screenshot({ path: file, fullPage: !!t.full });
  captures.push({ file: t.file, url: `${BASE}${t.path}`, source: 'LOCAL PRODUCTION next start :3001', viewport: { width: t.w, height: t.h }, dimensions: dims(file), capturedAt: new Date().toISOString(), sha256: sha(file), preflight: pre });
  console.log(`CAPTURE ${t.file}`);
  await c.close();
}

// Real screenshot of the protected Preview URL (no bypass attempted).
{
  const c = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await c.newPage();
  const r = await p.goto(PREVIEW, { waitUntil: 'load', timeout: 60000 });
  const title = await p.title();
  const file = path.join(OUT, 'PREVIEW_FINAL.png');
  await p.screenshot({ path: file, fullPage: false });
  captures.push({ file: 'PREVIEW_FINAL.png', url: PREVIEW, source: 'VERCEL PREVIEW (protected)', httpStatus: r.status(), title, viewport: { width: 1440, height: 900 }, dimensions: dims(file), capturedAt: new Date().toISOString(), sha256: sha(file), note: 'Muestra la pantalla de acceso de Vercel; no se eludió la protección.' });
  console.log(`PREVIEW CAPTURE title="${title}"`);
  await c.close();
}

await browser.close();
const data = JSON.parse(fs.readFileSync(FILE, 'utf8'));
data.captures = captures;
data.capturesGeneratedAt = new Date().toISOString();
fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
console.log('Metadata written');
