'use strict';
/* ふたりのいきたい front end. 合言葉(token)とAPIのURLは、最初に開いたリンクの # から端末に保存する。 */

var TAGS = {
  want:  { label: 'いきたい',    pin: 'var(--pin-want)', fill: 'var(--want)', icon: 'heart' },
  went:  { label: '2人でいった', pin: 'var(--pin-went)', fill: 'var(--went)', icon: 'check' },
  again: { label: 'またいきたい', pin: 'var(--pin-again)', fill: 'var(--again)', icon: 'star' }
};
var HEART_PATH = 'M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.8-8 11-8 11z';
var SOURCES = [
  ['tabelog.com', '食べログ'],
  ['gnavi.co.jp', 'ぐるなび'],
  ['hotpepper.jp', 'ホットペッパー'],
  ['retty.me', 'Retty'],
  ['hitosara.com', 'ヒトサラ'],
  ['ikyu.com', '一休.com'],
  ['ozmall.co.jp', 'OZmall'],
  ['tripadvisor.jp', 'トリップアドバイザー'],
  ['tripadvisor.com', 'トリップアドバイザー'],
  ['instagram.com', 'Instagram'],
  ['x.com', 'X'],
  ['twitter.com', 'X'],
  ['t.co', 'X'],
  ['tiktok.com', 'TikTok'],
  ['youtube.com', 'YouTube'],
  ['youtu.be', 'YouTube'],
  ['threads.net', 'Threads'],
  ['threads.com', 'Threads'],
  ['facebook.com', 'Facebook'],
  ['fb.com', 'Facebook'],
  ['fb.me', 'Facebook'],
  ['pinterest.com', 'Pinterest'],
  ['pin.it', 'Pinterest'],
  ['note.com', 'note'],
  ['line.me', 'LINE'],
  ['lin.ee', 'LINE'],
  ['maps.app.goo.gl', 'Googleマップ'],
  ['share.google', 'Google'],
  ['goo.gl', 'Googleマップ'],
  ['g.co', 'Googleマップ'],
  ['google.com', 'Googleマップ'],
  ['google.co.jp', 'Googleマップ'],
  ['maps.apple.com', 'Appleマップ'],
  ['map.yahoo.co.jp', 'Yahoo!マップ'],
  ['loco.yahoo.co.jp', 'Yahoo!マップ'],
  ['rurubu.jp', 'るるぶ'],
  ['jalan.net', 'じゃらん'],
  ['co-trip.jp', 'ことりっぷ'],
  ['asoview.com', 'アソビュー'],
  ['travel.rakuten.co.jp', '楽天トラベル'],
  ['navitime.co.jp', 'NAVITIME']
];

var STYLE_URL = 'https://tiles.openfreemap.org/styles/positron';
var RASTER_STYLE = { version: 8, sources: { gsi: { type: 'raster', tiles: ['https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png'], tileSize: 256, maxzoom: 18, attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html">地理院タイル</a>' } }, layers: [{ id: 'gsi', type: 'raster', source: 'gsi', paint: { 'raster-saturation': -0.6, 'raster-contrast': -0.3, 'raster-brightness-min': 0.25 } }] };
var PALETTES = {
  std:    { land: '#FFF1F4', landuse: '#FFE9EF', water: '#CFE7F7', green: '#D8F1DC', building: '#FFDDE6', road: '#FFFFFF', casing: '#FFC6D6', rail: '#F2B5C8', border: '#EDBBCB', text: '#8A5A66', halo: '#FFF8FA' },
  retro:  { land: '#FFFFFF', landuse: '#FFD9E3', water: '#CFE5F5', green: '#CDEBD3', building: '#FFC9D8', road: '#FFFFFF', casing: '#F2A9BF', rail: '#F2A9BF', border: '#E7B3C3', text: '#6B5A7A', halo: '#FFFFFF' },
  ribbon: { land: '#FFF9F6', landuse: '#FFE4EA', water: '#D3E6F7', green: '#E6F0DA', building: '#FFD3DC', road: '#FFFFFF', casing: '#F0A3B5', rail: '#F0A3B5', border: '#EBB5C1', text: '#8A3E50', halo: '#FFF9F6' },
  cherry: { land: '#FFFDF8', landuse: '#FFE0E6', water: '#CFE3F5', green: '#D5EDD8', building: '#FFD0D8', road: '#FFFFFF', casing: '#F1A6B8', rail: '#F1A6B8', border: '#EDBBC6', text: '#8A5563', halo: '#FFFDF8' },
  puni:   { land: '#FFFFFF', landuse: '#E6E3FA', water: '#CFE0FA', green: '#D3F0E0', building: '#DCD8F7', road: '#FFFFFF', casing: '#B6B0EE', rail: '#B6B0EE', border: '#C9C4F2', text: '#6A6592', halo: '#FFFFFF' },
  pop:    { land: '#FFFFFF', landuse: '#E9F7F8', water: '#CDEAFB', green: '#D3F0E0', building: '#D6F0F2', road: '#FFFFFF', casing: '#9FD8DB', rail: '#9FD8DB', border: '#B5E3E5', text: '#4F7480', halo: '#FFFFFF' },
  cool:   { land: '#FFFFFF', landuse: '#EAF1FD', water: '#CDEAFB', green: '#D3F0E0', building: '#DCE6FA', road: '#FFFFFF', casing: '#A9BDF0', rail: '#A9BDF0', border: '#BCCBF3', text: '#4A5C99', halo: '#FFFFFF' }
};
var CUTE = { land: '#FFF1F4', landuse: '#FFE9EF', water: '#CFE7F7', green: '#D8F1DC', building: '#FFDDE6', road: '#FFFFFF', casing: '#FFC6D6', rail: '#F2B5C8', border: '#EDBBCB', text: '#8A5A66', halo: '#FFF8FA' };

var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }

/* ---------- state ---------- */
var S = {
  token: '', api: '', me: 'w', names: { w: 'はるか', k: 'かれ' },
  places: [], sel: null, genre: '', filter: 'all', onlyMutual: false, near: false, pos: null,
  view: 'map', firstListRender: true, firstPins: true, pulse: {}, pinPulse: null
};
var other = function () { return S.me === 'w' ? 'k' : 'w'; };

/* ---------- api ---------- */
function call(action, data) {
  if (S.api === 'mock') return mockCall(action, data || {});
  S.lastErr = '';
  var body = JSON.stringify(Object.assign({ token: S.token, action: action }, data || {}));
  return fetch(S.api, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body, redirect: 'follow' })
    .then(function (r) { S.lastStatus = r.status; return r.text(); })
    .then(function (t) {
      try { return JSON.parse(t); } catch (e) { S.lastErr = 'JSONではない応答(' + S.lastStatus + ')'; throw new Error('nojson'); }
    })
    .catch(function (e) { if (!S.lastErr) S.lastErr = '通信できず'; throw e; });
}
function ng(msg) { return msg + '（' + (S.api ? '…' + S.api.slice(-4) + ' ' : '') + (S.lastErr || '') + '）'; }

/* ---------- boot ---------- */
function boot() {
  var h = new URLSearchParams(location.hash.slice(1)), q = new URLSearchParams(location.search);
  var t = h.get('t') || q.get('t'), api = h.get('api') || q.get('api');
  S.pendingAdd = h.get('add') || q.get('add') || '';
  if (t && api) {
    lsSet('fl.t', t); lsSet('fl.api', api);
    // ホーム画面に追加したときも合言葉が残るよう、アドレスの ? のほうに入れておく
    history.replaceState(null, '', location.pathname + '?t=' + encodeURIComponent(t) + '&api=' + encodeURIComponent(api));
  } else if (lsGet('fl.t') && lsGet('fl.api')) {
    history.replaceState(null, '', location.pathname + '?t=' + encodeURIComponent(lsGet('fl.t')) + '&api=' + encodeURIComponent(lsGet('fl.api')));
  }
  S.token = lsGet('fl.t') || ''; S.api = lsGet('fl.api') || '';
  if (!S.token || !S.api) { $('#gate').hidden = false; return; }

  var cached = lsGet('fl.cache');
  if (cached) { try { var c = JSON.parse(cached); S.places = c.places || []; S.me = c.me || 'w'; S.names = c.names || S.names; } catch (e) {} }
  $('#app').hidden = false;
  loadTheme(); initMap(); bind(); renderAll();
  refresh(true).then(runPendingAdd);
  setInterval(function () { if (!document.hidden) refresh(false); }, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) refresh(false); });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});
}

var refreshing = false;
function refresh(first) {
  if (refreshing) return Promise.resolve();
  refreshing = true;
  return call('list').then(function (r) {
    refreshing = false;
    if (!r.ok) {
      if (r.error === 'unauthorized') { lsDel('fl.t'); lsDel('fl.api'); $('#app').hidden = true; $('#gate').hidden = false; return; }
      throw new Error(r.error);
    }
    S.me = r.me; S.names = r.names; S.places = r.places; S.inbox = r.inbox || []; S.inboxNew = r.inboxNew || 0; S.push = r.push || { ready: false }; S.trash = r.trash || [];
    lsSet('fl.cache', JSON.stringify({ places: S.places, me: S.me, names: S.names }));
    renderAll();
    if (first) fitAll();
  }).catch(function () {
    refreshing = false;
    if (first) toast(ng('つながらなかったよ。あとでもう一度ためしてね'));
  });
}

/* ---------- icons ---------- */
function heartSvg(on, size) {
  return '<svg viewBox="0 0 24 24" width="' + (size || 28) + '" height="' + (size || 28) + '" aria-hidden="true"><path d="' + HEART_PATH + '" style="fill:' + (on ? 'var(--heart)' : '#FFFFFF') + ';stroke:' + (on ? 'var(--ink)' : 'var(--muted)') + '" stroke-width="2.2" stroke-linejoin="round"/></svg>';
}
function tagIcon(tag, size) {
  var s = size || 22, st = 'fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';
  var inner = TAGS[tag].icon === 'heart'
    ? '<path d="M12 21.5s-6.8-6.4-6.8-11.4a6.8 6.8 0 0 1 13.6 0c0 5-6.8 11.4-6.8 11.4zM12 7.6a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z" fill="currentColor" fill-rule="evenodd" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>'
    : TAGS[tag].icon === 'check'
      ? '<path d="M5 12.5l4.5 4.5L19 7.5" ' + st + '/>'
      : '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.7 1-5.9-4.3-4.1 5.9-.8z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>';
  return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" aria-hidden="true">' + inner + '</svg>';
}
function avatarSvg(who) {
  return who === 'w'
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="6" fill="#FFF" stroke="#4A2630" stroke-width="2"/><path d="M12 7C9 3 6 5 7 7s5 0 5 0zm0 0c3-4 6-2 5 0s-5 0-5 0z" fill="#FF7DA3" stroke="#4A2630" stroke-width="1.8" stroke-linejoin="round"/><circle cx="10" cy="13" r="1" fill="#4A2630"/><circle cx="14" cy="13" r="1" fill="#4A2630"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="14" r="6" fill="#FFF" stroke="#4A2630" stroke-width="2"/><path d="M12 8V5M12 5c-3-2-5 0-5 1.5C9 7 12 5 12 5zm0 0c3-2 5 0 5 1.5C15 7 12 5 12 5z" fill="#7FCB93" stroke="#4A2630" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><circle cx="10" cy="14" r="1" fill="#4A2630"/><circle cx="14" cy="14" r="1" fill="#4A2630"/></svg>';
}
function avatar(who) { return '<span class="avatar ' + who + '">' + avatarSvg(who) + '</span>'; }

