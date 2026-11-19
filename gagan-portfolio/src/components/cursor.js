// @ts-check
import { ticker } from '../animations/ticker.js';
import { isTouchOnly, prefersReducedMotion } from '../utils/dom.js';

/**
 * Custom cursor: a precise dot + a lagging ring.
 * - Only enabled for real mice (never on touch devices).
 * - The native cursor is hidden only after the first genuine mouse move.
 * - Context via data attributes: data-cursor="link|label|text|hidden", data-cursor-label="View".
 * - Dot follows exactly (no jitter); ring uses frame-rate independent damping.
 */
export function initCursor() {
  if (isTouchOnly() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const root = document.documentElement;
  const el = document.createElement('div');
  el.className = 'cursor';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<div class="cursor__ring"><i></i></div><div class="cursor__dot"></div>';
  document.body.appendChild(el);
  const ring = /** @type {HTMLElement} */ (el.querySelector('.cursor__ring'));
  const dot = /** @type {HTMLElement} */ (el.querySelector('.cursor__dot'));
  const label = /** @type {HTMLElement} */ (el.querySelector('.cursor__ring i'));

  let x = -100, y = -100, rx = -100, ry = -100;
  let active = false;
  const reduced = prefersReducedMotion();

  /** @param {string} mode */
  const setMode = (mode) => {
    if (root.dataset.cursor !== mode) root.dataset.cursor = mode;
  };

  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      if (!active) {
        active = true;
        rx = x;
        ry = y;
        root.classList.add('has-cursor');
      }
    },
    { passive: true },
  );

  document.addEventListener('pointerover', (e) => {
    const t = /** @type {HTMLElement} */ (e.target);
    if (!(t instanceof HTMLElement)) return;
    const ctx = t.closest('[data-cursor]');
    if (ctx instanceof HTMLElement) {
      const mode = ctx.dataset.cursor || 'link';
      label.textContent = mode === 'label' ? ctx.dataset.cursorLabel || 'View' : '';
      // real links/buttons inside a "label" card still read as plain links
      if (mode === 'label' && t.closest('a, .bt__open') && !t.closest('.bt__open')) {
        label.textContent = '';
        return setMode('link');
      }
      return setMode(mode);
    }
    if (t.closest('input, textarea')) return setMode('text');
    if (t.closest('a, button, summary, [role="button"], [role="tab"]')) return setMode('link');
    label.textContent = '';
    setMode('default');
  });
  document.addEventListener('pointerdown', () => root.dataset.pressed = '1');
  document.addEventListener('pointerup', () => delete root.dataset.pressed);
  document.documentElement.addEventListener('mouseleave', () => setMode('hidden'));
  document.documentElement.addEventListener('mouseenter', () => setMode('default'));

  ticker.add((dt) => {
    if (!active) return;
    dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    const k = reduced ? 1 : 1 - Math.exp(-18 * dt);
    rx += (x - rx) * k;
    ry += (y - ry) * k;
    ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
  });
}
