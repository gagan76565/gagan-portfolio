// Renders tools/resume/resume.html to public/resume/I-Gagan-Resume.pdf (needs Playwright + Chrome).
//   CHROME_PATH=/usr/bin/google-chrome node tools/make_resume.mjs
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { mkdir } from 'node:fs/promises';
const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
await mkdir(`${root}/public/resume`, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox'] });
const p = await b.newPage();
await p.goto(`file://${root}/tools/resume/resume.html`);
await p.pdf({ path: `${root}/public/resume/I-Gagan-Resume.pdf`, format: 'A4', printBackground: true, margin: { top: 0, bottom: 0, left: 0, right: 0 } });
await b.close();
console.log('✓ public/resume/I-Gagan-Resume.pdf');