/* ---------- map ---------- */
var map, markers = {}, meMarker;
var curTheme = 'std';
function setupFallback(m) {
  var ok = false, fell = false;
  m.on('styledata', function () { try { if (m.getStyle() && m.getStyle().layers.length) ok = true; } catch (e) {} });
  m.on('error', function () { if (!ok && !fell) { fell = true; m.setStyle(RASTER_STYLE); } });
  m.on('load', function () { applyCute(m); });
}
function applyCute(m) {
  var st; try { st = m.getStyle(); } catch (e) { return; }
  if (!st || !st.layers) return;
  var P = PALETTES[curTheme] || PALETTES.std;
  st.layers.forEach(function (ly) {
    var id = ly.id.toLowerCase(), t = ly.type;
    var paint = function (k, v) { try { m.setPaintProperty(ly.id, k, v); } catch (e) {} };
    try {
      if (t === 'background') paint('background-color', P.land);
      else if (t === 'fill') {
        if (/water/.test(id)) paint('fill-color', P.water);
        else if (/park|grass|wood|forest|green|garden|golf|meadow|cemetery|pitch|recreation|scrub|farm|landcover/.test(id)) paint('fill-color', P.green);
        else if (/building/.test(id)) paint('fill-color', P.building);
        else paint('fill-color', P.landuse);
        paint('fill-outline-color', 'rgba(0,0,0,0)');
      } else if (t === 'fill-extrusion') paint('fill-extrusion-color', P.building);
      else if (t === 'line') {
        if (/water|river|stream|canal/.test(id)) paint('line-color', P.water);
        else if (/rail|transit|subway/.test(id)) paint('line-color', P.rail);
        else if (/boundary|admin/.test(id)) paint('line-color', P.border);
        else if (/casing/.test(id)) paint('line-color', P.casing);
        else if (/road|street|highway|bridge|tunnel|motorway|trunk|primary|secondary|tertiary|path|service|link|minor|major/.test(id)) paint('line-color', P.road);
      } else if (t === 'symbol') {
        paint('text-color', P.text); paint('text-halo-color', P.halo); paint('text-halo-width', 1.6);
        paint('icon-opacity', 0.55);
        if (m.getLayoutProperty(ly.id, 'text-field') != null) {
          m.setLayoutProperty(ly.id, 'text-field', ['coalesce', ['get', 'name:ja'], ['get', 'name:nonlatin'], ['get', 'name']]);
        }
      }
    } catch (e) {}
  });
}
function initMap() {
  map = new maplibregl.Map({ container: 'map', style: STYLE_URL, center: [139.67, 35.6595], zoom: 13, attributionControl: { compact: true }, dragRotate: false, pitchWithRotate: false });
  map.touchZoomRotate.disableRotation();
  setupFallback(map);
  map.on('click', function () { select(null); });
}
var PIN_D = 'M20 45C20 45 4 30 4 18a16 16 0 0 1 32 0c0 12-16 27-16 27z';
var PIN_PUNI = 'M20 46C20 46 3 33 3 19a17 17 0 0 1 34 0c0 14-17 27-17 27z';
function starPts(cx, cy, R) {
  var r = R * .46, out = [];
  for (var i = 0; i < 10; i++) {
    var a = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? r : R;
    out.push((cx + Math.cos(a) * k).toFixed(1) + ',' + (cy + Math.sin(a) * k).toFixed(1));
  }
  return out.join(' ');
}
/* ピンの中の目印：いきたい=まる／2人でいった=✓／またいきたい=★。テーマごとに線の角や太さを変える */
function pinMark(theme, tag, cx, cy, disc) {
  var ink = 'stroke:var(--ink)';
  if (tag !== 'went' && tag !== 'again') return '';
  var sharp = theme === 'retro', soft = theme === 'puni', bold = theme === 'pop' || theme === 'cool';
  var cap = sharp ? 'square' : 'round', join = sharp ? 'miter' : 'round';
  var sw = bold ? 3.2 : (soft ? 2.4 : 2.8);
  var out = '<circle cx="' + cx + '" cy="' + cy + '" r="' + disc + '" fill="#fff"' + (sharp || bold ? ' style="' + ink + '" stroke-width="2"' : '') + '/>';
  if (tag === 'went') {
    out += '<path d="M' + (cx - 3.6) + ' ' + (cy + .2) + 'L' + (cx - .9) + ' ' + (cy + 2.9) + 'L' + (cx + 3.8) + ' ' + (cy - 2.8) + '" fill="none" style="' + ink + '" stroke-width="' + sw + '" stroke-linecap="' + cap + '" stroke-linejoin="' + join + '"/>';
  } else {
    out += '<polygon points="' + starPts(cx, cy + .5, disc * .72) + '" style="fill:var(--ink);' + ink + '" stroke-width="1.4" stroke-linejoin="' + join + '"/>';
  }
  return out;
}
function pinShape(theme, fill, mutual, tag) {
  var f = 'style="fill:' + fill + ';stroke:var(--ink)"';
  var heart = function (x, y, k) { return '<g class="hh"><path d="' + HEART_PATH + '" transform="translate(' + x + ' ' + y + ') scale(' + k + ')" fill="#fff"/></g>'; };
  if (theme === 'cherry') {
    return '<g transform="translate(6 7)"><path d="M14 14C14 8 18 4 24 2" stroke="#6FB27C" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M24 2c4-3 9-1 10 2-4 3-9 2-10-2z" fill="#6FB27C" style="stroke:var(--ink)" stroke-width="2" stroke-linejoin="round"/>' +
      '<circle cx="14" cy="26" r="13" fill="#fff"/><circle cx="14" cy="26" r="11.5" ' + f + ' stroke-width="2.5"/>' +
      (mutual ? heart(5.6, 17.6, .7) : (pinMark(theme, tag, 14, 26, 6.6) || '<circle cx="9.5" cy="21.5" r="2.6" fill="#fff" opacity=".85"/>')) + '</g>';
  }
  var d = theme === 'puni' ? PIN_PUNI : PIN_D;
  var dot = function (stroke) { return '<circle cx="20" cy="18" r="5.5" fill="#fff"' + (stroke ? ' style="stroke:var(--ink)" stroke-width="2"' : '') + '/>'; };
  var center = mutual ? heart(9.6, 6.6, .85) : (pinMark(theme, tag, 20, 18, 7.4) || null);
  if (theme === 'ribbon') {
    var bowp = '<g transform="translate(20 4) scale(.42) translate(-30 -19)" fill="none" stroke-linejoin="round"><path d="M30 19C21 3 4 -2 2.5 9C1.5 18 17 27 30 19" style="stroke:var(--ink)" stroke-width="9" stroke-linecap="round"/><path d="M30 19C39 3 56 -2 57.5 9C58.5 18 43 27 30 19" style="stroke:var(--ink)" stroke-width="9" stroke-linecap="round"/><path d="M30 19C21 3 4 -2 2.5 9C1.5 18 17 27 30 19" stroke="#FFE3E8" stroke-width="5"/><path d="M30 19C39 3 56 -2 57.5 9C58.5 18 43 27 30 19" stroke="#FFE3E8" stroke-width="5"/><rect x="26.5" y="14.5" width="7" height="10" rx="3" fill="#FFE3E8" style="stroke:var(--ink)" stroke-width="2.6"/></g>';
    return '<path d="' + d + '" fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><path d="' + d + '" ' + f + ' stroke-width="2.5" stroke-linejoin="round"/>' + (center || dot(false)) + bowp;
  }
  if (theme === 'retro') {
    return '<path d="' + d + '" fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><path d="' + d + '" ' + f + ' stroke-width="2.5" stroke-linejoin="round"/>' + (center || dot(true));
  }
  if (theme === 'puni') {
    return '<path d="' + d + '" fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><path d="' + d + '" ' + f + ' stroke-width="2.5" stroke-linejoin="round"/>' +
      (center || dot(false)) + '<ellipse cx="11.5" cy="12" rx="2.6" ry="4" transform="rotate(35 11.5 12)" fill="#fff" opacity=".75"/>';
  }
  if (theme === 'pop') {
    return '<path d="' + d + '" transform="translate(3 3)" fill="rgba(15,76,92,.28)"/><path d="' + d + '" ' + f + ' stroke-width="3" stroke-linejoin="round"/>' + (center || dot(false));
  }
  if (theme === 'cool') {
    return '<path d="' + d + '" transform="translate(3 3)" style="fill:var(--ink)"/><path d="' + d + '" ' + f + ' stroke-width="2.5" stroke-linejoin="round"/>' + (center || dot(false));
  }
  return '<path d="' + d + '" ' + f + ' stroke-width="2.5" stroke-linejoin="round"/>' + (center || dot(false));
}
function pinHtml(p, sel, i, still, fresh) {
  var t = TAGS[p.tag];
  return '<div class="pin' + (sel ? ' sel' : '') + (p.mutual ? ' mut' : '') + (fresh ? ' fresh' : '') + '" style="' + (still ? 'animation:none;' : '--i:' + i) + '">' +
    '<svg viewBox="0 0 40 48" aria-hidden="true">' + pinShape(curTheme, t.pin, p.mutual, p.tag) + '</svg></div>';
}
function genreOk(p) { return !S.genre || p.genre === S.genre; }
function genrePills(cur, attr) {
  return GENRES.map(function (g) { return '<button type="button" class="pill' + (cur === g ? ' on' : '') + '" ' + attr + '="' + esc(g) + '" aria-pressed="' + (cur === g) + '">' + esc(g) + '</button>'; }).join('');
}
function renderPins() {
  var seen = {};
  S.places.forEach(function (p, i) {
    if (!isFinite(p.lat) || !isFinite(p.lng) || !genreOk(p)) return;
    seen[p.id] = 1;
    var isNew = !markers[p.id];
    var html = pinHtml(p, p.id === S.sel, S.firstPins ? i : 0, !S.firstPins && !isNew, p.id === S.pinPulse);
    if (markers[p.id]) { markers[p.id].el.innerHTML = html; markers[p.id].m.setLngLat([p.lng, p.lat]); }
    else {
      var el = document.createElement('div');
      el.className = 'mk'; el.setAttribute('role', 'button'); el.tabIndex = 0;
      el.innerHTML = html;
      el.addEventListener('click', function (e) { e.stopPropagation(); select(p.id); });
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(p.id); } });
      var m = new maplibregl.Marker({ element: el, anchor: 'bottom', offset: [0, 3] }).setLngLat([p.lng, p.lat]).addTo(map);
      markers[p.id] = { m: m, el: el };
    }
    markers[p.id].el.setAttribute('aria-label', p.name + '（' + (TAGS[p.tag] ? TAGS[p.tag].label : '') + (p.mutual ? '・両想い' : '') + '）');
  });
  Object.keys(markers).forEach(function (id) { if (!seen[id]) { markers[id].m.remove(); delete markers[id]; } });
  S.firstPins = false; S.pinPulse = null;
}
function fitAll() {
  var pts = S.places.filter(function (p) { return isFinite(p.lat) && isFinite(p.lng); });
  if (!pts.length) return;
  var b = new maplibregl.LngLatBounds();
  pts.forEach(function (p) { b.extend([p.lng, p.lat]); });
  map.fitBounds(b, { padding: 60, maxZoom: 15, animate: false });
}
function select(id) {
  if (S.sel !== id) { S.heartOpen = false; S.pinPulse = id; }
  S.sel = id;
  renderPins(); renderCard();
  if (id) {
    var p = byId(id);
    if (p) {
      var pt = map.project([p.lng, p.lat]);
      map.easeTo({ center: map.unproject([pt.x, pt.y + 110]), duration: 350 });
    }
  }
}
function byId(id) { return S.places.filter(function (p) { return p.id === id; })[0]; }

/* ---------- header / counts ---------- */
function renderTop() {
  $('#who').innerHTML = avatar(S.me) + '<span>' + esc(S.names[S.me]) + '</span>';
  var c = { want: 0, went: 0, again: 0 };
  S.places.forEach(function (p) { if (c[p.tag] != null) c[p.tag]++; });
  $('#counts').innerHTML = Object.keys(TAGS).map(function (k) {
    return '<span class="count" aria-label="' + TAGS[k].label + ' ' + c[k] + '件"><i class="dot" style="background:' + TAGS[k].pin + '"></i><span class="cico">' + tagIcon(k, 13) + '</span>' + c[k] + '</span>';
  }).join('');
}

