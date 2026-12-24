import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';
import { hours, booking, services, styleSets, colors, prices } from '../src/data/shop.js';
import { buildDays, openStatus, lineMessage, slotsFor } from '../src/scripts/schedule.js';

const at = (s) => new Date(`${s}+08:00`);

/** 用假的 Google 服務跑 Code.gs */
function appsScript(events) {
  const ctx = vm.createContext({
    Date, JSON,
    Utilities: { formatDate: (d) => new Date(d.getTime() + 8 * 3600e3).toISOString().slice(0, 10) },
    CalendarApp: { getCalendarById: () => ({ getEvents: () => events.map((e) => ({
      isAllDayEvent: () => Boolean(e.allDay), getTitle: () => e.title,
      getStartTime: () => at(e.from), getEndTime: () => at(e.to),
    })) }) },
  });
  vm.runInContext(readFileSync(new URL('../booking/Code.gs', import.meta.url), 'utf8'), ctx);
  return ctx;
}

test('Code.gs 的營業時間設定和網站一致', () => {
  const gs = appsScript([]);
  assert.deepEqual(JSON.parse(JSON.stringify(gs.HOURS)), JSON.parse(JSON.stringify(hours)));
  assert.equal(gs.SLOT_MINUTES, booking.slotMinutes);
  assert.equal(gs.DAYS_AHEAD, booking.daysAhead);
});

test('日曆行程會變成已滿時段，且不洩漏標題', () => {
  const now = at('2026-12-23T08:00:00');
  const live = appsScript([
    { title: '王小姐 0912', from: '2026-12-24T10:00:00', to: '2026-12-24T12:00:00' },
    { title: '公休', allDay: true, from: '2026-12-25T00:00:00', to: '2026-12-26T00:00:00' },
    { title: '進貨', allDay: true, from: '2026-12-26T00:00:00', to: '2026-12-27T00:00:00' },
  ]).availability(now);
  assert.ok(!JSON.stringify(live).includes('王小姐'));
  const days = buildDays({ hours, booking, live: JSON.parse(JSON.stringify(live)), now });
  const day = (d) => days.find((x) => x.date === d);
  assert.deepEqual(day('2026-12-24').slots.filter((s) => s.status === 'full').map((s) => s.time), ['10:00', '11:00']);
  assert.equal(day('2026-12-25').closed, true);
  assert.equal(day('2026-12-26').closed, false);
  assert.equal(day('2026-12-27').closed, true, '星期日公休');
});

test('沒接行事曆時不會宣稱有空', () => {
  const days = buildDays({ hours, booking, now: at('2026-12-23T08:00:00') });
  assert.ok(days.flatMap((d) => d.slots).every((s) => s.status === 'ask'));
});

test('今天已過的時段不出現', () => {
  const [today] = buildDays({ hours, booking, now: at('2026-12-23T18:00:00') });
  assert.deepEqual(today.slots.map((s) => s.time), ['18:30']);
});

test('最後一個時段在打烊前 90 分鐘以前', () => {
  assert.equal(slotsFor('2026-12-24', hours, booking).at(-1), '19:00');
});

test('營業狀態用台北時間', () => {
  assert.equal(openStatus(hours, at('2026-12-23T12:00:00')).text, '營業中，今天到 20:30');
  assert.equal(openStatus(hours, at('2026-12-23T07:00:00')).text, '還沒開門，今天 08:30 開始');
  assert.equal(openStatus(hours, at('2026-12-26T22:00:00')).text, '已打烊，星期一 08:30 開門');
  assert.equal(openStatus(hours, at('2026-12-27T12:00:00')).text, '已打烊，明天 08:30 開門');
});

test('LINE 訊息內容', () => {
  assert.equal(
    lineMessage({ service: '凝膠美甲', color: '酒紅', style: '貓眼', date: '2026-12-24', time: '10:00' }),
    '你好，我想預約：\n服務：凝膠美甲\n款式：酒紅貓眼\n時間：12/24（四） 10:00',
  );
});

test('不從色板選款式時，LINE 訊息寫明怎麼決定', () => {
  assert.equal(lineMessage({ service: '凝膠美甲', color: '酒紅', style: '貓眼', styleNote: '當天討論' }), '你好，我想預約：\n服務：凝膠美甲\n款式：當天討論');
});

test('需要卸甲會寫進 LINE 訊息', () => {
  assert.equal(lineMessage({ service: '凝膠美甲', removal: '卸甲' }), '你好，我想預約：\n服務：凝膠美甲（需要先卸甲）');
});

test('收合時顯示的代表價格和價目表一致', () => {
  for (const p of prices) {
    const all = p.tables.flatMap((t) => t.rows.map((r) => r[2]));
    for (const m of p.brief.match(/\$[\d,]+/g)) assert.ok(all.includes(m), `${p.name} ${m}`);
  }
});

test('色板每組款式數量一樣，名稱不重複', () => {
  assert.equal(new Set(styleSets.map((s) => s.items.length)).size, 1);
  for (const list of [styleSets.flatMap((s) => s.items), colors]) assert.equal(new Set(list.map((x) => x.name)).size, list.length);
});

test('價目表每一列都有價格，有回補欄的每列都有回補價', () => {
  for (const t of prices.flatMap((p) => p.tables)) for (const r of t.rows) {
    assert.equal(r.length, t.refill ? 4 : 3, `${t.title} ${r[0]}`);
    assert.match(r.at(-1), /\$\d|免費/, `${t.title} ${r[0]}`);
  }
});

test('每個服務和款式都有圖', () => {
  for (const s of services.flatMap((g) => g.items)) assert.ok(existsSync(new URL(`../src/art/services/${s.id}.svg`, import.meta.url)), s.id);
  for (const s of styleSets.flatMap((set) => set.items)) assert.ok(existsSync(new URL(`../src/art/tips/${s.id}.svg`, import.meta.url)), s.id);
});
