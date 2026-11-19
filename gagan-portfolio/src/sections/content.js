// @ts-check
import { site, links, contact, education, credentials, leadership } from '../data/site.js';
import { skillGroups } from '../data/skills.js';
import { journey } from '../data/journey.js';
import { sortedProjects } from '../data/projects.js';
import { esc, icons } from '../utils/dom.js';

const head = (num, label, title, extra = '') => `
  <div class="section-head">
    <span class="eyebrow" data-reveal="fade">${num} — <b>${label}</b></span>
    <h2 class="h2" data-split>${title}</h2>${extra}
  </div>`;

/* ───────── About ───────── */
export function aboutSection() {
  const focus = [
    ['Full-stack engineering', 'Interfaces in React, services in FastAPI and Flask, data in PostgreSQL — designed together so the pieces actually fit.'],
    ['AI & generative AI', 'LLM integrations and retrieval-augmented generation with pgvector, plus classic NLP like TF-IDF where it is the honest right tool.'],
    ['Practical products', 'I care about workflows people really use: authentication, payments, admin tools, delivery — the unglamorous parts that make software real.'],
  ];
  const principles = [
    ['01', 'Start with the workflow', 'Who uses this, and what are they trying to finish? The schema and the screens follow from that.'],
    ['02', 'Make it work, then clear', 'First a working path end to end, then the refactor, the tests and the polish.'],
    ['03', 'Be honest about limits', 'My projects document what they cannot do. A known limit beats a hidden one.'],
    ['04', 'Ship and iterate', 'Deployed beats perfect. Real feedback is the fastest debugger.'],
  ];
  return `
<section id="about" class="section about" aria-labelledby="about-title"><div class="container">
  ${head('01', 'About', `A student who ships <em>complete</em> software — from schema to screen.`).replace('<h2 class="h2"', '<h2 id="about-title" class="h2"')}
  <div class="about__grid">
    <div class="about__text" data-stagger="up">
      <p class="lead">I'm a computer science student who likes building software end to end: the database, the API, the interface and the deployment that makes it real.</p>
      <p>I'm studying at <b>BITS Pilani</b> (B.Sc. Computer Science, expected 2028) and <b>NIAT</b> (B.Tech Computer Science, expected 2029), and spending the rest of my time shipping — a multi-application commerce platform for a client, and AI tools that screen resumes, triage tickets, forecast stock and answer questions with retrieval.</p>
      <div class="about__facts">
        ${['Python', 'JavaScript', 'Java', 'C++', 'SQL'].map((t) => `<span class="chip">${t}</span>`).join('')}
      </div>
    </div>
    <div class="focus-list" data-reveal>
      ${focus
        .map(
          ([t, b], i) => `
      <div class="focus ${i === 0 ? 'is-open' : ''}">
        <button class="focus__btn" aria-expanded="${i === 0}" aria-controls="focus-${i}" data-cursor="link">
          <span class="focus__idx">0${i + 1}</span><span class="focus__title">${t}</span><span class="focus__plus" aria-hidden="true"></span>
        </button>
        <div class="focus__body" id="focus-${i}" role="region"><div><p>${b}</p></div></div>
        <span class="focus__bar" aria-hidden="true"></span>
      </div>`,
        )
        .join('')}
    </div>
  </div>
  <div class="principles" data-stagger="up">
    ${principles.map(([n, t, b]) => `<div class="principle"><small>${n}</small><b>${t}</b><p>${b}</p></div>`).join('')}
  </div>
</div></section>`;
}