/* ---------- place card ---------- */
function heartsEditable(level, id) {
  var out = '<div class="hearts" role="group" aria-label="いきたい度">';
  for (var i = 1; i <= 3; i++) {
    out += '<button type="button" class="h' + (level >= i ? ' on' : '') + (S.pulse.lv && level >= i ? ' pop' : '') + '" style="--k:' + (i - 1) + '" data-lv="' + i + '" aria-label="いきたい度 ' + i + '" aria-pressed="' + (level >= i) + '">' + heartSvg(level >= i) + '</button>';
  }
  return out + '</div>';
}
function heartsReadonly(level) {
  var out = '<div class="hearts ro" aria-label="いきたい度 ' + level + '">';
  for (var i = 1; i <= 3; i++) out += '<span class="h">' + heartSvg(level >= i, 20) + '</span>';
  return out + '</div>';
}
function renderCard() {
  var el = $('#card'), p = byId(S.sel);
  $('#app').classList.toggle('has-card', !!p && S.view === 'map');
  if (!p) { el.hidden = true; el.innerHTML = ''; return; }
  var t = TAGS[p.tag], o = other();
  el.hidden = false;
  el.setAttribute('data-title', t.label);
  el.setAttribute('data-tag', p.tag);
  var myOn = p.temp[S.me] >= 1;
  el.innerHTML =
    '<div class="pc-top">' +
      '<div class="pc-ico" data-tag="' + p.tag + '" style="background:' + t.fill + '">' + tagIcon(p.tag) + '</div>' +
      '<div style="min-width:0;flex:1"><h3 class="pc-name">' + esc(p.name) + '</h3>' +
      '<p class="pc-meta">' + esc([p.genre, p.area].filter(Boolean).join(' ・ ')) + '</p></div>' +
      (p.mutual ? '<span class="badge-mutual' + (S.pulse.mutual ? ' new' : '') + '">' + heartSvg(true, 14) + '両想い</span>' : '') +
      '<div class="pc-btns">' + (p.by === S.me ? '<button type="button" class="pc-close pc-edit" data-act="manage" aria-label="直す・ごみ箱"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg></button>' : '') +
      '<button type="button" class="pc-close" data-act="close" aria-label="閉じる"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button>' + '</div>' +
    '</div>' +
    '<div class="pills" role="group" aria-label="タグ">' +
      Object.keys(TAGS).map(function (k) {
        return '<button type="button" class="pill' + (p.tag === k ? ' on' : '') + (S.pulse.tag === k ? ' stamp' : '') + '" data-tag="' + k + '" aria-pressed="' + (p.tag === k) + '">' + tagIcon(k, 16) + TAGS[k].label + '</button>';
      }).join('') +
    '</div>' +
    (S.heartOpen ? '<div class="pc-hearts">' +
      '<div class="hrow">' + avatar(S.me) + heartsEditable(p.temp[S.me], p.id) + '</div>' +
      '<div class="hrow">' + avatar(o) + heartsReadonly(p.temp[o]) + '</div>' +
    '</div>' : '') +
    '<div class="pc-actions">' +
      '<button type="button" class="hbtn' + (myOn ? ' on' : '') + (S.pulse.heart ? ' beat' : '') + '" data-act="hearts" aria-expanded="' + !!S.heartOpen + '" aria-label="いきたい度をえらぶ">' + heartSvg(myOn, 24) + '</button>' +
      (p.tag === 'went' ? '<button type="button" class="btn grow" data-act="memory">' + (p.memory && p.memory.mine ? '思い出を見る' : '思い出を書く') + '</button>' : '') +
      (p.url ? '<a class="btn grow" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(p.source || 'URL') + 'を開く</a>' : '') +
    '</div>';
  el.onclick = function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.act === 'close') return select(null);
    if (b.dataset.act === 'memory') return openMemory(p);
    if (b.dataset.act === 'manage') return openManage(p);
    if (b.dataset.act === 'hearts') { S.heartOpen = !S.heartOpen; return renderCard(); }
    if (b.dataset.lv) {
      var lv = +b.dataset.lv, cur = p.temp[S.me], nv = cur === lv ? lv - 1 : lv;
      S.pulse = { lv: nv >= 1, heart: nv >= 1 };
      return setTemp(p, nv);
    }
    if (b.dataset.tag && b.dataset.tag !== p.tag) return setTag(p, b.dataset.tag);
  };
  S.pulse = {};
}
function setTemp(p, lv) {
  var prev = p.temp[S.me], wasMutual = p.mutual;
  p.temp[S.me] = lv; p.mutual = p.temp.w >= 1 && p.temp.k >= 1;
  if (!wasMutual && p.mutual) { S.pinPulse = p.id; S.pulse.mutual = true; }
  renderAll();
  call('setTemp', { id: p.id, temp: lv }).then(function (r) {
    if (!r.ok) throw new Error(r.error);
    if (r.mutualNow || (!wasMutual && p.mutual)) { burst(); toast('ふたりともいきたい！'); }
    if (r.place) replace(r.place);
  }).catch(function () { p.temp[S.me] = prev; p.mutual = p.temp.w >= 1 && p.temp.k >= 1; renderAll(); toast(ng('保存できなかったよ。もう一度ためしてね')); });
}
function setTag(p, tag) {
  var prev = p.tag; p.tag = tag; S.pinPulse = p.id; S.pulse = { tag: tag }; renderAll();
  call('setTag', { id: p.id, tag: tag }).then(function (r) {
    if (!r.ok) throw new Error(r.error);
    replace(r.place);
    if (tag === 'went') { burst(); toast(S.names[other()] + 'に知らせたよ'); }
  }).catch(function () { p.tag = prev; renderAll(); toast(ng('保存できなかったよ。もう一度ためしてね')); });
}
function replace(np) {
  S.places = S.places.map(function (x) { return x.id === np.id ? np : x; });
  lsSet('fl.cache', JSON.stringify({ places: S.places, me: S.me, names: S.names }));
  renderAll();
}

/* ---------- list ---------- */
function dist(a, b) {
  var R = 6371, rad = Math.PI / 180, dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
  var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 2 * R * Math.asin(Math.sqrt(x));
}
function fmtDist(km) { return km < 1 ? Math.round(km * 10) * 100 / 10 + 'm' : (km < 10 ? km.toFixed(1) : Math.round(km)) + 'km'; }
function renderGenreFilter() {
  var have = {}; S.places.forEach(function (p) { if (p.genre) have[p.genre] = 1; });
  if (S.genre && !have[S.genre]) S.genre = '';
  var list = GENRES.filter(function (g) { return have[g]; });
  $('#genrebar').hidden = !list.length;
  $('#genre-filters').innerHTML = ['']. concat(list).map(function (g) {
    return '<button type="button" class="chip genre' + (S.genre === g ? ' on' : '') + '" data-g="' + esc(g) + '" aria-pressed="' + (S.genre === g) + '">' + (g || 'ジャンルぜんぶ') + '</button>';
  }).join('');
  var now = $('#genre-now'); now.hidden = !S.genre; now.textContent = S.genre ? S.genre + ' だけ表示中 ×' : '';
}
function renderFilters() {
  renderGenreFilter();
  var items = [['all', 'ぜんぶ']].concat(Object.keys(TAGS).map(function (k) { return [k, TAGS[k].label]; }));
  $('#filters').innerHTML = items.map(function (it) {
    return '<button type="button" class="chip' + (S.filter === it[0] ? ' on' : '') + '" role="tab" aria-selected="' + (S.filter === it[0]) + '" data-f="' + it[0] + '">' + it[1] + '</button>';
  }).join('');
  $('#sort-near').classList.toggle('on', S.near);
  $('#sort-near').setAttribute('aria-pressed', S.near);
  $('#only-mutual').setAttribute('aria-pressed', S.onlyMutual);
}
function renderList() {
  renderFilters();
  var arr = S.places.filter(function (p) {
    return (S.filter === 'all' || p.tag === S.filter) && (!S.onlyMutual || p.mutual) && genreOk(p);
  });
  if (S.near && S.pos) {
    arr.forEach(function (p) { p._d = dist(S.pos, p); });
    arr.sort(function (a, b) { return a._d - b._d; });
  } else {
    arr.sort(function (a, b) { return String(b.addedAt).localeCompare(String(a.addedAt)); });
  }
  var ul = $('#list');
  ul.innerHTML = arr.map(function (p, i) {
    var t = TAGS[p.tag];
    return '<li><button type="button" class="card' + (S.firstListRender ? '' : ' still') + '" data-tag="' + p.tag + '" style="--i:' + Math.min(i, 8) + '" data-id="' + esc(p.id) + '" data-title="' + esc(t.label) + '">' +
      '<span class="pc-ico" data-tag="' + p.tag + '" style="background:' + t.fill + '">' + tagIcon(p.tag) + '</span>' +
      '<span class="info"><h3>' + esc(p.name) + '</h3><p class="m"><span class="tagchip">' + t.label + '</span>' + esc([p.genre, p.area, p.source].filter(Boolean).join(' ・ ')) + '</p></span>' +
      (S.near && S.pos ? '<span class="dist">' + fmtDist(p._d) + '</span>' : '') +
      (p.mutual ? '<span aria-label="両想い">' + heartSvg(true, 24) + '</span>' : '') +
      '</button></li>';
  }).join('');
  var empty = $('#empty');
  empty.hidden = arr.length > 0;
  empty.textContent = S.places.length === 0 ? 'まだ何もないよ。右下の「追加」から入れてみてね' : 'この条件の場所はまだないよ';
  if (S.view === 'list') S.firstListRender = false;
}

/* ---------- render all ---------- */
function renderAll() { renderTop(); renderPins(); renderCard(); renderList(); renderBell(); renderBanner(); }

/* ---------- tabs / events ---------- */
function showView(v) {
  S.view = v;
  $('#view-map').hidden = v !== 'map'; $('#view-list').hidden = v !== 'list';
  $$('.tab').forEach(function (t) {
    if (t.dataset.view === v && !t.classList.contains('on')) { t.classList.remove('hop'); void t.offsetWidth; t.classList.add('hop'); }
    t.classList.toggle('on', t.dataset.view === v); t.setAttribute('aria-current', t.dataset.view === v ? 'page' : 'false'); });
  $('#card').hidden = v !== 'map' || !S.sel;
  if (v === 'map') setTimeout(function () { map.resize(); }, 0);
  else renderList();
}
function bind() {
  $$('.tab').forEach(function (t) { t.addEventListener('click', function () { showView(t.dataset.view); }); });
  $('#fab-map').addEventListener('click', openSheet);
  $('#fab-list').addEventListener('click', openSheet);
  $('#genre-filters').addEventListener('click', function (e) {
    var b = e.target.closest('[data-g]'); if (!b) return;
    S.genre = b.dataset.g; S.firstListRender = false; renderPins(); renderList();
  });
  $('#genre-now').addEventListener('click', function () { S.genre = ''; renderPins(); renderList(); });
  $('#filters').addEventListener('click', function (e) {
    var b = e.target.closest('[data-f]'); if (!b) return;
    S.filter = b.dataset.f; S.firstListRender = false; renderList();
  });
  $('#only-mutual').addEventListener('click', function () { S.onlyMutual = !S.onlyMutual; S.firstListRender = false; renderList(); });
  $('#sort-near').addEventListener('click', function () {
    if (S.near) { S.near = false; renderList(); return; }
    if (!navigator.geolocation) return toast('この端末では現在地が使えないよ');
    toast('現在地をさがしてるよ…');
    navigator.geolocation.getCurrentPosition(function (g) {
      showMe({ lat: g.coords.latitude, lng: g.coords.longitude }); S.near = true;
      hideToast(); renderList();
    }, function () { toast('現在地をひらけなかったよ。設定で位置情報を許可してね'); }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 });
  });
  $('#list').addEventListener('click', function (e) {
    var b = e.target.closest('[data-id]'); if (!b) return;
    showView('map'); select(b.dataset.id);
  });
  initSheet(); initSettings(); initMapTools();
}

