/* Спільна шапка сайту. Підключається першим рядком у <body>, тому шапка з'являється без «мигання». */
/* захист від «клікджекінгу»: сайт не можна вбудувати в чужу сторінку */
if(window.top !== window.self){ try { window.top.location = window.location.href; } catch(e){ document.documentElement.style.display = 'none'; } }
(function(){
  var page = document.body.getAttribute('data-page') || '';
  var home = page === 'home';
  var H = home ? '' : 'index.html';
  var NAV = [
    ['Каталог', H + '#catalog', 'catalog'],
    ['Послуги та ціни', 'poslugy.html', 'services'],
    ['Про нас', H + '#about', 'about'],
    ['Майстри', H + '#team', 'team'],
    ['Контакти', H + '#contacts', 'contacts']
  ];
  window.ROZA_NAV = NAV;
  var active = (page === 'services' || page === 'service') ? 'services' : '';
  var links = NAV.map(function(n){
    return '<a href="' + n[1] + '"' + (n[2] === active ? ' aria-current="page" class="cur"' : '') + '>' + n[0] + '</a>';
  }).join('');
  document.currentScript.insertAdjacentHTML('beforebegin',
    '<div class="topbar">Безкоштовна доставка Новою Поштою від 2 500 ₴</div>' +
    '<header><div class="wrap nav">' +
      '<a href="' + (home ? '#top' : 'index.html') + '" class="logo" aria-label="ROZA BEAUTY — на головну">ROZA <span>BEAUTY</span></a>' +
      '<nav class="menu" id="menu">' + links + '</nav>' +
      '<div class="nav-actions">' +
        '<a class="icon-btn" href="https://www.instagram.com/roza.beauty.med" target="_blank" rel="noopener" aria-label="Instagram">' +
          '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/></svg></a>' +
        '<button class="icon-btn" id="cartBtn" aria-label="Відкрити кошик">' +
          '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 11.5a1.5 1.5 0 0 1-1.5 1.5H7.7a1.5 1.5 0 0 1-1.5-1.5z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>' +
          '<span class="badge" id="badge">0</span></button>' +
        '<button class="icon-btn burger" id="burger" aria-label="Меню" aria-expanded="false" aria-controls="menu">' +
          '<svg viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></svg></button>' +
      '</div>' +
    '</div>' +
    '<nav class="quick" aria-label="Розділи сайту"><div class="quick-row">' + NAV.map(function(n){ return '<a href="' + n[1] + '" data-sec="' + n[2] + '"' + (n[2] === active ? ' class="on"' : '') + '>' + n[0] + '</a>'; }).join('') + '</div></nav>' +
    '</header>');

  /* на головній підсвічуємо розділ, який зараз на екрані */
  if(home && 'IntersectionObserver' in window){
    document.addEventListener('DOMContentLoaded', function(){
      var chips = document.querySelectorAll('.quick a[data-sec]');
      var io = new IntersectionObserver(function(es){
        es.forEach(function(e){
          if(!e.isIntersecting) return;
          chips.forEach(function(c){
            var on = c.getAttribute('data-sec') === e.target.id;
            c.classList.toggle('on', on);
            if(on){ var r = c.parentNode; r.scrollTo({ left: c.offsetLeft - (r.clientWidth - c.offsetWidth) / 2, behavior: 'smooth' }); }
          });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      ['catalog', 'services', 'about', 'team', 'contacts'].forEach(function(id){ var s = document.getElementById(id); if(s) io.observe(s); });
    });
  }
})();
