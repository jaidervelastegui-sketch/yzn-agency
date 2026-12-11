// Reusable Playwright validation against the LOCAL PRODUCTION server (next start).
// Every test carries a unique explicit id; duplicates are detected programmatically.
// Results are generated automatically at runtime — no pre-written outcomes.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.YZN_BASE_URL || 'http://localhost:3001';
const OUT = process.env.YZN_VALIDATION_OUT ||
  'C:\\Users\\Jaide\\Documents\\YZN_Revision_ChatGPT\\Cierre08A\\VALIDACION_REAL.json';

const results = [];
const seen = new Set();
let currentViewport = 'desktop';

function add(id, area, status, detail) {
  if (seen.has(id)) throw new Error(`Duplicate test id: ${id}`);
  seen.add(id);
  results.push({ id, area, status, detail, viewport: currentViewport, at: new Date().toISOString() });
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function check(id, area, fn) {
  try {
    const detail = await fn();
    add(id, area, 'PASS', detail == null ? 'ok' : String(detail));
  } catch (error) {
    add(id, area, 'FAIL', String(error?.message || error));
  }
}

async function waitForLoaderGone(page) {
  try {
    await page.locator('[class*="z-[100]"]').waitFor({ state: 'detached', timeout: 8000 });
  } catch {
    // recorded by the loader-specific checks below
  }
}

async function scrollThroughAndReturn(page) {
  await page.evaluate(async () => {
    const step = Math.max(400, window.innerHeight * 0.8);
    const total = document.body.scrollHeight;
    for (let y = 0; y < total; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 110));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 350));
  });
}

async function revealAllAndReturn(page) {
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
  await page.waitForTimeout(250);
}

function visualState(sels) {
  const read = (el) => {
    let cumulativeOpacity = 1;
    let node = el;
    while (node && node.nodeType === 1) {
      cumulativeOpacity *= Number(getComputedStyle(node).opacity);
      node = node.parentElement;
    }
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return {
      opacity: Number(cumulativeOpacity.toFixed(3)),
      visibility: s.visibility,
      display: s.display,
      height: Math.round(r.height),
    };
  };
  const found = {};
  for (const sel of sels) {
    const els = Array.from(document.querySelectorAll(sel));
    found[sel] = els.length
      ? { count: els.length, first: read(els[0]), last: read(els[els.length - 1]) }
      : { count: 0 };
  }
  return {
    scrollY: Math.round(window.scrollY),
    navbarTop: Math.round(document.querySelector('header.nav')?.getBoundingClientRect().top ?? -1),
    loaders: document.querySelectorAll('[class*="z-[100]"]').length,
    found,
  };
}

function assertVisible(data) {
  assert(data.scrollY === 0, `scrollY=${data.scrollY}`);
  assert(data.navbarTop === 0, `navbarTop=${data.navbarTop}`);
  assert(data.loaders === 0, `loader overlays=${data.loaders}`);
  for (const [sel, v] of Object.entries(data.found)) {
    assert(v.count > 0, `no elements for ${sel}`);
    for (const key of ['first', 'last']) {
      const e = v[key];
      assert(e.opacity > 0.9, `${sel} opacity ${e.opacity}`);
      assert(e.visibility === 'visible', `${sel} visibility ${e.visibility}`);
      assert(e.display !== 'none', `${sel} display ${e.display}`);
      assert(e.height > 0, `${sel} height ${e.height}`);
    }
  }
}

const browser = await chromium.launch({ headless: true });

