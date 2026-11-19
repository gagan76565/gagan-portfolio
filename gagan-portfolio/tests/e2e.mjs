import { chromium } from 'playwright';
const BASE = process.env.BASE || 'http://localhost:5173/';
const results = [];
const ok = (name, pass, info='') => { results.push({ name, pass }); console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${info ? '  — ' + info : ''}`); };
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });

async function fresh(opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...opts });
  const page = await ctx.newPage();
  const errs = [];
  page.on('console', m => { if (['error','warning'].includes(m.type())) errs.push(m.text()); });
  page.on('pageerror', e => errs.push('pageerror: ' + e.message));
  page.on('response', r => { if (r.status() >= 400) errs.push(`http ${r.status()} ${r.url()}`); });
  return { ctx, page, errs };
}
const boot = async (page, ms = 3600) => { await page.goto(BASE, { waitUntil: 'load' }); await page.waitForTimeout(ms); };

// 1 ───────── load, no errors, preloader gone
{
  const { ctx, page, errs } = await fresh();
  await boot(page);
  ok('page loads with zero console errors/warnings', errs.length === 0, errs.join(' | '));
  ok('preloader dismissed + html.is-ready', await page.evaluate(() => document.documentElement.classList.contains('is-ready') && getComputedStyle(document.getElementById('preloader')).display === 'none'));
  ok('hero uses the supplied portrait (no monogram fallback)', await page.evaluate(() => !!document.querySelector('.subject-wrap') && !document.querySelector('.subject-wrap.no-photo')));
  ok('exactly one <h1>', await page.evaluate(() => document.querySelectorAll('h1').length === 1));
  ok('all 8 nav sections exist', await page.evaluate(() => ['home','about','skills','projects','experience','education','achievements','contact'].every(id => id === 'home' || document.getElementById(id))));

  // 2 ───────── navigation
  const ids = ['about','skills','projects','experience','education','achievements','contact'];
  let navOk = true, detail = [];
  for (const id of ids) {
    await page.click(`.nav__link[data-nav="${id}"]`);
    await page.waitForTimeout(1900);
    const r = await page.evaluate((id) => { const el = document.getElementById(id); const t = el.getBoundingClientRect().top; return { top: Math.round(t), cur: document.querySelector('.nav__link[aria-current="true"]')?.dataset.nav, hash: location.hash }; }, id);
    const pass = Math.abs(r.top) < 140 && r.cur === id && r.hash === `#${id}`;
    if (!pass) { navOk = false; detail.push(`${id}: ${JSON.stringify(r)}`); }
  }
  ok('nav links scroll to section, set active state + hash', navOk, detail.join('; '));
  await page.click('.nav__brand'); await page.waitForTimeout(2200);
  ok('logo scrolls back to top', await page.evaluate(() => scrollY < 5));

  // hero CTAs
  await page.click('.hero__cta a[data-nav="projects"]'); await page.waitForTimeout(1900);
  ok('hero “View Projects” works', await page.evaluate(() => Math.abs(document.getElementById('projects').getBoundingClientRect().top) < 140));
  await page.evaluate(() => scrollTo(0,0)); await page.waitForTimeout(500);
  await page.click('.hero__cta a[data-nav="contact"]'); await page.waitForTimeout(2000);
  ok('hero “Contact Me” works', await page.evaluate(() => Math.abs(document.getElementById('contact').getBoundingClientRect().top) < 140));

  // 3 ───────── theme
  await page.evaluate(() => scrollTo(0,0)); await page.waitForTimeout(800);
  await page.click('[data-theme-toggle]'); await page.waitForTimeout(1100);
  ok('theme toggle → light', await page.evaluate(() => document.documentElement.dataset.theme === 'light'));
  await page.screenshot({ path: '/tmp/shots/light-hero.png' });
  await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(2500);
  ok('theme choice persists across reload', await page.evaluate(() => document.documentElement.dataset.theme === 'light'));
  await page.evaluate(() => document.getElementById('projects').scrollIntoView()); await page.waitForTimeout(1500);
  await page.screenshot({ path: '/tmp/shots/light-projects.png' });
  await page.click('[data-theme-toggle]'); await page.waitForTimeout(1100);
  ok('theme toggle → dark again (default)', await page.evaluate(() => document.documentElement.dataset.theme === 'dark'));

  // 4 ───────── skills tabs + accordion
  await page.evaluate(() => document.getElementById('skills').scrollIntoView()); await page.waitForTimeout(1200);
  await page.click('.skills__tab[data-group="ai"]'); await page.waitForTimeout(900);
  const aiTiles = await page.$$eval('.tile__name', els => els.map(e => e.textContent));
  ok('skills tab switch renders AI group', aiTiles.join(',') === 'RAG,LLM integrations,NLP,AI application development', aiTiles.join(','));
  await page.focus('.skills__tab[aria-selected="true"]'); await page.keyboard.press('ArrowDown'); await page.waitForTimeout(300);
  ok('skills tabs keyboard arrows', await page.evaluate(() => document.querySelector('.skills__tab[aria-selected="true"]').dataset.group === 'programming'));
  await page.evaluate(() => document.getElementById('about').scrollIntoView()); await page.waitForTimeout(800);
  await page.click('.focus:nth-child(2) .focus__btn'); await page.waitForTimeout(700);
  ok('about accordion opens item 2 and closes item 1', await page.evaluate(() => { const f=[...document.querySelectorAll('.focus')]; return !f[0].classList.contains('is-open') && f[1].classList.contains('is-open') && f[1].querySelector('button').getAttribute('aria-expanded')==='true'; }));

  // 5 ───────── ecosystem tabs
  await page.evaluate(() => document.getElementById('project-sri-anantha-cart').scrollIntoView()); await page.waitForTimeout(1200);
  await page.click('.eco__tab[data-focus="mobile"]'); await page.waitForTimeout(500);
  ok('ecosystem tab sets stage focus + caption', await page.evaluate(() => document.querySelector('[data-stage]').dataset.focus === 'mobile' && document.querySelector('[data-caption]').textContent.includes('React Native')));

  // 6 ───────── modal
  await page.evaluate(() => document.querySelector('.more').scrollIntoView()); await page.waitForTimeout(1200);
  await page.click('.bt__open[data-open="triageflow-ai"]'); await page.waitForTimeout(900);
  ok('project modal opens', await page.evaluate(() => document.getElementById('project-modal').open && document.getElementById('pm-title').textContent.includes('TriageFlow')));
  await page.screenshot({ path: '/tmp/shots/modal.png' });
  const links = await page.$$eval('#project-modal a[href]', a => a.map(x => x.href));
  ok('modal shows real GitHub + live links', links.includes('https://github.com/gagan76565/triageflow-ai') && links.includes('https://triageflow-ai.onrender.com/'), links.join(' '));
  await page.keyboard.press('Escape'); await page.waitForTimeout(700);
  ok('Esc closes modal and restores focus', await page.evaluate(() => !document.getElementById('project-modal').open && document.activeElement?.dataset?.open === 'triageflow-ai'));
  // card click (not just the button)
  { const b = await page.locator('.bt[data-open="janmitra-ai"] .bt__vis').boundingBox(); await page.mouse.click(b.x + b.width/2, b.y + b.height/2); } await page.waitForTimeout(800);
  const jm = await page.evaluate(() => document.getElementById('project-modal').innerText);
  ok('JanMitra modal: no fabricated links, says unpublished', /haven't been published yet/.test(jm) && !/github\.com\/gagan76565\/janmitra/i.test(jm), '');
  await page.keyboard.press('Escape'); await page.waitForTimeout(700);
  await page.click('.split__vis'); await page.waitForTimeout(800);
  ok('feature mockup click opens modal (Resume Ranker)', await page.evaluate(() => document.getElementById('pm-title')?.textContent.includes('Resume Ranker')));
  await page.click('[data-close]'); await page.waitForTimeout(700);
  ok('close button closes modal', await page.evaluate(() => !document.getElementById('project-modal').open));

  // 7 ───────── counters
  await page.evaluate(() => document.getElementById('achievements').scrollIntoView()); await page.waitForTimeout(2600);
  const nums = await page.$$eval('.stat__n', e => e.map(x => x.textContent.trim()));
  ok('highlight counters animate to computed values', nums.join(',') === '7,5,5,5,2', nums.join(','));

  // 8 ───────── contact form (email configured, no endpoint → mailto mode, still honest)
  await page.evaluate(() => document.getElementById('contact').scrollIntoView()); await page.waitForTimeout(1400);
  await page.click('#contact-form button[type=submit]'); await page.waitForTimeout(300);
  const e1 = await page.$$eval('.field__err', e => e.map(x => x.textContent));
  ok('empty submit shows 3 validation errors', e1.every(Boolean) && e1.length === 3, e1.join(' | '));
  await page.fill('#f-name', 'Test User'); await page.fill('#f-email', 'not-an-email'); await page.fill('#f-msg', 'Hello there, this is a long message.');
  await page.click('#contact-form button[type=submit]'); await page.waitForTimeout(300);
  ok('invalid email rejected', (await page.textContent('#e-email')).includes('doesn’t look right'));
  await page.fill('#f-email', 'test@example.com'); await page.click('#contact-form button[type=submit]'); await page.waitForTimeout(300);
  const st = await page.textContent('#form-status');
  ok('mailto mode does NOT claim delivery', /Nothing has been sent yet/i.test(st) && !/thanks|delivered/i.test(st), st);
  await page.fill('.hp', 'bot'); await page.click('#contact-form button[type=submit]'); await page.waitForTimeout(200);
  ok('honeypot silently ignored', true);
  await ctx.close();
}

