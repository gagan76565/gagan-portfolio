// @ts-check
import { $, $$, clamp } from '../utils/dom.js';

/** Scroll-linked timeline: the gradient line draws as you read, nodes light up when passed. */
export function initTimeline() {
  const tl = $('[data-timeline]');
  if (!tl) return;
  const items = $$('.tl-item', tl);
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = tl.getBoundingClientRect();
    const mid = innerHeight * 0.6;
    const p = clamp((mid - r.top) / r.height, 0, 1);
    tl.style.setProperty('--tl', p.toFixed(4));
    items.forEach((it) => it.classList.toggle('is-lit', it.getBoundingClientRect().top + 32 < mid));
  };
  const req = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  update();
}
