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
const LIMIT = 5;                  // не більше 5 заявок…
const WINDOW_MS = 10 * 60 * 1000; // …за 10 хвилин з однієї IP-адреси
const hits = new Map();

function tooMany(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > LIMIT;
}

const esc = (s, max = 500) =>
  String(s ?? '').slice(0, max).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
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

function buildText(d, phone) {
  if (d.type === 'lead') {
    return [
      '🌿 <b>Нова заявка з сайту</b>',
      d.service ? `Послуга: ${esc(d.service, 120)}` : '',
      `Ім'я: ${esc(d.name, 80)}`,
      `Телефон: ${phone}`,
      d.msg ? `Коментар: ${esc(d.msg, 1000)}` : '',
    ].filter(Boolean).join('\n');
  }
  if (d.type === 'order') {
    const items = (Array.isArray(d.items) ? d.items : []).slice(0, 50)
      .map(i => `• ${esc(i.name, 120)} × ${Number(i.qty) || 0} — ${money((Number(i.price) || 0) * (Number(i.qty) || 0))}`);
    if (!items.length) return '';
    return [
      '🛍 <b>Нове замовлення</b>',
      '',
      `ПІБ: ${esc(d.name, 120)}`,
      `Телефон: ${phone}`,
      d.email ? `Email: ${esc(d.email, 120)}` : '',
      '',
      `Доставка: ${esc(d.carrier, 40)}`,
      `Місто: ${esc(d.city, 200)}`,
      `Відділення / індекс: ${esc(d.point, 200)}`,
      `Оплата: ${esc(d.pay, 60)}`,
      d.note ? `Коментар: ${esc(d.note, 1000)}` : '',
      '',
      ...items,
      `<b>Разом: ${money(d.total)}</b>`,
    ].filter((x, i, a) => x !== '' || a[i - 1] !== '').join('\n');
  }
  return '';
}

// Додає рядок у Google Таблицю. Повертає true, якщо записано
async function addToSheet(env, d, phone) {
  try {
    const r = await fetch(env.SHEET_URL, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...d, phone }), signal: AbortSignal.timeout(8000),
    });
    return r.ok && (await r.json()).ok === true;
  } catch { return false; }
}

/* ---------- відповіді бота ----------
   Один раз відкрийте в браузері https://АДРЕСА-WORKER/setup — після цього бот
   на будь-яке повідомлення відповідає ID чату (його треба вписати в CHAT_ID). */
const telegram = (env, method, body) => fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
});

// Підпис, за яким упізнаємо, що запит справді від Telegram
async function hookSecret(env) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${env.BOT_TOKEN}:webhook`));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}

async function setupBot(url, env) {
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
    if (tooMany(req.headers.get('CF-Connecting-IP') || 'unknown')) return reply(429, { ok: false, error: 'too_many' });

    const raw = await req.text();
    if (raw.length > MAX_BODY) return reply(413, { ok: false, error: 'too_big' });
    let d;
    try { d = JSON.parse(raw); } catch { return reply(400, { ok: false, error: 'bad_json' }); }
    if (!d || typeof d !== 'object') return reply(400, { ok: false, error: 'bad_json' });

    if (d.hp) return reply(200, { ok: true }); // поле-пастка заповнене — це бот, мовчки ігноруємо

    const phone = String(d.phone || '');
    if (!/^\+380\d{9}$/.test(phone)) return reply(400, { ok: false, error: 'phone' });

    const text = buildText(d, phone);
    if (!text) return reply(400, { ok: false, error: 'bad_type' });

    // Таблиця — додатковий журнал: якщо вона недоступна, заявка все одно прийде в Telegram
    const saved = env.SHEET_URL ? await addToSheet(env, d, phone) : null;
    const note = saved === false ? '\n\n⚠️ У таблицю не записалося — додайте вручну.' : '';
    const sent = await telegram(env, 'sendMessage', {
      chat_id: env.CHAT_ID, text: text + note, parse_mode: 'HTML', disable_web_page_preview: true,
    }).then(r => r.ok, () => false);
    const ok = sent || saved === true;
    return reply(ok ? 200 : 502, { ok });
  },
};
