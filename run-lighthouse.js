// Legacy Playwright navigation metrics.
// Test artifacts are NEVER written inside public/ — they go to a private folder outside the repo.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = 'C:\\Users\\Jaide\\Documents\\YZN_Evidencias_Privadas\\Lighthouse_Anteriores';
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

async function runLighthouse(url, device = 'desktop') {
  const contextOptions = {
    viewport: device === 'desktop' ? { width: 1920, height: 1080 } : { width: 390, height: 844 },
    deviceScaleFactor: 1,
  };

  if (device === 'mobile') {
    contextOptions.isMobile = true;
    contextOptions.hasTouch = true;
    contextOptions.userAgent = 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Mobile/15E148 Safari/604.1';
  }

  const context = await chromium.launchPersistentContext('', { ...contextOptions, headless: true });
  const page = context.pages()[0] || await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
    await new Promise((r) => setTimeout(r, 2000));

    await page.evaluate(async () => {
      const sections = document.querySelectorAll('section[id]');
      for (const section of sections) {
        section.scrollIntoView({ behavior: 'smooth' });
        await new Promise((r) => setTimeout(r, 300));
      }
      window.scrollTo(0, 0);
    });
    await new Promise((r) => setTimeout(r, 1000));

    // Navigation metrics only — not a Lighthouse audit.
    const metrics = await page.evaluate(() => {
      const navigation = performance.getEntriesByType('navigation')[0];
      const paint = performance.getEntriesByType('paint');
      return {
        loadTime: navigation ? navigation.loadEventEnd - navigation.startTime : 0,
        domContentLoaded: navigation ? navigation.domContentLoadedEventEnd - navigation.startTime : 0,
        firstPaint: paint.find((p) => p.name === 'first-paint')?.startTime || 0,
        firstContentfulPaint: paint.find((p) => p.name === 'first-contentful-paint')?.startTime || 0,
        domInteractive: navigation ? navigation.domInteractive - navigation.startTime : 0,
        resourceCount: performance.getEntriesByType('resource').length,
      };
    });

    const screenshotPath = path.join(OUTPUT_DIR, `navigation-${device}-${Date.now()}.png`);
    await page.screenshot({ path: screenshotPath, fullPage: true });

    return { metrics, screenshot: screenshotPath, success: true };
  } catch (e) {
    return { error: e.message, success: false };
  } finally {
    await context.close();
  }
}

async function runAllTests() {
  const baseUrl = process.env.YZN_BASE_URL || 'http://localhost:3001';
  const routes = [
    { path: '/', name: 'home' },
    { path: '/servicios', name: 'servicios' },
    { path: '/portfolio', name: 'portfolio' },
  ];

  const results = { timestamp: new Date().toISOString(), tests: {} };
  for (const route of routes) {
    for (const device of ['desktop', 'mobile']) {
      console.log(`Testing ${route.name} on ${device}...`);
      results.tests[`${route.name}-${device}`] = await runLighthouse(`${baseUrl}${route.path}`, device);
    }
  }

  const outputPath = path.join(OUTPUT_DIR, `navigation-results-${Date.now()}.json`);
  fs.writeFileSync(outputPath, JSON.stringify(results, null, 2));
  console.log('Results saved to:', outputPath);
  return results;
}

runAllTests().catch(console.error);
