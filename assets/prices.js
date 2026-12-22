/* ============================================================
   ПРАЙСИ ПОСЛУГ ROZA BEAUTY
   Щоб змінити ціну чи назву — правте лише цей файл.
   Рядок прайсу: ['Назва', 'Ціна'] або ['Назва', 'Ціна', 'уточнення (напр. 60 хв)']
   ============================================================ */
window.SERVICE_GROUPS = ['Апаратна косметологія', "Ін'єкційна косметологія", 'Догляд за шкірою', 'Масаж', 'Дерматологія'];

window.SERVICES = [
  {
    slug: 'ultraformer', group: 'Апаратна косметологія', name: 'Ultraformer III',
    short: 'HIFU SMAS-ліфтинг обличчя й тіла без операції.',
    intro: "Ultraformer III — HIFU-апарат для SMAS-ліфтингу. Сфокусований ультразвук підтягує в'ялу шкіру та зменшує локальні жирові відкладення — без розрізів і без періоду реабілітації.",
    perks: ['Безпечно', 'Безболісно', 'Без операції', 'Без реабілітації'],
    sections: [
      { title: 'Обличчя', rows: [['1 лінія', '30 ₴'], ['200 ліній', '6 000 ₴'], ['400 ліній', '12 000 ₴'], ['600 ліній', '18 000 ₴'], ['800 ліній', '24 000 ₴']] },
      { title: 'Тіло', rows: [['1 лінія по тілу', '28 ₴']] },
    ],
  },
  {
    slug: 'ipl', group: 'Апаратна косметологія', name: 'IPL Lightera Pro',
    short: 'Фототерапія для рівного тону, пігментації та судинної сітки.',
    intro: 'IPL-фототерапія на апараті Lightera Pro: імпульсне світло працює з пігментацією, судинною сіткою та нерівним тоном шкіри обличчя й тіла.',
    sections: [
      { rows: [['Обличчя', '3 800 ₴'], ['Обличчя, шия', '4 500 ₴'], ['Обличчя, шия, декольте', '5 500 ₴'], ['Обличчя та кисті', '4 500 ₴'], ['Декольте', '3 800 ₴'], ['Кисті рук', '3 000 ₴'], ['Руки повністю', '4 200 ₴'], ['Крила носа', '2 000 ₴'], ['Спина та плечі', '5 500 ₴']] },
    ],
  },
  {
    slug: 'endymed', group: 'Апаратна косметологія', name: 'EndyMed мікроголковий RF',
    short: 'Мікроголковий RF-ліфтинг: пружність, текстура, рубці.',
    intro: 'Фракційний мікроголковий RF-ліфтинг EndyMed: радіочастотна енергія через мікроголки стимулює вироблення колагену, підтягує шкіру та покращує її текстуру.',
    sections: [
      { title: 'Окремі зони', rows: [['Обличчя', '11 000 ₴'], ['Навколо очей', '9 500 ₴'], ['Шия', '10 500 ₴'], ['Декольте', '10 500 ₴'], ['Живіт', '11 000 ₴'], ['Кисті рук', '9 000 ₴'], ['Гіпергідроз', '9 000 ₴'], ['Розтяжки, рубці, шрами', '10 000 ₴'], ['Тіло (1000 імпульсів)', '13 000 ₴']] },
      { title: 'Комплекси зон', rows: [['Обличчя + шия', '12 000 ₴'], ['Обличчя + живіт', '13 000 ₴'], ['Обличчя + шия + декольте', '13 000 ₴'], ['Обличчя + шия + живіт', '13 500 ₴'], ['Обличчя + шия + кисті рук', '13 000 ₴'], ['Очі + шия', '11 500 ₴'], ['Очі + кисті рук', '11 500 ₴'], ['Очі + шия + декольте', '12 500 ₴'], ['Очі + шия + живіт', '13 000 ₴'], ['Шия + декольте', '12 000 ₴'], ['Кисті рук + шия', '10 000 ₴'], ['Шия + кисті рук + лікті', '12 000 ₴']] },
    ],
  },
  {
    slug: 'kontur', group: "Ін'єкційна косметологія", name: 'Контурна пластика',
    short: 'Філери для контуру обличчя, губ, шиї та зморшок.',
    intro: 'Контурна пластика препаратами на основі гіалуронової кислоти, гідроксиапатиту кальцію, колагену та полімолочної кислоти. Препарат і кількість підбирає лікар на консультації.',
    sections: [
      { title: 'Вилиці, підборіддя, кути нижньої щелепи', note: 'Кути Джолі', rows: [['Teosyal Ultra Deep 1.2 ml', '200 €'], ['Teosyal RHA 4 1.2 ml', '210 €'], ['Radiesse 1.5 ml', '220 €'], ['Belotero Volume', '190 €']] },
      { title: 'Векторний ліфтинг, корекція шиї', rows: [['Radiesse 1.5 ml', '220 €'], ['Колаген Karisma', '180 €'], ['Полімолочна кислота JuveLook (+ гіалуронова кислота)', '400 €'], ['Полімолочна кислота Lenisna (+ гіалуронова кислота)', '450 €'], ['Полімолочна кислота JuveLook під очі', '150 €']] },
      { title: 'Корекція губ', rows: [['Teosyal RHA Kiss 0.7 ml', '170 €'], ['Teosyal RHA 1 ml', '180 €'], ['Teosyal RHA 2 ml', '190 €'], ['Teosyal RHA 3 ml', '200 €'], ['Belotero Lips Contour 0.6 ml', '150 €'], ['Belotero Lips Shape 0.6 ml', '150 €'], ['Stylage M 1 ml', '170 €']] },
      { title: 'Корекція носослізної борозни', rows: [['Teosyal Redensity 2 1 ml', '200 €']] },
      { title: 'Бланшинг поверхневих зморшок', rows: [['Teosyal RHA 1 1 ml', '180 €'], ['Belotero Soft 1 ml', '180 €']] },
      { title: 'Гіалуронідаза', rows: [['Гіалуронідаза', '1 500 ₴']] },
    ],
  },
  {
    slug: 'biorevitalizatsiia', group: "Ін'єкційна косметологія", name: 'Біоревіталізація',
    short: 'Глибоке зволоження та якість шкіри зсередини.',
    intro: 'Біоревіталізація та бустери: ін\'єкції гіалуронової кислоти, полінуклеотидів і пептидів для глибокого зволоження, пружності та сяйва шкіри, зокрема делікатної зони навколо очей.',
    sections: [
      { rows: [['Teosyal Redensity 1 ml', '100 €'], ['Teosyal Redensity 3 ml', '200 €'], ['Belotero Revive 1 ml', '120 €'], ['Restylane Vital 1 ml', '130 €'], ['Rejuran Healer 2 ml', '145 €'], ['Rejuran HB 1 ml', '120 €'], ['Rejuran S 1 ml', '110 €'], ['Rejuran I', '110 €'], ['RRS Long Lasting 3 ml', '150 €'], ['RRS Proactive 3 ml', '100 €'], ['Vitaran Whitening 2 ml', '150 €'], ['Vitaran Tox Eye', '150 €'], ['Meso Eye', '160 €'], ['Jalupro Young Eye', '130 €'], ['Meso-Wharton P199', '160 €'], ['Meso-Sculpt C71', '160 €']] },
    ],
  },
  {
    slug: 'botulinoterapiia', group: "Ін'єкційна косметологія", name: 'Ботулінотерапія та ліполітики',
    short: 'Корекція мімічних зморшок і локальних жирових відкладень.',
    intro: 'Ботулінотерапія розслабляє м\'язи, що формують мімічні зморшки. Ліполітики — ін\'єкції для зменшення локальних жирових відкладень на обличчі й тілі.',
    sections: [
      { title: 'Ботулінотерапія', rows: [['Ботокс', '60–70 $', '1 зона'], ['Диспорт', '60–70 $', '1 зона'], ['Ксеомін', '60–70 $', '1 зона'], ['Нейронокс', '60–70 $', '1 зона']] },
      { title: 'Ліполітики', rows: [['Fat Apoptosis (обличчя)', '50 ₴'], ['Fat Apoptosis (тіло)', 'від 50 ₴'], ['Aqualyx (тіло)', '50 €']] },
    ],
  },
  {
    slug: 'prp', group: "Ін'єкційна косметологія", name: 'PRP-плазмотерапія',
    short: 'Відновлення шкіри та волосся власною плазмою.',
    intro: 'PRP-терапія — ін\'єкції плазми, збагаченої тромбоцитами, з власної крові пацієнта. Запускає відновлення шкіри обличчя та шкіри голови.',
    sections: [
      { rows: [['1 пробірка PRP', '2 500 ₴'], ['2 пробірки PRP', '3 500 ₴']] },
    ],
  },
  {
    slug: 'dohliad', group: 'Догляд за шкірою', name: 'Доглядові процедури та чистки',
    short: 'Професійні догляди, чистки обличчя та HydraFacial.',
    intro: 'Професійні доглядові ритуали та чистки обличчя: від комбінованої чистки до HydraFacial. Підходять для регулярного догляду та підготовки шкіри до інших процедур.',
    sections: [
      { title: 'Доглядові процедури', rows: [["Maria Galland Activ'Age", '2 800 ₴'], ['Guinot', '2 600 ₴'], ['Мікротокова терапія під очі', '900 ₴']] },
      { title: 'Чистка обличчя', rows: [['Комбінована', '2 200 ₴'], ['Комбінована з пілінгом', '2 500 ₴'], ['Комбінована чистка Zein Obagi', '3 100 ₴'], ['Чистка HydraFacial', '2 900 ₴'], ['Чистка спини', '2 800 ₴'], ['Мілуми, волосиста частина голови', '700 ₴']] },
    ],
  },
  {
    slug: 'pilinhy', group: 'Догляд за шкірою', name: 'Пілінги',
    short: 'Поверхневі, поверхнево-серединні та серединні пілінги.',
    intro: 'Хімічні пілінги для оновлення шкіри, роботи з пігментацією, постакне та віковими змінами. Глибину пілінгу лікар підбирає за станом шкіри та сезоном.',
    sections: [
      { title: 'Поверхневі пілінги', rows: [['Retix.C Eye+', '2 300 ₴'], ['Peptiglow', '2 000 ₴'], ['Retibooster', '2 700 ₴'], ['Retiskin.Lab — 1 шар', '1 500 ₴'], ['Retiskin.Lab — 2 шари', '2 300 ₴'], ['Retiskin.Lab — 3 шари', '2 600 ₴'], ['SMART DNA Therapy', '80 €']] },
      { title: 'Поверхнево-серединні', rows: [['Джеснера (Sesderma)', '2 500 ₴'], ['Ізі Фен Лайт (Skin Tech)', '3 900 ₴'], ['Феруловий (Sesderma)', '2 600 ₴']] },
      { title: 'Серединні', rows: [['TCA (Sesderma)', '2 300 ₴'], ['TCA (Skin Tech)', '2 950 ₴'], ['TCA pain control (Skin Tech)', '2 950 ₴'], ['Ретинол (Sesderma)', '2 800 ₴']] },
    ],
  },
  {
    slug: 'dmk', group: 'Догляд за шкірою', name: 'Процедури DMK',
    short: 'Лікувальні протоколи DMK для проблемної та зрілої шкіри.',
    intro: 'Процедури за формулами DMK: лікування акне, вікових змін, куперозу, розацеа та порушень пігментації. Протокол підбирає косметолог після діагностики шкіри.',
    sections: [
      { title: 'Лікувальні процедури', rows: [['Чистка шкіри DMK Acu Masque / Hydrating Masque', '40 $'], ['Чистка шкіри DMK', '60 $'], ['Глибока ревізія шкіри DMK', '65 $'], ['Кислотний кріо-пілінг для поліпшення мікроциркуляції', '60 $'], ['Hydrodermaze', '65 $'], ['Alphazyme', '65 $'], ['Alkaline Wash', '85 $'], ['Лікування бензоїл пероксидом', '60 $'], ['Eliminare', '65 $'], ['Red Vein Treatment', '60 $'], ['Потрійна маска DMK', '100 $']] },
      { title: 'Лікування вікових змін', rows: [['Ферментотерапія #1', '60 $'], ['Ферментотерапія #1 + #2', '85 $'], ['Потрійна маска обличчя', '100 $'], ['Процедура «Мати нареченої»', '65 $'], ['Максимальне зволоження, поліпшення кровообігу та міостимуляція', '100 $'], ['Лімфодренаж', '65 $'], ['Deep Renewal', '65 $'], ['Видалення пушкового волосся з обличчя + Enzyme Masque #1', '65 $']] },
      { title: 'Лікування куперозу та розацеа', rows: [['«Тренування судин» і покращення кровообігу', '60 $'], ['Оновлення шкіри', '60 $'], ['«Тренування судин» + лімфодренаж', '65 $']] },
      { title: 'Лікування порушень пігментації', rows: [['Процедура Melanotech', '65 $'], ['Лікування стійкої пігментації', '85 $'], ['Illuminate', '60 $']] },
    ],
  },
  {
    slug: 'masazh', group: 'Масаж', name: 'Масаж',
    short: 'Жіночий, чоловічий, дитячий масаж, стоунтерапія.',
    intro: 'Подаруйте собі час на відновлення. Класичні, лімфодренажні, моделюючі та спортивні техніки, масаж обличчя, стоунтерапія та пресотерапія.',
    sections: [
      { group: 'Спеціальні програми', rows: [['Стоунтерапія', '2 000 ₴', '90 хв'], ['Авторський масаж обличчя', '1 500 ₴', '60 хв'], ['Дитячий масаж (від 10 років)', '1 200 ₴', '60 хв'], ['Пресотерапія', '700 ₴', '60 хв']] },
      { group: 'Жіночий масаж', title: 'Масаж спини', rows: [['Масаж спини', '1 200 ₴', '40 хв'], ['Масаж спини', '1 400 ₴', '60 хв']] },
      { group: 'Жіночий масаж', title: 'Масаж тіла — 60 хв', rows: [['Лімфодренажний', '1 400 ₴'], ['Класичний', '1 400 ₴'], ['Антицелюлітний', '1 500 ₴'], ['Баночний', '1 500 ₴'], ['Спортивний', '1 500 ₴'], ['Медовий', '1 500 ₴']] },
      { group: 'Жіночий масаж', title: 'Масаж тіла — 75 / 90 хв', note: 'Лімфодренажний, моделюючий, спортивний, антистрес, мадеротерапія по маслу', rows: [['75 хвилин', '1 600 ₴'], ['90 хвилин', '1 800 ₴']] },
      { group: 'Жіночий масаж', title: 'Тіло + обличчя', rows: [['Тіло + обличчя', '2 000 ₴', '90 хв']] },
      { group: 'Чоловічий масаж', title: 'Масаж спини', rows: [['Масаж спини', '1 300 ₴', '40 хв'], ['Масаж спини', '1 500 ₴', '60 хв']] },
      { group: 'Чоловічий масаж', title: 'Масаж тіла — 60 хв', rows: [['Класичний', '1 500 ₴'], ['Баночний', '1 500 ₴'], ['Спортивний', '1 500 ₴']] },
      { group: 'Чоловічий масаж', title: 'Масаж тіла — 75 / 90 хв', rows: [['Класичний', '1 700 / 1 900 ₴'], ['Баночний', '1 700 / 1 900 ₴'], ['Спортивний', '1 700 / 1 900 ₴']] },
      { group: 'Чоловічий масаж', title: 'Тіло + обличчя', rows: [['Тіло + обличчя', '2 100 ₴', '90 хв']] },
    ],
  },
  {
    slug: 'dermatolohiia', group: 'Дерматологія', name: 'Дерматологія та видалення новоутворень',
    short: 'Консультації, дерматоскопія, трихологія, видалення новоутворень.',
    intro: 'Консультації дерматолога й трихолога, дерматоскопія та трихоскопія, видалення папілом, бородавок, кератом і невусів.',
    sections: [
      { title: 'Дерматокосметологія', rows: [['Консультація дерматолога', '1 000 ₴'], ['Консультація трихолога', '1 000 ₴'], ['Дерматоскопія', '1 000 ₴'], ['Трихоскопія', '700 ₴']] },
      { title: 'Видалення новоутворень', rows: [['Папілома / себорейна кератома', '300 ₴'], ['Папіломи: шия, декольте, пахви', '3 000 ₴'], ['Бородавка, 1 шт', '800 ₴'], ['Бородавки (пакетом)', '2 000 ₴'], ['Новоутворення на тілі (невус)', '800 ₴'], ['Новоутворення на обличчі (невус)', '1 000 ₴'], ['Папілома в зоні повік, 1 шт', '400 ₴'], ['Папіломи в зоні повік (пакетом)', '2 500 ₴'], ['Новоутворення в інтимній зоні', '800 ₴'], ['Новоутворення в інтимній зоні (пакетом)', '3 000 ₴'], ['Себорейні кератоми в зоні живота', '3 500–4 000 ₴']] },
    ],
  },
];

