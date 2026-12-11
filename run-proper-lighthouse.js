// Legacy CJS attempt — Lighthouse 13.x is ESM, so use run-lighthouse-authentic.mjs instead.
// Kept for reference only. Test artifacts are NEVER written inside public/.
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = 'C:\\Users\\Jaide\\Documents\\YZN_Evidencias_Privadas\\Lighthouse_Anteriores';
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

async function runAllTests() {
  const message =
    'Lighthouse 13.8.0 is an ES module (type: module). require("lighthouse") does not return a callable function. ' +
    'Use run-lighthouse-authentic.mjs with: import lighthouse from "lighthouse";';
  const results = { timestamp: new Date().toISOString(), skipped: true, reason: message };
  const outputPath = path.join(OUTPUT_DIR, `lighthouse-cjs-skipped-${Date.now()}.json`);
  fs.writeFileSync(outputPath, JSON.stringify(results, null, 2));
  console.warn(message);
  console.log('Notice saved to:', outputPath);
  return results;
}

runAllTests().catch(console.error);
