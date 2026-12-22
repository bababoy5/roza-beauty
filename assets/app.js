const FREE_SHIP = 2500;
const CATS = ['Усі','Очищення','Тонізація','Сироватки','Креми','Захист SPF','Маски','Тіло'];
const PRODUCTS = [
  {id:1, name:'Ніжний гель для вмивання', cat:'Очищення', vol:'200 мл', price:690, shape:'pump', tone:0, tag:'Хіт', desc:'М\'яко очищує, не пересушує. Для щоденного використання.'},
  {id:2, name:'Гідрофільна олія', cat:'Очищення', vol:'150 мл', price:780, shape:'bottle', tone:2, desc:'Розчиняє макіяж і SPF, залишає шкіру м\'якою.'},
  {id:3, name:'Ензимна пудра', cat:'Очищення', vol:'60 г', price:840, shape:'jar', tone:1, desc:'Делікатна ексфоліація для рівного тону та сяйва.'},
  {id:4, name:'Зволожувальний тонік', cat:'Тонізація', vol:'200 мл', price:620, shape:'bottle', tone:0, desc:'Відновлює pH і готує шкіру до наступних етапів.'},
  {id:5, name:'Пади з кислотами', cat:'Тонізація', vol:'60 шт', price:890, shape:'jar', tone:3, tag:'Новинка', desc:'AHA/BHA-догляд: звужує пори та вирівнює рельєф.'},
  {id:6, name:'Сироватка з вітаміном C', cat:'Сироватки', vol:'30 мл', price:1450, shape:'dropper', tone:2, tag:'Хіт', desc:'Антиоксидантний захист і рівний, сяючий тон.'},
  {id:7, name:'Сироватка з гіалуроновою кислотою', cat:'Сироватки', vol:'30 мл', price:1180, shape:'dropper', tone:0, desc:'Глибоке зволоження та пружність на весь день.'},
  {id:8, name:'Сироватка з ретинолом', cat:'Сироватки', vol:'30 мл', price:1690, shape:'dropper', tone:3, desc:'Нічне оновлення: зморшки, текстура, пігментація.'},
  {id:9, name:'Денний крем-комфорт', cat:'Креми', vol:'50 мл', price:1240, shape:'jar', tone:0, desc:'Легка текстура, зволоження й захист бар\'єру шкіри.'},
  {id:10, name:'Нічний відновлювальний крем', cat:'Креми', vol:'50 мл', price:1390, shape:'jar', tone:3, tag:'Вибір лікаря', desc:'Пептиди та кераміди для інтенсивного відновлення.'},
  {id:11, name:'Крем для шкіри навколо очей', cat:'Креми', vol:'15 мл', price:980, shape:'tube', tone:1, desc:'Зменшує набряки та темні кола, розгладжує.'},
  {id:12, name:'Сонцезахисний флюїд SPF 50', cat:'Захист SPF', vol:'50 мл', price:950, shape:'tube', tone:2, tag:'Хіт', desc:'Невагомий захист без білих слідів. Щодня, цілий рік.'},
  {id:13, name:'Тонуючий крем SPF 30', cat:'Захист SPF', vol:'40 мл', price:1090, shape:'tube', tone:0, desc:'Вирівнює тон і захищає від фотостаріння.'},
  {id:14, name:'Альгінатна маска-ліфтинг', cat:'Маски', vol:'200 г', price:720, shape:'jar', tone:1, desc:'Салонний ефект удома: підтягує та освіжає.'},
  {id:15, name:'Нічна маска-сяйво', cat:'Маски', vol:'75 мл', price:860, shape:'tube', tone:3, desc:'Працює, поки ви спите. Вранці — відпочила шкіра.'},
  {id:16, name:'Крем для рук із шавлією', cat:'Тіло', vol:'75 мл', price:420, shape:'tube', tone:0, tag:'Новинка', desc:'Живить, швидко вбирається, ніжний трав\'яний аромат.'},
  {id:17, name:'Олія для тіла «Золото»', cat:'Тіло', vol:'100 мл', price:890, shape:'bottle', tone:2, desc:'Суха олія з делікатним мерехтінням і зволоженням.'},
  {id:18, name:'Масажний бальзам', cat:'Тіло', vol:'250 мл', price:760, shape:'pump', tone:1, desc:'Пружність і тонус шкіри. Ідеально після масажу.'},
];
const TONES = [
  {bg:'#e9ebdd', body:'#f8f6ee', cap:'#6b7049', ink:'#454a2c'},
  {bg:'#f3ecd9', body:'#ffffff', cap:'#b8964f', ink:'#6b7049'},
  {bg:'#f1eee3', body:'#d9c08a', cap:'#454a2c', ink:'#454a2c'},
  {bg:'#dfe2cf', body:'#6b7049', cap:'#b8964f', ink:'#f0e6cd'},
];

