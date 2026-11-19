// @ts-check
import { contact, links } from '../data/site.js';
import { $, $$ } from '../utils/dom.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** @param {string} name @param {string} email @param {string} message */
function validate(name, email, message) {
  /** @type {Record<string, string>} */
  const errs = {};
  if (name.trim().length < 2) errs.name = 'Please enter your name.';
  if (!email.trim()) errs.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(email.trim())) errs.email = 'That email address doesn’t look right.';
  if (message.trim().length < 10) errs.message = 'Please write at least a sentence (10+ characters).';
  return errs;
}

/**
 * Honest contact form. It never claims a message was sent unless it was:
 *  - endpoint configured  → real POST; success/failure shown from the actual response
 *  - email configured     → opens the visitor's mail app with the message prefilled (says exactly that)
 *  - neither              → says so and points to LinkedIn / GitHub
 */
export function initContactForm() {
  const form = /** @type {HTMLFormElement|null} */ ($('#contact-form'));
  if (!form) return;
  const status = $('#form-status');
  const btn = /** @type {HTMLButtonElement} */ ($('button[type=submit]', form));
  /** @param {string} msg @param {'ok'|'warn'|'err'|''} tone */
  const say = (msg, tone) => {
    if (!status) return;
    status.textContent = msg;
    status.dataset.tone = tone;
  };
  /** @param {Record<string,string>} errs */
  const paint = (errs) => {
    ['name', 'email', 'message'].forEach((k) => {
      const field = form.elements.namedItem(k);
      if (!(field instanceof HTMLElement)) return;
      const wrap = field.closest('.field');
      const err = wrap?.querySelector('.field__err');
      wrap?.setAttribute('data-invalid', String(Boolean(errs[k])));
      field.setAttribute('aria-invalid', String(Boolean(errs[k])));
      if (err) err.textContent = errs[k] || '';
    });
  };

  // validate on blur, clear on input
  $$('input:not(.hp), textarea', form).forEach((f) => {
    f.addEventListener('blur', () => {
      const d = new FormData(form);
      const errs = validate(String(d.get('name')), String(d.get('email')), String(d.get('message')));
      const k = /** @type {HTMLInputElement} */ (f).name;
      if (/** @type {HTMLInputElement} */ (f).value) paint({ [k]: errs[k] || '' });
    });
    f.addEventListener('input', () => {
      const wrap = f.closest('.field');
      if (wrap?.getAttribute('data-invalid') === 'true') {
        wrap.setAttribute('data-invalid', 'false');
        const e = wrap.querySelector('.field__err');
        if (e) e.textContent = '';
      }
    });
  });

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const d = new FormData(form);
    if (String(d.get('website'))) return; // honeypot: silently drop bots
    const name = String(d.get('name')).trim();
    const email = String(d.get('email')).trim();
    const message = String(d.get('message')).trim();
    const errs = validate(name, email, message);
    paint(errs);
    if (Object.keys(errs).length) {
      say('Please fix the highlighted fields.', 'err');
      /** @type {HTMLElement|null} */ (form.querySelector('[aria-invalid="true"]'))?.focus();
      return;
    }

    if (contact.endpoint) {
      btn.disabled = true;
      say('Sending…', '');
      try {
        const res = await fetch(contact.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, message }),
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        say('Thanks — your message was delivered. I’ll reply by email.', 'ok');
      } catch {
        say('The message could not be sent right now. Please try again, or reach me on LinkedIn.', 'err');
      } finally {
        btn.disabled = false;
      }
      return;
    }

    if (contact.email) {
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      say('Opening your email app with the message ready to send. (Nothing has been sent yet.)', 'warn');
      location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      return;
    }

    say(`Direct email isn’t set up on this site yet, so nothing was sent. Please message me on LinkedIn or GitHub instead.`, 'warn');
    void links;
  });
}

export function initFooter() {
  $$('[data-year]').forEach((y) => (y.textContent = String(new Date().getFullYear())));
  $('[data-to-top]')?.addEventListener('click', async () => {
    const { scrollToId } = await import('../animations/scroll.js');
    scrollToId('home');
  });
}
