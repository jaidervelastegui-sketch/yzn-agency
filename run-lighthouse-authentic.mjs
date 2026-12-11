// Authentic Lighthouse 13.x runner (ESM). Lighthouse 13 is `type: module`:
// `require('lighthouse')` is not callable; the ESM default export is a function.
// Artifacts are written to YZN_OUT_DIR (never to public/).
import fs from 'node:fs';
import path from 'node:path';
import lighthouse from 'lighthouse';
import { launch as launchChrome } from 'chrome-launcher';

const BASE = process.env.YZN_BASE_URL || 'http://localhost:3001';
const OUT_DIR = process.env.YZN_OUT_DIR || 'C:\\Users\\Jaide\\Documents\\YZN_Revision_ChatGPT\\Cierre08A';
const CHROME_PATH =
  process.env.CHROME_PATH || 'C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe';
const SUMMARY_PATH =
  process.env.YZN_SUMMARY_PATH || 'C:\\Users\\Jaide\\AppData\\Local\\Temp\\opencode\\lighthouse-summary.json';

const smoke = process.argv.includes('--smoke');
fs.mkdirSync(OUT_DIR, { recursive: true });

const combos = [
  { id: 'HOME_ESCRITORIO', url: `${BASE}/`, formFactor: 'desktop' },
  { id: 'HOME_MOVIL', url: `${BASE}/`, formFactor: 'mobile' },
  { id: 'SERVICIOS_ESCRITORIO', url: `${BASE}/servicios`, formFactor: 'desktop' },
  { id: 'SERVICIOS_MOVIL', url: `${BASE}/servicios`, formFactor: 'mobile' },
];

const selected = smoke ? combos.slice(0, 1) : combos;
const summary = [];

for (const combo of selected) {
  const chrome = await launchChrome({
    chromePath: CHROME_PATH,
    chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
  });

  try {
    const result = await lighthouse(combo.url, {
      port: chrome.port,
      output: 'json',
      logLevel: 'error',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      formFactor: combo.formFactor,
      screenEmulation:
        combo.formFactor === 'mobile'
          ? { mobile: true, width: 412, height: 823, deviceScaleFactor: 1.75, disabled: false }
          : { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false },
    });

    const lhr = result.lhr;
    const outFile = path.join(OUT_DIR, `LIGHTHOUSE_${combo.id}.json`);
    fs.writeFileSync(outFile, JSON.stringify(lhr, null, 2));

    const a = lhr.audits || {};
    summary.push({
      id: combo.id,
      url: combo.url,
      formFactor: combo.formFactor,
      lighthouseVersion: lhr.lighthouseVersion,
      file: outFile,
      hasStructure: {
        lighthouseVersion: typeof lhr.lighthouseVersion === 'string',
        categories: !!lhr.categories,
        audits: !!lhr.audits,
        configSettings: !!lhr.configSettings,
      },
      scores: {
        performance: lhr.categories?.performance?.score ?? null,
        accessibility: lhr.categories?.accessibility?.score ?? null,
        bestPractices: lhr.categories?.['best-practices']?.score ?? null,
        seo: lhr.categories?.seo?.score ?? null,
      },
      metrics: {
        LCP: a['largest-contentful-paint']?.numericValue ?? null,
        CLS: a['cumulative-layout-shift']?.numericValue ?? null,
        FCP: a['first-contentful-paint']?.numericValue ?? null,
        TBT: a['total-blocking-time']?.numericValue ?? null,
      },
    });
    console.log(`OK ${combo.id} -> ${outFile}`);
  } catch (error) {
    summary.push({ id: combo.id, url: combo.url, error: String(error), success: false });
    console.error(`FAILED ${combo.id}: ${error}`);
  } finally {
    await chrome.kill();
  }
}

fs.mkdirSync(path.dirname(SUMMARY_PATH), { recursive: true });
fs.writeFileSync(SUMMARY_PATH, JSON.stringify(summary, null, 2));
console.log(`Summary: ${SUMMARY_PATH}`);