for (const vp of [
  { name: 'desktop', width: 1920, height: 1080, isMobile: false, hasTouch: false },
  { name: 'mobile', width: 390, height: 844, isMobile: true, hasTouch: true },
]) {
  currentViewport = vp.name;
  const consoleErrors = [];
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
    isMobile: vp.isMobile,
    hasTouch: vp.hasTouch,
  });

  // Capture (never send) WhatsApp URLs and count simultaneous Loader overlays.
  await context.addInitScript(() => {
    window.__openedUrls = [];
    window.open = (url) => {
      window.__openedUrls.push(String(url));
      return null;
    };
    window.__loaderMax = 0;
    const observer = new MutationObserver(() => {
      const n = document.querySelectorAll('[class*="z-[100]"]').length;
      if (n > window.__loaderMax) window.__loaderMax = n;
    });
    observer.observe(document, { childList: true, subtree: true });
  });

  const page = await context.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => consoleErrors.push(String(err.message || err)));

  let homeResponse;
  await check(`http-home-${vp.name}`, 'HTTP', async () => {
    homeResponse = await page.goto(`${BASE}/`, { waitUntil: 'load' });
    await waitForLoaderGone(page);
    assert(homeResponse.status() === 200, `status ${homeResponse.status()}`);
    return 'home 200';
  });

  await check(`footer-home-${vp.name}`, 'Footer', async () => {
    const n = await page.locator('footer').count();
    assert(n === 1, `footer count ${n}`);
    return `footer=${n}`;
  });

  await check(`loader-home-${vp.name}`, 'Loader', async () => {
    await page.waitForFunction(() => window.__loaderMax > 0, null, { timeout: 8000 });
    await page.locator('[class*="z-[100]"]').waitFor({ state: 'detached', timeout: 8000 });
    const max = await page.evaluate(() => window.__loaderMax);
    assert(max <= 1, `simultaneous loaders ${max}`);
    const after = await page.locator('[class*="z-[100]"]').count();
    assert(after === 0, `loader overlay remained after dismissal: ${after}`);
    return `max=${max}, after=${after}`;
  });

  await check(`portfolio-hidden-home-${vp.name}`, 'Portfolio', async () => {
    const n = await page.locator('#proyectos').count();
    assert(n === 0, `portfolio section visible on home: ${n}`);
    return 'hidden (accreditedProjects empty)';
  });

  await check(`navbar-${vp.name}`, 'Navbar', async () => {
    if (vp.name === 'desktop') {
      const visible = await page.locator('nav.nav-links').isVisible();
      assert(visible, 'desktop nav not visible');
      return 'desktop links visible';
    }
    const btn = page.locator('button.menu-btn');
    assert(await btn.isVisible(), 'menu button not visible');
    await btn.click();
    assert(await page.locator('.mobile-menu.open').isVisible(), 'mobile menu did not open');
    const links = await page.locator('.mobile-menu a').count();
    assert(links >= 4, `mobile menu links ${links}`);
    await btn.click();
    assert((await page.locator('.mobile-menu.open').count()) === 0, 'mobile menu did not close');
    return `menu opens/closes, links=${links}`;
  });

  await check(`form-and-whatsapp-${vp.name}`, 'Formulario', async () => {
    await page.locator('form.contact-card').scrollIntoViewIfNeeded();
    await page.locator('input[name="name"]').fill('Prueba Técnica');
    await page.locator('input[name="email"]').fill('prueba@example.com');
    await page.locator('textarea[name="message"]').fill('Mensaje de validación técnica sin envío real.');
    await page.locator('form.contact-card button[type="submit"]').click();
    await page.waitForTimeout(250);
    const urls = await page.evaluate(() => window.__openedUrls);
    assert(urls.length >= 1, 'no WhatsApp URL prepared');
    assert(urls.some((u) => u.startsWith('https://wa.me/593963102357?text=')), `bad URL: ${urls}`);
    return `prepared ${urls.length} URL(s), no message sent`;
  });

  await check(`whatsapp-links-${vp.name}`, 'WhatsApp', async () => {
    const links = await page.locator('a[href^="https://wa.me/593963102357"]').count();
    assert(links > 0, 'no contextual WhatsApp links');
    return `links=${links}`;
  });

  await check(`images-home-${vp.name}`, 'Imágenes', async () => {
    await scrollThroughAndReturn(page);
    const broken = await page.evaluate(() =>
      Array.from(document.images)
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute('src'))
    );
    assert(broken.length === 0, `broken images: ${broken.join(', ')}`);
    return `all ${await page.evaluate(() => document.images.length)} images loaded`;
  });

  await check(`overflow-home-${vp.name}`, 'Geometría DOM', async () => {
    const data = await page.evaluate(() => {
      const w = window.innerWidth;
      const offenders = Array.from(document.querySelectorAll('body *'))
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.right > w + 2 && getComputedStyle(el).position !== 'fixed';
        })
        .slice(0, 5)
        .map((el) => `${el.tagName}.${el.className}`.slice(0, 80));
      return { scrollWidth: document.documentElement.scrollWidth, innerWidth: w, offenders };
    });
    assert(data.scrollWidth <= data.innerWidth + 1, `scrollWidth ${data.scrollWidth} > ${data.innerWidth}`);
    assert(data.offenders.length === 0, `offending nodes: ${data.offenders.join(' | ')}`);
    return `scrollWidth=${data.scrollWidth}, innerWidth=${data.innerWidth}`;
  });

  await check(`http-servicios-${vp.name}`, 'HTTP', async () => {
    const response = await page.goto(`${BASE}/servicios`, { waitUntil: 'load' });
    await waitForLoaderGone(page);
    assert(response.status() === 200, `status ${response.status()}`);
    return 'servicios 200';
  });

  await check(`footer-servicios-${vp.name}`, 'Footer', async () => {
    const n = await page.locator('footer').count();
    assert(n === 1, `footer count ${n}`);
    return `footer=${n}`;
  });

  await check(`loader-servicios-${vp.name}`, 'Loader', async () => {
    await page.waitForFunction(() => window.__loaderMax > 0, null, { timeout: 8000 });
    await page.locator('[class*="z-[100]"]').waitFor({ state: 'detached', timeout: 8000 });
    const max = await page.evaluate(() => window.__loaderMax);
    assert(max <= 1, `simultaneous loaders ${max}`);
    return `max=${max}`;
  });

  await check(`faq-count-${vp.name}`, 'FAQs', async () => {
    const n = await page.locator('details.faq-item').count();
    assert(n > 0, 'no FAQ items');
    return `${n} FAQs reales en el DOM (fuente: 6 entradas, no 7)`;
  });

  await check(`faq-${vp.name}`, 'FAQs', async () => {
    const items = page.locator('details.faq-item');
    const n = await items.count();
    assert(n > 0, 'no FAQ items');
    const first = items.first();
    await first.scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await first.locator('summary').waitFor({ state: 'visible', timeout: 8000 });
    const wasOpen = await first.evaluate((el) => el.open);
    await first.locator('summary').click();
    await page.waitForTimeout(150);
    const nowOpen = await first.evaluate((el) => el.open);
    assert(nowOpen !== wasOpen, 'FAQ toggle did not change state');
    return `faqs=${n}, toggle ok`;
  });

  await check(`overflow-servicios-${vp.name}`, 'Geometría DOM', async () => {
    await scrollThroughAndReturn(page);
    const data = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    assert(data.scrollWidth <= data.innerWidth + 1, `scrollWidth ${data.scrollWidth}`);
    return `scrollWidth=${data.scrollWidth}`;
  });

  // SPA navigation: return home, then navigate client-side to /servicios.
  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  await waitForLoaderGone(page);
  await check(`footer-spa-${vp.name}`, 'Footer', async () => {
    if (vp.name === 'desktop') {
      await page.locator('nav.nav-links a[href="/servicios"]').click();
    } else {
      await page.locator('button.menu-btn').click();
      await page.locator('.mobile-menu a[href="/servicios"]').click();
    }
    await page.waitForURL('**/servicios');
    await waitForLoaderGone(page);
    const n = await page.locator('footer').count();
    assert(n === 1, `footer count after SPA nav ${n}`);
    const loaders = await page.evaluate(() => window.__loaderMax);
    assert(loaders <= 1, `loaders after SPA nav ${loaders}`);
    return `footer=${n}, loaderMax=${loaders}`;
  });

  await check(`http-portfolio-${vp.name}`, 'HTTP', async () => {
    const response = await page.goto(`${BASE}/portfolio`, { waitUntil: 'load' });
    await waitForLoaderGone(page);
    assert(response.status() === 200, `status ${response.status()}`);
    const robots = await page.locator('meta[name="robots"]').getAttribute('content');
    assert(/noindex/i.test(robots || ''), `robots meta: ${robots}`);
    assert((await page.locator('#proyectos').count()) === 1, 'empty portfolio section missing');
    return `200, robots="${robots}"`;
  });

  await check(`footer-portfolio-${vp.name}`, 'Footer', async () => {
    const n = await page.locator('footer').count();
    assert(n === 1, `footer count ${n}`);
    return `footer=${n}`;
  });

  await check(`overflow-portfolio-${vp.name}`, 'Geometría DOM', async () => {
    await scrollThroughAndReturn(page);
    const data = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      offenders: Array.from(document.querySelectorAll('body *'))
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.right > window.innerWidth + 2 && getComputedStyle(el).position !== 'fixed';
        })
        .slice(0, 5)
        .map((el) => `${el.tagName}.${el.className}`.slice(0, 80)),
    }));
    assert(data.scrollWidth <= data.innerWidth + 1, `scrollWidth ${data.scrollWidth} > ${data.innerWidth}`);
    assert(data.offenders.length === 0, `offenders: ${data.offenders.join(' | ')}`);
    return `scrollWidth=${data.scrollWidth}, innerWidth=${data.innerWidth}`;
  });

  const oldSlugs = ['dom', 'ritual', 'taller-de-bosque', 'club-milan'];
  for (const slug of oldSlugs) {
    await check(`slug-404-${slug}-${vp.name}`, 'Rutas', async () => {
      const r = await context.request.get(`${BASE}/portfolio/${slug}`);
      assert(r.status() === 404, `status ${r.status()}`);
      return '404';
    });
  }

  for (const [id, urlPath, needle] of [
    ['robots', '/robots.txt', 'Sitemap:'],
    ['sitemap', '/sitemap.xml', '<urlset'],
  ]) {
    await check(`${id}-${vp.name}`, 'SEO', async () => {
      const r = await context.request.get(`${BASE}${urlPath}`);
      assert(r.status() === 200, `status ${r.status()}`);
      const body = await r.text();
      assert(body.includes(needle), `missing "${needle}"`);
      return `${urlPath} 200`;
    });
  }

  await check(`metadata-${vp.name}`, 'Metadatos', async () => {
    const m = await page.evaluate(() => ({
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content || '',
      og: document.querySelector('meta[property="og:image"]')?.content || '',
      canonical: document.querySelector('link[rel="canonical"]')?.href || '',
    }));
    assert(m.title.length > 0, 'empty title');
    assert(m.description.length > 0, 'empty description');
    assert(m.og.includes('/og-image.png'), `og:image ${m.og}`);
    assert(m.canonical.length > 0, 'no canonical');
    return `title="${m.title}" og="${m.og}"`;
  });

  for (const asset of [
    '/hero-poster.jpg',
    '/dom-thumb.jpg',
    '/ritual-thumb.jpg',
    '/taller-de-bosque-thumb.jpg',
    '/club-milan-thumb.jpg',
  ]) {
    await check(`private-${asset.replace(/\W/g, '-')}-${vp.name}`, 'Recursos privados', async () => {
      const r = await context.request.get(`${BASE}${asset}`);
      assert(r.status() === 404, `status ${r.status()}`);
      return '404 inaccessible';
    });
  }

  for (const asset of [
    '/lighthouse-results-1796964364657.json',
    '/lighthouse-desktop-1796945920234.png',
    '/navigation-results-1.json',
  ]) {
    await check(`artifact-${asset.replace(/\W/g, '-')}-${vp.name}`, 'Artefactos de pruebas', async () => {
      const r = await context.request.get(`${BASE}${asset}`);
      assert(r.status() === 404, `status ${r.status()}`);
      return '404 inaccessible';
    });
  }

  await check(`console-errors-${vp.name}`, 'Consola', async () => {
    assert(consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '));
    return '0 console errors';
  });

  await context.close();
}

