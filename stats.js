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

    var OIKOS_KNOWN_WORDS = ['tiktok', 'facebook', 'instagram', 'telegram', 'viber', 'reddit', 'pinterest', 'sofisstore', 'play', 'pwastore', 'invite', 'vibez', 'eftiaksa', 'google', 'bing', 'duckduckgo', 'yahoo', 'x', 'youtube', 'linkedin', 'github', 'alternativeto', 'dwrean', 'oikoslabs', 'other', 'direct'];
    function oikosKnown(h) {
      var rules = [
        ['vibez', ['vibez.gr']],
        ['eftiaksa', ['eftiaksa.gr', 'eftiaxa.gr']],
        ['bing', ['bing.com']],
        ['duckduckgo', ['duckduckgo.com', 'duck.com']],
        ['facebook', ['facebook.com', 'fb.com', 'fb.me', 'messenger.com']],
        ['instagram', ['instagram.com']],
        ['tiktok', ['tiktok.com']],
        ['reddit', ['reddit.com', 'redd.it']],
        ['telegram', ['telegram.org', 'telegram.me', 't.me']],
        ['viber', ['viber.com']],
        ['x', ['x.com', 'twitter.com', 't.co']],
        ['youtube', ['youtube.com', 'youtu.be', 'youtube-nocookie.com']],
        ['linkedin', ['linkedin.com', 'lnkd.in']],
        ['pinterest', ['pinterest.com', 'pin.it']],
        ['github', ['github.com']],
        ['alternativeto', ['alternativeto.net']],
        ['dwrean', ['dwrean.net', 'dwrean.gr']]
      ];
      if (h === 'google' || /^google\.(com?\.)?[a-z]{2,3}$/.test(h) || /\.google\.(com?\.)?[a-z]{2,3}$/.test(h) || h.indexOf('googlequicksearchbox') !== -1) return 'google';
      if (h === 'yahoo' || /^yahoo\.(com?\.)?[a-z]{2,3}$/.test(h) || /\.yahoo\.(com?\.)?[a-z]{2,3}$/.test(h)) return 'yahoo';
      if (h === 'pinterest' || /(^|\.)pinterest\.(com?\.)?[a-z]{2,3}$/.test(h)) return 'pinterest';
      for (var i = 0; i < rules.length; i++) {
        var name = rules[i][0], doms = rules[i][1];
        if (h === name && name !== 'x') return name;
        for (var j = 0; j < doms.length; j++) {
          var d = doms[j];
          if (h === d || h.slice(-(d.length + 1)) === '.' + d) return name;
        }
      }
      if (/^(com|org)\./.test(h)) {
        if (h.indexOf('facebook') !== -1) return 'facebook';
        if (h.indexOf('instagram') !== -1) return 'instagram';
        if (h.indexOf('telegram') !== -1) return 'telegram';
        if (h.indexOf('reddit') !== -1) return 'reddit';
        if (h.indexOf('twitter') !== -1) return 'x';
        if (h.indexOf('viber') !== -1) return 'viber';
        if (h.indexOf('pinterest') !== -1) return 'pinterest';
        if (h.indexOf('linkedin') !== -1) return 'linkedin';
        if (h.indexOf('youtube') !== -1) return 'youtube';
      }
      if (h === 'twitter') return 'x';
      if (h === 'eftiaksa_gr' || h === 'eftiaksagr' || h === 'eftiaxa') return 'eftiaksa';
      if (h === 'vibez_gr' || h === 'vibezgr') return 'vibez';
      return '';
    }
    function oikosCleanHost(h) {
      h = String(h || '').toLowerCase().replace(/\.$/, '');
      var prev;
      do { prev = h; h = h.replace(/^(www\d?|m|mobile)\./, ''); } while (h !== prev);
      if (!h || h.length > 60) return '';
      if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(h)) return '';
      if (/^\d+(\.\d+){3}$/.test(h)) return '';
      if (!/[a-z]/.test(h.split('.').pop())) return '';
      if (h === 'localhost' || /\.(localhost|local|internal|lan|home|arpa)$/.test(h)) return '';
      return h;
    }
    function normalizeOikosSource(raw, selfHost) {
      var s = String(raw == null ? '' : raw).trim().toLowerCase();
      if (!s) return 'direct';
      if (s.length > 300) return 'other';
      if (/^[a-z][a-z0-9+.-]*:\/\//.test(s)) {
        var m = /^[a-z][a-z0-9+.-]*:\/\/([^\/?#]*)/.exec(s);
        s = m ? m[1] : '';
        if (!s) return 'other';
      }
      if (s.indexOf('@') !== -1) s = s.slice(s.lastIndexOf('@') + 1);
      s = s.split(/[\/?#]/)[0].replace(/:\d+$/, '');
      if (!s) return 'other';
      if (s === 'oikoslabs.github.io' || (selfHost && s === String(selfHost).toLowerCase())) return 'direct';
      if (OIKOS_KNOWN_WORDS.indexOf(s) !== -1) return s;
      var stripped = s.replace(/^(www\d?|m|mobile)\./, '');
      if (stripped === 'oikoslabs.github.io') return 'direct';
      var k = oikosKnown(s) || oikosKnown(stripped);
      if (k) return k;
      return oikosCleanHost(s) || 'other';
    }

    function fromReferrer() {
      var ref = '';
      try { ref = document.referrer || ''; } catch (e) { ref = ''; }
      if (!ref) return 'direct';
      return normalizeOikosSource(ref, host);
    }

    function source() {
      var params = new URLSearchParams(loc.search || '');
      var raw = params.get('src') || params.get('utm_source') || '';
      if (raw) return normalizeOikosSource(raw);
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
