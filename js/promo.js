/* ============================================================
   Agrosoft — OMBee promo
   The large promo popup opens once per browser session on entry,
   and a small pulsing launcher button stays in the bottom corner:
   clicking it reopens the popup at any time. The button does two
   color-flashing spins on page load (via the Web Animations API,
   so reduced-motion CSS cannot silently cancel it).
   ============================================================ */
(function () {
  'use strict';

  var KEY = 'ombee-promo-v3';
  var EN = (document.documentElement.lang || 'he').toLowerCase().indexOf('en') === 0;
  var PRE = EN ? '../' : '';
  var T = EN ? {
    open: 'OMBee - site design offer', close: 'Close',
    title: 'Contact us now', sub: 'Get a quote and start a project', btn: 'Contact Us',
    alt: 'OMBee - graphic design and website building for businesses'
  } : {
    open: 'OMBee - הצעה לעיצוב ובניית אתר', close: 'סגירה',
    title: 'יצירת קשר עכשיו', sub: 'לקבלת הצעה והתחלת פרויקט', btn: 'ליצירת קשר',
    alt: 'OMBee - עיצוב גרפי ובניית אתרים לעסקים'
  };

  var css = [
    /* launcher button */
    '.ombee-fab{position:fixed;bottom:22px;right:22px;z-index:10040;width:54px;height:54px;border-radius:50%;border:none;cursor:pointer;',
    'background:linear-gradient(135deg,#015CFD,#2F80FF);color:#fff;display:flex;align-items:center;justify-content:center;',
    'box-shadow:0 6px 20px rgba(1,92,253,.4);transition:transform .25s ease;',
    'animation:ombee-pulse 2.6s ease-out 2.6s infinite}',
    '.ombee-fab:hover{transform:scale(1.1)}',
    '.ombee-fab:focus-visible{outline:3px solid #00164D;outline-offset:3px}',
    '.ombee-fab svg{width:26px;height:26px}',
    '@keyframes ombee-pulse{0%{box-shadow:0 6px 20px rgba(1,92,253,.4),0 0 0 0 rgba(1,92,253,.45)}',
    '70%{box-shadow:0 6px 20px rgba(1,92,253,.4),0 0 0 16px rgba(1,92,253,0)}',
    '100%{box-shadow:0 6px 20px rgba(1,92,253,.4),0 0 0 0 rgba(1,92,253,0)}}',
    /* large centered popup */
    '.ombee-pop-overlay{position:fixed;inset:0;z-index:10050;background:rgba(0,22,77,.55);display:flex;align-items:center;justify-content:center;padding:20px;opacity:0;visibility:hidden;transition:opacity .3s ease,visibility .3s ease}',
    '.ombee-pop-overlay.show{opacity:1;visibility:visible}',
    '.ombee-pop{position:relative;background:#fff;border-radius:18px;max-width:640px;width:94vw;box-shadow:0 24px 70px rgba(0,22,77,.45);overflow:hidden;transform:translateY(16px);transition:transform .3s ease;direction:' + (EN ? 'ltr' : 'rtl') + '}',
    '.ombee-pop-overlay.show .ombee-pop{transform:none}',
    '.ombee-pop>img{display:block;width:100%;height:auto}',
    '.ombee-pop-close{position:absolute;top:10px;' + (EN ? 'right' : 'left') + ':10px;width:32px;height:32px;border-radius:50%;border:none;background:rgba(255,255,255,.9);color:#00164D;font-size:1rem;cursor:pointer;box-shadow:0 2px 10px rgba(0,22,77,.25);display:flex;align-items:center;justify-content:center}',
    '.ombee-pop-close:hover{background:#015CFD;color:#fff}',
    '.ombee-pop-foot{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:16px 22px 18px}',
    '.ombee-pop-txt strong{display:block;font-size:1.15rem;font-weight:900;color:#00164D}',
    '.ombee-pop-txt span{font-size:.9rem;color:#4b5a7a}',
    '.ombee-pop-actions{display:flex;align-items:center;gap:14px}',
    '.ombee-pop-btn{background:linear-gradient(135deg,#015CFD,#2F80FF);color:#fff;padding:12px 26px;border-radius:12px;font-weight:800;font-size:.95rem;text-decoration:none;box-shadow:0 6px 18px rgba(1,92,253,.4);transition:.2s;white-space:nowrap}',
    '.ombee-pop-btn:hover{filter:brightness(.93);transform:translateY(-1px)}',
    '.ombee-pop-site{color:#015CFD;font-weight:800;font-size:.95rem;text-decoration:none;direction:ltr}',
    '.ombee-pop-site:hover{text-decoration:underline}',
    'body:has(.mob-menu.open) .ombee-fab{opacity:0;pointer-events:none}',
    '@media(max-width:600px){',
    '.ombee-fab{bottom:16px;right:16px;width:48px;height:48px}',
    '.ombee-fab svg{width:23px;height:23px}',
    '.ombee-pop-foot{flex-direction:column;align-items:stretch;text-align:center}',
    '.ombee-pop-actions{justify-content:center}',
    '}',
    '@media print{.ombee-fab,.ombee-pop-overlay{display:none!important}}'
  ].join('');
  var styleEl = document.createElement('style');
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  /* launcher button */
  var fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'ombee-fab';
  fab.setAttribute('aria-label', T.open);
  fab.setAttribute('aria-haspopup', 'dialog');
  fab.setAttribute('aria-expanded', 'false');
  fab.title = 'OMBee';
  fab.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 20L15 9"/>' +
    '<path d="M17.5 2.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" fill="currentColor"/>' +
    '<path d="M9 3.5l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5z" fill="currentColor"/>' +
    '<path d="M19.5 12l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4z" fill="currentColor"/></svg>';
  document.body.appendChild(fab);

  /* entry spin, once per page load */
  setTimeout(function () {
    if (!fab.animate) return;
    fab.animate([
      { transform: 'rotate(0deg) scale(1)', filter: 'hue-rotate(0deg)' },
      { transform: 'rotate(180deg) scale(1.15)', filter: 'hue-rotate(120deg)' },
      { transform: 'rotate(360deg) scale(1)', filter: 'hue-rotate(0deg)' },
      { transform: 'rotate(540deg) scale(1.15)', filter: 'hue-rotate(120deg)' },
      { transform: 'rotate(720deg) scale(1)', filter: 'hue-rotate(0deg)' }
    ], { duration: 1500, easing: 'cubic-bezier(.45,.05,.35,1)' });
  }, 900);

  /* large popup */
  var pop = document.createElement('div');
  pop.className = 'ombee-pop-overlay';
  pop.innerHTML =
    '<div class="ombee-pop" role="dialog" aria-modal="true" aria-label="' + T.open + '">' +
      '<button class="ombee-pop-close" type="button" aria-label="' + T.close + '">✕</button>' +
      '<img src="' + PRE + 'images/ombee-promo.webp?v=2" alt="' + T.alt + '" decoding="async">' +
      '<div class="ombee-pop-foot">' +
        '<div class="ombee-pop-txt"><strong>' + T.title + '</strong><span>' + T.sub + '</span></div>' +
        '<div class="ombee-pop-actions">' +
          '<a class="ombee-pop-btn" href="https://ombee.co.il/contact.html" target="_blank" rel="noopener">' + T.btn + '</a>' +
          '<a class="ombee-pop-site" href="https://ombee.co.il" target="_blank" rel="noopener">ombee.co.il</a>' +
        '</div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(pop);

  function setOpen(open) {
    pop.classList.toggle('show', open);
    fab.setAttribute('aria-expanded', String(open));
    if (open) { try { sessionStorage.setItem(KEY, '1'); } catch (e) {} }
  }

  /* auto-open once per session */
  var seen = false;
  try { seen = !!sessionStorage.getItem(KEY); } catch (e) {}
  if (!seen) setTimeout(function () { setOpen(true); }, 1400);

  fab.addEventListener('click', function (e) {
    e.stopPropagation();
    setOpen(!pop.classList.contains('show'));
  });
  pop.addEventListener('click', function (e) {
    if (e.target === pop || e.target.closest('.ombee-pop-close')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  Array.prototype.forEach.call(pop.querySelectorAll('a'), function (a) {
    a.addEventListener('click', function () { setOpen(false); });
  });
})();
