// @ts-check
import { $$, prefersReducedMotion } from '../utils/dom.js';
import { ticker } from './ticker.js';

/** Wrap each word of an element in a masked span so it can slide up. @param {HTMLElement} el */
function splitWords(el) {
  let w = 0;
  /** @param {Node} node */
  const walk = (node) => {
    Array.from(node.childNodes).forEach((n) => {
      if (n.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        (n.textContent || '').split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.appendChild(document.createTextNode(' '));
          const outer = document.createElement('span');
          outer.className = 'split-word';
          const inner = document.createElement('span');
          inner.style.setProperty('--w', String(w++));
          inner.textContent = part;
          outer.appendChild(inner);
          frag.appendChild(outer);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === Node.ELEMENT_NODE) {
        walk(n);
      }
    });
  };
  el.setAttribute('aria-label', el.textContent?.replace(/\s+/g, ' ').trim() || '');
  walk(el);
  Array.from(el.querySelectorAll('.split-word')).forEach((s) => s.setAttribute('aria-hidden', 'true'));
}

/** Scroll-triggered reveals, word splits, stagger and count-up numbers. */
export function initReveal(root = document) {
  $$('[data-split]', root).forEach(splitWords);
  $$('[data-stagger]', root).forEach((group) => {
    Array.from(group.children).forEach((c, i) => {
      if (c instanceof HTMLElement) {
        c.style.setProperty('--i', String(i));
        if (!c.hasAttribute('data-reveal')) c.setAttribute('data-reveal', group.dataset.stagger || '');
      }
    });
  });

  const targets = $$('[data-reveal], [data-split], [data-watch], [data-count]', root);
  if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
    targets.forEach((t) => {
      t.classList.add('is-in');
      if (t.dataset.count) setCount(t, 1);
    });
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = /** @type {HTMLElement} */ (e.target);
        el.classList.add('is-in');
        if (el.dataset.count) countUp(el);
        io.unobserve(el);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
  );
  // clip-path reveals start almost fully clipped, so their visible area is ~0: observe them with threshold 0
  const ioClip = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        ioClip.unobserve(e.target);
      });
    },
    { threshold: 0, rootMargin: '0px 0px -14% 0px' },
  );
  targets.forEach((t) => (t.dataset.reveal === 'clip' ? ioClip : io).observe(t));
}

/** @param {HTMLElement} el @param {number} p */
function setCount(el, p) {
  const to = Number(el.dataset.count || 0);
  const out = el.querySelector('[data-count-out]') || el;
  out.textContent = String(Math.round(to * p));
}

/** @param {HTMLElement} el */
function countUp(el) {
  const dur = 1600;
  const t0 = performance.now();
  const off = ticker.add((_, now) => {
    const p = Math.min(1, (now - t0) / dur);
    setCount(el, 1 - Math.pow(1 - p, 4));
    if (p >= 1) off();
  });
}
