// @ts-check
import { $, prefersReducedMotion } from '../utils/dom.js';

/**
 * Preloader with REAL progress: it tracks genuine tasks (fonts, window load, hero assets,
 * app boot) and shows their completion. It enforces a short minimum so the monogram
 * animation can play on a first visit, and a much shorter one on repeat visits.
 * @param {Promise<unknown>[]} tasks promises that represent real loading work
 * @returns {Promise<void>} resolves once the curtain starts lifting
 */
export function runPreloader(tasks) {
  const pre = $('#preloader');
  const html = document.documentElement;
  if (!pre) {
    html.classList.add('is-ready');
    return Promise.resolve();
  }
  const count = $('[data-pre-count]', pre);
  const bar = /** @type {HTMLElement|null} */ ($('.pre__bar', pre));

  let seen = false;
  try { seen = sessionStorage.getItem('ig-seen') === '1'; } catch { /* ignore */ }
  const min = prefersReducedMotion() ? 150 : seen ? 450 : 1900;

  const all = [
    ...tasks,
    document.fonts ? document.fonts.ready : Promise.resolve(),
    document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => addEventListener('load', r, { once: true })),
  ];
  let done = 0;
  let shown = 0;
  const t0 = performance.now();
  const target = () => {
    const real = done / all.length;
    const time = Math.min(1, (performance.now() - t0) / min);
    return Math.min(real, time); // never ahead of reality, never behind the minimum timeline
  };

  const tick = () => {
    const goal = target() * 100;
    shown += (goal - shown) * 0.18;
    if (goal - shown < 0.4) shown = goal;
    if (count) count.textContent = String(Math.round(shown)).padStart(2, '0');
    bar?.style.setProperty('--p', (shown / 100).toFixed(3));
  };

  return new Promise((resolve) => {
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearInterval(iv);
      shown = 100;
      tick();
      try { sessionStorage.setItem('ig-seen', '1'); } catch { /* ignore */ }
      setTimeout(() => {
        pre.classList.add('is-done');
        html.classList.add('is-ready');
        pre.setAttribute('aria-hidden', 'true');
        setTimeout(() => pre.classList.add('is-gone'), 1300);
        resolve();
      }, 180);
    };
    all.forEach((p) => Promise.resolve(p).catch(() => {}).then(() => { done++; }));
    const iv = window.setInterval(() => {
      tick();
      if (done >= all.length && performance.now() - t0 >= min) finish();
    }, 33);
    setTimeout(finish, 7000); // failsafe: never trap a visitor behind the curtain
  });
}