/* ───────── Skills (tiles are rendered by components/skills.js) ───────── */
export function skillsSection() {
  return `
<section id="skills" class="section" aria-labelledby="skills-title"><div class="container">
  ${head('02', 'Skills', `The toolkit, <em>shown</em> by what I've built.`).replace('<h2 class="h2"', '<h2 id="skills-title" class="h2"')}
  <div class="skills" data-reveal>
    <div class="skills__tabs" role="tablist" aria-label="Skill categories" aria-orientation="vertical">
      ${skillGroups
        .map(
          (g, i) => `<button class="skills__tab" role="tab" id="tab-${g.id}" aria-selected="${i === 0}" aria-controls="skills-panel" tabindex="${i === 0 ? 0 : -1}" data-group="${g.id}" data-cursor="link"><b>${g.label}</b><span>${String(g.items.length).padStart(2, '0')}</span></button>`,
        )
        .join('')}
    </div>
    <div class="skills__panel" id="skills-panel" role="tabpanel" aria-labelledby="tab-${skillGroups[0].id}" tabindex="0">
      <p class="skills__blurb" data-blurb></p>
      <div class="tiles" data-tiles></div>
      <p class="skills__legend">No percentages here on purpose — the “used in” line is counted from the projects below.</p>
    </div>
  </div>
</div></section>`;
}

/* ───────── Journey ───────── */
export function journeySection() {
  return `
<section id="experience" class="section" aria-labelledby="exp-title"><div class="container">
  ${head('04', 'Experience & journey', `How I got <em>here</em>, in the order it happened.`, `<p class="lead" data-reveal>No job titles to dress up — this is independent building, one client project and degrees in progress.</p>`).replace('<h2 class="h2"', '<h2 id="exp-title" class="h2"')}
  <div class="timeline" data-timeline>
    <div class="timeline__line" aria-hidden="true"></div>
    ${journey
      .map(
        (j) => `
    <article class="tl-item ${j.featured ? 'tl-item--featured' : ''}" data-reveal>
      <div class="tl-card spot">
        <span class="tl-when">${esc(j.when)}</span>
        <h3>${esc(j.title)}</h3>
        <p>${esc(j.body)}</p>
        <div class="tl-tags">${j.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>
      </div>
    </article>`,
      )
      .join('')}
  </div>
</div></section>`;
}

/* ───────── Education ───────── */
export function educationSection() {
  const START = 2025;
  const END = 2030;
  const now = new Date();
  const yearFrac = now.getFullYear() + now.getMonth() / 12 + now.getDate() / 365;
  const pos = (y) => (((y - START) / (END - START)) * 100).toFixed(2);
  const nowPct = Math.min(100, Math.max(0, ((yearFrac - START) / (END - START)) * 100)).toFixed(2);
  return `
<section id="education" class="section" aria-labelledby="edu-title"><div class="container">
  ${head('05', 'Education', `Two degrees, <em>both in progress</em>.`).replace('<h2 class="h2"', '<h2 id="edu-title" class="h2"')}
  <div class="edu" data-stagger="up">
    ${[...education]
      .sort((a, b) => a.expected - b.expected)
      .map(
        (e) => `
    <article class="edu-card spot">
      <div class="edu-year" aria-hidden="true">${e.expected}</div>
      <div class="edu-body">
        <small>${esc(e.school)} · Expected ${e.expected}</small>
        <h3>${esc(e.degree)}</h3>
        <p>${esc(e.note)}</p>
      </div>
    </article>`,
      )
      .join('')}
  </div>
  <div class="edu-track" data-watch style="--now:${nowPct}%" role="img" aria-label="Timeline from ${START} to ${END}: today, expected graduation from BITS Pilani in 2028 and NIAT in 2029">
    <div class="edu-track__rail">
      <div class="edu-track__fill"></div>
      ${Array.from({ length: END - START + 1 }, (_, i) => START + i).map((y) => `<i class="edu-track__tick" style="--at:${pos(y)}%"></i>`).join('')}
      ${[...education]
        .map((e) => `<i class="edu-track__mark" style="--at:${pos(e.expected)}%"><span><em>${esc(e.school)}</em>${e.expected}</span></i>`)
        .join('')}
      <i class="edu-track__now"><span>Now</span></i>
    </div>
  </div>
</div></section>`;
}

/* ───────── Achievements / highlights (numbers are computed, never typed) ───────── */
export function achievementsSection() {
  const liveCount = sortedProjects.filter((p) => p.links.live).length;
  const langs = skillGroups.find((g) => g.id === 'programming')?.items.length ?? 0;
  const stats = [
    [sortedProjects.length, 'Software projects on this site'],
    [liveCount, 'Projects with a public live link'],
    [langs, 'Programming languages in my toolkit'],
    [5, 'Connected applications in the Sri Anantha Cart architecture'],
    [education.length, 'Computer science degrees in progress'],
  ];
  const ico = {
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/></svg>',
    rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-3 1-5 3-7m11-8c-5 0-9 3-11 8l3 3c5-2 8-6 8-11Z"/><circle cx="15" cy="9" r="1.2"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5m7 7L18 18M18 6l-2.5 2.5m-7 7L6 18"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="5"/><path d="m8.8 13.5-1.3 7 4.5-2.5 4.5 2.5-1.3-7"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M18 14.4c1.8.8 3 2.6 3 5.6"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
  };
  const items = [
    [ico.layers, 'Co-built a multi-application commerce platform', 'With one co-intern: storefront, admin, API, worker and mobile app on one PostgreSQL backend — Sri Anantha Cart, with a live public storefront.'],
    [ico.rocket, `Built and deployed ${sortedProjects.filter((p) => p.links.live && !p.id.includes('anantha')).length} independent apps`, 'AI Resume Ranker, EventPulse AI, TriageFlow AI and SmartStock AI — each with a public demo link.'],
    [ico.spark, 'Exploring retrieval-augmented generation', 'JanMitra AI pairs FastAPI, PostgreSQL and pgvector with LLMs to help citizens find schemes in English, Hindi and Telugu.'],
    [ico.shield, 'Honest engineering', 'My GitHub project READMEs document their own limitations — confidence is not probability, similarity is not suitability.'],
  ];
  return `
<section id="achievements" class="section" aria-labelledby="ach-title"><div class="container">
  ${head('06', 'Highlights', `The record, <em>counted honestly</em>.`, `<p class="lead" data-reveal>Numbers below are derived from the project list — nothing inflated. Certificates and roles are listed exactly as earned.</p>`).replace('<h2 class="h2"', '<h2 id="ach-title" class="h2"')}
  <div class="stats" data-stagger="up">
    ${stats.map(([n, l]) => `<div class="stat"><div class="stat__n" data-count="${n}"><span data-count-out>0</span></div><p class="stat__l">${esc(l)}</p></div>`).join('')}
  </div>
  <div class="highlights" data-stagger="up">
    ${items.map(([i, t, b]) => `<article class="hl spot"><span class="hl__ico">${i}</span><div><h3>${esc(t)}</h3><p>${esc(b)}</p></div></article>`).join('')}
  </div>
  <h3 class="h3" style="margin:3.2rem 0 1.2rem" data-reveal>Certifications &amp; leadership</h3>
  <div class="highlights" data-stagger="up">
    ${credentials.map((c) => `<article class="hl spot"><span class="hl__ico">${ico.award}</span><div><h3>${esc(c.title)}</h3><p>${esc([c.issuer, c.when].filter(Boolean).join(' · '))}</p></div></article>`).join('')}
    ${leadership.map((l) => `<article class="hl spot"><span class="hl__ico">${ico.users}</span><div><h3>${esc(l.title)}</h3><p>${esc([l.org, l.body].filter(Boolean).join(' — '))}</p></div></article>`).join('')}
  </div>
</div></section>`;
}

/* ───────── Contact ───────── */
export function contactSection() {
  const mailRow = contact.email
    ? `<a class="contact__link" href="mailto:${esc(contact.email)}" data-cursor="link"><span><small>Email</small><b>${esc(contact.email)}</b></span>${icons.arrow}</a>`
    : '';
  return `
<section id="contact" class="section contact" aria-labelledby="contact-title">
  <div class="contact__bg" aria-hidden="true"></div>
  <div class="container">
    <span class="eyebrow" data-reveal="fade">07 — <b>Contact</b></span>
    <h2 id="contact-title" class="contact__title" data-split style="margin-top:1.4rem">Have an idea? Let's build something <em>meaningful.</em></h2>
    <div class="contact__grid">
      <div data-reveal>
        <div class="contact__links">
          ${mailRow}
          <a class="contact__link" href="${esc(links.github)}" target="_blank" rel="noopener noreferrer" data-cursor="link"><span><small>GitHub</small><b>gagan76565</b></span>${icons.arrow}</a>
          <a class="contact__link" href="${esc(links.linkedin)}" target="_blank" rel="noopener noreferrer" data-cursor="link"><span><small>LinkedIn</small><b>igagan76565</b></span>${icons.arrow}</a>
          <a class="contact__link" data-resume data-label-ready="Download resume" data-label-missing="Ask for my resume" href="#contact" data-cursor="link"><span><small>Resume</small><b data-resume-label>Download resume</b></span>${icons.download}</a>
        </div>
        <p class="contact__note">A product idea, a collaboration or a question about my work — I’d like to hear it.</p>
      </div>
      <form class="form" id="contact-form" novalidate data-reveal style="--delay:120ms" aria-describedby="form-status">
        <div class="form__row">
          <div class="field"><label for="f-name">Name</label><input id="f-name" name="name" autocomplete="name" placeholder="Your name" required maxlength="80" aria-describedby="e-name"><span class="field__err" id="e-name" role="alert"></span></div>
          <div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required maxlength="120" aria-describedby="e-email"><span class="field__err" id="e-email" role="alert"></span></div>
        </div>
        <div class="field"><label for="f-msg">Message</label><textarea id="f-msg" name="message" placeholder="Tell me about the idea…" required minlength="10" maxlength="2000" aria-describedby="e-msg"></textarea><span class="field__err" id="e-msg" role="alert"></span></div>
        <input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="form__foot">
          <p class="form__status" id="form-status" role="status" aria-live="polite"></p>
          <button class="btn btn--primary" type="submit" data-magnetic data-cursor="link"><span class="mag-inner">Send message ${icons.arrow}</span></button>
        </div>
      </form>
    </div>
  </div>
</section>`;
}

/* ───────── Footer ───────── */
export function footerSection(navItems) {
  return `
<footer class="footer">
  <span class="footer__giant" aria-hidden="true">${esc(site.wordmark)}</span>
  <div class="container">
    <div class="footer__grid">
      <div>
        <p class="footer__brand">${esc(site.shortName)}.</p>
        <p class="footer__role">${esc(site.title)}. Building practical software, one complete product at a time.</p>
      </div>
      <nav aria-label="Footer"><h3>Explore</h3><ul>${navItems.map((n) => `<li><a href="#${n.id}" data-nav="${n.id}">${esc(n.label)}</a></li>`).join('')}</ul></nav>
      <div><h3>Elsewhere</h3><ul>
        <li><a href="${esc(links.github)}" target="_blank" rel="noopener noreferrer">GitHub</a></li>
        <li><a href="${esc(links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        ${contact.email ? `<li><a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a></li>` : ''}
        <li><a data-resume data-label-ready="Resume (PDF)" data-label-missing="Request resume" href="#contact"><span data-resume-label>Resume</span></a></li>
      </ul></div>
    </div>
    <div class="footer__bottom">
      <span>© <span data-year>${new Date().getFullYear()}</span> ${esc(site.name)}. Designed and built by hand.</span>
      <button class="to-top" data-to-top aria-label="Back to top" data-magnetic data-cursor="link">
        <svg class="ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="17" pathLength="100"/></svg>${icons.up}
      </button>
    </div>
  </div>
</footer>`;
}
