// Renders the built mockup pages to PNG (and optionally single-page PDFs).
// Usage: node render.js [name ...] [--pdf] [--scale=2]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const args = process.argv.slice(2);
const wantPdf = args.includes('--pdf');
const scale = Number((args.find((a) => a.startsWith('--scale=')) || '--scale=1').split('=')[1]);
const names = args.filter((a) => !a.startsWith('--'));
const outDir = process.env.OUT_DIR || path.join(__dirname, '..', 'png');
const pdfDir = process.env.PDF_DIR || path.join(__dirname, '..', 'pdf-pages');

(async () => {
  const all = fs.readdirSync(__dirname).filter((f) => f.endsWith('.html')).map((f) => f.replace('.html', ''));
  const todo = names.length ? names : all;
  const browser = await chromium.launch();
  for (const n of todo) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: scale });
    await page.goto('file://' + path.join(__dirname, n + '.html'));
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    // pages may declare a fixed canvas height (e.g. overlays) via <body data-h="900">
    const fixed = await page.evaluate(() => Number(document.body.dataset.h || 0));
    const h = fixed || (await page.evaluate(() => Math.ceil(document.documentElement.scrollHeight)));
    fs.mkdirSync(outDir, { recursive: true });
    await page.screenshot({ path: path.join(outDir, n + '.png'), fullPage: !fixed, clip: fixed ? { x: 0, y: 0, width: 1440, height: fixed } : undefined });
    if (wantPdf) {
      fs.mkdirSync(pdfDir, { recursive: true });
      await page.emulateMedia({ media: 'screen' });
      await page.pdf({ path: path.join(pdfDir, n + '.pdf'), width: '1440px', height: h + 'px', printBackground: true, pageRanges: '1' });
    }
    console.log(n, 1440, h);
    await page.close();
  }
  await browser.close();
})();
