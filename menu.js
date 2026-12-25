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
  if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
})();
