// Local-production captures for Fase08B. The Vercel Preview is password protected,
// so these are explicitly labelled LOCAL (same code as commit e9c21e1).
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const BASE = process.env.YZN_BASE_URL || 'http://localhost:3001';
const OUT = process.env.YZN_OUT_DIR || 'C:\\Users\\Jaide\\Documents\\YZN_Revision_ChatGPT\\Fase08B';
const VALIDATION = path.join(OUT, 'VALIDACION_PREVIEW.json');
const sha = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const dims = (f) => {
  const b = fs.readFileSync(f);
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
};

const targets = [
  { file: 'HOME_ESCRITORIO.png', path: '/', width: 1920, height: 1080 },
  { file: 'HOME_MOVIL.png', path: '/', width: 390, height: 844 },
  { file: 'SERVICIOS_ESCRITORIO.png', path: '/servicios', width: 1920, height: 1080 },
  { file: 'SERVICIOS_MOVIL.png', path: '/servicios', width: 390, height: 844 },
];

const browser = await chromium.launch({ headless: true });
const captures = [];
for (const t of targets) {
  const c = await browser.newContext({
    viewport: { width: t.width, height: t.height },
    deviceScaleFactor: 1,
    isMobile: t.width < 500,
    hasTouch: t.width < 500,
  });
  const p = await c.newPage();
  await p.goto(`${BASE}${t.path}`, { waitUntil: 'load' });
  try { await p.locator('[class*="z-[100]"]').waitFor({ state: 'detached', timeout: 8000 }); } catch { throw new Error(`loader: ${t.file}`); }
  await p.evaluate(async () => {
    const step = Math.max(300, window.innerHeight * 0.5);
    for (let i = 0; i < 60; i++) {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (y >= max - 2) break;
      window.scrollTo(0, Math.min(y + step, max));
      await new Promise((r) => setTimeout(r, 220));
    }
    window.scrollTo(0, 0);
    for (let i = 0; i < 60; i++) {
      if (window.scrollY === 0) break;
      await new Promise((r) => setTimeout(r, 100));
    }
  });
  await p.evaluate(() => document.fonts.ready);
  const pre = await p.evaluate(() => ({
    scrollY: Math.round(window.scrollY),
    navbarTop: Math.round(document.querySelector('header.nav').getBoundingClientRect().top),
    brokenImages: Array.from(document.images).filter((i) => !i.complete || i.naturalWidth === 0).length,
  }));
  if (pre.scrollY !== 0 || pre.navbarTop !== 0 || pre.brokenImages) throw new Error(`preflight ${t.file}: ${JSON.stringify(pre)}`);
  const file = path.join(OUT, t.file);
  await p.screenshot({ path: file, fullPage: true });
  captures.push({
    file: t.file,
    source: 'LOCAL PRODUCTION (next start :3001) — Preview protegido con contraseña',
    url: `${BASE}${t.path}`,
    viewport: { width: t.width, height: t.height },
    dimensions: dims(file),
    capturedAt: new Date().toISOString(),
    sha256: sha(file),
    preflight: pre,
  });
  console.log(`LOCAL CAPTURE ${t.file}`);
  await c.close();
}
await browser.close();

const data = JSON.parse(fs.readFileSync(VALIDATION, 'utf8'));
data.remotePreview = {
  url: process.env.YZN_PREVIEW_URL || 'https://yzn-agency-k3b5g4zlv-alexisger25-1433s-projects.vercel.app',
  protected: true,
  observedTitle: 'Login - Vercel',
  consequence: 'No fue posible ejecutar auditorías ni capturas sobre el Preview sin credenciales; no se sustituyeron silenciosamente por resultados remotos.',
};
data.localCaptures = captures;
fs.writeFileSync(VALIDATION, JSON.stringify(data, null, 2));
console.log('Metadata written');
