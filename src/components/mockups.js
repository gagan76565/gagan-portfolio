// @ts-check
/**
 * Illustrative UI mockups drawn in HTML/CSS.
 * These are NOT screenshots of the real applications and are labelled as such
 * in the UI. Swap any of them for a real screenshot by setting `screenshot`
 * on a project in data/projects.js (see components/projects.js → visualFor()).
 */

const sk = (w = 60, cls = '') => `<i class="sk ${cls}" style="width:${w}%"></i>`;

/* ───────── Sri Anantha Cart ecosystem ───────── */
export function storefrontMock() {
  const prods = [0, 1, 2, 3, 4, 5].map(
    (i) => `<div class="m-prod"><span class="m-prod__img" style="--k:${i}"></span>${sk(80)}${sk(45, 'sk--dim')}<b class="m-add">Add</b></div>`,
  ).join('');
  return `<div class="win mock mock--store"><div class="win__bar"><i></i><i></i><i></i><span class="win__url">storefront</span></div>
  <div class="win__body"><div class="m-store">
    <div class="m-store__nav"><b class="m-logo">SAC</b><span class="m-search">Search pooja items</span><span class="m-pin">Set delivery PIN</span><span class="m-cart"></span></div>
    <div class="m-hero"><div>${sk(70, 'sk--hi')}${sk(48, 'sk--hi')}<b class="m-btn">Shop now</b></div><span class="m-hero__art"></span></div>
    <div class="m-cats"><span>Pooja Kits</span><span>Agarbatti</span><span>Flowers</span><span>Diyas</span></div>
    <div class="m-grid">${prods}</div>
  </div></div></div>`;
}

export function adminMock() {
  const rows = [
    ['New', 'new'], ['Packed', 'pack'], ['Out for delivery', 'out'], ['Delivered', 'done'],
  ].map(([s, c]) => `<div class="m-row"><span class="m-av"></span>${sk(34)}${sk(18, 'sk--dim')}<b class="m-pill m-pill--${c}">${s}</b></div>`).join('');
  return `<div class="win mock mock--admin"><div class="win__bar"><i></i><i></i><i></i><span class="win__url">admin dashboard</span></div>
  <div class="win__body"><div class="m-admin">
    <aside><b class="m-logo">SAC</b><span class="on">Orders</span><span>Catalogue</span><span>Inventory</span><span>Delivery</span><span>Returns</span></aside>
    <section><div class="m-stats">${[0, 1, 2].map(() => `<div class="m-stat">${sk(40, 'sk--dim')}<b class="m-bar-sk"></b></div>`).join('')}</div>
    <div class="m-table">${rows}</div></section>
  </div></div></div>`;
}

export function phoneMock() {
  return `<div class="phone mock mock--phone"><div class="m-app">
    <div class="m-app__top">${sk(40, 'sk--hi')}<span class="m-search">Search</span></div>
    <div class="m-app__cats"><span class="on"></span><span></span><span></span><span></span></div>
    <div class="m-app__grid">${[0, 1, 2, 3].map((i) => `<div class="m-prod"><span class="m-prod__img" style="--k:${i + 2}"></span>${sk(80)}${sk(40, 'sk--dim')}</div>`).join('')}</div>
    <div class="m-app__tabs"><i class="on"></i><i></i><i></i><i></i></div>
  </div></div>`;
}

export function architectureMock() {
  const node = (x, y, w, h, t, s, cls = '') =>
    `<g class="an ${cls}" transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="12"/><text x="${w / 2}" y="${h / 2 - (s ? 3 : -4)}" text-anchor="middle">${t}</text>${s ? `<text class="sub" x="${w / 2}" y="${h / 2 + 14}" text-anchor="middle">${s}</text>` : ''}</g>`;
  return `<div class="win mock mock--arch"><div class="win__bar"><i></i><i></i><i></i><span class="win__url">system architecture</span></div>
  <div class="win__body"><svg viewBox="0 0 640 380" role="img" aria-label="Architecture: customer storefront, admin dashboard and React Native app connect to a backend API, which uses PostgreSQL, a background worker, authentication and Razorpay payments.">
    <defs><linearGradient id="archG" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="640" y2="0"><stop offset="0" stop-color="#2fd6ec"/><stop offset="1" stop-color="#9a78ff"/></linearGradient></defs>
    <g class="links" fill="none" stroke="url(#archG)" stroke-width="1.5">
      <path d="M110 74 C110 130 280 120 300 160"/><path d="M320 74 L320 160"/><path d="M530 74 C530 130 360 120 340 160"/>
      <path d="M320 220 L320 262"/><path d="M270 205 C200 205 150 230 120 262"/><path d="M370 205 C440 205 490 230 520 262"/>
      <path d="M392 190 C470 180 540 190 560 190" class="dash"/>
    </g>
    ${node(30, 20, 160, 54, 'Customer storefront', 'React / Next.js')}
    ${node(240, 20, 160, 54, 'Admin dashboard', 'React / Next.js')}
    ${node(450, 20, 160, 54, 'Mobile app', 'React Native')}
    ${node(230, 160, 180, 60, 'Backend API', 'auth · orders · delivery', 'hub')}
    ${node(30, 262, 180, 54, 'Background worker', 'async jobs')}
    ${node(240, 262, 160, 54, 'PostgreSQL', 'Supabase', 'db')}
    ${node(430, 262, 180, 54, 'Razorpay', 'payments')}
    ${node(470, 160, 140, 60, 'Auth', 'Google · OTP')}
  </svg></div></div>`;
}

