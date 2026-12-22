/** @OnlyCurrentDoc */
/* =====================================================================
   ROZA BEAUTY — журнал заявок у Google Таблиці (Google Apps Script)

   Вставляється в таблицю: Розширення → Apps Script.
   1) один раз запустити функцію setup — створить обидві вкладки;
   2) Deploy → New deployment → Web app (Execute as: Me, Access: Anyone);
   3) отриману адресу …/exec зберегти в Cloudflare як секрет SHEET_URL.
   Адресу /exec нікому не показуйте: хто її знає, може додавати рядки.
   ===================================================================== */

const MASTERS = ['Ольга Жданова', 'Наталія', 'Тетяна', 'Оксана'];

const TABS = {
  lead: {
    name: 'Послуги',
    head: ['Отримано', 'Статус', 'Послуга', "Ім'я", 'Телефон', 'Коментар клієнта', 'Майстер', 'Дата і час візиту', 'Нотатки'],
    width: [130, 130, 210, 140, 140, 260, 150, 150, 240],
    status: ['Нова', 'Підтверджено', 'Виконано', 'Скасовано'],
    row: d => [new Date(), 'Нова', d.service || 'Підбір догляду (консультація)', d.name, d.phone, d.msg, '', '', ''],
  },
  order: {
    name: 'Замовлення',
    head: ['Отримано', 'Статус', 'ПІБ', 'Телефон', 'Товари', 'Сума, ₴', 'Доставка', 'Місто', 'Відділення / індекс', 'Оплата', 'Email', 'Коментар клієнта', 'ТТН', 'Нотатки'],
    width: [130, 130, 210, 140, 300, 90, 110, 200, 260, 160, 190, 220, 150, 220],
    status: ['Нове', 'Зібрано', 'Відправлено', 'Виконано', 'Скасовано'],
    row: d => [new Date(), 'Нове', d.name, d.phone,
      (d.items || []).slice(0, 50).map(i => `${i.name} × ${i.qty}`).join('\n'),
      Number(d.total) || 0, d.carrier, d.city, d.point, d.pay, d.email, d.note, '', ''],
  },
};

const COLORS = {
  'Нова': '#fff2cc', 'Нове': '#fff2cc', 'Підтверджено': '#dce9f7', 'Зібрано': '#dce9f7',
  'Відправлено': '#e6dff2', 'Виконано': '#dfe8d0', 'Скасовано': '#eeeeee',
};

// Текст клієнта завжди лишається текстом: «=…» не стане формулою, «+380…» — числом
const safe = v => {
  if (v === undefined || v === null) return '';
  if (typeof v !== 'string') return v;
  const s = v.slice(0, 2000);
  return /^[=+\-@']/.test(s) ? "'" + s : s;
};

function setup() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  book.setSpreadsheetTimeZone('Europe/Kiev');
  Object.values(TABS).forEach(t => {
    const sh = book.getSheetByName(t.name) || book.insertSheet(t.name);
    const rows = sh.getMaxRows() - 1;
    sh.getRange(1, 1, 1, t.head.length).setValues([t.head])
      .setFontWeight('bold').setFontColor('#ffffff').setBackground('#454a2c').setVerticalAlignment('middle');
    sh.setFrozenRows(1);
    t.width.forEach((w, i) => sh.setColumnWidth(i + 1, w));
    sh.getRange(2, 1, rows, t.head.length).setVerticalAlignment('top').setWrap(true);
    sh.getRange(2, 1, rows, 1).setNumberFormat('dd.MM.yyyy HH:mm');

    const list = (title, values, strict) => sh.getRange(2, t.head.indexOf(title) + 1, rows, 1).setDataValidation(
      SpreadsheetApp.newDataValidation().requireValueInList(values, true).setAllowInvalid(!strict).build());
    list('Статус', t.status, true);
    if (t.head.includes('Майстер')) list('Майстер', MASTERS, false);
    if (t.head.includes('Дата і час візиту')) {
      sh.getRange(2, t.head.indexOf('Дата і час візиту') + 1, rows, 1).setNumberFormat('dd.MM.yyyy HH:mm');
    }

    // колір усього рядка залежить від статусу
    const area = sh.getRange(2, 1, rows, t.head.length);
    sh.setConditionalFormatRules(t.status.map(s => SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied(`=$B2="${s}"`).setBackground(COLORS[s]).setRanges([area]).build()));
  });
}

function doPost(e) {
  const answer = ok => ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(ContentService.MimeType.JSON);
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(5000);
    const d = JSON.parse(e.postData.contents);
    const t = Object.prototype.hasOwnProperty.call(TABS, d.type) ? TABS[d.type] : null;
    if (!t) return answer(false);
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(t.name);
    if (!sh) return answer(false);
    sh.appendRow(t.row(d).map(safe));
    return answer(true);
  } catch (err) {
    console.error(err);
    return answer(false);
  } finally {
    lock.releaseLock();
  }
}
