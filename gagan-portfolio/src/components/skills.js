// @ts-check
import { skillGroups, projectsUsing } from '../data/skills.js';
import { $, $$, esc } from '../utils/dom.js';

/** Interactive skill categories: arrow-key tabs, staggered tiles, "used in" counts from the project list. */
export function initSkills() {
  const tabs = $$('.skills__tab');
  const panel = $('#skills-panel');
  const tiles = $('[data-tiles]');
  const blurb = $('[data-blurb]');
  if (!tabs.length || !panel || !tiles || !blurb) return;

  /** @param {string} id */
  const show = (id) => {
    const g = skillGroups.find((x) => x.id === id) ?? skillGroups[0];
    tabs.forEach((t) => {
      const on = t.dataset.group === g.id;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', `tab-${g.id}`);
    blurb.textContent = g.blurb;
    tiles.innerHTML = g.items
      .map((it, i) => {
        const used = projectsUsing(it.match);
        const line = used.length
          ? `<span class="tile__use">Used in <b>${used.length} project${used.length > 1 ? 's' : ''}</b><br>${esc(used.slice(0, 2).join(', '))}${used.length > 2 ? ` +${used.length - 2}` : ''}</span>`
          : '';
        return `<div class="tile spot" style="--i:${i}" tabindex="0" ${used.length ? `title="${esc(used.join(', '))}"` : ''}><span class="tile__ico" aria-hidden="true">${esc(it.short)}</span><span class="tile__name">${esc(it.name)}</span>${line}</div>`;
      })
      .join('');
  };

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t.dataset.group || ''));
    t.addEventListener('keydown', (e) => {
      const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
      if (!dir) return;
      e.preventDefault();
      const n = tabs[(i + dir + tabs.length) % tabs.length];
      n.focus();
      show(n.dataset.group || '');
    });
  });
  show(skillGroups[0].id);
}

/** About-section accordion. */
export function initFocusList() {
  const items = $$('.focus');
  items.forEach((it) => {
    const btn = $('.focus__btn', it);
    btn?.addEventListener('click', () => {
      const open = !it.classList.contains('is-open');
      items.forEach((o) => {
        o.classList.remove('is-open');
        $('.focus__btn', o)?.setAttribute('aria-expanded', 'false');
      });
      if (open) {
        it.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}