/* ---------- toast / burst ---------- */
var toastTimer;
function toast(msg) {
  var t = $('#toast'); t.textContent = msg; t.hidden = false;
  t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
  clearTimeout(toastTimer); toastTimer = setTimeout(hideToast, 2600);
}
function hideToast() { $('#toast').hidden = true; }
var BURST_KINDS = { std: ['heart'], cherry: ['heart', 'dot'], ribbon: ['bow', 'heart'], retro: ['square', 'spark'], puni: ['dot', 'heart'], pop: ['spark', 'dot'], cool: ['diamond', 'spark'] };
var BURST_COLORS = ['var(--pin-want)', 'var(--pin-went)', 'var(--pin-again)', 'var(--heart)'];
function burstPiece(kind, color) {
  var st = 'style="fill:' + color + ';stroke:var(--ink)" stroke-width="2" stroke-linejoin="round"';
  var d = { bow: '<g transform="translate(12 12.5) scale(.38) translate(-30 -19)" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M30 20C26 29 17 31 11 39" style="stroke:var(--ink)" stroke-width="11"/><path d="M30 20C34 29 43 31 49 39" style="stroke:var(--ink)" stroke-width="11"/><path d="M30 19C21 3 4 -2 2.5 9C1.5 18 17 27 30 19" style="stroke:var(--ink)" stroke-width="11"/><path d="M30 19C39 3 56 -2 57.5 9C58.5 18 43 27 30 19" style="stroke:var(--ink)" stroke-width="11"/><path d="M30 20C26 29 17 31 11 39" style="stroke:' + color + '" stroke-width="6.4"/><path d="M30 20C34 29 43 31 49 39" style="stroke:' + color + '" stroke-width="6.4"/><path d="M30 19C21 3 4 -2 2.5 9C1.5 18 17 27 30 19" style="stroke:' + color + '" stroke-width="6.4"/><path d="M30 19C39 3 56 -2 57.5 9C58.5 18 43 27 30 19" style="stroke:' + color + '" stroke-width="6.4"/><rect x="26.3" y="14" width="7.4" height="11" rx="3.2" style="fill:' + color + ';stroke:var(--ink)" stroke-width="2.4"/></g>', heart: '<path d="' + HEART_PATH + '" ' + st + '/>', dot: '<circle cx="12" cy="12" r="8" ' + st + '/>',
    square: '<rect x="5" y="5" width="14" height="14" ' + st + '/>', diamond: '<path d="M12 2l9 10-9 10-9-10z" ' + st + '/>',
    spark: '<path d="M12 1c1 6 5 10 11 11-6 1-10 5-11 11-1-6-5-10-11-11C7 11 11 7 12 1z" ' + st + '/>' }[kind];
  return '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">' + d + '</svg>';
}
function burst() {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var b = $('#burst'), n = 10, html = '', kinds = BURST_KINDS[curTheme] || BURST_KINDS.std;
  for (var i = 0; i < n; i++) {
    var a = (i / n) * Math.PI * 2 + Math.random() * .5, d = 70 + Math.random() * 60;
    html += '<i style="--dx:' + Math.cos(a) * d + 'px;--dy:' + (Math.sin(a) * d - 30) + 'px;--r:' + (Math.random() * 80 - 40) + 'deg">' +
      burstPiece(kinds[i % kinds.length], BURST_COLORS[i % BURST_COLORS.length]) + '</i>';
  }
  b.innerHTML = html; setTimeout(function () { b.innerHTML = ''; }, 800);
}

