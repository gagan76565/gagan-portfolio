// @ts-check
import { resume } from '../data/site.js';
import { $$, hasAsset } from '../utils/dom.js';
import { scrollToId } from '../animations/scroll.js';

/**
 * Resume buttons switch themselves on only if the PDF really exists
 * (HEAD request + PDF content-type). Until then they say "Resume on request"
 * and take the visitor to the contact section — no dead download links.
 */
export async function initResume() {
  let ok = false;
  const known = hasAsset('resume');
  if (known !== null) ok = known;
  else try {
    const res = await fetch(resume.file, { method: 'HEAD', cache: 'no-cache' });
    ok = res.ok && (res.headers.get('content-type') || '').includes('pdf');
  } catch { ok = false; }

  $$('[data-resume]').forEach((a) => {
    const label = a.querySelector('[data-resume-label]');
    if (ok) {
      a.setAttribute('href', resume.file);
      a.setAttribute('download', resume.downloadName);
      a.removeAttribute('aria-disabled');
      a.removeAttribute('data-nav');
      a.dataset.resumeState = 'ready';
      if (label) label.textContent = a.dataset.labelReady || 'Download resume';
    } else {
      a.setAttribute('href', '#contact');
      a.dataset.nav = 'contact';
      a.dataset.resumeState = 'missing';
      a.setAttribute('title', 'My resume is available on request — get in touch below');
      if (label) label.textContent = a.dataset.labelMissing || 'Request resume';
    }
  });
  void scrollToId;
}
