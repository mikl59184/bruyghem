// Jeu jouable hors ligne. Changer VERSION à chaque mise à jour.
const VERSION = 'bruyghem-1.5';
const FICHIERS = ['./', 'index.html', 'data.js', 'game.js', 'musique.js', 'installer.js', 'manifest.json', 'icones/icone-192.png', 'icones/icone-180.png',
  ...['titre', 'carte', 'place', 'archives', 'ruelle', 'quai', 'beffroi', 'place-flou', 'archives-flou', 'ruelle-flou', 'quai-flou', 'beffroi-flou', 'aug-sourire', 'aug-pensive', 'aug-surprise', 'aug-inquiete', 'bas-joyeux', 'bas-inquiet', 'bas-concentre', 'boulangere', 'bourgmestre', 'archiviste', 'batelier', 'porteur'].map(n => `img/${n}.webp`)];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('bruyghem-') && n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return;
  const police = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname); if (u.origin !== location.origin && !police) return;
  const garde = x => { if (x && (x.ok || x.type === 'opaque')) { const c = x.clone(); e.waitUntil(caches.open(VERSION).then(k => k.put(r, c))); } return x; };
  // Images et polices : cache d'abord. Le reste : réseau d'abord, pour recevoir les mises à jour.
  e.respondWith(police || /\/(img|icones)\//.test(u.pathname)
    ? caches.match(r).then(x => x || fetch(r).then(garde))
    : fetch(r).then(garde).catch(() => caches.match(r, { ignoreSearch: true }).then(x => x || caches.match('./'))));
});
