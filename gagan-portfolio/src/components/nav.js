// @ts-check
import { navItems, site } from '../data/site.js';
import { $, $$, esc, icons } from '../utils/dom.js';
import { scrollToId } from '../animations/scroll.js';

export function navMarkup() {
  return `
<header class="nav" data-nav-root>
  <div class="nav__bar">
    <a class="nav__brand" href="#home" data-nav="home" aria-label="${esc(site.name)} — back to top" data-magnetic data-cursor="link">
      <span class="nav__logo">${esc(site.monogram)}</span><span class="nav__brand-name">${esc(site.name)}</span>
    </a>
    <nav class="nav__links" aria-label="Primary" data-links>
      <span class="nav__ind" aria-hidden="true"></span>
      ${navItems.map((n) => `<a class="nav__link" href="#${n.id}" data-nav="${n.id}" data-magnetic data-cursor="link">${esc(n.label)}</a>`).join('')}
    </nav>
    <div class="nav__actions">
      <a class="btn btn--sm nav__resume" data-resume data-label-ready="Resume" data-label-missing="Request resume" href="#contact" data-magnetic data-cursor="link"><span class="mag-inner">${icons.download}<span data-resume-label>Resume</span></span></a>
      <button class="icon-btn theme-toggle" data-theme-toggle aria-label="Switch to light theme" data-magnetic data-cursor="link">${icons.moon}${icons.sun}</button>
      <button class="icon-btn nav__menu-btn" data-menu-btn aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav" data-cursor="link">${icons.menu}</button>
    </div>
  </div>
</header>
<div class="mnav" id="mobile-nav" data-mnav role="dialog" aria-modal="true" aria-label="Site menu">
  <ol>${navItems.map((n, i) => `<li><a class="mnav__link" href="#${n.id}" data-nav="${n.id}" style="--i:${i}">${esc(n.label)}</a></li>`).join('')}</ol>
  <div class="mnav__foot">
    <a class="btn btn--sm" data-resume data-label-ready="Resume" data-label-missing="Request resume" href="#contact"><span class="mag-inner">${icons.download}<span data-resume-label>Resume</span></span></a>
  </div>
</div>`;
}

export function initNav() {
  const links = $('[data-links]');
  const ind = links ? $('.nav__ind', links) : null;
  const menuBtn = /** @type {HTMLButtonElement|null} */ ($('[data-menu-btn]'));
  const mnav = $('[data-mnav]');
  /** @type {string} */
  let current = 'home';

  const closeMenu = () => {
    if (!mnav?.classList.contains('is-open')) return;
    mnav.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    menuBtn?.setAttribute('aria-expanded', 'false');
    menuBtn?.setAttribute('aria-label', 'Open menu');
    mnav.setAttribute('inert', '');
    menuBtn?.focus();
  };
  const openMenu = () => {
    mnav?.classList.add('is-open');
    document.body.classList.add('is-locked');
    menuBtn?.setAttribute('aria-expanded', 'true');
    menuBtn?.setAttribute('aria-label', 'Close menu');
    mnav?.removeAttribute('inert');
    /** @type {HTMLElement|null} */ ($('.mnav__link', mnav || document))?.focus();
  };
  mnav?.setAttribute('inert', '');
  menuBtn?.addEventListener('click', () => (mnav?.classList.contains('is-open') ? closeMenu() : openMenu()));
  addEventListener('keydown', (e) => e.key === 'Escape' && closeMenu());
  matchMedia('(min-width: 1101px)').addEventListener('change', (m) => m.matches && closeMenu());

  // all in-page navigation goes through the smooth scroller
  document.addEventListener('click', (e) => {
    const a = e.target instanceof Element ? e.target.closest('a[data-nav]') : null;
    if (!(a instanceof HTMLAnchorElement)) return;
    const id = a.dataset.nav || '';
    if (!id) return;
    e.preventDefault();
    const wasOpen = mnav?.classList.contains('is-open');
    if (wasOpen) {
      mnav?.classList.remove('is-open');
      document.body.classList.remove('is-locked');
      menuBtn?.setAttribute('aria-expanded', 'false');
      mnav?.setAttribute('inert', '');
    }
    setTimeout(() => scrollToId(id), wasOpen ? 250 : 0);
  });

  const positionIndicator = () => {
    if (!links || !ind) return;
    const active = $(`.nav__link[data-nav="${current}"]`, links);
    if (!active) {
      /** @type {HTMLElement} */ (ind).style.setProperty('--o', '0');
      return;
    }
    const el = /** @type {HTMLElement} */ (ind);
    el.style.setProperty('--x', `${active.offsetLeft}px`);
    el.style.setProperty('--w', `${active.offsetWidth}px`);
    el.style.setProperty('--o', '1');
  };

  /** @param {string} id */
  const setActive = (id) => {
    current = id;
    $$('.nav__link[data-nav], .mnav__link[data-nav]').forEach((a) => {
      if (a.dataset.nav === id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    positionIndicator();
  };

  // active section = the one crossing the middle of the viewport
  const ids = $$('.nav__link[data-nav]')
    .map((a) => a.dataset.nav || '')
    .filter((v, i, arr) => v && arr.indexOf(v) === i);
  const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((s) => s && io.observe(s));

  addEventListener('resize', positionIndicator);
  document.fonts?.ready.then(positionIndicator);
  setActive('home');
}