/* ============================ відображення ============================ */
(function(){
  var S = window.SERVICES, G = window.SERVICE_GROUPS;
  var e = function(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };
  var url = function(s){ return s.slug + '.html'; };
  var pl = function(n){ var a = n % 10, b = n % 100; return a === 1 && b !== 11 ? 'позиція' : (a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'позиції' : 'позицій'); };
  var count = function(s){ return s.sections.reduce(function(n, x){ return n + x.rows.length; }, 0); };
  var LEAF = '<svg class="leaf" viewBox="0 0 24 48" aria-hidden="true"><path d="M12 46V6"/><path d="M12 14c-5-1-7-5-6-9 4 1 6 4 6 9zM12 14c5-1 7-5 6-9-4 1-6 4-6 9zM12 24c-5-1-7-5-6-9 4 1 6 4 6 9zM12 24c5-1 7-5 6-9-4 1-6 4-6 9zM12 34c-5-1-7-5-6-9 4 1 6 4 6 9zM12 34c5-1 7-5 6-9-4 1-6 4-6 9z"/></svg>';

  function card(s){
    return '<a class="svc-card reveal" href="' + url(s) + '"><span class="svc-group">' + e(s.group) + '</span><h3>' + e(s.name) + '</h3><p>' + e(s.short) + '</p><span class="svc-more">Ціни · ' + count(s) + ' ' + pl(count(s)) + ' <i aria-hidden="true">→</i></span></a>';
  }

  /* головна: блок «Послуги» */
  var home = document.getElementById('servicesGrid');
  if(home) home.innerHTML = S.map(card).join('');

  /* сторінка «Послуги та ціни» */
  var hub = document.getElementById('hubRoot');
  if(hub){
    hub.innerHTML = G.map(function(g){
      var list = S.filter(function(s){ return s.group === g; });
      return '<section class="hub-group"><h2>' + e(g) + '</h2><div class="services-grid">' + list.map(card).join('') + '</div></section>';
    }).join('');
  }

  /* сторінка окремої послуги */
  var root = document.getElementById('priceRoot');
  if(!root) return;
  var slug = document.body.getAttribute('data-service');
  var i = S.findIndex(function(s){ return s.slug === slug; });
  var s = S[i];
  if(!s){ root.innerHTML = '<div class="wrap" style="padding:80px 0"><h1>Послугу не знайдено</h1><p><a href="poslugy.html">Усі послуги та ціни</a></p></div>'; return; }
  var prev = S[(i - 1 + S.length) % S.length], next = S[(i + 1) % S.length];

  var tabs = S.map(function(x){
    return '<a href="' + url(x) + '"' + (x.slug === slug ? ' class="on" aria-current="page"' : '') + '>' + e(x.name) + '</a>';
  }).join('');

  var lastGroup = null;
  var body = s.sections.map(function(sec){
    var h = '';
    if(sec.group && sec.group !== lastGroup){ h += '<h2 class="pl-group">' + e(sec.group) + '</h2>'; lastGroup = sec.group; }
    h += '<section class="pl-sec reveal">';
    if(sec.title) h += '<h3>' + e(sec.title) + '</h3>';
    if(sec.note) h += '<p class="pl-note">' + e(sec.note) + '</p>';
    h += '<ul class="pl">' + sec.rows.map(function(r){
      return '<li><span class="pl-name">' + e(r[0]) + (r[2] ? ' <small>' + e(r[2]) + '</small>' : '') + '</span><span class="pl-dots" aria-hidden="true"></span><span class="pl-price">' + e(r[1]) + '</span></li>';
    }).join('') + '</ul></section>';
    return h;
  }).join('');

  root.innerHTML =
    '<nav class="svc-tabs" aria-label="Послуги"><div class="wrap"><div class="svc-tabs-row">' + tabs + '</div></div></nav>' +
    '<section class="pl-hero"><div class="wrap">' +
      '<nav class="crumbs" aria-label="Навігація"><a href="index.html">Головна</a><span>/</span><a href="poslugy.html">Послуги та ціни</a><span>/</span><span aria-current="page">' + e(s.name) + '</span></nav>' +
      '<p class="pl-kicker">' + e(s.group) + '</p>' +
      '<h1>' + e(s.name) + '</h1>' + LEAF +
      '<p class="pl-intro">' + e(s.intro) + '</p>' +
      (s.perks ? '<ul class="perks">' + s.perks.map(function(p){ return '<li>' + e(p) + '</li>'; }).join('') + '</ul>' : '') +
      '<div class="pl-cta"><a class="btn btn-gold" href="#zapys">Записатися</a><a class="btn btn-ghost" href="https://ig.me/m/roza.beauty.med" target="_blank" rel="noopener">Написати в Instagram</a></div>' +
    '</div></section>' +
    '<section class="pl-wrap"><div class="wrap pl-card">' + body +
      '<p class="pl-foot">Ціни можуть змінюватися — актуальну вартість уточнюйте при записі.</p>' +
    '</div></section>' +
    '<section class="pl-book" id="zapys"><div class="wrap contact-grid">' +
      '<div class="contact-card reveal"><h2>Запис на <em>' + e(s.name) + '</em></h2><p style="color:var(--muted);margin-top:14px">Залиште номер — адміністратор зателефонує, відповість на запитання та підбере зручний час.</p>' +
        '<p style="margin-top:18px;font-family:var(--serif);font-size:26px"><a href="tel:+380935408737">+38 (093) 540-87-37</a></p>' +
        '<p style="margin-top:22px"><a class="btn btn-line" href="https://ig.me/m/roza.beauty.med" target="_blank" rel="noopener">Написати в Instagram</a></p></div>' +
      '<form class="form reveal" id="consultForm" data-service="' + e(s.name) + '" novalidate>' +
        '<p class="req-note"><span class="req">*</span> — обов\'язкові поля</p>' +
        '<div class="f" data-field="c-name"><label for="c-name">Ім\'я <span class="req">*</span></label><input id="c-name" name="name" autocomplete="given-name" autocapitalize="words" autocorrect="off" spellcheck="false"><small class="msg" aria-live="polite"></small></div>' +
        '<div class="f" data-field="c-phone"><label for="c-phone">Телефон <span class="req">*</span></label><div class="phone"><span>+38</span><input id="c-phone" name="phone" class="js-phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="(0__) ___-__-__"></div><small class="msg" aria-live="polite"></small></div>' +
        '<div class="f"><label for="c-msg">Коментар</label><textarea id="c-msg" name="msg" placeholder="Зона, бажана дата або запитання"></textarea></div>' +
        '<button class="btn btn-olive" type="submit">Записатися</button>' +
        '<p class="agree">Надсилаючи заявку, ви погоджуєтеся на <a href="personalni-dani.html" target="_blank">обробку персональних даних</a></p>' +
      '</form>' +
    '</div></section>' +
    '<nav class="pl-pager wrap" aria-label="Інші послуги"><a href="' + url(prev) + '"><small>← Попередня</small>' + e(prev.name) + '</a><a href="' + url(next) + '" class="nx"><small>Наступна →</small>' + e(next.name) + '</a></nav>';

  var on = root.querySelector('.svc-tabs .on');
  if(on){ var row = on.parentElement; row.scrollLeft = on.offsetLeft - (row.clientWidth - on.offsetWidth) / 2; }
})();