/* ---------- add sheet ---------- */
var GENRES = ['和食', 'ラーメン', '焼肉・肉', '居酒屋', 'カフェ・喫茶', 'スイーツ', 'パン', '洋食', 'イタリアン', '中華', 'アジア・エスニック', 'バー', 'その他'];
var A = { genre: '', tag: 'want', temp: 1, lat: null, lng: null, address: '', force: false, saving: false, mini: null, miniMarker: null };
function detectSource(u) {
  var m = /^https?:\/\/([^\/?#]+)/i.exec((u || '').trim()); if (!m) return '';
  var host = m[1].toLowerCase().replace(/^www\./, '');
  for (var i = 0; i < SOURCES.length; i++) { var d = SOURCES[i][0]; if (host === d || host.slice(-(d.length + 1)) === '.' + d) return SOURCES[i][1]; }
  return host;
}
function renderAddControls() {
  $('#genre-pills').innerHTML = genrePills(A.genre, 'data-genre');
  $('#tag-pills').innerHTML = Object.keys(TAGS).map(function (k) {
    return '<button type="button" class="pill' + (A.tag === k ? ' on' : '') + '" data-tag="' + k + '" aria-pressed="' + (A.tag === k) + '">' + tagIcon(k, 16) + TAGS[k].label + '</button>';
  }).join('');
  $('#add-hearts').innerHTML = [1, 2, 3].map(function (i) {
    return '<button type="button" class="h' + (A.temp >= i ? ' on' : '') + '" data-lv="' + i + '" aria-label="いきたい度 ' + i + '" aria-pressed="' + (A.temp >= i) + '">' + heartSvg(A.temp >= i) + '</button>';
  }).join('');
}
function initSheet() {
  $('#tag-pills').addEventListener('click', function (e) { var b = e.target.closest('[data-tag]'); if (b) { A.tag = b.dataset.tag; renderAddControls(); } });
  $('#genre-pills').addEventListener('click', function (e) { var b = e.target.closest('[data-genre]'); if (b) { A.genre = A.genre === b.dataset.genre ? '' : b.dataset.genre; renderAddControls(); } });
  $('#add-hearts').addEventListener('click', function (e) { var b = e.target.closest('[data-lv]'); if (b) { var lv = +b.dataset.lv; A.temp = A.temp === lv ? lv - 1 : lv; renderAddControls(); } });
  $('#f-url').addEventListener('input', function () {
    var s = detectSource(this.value), c = $('#src-chip');
    c.hidden = !s; c.textContent = s;
    A.force = false; $('#dup-warn').hidden = true;
    var v = this.value;
    clearTimeout(urlTimer);
    if (READABLE.test(v) && v !== lastResolved) urlTimer = setTimeout(function () { lastResolved = v; autoFill(v); }, 500);
  });
  $('#f-name').addEventListener('input', function () { A.force = false; $('#dup-warn').hidden = true; });
  $('#btn-find').addEventListener('click', function () { find(); });
  $('#add-form').addEventListener('submit', function (e) { e.preventDefault(); save(); });
  $$('[data-close]', $('#sheet')).forEach(function (b) { b.addEventListener('click', closeSheet); });
}
/* ---------- 共有リンクから名前と場所を自動入力 ---------- */
var urlTimer = null, lastResolved = '', resolveSeq = 0, READABLE = /(share\.google|g\.co\/|maps\.app\.goo\.gl|goo\.gl\/maps|google\.[a-z.]+\/maps|maps\.google\.|maps\.apple\.com|tabelog\.com|gnavi\.co\.jp|hotpepper\.jp)/i;
function areaFromAddress(a) {
  var m = /(?:都|道|府|県)([^\s0-9０-９\-－、,]+?[区市町村])/.exec(a || '');
  return m ? m[1] : '';
}
function setResolveNote(msg) { var n = $('#resolve-note'); n.hidden = !msg; n.textContent = msg || ''; }
function autoFill(text) {
  var seq = ++resolveSeq;
  setResolveNote('リンクから名前と場所をさがしてるよ…');
  return call('resolve', { text: text }).then(function (r) {
    if (seq !== resolveSeq) return;
    if (!r.ok) throw new Error(r.error === 'unknown_action' ? 'アプリの裏側が古いみたい。作った人に更新してもらってね' : (r.message || r.error || 'error'));
    if (!r.found) {
      if (/^HTTP 4/.test(r.dbg || '')) return setResolveNote((r.source || 'このサイト') + 'は自動で読めなかったよ。店名を入れて「場所をさがす」をおしてね（リンクはそのまま保存されるよ）');
      return setResolveNote('読み取れなかったよ。店名を入れてね' + (r.error ? '（' + r.error + '）' : r.dbg ? '（' + r.dbg + '）' : ''));
    }
    if (r.url && /^https?:/.test(r.url)) { $('#f-url').value = r.url; var s = detectSource(r.url), c = $('#src-chip'); c.hidden = !s; c.textContent = s; }
    if (r.name && !$('#f-name').value.trim()) $('#f-name').value = r.name;
    var ar = areaFromAddress(r.address);
    if (ar && !$('#f-area').value.trim()) $('#f-area').value = ar;
    if (r.lat != null && r.lng != null && A.lat == null) {
      setLocation(r.lat, r.lng, r.address, 'リンクの場所だよ。ちがうときはピンをドラッグ');
      setResolveNote('名前と場所を入れたよ。まちがってたら直してね');
    } else if (r.name) setResolveNote('名前だけ入ったよ。「場所をさがす」でピンを出してね');
    else setResolveNote('読み取れなかったよ。店名を入れてね');
  }).catch(function (e) { if (seq === resolveSeq) setResolveNote('読み取れなかったよ。店名を入れてね（' + String(e && e.message || e).slice(0, 120) + '）'); });
}
function runPendingAdd() {
  var text = S.pendingAdd; S.pendingAdd = '';
  if (!text) return;
  try { text = decodeURIComponent(text); } catch (e) {}
  openSheet();
  var m = /https?:\/\/[^\s<>"'）)」]+/.exec(text);
  if (m) { $('#f-url').value = m[0]; var s = detectSource(m[0]), c = $('#src-chip'); c.hidden = !s; c.textContent = s; }
  if (m && READABLE.test(m[0])) autoFill(text);
  else if (m) setResolveNote('店名を入れて「場所をさがす」をおしてね');
}
function openSheet() {
  A = { genre: '', tag: 'want', temp: 1, lat: null, lng: null, address: '', force: false, saving: false, mini: A.mini, miniMarker: A.miniMarker };
  $('#add-form').reset(); $('#src-chip').hidden = true; $('#dup-warn').hidden = true; $('#add-err').hidden = true;
  $('#mini-wrap').hidden = true; setResolveNote(''); resolveSeq++; lastResolved = ''; $('#btn-save').disabled = false; $('#btn-save').textContent = S.names[other()] + 'に知らせて追加';
  $('#heart-label').textContent = 'いきたい度';
  renderAddControls();
  $('#sheet').hidden = false;
  setTimeout(function () { $('#f-url').focus({ preventScroll: true }); }, 350);
}
function closeSheet() { $('#sheet').hidden = true; }
function setLocation(lat, lng, address, note) {
  A.lat = lat; A.lng = lng; A.address = address || '';
  $('#mini-wrap').hidden = false;
  if (!A.mini) {
    A.mini = new maplibregl.Map({ container: 'mini', style: STYLE_URL, center: [lng, lat], zoom: 16, attributionControl: false, dragRotate: false });
    A.mini.touchZoomRotate.disableRotation();
    setupFallback(A.mini);
    A.mini.on('click', function (e) { moveMini(e.lngLat.lat, e.lngLat.lng); });
    var el = document.createElement('div'); el.className = 'mk'; el.innerHTML = pinHtml({ tag: 'want', mutual: false }, true, 0, true);
    A.miniMarker = new maplibregl.Marker({ element: el, anchor: 'bottom', offset: [0, 3], draggable: true }).setLngLat([lng, lat]).addTo(A.mini);
    A.miniMarker.on('dragend', function () { var ll = A.miniMarker.getLngLat(); A.lat = ll.lat; A.lng = ll.lng; A.address = ''; });
  }
  setTimeout(function () { A.mini.resize(); A.mini.jumpTo({ center: [lng, lat], zoom: 16 }); A.miniMarker.setLngLat([lng, lat]); }, 60);
  $('#mini-note').textContent = note || 'この場所でいい？ ちがうときはピンをドラッグ';
}
function moveMini(lat, lng) { A.miniMarker.setLngLat([lng, lat]); A.lat = lat; A.lng = lng; A.address = ''; }
function showDup(p) {
  var w = $('#dup-warn');
  w.hidden = false;
  w.innerHTML = '「' + esc(p.name) + '」はもう入ってるよ（' + esc(S.names[p.by]) + 'が追加）。' +
    '<br><button type="button" class="btn" id="dup-open">いまのを見る</button> <button type="button" class="btn" id="dup-force">それでも追加</button>';
  $('#dup-open').onclick = function () { closeSheet(); showView('map'); select(p.id); };
  $('#dup-force').onclick = function () { A.force = true; w.hidden = true; save(); };
}
function find() {
  var name = $('#f-name').value.trim(), area = $('#f-area').value.trim(), url = $('#f-url').value.trim();
  var err = $('#add-err'); err.hidden = true;
  if (!name) { err.textContent = '店名を入れてね'; err.hidden = false; $('#f-name').focus(); return Promise.resolve(false); }
  var b = $('#btn-find'); b.disabled = true; b.textContent = 'さがしてるよ…';
  return call('search', { name: name, area: area, url: url }).then(function (r) {
    b.disabled = false; b.textContent = '場所をさがす';
    if (!r.ok) throw new Error(r.error);
    if (r.duplicate) showDup(r.duplicate);
    if (r.candidates && r.candidates.length) {
      var c = r.candidates[0];
      setLocation(c.lat, c.lng, c.address, r.candidates.length > 1 ? 'この場所でいい？ ちがうときはピンをドラッグ（地図タップでも動くよ）' : null);
      return true;
    }
    var c0 = map.getCenter();
    setLocation(c0.lat, c0.lng, '', '見つからなかったよ。ピンを動かして場所を決めてね');
    return true;
  }).catch(function () {
    b.disabled = false; b.textContent = '場所をさがす';
    err.textContent = ng('つながらなかったよ。もう一度ためしてね'); err.hidden = false; return false;
  });
}
function save() {
  if (A.saving) return;
  var name = $('#f-name').value.trim(), err = $('#add-err'); err.hidden = true;
  if (!name) { err.textContent = '店名を入れてね'; err.hidden = false; $('#f-name').focus(); return; }
  if (A.lat == null) {
    find().then(function (ok) { if (ok && !A.force && $('#dup-warn').hidden) { err.textContent = '場所を確認して、もう一度おしてね'; err.hidden = false; } });
    return;
  }
  A.saving = true;
  var btn = $('#btn-save'); btn.disabled = true; btn.textContent = '追加してるよ…';
  call('add', {
    url: $('#f-url').value.trim(), name: name, area: $('#f-area').value.trim(), address: A.address,
    lat: A.lat, lng: A.lng, tag: A.tag, genre: A.genre, temp: A.temp, memo: $('#f-memo').value.trim(), force: A.force
  }).then(function (r) {
    A.saving = false;
    if (!r.ok && r.error === 'duplicate') { btn.disabled = false; btn.textContent = S.names[other()] + 'に知らせて追加'; showDup(r.duplicate); return; }
    if (!r.ok) throw new Error(r.error);
    btn.textContent = '追加したよ';
    S.places.push(r.place); S.firstPins = false; renderAll(); burst();
    setTimeout(function () {
      closeSheet(); showView('map'); select(r.place.id); fitOne(r.place);
      toast(S.names[other()] + 'に通知したよ');
    }, 700);
  }).catch(function () {
    A.saving = false; btn.disabled = false; btn.textContent = S.names[other()] + 'に知らせて追加';
    err.textContent = ng('追加できなかったよ。もう一度ためしてね'); err.hidden = false;
  });
}
function fitOne(p) { map.easeTo({ center: [p.lng, p.lat], zoom: Math.max(map.getZoom(), 15) }); }

/* ---------- mock api (動作確認用: #t=mock-w&api=mock) ---------- */
function mockLoad() {
  var j = lsGet('fl.mock');
  if (j) { try { return JSON.parse(j); } catch (e) {} }
  var seed = [
    ['珈琲 まるい', '世田谷区', 35.6612, 139.6695, 'want', 'w', 2, 3, '食べログ'],
    ['ビストロ ことり', '下北沢', 35.6609, 139.6683, 'again', 'k', 3, 1, 'Instagram'],
    ['うどん つむぎ', '三軒茶屋', 35.6437, 139.6702, 'went', 'w', 2, 2, '食べログ'],
    ['焼き菓子 ぽかぽか', '代田', 35.6575, 139.6623, 'want', 'k', 0, 2, 'Instagram'],
    ['イタリアン ミモザ', '池ノ上', 35.6656, 139.6747, 'want', 'w', 1, 0, 'ぐるなび'],
    ['ラーメン ひなた', '東北沢', 35.6667, 139.6600, 'went', 'k', 1, 1, '食べログ'],
    ['パン屋 くるみ', '梅ヶ丘', 35.6628, 139.6459, 'again', 'w', 3, 3, 'Instagram'],
    ['古道具カフェ はなぐ', '三軒茶屋', 35.6431, 139.6688, 'want', 'w', 2, 0, 'Instagram'],
    ['かき氷 ゆきうさぎ', '下北沢', 35.6615, 139.6674, 'want', 'w', 3, 0, 'Instagram']
  ];
  return seed.map(function (s, i) {
    return { id: 'm' + i, url: 'https://example.com/' + i, source: s[8], name: s[0], area: s[1], address: '', lat: s[2], lng: s[3], tag: s[4], by: s[5],
      genre: ['カフェ・喫茶', '洋食', '和食', 'スイーツ', 'イタリアン', 'ラーメン', 'パン', 'カフェ・喫茶', ''][i], addedAt: '2026-11-2' + i + ' 12:00', wentAt: '', temp: { w: s[6], k: s[7] }, mutual: s[6] >= 1 && s[7] >= 1, memo: '' };
  });
}
function mockSave(a) { lsSet('fl.mock', JSON.stringify(a)); }
function lsJson(k) { try { return JSON.parse(lsGet(k) || '[]'); } catch (e) { return []; } }
function mockEv(who, type, p) { var e = lsJson('fl.mock.ev'); e.push({ ms: Date.now(), who: who, type: type, placeId: p.id, name: p.name }); lsSet('fl.mock.ev', JSON.stringify(e.slice(-60))); }
function mockCall(action, d) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      var me = S.token === 'mock-k' ? 'k' : 'w', names = { w: 'はるか', k: 'かれ' }, a = mockLoad();
      var f = function (id) { return a.filter(function (p) { return p.id === id; })[0]; };
      if (action === 'list') {
        var trashed = a.filter(function (p) { return p.deleted && p.by === me; }).map(function (p) { return { id: p.id, name: p.name, area: p.area, ms: p.deleted }; }); a = a.filter(function (p) { return !p.deleted; });
        var evs = lsJson('fl.mock.ev'), seenMs = Number(lsGet('fl.mock.seen.' + me)) || 0;
        var items = evs.filter(function (e) { return e.who !== me; }).reverse().slice(0, 30).map(function (e) { return { ms: e.ms, who: e.who, type: e.type, placeId: e.placeId, name: e.name, seen: e.ms <= seenMs }; });
        a.forEach(function (p) { p.passMine = !!(p.pass && p.pass[me]); var mm = p.mem || {}, mine = mm[me] || '', th = mm[me === 'w' ? 'k' : 'w'] || ''; p.memory = { mine: mine, theirsWrote: !!th, theirs: mine ? th : '' }; });
        return resolve({ ok: true, me: me, names: names, places: a, trash: trashed, inbox: items, inboxNew: items.filter(function (x) { return !x.seen; }).length, push: { ready: true, key: 'AA', mine: lsGet('fl.mock.push.' + me) === '1' } });
      }
      if (action === 'pushSave') { lsSet('fl.mock.push.' + me, '1'); return resolve({ ok: true, tested: true, push: { ready: true, key: 'AA', mine: true } }); }
      if (action === 'pushOff') { lsSet('fl.mock.push.' + me, '0'); return resolve({ ok: true, push: { ready: true, key: 'AA', mine: false } }); }
      if (action === 'edit' || action === 'remove' || action === 'restore') {
        var e1 = a.filter(function (x) { return x.id === d.id; })[0]; if (!e1) return resolve({ ok: false, error: 'not_found' });
        if (e1.by !== me) return resolve({ ok: false, error: 'not_yours' });
        if (action === 'edit') { if (d.name) e1.name = d.name; if (typeof d.area === 'string') e1.area = d.area; if (typeof d.memo === 'string') e1.memo = d.memo; if (typeof d.genre === 'string') e1.genre = GENRES.indexOf(d.genre) >= 0 ? d.genre : ''; if (d.lat != null && d.lng != null) { e1.lat = d.lat; e1.lng = d.lng; } }
        if (action === 'remove') e1.deleted = Date.now();
        if (action === 'restore') delete e1.deleted;
        mockSave(a); return resolve({ ok: true, id: e1.id, place: e1 });
      }
      if (action === 'setMemory') {
        var q = a.filter(function (x) { return x.id === d.id; })[0]; if (!q) return resolve({ ok: false, error: 'not_found' });
        if (q.tag !== 'went') return resolve({ ok: false, error: 'not_went' });
        q.mem = q.mem || {}; var first = !q.mem[me] && !!d.text; q.mem[me] = String(d.text || '').slice(0, 200); if (d.date) q.wentAt = d.date;
        if (first) mockEv(me, 'memory', q); mockSave(a);
        var mm2 = q.mem, th2 = mm2[me === 'w' ? 'k' : 'w'] || ''; q.memory = { mine: q.mem[me], theirsWrote: !!th2, theirs: q.mem[me] ? th2 : '' };
        return resolve({ ok: true, place: q });
      }
      if (action === 'inboxSeen') { lsSet('fl.mock.seen.' + me, String(Date.now())); return resolve({ ok: true }); }
      if (action === 'search') {
        var dup = a.filter(function (p) { return p.name.replace(/\s/g, '') === String(d.name).replace(/\s/g, ''); })[0];
        return resolve({ ok: true, duplicate: dup || null, candidates: d.name === 'なし' ? [] : [{ address: '東京都世田谷区代沢', lat: 35.6620, lng: 139.6680 }] });
      }
      if (action === 'resolve') {
        var t = String(d.text || ''), u = (/https?:\/\/[^\s]+/.exec(t) || [''])[0];
        if (!u) return resolve({ ok: true, found: false });
        return resolve({ ok: true, found: true, url: u, source: 'Googleマップ', name: 'テスト カフェ', lat: 35.6634, lng: 139.6671, address: '日本、東京都世田谷区代沢5丁目' });
      }
      if (action === 'add') {
        var dp = a.filter(function (p) { return p.name.replace(/\s/g, '') === String(d.name).replace(/\s/g, ''); })[0];
        if (dp && !d.force) return resolve({ ok: false, error: 'duplicate', duplicate: dp });
        var t = { w: 0, k: 0 }; t[me] = d.temp || 0;
        var np = { id: 'm' + Date.now(), url: d.url, source: detectSource(d.url), name: d.name, area: d.area, address: d.address, lat: d.lat, lng: d.lng, tag: d.tag, genre: GENRES.indexOf(d.genre) >= 0 ? d.genre : '', by: me, addedAt: new Date().toISOString().slice(0, 16).replace('T', ' '), wentAt: '', temp: t, mutual: false, memo: d.memo };
        a.push(np); mockSave(a); mockEv(me, 'add', np); return resolve({ ok: true, place: np });
      }
      var p = f(d.id); if (!p) return resolve({ ok: false, error: 'not_found' });
      if (action === 'setTag') { p.tag = d.tag; if (d.tag === 'went') mockEv(me, 'went', p); }
      if (action === 'setTemp' && d.pass) { p.pass = p.pass || {}; p.pass[me] = true; p.temp[me] = 0; p.mutual = false; p.passMine = true; mockSave(a); return resolve({ ok: true, mutualNow: false, place: p }); }
      if (action === 'setTemp') { var was = p.mutual; if (p.pass) p.pass[me] = false; p.temp[me] = d.temp; p.mutual = p.temp.w >= 1 && p.temp.k >= 1; p.passMine = false; if (!was && p.mutual) mockEv(me, 'mutual', p); mockSave(a); return resolve({ ok: true, mutualNow: !was && p.mutual, place: p }); }
      mockSave(a); resolve({ ok: true, place: p });
    }, 250);
  });
}

