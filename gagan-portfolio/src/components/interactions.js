// @ts-check
import { $$, clamp, isTouchOnly, prefersReducedMotion } from '../utils/dom.js';

const fine = () => !isTouchOnly() && !prefersReducedMotion();

/**
 * Magnetic attraction for [data-magnetic] (buttons, nav, icon buttons).
 * Rects are read once per pointer frame for elements near the cursor only.
 */
export function initMagnetic() {
  if (!fine()) return;
  /** @type {Set<HTMLElement>} */
  const pulled = new Set();
  let frame = 0;
  let px = 0, py = 0;

  const run = () => {
    frame = 0;
    const els = $$('[data-magnetic]');
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -80 || r.top > innerHeight + 80) return;
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = px - cx;
      const dy = py - cy;
      const reach = Math.max(r.width, r.height) * 0.75 + 26;
      const dist = Math.hypot(dx, dy);
      const inner = /** @type {HTMLElement|null} */ (el.querySelector(':scope > .mag-inner'));
      if (dist < reach) {
        const s = clamp(1 - dist / reach, 0, 1);
        const mx = clamp(dx * 0.32, -14, 14) * (0.4 + s);
        const my = clamp(dy * 0.32, -10, 10) * (0.4 + s);
        el.classList.add('is-mag');
        el.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0)`;
        if (inner) inner.style.transform = `translate3d(${(mx * 0.35).toFixed(1)}px, ${(my * 0.35).toFixed(1)}px, 0)`;
        el.style.setProperty('--bx', `${px - r.left}px`);
        el.style.setProperty('--by', `${py - r.top}px`);
        pulled.add(el);
      } else if (pulled.has(el)) {
        release(el);
      }
    });
  };
  /** @param {HTMLElement} el */
  const release = (el) => {
    el.classList.remove('is-mag');
    el.style.transform = '';
    const inner = /** @type {HTMLElement|null} */ (el.querySelector(':scope > .mag-inner'));
    if (inner) inner.style.transform = '';
    pulled.delete(el);
  };

  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      px = e.clientX;
      py = e.clientY;
      if (!frame) frame = requestAnimationFrame(run);
    },
    { passive: true },
  );
  document.documentElement.addEventListener('mouseleave', () => Array.from(pulled).forEach(release));
}

/** 3D tilt + glare for [data-tilt]. */
export function initTilt() {
  if (!fine()) return;
  $$('[data-tilt]').forEach((el) => {
    const max = Number(el.dataset.tilt) || 7;
    if (!el.querySelector(':scope > .glare')) {
      const g = document.createElement('span');
      g.className = 'glare';
      g.setAttribute('aria-hidden', 'true');
      el.appendChild(g);
    }
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;
      el.classList.add('is-tilting');
      el.style.setProperty('--ry', `${((nx - 0.5) * 2 * max).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${((0.5 - ny) * 2 * max).toFixed(2)}deg`);
      el.style.setProperty('--gx', `${(nx * 100).toFixed(1)}%`);
      el.style.setProperty('--gy', `${(ny * 100).toFixed(1)}%`);
    });
    el.addEventListener('pointerleave', () => {
      el.classList.remove('is-tilting');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });
}

/** Cursor-following spotlight for .spot / .tile / .btn (sets --sx / --sy). One delegated listener. */
export function initSpotlight() {
  if (isTouchOnly()) return;
  let raf = 0;
  /** @type {PointerEvent|null} */
  let last = null;
  document.addEventListener(
    'pointermove',
    (e) => {
      last = e;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const t = last && last.target instanceof Element ? last.target.closest('.spot, .tile') : null;
        if (t && last) {
          const r = t.getBoundingClientRect();
          /** @type {HTMLElement} */ (t).style.setProperty('--sx', `${last.clientX - r.left}px`);
          /** @type {HTMLElement} */ (t).style.setProperty('--sy', `${last.clientY - r.top}px`);
        }
      });
    },
    { passive: true },
  );
}

/** Hover-follow highlight for plain (non-magnetic) buttons. */
export function initButtonGlow() {
  document.addEventListener(
    'pointermove',
    (e) => {
      const b = e.target instanceof Element ? e.target.closest('.btn') : null;
      if (b instanceof HTMLElement && !b.hasAttribute('data-magnetic')) {
        const r = b.getBoundingClientRect();
        b.style.setProperty('--bx', `${e.clientX - r.left}px`);
        b.style.setProperty('--by', `${e.clientY - r.top}px`);
      }
    },
    { passive: true },
  );
}
