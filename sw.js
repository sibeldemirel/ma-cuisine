// Ma cuisine : fonctionne hors ligne après la première visite.
// Le modèle de l'IA du téléphone est mis en cache par WebLLM lui-même : on ne le touche pas ici.
const CACHE = 'ma-cuisine-v3';
const SHELL = ['./', './index.html', './recipes.json', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
const EXTRA = ['fonts.googleapis.com', 'fonts.gstatic.com', 'esm.run', 'cdn.jsdelivr.net'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const mine = url.origin === self.location.origin;
  if (!mine && !EXTRA.includes(url.hostname)) return; // Gemini, modèles IA : pas de cache ici
  // Réseau d'abord (pour les mises à jour), cache si hors ligne.
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok || res.type === 'opaque') {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match(e.request).then(r => r || (mine ? caches.match('./index.html') : undefined)))
  );
});
