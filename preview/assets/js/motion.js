// Motion layer for the liquid glass theme.
// Page cross-fades, card-to-profile morph, quiz slides, glide-in panels with a soft spring stop,
// scroll depth, shrinking header, idle float, smooth jumps, momentum wheel scrolling (mouse wheels only),
// filter reordering, sliding highlights and cursor tilt.
// It only animates what the site already renders; it never changes content, routing or saved data.
// Everything is skipped when the device asks for reduced motion.

const reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');
const fineMQ = matchMedia('(hover: hover) and (pointer: fine)');
const reduced = () => reduceMQ.matches;
const EASE_OUT = 'cubic-bezier(.16,1,.3,1)';

/* ---------- spring easing (CSS linear() curve, cubic fallback) ---------- */
function makeSpring(stiffness, damping) {
  let x = 0, v = 0; const dt = 1 / 240; const pts = [0];
  let t = 0;
  while (t < 3) {
    const a = stiffness * (1 - x) - damping * v;
    v += a * dt; x += v * dt; t += dt;
    if (Math.round(t * 240) % 6 === 0) pts.push(x);
    if (t > 0.3 && Math.abs(1 - x) < 0.001 && Math.abs(v) < 0.01) break;
  }
  pts.push(1);
  const ok = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('animation-timing-function', 'linear(0, 1)');
  return { easing: ok ? `linear(${pts.map(p => +p.toFixed(4)).join(',')})` : EASE_OUT, duration: Math.round(t * 1000) };
}
const SOFT = makeSpring(120, 17);   // slight overshoot, slow settle
const SNAPPY = makeSpring(260, 26); // quick, almost no overshoot

const app = () => document.getElementById('app');
const parseHash = () => {
  const [page = 'home', id = '', section = ''] = location.hash.replace(/^#/, '').split('/');
  return { page: page || 'home', id, section };
};
const questionNumber = () => {
  const m = (app()?.textContent || '').match(/Question\s+(\d+)\s+of\s+\d+/i);
  return m ? +m[1] : null;
};

/* ---------- 1. glide-in panels ---------- */
const REVEAL = '.careerCard,.feature,.map-card,.home-career,.home-step,.hosa-event-card,.news-story,.compare-detail,.profile-summary,.compact-career,.hcl-step,.home-compare,.home-beyond-grid>*,.canonical-section,.news-featured,.compare-chart';
let revealIO = null;
function setupReveal(root) {
  if (reduced()) return;
  revealIO?.disconnect();
  let batch = 0, batchTimer = 0;
  revealIO = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      revealIO.unobserve(e.target);
      const i = Math.min(batch++, 8);
      clearTimeout(batchTimer); batchTimer = setTimeout(() => { batch = 0; }, 120);
      e.target.classList.remove('hcx-pending');
      e.target.animate([{ opacity: 0, transform: 'translateY(42px)' }, { opacity: 1, transform: 'none' }],
        { duration: SOFT.duration, easing: SOFT.easing, delay: i * 60, fill: 'backwards' });
    }
  }, { rootMargin: '0px 0px -6% 0px' });
  root.querySelectorAll(REVEAL).forEach(el => { el.classList.add('hcx-pending'); revealIO.observe(el); });
}

/* ---------- 2. page cross-fade, quiz slide, section fade ---------- */
function enterPage(el, morphing) {
  if (morphing) return;
  el.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 460, easing: EASE_OUT });
}
function slideQuiz(el, forward) {
  const target = el.querySelector('.assessment-question, fieldset, form') || el;
  const dx = forward ? 60 : -60;
  target.animate([{ opacity: 0, transform: `translateX(${dx}px)` }, { opacity: 1, transform: 'none' }], { duration: SNAPPY.duration + 80, easing: SNAPPY.easing });
}
let lastProgress = null;
function springProgress(el) {
  const bar = el.querySelector('progress');
  if (!bar) { lastProgress = null; return; }
  const now = bar.value / (bar.max || 1);
  if (lastProgress !== null && lastProgress !== now && !reduced()) {
    bar.animate([{ clipPath: `inset(0 ${(1 - lastProgress / now) * 100}% 0 0)` }, { clipPath: 'inset(0 0 0 0)' }], { duration: SOFT.duration, easing: SOFT.easing });
  }
  lastProgress = now;
}

