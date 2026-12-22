/* =====================================================================
   ROZA BEAUTY — посередник між сайтом і Telegram (Cloudflare Worker)

   Приймає заявки й замовлення з сайту та пересилає їх у Telegram.
   У цьому файлі НЕМАЄ секретів. Токен бота й ваш chat id зберігаються
   в Cloudflare: Worker → Settings → Variables and Secrets:
     BOT_TOKEN — токен від @BotFather   (тип Secret)
     CHAT_ID   — кому надсилати          (тип Secret)
     SHEET_URL — адреса Google Таблиці …/exec (тип Secret, необов'язково;
                 скрипт таблиці — у google-sheet.gs)
   ===================================================================== */

// З яких сайтів дозволено надсилати заявки
const ALLOWED_ORIGINS = ['https://bababoy5.github.io'];

const MAX_BODY = 10000;           // максимальний розмір запиту, байт
/* Ліміти рахує Cloudflare (Settings → Bindings → Rate limiter):
     RL_IP  — заявок за хвилину з однієї IP-адреси
     RL_ALL — заявок за хвилину з усього сайту
   Лічильник у пам'яті не годиться: у Cloudflare багато копій Worker, кожна рахує окремо. */
async function tooMany(limiter, key) {
  if (!limiter) return false;
  try { return !(await limiter.limit({ key })).success; } catch { return false; }
}

// Приймаємо лише відомі поля, лише текст і лише розумної довжини
const str = (v, max) => (typeof v === 'string' || typeof v === 'number' ? String(v) : '').trim().slice(0, max);
const int = (v, max) => { const n = Math.round(Number(v)); return n > 0 && n <= max ? n : 0; };

function cleanData(d) {
  const phone = str(d.phone, 20);
  if (!/^\+380\d{9}$/.test(phone)) return { error: 'phone' };
  const name = str(d.name, 120);
  if (!name) return { error: 'name' };
  if (d.type === 'lead') return { data: { type: 'lead', name, phone, service: str(d.service, 120), msg: str(d.msg, 1000) } };
  if (d.type !== 'order') return { error: 'bad_type' };
  const items = (Array.isArray(d.items) ? d.items : []).slice(0, 50)
    .map(i => ({ name: str(i?.name, 120), qty: int(i?.qty, 99), price: int(i?.price, 1000000) }))
    .filter(i => i.name && i.qty && i.price);
  if (!items.length) return { error: 'items' };
  const o = { type: 'order', name, phone, items, total: items.reduce((s, i) => s + i.price * i.qty, 0) }; // суму рахуємо самі
  for (const [k, max] of [['email', 120], ['carrier', 40], ['city', 200], ['point', 300], ['pay', 60], ['note', 1000]]) o[k] = str(d[k], max);
  if (!o.city || !o.point) return { error: 'delivery' };
  return { data: o };
}

const esc = s => String(s ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const money = n => Number(n || 0).toLocaleString('uk-UA') + ' ₴';

function corsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
}

function buildText(d) {
  if (d.type === 'lead') {
    return [
      '🌿 <b>Нова заявка з сайту</b>',
      d.service ? `Послуга: ${esc(d.service)}` : '',
      `Ім'я: ${esc(d.name)}`,
      `Телефон: ${d.phone}`,
      d.msg ? `Коментар: ${esc(d.msg)}` : '',
    ].filter(Boolean).join('\n');
  }
  // Telegram приймає до 4096 символів: дуже довгий список скорочуємо, повний буде в таблиці
  const lines = [];
  let size = 0;
  for (const i of d.items) {
    const line = `• ${esc(i.name)} × ${i.qty} — ${money(i.price * i.qty)}`;
    if (size + line.length > 1800) { lines.push(`…і ще позицій: ${d.items.length - lines.length}`); break; }
    lines.push(line); size += line.length;
  }
  return [
    '🛍 <b>Нове замовлення</b>',
    '',
    `ПІБ: ${esc(d.name)}`,
    `Телефон: ${d.phone}`,
    d.email ? `Email: ${esc(d.email)}` : '',
    '',
    `Доставка: ${esc(d.carrier)}`,
    `Місто: ${esc(d.city)}`,
    `Відділення / індекс: ${esc(d.point)}`,
    `Оплата: ${esc(d.pay)}`,
    d.note ? `Коментар: ${esc(d.note)}` : '',
    '',
    ...lines,
    `<b>Разом: ${money(d.total)}</b>`,
  ].filter((x, i, a) => x !== '' || a[i - 1] !== '').join('\n');
}

