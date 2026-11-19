// @ts-check
import { sortedProjects } from '../data/projects.js';
import { esc, icons } from '../utils/dom.js';
import { mockup, storefrontMock, adminMock, phoneMock, architectureMock } from '../components/mockups.js';

const total = String(sortedProjects.length).padStart(2, '0');
const idx = (p) => `${String(p.order).padStart(2, '0')} / ${total}`;

/** @param {import('../data/projects.js').Project} p */
export function statusChip(p) {
  const live = p.status.tone === 'live';
  return `<span class="status status--${p.status.tone}">${live ? '<i class="dot dot--live"></i>' : '<i class="dot"></i>'}${esc(p.status.label)}</span>`;
}

/** @param {import('../data/projects.js').Project} p @param {{details?: boolean}} [o] */
export function actionButtons(p, o = { details: true }) {
  const out = [];
  if (p.links.live)
    out.push(`<a class="btn btn--primary" href="${esc(p.links.live)}" target="_blank" rel="noopener noreferrer" data-magnetic data-cursor="link"><span class="mag-inner">${esc(p.links.liveLabel || 'Open live')} ${icons.arrow}</span></a>`);
  if (p.links.github)
    out.push(`<a class="btn" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer" data-magnetic data-cursor="link"><span class="mag-inner">${icons.github} GitHub</span></a>`);
  if (o.details) out.push(`<button class="btn btn--ghost" data-open="${p.id}" data-magnetic data-cursor="link"><span class="mag-inner">Full details</span></button>`);
  return out.join('');
}

const techChips = (p, n = 8) => p.tech.slice(0, n).map((t) => `<span class="chip">${esc(t)}</span>`).join('');
const topFeatures = (p, n = 3) => `<ul class="blist" style="margin-top:1.4rem">${p.features.slice(0, n).map((f) => `<li>${esc(f.text)}</li>`).join('')}</ul>`;
const STYLE = (p) => `--h:${p.hue};--mh:${p.hue}`;

/** @param {import('../data/projects.js').Project} p */
function ecosystem(p) {
  const tabs = [
    ['storefront', 'Storefront'],
    ['admin', 'Admin'],
    ['mobile', 'Mobile app'],
    ['arch', 'Architecture'],
  ];
  return `
<article class="feat feat--eco" id="project-${p.id}" aria-labelledby="t-${p.id}" style="${STYLE(p)}">
  <div class="container eco">
    <div class="eco__info" data-stagger="up">
      <div class="feat__top"><span class="feat__idx">${idx(p)}</span>${statusChip(p)}<span class="status client-tag">${esc(p.year || 'Client project')}</span></div>
      <h3 class="feat__name" id="t-${p.id}">${esc(p.name)}</h3>
      <p class="feat__kicker">${esc(p.kicker)}</p>
      <p class="feat__summary">${esc(p.summary)}</p>
      <div>
        <div class="eco__tabs" role="tablist" aria-label="Platform views">
          ${tabs.map(([k, l], i) => `<button class="eco__tab" role="tab" aria-selected="${i === 0}" data-focus="${k}" data-cursor="link">${l}</button>`).join('')}
        </div>
        <p class="eco__caption" data-caption aria-live="polite"></p>
      </div>
      <div class="feat__tech">${techChips(p, 9)}</div>
      <div class="feat__actions">${actionButtons(p)}</div>
    </div>
    <div class="stage" data-stage data-focus="storefront" data-reveal="scale">
      <span class="stage__tag">Illustrative mockups · not screenshots</span>
      <div class="stage__inner">
        <div class="stage__glow" aria-hidden="true"></div>
        <div class="dev dev--store" aria-hidden="true">${storefrontMock()}</div>
        <div class="dev dev--admin" aria-hidden="true">${adminMock()}</div>
        <div class="dev dev--phone" aria-hidden="true">${phoneMock()}</div>
        <div class="dev dev--arch">${architectureMock()}</div>
      </div>
    </div>
  </div>
</article>`;
}

