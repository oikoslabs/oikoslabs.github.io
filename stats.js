/* Oikos Labs anonymous visit count. No cookies, no personal data.
   One count per app per browser session. Localhost and file:// are ignored. */
(function () {
  try {
    var loc = location;
    if (!loc || loc.protocol === 'file:') return;
    var host = String(loc.hostname || '');
    if (host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || host === '::1') return;

    var path = String(loc.pathname || '/');
    // Emergency view of a scanned SOS QR: do not count, even after the page strips #d=.
    if (path.indexOf('/sos') === 0) {
      if (String(loc.hash || '').indexOf('#d=') === 0) return;
      if (document.body && document.body.classList.contains('emergency')) return;
    }

    function appFromPath(p) {
      p = String(p || '/').replace(/\/index\.html$/i, '/');
      if (p === '/' || p === '/en' || p === '/en/') return 'home';
      if (/^\/(en\/)?spitothiki(\.html)?$/.test(p)) return 'spitothiki_page';
      if (p === '/sos' || p.indexOf('/sos/') === 0) return 'sos';
      if (p === '/mythologia' || p.indexOf('/mythologia/') === 0) return 'mythologia';
      if (/^\/epistoles([-.].*)?(\.html)?$/.test(p) || p.indexOf('/epistoles') === 0) return 'epistoles';
      if (/^\/kataggelia(\.html)?$/.test(p)) return 'kataggelia';
      if (p === '/odigoi' || p.indexOf('/odigoi/') === 0) return 'odigoi';
      if (/^\/(en\/)?monlogistics(\.html)?$/.test(p)) return 'monlogistics';
      return 'other';
    }

    function norm(raw) {
      var s = String(raw || '').trim().toLowerCase();
      if (!s) return '';
      if (s === 'vibez.gr' || s === 'www.vibez.gr' || s === 'vibez_gr' || s === 'vibezgr') return 'vibez';
      if (s === 'eftiaksa.gr' || s === 'www.eftiaksa.gr' || s === 'eftiaksa_gr' || s === 'eftiaksagr' || s === 'eftiaxa' || s === 'eftiaxa.gr') return 'eftiaksa';
      if (s === 'google' || s.indexOf('google.') === 0 || s.indexOf('.google.') !== -1) return 'google';
      var known = ['tiktok', 'facebook', 'instagram', 'telegram', 'viber', 'reddit', 'pinterest', 'vibez', 'eftiaksa', 'google', 'bing', 'direct', 'other'];
      if (known.indexOf(s) !== -1) return s;
      return 'other';
    }

    function fromReferrer() {
      var ref = '';
      try { ref = document.referrer || ''; } catch (e) { ref = ''; }
      if (!ref) return 'direct';
      var u;
      try { u = new URL(ref); } catch (e) { return 'other'; }
      var h = String(u.hostname || '').toLowerCase();
      if (!h || h === host || h === 'oikoslabs.github.io') return 'direct';
      if (h === 'eftiaksa.gr' || h === 'www.eftiaksa.gr') return 'eftiaksa';
      if (h === 'vibez.gr' || h === 'www.vibez.gr') return 'vibez';
      if (h === 'google.com' || h.indexOf('.google.') !== -1 || h.indexOf('google.') === 0) return 'google';
      if (h === 'bing.com' || h.indexOf('.bing.com') !== -1) return 'bing';
      if (h.indexOf('facebook.') !== -1 || h === 'fb.com' || h.indexOf('.fb.com') !== -1) return 'facebook';
      if (h.indexOf('instagram.') !== -1) return 'instagram';
      if (h.indexOf('tiktok.') !== -1) return 'tiktok';
      if (h.indexOf('reddit.') !== -1) return 'reddit';
      if (h.indexOf('t.me') === 0 || h.indexOf('telegram.') !== -1) return 'telegram';
      if (h.indexOf('viber.') !== -1) return 'viber';
      return 'other';
    }

    function source() {
      var params = new URLSearchParams(loc.search || '');
      var raw = params.get('src') || params.get('utm_source') || '';
      if (raw) return norm(raw) || 'other';
      return fromReferrer();
    }

    var app = appFromPath(path);
    var key = 'oikos_visit:' + app;
    try {
      if (sessionStorage.getItem(key) === '1') return;
      sessionStorage.setItem(key, '1');
    } catch (e) {}

    var payload = { e: 'oikos_visit', app: app, src: source() };
    var params = new URLSearchParams(loc.search || '');
    if (params.get('oikos_test') === '1') payload.t = 1;
    var body = JSON.stringify(payload);
    var url = 'https://spitothiki-stats.cornerstore553.workers.dev/e';
    var sent = false;
    try {
      if (navigator.sendBeacon) {
        sent = navigator.sendBeacon(url, new Blob([body], { type: 'text/plain' }));
      }
    } catch (e) { sent = false; }
    if (!sent && typeof fetch === 'function') {
      fetch(url, {
        method: 'POST',
        body: body,
        headers: { 'content-type': 'text/plain' },
        credentials: 'omit',
        keepalive: true,
        referrerPolicy: 'no-referrer'
      }).catch(function () {});
    }
  } catch (e) {}
})();