function art(shape, tone){
  const t = TONES[tone], label = `<text x="60" y="LY" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="11" letter-spacing="2.500" fill="${t.ink}">ROZA</text><path d="M46 LZh28" stroke="${t.ink}" stroke-width=".6" opacity=".6"/>`;
  const L = y => label.replace('LY', y).replace('LZ', y + 7);
  const shapes = {
    bottle:`<rect x="48" y="8" width="24" height="26" rx="3" fill="${t.cap}"/><path d="M36 50c0-9 8-14 14-16h20c6 2 14 7 14 16v82a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8z" fill="${t.body}" stroke="${t.cap}" stroke-width=".8"/>${L(94)}`,
    pump:`<path d="M58 30V14h-18v-6h26a4 4 0 0 1 4 4v18" fill="${t.cap}"/><rect x="50" y="30" width="20" height="14" rx="2" fill="${t.cap}"/><rect x="34" y="44" width="52" height="96" rx="9" fill="${t.body}" stroke="${t.cap}" stroke-width=".8"/>${L(96)}`,
    dropper:`<path d="M52 10a8 8 0 0 1 16 0v18H52z" fill="${t.ink === '#f0e6cd' ? '#454a2c' : t.ink}"/><rect x="48" y="28" width="24" height="16" rx="2" fill="${t.cap}"/><path d="M38 62c0-9 6-15 12-18h20c6 3 12 9 12 18v70a8 8 0 0 1-8 8H46a8 8 0 0 1-8-8z" fill="${t.body}" stroke="${t.cap}" stroke-width=".8"/>${L(100)}`,
    jar:`<rect x="20" y="50" width="80" height="26" rx="6" fill="${t.cap}"/><path d="M24 76h72v52a12 12 0 0 1-12 12H36a12 12 0 0 1-12-12z" fill="${t.body}" stroke="${t.cap}" stroke-width=".8"/>${L(110)}`,
    tube:`<path d="M34 12h52l-6 104H40z" fill="${t.body}" stroke="${t.cap}" stroke-width=".8"/><rect x="42" y="116" width="36" height="24" rx="4" fill="${t.cap}"/><path d="M34 12h52" stroke="${t.cap}" stroke-width="3"/>${L(66)}`,
  };
  return `<svg viewBox="0 0 120 148" aria-hidden="true">${shapes[shape]}</svg>`;
}

const $ = s => document.querySelector(s);
const fmt = n => n.toLocaleString('uk-UA').replace(/,/g,' ') + ' ₴';
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let state = {cat:'Усі', q:'', sort:'pop', view:'cart'};
let cart = {};
try { cart = JSON.parse(localStorage.getItem('roza_cart') || '{}'); } catch(e){}
/* у кошику лишаємо тільки справжні товари й розумну кількість */
cart = Object.fromEntries(Object.entries(cart && typeof cart === 'object' ? cart : {})
  .filter(([id, q]) => PRODUCTS.some(p => String(p.id) === id) && Number.isInteger(q) && q > 0 && q < 100));

/* ---------- захист форм від ботів і спаму ----------
   1) поле-пастка: людина його не бачить, бот заповнює;
   2) надто швидке заповнення (менше 2 с) — це не людина;
   3) не частіше однієї заявки на хвилину з одного браузера.
   Основний захист — на сервері (worker/telegram-worker.js). */
const SPAM = { minMs: 2000, gapMs: 60000 };
const armForm = (f, t0) => {
  if(!f) return;
  f.dataset.t = t0 || f.dataset.t || Date.now();
  if(!f.querySelector('.hp')) f.insertAdjacentHTML('beforeend', '<div class="hp" aria-hidden="true"><label>Не заповнюйте це поле<input type="text" name="hp_extra" tabindex="-1" autocomplete="off"></label></div>');
};
function spamCheck(f, key){
  const trap = f.querySelector('.hp input');
  if(trap && trap.value) return 'bot';
  if(Date.now() - (+f.dataset.t || 0) < SPAM.minMs) return 'fast';
  let last = 0; try { last = +localStorage.getItem('roza_sent_' + key) || 0; } catch(e){}
  if(Date.now() - last < SPAM.gapMs) return 'wait';
  return '';
}
const markSent = key => { try { localStorage.setItem('roza_sent_' + key, String(Date.now())); } catch(e){} };
const spamToast = r => toast(r === 'wait' ? 'Заявку вже надіслано. Повторити можна за хвилину.' : 'Зачекайте секунду й спробуйте ще раз.');

/* ---------- відправка заявок у Telegram (через Cloudflare Worker, код — у worker/) ---------- */
const API_URL = 'https://roza-orders.dan11091108.workers.dev/';
async function sendToSalon(data){
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 15000);
  try {
    const r = await fetch(API_URL, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data), signal:stop.signal});
    return r.ok && (await r.json()).ok === true;
  } catch(e){ return false; }
  finally { clearTimeout(timer); }
}
/* блокує кнопку на час відправки; якщо не вийшло — показує помилку, введене лишається у формі */
async function submitForm(form, btn, data){
  if(form.dataset.busy) return false;
  form.dataset.busy = '1'; btn.disabled = true;
  const label = btn.textContent; btn.textContent = 'Надсилаємо…';
  form.querySelector('.send-err')?.remove();
  const ok = await sendToSalon(data);
  delete form.dataset.busy; btn.disabled = false; btn.textContent = label;
  if(!ok){
    form.insertAdjacentHTML('beforeend', '<p class="send-err" role="alert">Не вдалося надіслати. Спробуйте ще раз або зателефонуйте: <a href="tel:+380935408737">+38 (093) 540-87-37</a></p>');
    form.querySelector('.send-err').scrollIntoView({block:'nearest', behavior:'smooth'});
  }
  return ok;
}
const save = () => { try { localStorage.setItem('roza_cart', JSON.stringify(cart)); } catch(e){} };