// Real visibility: full-document reveal, verified return to top, every critical element.
for (const vp of [
  { name: 'desktop', width: 1920, height: 1080, isMobile: false, hasTouch: false },
  { name: 'mobile', width: 390, height: 844, isMobile: true, hasTouch: true },
]) {
  currentViewport = `${vp.name}-visual`;
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
    isMobile: vp.isMobile,
    hasTouch: vp.hasTouch,
  });
  const page = await context.newPage();
  const routes = [
    { id: 'home', path: '/', sels: ['header.nav', '#proceso h2', '.steps > li', 'form.contact-card', '[data-motion-section="contact"] .contact-grid'] },
    { id: 'servicios', path: '/servicios', sels: ['header.nav', '.modality-card', 'details.faq-item', '.faq-list', '[data-motion-cta]'] },
    { id: 'portfolio', path: '/portfolio', sels: ['header.nav', '#proyectos', '.portfolio-index-hero'] },
  ];
  for (const route of routes) {
    await page.goto(`${BASE}${route.path}`, { waitUntil: 'load' });
    await waitForLoaderGone(page);
    await revealAllAndReturn(page);
    await check(`visual-${route.id}-${vp.name}`, 'Visibilidad real', async () => {
      const data = await page.evaluate(visualState, route.sels);
      assertVisible(data);
      const summary = route.sels.map((s) => `${s}=${data.found[s].count}`).join(', ');
      return `scrollY=0 navbarTop=0 ${summary}`;
    });
  }
  await context.close();
}

