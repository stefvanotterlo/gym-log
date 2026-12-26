// Maakt de app offline bruikbaar. Verhoog VERSION bij elke wijziging:
// dan wordt de hele app in één keer vernieuwd en lopen bestanden nooit door elkaar.
const VERSION = 26;
const CACHE = `gym-log-v${VERSION}`;
const FILES = [
  './', 'index.html', 'style.css', 'app.js', 'data.js', 'advice.js', 'recipes.js', 'charts.js', 'timer.js', 'art.js', 'body.js', 'coach.js', 'manifest.webmanifest',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('gym-log-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.open(CACHE)
      .then((c) => c.match(e.request, { ignoreSearch: true }))
      .then((hit) => hit || fetch(e.request))
  );
});