/* ---------- 3. card-to-profile morph ---------- */
let morphSource = null;
document.addEventListener('click', e => {
  const link = e.target.closest?.('a[href^="#career-map/"], a[href^="#profile/"]');
  if (!link || reduced()) return;
  const title = link.querySelector('h3, strong, .compact-career-title') || link;
  const emoji = link.querySelector('.career-emoji');
  morphSource = {
    id: decodeURIComponent(link.getAttribute('href').split('/')[1] || ''),
    title: title.getBoundingClientRect(),
    emoji: emoji?.getBoundingClientRect() || null,
    emojiText: emoji?.textContent || '',
    at: performance.now()
  };
}, true);
function runMorph(root, id) {
  const src = morphSource; morphSource = null;
  if (!src || src.id !== id || performance.now() - src.at > 1500) return false;
  const h1 = root.querySelector('h1');
  if (!h1) return false;
  const to = h1.getBoundingClientRect();
  const s = Math.max(0.2, Math.min(1, src.title.height / to.height));
  h1.style.transformOrigin = 'top left';
  h1.animate([{ transform: `translate(${src.title.left - to.left}px, ${src.title.top - to.top}px) scale(${s})` }, { transform: 'none' }],
    { duration: SOFT.duration, easing: SOFT.easing });
  if (src.emoji && src.emojiText) {
    const ghost = document.createElement('span');
    ghost.className = 'hcx-morph-emoji';
    ghost.textContent = src.emojiText;
    ghost.setAttribute('aria-hidden', 'true');
    Object.assign(ghost.style, { left: src.emoji.left + 'px', top: src.emoji.top + 'px', width: src.emoji.width + 'px', height: src.emoji.height + 'px' });
    document.body.append(ghost);
    const tx = to.right + 18 - src.emoji.left, ty = to.top - src.emoji.top;
    ghost.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${tx}px, ${ty}px) scale(1.6)`, opacity: 0 }], { duration: 650, easing: EASE_OUT })
      .finished.finally(() => ghost.remove());
  }
  // everything else on the page rises in after the title
  [...h1.parentElement.children].filter(c => c !== h1).forEach((c, i) =>
    c.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 520, delay: 80 + Math.min(i, 6) * 50, easing: EASE_OUT, fill: 'backwards' }));
  return true;
}

/* ---------- 4. filter reordering (FLIP) ---------- */
const ITEM = 'a.compact-career, .careerCard, .map-card';
const itemKey = el => el.getAttribute('href') || el.querySelector('a[href]')?.getAttribute('href') || el.textContent.trim().slice(0, 60);
let snapshot = null;
function takeSnapshot() {
  if (reduced()) return;
  const map = new Map();
  document.querySelectorAll('#app ' + ITEM.split(', ').join(', #app ')).forEach(el => map.set(itemKey(el), el.getBoundingClientRect()));
  snapshot = { map, at: performance.now() };
}
['click', 'change', 'input', 'keydown'].forEach(t => document.addEventListener(t, e => {
  if (t === 'keydown' && e.key !== 'Enter') return;
  if (e.target.closest?.('#app')) takeSnapshot();
}, true));
function flip(root) {
  const snap = snapshot; snapshot = null;
  if (!snap || performance.now() - snap.at > 1200 || reduced()) return;
  const items = [...root.querySelectorAll(ITEM)];
  if (!items.length || items.length > 160) return;
  let fresh = 0;
  for (const el of items) {
    const before = snap.map.get(itemKey(el));
    const now = el.getBoundingClientRect();
    if (now.bottom < 0 || now.top > innerHeight) continue;
    if (before) {
      const dx = before.left - now.left, dy = before.top - now.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) continue;
      el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: SNAPPY.duration + 120, easing: SNAPPY.easing });
    } else {
      el.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: Math.min(fresh++, 10) * 25, easing: EASE_OUT, fill: 'backwards' });
    }
  }
}

/* ---------- 5. sliding highlight pills ---------- */
const PILLS = [
  { container: '.nav-primary', active: 'button.current', key: 'nav' },
  { container: 'nav[aria-label="Profile sections"]', active: '[aria-current="true"]', key: 'sections' }
];
const pillPos = {};
function updatePills() {
  for (const p of PILLS) {
    const box = document.querySelector(p.container);
    if (!box) continue;
    const active = box.querySelector(p.active);
    let pill = box.querySelector(':scope > .hcx-pill');
    if (!active) { pill?.remove(); continue; }
    box.classList.add('hcx-pill-host');
    const r = { x: active.offsetLeft, y: active.offsetTop, w: active.offsetWidth, h: active.offsetHeight };
    const set = (el, q) => Object.assign(el.style, { transform: `translate(${q.x}px, ${q.y}px)`, width: q.w + 'px', height: q.h + 'px' });
    if (!pill) {
      pill = document.createElement('span');
      pill.className = 'hcx-pill';
      pill.setAttribute('aria-hidden', 'true');
      box.prepend(pill);
      const prev = pillPos[p.key];
      if (prev && !reduced()) { pill.style.transition = 'none'; set(pill, prev); pill.getBoundingClientRect(); pill.style.transition = ''; }
      else { pill.style.transition = 'none'; set(pill, r); pill.getBoundingClientRect(); pill.style.transition = ''; }
    }
    set(pill, r);
    pillPos[p.key] = r;
  }
}
addEventListener('resize', () => requestAnimationFrame(updatePills));

/* ---------- 6. scroll: depth, header, back-to-top ---------- */
const DEPTH = '.home-career,.feature,.hosa-event-card,.news-story,.map-card,.home-compare-guide';
const DEPTH_K = [0.035, 0.065, 0.05];
let depthEls = [];
function collectDepth(root) {
  depthEls = reduced() ? [] : [...root.querySelectorAll(DEPTH)].map((el, i) => ({ el, k: DEPTH_K[i % 3], off: 0 }));
}
let lastY = scrollY, ticking = false;
const topBtn = document.createElement('button');
topBtn.type = 'button';
topBtn.className = 'hcx-top';
topBtn.textContent = '↑ Back to top';
topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reduced() ? 'instant' : 'smooth' });
  (document.querySelector('#app h1') || document.querySelector('.logo'))?.focus?.({ preventScroll: true });
});
function onScroll() {
  ticking = false;
  const y = scrollY;
  const body = document.body;
  if (y > 90 && y > lastY + 2) body.classList.add('hcx-scrolled');
  else if (y < lastY - 6 || y <= 90) body.classList.remove('hcx-scrolled');
  topBtn.classList.toggle('show', y > innerHeight * 1.6);
  lastY = y;
  if (!depthEls.length) return;
  const mid = innerHeight / 2;
  for (const d of depthEls) {
    const r = d.el.getBoundingClientRect();
    const center = r.top - d.off + r.height / 2;
    if (center < -innerHeight || center > innerHeight * 2) continue;
    d.off = Math.max(-26, Math.min(26, -(center - mid) * d.k));
    d.el.style.translate = `0 ${d.off.toFixed(1)}px`;
  }
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

/* ---------- 7. momentum scrolling for mouse wheels (desktop only) ---------- */
let wheel = { target: 0, current: 0, running: false, lastSet: 0 };
function canScrollInside(el, dy) {
  for (let n = el; n && n !== document.body && n !== document.documentElement; n = n.parentElement) {
    if (n.matches?.('select, textarea, [role="listbox"]')) return true;
    const s = getComputedStyle(n);
    if (/(auto|scroll)/.test(s.overflowY) && n.scrollHeight > n.clientHeight + 1) {
      if (dy > 0 ? n.scrollTop + n.clientHeight < n.scrollHeight - 1 : n.scrollTop > 0) return true;
    }
  }
  return false;
}
function wheelLoop() {
  if (Math.abs(scrollY - wheel.lastSet) > 3) { wheel.running = false; return; } // someone else scrolled (keyboard, scrollbar, a link)
  wheel.current += (wheel.target - wheel.current) * 0.11;
  if (Math.abs(wheel.target - wheel.current) < 0.5) wheel.current = wheel.target;
  window.scrollTo({ top: wheel.current, behavior: 'instant' });
  wheel.lastSet = scrollY;
  if (wheel.current !== wheel.target) requestAnimationFrame(wheelLoop); else wheel.running = false;
}
addEventListener('wheel', e => {
  if (reduced() || !fineMQ.matches || e.ctrlKey || e.defaultPrevented) return;
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  const notch = e.deltaMode === 1 || (e.deltaMode === 0 && Math.abs(e.deltaY) >= 50 && Number.isInteger(e.deltaY));
  if (!notch) return; // trackpads keep the browser's own scrolling
  if (canScrollInside(e.target, e.deltaY)) return;
  e.preventDefault();
  if (!wheel.running) { wheel.current = wheel.target = wheel.lastSet = scrollY; }
  const step = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY;
  wheel.target = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, wheel.target + step * 1.1));
  if (!wheel.running) { wheel.running = true; requestAnimationFrame(wheelLoop); }
}, { passive: false });

/* ---------- 8. cursor tilt and glint ---------- */
const TILT = '.careerCard,.home-career,.map-card,.feature,.hosa-event-card,.news-story,.compare-detail';
document.addEventListener('pointermove', e => {
  if (reduced() || e.pointerType !== 'mouse') return;
  const card = e.target.closest?.(TILT);
  if (!card || !card.closest('#app')) return;
  const r = card.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
  card.classList.add('hcx-tilt');
  card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
  card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
  card.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 5).toFixed(2)}deg) rotateY(${((px - 0.5) * 7).toFixed(2)}deg) translateY(-3px)`;
}, { passive: true });
document.addEventListener('pointerout', e => {
  const card = e.target.closest?.(TILT);
  if (!card || card.contains(e.relatedTarget)) return;
  const from = card.style.transform;
  card.style.transform = '';
  card.classList.remove('hcx-tilt');
  if (from && !reduced()) card.animate([{ transform: from }, { transform: 'none' }], { duration: SOFT.duration, easing: SOFT.easing });
}, { passive: true });

