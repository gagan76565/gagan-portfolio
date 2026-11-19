// @ts-check
import { $, $$, prefersReducedMotion } from '../utils/dom.js';

const KEY = 'ig-theme';
const META = { dark: '#07080c', light: '#f5f6fa' };

/** @returns {'dark'|'light'} */
const get = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

/** @param {'dark'|'light'} t */
function apply(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem(KEY, t); } catch { /* storage may be blocked */ }
  $('meta[name="theme-color"]')?.setAttribute('content', META[t]);
  $$('[data-theme-toggle]').forEach((b) => {
    b.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    b.setAttribute('aria-pressed', String(t === 'light'));
  });
}

/** Dark is the default. A visitor's explicit choice is remembered. */
export function initTheme() {
  apply(get());
  $$('[data-theme-toggle]').forEach((btn) =>
    btn.addEventListener('click', (e) => {
      const next = get() === 'dark' ? 'light' : 'dark';
      const vt = /** @type {any} */ (document).startViewTransition;
      if (!vt || prefersReducedMotion()) return apply(next);
      // circular reveal from the toggle button (View Transitions API)
      const r = btn.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const t = vt.call(document, () => apply(next));
      t.ready
        .then(() =>
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
            { duration: 750, easing: 'cubic-bezier(0.65,0,0.35,1)', pseudoElement: '::view-transition-new(root)' },
          ),
        )
        .catch(() => {});
      void e;
    }),
  );
}
