// Liquid glass theme helper.
// 1. Adds the fixed background layer and the SVG lens filters used by liquid-glass.css.
// 2. Picks a background for the current page: heartbeat on Home, map lines on Find My Match,
//    career words in the Career Library, and the pathway's motif mix on career profiles.
// 3. On phones, adds a Menu button that shows and hides the main navigation.
// It never changes the site's content, routing or saved data.

const LENS = [
  ['hcx-lens-card', './assets/images/glass/lens-card.png', 0.35],
  ['hcx-lens-pill', './assets/images/glass/lens-pill.png', 0.6]
];
const PATHWAYS = [
  ['Therapeutic', 'therapeutic'],
  ['Diagnostic', 'diagnostic'],
  ['Informatics', 'informatics'],
  ['Support', 'support'],
  ['Biotechnology', 'biotech']
];

function addLayers() {
  if (!document.getElementById('hcx-bg')) {
    const bg = document.createElement('div');
    bg.id = 'hcx-bg';
    bg.setAttribute('aria-hidden', 'true');
    document.body.prepend(bg);
  }
  if (!document.getElementById('hcx-filters')) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.id = 'hcx-filters';
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.style.position = 'absolute';
    for (const [id, href, scale] of LENS) {
      const filter = document.createElementNS(ns, 'filter');
      filter.id = id;
      for (const [k, v] of Object.entries({ x: '0', y: '0', width: '1', height: '1', filterUnits: 'objectBoundingBox', primitiveUnits: 'objectBoundingBox', 'color-interpolation-filters': 'sRGB' })) filter.setAttribute(k, v);
      const img = document.createElementNS(ns, 'feImage');
      for (const [k, v] of Object.entries({ href, x: '0', y: '0', width: '1', height: '1', preserveAspectRatio: 'none', result: 'map' })) img.setAttribute(k, v);
      const disp = document.createElementNS(ns, 'feDisplacementMap');
      for (const [k, v] of Object.entries({ in: 'SourceGraphic', in2: 'map', scale: String(scale), xChannelSelector: 'R', yChannelSelector: 'G' })) disp.setAttribute(k, v);
      filter.append(img, disp);
      svg.append(filter);
    }
    document.body.append(svg);
  }
}

function pathwayFromProfile(app) {
  const profile = app.querySelector('.canonical-profile, .profile, .full-career-profile, .specialty-profile, .sonographer-profile');
  if (!profile) return null;
  const text = (profile.querySelector('h1 + p, .profile-pathway, .tag') || profile).textContent || '';
  for (const [word, key] of PATHWAYS) if (text.includes(word)) return key;
  return 'therapeutic';
}

function pickBackground() {
  const app = document.getElementById('app');
  if (!app) return;
  const [page, id] = (location.hash.replace(/^#/, '') || 'home').split('/');
  let bg = 'calm';
  if (page === 'home' || page === '') bg = 'home';
  else if (page === 'assessment') bg = 'match';
  else if ((page === 'career-map' || page === 'library') && !id) bg = 'library';
  const path = pathwayFromProfile(app);
  if (path && (id || page === 'profile')) bg = path;
  if (document.body.dataset.hcxBg !== bg) document.body.dataset.hcxBg = bg;
}

// Phones: fold the seven nav buttons behind one Menu button so the page starts with content.
function addMenuToggle() {
  const top = document.querySelector('.top');
  const nav = top && top.querySelector('.nav');
  if (!nav || top.querySelector('.nav-toggle')) return;
  nav.id = nav.id || 'main-nav';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'nav-toggle';
  btn.setAttribute('aria-controls', nav.id);
  btn.setAttribute('aria-expanded', 'false');
  btn.textContent = 'Menu';
  const setOpen = (open) => {
    top.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Close' : 'Menu';
  };
  btn.addEventListener('click', () => setOpen(!top.classList.contains('nav-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('button')) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && top.classList.contains('nav-open')) { setOpen(false); btn.focus(); }
  });
  nav.before(btn);
}

function start() {
  addLayers();
  addMenuToggle();
  pickBackground();
  window.addEventListener('hashchange', () => requestAnimationFrame(pickBackground));
  const app = document.getElementById('app');
  if (app) new MutationObserver(() => pickBackground()).observe(app, { childList: true });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
else start();
