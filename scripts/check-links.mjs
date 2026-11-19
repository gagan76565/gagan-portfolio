// Verifies every external URL in the config actually responds. Run locally (needs internet): npm run check:links
import { links } from '../src/data/site.js';
import { projects } from '../src/data/projects.js';

const urls = new Set([links.github, links.linkedin]);
projects.forEach((p) => [p.links.github, p.links.live].forEach((u) => u && urls.add(u)));
let bad = 0;
for (const u of urls) {
  try {
    const r = await fetch(u, { method: 'GET', redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 link-check' }, signal: AbortSignal.timeout(20000) });
    const ok = r.status < 400;
    console.log(`${ok ? '✓' : '✗'} ${r.status} ${u}`);
    if (!ok) bad++;
  } catch (e) { console.log(`✗ ERR ${u} (${e.cause?.code || e.message})`); bad++; }
}
console.log(bad ? `\n${bad} link(s) need attention (LinkedIn often returns 999 to scripts — open it by hand).` : '\nAll links respond.');
process.exit(0);
