// @ts-check
import { $, prefersReducedMotion } from '../utils/dom.js';

/**
 * The avatar "welcomes" each visitor: a speech bubble types a greeting in English, Telugu and Hindi,
 * then settles on a final line while the avatar bobs as if talking.
 * Screen readers get the same message through a static .sr-only paragraph (the bubble is aria-hidden).
 * With reduced motion the final line is simply shown — no typing, no bobbing.
 */
const FINAL = 'I’m Gagan — welcome to my corner of the web!';
const SEQUENCE = ['Hey there!', 'నమస్తే!', 'नमस्ते!', FINAL];

export function initHello() {
  const bubble = $('[data-hello]');
  const text = $('[data-hello-text]');
  const stage = $('[data-subject]');
  if (!bubble || !text || !stage) return;

  if (prefersReducedMotion()) {
    text.textContent = FINAL;
    bubble.classList.add('is-on', 'is-done');
    return;
  }

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const root = document.documentElement;
  let cancelled = false;
  // stop quietly if the visitor has already scrolled past the hero
  addEventListener('scroll', () => { if (scrollY > innerHeight * 1.2) cancelled = true; }, { passive: true });

  const type = async (/** @type {string} */ line) => {
    stage.classList.add('is-talking');
    for (let i = 1; i <= line.length && !cancelled; i++) {
      text.textContent = line.slice(0, i);
      await sleep(line === FINAL ? 34 : 70);
    }
    stage.classList.remove('is-talking');
  };
  const erase = async () => {
    const s = text.textContent || '';
    for (let i = s.length - 1; i >= 0 && !cancelled; i--) {
      text.textContent = s.slice(0, i);
      await sleep(16);
    }
  };

  (async () => {
    while (!root.classList.contains('is-ready')) await sleep(100);
    await sleep(2300); // let the avatar finish arriving
    bubble.classList.add('is-on');
    await sleep(450);
    for (let i = 0; i < SEQUENCE.length && !cancelled; i++) {
      await type(SEQUENCE[i]);
      if (i < SEQUENCE.length - 1) {
        await sleep(850);
        await erase();
        await sleep(120);
      }
    }
    if (cancelled) text.textContent = FINAL;
    bubble.classList.add('is-done');
    stage.classList.remove('is-talking');
  })();
}
