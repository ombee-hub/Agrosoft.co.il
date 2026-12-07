/* ============================================================
   Agrosoft — OMBee promo popup
   Appears once per browser session, on whatever page the visitor
   lands on first. Self-contained: injects its own styles and
   markup, remembers the visit in sessionStorage.
   ============================================================ */
(function () {
  'use strict';

  var seen = false;
  try { seen = !!sessionStorage.getItem('ombee-promo-v2'); } catch (e) {}
  if (seen) return;

  var EN = (document.documentElement.lang || 'he').toLowerCase().indexOf('en') === 0;
  var PRE = EN ? '../' : '';

  var css = [
    '.ombee-pop-overlay{position:fixed;inset:0;z-index:10050;background:rgba(0,22,77,.55);display:flex;align-items:center;justify-content:center;padding:20px;opacity:0;visibility:hidden;transition:opacity .3s ease,visibility .3s ease}',
    '.ombee-pop-overlay.show{opacity:1;visibility:visible}',
    '.ombee-pop{position:relative;background:#fff;border-radius:18px;max-width:640px;width:94vw;box-shadow:0 24px 70px rgba(0,22,77,.45);overflow:hidden;transform:translateY(16px);transition:transform .3s ease}',
    '.ombee-pop-overlay.show .ombee-pop{transform:none}',
    '.ombee-pop>img{display:block;width:100%;height:auto}',
    '.ombee-pop-close{position:absolute;top:10px;left:10px;width:32px;height:32px;border-radius:50%;border:none;background:rgba(255,255,255,.9);color:#00164D;font-size:1rem;cursor:pointer;box-shadow:0 2px 10px rgba(0,22,77,.25);display:flex;align-items:center;justify-content:center}',
    '.ombee-pop-close:hover{background:#015CFD;color:#fff}',
    '.ombee-pop-foot{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:16px 22px 18px}',
    '.ombee-pop-txt strong{display:block;font-size:1.15rem;font-weight:900;color:#00164D}',
    '.ombee-pop-txt span{font-size:.9rem;color:#4b5a7a}',
    '.ombee-pop-actions{display:flex;align-items:center;gap:14px}',
    '.ombee-pop-btn{background:linear-gradient(135deg,#015CFD,#2F80FF);color:#fff;padding:12px 26px;border-radius:12px;font-weight:800;font-size:.95rem;text-decoration:none;box-shadow:0 6px 18px rgba(1,92,253,.4);transition:.2s;white-space:nowrap}',
    '.ombee-pop-btn:hover{filter:brightness(.93);transform:translateY(-1px)}',
    '.ombee-pop-site{color:#015CFD;font-weight:800;font-size:.95rem;text-decoration:none;direction:ltr}',
    '.ombee-pop-site:hover{text-decoration:underline}',
    '@media(max-width:600px){.ombee-pop-foot{flex-direction:column;align-items:stretch;text-align:center}.ombee-pop-actions{justify-content:center}}'
  ].join('\n');
  var styleEl = document.createElement('style');
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  var T = EN ? {
    aria: 'OMBee - Web design and development', close: 'Close',
    title: 'Contact us now', sub: 'Get a quote and start a project', btn: 'Contact Us',
    alt: 'OMBee - graphic design and website building for businesses'
  } : {
    aria: 'OMBee - עיצוב ובניית אתרים', close: 'סגירה',
    title: 'יצירת קשר עכשיו', sub: 'לקבלת הצעה והתחלת פרויקט', btn: 'ליצירת קשר',
    alt: 'OMBee - עיצוב גרפי ובניית אתרים לעסקים'
  };

  var pop = document.createElement('div');
  pop.className = 'ombee-pop-overlay';
  pop.innerHTML =
    '<div class="ombee-pop" role="dialog" aria-modal="true" aria-label="' + T.aria + '">' +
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

  function close() {
    pop.classList.remove('show');
    try { sessionStorage.setItem('ombee-promo-v2', '1'); } catch (e) {}
  }

  setTimeout(function () { pop.classList.add('show'); }, 1400);
  pop.addEventListener('click', function (e) {
    if (e.target === pop || e.target.closest('.ombee-pop-close')) close();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  Array.prototype.forEach.call(pop.querySelectorAll('a'), function (a) {
    a.addEventListener('click', close);
  });
})();