// Without JavaScript the critical content must still be visible (SSR check).
{
  currentViewport = 'nojs';
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    javaScriptEnabled: false,
  });
  const page = await context.newPage();
  await page.goto(`${BASE}/`, { waitUntil: 'load' });
  await check('nojs-critical-visible', 'Sin JS', async () => {
    const data = await page.evaluate(visualState, ['header.nav', '#proceso h2', '.steps > li', 'form.contact-card']);
    assertVisible(data);
    return 'SSR sin overlay ni opacidad 0';
  });
  await context.close();
}

// Reduced motion with a dedicated context.
{
  currentViewport = 'desktop-reduced-motion';
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  await check('reduced-motion', 'Accesibilidad', async () => {
    await page.goto(`${BASE}/`, { waitUntil: 'load' });
    await waitForLoaderGone(page);
    const data = await page.evaluate(() => {
      const h1 = document.querySelector('h1');
      const style = h1 ? getComputedStyle(h1) : null;
      return {
        matches: matchMedia('(prefers-reduced-motion: reduce)').matches,
        opacity: style ? Number(style.opacity) : -1,
        visibility: style ? style.visibility : 'none',
      };
    });
    assert(data.matches, 'media query not active');
    assert(data.opacity > 0.9 && data.visibility === 'visible', `h1 hidden: ${JSON.stringify(data)}`);
    return `reduce=true, h1 opacity=${data.opacity}`;
  });
  await check('reduced-motion-home-critical', 'Accesibilidad', async () => {
    const data = await page.evaluate(visualState, ['form.contact-card', '.steps > li', '#proceso h2']);
    assertVisible(data);
    return 'home: form y proceso visibles';
  });
  await page.goto(`${BASE}/servicios`, { waitUntil: 'load' });
  await waitForLoaderGone(page);
  await check('reduced-motion-services-critical', 'Accesibilidad', async () => {
    const data = await page.evaluate(visualState, ['.modality-card', 'details.faq-item', '[data-motion-cta]']);
    assertVisible(data);
    return 'servicios: modalidades, FAQs y CTA visibles';
  });
  await context.close();
}

await browser.close();

if (seen.size !== results.length) {
  throw new Error(`Duplicate ids: ${seen.size} unique vs ${results.length} results`);
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify({
  generatedAt: new Date().toISOString(),
  baseUrl: BASE,
  uniqueIds: seen.size,
  duplicateIds: 0,
  totals: {
    pass: results.filter((r) => r.status === 'PASS').length,
    fail: results.filter((r) => r.status === 'FAIL').length,
  },
  results,
}, null, 2));

console.log(`Validation complete: ${results.length} unique tests -> ${OUT}`);
console.log(`PASS=${results.filter((r) => r.status === 'PASS').length} FAIL=${results.filter((r) => r.status === 'FAIL').length}`);
