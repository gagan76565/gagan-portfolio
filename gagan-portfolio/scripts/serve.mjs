// Zero-dependency static server for development and for previewing the production build.
//   npm run dev       → serves index.html + src/ + public/ (SEO block injected live)
//   npm run preview   → serves the built ./dist
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transformHtml } from './lib/seo.mjs';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const preview = process.argv[2] === 'dist';
const port = Number(process.env.PORT) || (preview ? 4173 : 5173);

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon',
};

/** Candidate files for a URL path, in priority order. */
function candidates(pathname) {
  if (preview) return [join(root, 'dist', pathname)];
  if (pathname.startsWith('/src/')) return [join(root, pathname)];
  return [join(root, 'public', pathname)];
}

async function tryRead(file, base) {
  const safe = normalize(file);
  if (!safe.startsWith(base + sep) && safe !== base) return null;
  try {
    const s = await stat(safe);
    if (s.isDirectory()) return null;
    return { body: await readFile(safe), file: safe };
  } catch { return null; }
}

createServer(async (req, res) => {
  const url = new URL(req.url || '/', 'http://localhost');
  let pathname = decodeURIComponent(url.pathname);
  const send = (code, body, type = 'text/plain; charset=utf-8') => {
    res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' });
    res.end(body);
  };
  try {
    if (pathname === '/' || pathname === '/index.html') {
      const file = preview ? join(root, 'dist', 'index.html') : join(root, 'index.html');
      const html = await readFile(file, 'utf8');
      return send(200, preview ? html : transformHtml(html), MIME['.html']);
    }
    const base = preview ? join(root, 'dist') : root;
    for (const c of candidates(pathname)) {
      const hit = await tryRead(c, base);
      if (hit) return send(200, hit.body, MIME[extname(hit.file).toLowerCase()] || 'application/octet-stream');
    }
    return send(404, 'Not found');
  } catch (e) {
    return send(500, String(e));
  }
}).listen(port, () => console.log(`\n  ${preview ? 'Preview' : 'Dev'} server → http://localhost:${port}\n`));
