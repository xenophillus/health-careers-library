// Non-blocking public notice. No storage, student-state changes,
// focus changes, or administrative controls. All operator text is plain text.
const controllers = new WeakMap();
const ID = 'maintenance-notice';

function boundary(value) {
 if (value === null || value === undefined || value === '') return null;
 if (typeof value !== 'string') return NaN;
 const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?(Z|[+-]\d{2}:\d{2})$/.exec(value);
 if (!match) return NaN;
 const [, year, month, day, hour, minute, second = '0', , zone] = match;
 const days = new Date(Date.UTC(Number(year), Number(month), 0)).getUTCDate();
 if (+year < 1000 || +month < 1 || +month > 12 || +day < 1 || +day > days || +hour > 23 || +minute > 59 || +second > 59) return NaN;
 if (zone !== 'Z') {
  const zh = Number(zone.slice(1, 3)), zm = Number(zone.slice(4));
  if (zh > 14 || zm > 59 || (zh === 14 && zm !== 0)) return NaN;
 }
 return Date.parse(value);
}

export function validateMaintenanceNotice(config) {
 if (!config || typeof config !== 'object' || typeof config.enabled !== 'boolean') return null;
 if (typeof config.title !== 'string' || !config.title.trim() || config.title.length > 160) return null;
 if (typeof config.message !== 'string' || !config.message.trim() || config.message.length > 2000) return null;
 const start = boundary(config.startAt), end = boundary(config.endAt);
 if (Number.isNaN(start) || Number.isNaN(end) || (start !== null && end !== null && end <= start)) return null;
 return {enabled: config.enabled, title: config.title.trim(), message: config.message.trim(), start, end};
}

export function maintenanceNoticeActive(config, now = Date.now()) {
 const valid = validateMaintenanceNotice(config);
 return !!(valid && valid.enabled && Number.isFinite(now) && (valid.start === null || now >= valid.start) && (valid.end === null || now < valid.end));
}

// Call after <body> exists, outside the route-rendered #app container.
// A second call updates the same controller rather than adding another banner.
export function startMaintenanceNotice(config, options = {}) {
 const doc = options.document ?? globalThis.document;
 if (!doc?.body) return null;
 const existing = controllers.get(doc);
 if (existing) { existing.update(config); return existing; }
 const now = options.now ?? Date.now;
 const schedule = options.setTimeout ?? globalThis.setTimeout;
 const cancel = options.clearTimeout ?? globalThis.clearTimeout;
 let current = config, timer = null, disposed = false;
 const banner = doc.createElement('aside');
 banner.id = ID;
 banner.className = 'maintenance-notice';
 banner.hidden = true;
 banner.setAttribute('role', 'status');
 banner.setAttribute('aria-live', 'polite');
 banner.setAttribute('aria-atomic', 'true');
 const content = doc.createElement('div');
 content.className = 'wrap';
 const title = doc.createElement('strong');
 const message = doc.createElement('p');
 content.append(title, message);
 banner.append(content);
 doc.body.insertBefore(banner, doc.body.firstChild);

 function refresh() {
  if (disposed) return;
  if (timer !== null) cancel(timer);
  timer = null;
  const valid = validateMaintenanceNotice(current), time = now();
  const active = maintenanceNoticeActive(current, time);
  const nextTitle = active ? valid.title : '', nextMessage = active ? valid.message : '';
  // Do not repeatedly mutate a live region or reannounce an unchanged message.
  if (title.textContent !== nextTitle) title.textContent = nextTitle;
  if (message.textContent !== nextMessage) message.textContent = nextMessage;
  banner.hidden = !active;
  if (!valid?.enabled || !Number.isFinite(time) || (valid.end !== null && time >= valid.end)) return;
  const boundaries = [valid.start, valid.end].filter(value => value !== null && value > time);
  // Exact boundary when possible; periodic checks tolerate wall-clock changes.
  const delay = Math.min(60000, ...boundaries.map(value => value - time));
  timer = schedule(refresh, delay);
 }
 function onVisibility() { if (doc.visibilityState !== 'hidden') refresh(); }
 const controller = {
  update(next) { if (!disposed) { current = next; refresh(); } },
  refresh,
  destroy() {
   if (disposed) return;
   disposed = true;
   if (timer !== null) cancel(timer);
   doc.removeEventListener('visibilitychange', onVisibility);
   banner.remove();
   controllers.delete(doc);
  }
 };
 controllers.set(doc, controller);
 doc.addEventListener('visibilitychange', onVisibility);
 refresh();
 return controller;
}

const pollers = new WeakMap();
// Same-origin, public JSON only. No control panel, persistence, or new credentials.
// Loaded tabs check every minute and when visible. Tabs predating this code
// cannot receive notices until reloaded. A source edit still needs deployment.
export function watchMaintenanceNotice(options = {}) {
 const doc = options.document ?? globalThis.document;
 if (!doc?.body) return null;
 if (pollers.has(doc)) return pollers.get(doc);
 const origin = options.origin ?? globalThis.location?.origin;
 const url = new URL(options.url ?? '../../maintenance-notice.json', import.meta.url);
 if (url.origin !== origin || !['http:', 'https:'].includes(url.protocol)) return null;
 const request = options.fetch ?? globalThis.fetch;
 const schedule = options.setTimeout ?? globalThis.setTimeout;
 const cancel = options.clearTimeout ?? globalThis.clearTimeout;
 const notice = startMaintenanceNotice(null, options);
 let stopped = false, pending = false, timer = null, abort = null;
 async function poll() {
  if (stopped || pending) return;
  if (timer !== null) cancel(timer);
  timer = null;
  pending = true;
  abort = new AbortController();
  const timeout = schedule(() => abort?.abort(), 10000);
  try {
   const response = await request(url.href, {cache:'no-store', redirect:'error', credentials:'same-origin', signal:abort.signal});
   if (!response.ok) throw new Error('Notice unavailable');
   const text = await response.text();
   if (text.length > 16384) throw new Error('Notice too large');
   const config = JSON.parse(text);
   if (!stopped) notice.update(validateMaintenanceNotice(config) ? config : null);
  } catch {
   // A failed/invalid fetch hides the announcement rather than showing stale text.
   if (!stopped) notice.update(null);
  } finally {
   cancel(timeout);
   abort = null;
   pending = false;
   if (!stopped) timer = schedule(poll, 60000);
  }
 }
 function onVisibility() { if (doc.visibilityState !== 'hidden') void poll(); }
 const controller = {
  refresh: poll,
  ready: null,
  destroy() {
   stopped = true;
   if (timer !== null) cancel(timer);
   abort?.abort();
   doc.removeEventListener('visibilitychange', onVisibility);
   notice.destroy();
   pollers.delete(doc);
  }
 };
 pollers.set(doc, controller);
 doc.addEventListener('visibilitychange', onVisibility);
 controller.ready = poll();
 return controller;
}
