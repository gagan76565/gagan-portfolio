// @ts-check
import { sortedProjects } from '../data/projects.js';
import { modalContent } from '../sections/projects.js';
import { $, $$, prefersReducedMotion } from '../utils/dom.js';

const CAPTIONS = {
  storefront: 'Customer storefront — catalogue, delivery-PIN check, cart and checkout.',
  admin: 'Admin dashboard — orders, catalogue, inventory and delivery operations in one place.',
  mobile: 'React Native app — the same platform, in customers’ hands.',
  arch: 'Architecture — storefront, admin and mobile all talk to one backend API on PostgreSQL, with a background worker, auth and payments.',
};
const ORDER = /** @type {const} */ (['storefront', 'admin', 'mobile', 'arch']);

/** Ecosystem showcase: tabs, auto-tour (stops on interaction), pointer tilt of the whole stage. */
export function initEcosystem() {
  const stage = $('[data-stage]');
  if (!stage) return;
  const tabs = $$('.eco__tab');
  const cap = $('[data-caption]');
  let idx = 0;
  let timer = 0;
  let touched = false;

  /** @param {string} k */
  const focus = (k) => {
    stage.dataset.focus = k;
    idx = Math.max(0, ORDER.indexOf(/** @type {any} */ (k)));
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.focus === k)));
    if (cap) cap.textContent = CAPTIONS[/** @type {keyof typeof CAPTIONS} */ (k)] || '';
  };
  focus('storefront');

  const stop = () => { clearInterval(timer); timer = 0; };
  const start = () => {
    if (prefersReducedMotion() || touched || timer) return;
    timer = window.setInterval(() => focus(ORDER[(idx + 1) % ORDER.length]), 4800);
  };
  tabs.forEach((t) =>
    t.addEventListener('click', () => {
      touched = true;
      stop();
      focus(t.dataset.focus || 'storefront');
    }),
  );
  // tour only while the stage is on screen and the pointer is not over it
  new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { threshold: 0.45 }).observe(stage);
  stage.addEventListener('pointerenter', stop);
  stage.addEventListener('pointerleave', () => !touched && start());

  // gentle tilt of the entire device cluster
  const inner = /** @type {HTMLElement|null} */ ($('.stage__inner', stage));
  if (inner && !prefersReducedMotion() && matchMedia('(hover: hover)').matches) {
    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      inner.style.setProperty('--fx', `${(((e.clientX - r.left) / r.width - 0.5) * 9).toFixed(2)}deg`);
      inner.style.setProperty('--fy', `${(-((e.clientY - r.top) / r.height - 0.5) * 6).toFixed(2)}deg`);
    });
    stage.addEventListener('pointerleave', () => {
      inner.style.setProperty('--fx', '0deg');
      inner.style.setProperty('--fy', '0deg');
    });
  }
}

/** Detail dialog (native <dialog>: focus trap, Esc, inert background for free). */
export function initProjectModal() {
  const dlg = /** @type {HTMLDialogElement|null} */ ($('#project-modal'));
  if (!dlg) return;
  /** @type {HTMLElement|null} */
  let opener = null;

  /** @param {string} id */
  const open = (id) => {
    const p = sortedProjects.find((x) => x.id === id);
    if (!p) return;
    dlg.innerHTML = modalContent(p);
    opener = /** @type {HTMLElement|null} */ (document.activeElement);
    document.body.classList.add('is-locked');
    dlg.showModal();
    history.replaceState(null, '', `#project-${p.id}`);
    $('[data-close]', dlg)?.focus();
  };
  const close = () => {
    dlg.classList.add('is-closing');
    setTimeout(() => {
      dlg.close();
      dlg.classList.remove('is-closing');
    }, prefersReducedMotion() ? 0 : 280);
  };

  document.addEventListener('click', (e) => {
    const t = e.target instanceof Element ? e.target : null;
    if (!t) return;
    if (t.closest('a[href]')) return; // real links inside cards behave normally
    const o = t.closest('[data-open]');
    if (o instanceof HTMLElement && !dlg.contains(o)) {
      e.preventDefault();
      open(o.dataset.open || '');
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const t = e.target;
    if (t instanceof HTMLElement && t.getAttribute('role') === 'button' && t.dataset.open) {
      e.preventDefault();
      open(t.dataset.open);
    }
  });
  dlg.addEventListener('click', (e) => {
    const t = /** @type {HTMLElement} */ (e.target);
    if (t === dlg || t.closest('[data-close]')) close();
  });
  dlg.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });
  dlg.addEventListener('close', () => {
    document.body.classList.remove('is-locked');
    if (location.hash.startsWith('#project-')) history.replaceState(null, '', location.pathname);
    opener?.focus?.({ preventScroll: true });
  });
}