/* ---------- wiring: react to each render of #app ---------- */
let last = parseHash();
let lastQ = null;
function afterRender() {
  const root = app();
  if (!root) return;
  const now = parseHash();
  const q = questionNumber();
  const pageChanged = now.page !== last.page || now.id !== last.id;
  const sectionChanged = !pageChanged && now.section !== last.section;
  if (!reduced()) {
    if (q !== null && lastQ !== null && q !== lastQ && (now.page === last.page)) slideQuiz(root, q > lastQ);
    else if (pageChanged) {
      const morphed = (now.page === 'career-map' || now.page === 'profile') && now.id ? runMorph(root, decodeURIComponent(now.id)) : false;
      enterPage(root, morphed);
      setupReveal(root);
    } else if (sectionChanged) {
      const article = root.querySelector('.canonical-active') || root.querySelector('article');
      article?.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: EASE_OUT });
    } else flip(root);
  }
  if (pageChanged) morphSource = null;
  springProgress(root);
  collectDepth(root);
  requestAnimationFrame(() => { updatePills(); onScroll(); });
  last = now; lastQ = q;
}

function lockHeader() {
  const top = document.querySelector('.top');
  if (!top || reduced() || document.body.classList.contains('hcx-scrolled')) return;
  top.classList.remove('hcx-top-fixed');
  top.style.setProperty('--hcx-top-h', top.offsetHeight + 'px');
  top.classList.add('hcx-top-fixed');
}
addEventListener('resize', () => requestAnimationFrame(lockHeader));

function start() {
  const root = app();
  if (!root) return;
  lockHeader();
  document.body.append(topBtn);
  new MutationObserver(afterRender).observe(root, { childList: true });
  // header nav is outside #app; its highlight follows the route
  new MutationObserver(() => requestAnimationFrame(updatePills)).observe(document.querySelector('.nav-primary') || document.body, { attributes: true, subtree: true, attributeFilter: ['class'] });
  lastQ = questionNumber();
  setupReveal(root);
  collectDepth(root);
  requestAnimationFrame(() => { updatePills(); onScroll(); });
  if (!reduced()) root.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: EASE_OUT });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
