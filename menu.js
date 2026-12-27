/* Mobile menu toggle for the header navigation (only visible below 760px). */
(function () {
  var header = document.querySelector('header .header-inner');
  var nav = header && header.querySelector('nav');
  if (!header || !nav) return;
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var L = en ? { open: 'Menu', close: 'Close', label: 'Menu' } : { open: 'Μενού', close: 'Κλείσιμο', label: 'Μενού' };
  if (!nav.id) nav.id = 'site-nav';

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'menu-btn';
  btn.setAttribute('aria-controls', nav.id);
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-label', L.label);
  var icon = document.createElement('span');
  icon.className = 'menu-ico';
  icon.setAttribute('aria-hidden', 'true');
  var text = document.createElement('span');
  text.className = 'menu-txt';
  btn.appendChild(icon);
  btn.appendChild(text);

  function setOpen(open) {
    header.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    icon.textContent = open ? '\u2715' : '\u2630';
    text.textContent = open ? L.close : L.open;
  }
  setOpen(false);

  var theme = header.querySelector('.theme-btn');
  header.insertBefore(btn, theme ? theme.nextSibling : null);
  header.classList.add('has-menu-btn');

  btn.addEventListener('click', function () {
    setOpen(!header.classList.contains('menu-open'));
  });
  document.addEventListener('click', function (e) {
    if (!header.classList.contains('menu-open')) return;
    if (header.contains(e.target)) return;
    setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && header.classList.contains('menu-open')) {
      setOpen(false);
      btn.focus();
    }
  });
  var mq = window.matchMedia('(min-width: 760px)');
  var onChange = function (e) { if (e.matches) setOpen(false); };
  btn.addEventListener('click', function () {
    if (!header.classList.contains('menu-open')) {
      var d = nav.querySelector('.nav-drop.is-open');
      if (d) { d.classList.remove('is-open'); var b = d.querySelector('.nav-drop-btn'); if (b) b.setAttribute('aria-expanded', 'false'); }
    }
  });
  if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
})();

/* Apps submenu (Εφαρμογές / Apps): click to open on desktop and mobile,
   hover/focus on desktop with a mouse, closes on Escape or outside click. */
(function () {
  var drop = document.querySelector('header nav .nav-drop');
  if (!drop) return;
  var btn = drop.querySelector('.nav-drop-btn');
  if (!btn) return;
  var desktop = window.matchMedia('(min-width: 760px)');
  var hoverable = window.matchMedia('(hover: hover) and (pointer: fine)');
  var dismissed = false; /* closed on purpose while still hovered/focused */
  var pinned = false;    /* opened by click, so hover-out logic leaves it alone until leave */

  function isOpen() { return drop.classList.contains('is-open'); }
  function setOpen(open) {
    drop.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (!open) pinned = false;
  }
  function hoverMode() { return desktop.matches && hoverable.matches; }

  btn.addEventListener('click', function () {
    if (isOpen() && !pinned && hoverMode() && drop.matches(':hover')) {
      pinned = true; /* hover already opened it: keep it open */
      return;
    }
    if (isOpen()) { setOpen(false); dismissed = true; }
    else { dismissed = false; pinned = true; setOpen(true); }
  });
  drop.addEventListener('mouseenter', function () {
    if (!hoverMode() || dismissed) return;
    setOpen(true);
  });
  drop.addEventListener('mouseleave', function () {
    if (!hoverMode()) return;
    dismissed = false;
    if (drop.contains(document.activeElement)) return;
    setOpen(false);
  });
  drop.addEventListener('focusin', function (e) {
    if (!desktop.matches || dismissed) return;
    if (e.target === btn && !btn.matches(':focus-visible')) return;
    setOpen(true);
  });
  drop.addEventListener('focusout', function (e) {
    if (e.relatedTarget && drop.contains(e.relatedTarget)) return;
    dismissed = false;
    if (hoverMode() && drop.matches(':hover')) return;
    if (desktop.matches) setOpen(false);
  });
  document.addEventListener('click', function (e) {
    if (!isOpen() || drop.contains(e.target)) return;
    setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !isOpen()) return;
    e.stopPropagation();
    setOpen(false);
    dismissed = true;
    btn.focus();
  }, true);
  var onMq = function () { setOpen(false); dismissed = false; };
  if (desktop.addEventListener) desktop.addEventListener('change', onMq); else if (desktop.addListener) desktop.addListener(onMq);
})();