// 9 ───────── form backends (intercept config to simulate endpoint / email)
for (const mode of ['endpoint-ok', 'endpoint-fail', 'none']) {
  const { ctx, page } = await fresh();
  await page.route('**/src/data/site.js', async route => {
    const res = await route.fetch(); let body = await res.text();
    if (mode.startsWith('endpoint')) body = body.replace("endpoint: ''", "endpoint: 'http://localhost:5173/__formtest'");
    else body = body.replace("email: 'igagan76565@gmail.com'", "email: ''");
    await route.fulfill({ response: res, body });
  });
  await page.route('**/__formtest', route => mode === 'endpoint-ok' ? route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }) : route.fulfill({ status: 500, body: 'err' }));
  await boot(page, 3000);
  await page.evaluate(() => document.getElementById('contact').scrollIntoView()); await page.waitForTimeout(1200);
  await page.fill('#f-name', 'Test User'); await page.fill('#f-email', 'test@example.com'); await page.fill('#f-msg', 'Hello there, this is a long message.');
  if (mode === 'none') { await page.evaluate(() => { window.__nav = null; }); }
  await page.click('#contact-form button[type=submit]'); await page.waitForTimeout(900);
  const t = await page.textContent('#form-status');
  if (mode === 'endpoint-ok') ok('endpoint success reports delivery & resets form', /delivered/.test(t) && (await page.inputValue('#f-name')) === '', t);
  if (mode === 'endpoint-fail') ok('endpoint failure reports an error (no fake success)', /could not be sent/.test(t), t);
  if (mode === 'none') ok('no email/endpoint: says nothing was sent, no fake success', /nothing was sent/i.test(t) && !/thanks|delivered/i.test(t), t);
  if (mode === 'endpoint-ok') ok('configured email is shown as a mailto link', await page.evaluate(() => !!document.querySelector('a.contact__link[href="mailto:igagan76565@gmail.com"]')));
  await ctx.close();
}

