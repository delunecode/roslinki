/* Półka – service worker: działanie offline i przypomnienia w tle */
const VERSION = 'polka-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/badge-96.png'];
const FONTS = 'polka-fonts';
const DATA = 'polka-data';

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => ![VERSION, FONTS, DATA].includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // czcionki Google: z pamięci, w tle odświeżane
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(async (c) => {
      const hit = await c.match(req);
      const net = fetch(req).then((r) => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  if (url.pathname.includes('__due.json') || url.pathname.includes('__last.json')) return;
  // strona: najpierw sieć (żeby od razu widzieć nowe wersje), bez sieci z pamięci
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((r) => { const copy = r.clone(); caches.open(VERSION).then((c) => c.put('./index.html', copy)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});

const pad = (n) => String(n).padStart(2, '0');
const isoL = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const plural = (n, a, b, c) => n === 1 ? a : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? b : c;

async function checkPlants(force) {
  const c = await caches.open(DATA);
  const r = await c.match('./__due.json');
  if (!r) return;
  const j = await r.json();
  const now = new Date();
  const [h, m] = String(j.time || '09:00').split(':').map(Number);
  if (!force && now.getHours() * 60 + now.getMinutes() < (h || 0) * 60 + (m || 0)) return;
  const t = isoL(now);
  const lr = await c.match('./__last.json');
  const last = lr ? (await lr.json()).d : '';
  if (!force && last === t) return;
  // rośliny z terminem dziś albo po terminie; przypomina codziennie, dopóki nie zostaną podlane
  const due = (j.plants || []).filter((p) => p.d && p.d <= t);
  if (!due.length) return;
  const title = due.length === 1 ? `Czas podlać: ${due[0].n}` : `Czas podlać ${due.length} ${plural(due.length, 'roślinę', 'rośliny', 'roślin')}`;
  await self.registration.showNotification(title, {
    body: due.length === 1 ? 'Sprawdź ziemię i podlej, jeśli jest sucha.' : due.map((p) => p.n).join(', '),
    icon: './icons/icon-192.png',
    badge: './icons/badge-96.png',
    tag: 'polka-due',
    renotify: true,
    lang: 'pl',
  });
  await c.put('./__last.json', new Response(JSON.stringify({ d: t }), { headers: { 'Content-Type': 'application/json' } }));
}

self.addEventListener('periodicsync', (e) => {
  if (e.tag === 'polka-check') e.waitUntil(checkPlants(false));
});

self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'check') e.waitUntil(checkPlants(!!e.data.force));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const w of list) if ('focus' in w) return w.focus();
    return self.clients.openWindow('./');
  }));
});
