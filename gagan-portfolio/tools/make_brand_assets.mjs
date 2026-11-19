// Regenerates favicon PNGs + the 1200×630 social-share image. Optional dev tool:
//   needs Playwright (npm i -D playwright) and a Chromium/Chrome. Run:  node tools/make_brand_assets.mjs
import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox', '--allow-file-access-from-files'] });
const svg = await readFile(`${root}/public/icons/favicon.svg`, 'utf8');
for (const [name, size] of [['favicon-32', 32], ['apple-touch-icon', 180], ['icon-192', 192], ['icon-512', 512]]) {
  const p = await browser.newPage({ viewport: { width: size, height: size } });
  await p.setContent(`<body style="margin:0;background:transparent">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body>`);
  await p.screenshot({ path: `${root}/public/icons/${name}.png`, omitBackground: true });
  await p.close();
}
const og = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await og.goto(`file://${root}/tools/og.html`);
await og.waitForTimeout(600);
await og.screenshot({ path: `${root}/public/og-image.png` });
await browser.close();
console.log('✓ icons + og-image.png written to public/');