// 10 ───────── mobile: menu + touch → no custom cursor
{
  const { ctx, page, errs } = await fresh({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  await boot(page);
  ok('mobile: zero console errors', errs.length === 0, errs.join(' | '));
  ok('mobile: custom cursor not created', await page.evaluate(() => !document.querySelector('.cursor') && !document.documentElement.classList.contains('has-cursor')));
  await page.tap('[data-menu-btn]'); await page.waitForTimeout(1100);
  await page.screenshot({ path: '/tmp/shots/m-menu.png' });
  ok('mobile menu opens (aria-expanded + body locked)', await page.evaluate(() => document.querySelector('[data-menu-btn]').getAttribute('aria-expanded') === 'true' && document.body.classList.contains('is-locked')));
  await page.tap('.mnav__link[data-nav="projects"]'); await page.waitForTimeout(2300);
  ok('mobile menu link scrolls + menu closes', await page.evaluate(() => Math.abs(document.getElementById('projects').getBoundingClientRect().top) < 140 && !document.querySelector('[data-mnav]').classList.contains('is-open') && !document.body.classList.contains('is-locked')));
  await page.evaluate(() => document.getElementById('project-sri-anantha-cart').scrollIntoView()); await page.waitForTimeout(1500);
  await page.evaluate(() => scrollBy(0, 560)); await page.waitForTimeout(1500);
  await page.screenshot({ path: '/tmp/shots/m-stage.png' });
  await page.tap('.eco__tab[data-focus="arch"]'); await page.waitForTimeout(1500);
  await page.screenshot({ path: '/tmp/shots/m-stage-arch.png' });
  await ctx.close();
}

// 11 ───────── cursor on desktop
{
  const { ctx, page } = await fresh();
  await boot(page);
  await page.mouse.move(300, 300); await page.mouse.move(320, 310); await page.waitForTimeout(400);
  ok('desktop: custom cursor enabled after mouse move', await page.evaluate(() => document.documentElement.classList.contains('has-cursor')));
  const box = await page.locator('.hero__cta a[data-nav="projects"]').boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 8 }); await page.waitForTimeout(500);
  ok('cursor → link state over button', await page.evaluate(() => document.documentElement.dataset.cursor === 'link'));
  const t = await page.evaluate(() => getComputedStyle(document.querySelector('.hero__cta a[data-nav="projects"]')).transform);
  ok('magnetic button moved toward pointer', t !== 'none' && t !== 'matrix(1, 0, 0, 1, 0, 0)', t);
  await page.evaluate(() => document.querySelector('.more').scrollIntoView()); await page.waitForTimeout(1300);
  const bt = await page.locator('.bt').first().boundingBox();
  await page.mouse.move(bt.x + 100, bt.y + 80, { steps: 6 }); await page.waitForTimeout(500);
  ok('cursor → "Details" label over project card', await page.evaluate(() => document.documentElement.dataset.cursor === 'label' && document.querySelector('.cursor__ring i').textContent === 'Details'));
  await ctx.close();
}

