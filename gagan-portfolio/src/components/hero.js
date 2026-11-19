// @ts-check
import { portrait } from '../data/site.js';
import { $, clamp, probeImage, hasAsset, prefersReducedMotion, isTouchOnly } from '../utils/dom.js';
import { ticker } from '../animations/ticker.js';
import { initParticles } from './particles.js';

/**
 * Hero portrait system.
 *  1. Detects which photo assets exist and chooses the richest presentation:
 *       cutout PNG  → layered 3D scene (parallax, rim light, silhouette-masked light)
 *       plain photo → photo inside the arch with the same grade
 *       nothing     → designed monogram fallback (no stock imagery, ever)
 *  2. Drives pointer/scroll parallax through CSS variables (--mx, --my, --sp, --lx, --ly).
 *     CSS does the transforms, JS only lerps three numbers per frame — and only while the
 *     hero is on screen.
 */
export async function initHero() {
  const hero = $('[data-hero]');
  const wrap = $('[data-subject]');
  if (!hero || !wrap) return;
  const cutImg = /** @type {HTMLImageElement|null} */ ($('[data-cutout]', wrap));
  const plateImg = /** @type {HTMLImageElement|null} */ ($('[data-plate]', wrap));

  /** @param {'cutout'|'plate'|'photo'} k @param {string} url */
  const exists = async (k, url) => {
    const known = hasAsset(k);
    return known === null ? probeImage(url) : known;
  };
  const [hasCut, hasPlate] = await Promise.all([exists('cutout', portrait.cutout), exists('plate', portrait.plate)]);
  let hasPhoto = hasCut;
  if (!hasCut && (await exists('photo', portrait.photo))) {
    // No separated cutout: use the photo itself, framed by the arch.
    hasPhoto = true;
    if (cutImg) cutImg.src = portrait.photo;
    wrap.style.setProperty('--cutout', 'none');
    wrap.classList.add('has-raw');
  } else if (cutImg && hasCut) {
    cutImg.src = portrait.cutout;
    // the silhouette mask for rim light / colour grade is only set once the cutout is known to exist
    wrap.style.setProperty('--cutout', `url('${portrait.cutout}')`);
  }
  if (cutImg && hasPhoto) cutImg.hidden = false;
  wrap.classList.add(hasPhoto ? 'has-photo' : 'no-photo');
  if (plateImg && hasPlate) {
    plateImg.src = portrait.plate;
    wrap.classList.add('has-plate');
  }

  const reduced = prefersReducedMotion();
  const touch = isTouchOnly();
  const canvas = /** @type {HTMLCanvasElement|null} */ ($('[data-particles]', wrap));
  const fx = canvas ? initParticles(canvas, { reduced, count: touch ? 18 : 38 }) : null;

  // --- parallax state ---
  let tx = 0, ty = 0, x = 0, y = 0, sp = 0;
  let visible = true;
  const set = (k, v) => hero.style.setProperty(k, v);

  if (!touch) {
    addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse') return;
        tx = clamp((e.clientX / innerWidth) * 2 - 1, -1, 1);
        ty = clamp((e.clientY / innerHeight) * 2 - 1, -1, 1);
      },
      { passive: true },
    );
  }
  new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting;
      fx?.setActive(visible);
    },
    { threshold: 0 },
  ).observe(hero);

  const readScroll = () => {
    const h = hero.offsetHeight || innerHeight;
    sp = clamp(scrollY / (h * 0.9), 0, 1);
  };
  addEventListener('scroll', readScroll, { passive: true });
  readScroll();

  let t = 0;
  let lastKey = '';
  ticker.add((dt) => {
    if (!visible) return;
    t += dt;
    if (reduced) {
      set('--sp', '0');
      return;
    }
    // touch devices have no pointer, so the scene breathes on a slow sine instead
    if (touch) {
      tx = Math.sin(t * 0.45) * 0.55;
      ty = Math.cos(t * 0.32) * 0.3;
    }
    const k = 1 - Math.exp(-5.5 * dt);
    x += (tx - x) * k;
    y += (ty - y) * k;
    const key = `${x.toFixed(3)}|${y.toFixed(3)}|${sp.toFixed(3)}`;
    if (key === lastKey) return;
    lastKey = key;
    set('--mx', x.toFixed(3));
    set('--my', y.toFixed(3));
    set('--sp', sp.toFixed(3));
    set('--lx', `${(52 + x * 26).toFixed(1)}%`);
    set('--ly', `${(34 + y * 22).toFixed(1)}%`);
  });
}
