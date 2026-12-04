/* アプリの外側（画面の部品）だけをキャッシュする。データ(API)は毎回ネットから取る。 */
var CACHE = 'futari-v30';
var SHELL = ['./', 'index.html', 'css/base.css', 'css/themes/std.css', 'css/themes/retro.css', 'css/themes/cherry.css', 'css/themes/ribbon.css', 'css/swipe.css', 'css/themes/puni.css', 'css/themes/pop.css', 'css/themes/cool.css', 'app.js', 'icon.svg', 'icon-192.png', 'icon-512.png', 'icon-180.png', 'vendor/maplibre-gl.css', 'vendor/maplibre-gl.js'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return; // 地図タイル・API・フォントはそのままネットへ
  e.respondWith(
    fetch(req).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); });
      return res;
    }).catch(function () { return caches.match(req).then(function (m) { return m || caches.match('index.html'); }); })
  );
});

/* プッシュ通知（Apps Script → 中継 → ここ） */
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'ふたりのいきたい', {
    body: d.body || '新しいおしらせがあるよ', icon: 'icon-192.png', badge: 'icon-192.png', data: { url: d.url || './' }
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) if ('focus' in cs[i]) return cs[i].focus();
    return self.clients.openWindow(url);
  }));
});