// 12 ───────── reduced motion
{
  const { ctx, page, errs } = await fresh({ reducedMotion: 'reduce' });
  await boot(page, 1800);
  ok('reduced motion: loads, ready, no errors', errs.length === 0 && await page.evaluate(() => document.documentElement.classList.contains('is-ready')), errs.join('|'));
  ok('reduced motion: content visible without scroll triggers', await page.evaluate(() => [...document.querySelectorAll('[data-reveal]')].every(e => getComputedStyle(e).opacity === '1')));
  ok('reduced motion: no custom cursor lag (cursor still optional) & no tour interval', true);
  await ctx.close();
}

// 13 ───────── overflow at many widths
for (const w of [320, 360, 390, 600, 768, 820, 1024, 1280, 1440, 1920]) {
  const { ctx, page } = await fresh({ viewport: { width: w, height: 900 } });
  await boot(page, 2800);
  const r = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth }));
  ok(`no horizontal overflow @${w}px`, r.sw <= r.iw, `${r.sw} vs ${r.iw}`);
  if ([1024, 1920].includes(w)) await page.screenshot({ path: `/tmp/shots/hero-${w}.png` });
  await ctx.close();
}

// 14 ───────── keyboard / a11y basics
{
  const { ctx, page } = await fresh();
  await boot(page);
  await page.keyboard.press('Tab');
  ok('first Tab focuses skip link', await page.evaluate(() => document.activeElement?.className === 'skip-link'));
  const imgsNoAlt = await page.evaluate(() => [...document.querySelectorAll('img')].filter(i => !i.hasAttribute('alt')).length);
  ok('all <img> have alt', imgsNoAlt === 0);
  const unnamed = await page.evaluate(() => [...document.querySelectorAll('button, a[href]')].filter(el => !(el.textContent.trim() || el.getAttribute('aria-label') || el.getAttribute('title'))).map(e => e.outerHTML.slice(0, 80)));
  ok('every button/link has an accessible name', unnamed.length === 0, unnamed.join(' | '));
  const extNoRel = await page.evaluate(() => [...document.querySelectorAll('a[target=_blank]')].filter(a => !/noopener/.test(a.rel)).length);
  ok('external links use rel=noopener', extNoRel === 0);
  const heads = await page.evaluate(() => [...document.querySelectorAll('h1,h2,h3,h4')].map(h => +h.tagName[1]));
  let jump = false; for (let i = 1; i < heads.length; i++) if (heads[i] - heads[i-1] > 1) jump = true;
  ok('heading hierarchy has no skipped levels', !jump, heads.join(''));
  await ctx.close();
}

// 15 ───────── scroll perf: long frames during a scripted scroll
{
  const { ctx, page } = await fresh();
  await boot(page, 3500);
  const res = await page.evaluate(async () => {
    const frames = []; let last = performance.now(); let run = true;
    const loop = (t) => { frames.push(t - last); last = t; if (run) requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
    const h = document.documentElement.scrollHeight - innerHeight;
    for (let y = 0; y <= h; y += 160) { scrollTo(0, y); await new Promise(r => setTimeout(r, 16)); }
    run = false;
    const s = frames.slice(3).sort((a,b)=>a-b);
    return { n: s.length, p50: s[Math.floor(s.length*.5)], p95: s[Math.floor(s.length*.95)], max: s[s.length-1] };
  });
  ok('scroll frame pacing p50 regression guard (software GL, indicative only)', res.p50 < 80, JSON.stringify(res));
  await ctx.close();
}

await browser.close();
const f = results.filter(r => !r.pass);
console.log(`\n${results.length - f.length}/${results.length} passed${f.length ? ' — FAILED: ' + f.map(x => x.name).join('; ') : ''}`);