/* shared footer, cart drawer and toast (header comes from layout.js) */
document.body.insertAdjacentHTML('beforeend', `
<footer>
  <div class="wrap">
    <div class="foot">
      <div><div class="logo">ROZA <span>BEAUTY</span></div><p style="margin-top:12px;max-width:300px">Естетична косметологія та професійна доглядова косметика.</p><p style="margin-top:10px"><a href="tel:+380935408737">+38 (093) 540-87-37</a></p><p style="margin-top:6px"><a href="https://www.google.com/maps/search/?api=1&query=%D0%9D%D0%BE%D0%B2%D0%BE%D0%B1%D0%B5%D1%80%D0%B5%D0%B3%D0%BE%D0%B2%D0%B0%20%D0%B2%D1%83%D0%BB%D0%B8%D1%86%D1%8F%2C%2012%D0%B0%2C%20%D0%9E%D0%B4%D0%B5%D1%81%D0%B0" target="_blank" rel="noopener">м. Одеса, вул. Новоберегова, 12а</a></p></div>
      <nav>${(window.ROZA_NAV || []).map(([t, h]) => `<a href="${h}">${t}</a>`).join('')}<a href="https://www.instagram.com/roza.beauty.med" target="_blank" rel="noopener">Instagram</a><a href="personalni-dani.html">Персональні дані</a></nav>
    </div>
    <div class="copy">© <span id="year"></span> ROZA BEAUTY. Усі права захищено.</div>
  </div>
</footer>
<div class="overlay" id="overlay"></div>
<aside class="drawer" id="drawer" aria-label="Кошик" aria-hidden="true">
  <div class="drawer-head">
    <h3 id="drawerTitle">Кошик</h3>
    <button class="icon-btn" id="closeCart" aria-label="Закрити"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  </div>
  <div class="drawer-body" id="drawerBody"></div>
  <div class="drawer-foot" id="drawerFoot"></div>
</aside>
<div class="toast" id="toast" role="status"></div>`);

/* catalog (лише на головній) */
const hasCatalog = !!$('#grid');
if(hasCatalog){
  $('#chips').innerHTML = CATS.map(c => `<button class="chip${c==='Усі'?' on':''}" data-cat="${c}">${c}</button>`).join('');
  $('#chips').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if(!b) return;
    state.cat = b.dataset.cat;
    document.querySelectorAll('#chips .chip').forEach(x => x.classList.toggle('on', x === b));
    renderGrid();
  });
  $('#search').addEventListener('input', e => { state.q = e.target.value.trim().toLowerCase(); renderGrid(); });
  $('#sort').addEventListener('change', e => { state.sort = e.target.value; renderGrid(); });
}

function renderGrid(){
  let list = PRODUCTS.filter(p => (state.cat==='Усі' || p.cat===state.cat) && (!state.q || (p.name+' '+p.desc+' '+p.cat).toLowerCase().includes(state.q)));
  if(state.sort==='asc') list.sort((a,b)=>a.price-b.price);
  if(state.sort==='desc') list.sort((a,b)=>b.price-a.price);
  if(state.sort==='name') list.sort((a,b)=>a.name.localeCompare(b.name,'uk'));
  $('#grid').innerHTML = list.length ? list.map(p => `
    <article class="card">
      <div class="card-art" style="background:${TONES[p.tone].bg}">
        ${p.tag ? `<span class="tag${p.tag==='Хіт'?' gold':''}">${p.tag}</span>` : ''}
        ${art(p.shape,p.tone)}
      </div>
      <div class="card-body">
        <span class="card-cat">${p.cat}</span>
        <h3>${p.name}</h3>
        <p class="card-desc">${p.desc}</p>
        <div class="card-foot">
          <span class="price">${fmt(p.price)}<small>${p.vol}</small></span>
          <button class="add" data-add="${p.id}">У кошик</button>
        </div>
      </div>
    </article>`).join('') : '<p class="empty">Нічого не знайдено. Спробуйте інший запит.</p>';
}
if(hasCatalog) $('#grid').addEventListener('click', e => {
  const b = e.target.closest('[data-add]'); if(!b) return;
  const id = +b.dataset.add;
  cart[id] = Math.min(99, (cart[id]||0) + 1); save(); renderCart();
  b.textContent = 'Додано ✓'; b.classList.add('done');
  setTimeout(()=>{ b.textContent='У кошик'; b.classList.remove('done'); }, 1200);
  toast('Додано до кошика: ' + PRODUCTS.find(p=>p.id===id).name);
});

/* cart */
const items = () => Object.entries(cart).map(([id,q]) => ({p:PRODUCTS.find(x=>x.id===+id), q})).filter(x=>x.p);
const total = () => items().reduce((s,x)=>s+x.p.price*x.q,0);

