// Night operation extension of validate-production.mjs.
// Appends real, uniquely-identified checks to the existing results file.
import { chromium } from 'playwright';
import fs from 'node:fs';

const BASE = process.env.YZN_BASE_URL || 'http://localhost:3001';
const FILE = process.env.YZN_VALIDATION_OUT ||
  'C:\\Users\\Jaide\\Documents\\YZN_Revision_ChatGPT\\Operacion_Nocturna\\04_VALIDACION_FINAL.json';

const data = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const existing = new Set(data.results.map((r) => r.id));
const added = [];
const browser = await chromium.launch({ headless: true });

function add(id, area, status, detail) {
  if (existing.has(id)) throw new Error(`Duplicate id: ${id}`);
  existing.add(id);
  added.push({ id, area, status, detail, at: new Date().toISOString() });
}
function assert(c, m) { if (!c) throw new Error(m); }
async function check(id, area, fn) {
  try { add(id, area, 'PASS', String((await fn()) ?? 'ok')); }
  catch (e) { add(id, area, 'FAIL', String(e?.message || e)); }
}
async function loaderGone(p) {
  try { await p.locator('[class*="z-[100]"]').waitFor({ state: 'detached', timeout: 8000 }); } catch {}
}
async function revealAll(p) {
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
async function visibility(p, sels) {
  return p.evaluate((sels) => {
    const read = (el) => {
      let o = 1, n = el;
      while (n && n.nodeType === 1) { o *= Number(getComputedStyle(n).opacity); n = n.parentElement; }
      const r = el.getBoundingClientRect();
      return { o: Number(o.toFixed(3)), v: getComputedStyle(el).visibility, h: Math.round(r.height) };
    };
    return Object.fromEntries(sels.map((s) => {
      const els = Array.from(document.querySelectorAll(s));
      return [s, els.length ? { count: els.length, first: read(els[0]) } : { count: 0 }];
    }));
  }, sels);
}
function assertVisible(map) {
  for (const [sel, v] of Object.entries(map)) {
    assert(v.count > 0, `${sel} missing`);
    assert(v.first.o > 0.9 && v.first.v === 'visible' && v.first.h > 0, `${sel} ${JSON.stringify(v.first)}`);
  }
}

const widths = [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920, 2560];
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  for (const [name, path, sels] of [
    ['home', '/', ['header.nav', 'form.contact-card', '.steps > li']],
    ['servicios', '/servicios', ['header.nav', '.modality-card', 'details.faq-item', '[data-motion-cta]']],
  ]) {
    await check(`night-responsive-${name}-${w}`, 'Responsive', async () => {
      const r = await p.goto(`${BASE}${path}`, { waitUntil: 'load' });
      await loaderGone(p);
      await revealAll(p);
      assert(r.status() === 200, `status ${r.status()}`);
      const m = await p.evaluate(() => ({
        sw: document.documentElement.scrollWidth,
        iw: window.innerWidth,
        navTop: Math.round(document.querySelector('header.nav').getBoundingClientRect().top),
        footers: document.querySelectorAll('footer').length,
        loaders: document.querySelectorAll('[class*="z-[100]"]').length,
      }));
      assert(m.sw <= m.iw + 1, `overflow ${m.sw}>${m.iw}`);
      assert(m.navTop === 0, `navTop ${m.navTop}`);
      assert(m.footers === 1 && m.loaders === 0, `footers=${m.footers} loaders=${m.loaders}`);
      assertVisible(await visibility(p, sels));
      return `${w}px sin overflow, nav=0, contenido visible`;
    });
  }
  await ctx.close();
}

// Navigation: back/forward and reload on an internal route.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await check('night-back-forward', 'Navegación', async () => {
    await p.goto(`${BASE}/`, { waitUntil: 'load' }); await loaderGone(p);
    await p.locator('nav.nav-links a[href="/servicios"]').click();
    await p.waitForURL('**/servicios'); await loaderGone(p);
    assert((await p.locator('footer').count()) === 1, 'footer en servicios');
    await p.goBack(); await p.waitForURL(`${BASE}/`);
    assert((await p.locator('footer').count()) === 1, 'footer al volver');
    await p.goForward(); await p.waitForURL('**/servicios');
    assert((await p.locator('footer').count()) === 1, 'footer al avanzar');
    return 'back/forward con footer único';
  });
  await check('night-reload-internal', 'Navegación', async () => {
    const r = await p.reload({ waitUntil: 'load' });
    await loaderGone(p);
    assert(r.status() === 200 && new URL(p.url()).pathname === '/servicios', 'reload falló');
    assert((await p.locator('footer').count()) === 1, 'footer tras reload');
    return 'reload /servicios 200';
  });
  await check('night-keyboard-nav', 'Accesibilidad', async () => {
    await p.goto(`${BASE}/`, { waitUntil: 'load' }); await loaderGone(p);
    await p.keyboard.press('Tab');
    const f = await p.evaluate(() => ({ tag: document.activeElement?.tagName, visible: !!document.activeElement?.getBoundingClientRect().width }));
    assert(f.tag === 'A' && f.visible, `foco=${JSON.stringify(f)}`);
    return `primer foco: ${f.tag}`;
  });
  await ctx.close();
}

