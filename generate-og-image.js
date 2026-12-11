const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function generateOGImage() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  // Set viewport to 1200x630
  await page.setViewportSize({ width: 1200, height: 630 });
  
  // Load the SVG file
  const svgPath = path.join(__dirname, 'public', 'og-image.svg');
  const svgContent = fs.readFileSync(svgPath, 'utf-8');
  
  // Create a data URL for the SVG
  const dataUrl = 'data:image/svg+xml;base64,' + Buffer.from(svgContent).toString('base64');
  
  // Navigate to a simple HTML page with the SVG
  await page.setContent(`
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { margin: 0; padding: 0; width: 1200px; height: 630px; }
          img { width: 1200px; height: 630px; }
        </style>
      </head>
      <body>
        <img src="${dataUrl}" alt="YZN Agency OG Image" />
      </body>
    </html>
  `, { waitUntil: 'networkidle' });
  
  // Take screenshot
  await page.screenshot({ 
    path: path.join(__dirname, 'public', 'og-image.png'),
    type: 'png'
  });
  
  await browser.close();
  console.log('OG image generated successfully!');
}

generateOGImage().catch(console.error);