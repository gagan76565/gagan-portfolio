// @ts-check
import { site, links, education, portrait } from '../data/site.js';
import { esc, icons } from '../utils/dom.js';

const CHIPS = [
  { label: 'RAG', c: 'var(--cyan)', pos: 'left:-2%;top:26%', dx: 34, dy: 16, dz: '110px' },
  { label: 'FastAPI', c: 'var(--lime)', pos: 'right:-3%;top:46%', dx: -28, dy: 20, dz: '70px' },
  { label: 'React 19', c: 'var(--pink)', pos: 'left:0;bottom:30%', dx: 22, dy: -14, dz: '90px' },
  { label: 'pgvector', c: 'var(--yellow)', pos: 'right:-2%;bottom:20%', dx: -36, dy: -10, dz: '130px' },
];

export function heroSection() {
  const chars = site.wordmark
    .split('')
    .map((c, i) => `<span class="ch ${c === '.' ? 'ch--dot' : ''}" style="--i:${i}" aria-hidden="true"><span>${esc(c)}</span></span>`)
    .join('');

  const chips = CHIPS.map(
    (c, i) =>
      `<span class="sub-chip" aria-hidden="true" style="${c.pos};--i:${i};--dx:${c.dx};--dy:${c.dy};--dz:${c.dz};--c:${c.c}"><span><i></i>${esc(c.label)}</span></span>`,
  ).join('');

  const star = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c.7 6.4 5.6 11.3 12 12-6.4.7-11.3 5.6-12 12-.7-6.4-5.6-11.3-12-12C6.4 11.3 11.3 6.4 12 0Z"/></svg>';
  const SPARKS = [
    ['left:8%;top:14%', 'var(--yellow)'], ['right:6%;top:30%', 'var(--cyan)'], ['left:2%;top:58%', 'var(--pink)'],
    ['right:3%;bottom:30%', 'var(--lime)'], ['left:30%;top:4%', 'var(--orange)'],
  ];
  const sparks = SPARKS.map(([pos, c], i) => `<span class="subject__spark" aria-hidden="true" style="${pos};--c:${c};--i:${i}">${star}</span>`).join('');

  const edu = education
    .map((e) => `<span class="chip"><i class="dot dot--build"></i>${esc(e.degree.replace('in Computer Science', 'CS'))} · ${esc(e.school)} · ${e.expected}</span>`)
    .join('');

  return `
<section id="home" class="hero" aria-labelledby="hero-title" data-hero>
  <div class="hero__grid-bg" aria-hidden="true"></div>
  <div class="hero__inner">
    <h1 id="hero-title" class="hero__name">
      <span class="sr-only">${esc(site.name)} — ${esc(site.title)}</span>${chars}
    </h1>

    <div class="subject-wrap" data-subject>
      <div class="subject">
        <div class="subject__aura layer" aria-hidden="true"></div>
        <div class="subject__arch layer" aria-hidden="true">
          <img class="subject__plate" alt="" decoding="async" data-plate>
          <svg class="subject__rings" viewBox="0 0 400 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <circle cx="200" cy="300" r="120"/><circle class="orbit" cx="200" cy="300" r="170"/><circle class="orbit rev" cx="200" cy="300" r="225"/>
          </svg>
          <div class="subject__scan"></div>
        </div>
        <div class="subject__mono layer" aria-hidden="true">
          <svg viewBox="0 0 420 300" aria-hidden="true">
            <defs><linearGradient id="monoGrad" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#2fd6ec"/><stop offset=".55" stop-color="#5b82ff"/><stop offset="1" stop-color="#9a78ff"/></linearGradient></defs>
            <text class="fill" x="210" y="235" text-anchor="middle">${esc(site.monogram)}</text>
            <text x="210" y="235" text-anchor="middle">${esc(site.monogram)}</text>
          </svg>
        </div>
        <div class="subject__cut">
          <div class="subject__cut-inner">
            <img alt="${esc(portrait.alt)}" decoding="async" data-cutout hidden>
            <div class="subject__grade" aria-hidden="true"></div>
            <div class="subject__light" aria-hidden="true"></div>
          </div>
        </div>
        <canvas class="subject__fx" aria-hidden="true" data-particles></canvas>
        ${chips}
        ${sparks}
      </div>
      <div class="hello" data-hello aria-hidden="true"><span class="hello__wave">👋</span><span data-hello-text></span><i class="hello__caret"></i></div>
      <p class="sr-only">Hi, I’m Gagan — welcome to my portfolio.</p>
    </div>

    <div class="hero__copy">
      <p class="hero__role" style="--i:0">${esc(site.title)}</p>
      <p class="hero__headline" style="--i:1">I build <em>intelligent products</em> and digital experiences that turn complex ideas into reality.</p>
      <p class="hero__intro" style="--i:2">${esc(site.intro)}</p>
      <div class="hero__cta" style="--i:3">
        <a class="btn btn--primary" href="#projects" data-nav="projects" data-magnetic data-cursor="link"><span class="mag-inner">View Projects ${icons.arrow}</span></a>
        <a class="btn" href="#contact" data-nav="contact" data-magnetic data-cursor="link"><span class="mag-inner">Contact Me</span></a>
        <a class="btn btn--ghost" data-resume data-label-ready="Download Resume" data-label-missing="Request Resume" href="#contact" data-magnetic data-cursor="link"><span class="mag-inner">${icons.download}<span data-resume-label>Download Resume</span></span></a>
        <span class="hero__social">
          <a class="icon-btn" href="${esc(links.github)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)" data-magnetic data-cursor="link">${icons.github}</a>
          <a class="icon-btn" href="${esc(links.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)" data-magnetic data-cursor="link">${icons.linkedin}</a>
        </span>
      </div>
    </div>

    <div class="hero__foot">
      <div class="hero__edu" aria-label="Education in progress">${edu}</div>
      <a class="scroll-cue" href="#about" data-nav="about" data-cursor="link"><i aria-hidden="true"></i>Scroll</a>
    </div>
  </div>
</section>`;
}