// Anchor offset, zoom, headers, SEO and 404.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await check('night-anchor-contact', 'UX', async () => {
    await p.goto(`${BASE}/`, { waitUntil: 'load' }); await loaderGone(p);
    const navH = await p.evaluate(() => Math.round(document.querySelector('header.nav').getBoundingClientRect().height));
    await p.locator('nav.nav-links a[href="#contacto"]').click();
    // Lenis + smooth scroll need to settle before measuring the final anchor position.
    await p.waitForTimeout(1600);
    const top = await p.evaluate(() => Math.round(document.querySelector('#contacto').getBoundingClientRect().top));
    assert(top >= navH - 4 && top <= navH + 24, `contacto top=${top}, nav=${navH}`);
    return `#contacto top=${top} (nav=${navH})`;
  });
  await check('night-zoom-150', 'Responsive', async () => {
    const cdp = await ctx.newCDPSession(p);
    await cdp.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1.5 });
    await p.waitForTimeout(300);
    const m = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
    assert(m.sw <= m.iw + 1, `zoom overflow ${m.sw}>${m.iw}`);
    await cdp.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1 });
    return 'sin overflow con zoom 150%';
  });
  await check('night-security-headers', 'Seguridad', async () => {
    const r = await ctx.request.get(`${BASE}/`);
    const h = r.headers();
    assert(h['x-content-type-options'] === 'nosniff', 'nosniff');
    assert(h['x-frame-options'], 'x-frame-options');
    assert(h['referrer-policy'], 'referrer-policy');
    assert(h['permissions-policy'], 'permissions-policy');
    return 'cabeceras de seguridad presentes';
  });
  await check('night-seo-metadata', 'SEO', async () => {
    const m = await p.evaluate(() => ({
      h1: document.querySelectorAll('h1').length,
      h2: document.querySelectorAll('h2').length,
      title: document.title,
      desc: document.querySelector('meta[name="description"]')?.content || '',
      canonical: document.querySelector('link[rel="canonical"]')?.href || '',
    }));
    assert(m.h1 === 1 && m.h2 >= 4, `headings h1=${m.h1} h2=${m.h2}`);
    assert(m.title && m.desc && m.canonical, 'metadatos incompletos');
    return `h1=1 h2=${m.h2}, metadata ok`;
  });
  await check('night-custom-404', 'SEO', async () => {
    const r = await ctx.request.get(`${BASE}/no-existe`);
    assert(r.status() === 404, `status ${r.status()}`);
    const body = await r.text();
    assert(body.includes('Página no encontrada'), '404 personalizada ausente');
    return '404 con página personalizada';
  });
  await check('night-og-image', 'SEO', async () => {
    const r = await ctx.request.get(`${BASE}/og-image.png`);
    assert(r.status() === 200 && (r.headers()['content-type'] || '').includes('image/png'), 'og-image no PNG');
    const b = await r.body();
    const w = b.readUInt32BE(16), h = b.readUInt32BE(20);
    assert(w === 1200 && h === 630, `${w}x${h}`);
    return `og-image ${w}x${h}`;
  });
  await ctx.close();
}

await browser.close();

if (added.some((r) => r.status === 'FAIL')) {
  // Keep real failures recorded; do not throw before writing.
}
data.nightExtension = {
  generatedAt: new Date().toISOString(),
  baseUrl: BASE,
  added: added.length,
  pass: added.filter((r) => r.status === 'PASS').length,
  fail: added.filter((r) => r.status === 'FAIL').length,
};
data.results.push(...added);
data.uniqueIds = new Set(data.results.map((r) => r.id)).size;
data.duplicateIds = data.results.length - data.uniqueIds;
data.totals = {
  pass: data.results.filter((r) => r.status === 'PASS').length,
  fail: data.results.filter((r) => r.status === 'FAIL').length,
};
fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
console.log(`Night extension: ${added.length} added, PASS=${data.nightExtension.pass} FAIL=${data.nightExtension.fail}`);
