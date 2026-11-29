// Render the OpenGraph share card (og.html) to public/og.jpg.
// Usage: pnpm og
// First run only: pnpm exec playwright install chromium

import { chromium } from 'playwright';
import { createServer } from 'vite';

const OUT = 'public/og.jpg';

const server = await createServer({ server: { port: 0 }, logLevel: 'error' });
await server.listen();
const url = new URL('og.html', server.resolvedUrls.local[0]);

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.goto(url.href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: OUT, type: 'jpeg', quality: 85 });
  console.log(`Wrote ${OUT}`);
} finally {
  await browser.close();
  await server.close();
}
