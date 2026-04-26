/* figuretools.com service worker
 * Strategy:
 *   - Precache app shell + top tools at install
 *   - Navigation requests: network-first, fallback to cached page, fallback to /offline/
 *   - Static assets (css/js/fonts/images): stale-while-revalidate
 *   - Cross-origin: pass through (no caching)
 * Bump VERSION on any change to force cache refresh.
 */
const VERSION = 'ft-v3-2026-04-26';
const SHELL_CACHE = 'ft-shell-' + VERSION;
const PAGES_CACHE = 'ft-pages-' + VERSION;
const ASSETS_CACHE = 'ft-assets-' + VERSION;

const SHELL_ASSETS = [
  '/',
  '/offline/',
  '/manifest.json',
  '/favicon.svg',
  '/icon-192.png',
  '/icon-512.png',
  '/icon-512-maskable.png',
  '/apple-touch-icon-180.png',
  '/og-default.png',
  '/css/global.css',
  '/css/home.css',
  '/css/directory.css',
  '/fonts/anton-regular.woff2'
];

/* Top ~20 tools to precache (broad category coverage + likely-popular slugs) */
const TOP_TOOLS = [
  '/finance/emi-calculator/',
  '/finance/sip-calculator/',
  '/finance/income-tax-calculator/',
  '/finance/gst-calculator/',
  '/finance/salary-calculator/',
  '/finance/fd-calculator/',
  '/finance/ppf-calculator/',
  '/health/bmi-calculator/',
  '/health/calorie-calculator/',
  '/health/bmr-calculator/',
  '/math/percentage-calculator/',
  '/math/scientific-calculator/',
  '/datetime/age-calculator/',
  '/datetime/date-difference-calculator/',
  '/datetime/unix-timestamp-converter/',
  '/converters/length-converter/',
  '/converters/weight-converter/',
  '/converters/temperature-converter/',
  '/business/profit-margin-calculator/',
  '/utility/tip-calculator/'
];

const PRECACHE = SHELL_ASSETS.concat(TOP_TOOLS);

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then(function (cache) {
        // Use individual adds so a single 404 doesn't abort the whole install.
        return Promise.all(PRECACHE.map(function (url) {
          return cache.add(new Request(url, { cache: 'reload' })).catch(function () {});
        }));
      })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  var keep = [SHELL_CACHE, PAGES_CACHE, ASSETS_CACHE];
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (keep.indexOf(k) === -1) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('message', function (event) {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

function isHTMLRequest(request) {
  if (request.mode === 'navigate') return true;
  var accept = request.headers.get('accept') || '';
  return accept.indexOf('text/html') !== -1;
}

function isStaticAsset(url) {
  return /\.(css|js|woff2?|ttf|otf|png|svg|jpg|jpeg|gif|webp|ico|json)$/i.test(url.pathname);
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;

  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // skip cross-origin

  /* HTML navigations: network-first → cache → /offline/ */
  if (isHTMLRequest(request)) {
    event.respondWith(
      fetch(request)
        .then(function (response) {
          if (response && response.ok) {
            var copy = response.clone();
            caches.open(PAGES_CACHE).then(function (cache) { cache.put(request, copy); });
          }
          return response;
        })
        .catch(function () {
          return caches.match(request).then(function (cached) {
            return cached || caches.match('/offline/');
          });
        })
    );
    return;
  }

  /* Static assets: stale-while-revalidate */
  if (isStaticAsset(url)) {
    event.respondWith(
      caches.open(ASSETS_CACHE).then(function (cache) {
        return cache.match(request).then(function (cached) {
          var network = fetch(request).then(function (response) {
            if (response && response.ok) cache.put(request, response.clone());
            return response;
          }).catch(function () { return cached; });
          return cached || network;
        });
      })
    );
  }
});