function showMe(pos) {
  S.pos = pos;
  if (meMarker) meMarker.setLngLat([pos.lng, pos.lat]);
  else { var d = document.createElement('div'); d.className = 'me-dot'; meMarker = new maplibregl.Marker({ element: d }).setLngLat([pos.lng, pos.lat]).addTo(map); }
}

/* ---------- 直す・ごみ箱 ---------- */
var MG = { p: null, busy: false, genre: '', lat: null, lng: null, map: null, marker: null };
function renderMgGenre() { $('#mg-genre').innerHTML = genrePills(MG.genre, 'data-genre'); }
function openManage(p) {
  MG.p = p; MG.genre = p.genre || ''; renderMgGenre(); $('#mg-name').value = p.name; $('#mg-area').value = p.area || ''; $('#mg-memo').value = p.memo || '';
  $('#mg-save').disabled = false; $('#mg-trash').disabled = false; $('#manage').hidden = false;
  MG.lat = p.lat; MG.lng = p.lng;
  var has = p.lat != null && p.lng != null && isFinite(p.lat) && isFinite(p.lng);
  $('#mg-place').hidden = !has;
  if (has) setTimeout(function () { showMgMap(p.lat, p.lng); }, 60);
}
function showMgMap(lat, lng) {
  if (!MG.map) {
    MG.map = new maplibregl.Map({ container: 'mg-map', style: STYLE_URL, center: [lng, lat], zoom: 16, attributionControl: false, dragRotate: false });
    MG.map.touchZoomRotate.disableRotation();
    setupFallback(MG.map);
    MG.map.on('click', function (e) { moveMg(e.lngLat.lat, e.lngLat.lng); });
    var el = document.createElement('div'); el.className = 'mk'; el.innerHTML = pinHtml({ tag: 'want', mutual: false }, true, 0, true);
    MG.marker = new maplibregl.Marker({ element: el, anchor: 'bottom', offset: [0, 3], draggable: true }).setLngLat([lng, lat]).addTo(MG.map);
    MG.marker.on('dragend', function () { var ll = MG.marker.getLngLat(); MG.lat = ll.lat; MG.lng = ll.lng; });
  }
  MG.map.resize(); MG.map.jumpTo({ center: [lng, lat], zoom: 16 }); MG.marker.setLngLat([lng, lat]);
}
function moveMg(lat, lng) { MG.marker.setLngLat([lng, lat]); MG.lat = lat; MG.lng = lng; }
function closeManage() { $('#manage').hidden = true; MG.p = null; }
function saveManage() {
  var p = MG.p, name = $('#mg-name').value.trim(); if (!p || MG.busy) return;
  if (!name) return toast('お店の名前を入れてね');
  MG.busy = true; $('#mg-save').disabled = true; $('#mg-save').textContent = '保存中…';
  var body = { id: p.id, name: name, area: $('#mg-area').value.trim(), memo: $('#mg-memo').value.trim(), genre: MG.genre };
  if (MG.lat != null && (MG.lat !== p.lat || MG.lng !== p.lng)) { body.lat = MG.lat; body.lng = MG.lng; body.address = ''; }
  call('edit', body).then(function (r) {
    if (!r.ok) throw new Error(r.error);
    replace(r.place); closeManage(); toast('直したよ');
  }).catch(function (e) { toast(ng(e && e.message === 'not_yours' ? '追加した人だけが直せるよ' : '保存できなかったよ。もう一度ためしてね')); })
    .then(function () { MG.busy = false; $('#mg-save').disabled = false; $('#mg-save').textContent = 'この内容で保存'; });
}
function trashManage() {
  var p = MG.p; if (!p || MG.busy) return;
  MG.busy = true; $('#mg-trash').disabled = true;
  call('remove', { id: p.id }).then(function (r) {
    if (!r.ok) throw new Error(r.error);
    S.trash = [{ id: p.id, name: p.name, area: p.area, ms: Date.now() }].concat(S.trash || []);
    S.places = S.places.filter(function (x) { return x.id !== p.id; });
    lsSet('fl.cache', JSON.stringify({ places: S.places, me: S.me, names: S.names }));
    closeManage(); if (S.sel === p.id) S.sel = null; renderAll(); toast('ごみ箱に入れたよ。「せってい」のごみ箱から戻せるよ');
  }).catch(function (e) { toast(ng(e && e.message === 'not_yours' ? '追加した人だけが消せるよ' : 'うまくいかなかったよ')); $('#mg-trash').disabled = false; })
    .then(function () { MG.busy = false; });
}
function copyText(txt, btn) {
  var done = function () { var o = btn.textContent; btn.textContent = 'コピーしたよ'; setTimeout(function () { btn.textContent = o; }, 1400); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function () { toast(ng('コピーできなかったよ')); });
  else { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { toast(ng('コピーできなかったよ')); } ta.remove(); }
}
function openGuide() {
  var t = S.token || '';
  $('#gd-token-mask').textContent = t ? '（' + t.slice(0, 4) + '…）' : '';
  var real = S.api && /^https:\/\/script\.google\.com\//.test(S.api);
  $('#gd-copy-api').disabled = !real; $('#gd-copy-token').disabled = !t || t.indexOf('mock') === 0;
  $('#guide').hidden = false;
}
function openTrash() {
  var ul = $('#trash-list'), items = S.trash || [];
  ul.innerHTML = items.map(function (x) {
    return '<li><div class="ib-item"><span class="ib-t"><b>' + esc(x.name) + '</b>' + (x.area ? '<br><small>' + esc(x.area) + '</small>' : '') + '</span><button type="button" class="btn" data-id="' + esc(x.id) + '">戻す</button></div></li>';
  }).join('');
  $('#trash-empty').hidden = items.length > 0; $('#trash').hidden = false;
}
function bindManage() {
  $$('[data-close]', $('#manage')).forEach(function (b) { b.addEventListener('click', closeManage); });
  $$('[data-close]', $('#trash')).forEach(function (b) { b.addEventListener('click', function () { $('#trash').hidden = true; }); });
  $('#mg-genre').addEventListener('click', function (e) { var b = e.target.closest('[data-genre]'); if (b) { MG.genre = MG.genre === b.dataset.genre ? '' : b.dataset.genre; renderMgGenre(); } });
  $('#mg-save').addEventListener('click', saveManage);
  $('#mg-trash').addEventListener('click', trashManage);
  $$('[data-close]', $('#guide')).forEach(function (b) { b.addEventListener('click', function () { $('#guide').hidden = true; }); });
  $('#gd-copy-api').addEventListener('click', function () { copyText(S.api, this); });
  $('#gd-copy-token').addEventListener('click', function () { copyText(S.token, this); });
  $('#trash-list').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-id]'); if (!b || b.disabled) return; b.disabled = true; b.textContent = '戻してるよ…';
    call('restore', { id: b.dataset.id }).then(function (r) {
      if (!r.ok) throw new Error(r.error);
      S.trash = (S.trash || []).filter(function (x) { return x.id !== r.place.id; });
      S.places = S.places.concat([r.place]); lsSet('fl.cache', JSON.stringify({ places: S.places, me: S.me, names: S.names }));
      renderAll(); openTrash(); toast('戻したよ');
    }).catch(function () { b.disabled = false; b.textContent = '戻す'; toast(ng('戻せなかったよ')); });
  });
}

/* ---------- 思い出ログ ---------- */
var MEM = { p: null, busy: false };
function openMemory(p) {
  MEM.p = p; var m = p.memory || { mine: '', theirsWrote: false, theirs: '' }, o = other();
  $('#mem-title').textContent = p.name;
  $('#mem-date').value = p.wentAt ? String(p.wentAt).slice(0, 10) : '';
  $('#mem-mine-who').innerHTML = avatar(S.me) + '<span>' + esc(S.names[S.me]) + 'のひとこと</span>';
  $('#mem-text').value = m.mine; $('#mem-n').textContent = String(m.mine.length);
  $('#mem-theirs-who').innerHTML = avatar(o) + '<span>' + esc(S.names[o]) + 'のひとこと</span>';
  var t = $('#mem-theirs-t');
  if (m.theirs) { t.textContent = m.theirs; t.className = 'mem-theirs-t'; }
  else if (m.theirsWrote) { t.textContent = S.names[o] + 'もひとこと書いたよ。あなたも書くと見られるよ'; t.className = 'mem-theirs-t hint'; }
  else { t.textContent = 'まだ書いてないよ'; t.className = 'mem-theirs-t hint'; }
  $('#mem-save').disabled = false; $('#mem-save').textContent = 'ひとことを保存';
  $('#memory').hidden = false;
}
function closeMemory() { $('#memory').hidden = true; MEM.p = null; }
function saveMemory() {
  var p = MEM.p; if (!p || MEM.busy) return;
  MEM.busy = true; var b = $('#mem-save'); b.disabled = true; b.textContent = '保存中…';
  call('setMemory', { id: p.id, text: $('#mem-text').value, date: $('#mem-date').value || undefined }).then(function (r) {
    if (!r.ok) throw new Error(r.error);
    replace(r.place); closeMemory(); toast('思い出を残したよ');
  }).catch(function () { toast(ng('保存できなかったよ。もう一度ためしてね')); b.disabled = false; b.textContent = 'ひとことを保存'; })
    .then(function () { MEM.busy = false; });
}
function bindMemory() {
  $$('[data-close]', $('#memory')).forEach(function (b) { b.addEventListener('click', closeMemory); });
  $('#mem-save').addEventListener('click', saveMemory);
  $('#mem-text').addEventListener('input', function () { $('#mem-n').textContent = String(this.value.length); });
}

/* ---------- お知らせ（アプリ内） ---------- */
S.inbox = []; S.inboxNew = 0; S.push = { ready: false }; S.trash = [];
function renderBell() {
  var b = $('#bell-badge'); if (!b) return;
  b.hidden = !S.inboxNew; b.textContent = S.inboxNew > 9 ? '9+' : String(S.inboxNew);
  $('#btn-bell').setAttribute('aria-label', S.inboxNew ? 'おしらせ（新しい' + S.inboxNew + '件）' : 'おしらせ');
}
function ago(ms) {
  var m = Math.floor((Date.now() - ms) / 60000);
  if (m < 1) return 'たった今'; if (m < 60) return m + '分前';
  var h = Math.floor(m / 60); if (h < 24) return h + '時間前';
  var d = new Date(ms); return (d.getMonth() + 1) + '/' + d.getDate();
}
var INBOX_TEXT = {
  add: function (n, who) { return '<b>' + esc(S.names[who]) + '</b>が「' + esc(n) + '」を追加したよ'; },
  mutual: function (n) { return '「' + esc(n) + '」は、ふたりともいきたい場所になったよ'; },
  went: function (n) { return '「' + esc(n) + '」が「2人でいった」になったよ'; },
  memory: function (n, who) { return '<b>' + esc(S.names[who]) + '</b>が「' + esc(n) + '」にひとこと書いたよ'; }
};
function openInbox() {
  renderPushRow();
  var ul = $('#inbox-list'), items = S.inbox || [];
  ul.innerHTML = items.map(function (x, i) {
    var f = INBOX_TEXT[x.type]; if (!f) return '';
    var ok = !!byId(x.placeId);
    return '<li><button type="button" class="ib-item' + (x.seen ? '' : ' fresh') + '" data-id="' + esc(x.placeId) + '"' + (ok ? '' : ' disabled') + '>' +
      avatar(x.who) + '<span class="ib-t">' + f(x.name, x.who) + '</span><time class="ib-time">' + ago(x.ms) + '</time></button></li>';
  }).join('');
  $('#inbox-empty').hidden = items.length > 0;
  $('#inbox').hidden = false;
  if (S.inboxNew) {
    S.inboxNew = 0; renderBell();
    call('inboxSeen').catch(function () {});
  }
}
var IOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
function pushSupported() { return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window; }
function b64ToU8(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var r = atob(s), o = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) o[i] = r.charCodeAt(i); return o; }
function renderPushRow() {
  var row = $('#push-row'), msg = $('#push-msg'), btn = $('#btn-push');
  if (!S.push || !S.push.ready) { row.hidden = true; return; }
  row.hidden = false; btn.hidden = false; btn.disabled = false; btn.className = 'btn primary';
  if (!pushSupported()) {
    msg.textContent = IOS ? 'ホーム画面に追加したアイコンから開くと、通知をオンにできるよ' : 'このブラウザでは通知が使えないよ';
    btn.hidden = true; return;
  }
  if (Notification.permission === 'denied') { msg.textContent = '通知がオフになってるよ。iPhoneの「設定」→「通知」→ このアプリ でオンにしてね'; btn.hidden = true; return; }
  if (S.push.mine && Notification.permission === 'granted') { msg.textContent = 'このiPhoneに通知が届くよ'; btn.textContent = '通知をオフにする'; btn.className = 'btn ghost'; btn.dataset.mode = 'off'; return; }
  msg.textContent = S.names[other()] + 'が追加したときなどに、このiPhoneへ知らせるよ'; btn.textContent = '通知をオンにする'; btn.dataset.mode = 'on';
}
function enablePush() {
  var btn = $('#btn-push'); btn.disabled = true; btn.textContent = '設定中…';
  Notification.requestPermission().then(function (perm) {
    if (perm !== 'granted') { toast('通知が許可されなかったよ'); return null; }
    return navigator.serviceWorker.ready.then(function (reg) {
      return reg.pushManager.getSubscription().then(function (s) {
        return s || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToU8(S.push.key) });
      });
    }).then(function (sub) { return call('pushSave', { sub: sub.toJSON() }); }).then(function (r) {
      if (!r.ok) throw new Error(r.error);
      S.push = r.push; toast(r.tested ? '通知をオンにしたよ。テスト通知を送ったよ' : 'オンにしたけど、テスト通知が届かなかったよ');
    });
  }).catch(function (e) { S.lastErr = String(e && e.message || e).slice(0, 60); toast(ng('通知をオンにできなかったよ')); })
    .then(renderPushRow);
}
function disablePush() {
  var btn = $('#btn-push'); btn.disabled = true;
  (pushSupported() ? navigator.serviceWorker.ready.then(function (reg) { return reg.pushManager.getSubscription(); }).then(function (s) { return s && s.unsubscribe(); }) : Promise.resolve())
    .catch(function () {}).then(function () { return call('pushOff'); }).then(function (r) { if (r.ok) S.push = r.push; toast('通知をオフにしたよ'); }).catch(function () { toast(ng('うまくいかなかったよ')); }).then(renderPushRow);
}
function closeInbox() { $('#inbox').hidden = true; }

