// @ts-check
import { navItems } from './data/site.js';
import { $ } from './utils/dom.js';
import { navMarkup, initNav } from './components/nav.js';
import { heroSection } from './sections/hero.js';
import {
  aboutSection, skillsSection, journeySection, educationSection,
  achievementsSection, contactSection, footerSection,
} from './sections/content.js';
import { projectsSection } from './sections/projects.js';
import { initTheme } from './components/theme.js';
import { initResume } from './components/resume.js';
import { initCursor } from './components/cursor.js';
import { initMagnetic, initTilt, initSpotlight, initButtonGlow } from './components/interactions.js';
import { initHero } from './components/hero.js';
import { initHello } from './components/hello.js';
import { initSkills, initFocusList } from './components/skills.js';
import { initEcosystem, initProjectModal } from './components/projects.js';
import { initTimeline } from './components/timeline.js';
import { initContactForm, initFooter } from './components/contact.js';
import { runPreloader } from './components/preloader.js';
import { initReveal } from './animations/reveal.js';
import { initScrollProgress, scrollToId } from './animations/scroll.js';

function render() {
  const app = $('#app');
  if (!app) throw new Error('#app missing');
  app.innerHTML = `
    ${navMarkup()}
    <main id="main">
      ${heroSection()}
      ${aboutSection()}
      ${skillsSection()}
      ${projectsSection()}
      ${journeySection()}
      ${educationSection()}
      ${achievementsSection()}
      ${contactSection()}
    </main>
    ${footerSection(navItems)}`;
}

function boot() {
  render();
  initTheme();
  initNav();
  initScrollProgress();
  initReveal();
  initSkills();
  initFocusList();
  initEcosystem();
  initProjectModal();
  initTimeline();
  initContactForm();
  initFooter();
  initResume();
  // pointer-driven effects (all no-ops on touch / reduced motion)
  initCursor();
  initMagnetic();
  initTilt();
  initSpotlight();
  initButtonGlow();

  const heroReady = initHero();
  initHello();
  runPreloader([heroReady]).then(() => {
    // deep links: #projects, #project-<id>, …
    const h = location.hash.slice(1);
    if (h) setTimeout(() => scrollToId(h.startsWith('project-') ? 'projects' : h, false), 600);
  });
}

try {
  boot();
} catch (err) {
  // never leave a visitor staring at the curtain if something fails
  console.error(err);
  document.getElementById('preloader')?.classList.add('is-gone');
  document.documentElement.classList.add('is-ready');
}
