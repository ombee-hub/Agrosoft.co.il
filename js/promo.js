/* ============================================================
   Agrosoft — OMBee promo launcher
   Nothing opens by itself: a small pulsing button sits in the
   bottom corner, and clicking it opens the promo card. Clicking
   the X, outside the card, or Escape closes it.
   ============================================================ */
(function () {
  'use strict';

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
    'animation:ombee-intro 1.5s cubic-bezier(.45,.05,.35,1) .9s 1 both,ombee-pulse 2.6s ease-out 2.6s infinite}',
    '.ombee-fab:hover{transform:scale(1.1)}',
    '.ombee-fab:focus-visible{outline:3px solid #00164D;outline-offset:3px}',
    '.ombee-fab svg{width:26px;height:26px}',
    '@keyframes ombee-intro{0%{transform:rotate(0) scale(1)}',
    '25%{filter:hue-rotate(120deg);transform:rotate(180deg) scale(1.15)}',
    '50%{filter:hue-rotate(0deg);transform:rotate(360deg) scale(1)}',
    '75%{filter:hue-rotate(120deg);transform:rotate(540deg) scale(1.15)}',
    '100%{filter:hue-rotate(0deg);transform:rotate(720deg) scale(1)}}',
    '@keyframes ombee-pulse{0%{box-shadow:0 6px 20px rgba(1,92,253,.4),0 0 0 0 rgba(1,92,253,.45)}',
    '70%{box-shadow:0 6px 20px rgba(1,92,253,.4),0 0 0 16px rgba(1,92,253,0)}',
    '100%{box-shadow:0 6px 20px rgba(1,92,253,.4),0 0 0 0 rgba(1,92,253,0)}}',
    '@media(prefers-reduced-motion:reduce){.ombee-fab{animation:none}}',
    /* promo card, opens above the button */
    '.ombee-card{position:fixed;bottom:88px;right:22px;z-index:10041;width:320px;max-width:calc(100vw - 44px);',
    'background:#fff;border-radius:16px;box-shadow:0 18px 50px rgba(0,22,77,.35);overflow:hidden;',
    'opacity:0;transform:translateY(16px);pointer-events:none;transition:opacity .3s ease,transform .3s ease;direction:' + (EN ? 'ltr' : 'rtl') + '}',
    '.ombee-card.show{opacity:1;transform:none;pointer-events:auto}',
    '.ombee-card>img{display:block;width:100%;height:auto}',
    '.ombee-card-close{position:absolute;top:8px;' + (EN ? 'right' : 'left') + ':8px;width:28px;height:28px;border-radius:50%;border:none;',
    'background:rgba(255,255,255,.92);color:#00164D;font-size:.9rem;cursor:pointer;box-shadow:0 2px 8px rgba(0,22,77,.25);',
    'display:flex;align-items:center;justify-content:center}',
    '.ombee-card-close:hover{background:#015CFD;color:#fff}',
    '.ombee-card-body{padding:12px 16px 14px}',
    '.ombee-card-body strong{display:block;font-size:1rem;font-weight:900;color:#00164D}',
    '.ombee-card-body span{display:block;font-size:.82rem;color:#4b5a7a;margin-bottom:10px}',
    '.ombee-card-actions{display:flex;align-items:center;gap:12px}',
    '.ombee-card-btn{background:linear-gradient(135deg,#015CFD,#2F80FF);color:#fff;padding:9px 20px;border-radius:10px;',
    'font-weight:800;font-size:.86rem;text-decoration:none;box-shadow:0 5px 14px rgba(1,92,253,.35);transition:.2s;white-space:nowrap}',
    '.ombee-card-btn:hover{filter:brightness(.93)}',
    '.ombee-card-site{color:#015CFD;font-weight:800;font-size:.86rem;text-decoration:none;direction:ltr}',
    '.ombee-card-site:hover{text-decoration:underline}',
    'body:has(.mob-menu.open) .ombee-fab,body:has(.mob-menu.open) .ombee-card{opacity:0;pointer-events:none}',
    '@media(max-width:600px){',
    '.ombee-fab{bottom:16px;right:16px;width:48px;height:48px}',
    '.ombee-fab svg{width:23px;height:23px}',
    '.ombee-card{right:10px;left:10px;bottom:76px;width:auto;display:flex;align-items:center}',
    '.ombee-card>img{width:108px;height:auto;flex:none;align-self:stretch;object-fit:cover}',
    '.ombee-card-body{padding:10px 12px;flex:1}',
    '.ombee-card-body strong{font-size:.92rem}',
    '.ombee-card-body span{font-size:.76rem;margin-bottom:8px}',
    '.ombee-card-btn{padding:8px 14px;font-size:.8rem}',
    '.ombee-card-site{font-size:.8rem}',
    '}',
    '@media print{.ombee-fab,.ombee-card{display:none}}'
  ].join('');
  var styleEl = document.createElement('style');
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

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

  var card = document.createElement('div');
  card.className = 'ombee-card';
  card.setAttribute('role', 'dialog');
  card.setAttribute('aria-label', T.open);
  card.innerHTML =
    '<img src="' + PRE + 'images/ombee-promo.webp?v=2" alt="' + T.alt + '" loading="lazy" decoding="async">' +
    '<button class="ombee-card-close" type="button" aria-label="' + T.close + '">✕</button>' +
    '<div class="ombee-card-body">' +
      '<strong>' + T.title + '</strong><span>' + T.sub + '</span>' +
      '<div class="ombee-card-actions">' +
        '<a class="ombee-card-btn" href="https://ombee.co.il/contact.html" target="_blank" rel="noopener">' + T.btn + '</a>' +
        '<a class="ombee-card-site" href="https://ombee.co.il" target="_blank" rel="noopener">ombee.co.il</a>' +
      '</div>' +
    '</div>';
  document.body.appendChild(card);

  function setOpen(open) {
    card.classList.toggle('show', open);
    fab.setAttribute('aria-expanded', String(open));
  }
  fab.addEventListener('click', function (e) {
    e.stopPropagation();
    setOpen(!card.classList.contains('show'));
  });
  card.querySelector('.ombee-card-close').addEventListener('click', function () { setOpen(false); });
  document.addEventListener('click', function (e) {
    if (!card.contains(e.target) && e.target !== fab && !fab.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  Array.prototype.forEach.call(card.querySelectorAll('a'), function (a) {
    a.addEventListener('click', function () { setOpen(false); });
  });
})();