function renderCart(){
  const list = items(), count = list.reduce((s,x)=>s+x.q,0), sum = total();
  const badge = $('#badge'); badge.textContent = count; badge.classList.toggle('on', count>0);
  const body = $('#drawerBody'), foot = $('#drawerFoot');
  if(state.view==='done'){
    $('#drawerTitle').textContent = 'Дякуємо!';
    body.innerHTML = `<div class="success"><div class="ok"><svg viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></div><h4>Замовлення прийнято</h4><p>Ми зв'яжемося з вами найближчим часом, щоб підтвердити деталі та доставку.</p></div>`;
    foot.innerHTML = `<button class="btn btn-olive" data-act="close">Продовжити покупки</button>`;
    return;
  }
  if(!list.length){
    state.view='cart';
    $('#drawerTitle').textContent = 'Кошик';
    body.innerHTML = `<div class="cart-empty"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 11.5a1.5 1.5 0 0 1-1.5 1.5H7.700a1.5 1.5 0 0 1-1.5-1.5z"/><path d="M9 8V6.500a3 3 0 0 1 6 0V8"/></svg><p>Кошик порожній</p><span>Додайте засоби з каталогу</span></div>`;
    foot.innerHTML = `<button class="btn btn-olive" data-act="close">До каталогу</button>`;
    return;
  }
  const left = FREE_SHIP - sum;
  const summary = `
    <div class="row"><span>${left>0 ? 'До безкоштовної доставки ще '+fmt(left) : 'Доставка безкоштовна ✓'}</span></div>
    <div class="ship-bar"><i style="width:${Math.min(100,sum/FREE_SHIP*100)}%"></i></div>
    <div class="row total"><span>Разом</span><b>${fmt(sum)}</b></div>`;
  if(state.view==='checkout'){
    $('#drawerTitle').textContent = 'Оформлення';
    renderCheckout(body);
    foot.innerHTML = summary + `<button class="btn btn-gold" type="submit" form="orderForm">Підтвердити замовлення</button><p class="agree">Підтверджуючи замовлення, ви погоджуєтеся на <a href="personalni-dani.html" target="_blank">обробку персональних даних</a></p>`;
    return;
  }
  $('#drawerTitle').textContent = `Кошик (${count})`;
  body.innerHTML = list.map(({p,q}) => `
    <div class="item">
      <div class="item-art" style="background:${TONES[p.tone].bg}">${art(p.shape,p.tone)}</div>
      <div><h4>${p.name}</h4><small>${p.vol} · ${fmt(p.price)}</small><br>
        <span class="qty"><button data-q="-1" data-id="${p.id}" aria-label="Менше">−</button><span>${q}</span><button data-q="1" data-id="${p.id}" aria-label="Більше">+</button></span>
      </div>
      <div class="item-right"><b>${fmt(p.price*q)}</b><button class="remove" data-rm="${p.id}">Видалити</button></div>
    </div>`).join('');
  foot.innerHTML = summary + `<button class="btn btn-olive" data-act="checkout">Оформити замовлення</button>`;
}

$('#drawer').addEventListener('click', e => {
  const t = e.target;
  if(t.dataset.q){ const id=t.dataset.id; cart[id] = Math.min(99, cart[id] + +t.dataset.q); if(cart[id]<=0) delete cart[id]; save(); renderCart(); }
  else if(t.dataset.rm){ delete cart[t.dataset.rm]; save(); renderCart(); }
  else if(t.dataset.act==='checkout'){ state.view='checkout'; renderCart(); }
  else if(t.dataset.act==='back'){ state.view='cart'; renderCart(); }
  else if(t.dataset.act==='close'){ closeCart(); if(hasCatalog) location.hash='#catalog'; else location.href='index.html#catalog'; }
});
/* ---------- phone mask: +38 is fixed, user types 10 digits 0XXXXXXXXX ---------- */
const plural = (n, a, b, c) => { const m10 = n % 10, m100 = n % 100; return m10 === 1 && m100 !== 11 ? a : (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? b : c); };
function normPhone(raw){
  let d = raw.replace(/\D/g, '');
  if(d.startsWith('380') && d.length >= 12) d = d.slice(2);      // вставили +380XXXXXXXXX
  else if(d.startsWith('80') && d.length === 11) d = d.slice(1); // вставили 80XXXXXXXXX
  return d.slice(0, 13);
}
function fmtPhone(d){
  const a = d.slice(0, 10); let s = '';
  if(a.length) s = '(' + a.slice(0, 3);
  if(a.length > 3) s += ') ' + a.slice(3, 6);
  if(a.length > 6) s += '-' + a.slice(6, 8);
  if(a.length > 8) s += '-' + a.slice(8, 10);
  if(d.length > 10) s += ' ' + d.slice(10);
  return s;
}
function phoneError(d){
  if(!d) return 'Вкажіть номер телефону';
  if(d[0] !== '0') return 'Після +38 номер починається з 0, наприклад (067) 123-45-67';
  if(d.length < 10){ const n = 10 - d.length; return `Номер неповний: не вистачає ${n} ${plural(n,'цифри','цифр','цифр')}`; }
  if(d.length > 10){ const n = d.length - 10; return `Забагато цифр: ${n} ${plural(n,'зайва','зайві','зайвих')}. Після +38 має бути 10 цифр`; }
  if(d[1] === '0') return 'Перевірте код оператора, наприклад 067, 050, 093';
  return '';
}
document.addEventListener('input', e => {
  const el = e.target; if(!el.classList || !el.classList.contains('js-phone')) return;
  const caret = el.selectionStart ?? el.value.length;
  const digitsBefore = el.value.slice(0, caret).replace(/\D/g, '').length;
  const d = normPhone(el.value);
  el.dataset.d = d; el.value = fmtPhone(d);
  let pos = 0, seen = 0;
  if(digitsBefore === 0) pos = 0;
  else for(; pos < el.value.length && seen < digitsBefore; pos++) if(/\d/.test(el.value[pos])) seen++;
  try { el.setSelectionRange(pos, pos); } catch(_){}
  if(d.length > 10) setErr(el.closest('.f'), phoneError(d)); // зайві цифри підсвічуємо одразу
}, true); // capture: маска спрацьовує раніше за обробники самого поля