/** @param {import('../data/projects.js').Project} p */
function split(p) {
  return `
<article class="feat feat--split" id="project-${p.id}" aria-labelledby="t-${p.id}" style="${STYLE(p)}">
  <div class="container split">
    <div data-stagger="up">
      <div class="feat__top"><span class="feat__idx">${idx(p)}</span>${statusChip(p)}</div>
      <h3 class="feat__name" id="t-${p.id}">${esc(p.name)}${p.alias ? `<span class="feat__alias">a.k.a. ${esc(p.alias)}</span>` : ''}</h3>
      <p class="feat__kicker">${esc(p.kicker)}</p>
      <p class="feat__summary">${esc(p.summary)}</p>
      ${topFeatures(p, 3)}
      <div class="feat__tech">${techChips(p, 7)}</div>
      <div class="feat__actions">${actionButtons(p)}</div>
    </div>
    <div class="split__vis" data-reveal="clip" data-tilt data-cursor="label" data-cursor-label="Details" data-open="${p.id}" role="button" tabindex="0" aria-label="Open details for ${esc(p.name)}">
      <span class="stage__tag">Illustrative mockup</span>
      ${mockup(p.visual)}
    </div>
  </div>
</article>`;
}

/** @param {import('../data/projects.js').Project} p */
function wide(p) {
  return `
<article class="feat feat--wide" id="project-${p.id}" aria-labelledby="t-${p.id}" style="${STYLE(p)}">
  <div class="container wide">
    <div class="wide__banner" data-reveal="clip" data-open="${p.id}" role="button" tabindex="0" data-cursor="label" data-cursor-label="Details" aria-label="Open details for ${esc(p.name)}">
      <span class="stage__tag">Illustrative mockup</span>
      <div style="max-width:46rem;margin-inline:auto;padding-top:1.4rem">${mockup(p.visual)}</div>
    </div>
    <div class="wide__cols" data-stagger="up">
      <div>
        <div class="feat__top"><span class="feat__idx">${idx(p)}</span>${statusChip(p)}</div>
        <h3 class="feat__name" id="t-${p.id}">${esc(p.name)}</h3>
        <p class="feat__kicker">${esc(p.kicker)}</p>
      </div>
      <div>
        <p class="feat__summary" style="margin-top:0">${esc(p.summary)}</p>
        <div class="feat__tech">${techChips(p, 6)}</div>
        <div class="feat__actions">${actionButtons(p)}</div>
      </div>
    </div>
  </div>
</article>`;
}

/** @param {import('../data/projects.js').Project} p */
function tile(p) {
  return `
<article class="bt spot" style="${STYLE(p)}" data-open="${p.id}" data-reveal data-cursor="label" data-cursor-label="Details">
  <div class="bt__vis" aria-hidden="true">${mockup(p.visual)}</div>
  <div class="bt__info">
    <div class="bt__row"><h4 class="bt__name"><button class="bt__open" data-open="${p.id}" aria-haspopup="dialog">${esc(p.name)}</button></h4><span class="bt__arrow">${icons.arrow}</span></div>
    <p class="bt__kicker">${esc(p.kicker)}</p>
    <div class="bt__tags">${statusChip(p)}${p.tech.slice(0, 3).map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
  </div>
</article>`;
}

export function projectsSection() {
  const by = (l) => sortedProjects.filter((p) => p.layout === l);
  const eco = by('ecosystem').map(ecosystem).join('');
  const splits = by('split').map(split).join('');
  const wides = by('wide').map(wide).join('');
  const tiles = by('tile').map(tile).join('');
  return `
<section id="projects" class="section projects" aria-labelledby="projects-title">
  <div class="container">
    <div class="section-head" style="margin-bottom:clamp(2rem,4vw,3rem)">
      <span class="eyebrow" data-reveal="fade">03 — <b>Selected work</b></span>
      <h2 id="projects-title" class="h2" data-split>Products, not just <em>projects</em>.</h2>
      <p class="lead" data-reveal>A client-built commerce platform first, then the AI tools I build on my own. Every status below says what is live, built, or still on the way.</p>
    </div>
  </div>
  ${eco}${splits}${wides}
  <div class="more"><div class="container">
    <div class="more__head" data-reveal><h3 class="h2" style="font-size:clamp(1.8rem,1rem+2.4vw,3rem)">More <em>builds</em></h3><p class="muted" style="max-width:26rem">Open any card for the problem, what it does, my part, and its honest limits.</p></div>
    <div class="bento" data-stagger="up">${tiles}</div>
  </div></div>
</section>
<dialog class="modal" id="project-modal" aria-labelledby="pm-title"></dialog>`;
}

