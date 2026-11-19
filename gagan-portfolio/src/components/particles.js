// @ts-check
import { ticker } from '../animations/ticker.js';

/**
 * A few slow, soft motes drifting upward behind/around the portrait.
 * - DPR capped at 2, tiny particle count, additive blending.
 * - Sleeps when the hero is off screen (setActive) and is a single static frame under reduced motion.
 * @param {HTMLCanvasElement} canvas
 * @param {{reduced: boolean, count: number}} opts
 */
export function initParticles(canvas, { reduced, count }) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const COLORS = ['47,214,236', '154,120,255', '255,79,163', '255,138,61', '255,210,63', '166,240,74', '255,255,255'];
  let w = 0, h = 0, dpr = 1;
  let active = true;

  const make = (initial) => ({
    x: Math.random() * w,
    y: initial ? Math.random() * h : h + 10,
    r: 0.6 + Math.random() * 1.8,
    vy: 8 + Math.random() * 22,
    vx: (Math.random() - 0.5) * 6,
    ph: Math.random() * Math.PI * 2,
    c: COLORS[(Math.random() * COLORS.length) | 0],
    a: 0.25 + Math.random() * 0.55,
  });
  /** @type {ReturnType<typeof make>[]} */
  let ps = [];

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio || 1);
    w = Math.max(1, r.width);
    h = Math.max(1, r.height);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ps = Array.from({ length: count }, () => make(true));
    if (reduced) draw(0);
  };

  /** @param {number} dt */
  const draw = (dt) => {
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    ps.forEach((p, i) => {
      p.y -= p.vy * dt;
      p.x += (p.vx + Math.sin(p.ph) * 4) * dt;
      p.ph += dt * 0.8;
      if (p.y < -10) ps[i] = make(false);
      const fade = Math.min(1, p.y / (h * 0.25), (h - p.y) / (h * 0.1));
      ctx.beginPath();
      ctx.fillStyle = `rgba(${p.c},${(p.a * Math.max(0, fade)).toFixed(3)})`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  new ResizeObserver(resize).observe(canvas);
  resize();
  if (!reduced) ticker.add((dt) => active && draw(dt));

  return { setActive: (/** @type {boolean} */ v) => (active = v) };
}