/* ---------- field errors ---------- */
function setErr(f, msg, shake){
  if(!f) return;
  f.classList.toggle('invalid', !!msg);
  const m = f.querySelector('.msg'); if(m) m.textContent = msg || '';
  f.querySelectorAll('input,textarea').forEach(i => i.setAttribute('aria-invalid', msg ? 'true' : 'false'));
  if(msg && shake){ f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); }
}
const LETTERS = /^[A-Za-zА-ЩЬЮЯҐЄІЇа-щьюяґєії'’ʼ\-\s]+$/;
const nameError = (v, full) => {
  v = v.trim().replace(/\s+/g, ' ');
  if(!v) return full ? "Вкажіть прізвище та ім'я" : "Вкажіть ваше ім'я";
  if(!LETTERS.test(v)) return 'Використовуйте лише літери';
  if(full && v.split(' ').length < 2) return "Вкажіть і прізвище, і ім'я";
  if(v.replace(/[\s'’ʼ-]/g, '').length < 2) return "Ім'я занадто коротке";
  return '';
};
const fullNameError = v => {
  v = v.trim().replace(/\s+/g, ' ');
  if(!v) return "Вкажіть прізвище, ім'я та по батькові";
  if(!LETTERS.test(v)) return 'Використовуйте лише літери';
  const n = v.split(' ').filter(w => w.replace(/[-'’ʼ]/g, '').length >= 2).length;
  if(n < 3) return n === 2 ? 'Додайте по батькові' : "Вкажіть прізвище, ім'я та по батькові";
  return '';
};
const emailError = v => { v = v.trim(); if(!v) return 'Вкажіть email'; return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v) ? '' : 'Перевірте email, наприклад name@gmail.com'; };
function focusFirstInvalid(root){
  const f = root.querySelector('.f.invalid'); if(!f) return;
  f.scrollIntoView({block:'center', behavior:'smooth'});
  const i = f.querySelector('input:not(:disabled),textarea'); if(i) setTimeout(() => i.focus({preventScroll:true}), 250);
}

/* ---------- Nova Poshta API (публічні довідники, ключ не потрібен) ---------- */
const NP_URL = 'https://api.novaposhta.ua/v2.0/json/';
const npCache = new Map();
async function np(method, props){
  const key = method + JSON.stringify(props);
  if(npCache.has(key)) return npCache.get(key);
  const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 9000);
  try {
    const r = await fetch(NP_URL, {method:'POST', headers:{'Content-Type':'application/json'}, signal:ctrl.signal,
      body: JSON.stringify({apiKey:'', modelName:'AddressGeneral', calledMethod:method, methodProperties:props})});
    const j = await r.json();
    if(!j.success) throw new Error((j.errors || []).join(', ') || 'NP error');
    npCache.set(key, j.data); return j.data;
  } finally { clearTimeout(t); }
}
async function findCities(q){
  const data = await np('searchSettlements', {CityName:q, Limit:'20', Page:'1'});
  let list = (data[0]?.Addresses || []).map(a => ({ref:a.DeliveryCity, name:a.MainDescription, full:a.Present, wh:+a.Warehouses || 0}));
  if(ck.carrier === 'np') list = list.filter(c => c.wh > 0);
  return list;
}
async function findBranches(q){
  q = q.replace(/^№\s*/, '').trim();
  const p = {CityRef:ck.city.ref, Limit:'50', Page:'1', Language:'UA'};
  if(/^\d+$/.test(q)) p.WarehouseId = q; else if(q) p.FindByString = q;
  const data = await np('getWarehouses', p);
  return data.map(w => ({text:w.Description, post:w.CategoryOfWarehouse === 'Postomat'}));
}

/* ---------- autocomplete ---------- */
function autocomplete(input, {source, render, pick, minLen = 2, onFail}){
  const list = input.parentElement.querySelector('.ac-list');
  let items = [], idx = -1, timer, seq = 0;
  input.setAttribute('role', 'combobox'); input.setAttribute('aria-autocomplete', 'list'); input.setAttribute('aria-expanded', 'false');
  const close = () => { list.hidden = true; idx = -1; input.setAttribute('aria-expanded', 'false'); };
  const open = html => { list.innerHTML = html; list.hidden = false; input.setAttribute('aria-expanded', 'true'); };
  const run = () => {
    const q = input.value.trim();
    if(q.length < minLen){ close(); return; }
    const my = ++seq; open('<li class="ac-empty">Шукаємо…</li>');
    source(q).then(arr => {
      if(my !== seq || document.activeElement !== input) return;
      items = arr; idx = -1;
      open(arr.length ? arr.map((it, i) => `<li role="option" data-i="${i}">${render(it)}</li>`).join('') : '<li class="ac-empty">Нічого не знайдено. Спробуйте інакше</li>');
    }).catch(() => {
      if(my !== seq) return;
      items = []; open('<li class="ac-empty">Не вдалося завантажити довідник. Введіть вручну</li>');
      onFail && onFail();
    });
  };
  const choose = i => { if(items[i]){ pick(items[i]); close(); } };
  input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(run, 250); });
  input.addEventListener('focus', run);
  input.addEventListener('blur', () => setTimeout(close, 200));
  input.addEventListener('keydown', e => {
    if(list.hidden) return;
    const lis = [...list.querySelectorAll('[data-i]')];
    if((e.key === 'ArrowDown' || e.key === 'ArrowUp') && lis.length){
      e.preventDefault(); idx = (idx + (e.key === 'ArrowDown' ? 1 : -1) + lis.length) % lis.length;
      lis.forEach((l, i) => l.classList.toggle('act', i === idx)); lis[idx].scrollIntoView({block:'nearest'});
    } else if(e.key === 'Enter'){ e.preventDefault(); choose(idx >= 0 ? idx : (items.length === 1 ? 0 : -1)); }
    else if(e.key === 'Escape'){ e.stopPropagation(); close(); }
  });
  list.addEventListener('mousedown', e => e.preventDefault());
  list.addEventListener('click', e => { const li = e.target.closest('[data-i]'); if(li) choose(+li.dataset.i); });
}

/* ---------- checkout ---------- */
const ck = {name:'', phone:'', email:'', carrier:'np', city:null, cityText:'', branch:'', branchText:'', index:'', pay:'Оплата при отриманні', note:'', apiDown:false, tried:false};
const fld = (id, label, control, req, hint) => `<div class="f" data-field="${id}"><label for="${id}">${label}${req ? ' <span class="req">*</span>' : ''}</label>${control}<small class="msg" aria-live="polite"></small>${hint ? `<small class="hint">${hint}</small>` : ''}</div>`;

const ckChecks = {
  'o-name': () => fullNameError(ck.name),
  'o-phone': () => phoneError(ck.phone),
  'o-email': () => emailError(ck.email),
  'o-city': () => ck.city || (ck.apiDown && ck.cityText.trim()) ? '' : (ck.cityText.trim() ? 'Оберіть місто зі списку підказок' : 'Вкажіть місто'),
  'o-branch': () => ck.branch || (ck.apiDown && ck.branchText.trim()) ? '' : (!ck.city && !ck.apiDown ? 'Спочатку оберіть місто' : (ck.branchText.trim() ? 'Оберіть відділення зі списку підказок' : 'Оберіть відділення або поштомат')),
  'o-index': () => !ck.index ? 'Вкажіть індекс відділення' : (/^\d{5}$/.test(ck.index) ? '' : 'Індекс має містити 5 цифр'),
};
function checkField(id, shake){ const f = document.querySelector(`#orderForm [data-field="${id}"]`); if(f && ckChecks[id]) setErr(f, ckChecks[id](), shake); }

function renderCheckout(body){
  const isNP = ck.carrier === 'np';
  const branchCtl = isNP
    ? fld('o-branch', 'Відділення або поштомат', `<div class="ac"><input id="o-branch" autocomplete="off" placeholder="${ck.city || ck.apiDown ? 'Номер або адреса, напр. 12' : 'Спочатку оберіть місто'}" value="${esc(ck.branchText)}" ${ck.city || ck.apiDown ? '' : 'disabled'}><ul class="ac-list" role="listbox" hidden></ul></div>`, 1)
    : fld('o-index', 'Індекс відділення Укрпошти', `<input id="o-index" inputmode="numeric" maxlength="5" autocomplete="postal-code" placeholder="65000" value="${esc(ck.index)}">`, 1,
        'Індекс — 5 цифр. Його можна знайти на <a href="https://www.ukrposhta.ua/" target="_blank" rel="noopener">сайті Укрпошти</a>.');
  body.innerHTML = `
    <button class="back" data-act="back" style="margin-top:18px">← Назад до кошика</button>
    <form class="form" id="orderForm" novalidate style="padding-bottom:24px">
      <p class="req-note"><span class="req">*</span> — обов'язкові поля</p>
      <div class="f" data-field="o-name"><input id="o-name" autocomplete="name" autocapitalize="words" autocorrect="off" spellcheck="false" aria-label="Прізвище, ім'я, по батькові (обов'язкове поле)" placeholder="Прізвище, ім'я, по батькові *" value="${esc(ck.name)}"><small class="msg" aria-live="polite"></small></div>
      ${fld('o-phone', 'Телефон', `<div class="phone"><span>+38</span><input id="o-phone" class="js-phone" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="(0__) ___-__-__" value="${fmtPhone(ck.phone)}" data-d="${ck.phone}"></div>`, 1)}
      ${fld('o-email', 'Email', `<input id="o-email" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="name@gmail.com" value="${esc(ck.email)}">`, 1)}
      <div class="f"><span class="flabel">Служба доставки <span class="req">*</span></span>
        <div class="seg" role="radiogroup" aria-label="Служба доставки">
          <input type="radio" name="carrier" id="c-np" value="np" ${isNP ? 'checked' : ''}><label for="c-np"><i style="background:#da291c"></i>Нова Пошта</label>
          <input type="radio" name="carrier" id="c-up" value="up" ${isNP ? '' : 'checked'}><label for="c-up"><i style="background:#f9c400"></i>Укрпошта</label>
        </div>
      </div>
      ${fld('o-city', 'Місто або село', `<div class="ac"><input id="o-city" autocomplete="off" placeholder="Почніть вводити, напр. Одеса" value="${esc(ck.cityText)}"><ul class="ac-list" role="listbox" hidden></ul></div>`, 1)}
      ${branchCtl}
      <div class="f"><label for="o-pay">Оплата</label><select id="o-pay">${['Оплата при отриманні','Переказ на картку'].map(o => `<option ${o === ck.pay ? 'selected' : ''}>${o}</option>`).join('')}</select></div>
      <div class="f"><label for="o-note">Коментар</label><textarea id="o-note" placeholder="Побажання до замовлення">${esc(ck.note)}</textarea></div>
    </form>`;

  const form = $('#orderForm');
  ck.t0 = ck.t0 || Date.now();
  armForm(form, ck.t0);
  if(ck.tried) Object.keys(ckChecks).forEach(id => checkField(id));

  const bind = (id, key, check) => { const el = $('#' + id); if(!el) return;
    el.addEventListener('input', () => { ck[key] = el.dataset.d !== undefined && el.classList.contains('js-phone') ? (el.dataset.d || '') : el.value; if(ck.tried || el.closest('.f').classList.contains('invalid')) check && checkField(id); });
    el.addEventListener('blur', () => { if(el.value) check && checkField(id); });
  };
  bind('o-name', 'name', 1); bind('o-phone', 'phone', 1); bind('o-email', 'email', 1);
  bind('o-pay', 'pay'); bind('o-note', 'note');
  const idx = $('#o-index');
  if(idx){ idx.addEventListener('input', () => { idx.value = idx.value.replace(/\D/g, '').slice(0, 5); ck.index = idx.value; if(ck.tried || idx.closest('.f').classList.contains('invalid')) checkField('o-index'); });
    idx.addEventListener('blur', () => { if(idx.value) checkField('o-index'); }); }

  form.querySelectorAll('input[name=carrier]').forEach(r => r.addEventListener('change', () => {
    ck.carrier = r.value; ck.branch = ''; ck.branchText = '';
    if(ck.carrier === 'np' && ck.city && !ck.city.wh){ ck.city = null; }
    renderCheckout(body); $('#' + (r.value === 'np' ? 'c-np' : 'c-up')).focus();
  }));

  const city = $('#o-city');
  city.addEventListener('input', () => {
    ck.cityText = city.value;
    if(ck.city){ ck.city = null; ck.branch = ''; ck.branchText = ''; const b = $('#o-branch'); if(b){ b.value = ''; b.disabled = !ck.apiDown; b.placeholder = 'Спочатку оберіть місто'; } }
    if(ck.tried) checkField('o-city');
  });
  autocomplete(city, {
    source: findCities,
    render: c => `<b>${esc(c.name)}</b><small>${esc(c.full)}${ck.carrier === 'np' ? ` · ${c.wh} ${plural(c.wh,'відділення','відділення','відділень')}` : ''}</small>`,
    pick: c => {
      ck.city = c; ck.cityText = c.full; city.value = c.full; ck.branch = ''; ck.branchText = '';
      checkField('o-city');
      const b = $('#o-branch'); if(b){ b.disabled = false; b.value = ''; b.placeholder = 'Номер або адреса, напр. 12'; setTimeout(() => b.focus(), 50); }
      else { const i = $('#o-index'); if(i && !i.value) setTimeout(() => i.focus(), 50); }
    },
    onFail: () => { ck.apiDown = true; const b = $('#o-branch'); if(b){ b.disabled = false; b.placeholder = '№ відділення'; } },
  });

  const br = $('#o-branch');
  if(br){
    br.addEventListener('input', () => { ck.branchText = br.value; ck.branch = ''; if(ck.tried) checkField('o-branch'); });
    autocomplete(br, {
      source: q => ck.city ? findBranches(q) : Promise.resolve([]),
      minLen: 0,
      render: w => `${w.post ? '<span class="pill">Поштомат</span>' : ''}${esc(w.text)}`,
      pick: w => { ck.branch = w.text; ck.branchText = w.text; br.value = w.text; checkField('o-branch'); },
      onFail: () => { ck.apiDown = true; },
    });
  }
}

$('#drawer').addEventListener('submit', async e => {
  if(e.target.id !== 'orderForm') return;
  e.preventDefault();
  ck.tried = true;
  const ids = ['o-name','o-phone','o-email','o-city', ck.carrier === 'np' ? 'o-branch' : 'o-index'];
  ids.forEach(id => checkField(id, true));
  if(e.target.querySelector('.f.invalid')){ focusFirstInvalid(e.target); toast("Заповніть виділені поля"); return; }
  const spam = spamCheck(e.target, 'order');
  if(spam === 'fast' || spam === 'wait'){ spamToast(spam); return; }
  const isBot = spam === 'bot';
  const order = {
    type:'order', name:ck.name.trim().replace(/\s+/g,' '), phone:'+38' + ck.phone, email:ck.email.trim(),
    carrier: ck.carrier === 'np' ? 'Нова Пошта' : 'Укрпошта', city: ck.city ? ck.city.full : ck.cityText.trim(),
    point: ck.carrier === 'np' ? (ck.branch || ck.branchText.trim()) : ck.index, pay:ck.pay, note:ck.note.trim(),
    items:items().map(x => ({name:x.p.name, qty:x.q, price:x.p.price})), total:total(),
  };
  /* бот бачить «успіх», але нічого не надсилається */
  if(!isBot){
    if(!await submitForm(e.target, $('#drawerFoot [type=submit]'), order)) return;
    markSent('order');
  }
  cart = {}; save();
  Object.assign(ck, {branch:'', branchText:'', note:'', tried:false, t0:0});
  state.view = 'done'; renderCart();
});

function openCart(){ if(state.view==='done') state.view='cart'; renderCart(); $('#drawer').classList.add('on'); $('#overlay').classList.add('on'); $('#drawer').setAttribute('aria-hidden','false'); document.body.classList.add('lock'); }
function closeCart(){ $('#drawer').classList.remove('on'); $('#overlay').classList.remove('on'); $('#drawer').setAttribute('aria-hidden','true'); document.body.classList.remove('lock'); }
$('#cartBtn').onclick = openCart; $('#closeCart').onclick = closeCart; $('#overlay').onclick = closeCart;
document.addEventListener('keydown', e => { if(e.key==='Escape') closeCart(); });

let toastT;
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('on'); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('on'),2200); }

/* misc */
if($('#marquee')) $('#marquee').innerHTML = ['Очищення','Зволоження','Захист','Відновлення','Сяйво','Підбір косметологом'].map(w=>'<span>'+w+'</span>').join('');
$('#year').textContent = new Date().getFullYear();
/* mobile menu: open by tap, close by tap / swipe up / tap outside */
const menu = $('#menu'), burger = $('#burger');
const BURGER = '<svg viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></svg>', CROSS = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';
function setMenu(open){ menu.classList.toggle('on', open); burger.setAttribute('aria-expanded', open); burger.innerHTML = open ? CROSS : BURGER; burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Меню'); }
burger.onclick = e => { e.stopPropagation(); setMenu(!menu.classList.contains('on')); };
menu.addEventListener('click', e => { if(e.target.closest('a')) setMenu(false); });
document.addEventListener('click', e => { if(menu.classList.contains('on') && !menu.contains(e.target)) setMenu(false); });
let sy0 = null, sdy = 0;
menu.addEventListener('touchstart', e => { if(!menu.classList.contains('on')) return; sy0 = e.touches[0].clientY; sdy = 0; menu.classList.add('drag'); }, {passive:true});
menu.addEventListener('touchmove', e => {
  if(sy0 === null) return;
  sdy = Math.min(0, e.touches[0].clientY - sy0);
  if(sdy < 0){ e.preventDefault(); menu.style.transform = `translateY(${sdy}px)`; menu.style.opacity = Math.max(0, 1 + sdy / 260); }
}, {passive:false});
const endSwipe = () => {
  if(sy0 === null) return;
  menu.classList.remove('drag'); menu.style.transform = ''; menu.style.opacity = '';
  if(sdy < -50) setMenu(false);
  sy0 = null;
};
menu.addEventListener('touchend', endSwipe); menu.addEventListener('touchcancel', endSwipe);
let menuScrollY = 0;
new MutationObserver(() => { if(menu.classList.contains('on')) menuScrollY = scrollY; }).observe(menu, {attributes:true, attributeFilter:['class']});
addEventListener('scroll', () => { if(menu.classList.contains('on') && Math.abs(scrollY - menuScrollY) > 12) setMenu(false); }, {passive:true});
matchMedia('(min-width:861px)').addEventListener('change', e => { if(e.matches) setMenu(false); });

/* consultation form */
const cf = $('#consultForm');
if(cf){
  const cfChecks = { 'c-name': () => nameError($('#c-name').value, false), 'c-phone': () => phoneError($('#c-phone').dataset.d || '') };
  const cfCheck = (id, shake) => setErr(cf.querySelector(`[data-field="${id}"]`), cfChecks[id](), shake);
  Object.keys(cfChecks).forEach(id => {
    const el = $('#' + id);
    el.addEventListener('input', () => { if(el.closest('.f').classList.contains('invalid')) cfCheck(id); });
    el.addEventListener('blur', () => { if(el.value) cfCheck(id); });
  });
  armForm(cf);
  cf.addEventListener('submit', async e => {
    e.preventDefault();
    Object.keys(cfChecks).forEach(id => cfCheck(id, true));
    if(cf.querySelector('.f.invalid')){ focusFirstInvalid(cf); return; }
    const spam = spamCheck(cf, 'lead');
    if(spam === 'fast' || spam === 'wait'){ spamToast(spam); return; }
    if(spam !== 'bot'){
      const lead = {type:'lead', name:$('#c-name').value.trim(), phone:'+38' + $('#c-phone').dataset.d, msg:$('#c-msg').value.trim(), service:cf.dataset.service || ''};
      if(!await submitForm(cf, cf.querySelector('[type=submit]'), lead)) return;
      markSent('lead');
    }
    cf.reset(); $('#c-phone').dataset.d = '';
    toast("Дякуємо! Ми зв'яжемося з вами.");
  });
}
const io = new IntersectionObserver(es => es.forEach(x => { if(x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } }), {threshold:.12});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

if(hasCatalog) renderGrid();
renderCart();
