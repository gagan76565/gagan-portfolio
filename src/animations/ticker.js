// @ts-check
/**
 * One shared requestAnimationFrame loop for the whole site.
 * Modules subscribe with `ticker.add(fn)`; the loop sleeps when nothing is
 * subscribed and when the tab is hidden, so idle pages cost nothing.
 */
const subs = new Set();
let rafId = 0;
let last = 0;

/** @param {number} now */
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
  last = now;
  subs.forEach((fn) => fn(dt, now));
  rafId = subs.size && !document.hidden ? requestAnimationFrame(frame) : 0;
}

function wake() {
  if (!rafId && subs.size && !document.hidden) {
    last = performance.now();
    rafId = requestAnimationFrame(frame);
  }
}

document.addEventListener('visibilitychange', wake);

export const ticker = {
  /** @param {(dt: number, now: number) => void} fn @returns {() => void} unsubscribe */
  add(fn) {
    subs.add(fn);
    wake();
    return () => subs.delete(fn);
  },
};
