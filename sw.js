/* Doc Fit service worker */
const BUILD = 'b1797608515';
const CACHE = 'docfit-' + BUILD;
const ASSETS = ['./', './.surge/base.json', './.well-known/assetlinks.json', './admin.html', './export.html', './favicon-180.png', './favicon-32.png', './icons/apple-touch-icon.png', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './index.html', './js/anatomy.js', './js/app-auth.js', './js/app-body.js', './js/app-boot.js', './js/app-builder.js', './js/app-core.js', './js/app-custom.js', './js/app-food.js', './js/app-home.js', './js/app-library.js', './js/app-log.js', './js/app-meals.js', './js/app-myprogram.js', './js/app-notify.js', './js/app-photo.js', './js/app-prefs.js', './js/app-profile.js', './js/app-programs.js', './js/app-sync.js', './js/app-workout.js', './js/config.js', './js/data.js', './js/diet2.js', './js/ex-figure.js', './js/ex-photos.js', './js/ex1.js', './js/ex2.js', './js/ex3.js', './js/foods-db.js', './js/nutrition.js', './js/program-gen.js', './js/program-norm.js', './js/programs.js', './js/science.js', './js/week-view.js', './manifest.webmanifest', './privacy.html', './styles.css', './sw.js', './terms.html'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (e) => {
  if (e.data === 'skipWaiting') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // صفحات: من الشبكة الأول عشان التحديثات توصل علطول، ولو مفيش نت نرجع للكاش
  if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('index.html')) {
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  // كل الملفات: من الشبكة الأول (عشان أي تحديث يوصل فورًا)، ولو مفيش نت نرجع للكاش
  e.respondWith(
    fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(req))
  );
});