/* ───────── Other projects ───────── */
function rankingMock() {
  const row = (n, w, tags) => `<div class="m-rank"><b class="m-no">${n}</b><span class="m-av"></span><div class="m-rank__mid">${sk(46)}<span class="m-meter"><u style="--w:${w}%"></u></span></div><span class="m-tags">${tags.map((t) => `<em>${t}</em>`).join('')}</span></div>`;
  return `<div class="win mock mock--rank"><div class="win__bar"><i></i><i></i><i></i><span class="win__url">screening</span></div>
  <div class="win__body"><div class="m-rank-wrap">
    <div class="m-jd"><b>Job description</b>${sk(90)}${sk(76)}${sk(58)}<span class="m-btn">Rank resumes</span></div>
    <div class="m-rank-list">${row(1, 92, ['python', 'flask'])}${row(2, 78, ['sql', 'api'])}${row(3, 61, ['python'])}${row(4, 44, ['api'])}</div>
  </div></div></div>`;
}

function sentimentMock() {
  return `<div class="mock mock--sent"><svg viewBox="0 0 520 150" class="m-wave" aria-hidden="true"><defs><linearGradient id="wv" x1="0" x2="1"><stop offset="0" stop-color="#2fd6ec"/><stop offset=".5" stop-color="#5b82ff"/><stop offset="1" stop-color="#9a78ff"/></linearGradient></defs>
    <path d="M0 80 C40 20 80 20 120 80 S200 140 240 80 S320 20 360 80 S440 140 520 70" fill="none" stroke="url(#wv)" stroke-width="2.5"/>
    <path d="M0 90 C40 40 80 40 120 90 S200 130 240 90 S320 40 360 90 S440 130 520 84" fill="none" stroke="url(#wv)" stroke-width="1.2" opacity=".5"/></svg>
    <div class="m-sent"><div><b>Positive highlights</b>${sk(88)}${sk(64)}</div><div><b>Recurring complaints</b>${sk(80)}${sk(52)}</div><div><b>Overall sentiment</b><span class="m-meter"><u style="--w:72%"></u></span>${sk(40, 'sk--dim')}</div></div></div>`;
}

function chatMock() {
  return `<div class="mock mock--chat"><div class="m-chat">
    <div class="m-langs"><span class="on">EN</span><span>हिं</span><span>తె</span></div>
    <div class="m-bub m-bub--u">${sk(80, 'sk--hi')}${sk(50, 'sk--hi')}</div>
    <div class="m-bub m-bub--a">${sk(92)}${sk(74)}${sk(40, 'sk--dim')}</div>
    <div class="m-schemes"><span><b></b>${sk(70)}${sk(40, 'sk--dim')}</span><span><b></b>${sk(60)}${sk(46, 'sk--dim')}</span></div>
  </div></div>`;
}

function ticketsMock() {
  const r = (u, c, t) => `<div class="m-tk"><i class="m-urg m-urg--${u}"></i>${sk(46)}<em>${c}</em><span class="m-tm">${t}</span></div>`;
  return `<div class="win mock mock--tk"><div class="win__bar"><i></i><i></i><i></i><span class="win__url">tickets</span></div><div class="win__body"><div class="m-tks">
    ${r('c', 'Billing', 'Finance')}${r('h', 'Bug', 'Engineering')}${r('m', 'Account', 'Support')}${r('l', 'Feature', 'Product')}
  </div></div></div>`;
}

function inventoryMock() {
  const bars = [62, 80, 48, 90, 36, 70, 54].map((h, i) => `<u style="--h:${h}%;--i:${i}"></u>`).join('');
  return `<div class="win mock mock--inv"><div class="win__bar"><i></i><i></i><i></i><span class="win__url">inventory</span></div><div class="win__body"><div class="m-inv">
    <div class="m-inv__chart">${bars}<svg viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true"><path d="M0 18 C 20 24, 30 12, 48 26 S 80 40, 100 36" fill="none" stroke="var(--amber)" stroke-width="1.4" vector-effect="non-scaling-stroke" stroke-dasharray="3 3"/></svg></div>
    <div class="m-inv__side"><span class="m-pill m-pill--out">Reorder soon</span>${sk(80)}${sk(55, 'sk--dim')}${sk(66)}</div>
  </div></div></div>`;
}

function calmMock() {
  return `<div class="mock mock--calm"><div class="m-calm"><span class="m-orb"></span><div class="m-moods"><i></i><i></i><i></i><i></i><i></i></div><div class="m-note">${sk(86)}${sk(60)}${sk(34, 'sk--dim')}</div></div></div>`;
}

const REGISTRY = {
  ecosystem: storefrontMock,
  ranking: rankingMock,
  sentiment: sentimentMock,
  chat: chatMock,
  tickets: ticketsMock,
  inventory: inventoryMock,
  calm: calmMock,
};

/** @param {string} kind */
export function mockup(kind) {
  const fn = /** @type {Record<string, () => string>} */ (REGISTRY)[kind];
  return fn ? fn() : '';
}
