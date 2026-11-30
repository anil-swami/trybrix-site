// Draws scripts/brand.html with the installed Chrome and saves public/logo.png (512 x 512, transparent corners)
// and public/og-image.png (1200 x 630, the link preview). Run: npm run brand
import { chromium } from 'playwright-core';
import { fileURLToPath } from 'node:url';
import { markSvg } from '../src/data/brand.ts';

const out = (name) => fileURLToPath(new URL(`../public/${name}`, import.meta.url));
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1300, height: 1300 }, deviceScaleFactor: 1 });
await page.goto(new URL('./brand.html', import.meta.url).href, { waitUntil: 'networkidle' });
await page.evaluate((svg) => { for (const m of document.querySelectorAll('.mark')) m.innerHTML = svg; }, markSvg());
await page.evaluate(() => document.fonts.ready);
const fontsOk = await page.evaluate(() => document.fonts.check('700 50px Poppins') && document.fonts.check('400 20px Inter'));
await page.locator('#logo').screenshot({ path: out('logo.png'), omitBackground: true });
await page.locator('#og').screenshot({ path: out('og-image.png') });
await browser.close();
console.log(`saved public/logo.png and public/og-image.png${fontsOk ? '' : ' (WARNING: brand fonts did not load)'}`);
if (!fontsOk) process.exitCode = 1;
