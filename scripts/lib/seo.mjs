// Generates the SEO <head> block from src/data/site.js, so metadata never drifts from the content.
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, links, portrait, resume } from '../../src/data/site.js';

const PUBLIC = resolve(fileURLToPath(new URL('../../public', import.meta.url)));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export const TITLE = `${site.name} — ${site.title}`;
export const DESCRIPTION =
  'I. Gagan builds commerce systems and practical AI tools. Explore Sri Anantha Cart, TalentLens, TriageFlow AI and hands-on project demos.';

/** Resolve the public site URL: explicit SITE_URL wins, then Vercel's production URL, else none. */
export function resolveSiteUrl(env = process.env) {
  const raw = env.SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : '');
  return raw.replace(/\/+$/, '');
}

export function seoBlock(siteUrl) {
  const abs = (p) => (siteUrl ? `${siteUrl}${p}` : p);
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: site.title,
    description: DESCRIPTION,
    sameAs: [links.github, links.linkedin],
    knowsAbout: ['Full-stack development', 'Artificial intelligence', 'Retrieval-augmented generation', 'FastAPI', 'React', 'PostgreSQL'],
    ...(siteUrl ? { url: siteUrl } : {}),
  };
  return [
    `<title>${esc(TITLE)}</title>`,
    `<meta name="description" content="${esc(DESCRIPTION)}">`,
    `<meta name="author" content="${esc(site.name)}">`,
    `<meta name="robots" content="${process.env.VERCEL_ENV === 'preview' ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}">`,
    siteUrl ? `<link rel="canonical" href="${esc(siteUrl)}/">` : '<!-- canonical: set SITE_URL at build time -->',
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${esc(site.name)}">`,
    `<meta property="og:title" content="${esc(TITLE)}">`,
    `<meta property="og:description" content="${esc(DESCRIPTION)}">`,
    siteUrl ? `<meta property="og:url" content="${esc(siteUrl)}/">` : '',
    `<meta property="og:image" content="${esc(abs('/og-image.png'))}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="I.Gagan — Full-Stack Developer & AI Engineer">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(TITLE)}">`,
    `<meta name="twitter:description" content="${esc(DESCRIPTION)}">`,
    `<meta name="twitter:image" content="${esc(abs('/og-image.png'))}">`,
    `<script type="application/ld+json">${JSON.stringify(person)}</script>`,
  ].filter(Boolean).join('\n  ');
}

/** Which optional assets exist in public/ — lets the client skip requests that would 404. */
export function assetsMeta() {
  const has = (url) => existsSync(join(PUBLIC, url.replace(/^\//, '')));
  const found = [
    has(portrait.cutout) && 'cutout',
    has(portrait.plate) && 'plate',
    has(portrait.photo) && 'photo',
    has(resume.file) && 'resume',
  ].filter(Boolean);
  return `<meta name="ig-assets" content="${found.join(',')}">`;
}

export function transformHtml(html, siteUrl = resolveSiteUrl()) {
  return html.replace('<!--@seo-->', seoBlock(siteUrl) + '\n  ' + assetsMeta());
}