/* ---------- 本音スワイプ ---------- */
var SW = { queue: [], i: 0, drag: null, busy: false, answered: 0 };
function swipeCandidates() {
  return S.places.filter(function (p) { return p.by !== S.me && p.tag !== 'went' && !p.passMine && !(p.temp[S.me] >= 1); });
}
function renderBanner() {
  var b = $('#swipe-banner'); if (!b) return;
  var n = swipeCandidates().length;
  b.hidden = n === 0;
  $('#swipe-banner-n').textContent = 'あと' + n + '件';
  $('#swipe-banner-t').textContent = S.names[other()] + 'が追加した場所は？';
}
function swipeCardHtml(p, pos) {
  var t = TAGS[p.tag] || TAGS.want;
  return '<div class="sw-card" data-pos="' + pos + '" data-tag="' + p.tag + '" data-id="' + esc(p.id) + '">' +
    '<div class="sw-stamp yes" aria-hidden="true">いきたい</div><div class="sw-stamp super" aria-hidden="true">めっちゃ！</div><div class="sw-stamp no" aria-hidden="true">うーん</div>' +
    '<div class="sw-by">' + avatar(p.by) + '<span>' + esc(S.names[p.by]) + 'が追加</span></div>' +
    '<h3 class="sw-name">' + esc(p.name) + '</h3>' +
    '<p class="sw-area">' + esc(p.area || p.address || '') + '</p>' +
    '<div class="sw-meta"><span class="sw-tag">' + tagIcon(p.tag, 14) + esc(t.label) + '</span>' + (p.source ? '<span class="sw-src">' + esc(p.source) + '</span>' : '') + '</div>' +
    (p.memo ? '<p class="sw-memo">' + esc(p.memo) + '</p>' : '') +
  '</div>';
}
function renderSwipe() {
  var st = $('#swipe-stage'), left = SW.queue.length - SW.i;
  $('#swipe-count').textContent = left > 0 ? 'あと' + left + '件' : '';
  if (left <= 0) {
    st.innerHTML = '<div class="sw-done"><p class="sw-done-t">ぜんぶ答えたよ</p><p class="sw-done-s">' + (SW.answered ? S.names[other()] + 'にも、あなたの本音が届くよ' : '') + '</p><button type="button" class="btn primary" id="sw-done-btn">もどる</button></div>';
    $('#swipe-actions').hidden = true; $('#swipe-hint').textContent = '';
    $('#sw-done-btn').addEventListener('click', closeSwipe);
    return;
  }
  $('#swipe-actions').hidden = false;
  var html = '';
  if (left > 1) html += swipeCardHtml(SW.queue[SW.i + 1], 'next');
  html += swipeCardHtml(SW.queue[SW.i], 'top');
  st.innerHTML = html;
  $('#swipe-hint').textContent = '右＝いきたい　上＝めっちゃ　左＝うーん（内緒）';
}
function openSwipe() {
  SW.queue = swipeCandidates(); SW.i = 0; SW.busy = false; SW.answered = 0;
  if (!SW.queue.length) return toast('いまは答える場所がないよ');
  $('#swipe').hidden = false; $('#sw-match').hidden = true;
  renderSwipe();
  setTimeout(function () { var b = $('#swipe-close'); b && b.focus({ preventScroll: true }); }, 50);
}
function closeSwipe() { $('#swipe').hidden = true; renderAll(); }
function swipeTop() { return $('#swipe-stage .sw-card[data-pos=top]'); }
function swipeAnswer(ans) {
  if (SW.busy) return;
  var el = swipeTop(); if (!el) return;
  var p = byId(el.dataset.id); if (!p) return;
  SW.busy = true;
  var w = window.innerWidth;
  var to = ans === 'pass' ? [-w * 1.3, 40, -18] : ans === '3' ? [0, -window.innerHeight, 0] : [w * 1.3, 40, 18];
  el.classList.add('fly'); el.dataset.ans = ans;
  el.style.transform = 'translate(' + to[0] + 'px,' + to[1] + 'px) rotate(' + to[2] + 'deg)';
  el.style.opacity = '0';
  SW.answered++;
  var lv = ans === 'pass' ? 0 : Number(ans), prev = p.temp[S.me], wasMutual = p.mutual;
  if (ans === 'pass') { p.passMine = true; }
  else { p.temp[S.me] = lv; p.mutual = p.temp.w >= 1 && p.temp.k >= 1; p.passMine = false; }
  var done = function () { SW.i++; SW.busy = false; renderSwipe(); };
  setTimeout(done, matchMedia('(prefers-reduced-motion: reduce)').matches ? 60 : 260);
  call('setTemp', ans === 'pass' ? { id: p.id, pass: true } : { id: p.id, temp: lv }).then(function (r) {
    if (!r.ok) throw new Error(r.error);
    if (r.place) { S.places = S.places.map(function (x) { return x.id === r.place.id ? r.place : x; }); }
    if (r.mutualNow || (!wasMutual && p.mutual && ans !== 'pass')) swipeMatch(p);
    lsSet('fl.cache', JSON.stringify({ places: S.places, me: S.me, names: S.names }));
  }).catch(function () {
    if (ans === 'pass') p.passMine = false; else { p.temp[S.me] = prev; p.mutual = wasMutual; }
    toast(ng('保存できなかったよ。もう一度ためしてね'));
  });
}
function swipeMatch(p) {
  var m = $('#sw-match');
  m.innerHTML = '<div class="sw-match-card"><div class="sw-match-ava">' + avatar('w') + '<span class="sw-match-heart" aria-hidden="true"><svg width="40" height="40" viewBox="0 0 24 24"><path d="' + HEART_PATH + '" fill="var(--heart)" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/></svg></span>' + avatar('k') + '</div>' +
    '<p class="sw-match-t">ふたりともいきたい！</p><p class="sw-match-n">' + esc(p.name) + '</p>' +
    '<button type="button" class="btn primary" id="sw-match-ok">つづける</button></div>';
  m.hidden = false; burst();
  $('#sw-match-ok').addEventListener('click', function () { m.hidden = true; var b = $('#swipe-actions button'); b && b.focus({ preventScroll: true }); });
  $('#sw-match-ok').focus({ preventScroll: true });
}
function bindInboxSwipe() {
  $('#btn-bell').addEventListener('click', openInbox);
  $('#btn-push').addEventListener('click', function () { if (this.dataset.mode === 'off') disablePush(); else enablePush(); });
  $$('[data-close]', $('#inbox')).forEach(function (b) { b.addEventListener('click', closeInbox); });
  $('#inbox-list').addEventListener('click', function (e) {
    var b = e.target.closest('.ib-item'); if (!b || b.disabled) return;
    var id = b.dataset.id; closeInbox(); showView('map'); select(id); var p = byId(id); if (p) fitOne(p);
  });
  $('#swipe-banner').addEventListener('click', openSwipe);
  $('#swipe-close').addEventListener('click', closeSwipe);
  $('#swipe-actions').addEventListener('click', function (e) { var b = e.target.closest('[data-ans]'); if (b) swipeAnswer(b.dataset.ans); });
  document.addEventListener('keydown', function (e) {
    if ($('#swipe').hidden || !$('#sw-match').hidden) { if (!$('#inbox').hidden && e.key === 'Escape') closeInbox(); return; }
    if (e.key === 'ArrowRight') swipeAnswer('2'); else if (e.key === 'ArrowUp') swipeAnswer('3'); else if (e.key === 'ArrowLeft') swipeAnswer('pass'); else if (e.key === 'Escape') closeSwipe();
  });
  var st = $('#swipe-stage');
  st.addEventListener('pointerdown', function (e) {
    var el = swipeTop(); if (!el || SW.busy || !el.contains(e.target)) return;
    SW.drag = { x: e.clientX, y: e.clientY, t: Date.now(), el: el, id: e.pointerId };
    el.classList.remove('fly'); el.classList.add('drag');
    try { el.setPointerCapture(e.pointerId); } catch (x) {}
  });
  st.addEventListener('pointermove', function (e) {
    var d = SW.drag; if (!d || e.pointerId !== d.id) return;
    var dx = e.clientX - d.x, dy = e.clientY - d.y;
    d.dx = dx; d.dy = dy;
    d.el.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(' + (dx / 18) + 'deg)';
    var up = dy < -40 && Math.abs(dy) > Math.abs(dx);
    d.el.style.setProperty('--sy', up ? Math.min(1, -dy / 100) : 0);
    d.el.style.setProperty('--sr', !up && dx > 0 ? Math.min(1, dx / 90) : 0);
    d.el.style.setProperty('--sl', !up && dx < 0 ? Math.min(1, -dx / 90) : 0);
  });
  function end(e) {
    var d = SW.drag; if (!d || (e && e.pointerId !== d.id)) return;
    SW.drag = null; d.el.classList.remove('drag');
    var dx = d.dx || 0, dy = d.dy || 0, v = Math.max(Math.abs(dx), Math.abs(dy)) / Math.max(1, Date.now() - d.t);
    var up = dy < -90 && Math.abs(dy) > Math.abs(dx);
    if (up || (v > 0.6 && dy < -40 && Math.abs(dy) > Math.abs(dx))) return swipeAnswer('3');
    if (dx > 90 || (v > 0.6 && dx > 30)) return swipeAnswer('2');
    if (dx < -90 || (v > 0.6 && dx < -30)) return swipeAnswer('pass');
    d.el.style.transform = ''; d.el.style.setProperty('--sy', 0); d.el.style.setProperty('--sr', 0); d.el.style.setProperty('--sl', 0);
  }
  st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
}

boot();