// Додає рядок у Google Таблицю. Повертає true, якщо записано
async function addToSheet(env, d) {
  try {
    const r = await fetch(env.SHEET_URL, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(d), signal: AbortSignal.timeout(8000),
    });
    return r.ok && (await r.json()).ok === true;
  } catch { return false; }
}

/* ---------- відповіді бота ----------
   Один раз відкрийте в браузері https://АДРЕСА-WORKER/setup — після цього бот
   на будь-яке повідомлення відповідає ID чату (його треба вписати в CHAT_ID).
   Коли CHAT_ID вписано, /setup вимикається. */
const telegram = (env, method, body) => fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  signal: AbortSignal.timeout(6000),
});

// Підпис, за яким упізнаємо, що запит справді від Telegram
async function hookSecret(env) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${env.BOT_TOKEN}:webhook`));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}

async function setupBot(url, env) {
  if (env.CHAT_ID) return new Response('Forbidden', { status: 403 }); // уже налаштовано
  if (!env.BOT_TOKEN) return new Response('Спочатку додайте секрет BOT_TOKEN', { status: 500 });
  const r = await telegram(env, 'setWebhook', {
    url: `${url.origin}/tg`, secret_token: await hookSecret(env), allowed_updates: ['message'],
  });
  return new Response(r.ok ? 'Готово! Напишіть боту будь-що — він надішле ваш ID.' : 'Telegram не прийняв токен. Перевірте BOT_TOKEN.',
    { status: r.ok ? 200 : 502, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

async function onTelegram(req, env) {
  if (!env.BOT_TOKEN || req.headers.get('X-Telegram-Bot-Api-Secret-Token') !== await hookSecret(env)) {
    return new Response('Forbidden', { status: 403 });
  }
  const update = await req.json().catch(() => null);
  const chat = update?.message?.chat;
  if (chat) {
    const linked = String(chat.id) === String(env.CHAT_ID || '').trim();
    await telegram(env, 'sendMessage', { chat_id: chat.id, text: linked
      ? '✅ Бот працює. Заявки з сайту ROZA BEAUTY надходитимуть сюди.'
      : `Вітаємо! ID цього чату: ${chat.id}` });
  }
  return new Response('ok');
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === 'GET' && url.pathname === '/setup') return setupBot(url, env);
    if (req.method === 'POST' && url.pathname === '/tg') return onTelegram(req, env);

    const origin = req.headers.get('Origin') || '';
    const allowed = ALLOWED_ORIGINS.includes(origin);

    if (req.method === 'OPTIONS') {
      return new Response(null, { status: allowed ? 204 : 403, headers: allowed ? corsHeaders(origin) : {} });
    }
    if (req.method !== 'POST' || !allowed) return new Response('Forbidden', { status: 403 });

    const reply = (status, body) => new Response(JSON.stringify(body), {
      status, headers: { ...corsHeaders(origin), 'Content-Type': 'application/json' },
    });

    if (!env.BOT_TOKEN || !env.CHAT_ID) return reply(500, { ok: false, error: 'not_configured' });
    if (await tooMany(env.RL_IP, req.headers.get('CF-Connecting-IP') || 'unknown')) return reply(429, { ok: false, error: 'too_many' });

    const raw = await req.text();
    if (raw.length > MAX_BODY) return reply(413, { ok: false, error: 'too_big' });
    let d;
    try { d = JSON.parse(raw); } catch { return reply(400, { ok: false, error: 'bad_json' }); }
    if (!d || typeof d !== 'object') return reply(400, { ok: false, error: 'bad_json' });

    if (d.hp) return reply(200, { ok: true }); // поле-пастка заповнене — це бот, мовчки ігноруємо

    const { data, error } = cleanData(d);
    if (error) return reply(400, { ok: false, error });
    if (await tooMany(env.RL_ALL, 'all')) return reply(429, { ok: false, error: 'too_many' });
    const text = buildText(data);

    // Таблиця — додатковий журнал: якщо вона недоступна, заявка все одно прийде в Telegram
    const saved = env.SHEET_URL ? await addToSheet(env, data) : null;
    const note = saved === false ? '\n\n⚠️ У таблицю не записалося — додайте вручну.' : '';
    const sent = await telegram(env, 'sendMessage', {
      chat_id: env.CHAT_ID, text: text + note, parse_mode: 'HTML', disable_web_page_preview: true,
    }).then(r => r.ok, () => false);
    const ok = sent || saved === true;
    return reply(ok ? 200 : 502, { ok });
  },
};
