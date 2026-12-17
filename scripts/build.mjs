// Zero-dependency production build → ./dist  (static files, ready for Vercel or any static host).
import { cp, mkdir, rm, readFile, writeFile, readdir, stat } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transformHtml, resolveSiteUrl } from './lib/seo.mjs';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const dist = join(root, 'dist');
const siteUrl = resolveSiteUrl();

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(join(root, 'public'), dist, { recursive: true });
await cp(join(root, 'src'), join(dist, 'src'), { recursive: true });

const html = await readFile(join(root, 'index.html'), 'utf8');
await writeFile(join(dist, 'index.html'), transformHtml(html, siteUrl));

// robots.txt + sitemap.xml (absolute URLs need SITE_URL / Vercel's production URL)
const robots = ['User-agent: *', process.env.VERCEL_ENV === 'preview' ? 'Disallow: /' : 'Allow: /', siteUrl ? `Sitemap: ${siteUrl}/sitemap.xml` : '# Set SITE_URL at build time to add the Sitemap line'].join('\n') + '\n';
await writeFile(join(dist, 'robots.txt'), robots);
if (siteUrl) {
  const today = new Date().toISOString().slice(0, 10);
  await writeFile(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>\n`);
} else {
  await rm(join(dist, 'sitemap.xml'), { force: true });
  console.warn('  ! SITE_URL not set → canonical/og:url/sitemap.xml were skipped. Set SITE_URL=https://your-domain before the final build.');
}

async function size(dir) {
  let total = 0;
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    total += e.isDirectory() ? await size(p) : (await stat(p)).size;
  }
  return total;
}
console.log(`  ✓ Built to dist/ (${(await size(dist) / 1024).toFixed(0)} KB total)${siteUrl ? ` for ${siteUrl}` : ''}`);