/* ---------- きせかえ ---------- */
var THEME_LIST = [
  { key: 'std',    name: '標準',       bg: '#FFF0F3', ink: '#4A2630', pins: ['#FF7DA3', '#7FCB93', '#FFC93C'], deco: 'pill', acc: '#FF7DA3', grid: false },
  { key: 'retro',  name: 'レトロPC',   bg: '#FFF4F1', ink: '#3A2A4D', pins: ['#FF8FB1', '#7FCB93', '#F5C33B'], deco: 'win',  acc: '#7FB0D5', grid: true },
  { key: 'cherry', name: 'さくらんぼ', bg: '#FFF8F0', ink: '#5A2433', pins: ['#C8344D', '#6FA6D8', '#F5C26B'], deco: 'pill', acc: '#C8344D', grid: true },
  { key: 'puni',   name: 'ぷにメモ',   bg: '#EEF0FD', ink: '#3F3A66', pins: ['#FF8FB1', '#8EA2EA', '#F5C33B'], deco: 'pill', acc: '#FFB3CB', grid: true },
  { key: 'ribbon', name: 'リボン',     bg: '#FFF6F3', ink: '#6B1424', pins: ['#C21F32', '#F4A0B5', '#7B2D4E'], deco: 'pill', acc: '#F7B7C4', grid: true },
  { key: 'pop',    name: 'ポップ',     bg: '#FFFFFF', ink: '#0F4C5C', pins: ['#FF6F7D', '#2DB8BD', '#0F4C5C'], deco: 'band', acc: '#3FD0D4', grid: false },
  { key: 'cool',   name: 'クール',     bg: '#DCEBFA', ink: '#1F3A93', pins: ['#FF6B3D', '#2F5DD8', '#12805C'], deco: 'pill', acc: '#2F5DD8', grid: true }
];
function applyTheme(key) {
  if (!PALETTES[key]) key = 'std';
  curTheme = key;
  document.documentElement.setAttribute('data-theme', key);
  var tc = { std: '#FFF0F3', retro: '#FFF4F1', cherry: '#FFF8F0', ribbon: '#FFF6F3', puni: '#EEF0FD', pop: '#3FD0D4', cool: '#DCEBFA' }[key];
  var m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', tc);
  [typeof map !== 'undefined' ? map : null, A && A.mini, MG && MG.map].forEach(function (mm) { if (mm) { try { applyCute(mm); } catch (e) {} } });
  if (typeof renderAll === 'function' && S.token) { try { renderTop(); renderPins(); renderCard(); } catch (e) {} }
  shapeFrame();
}
function loadTheme() { applyTheme(lsGet('fl.theme') || 'std'); }
function themeThumb(t) {
  var P = PALETTES[t.key];
  function drop(x, y, fill, heart, tag) {
    return '<g transform="translate(' + (x - 20) + ' ' + (y - 48) + ')">' + pinShape(t.key, fill, heart, tag) + '</g>';
  }
  var W = 358, H = 314, blocks = '';
  var xs = [0, 70, 150, 205, 290, W], ys = [0, 70, 130, 200, 260, H];
  for (var i = 0; i < 5; i++) for (var j = 0; j < 5; j++) {
    var col = (i === 3 && j === 0) || (i === 1 && j === 2) || (i === 0 && j === 3) ? P.green : P.landuse;
    blocks += '<rect x="' + (xs[i] + 6) + '" y="' + (ys[j] + 6) + '" width="' + (xs[i + 1] - xs[i] - 12) + '" height="' + (ys[j + 1] - ys[j] - 12) + '" rx="10" fill="' + col + '"/>';
  }
  blocks += '<path d="M-10 240C90 205 200 270 370 215L370 250C200 305 90 240 -10 275Z" fill="' + P.water + '"/>';
  var mapSvg = '<svg class="tt-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="' + W + '" height="' + H + '" fill="' + P.road + '"/>' + blocks +
    drop(100, 120, 'var(--pin-want)', true, 'want') + drop(230, 80, 'var(--pin-went)', false, 'went') + drop(270, 190, 'var(--pin-again)', false, 'again') + drop(60, 215, 'var(--pin-went)', false, 'went') + '</svg>';
  var wave = '', clip = '';
  if (t.key === 'pop') {
    var wp = wavyPath(W, H, 4, 28);
    clip = ' style="clip-path:path(\'' + wp + '\')"';
    wave = '<svg class="wv" width="' + W + '" height="' + H + '" aria-hidden="true"><path d="' + wp + '" fill="none" stroke="#FF6F7D" stroke-width="3.5"/></svg>';
  }
  var frame = '<span class="tt-map"' + clip + '>' + mapSvg + '<i class="fx fx1"></i><i class="fx fx2"></i>' + wave + '</span>';
  var cnt = '<span class="tt-cnt"><span><b style="background:var(--pin-want)"></b>3</span><span><b style="background:var(--pin-went)"></b>2</span><span><b style="background:var(--pin-again)"></b>2</span></span>';
  return '<span class="tt" data-theme="' + t.key + '"><span class="tt-in">' + frame +
    '<span class="tt-top"><span class="tt-who"><i></i>はるか</span>' + cnt + '</span>' +
    '<span class="tt-card card" data-title="珈琲 まるい">珈琲 まるい<em>両想い</em></span>' +
    '<span class="tt-tabs"><span class="on">マップ</span><span>リスト</span></span></span></span>';
}
function fitThumbs() {
  $$('.tt').forEach(function (el) { el.style.setProperty('--k', (el.clientWidth - 5) / 390); });
}
var saved = 'std', pick = 'std';
function openMenu() {
  var n = (S.trash || []).length;
  $('#mn-trash-n').textContent = n ? '（' + n + '件）' : '';
  $('#menu').hidden = false;
}
function closeMenu() { $('#menu').hidden = true; }
function openSettings() {
  saved = lsGet('fl.theme') || 'std'; pick = saved;
  renderThemeGrid();
  $('#settings').hidden = false;
  fitThumbs();
}
function renderThemeGrid() {
  $('#theme-grid').innerHTML = THEME_LIST.map(function (t) {
    var on = t.key === pick;
    return '<button type="button" class="theme-card' + (on ? ' on' : '') + '" data-k="' + t.key + '" aria-pressed="' + on + '">' +
      (on ? '<span class="theme-check"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' : '') +
      themeThumb(t) + '<span class="theme-name">' + t.name + '</span></button>';
  }).join('');
  fitThumbs();
}
function closeSettings(revert) {
  if (revert) applyTheme(saved);
  $('#settings').hidden = true;
}
function initSettings() {
  $('#btn-gear').addEventListener('click', openMenu);
  $$('[data-close]', $('#menu')).forEach(function (b) { b.addEventListener('click', closeMenu); });
  $('#mn-theme').addEventListener('click', function () { closeMenu(); openSettings(); });
  $('#mn-guide').addEventListener('click', function () { closeMenu(); openGuide(); });
  $('#mn-trash').addEventListener('click', function () { closeMenu(); openTrash(); });
  bindInboxSwipe(); bindMemory(); bindManage();
  $('#settings-back').addEventListener('click', function () { closeSettings(true); openMenu(); });
  $('#theme-grid').addEventListener('click', function (e) {
    var b = e.target.closest('[data-k]'); if (!b) return;
    pick = b.dataset.k; applyTheme(pick); renderThemeGrid();
  });
  $('#btn-theme-ok').addEventListener('click', function () { lsSet('fl.theme', pick); saved = pick; closeSettings(false); toast('デザインを変えたよ'); burst(); });
}

/* ---------- 地図の上のボタン：ズーム・住所さがし ---------- */
var searchPin = null;
function initMapTools() {
  $('#zoom-in').addEventListener('click', function () { map.zoomIn({ duration: 250 }); });
  $('#zoom-out').addEventListener('click', function () { map.zoomOut({ duration: 250 }); });
  $('#zoom-me').addEventListener('click', function () {
    if (!navigator.geolocation) return toast('この端末では現在地が使えないよ');
    var b = $('#zoom-me'); b.disabled = true;
    navigator.geolocation.getCurrentPosition(function (g) {
      b.disabled = false; showMe({ lat: g.coords.latitude, lng: g.coords.longitude });
      map.flyTo({ center: [S.pos.lng, S.pos.lat], zoom: Math.max(map.getZoom(), 15), duration: 600 });
    }, function () { b.disabled = false; toast('現在地をひらけなかったよ。設定で位置情報を許可してね'); }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 });
  });
  $('#addr-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var q = $('#addr-q').value.trim(); if (!q) return;
    var b = $('#addr-go'); b.disabled = true;
    call('search', { name: q, area: '', url: '' }).then(function (r) {
      b.disabled = false;
      var c = r && r.candidates && r.candidates[0];
      if (!c) { toast('見つからなかったよ。ちがう言い方でためしてね'); return; }
      select(null);
      map.flyTo({ center: [c.lng, c.lat], zoom: 16, duration: 700 });
      if (searchPin) searchPin.remove();
      var d = document.createElement('div'); d.className = 'search-pin'; d.setAttribute('aria-label', 'さがした場所');
      searchPin = new maplibregl.Marker({ element: d }).setLngLat([c.lng, c.lat]).addTo(map);
      toast(c.address || q);
    }).catch(function () { b.disabled = false; toast(ng('つながらなかったよ。もう一度ためしてね')); });
  });
  map.on('click', function () { if (searchPin) { searchPin.remove(); searchPin = null; } });
}


/* ---------- ポップ：地図のふちをなみなみにする ---------- */
function wavyPath(w, h, amp, wl) {
  function edge(x0, y0, x1, y1) {
    var L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(L / wl)), out = '', nx = -(y1 - y0) / L, ny = (x1 - x0) / L;
    for (var i = 0; i < n; i++) {
      var ax = x0 + (x1 - x0) * (i + .5) / n, ay = y0 + (y1 - y0) * (i + .5) / n, sg = i % 2 === 0 ? 1 : -1;
      var ex = x0 + (x1 - x0) * (i + 1) / n, ey = y0 + (y1 - y0) * (i + 1) / n;
      out += 'Q' + (ax + nx * amp * sg * 2).toFixed(1) + ' ' + (ay + ny * amp * sg * 2).toFixed(1) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1) + ' ';
    }
    return out;
  }
  var a = amp + 2, r = a + 10;
  return 'M' + r + ' ' + a + ' ' + edge(r, a, w - r, a) + 'Q' + (w - a) + ' ' + a + ' ' + (w - a) + ' ' + r + ' ' + edge(w - a, r, w - a, h - r) +
    'Q' + (w - a) + ' ' + (h - a) + ' ' + (w - r) + ' ' + (h - a) + ' ' + edge(w - r, h - a, r, h - a) +
    'Q' + a + ' ' + (h - a) + ' ' + a + ' ' + (h - r) + ' ' + edge(a, h - r, a, r) + 'Q' + a + ' ' + a + ' ' + r + ' ' + a + 'Z';
}
function shapeFrame() {
  var f = document.getElementById('mapframe'); if (!f) return;
  var old = f.querySelector('.wv'); if (old) old.remove();
  f.style.clipPath = '';
  if (curTheme !== 'pop') return;
  var w = f.clientWidth, h = f.clientHeight; if (!w || !h) return;
  var p = wavyPath(w, h, 4, 28);
  f.style.clipPath = "path('" + p + "')";
  var NS = 'http://www.w3.org/2000/svg', sv = document.createElementNS(NS, 'svg');
  sv.setAttribute('class', 'wv'); sv.setAttribute('width', w); sv.setAttribute('height', h); sv.setAttribute('aria-hidden', 'true');
  var pa = document.createElementNS(NS, 'path');
  pa.setAttribute('d', p); pa.setAttribute('fill', 'none'); pa.setAttribute('stroke', '#FF6F7D'); pa.setAttribute('stroke-width', '3.5');
  sv.appendChild(pa); f.appendChild(sv);
}
(function () {
  var f = document.getElementById('mapframe'), last = '';
  if (window.ResizeObserver && f) new ResizeObserver(function () {
    var k = f.clientWidth + 'x' + f.clientHeight; if (k === last) return; last = k; shapeFrame();
    if (typeof map !== 'undefined' && map) map.resize();
  }).observe(f);
})();