const STATUS_LABEL = { live: 'Live', built: 'Built', progress: 'In progress', planned: 'Planned', scope: 'In scope' };

/** Detail view body. @param {import('../data/projects.js').Project} p */
export function modalContent(p) {
  const present = new Set(p.features.map((f) => f.status));
  const MEANING = {
    live: 'visible on the public deployment',
    built: 'described as implemented in the project README',
    progress: 'currently being built',
    planned: 'not started yet',
    scope: 'part of the platform’s scope',
  };
  // the legend only appears when statuses are mixed, and always explains each badge
  const legend =
    present.size > 1
      ? ['live', 'built', 'progress', 'planned', 'scope']
          .filter((s) => present.has(/** @type {any} */ (s)))
          .map((s) => `<span><span class="badge badge--${s}">${STATUS_LABEL[/** @type {keyof typeof STATUS_LABEL} */ (s)]}</span> ${MEANING[/** @type {keyof typeof MEANING} */ (s)]}</span>`)
          .join('')
      : '';
  const links = [
    p.links.live ? `<a class="btn btn--primary btn--sm" href="${esc(p.links.live)}" target="_blank" rel="noopener noreferrer"><span class="mag-inner">${esc(p.links.liveLabel || 'Open live')} ${icons.arrow}</span></a>` : '',
    p.links.github ? `<a class="btn btn--sm" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer"><span class="mag-inner">${icons.github} GitHub</span></a>` : '',
  ].join('');
  const vis = p.visual === 'ecosystem' ? storefrontMock() + `<div style="margin-top:1rem;width:100%">${architectureMock()}</div>` : mockup(p.visual);
  return `
<div class="modal__sheet" style="--h:${p.hue};--mh:${p.hue}">
  <button class="icon-btn modal__close" data-close aria-label="Close details">${icons.close}</button>
  <header class="modal__head">
    <div class="feat__top" style="margin:0">${statusChip(p)}${p.id === 'sri-anantha-cart' ? '<span class="status client-tag">Client project</span>' : ''}</div>
    <h2 id="pm-title">${esc(p.name)}${p.alias ? `<span class="feat__alias" style="font-size:.28em">a.k.a. ${esc(p.alias)}</span>` : ''}</h2>
    <p class="k">${esc(p.kicker)}</p>
  </header>
  <div class="modal__body">
    <div>
      <div class="msec"><h3>Overview</h3><p>${esc(p.summary)}</p></div>
      <div class="msec"><h3>Problem it solves</h3><p>${esc(p.problem)}</p></div>
      <div class="msec"><h3>What it does</h3>
        <ul class="flist">${p.features.map((f) => `<li><span class="badge badge--${f.status}">${STATUS_LABEL[f.status]}</span><span>${esc(f.text)}</span></li>`).join('')}</ul>
        ${legend ? `<div class="legend" style="margin-top:.5rem">${legend}</div>` : ''}
      </div>
      ${p.caveats?.length ? `<div class="msec"><h3>Good to know</h3><ul class="blist">${p.caveats.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div>` : ''}
    </div>
    <div>
      <div class="modal__vis"><span class="stage__tag">Illustrative mockup · not a screenshot</span><div style="width:100%;margin-top:1rem">${vis}</div></div>
      <div class="msec"><h3>My contribution</h3><ul class="blist">${p.contribution.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div>
      ${p.disclosure ? `<div class="notice" style="margin-bottom:1.8rem">${esc(p.disclosure)}</div>` : ''}
      <div class="msec"><h3>Tech stack</h3><div class="feat__tech" style="margin:0">${p.tech.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div></div>
      <div class="msec"><h3>Links</h3>${links ? `<div class="feat__actions" style="margin:0">${links}</div>` : `<p class="muted">Repository and live-demo links haven't been published yet.</p>`}</div>
    </div>
  </div>
</div>`;
}
