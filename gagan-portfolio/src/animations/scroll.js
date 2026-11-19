// @ts-check
import { clamp, prefersReducedMotion } from '../utils/dom.js';

const easeInOutQuart = (t) => (t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2);

let animating = false;

/**
 * Smooth, interruptible programmatic scroll (used by nav, CTAs and back-to-top).
 * Native wheel/touch scrolling is deliberately left alone: it stays accessible,
 * keeps momentum on touch devices and costs no JS per frame.
 * @param {number} y target scrollY
 * @param {number} [duration] ms
 */
export function scrollToY(y, duration) {
  const max = document.documentElement.scrollHeight - innerHeight;
  const target = clamp(y, 0, max);
  const start = scrollY;
  const dist = target - start;
  if (prefersReducedMotion() || Math.abs(dist) < 2) {
    scrollTo(0, target);
    return;
  }
  const dur = duration ?? clamp(Math.abs(dist) * 0.55, 700, 1700);
  const t0 = performance.now();
  animating = true;
  const cancel = () => (animating = false);
  addEventListener('wheel', cancel, { once: true, passive: true });
  addEventListener('touchstart', cancel, { once: true, passive: true });
  /** @param {number} now */
  const step = (now) => {
    if (!animating) return;
    const p = clamp((now - t0) / dur, 0, 1);
    scrollTo(0, start + dist * easeInOutQuart(p));
    if (p < 1) requestAnimationFrame(step);
    else animating = false;
  };
  requestAnimationFrame(step);
}

/** @param {string} id section id (without #) @param {boolean} [pushHash] */
export function scrollToId(id, pushHash = true) {
  const el = id === 'home' ? document.body : document.getElementById(id);
  if (!el) return;
  const y = id === 'home' ? 0 : el.getBoundingClientRect().top + scrollY;
  scrollToY(y);
  if (pushHash) history.replaceState(null, '', id === 'home' ? location.pathname : `#${id}`);
  // move keyboard focus to the section for screen-reader/keyboard continuity
  if (id !== 'home') {
    el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }
}

/** Publishes page scroll progress as --scroll (0..1) on <html>, once per frame. */
export function initScrollProgress() {
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? clamp(scrollY / max, 0, 1) : 0;
    document.documentElement.style.setProperty('--scroll', p.toFixed(4));
    document.querySelector('.nav')?.classList.toggle('is-scrolled', scrollY > 24);
  };
  addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  addEventListener('resize', update);
  update();
}
