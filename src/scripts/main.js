import { hours, booking, shop, stylePlans } from '../data/shop.js';
import { buildDays, openStatus, lineMessage, dayLabel, weekday, taipeiNow, WEEKDAYS } from './schedule.js';

const $ = (id) => document.getElementById(id);
const demo = new URLSearchParams(location.search).has('demo');
const state = { color: null, style: null, plan: 'picked', date: null, time: null, days: [] };

/* 單選群組：點選，或用方向鍵移動 */
function radios(group, onPick) {
  const items = [...group.querySelectorAll('[role=radio]')];
  const pick = (el, focus) => {
    items.forEach((x) => { x.setAttribute('aria-checked', String(x === el)); x.tabIndex = x === el ? 0 : -1; });
    onPick(el);
    if (focus) el.focus();
  };
  group.addEventListener('click', (e) => { const el = e.target.closest('[role=radio]'); if (el) pick(el); });
  group.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    pick(items[(items.indexOf(document.activeElement) + step + items.length) % items.length], true);
  });
  const current = () => items.find((x) => x.tabIndex === 0);
  pick(current());
  // on 為 false 時不標示選了哪個，但記得位置
  return { pick, current, mark: (on) => current().setAttribute('aria-checked', String(on)) };
}

/* 款式：picked 是從色板選的，其他是 stylePlans 的 id */
function plan() { return stylePlans.find((p) => p.id === state.plan); }

function setPlan(id) {
  state.plan = id;
  if (!state.color || !state.style) return;
  const other = plan();
  styleRadios.mark(!other);
  colorRadios?.mark(!other);
  $('picked-name').textContent = other ? other.name : state.color.name + state.style;
  $('ticket-tip').innerHTML = $('hero-tip').innerHTML = other ? $('blank-tip').innerHTML : styleRadios.current().querySelector('.art').innerHTML;
  $('hero-book').textContent = other ? '去預約' : '用這組去預約';
  $('plans').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.plan === id)));
  document.querySelector(`input[name=plan][value=${id}]`).checked = true;
  renderTicket();
}

// 款式分兩組，同時只攤開一組。選中的甲片一定在攤開的那組，插圖的漸層才參照得到。
const sets = [...$('fan').querySelectorAll('.sticks')];
const setButtons = [...$('style-sets').children];
let colorRadios;
const styleRadios = radios($('fan'), (el) => {
  sets.forEach((set, n) => {
    const on = set.contains(el);
    set.hidden = !on;
    setButtons[n].setAttribute('aria-pressed', String(on));
  });
  state.style = el.dataset.style;
  setPlan('picked');
});
setButtons.forEach((b, n) => b.addEventListener('click', () => {
  // 換組時選同一個位置的甲片，換回來就是原本那片
  const from = sets.find((set) => !set.hidden);
  if (from !== sets[n]) styleRadios.pick(sets[n].children[[...from.children].indexOf(styleRadios.current())]);
}));
colorRadios = radios($('dots'), (el) => {
  const c = state.color = JSON.parse(el.dataset.color);
  const root = document.documentElement.style;
  root.setProperty('--polish', c.polish);
  root.setProperty('--polish-dark', c.dark);
  root.setProperty('--polish-light', c.light);
  setPlan('picked');
});
$('plans').addEventListener('click', (e) => {
  const id = e.target.closest('button')?.dataset.plan;
  if (id) setPlan(id === state.plan ? 'picked' : id);
});
document.querySelectorAll('input[name=plan]').forEach((i) => i.addEventListener('change', () => setPlan(i.value)));

/* 營業狀態 */
const status = openStatus(hours);
$('open-status').textContent = status.text;
$('open-status').classList.toggle('is-open', status.open);
document.querySelector(`.hours tr[data-day="${weekday(taipeiNow().date)}"]`)?.classList.add('today');

/* 預約 */
function service() { return document.querySelector('input[name=service]:checked'); }
function wantsStyle() { return 'pickStyle' in service().dataset; }

function message() {
  const style = wantsStyle();
  return lineMessage({
    service: service().value, date: state.date, time: state.time,
    removal: $('needs-removal').checked ? service().dataset.removal : null,
    color: state.color?.name, style: style ? state.style : null, styleNote: style ? plan()?.note : null,
  });
}

function renderTicket() {
  const { removal } = service().dataset;
  $('with-removal').hidden = !removal;
  $('removal-name').textContent = removal ?? '';
  $('with-style').hidden = !wantsStyle();
  $('ticket-tip').hidden = !wantsStyle();
  const tip = wantsStyle() && plan()?.tip;
  $('plan-tip').hidden = !tip;
  $('plan-tip').textContent = tip || '';
  $('message').textContent = message();
}

function renderDays() {
  $('days').replaceChildren(...state.days.map((d) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'day';
    const none = !d.slots.some((s) => s.status !== 'full');
    b.disabled = none;
    b.setAttribute('aria-pressed', String(d.date === state.date));
    const free = d.slots.filter((s) => s.status === 'free').length;
    const sub = d.closed ? '公休' : !d.slots.length ? '已結束' : none ? '已滿' : free ? `${free} 個空檔` : '可詢問';
    b.innerHTML = `<small>${d.isToday ? '今天' : `週${WEEKDAYS[d.weekday]}`}</small><strong>${Number(d.date.slice(5, 7))}/${Number(d.date.slice(8))}</strong><small>${sub}</small>`;
    b.addEventListener('click', () => { state.date = d.date; state.time = null; renderBooking(); $('days').querySelector('[aria-pressed=true]')?.focus(); });
    return b;
  }));
}

function renderSlots() {
  const day = state.days.find((d) => d.date === state.date);
  $('slots').replaceChildren(...(day?.slots ?? []).map((s) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'slot';
    b.disabled = s.status === 'full';
    b.setAttribute('aria-pressed', String(s.time === state.time));
    b.setAttribute('aria-label', `${dayLabel(day.date)} ${s.time}${s.status === 'full' ? ' 已滿' : ''}`);
    b.textContent = s.time;
    b.addEventListener('click', () => {
      state.time = state.time === s.time ? null : s.time;
      renderSlots(); renderTicket();
      [...$('slots').children].find((x) => x.textContent === s.time)?.focus();
    });
    return b;
  }));
}

function renderBooking() {
  if (!state.days.some((d) => d.date === state.date && d.slots.some((s) => s.status !== 'full'))) {
    state.date = state.days.find((d) => d.slots.some((s) => s.status !== 'full'))?.date ?? null;
    state.time = null;
  }
  const slot = state.days.find((d) => d.date === state.date)?.slots.find((s) => s.time === state.time);
  if (!slot || slot.status === 'full') state.time = null;
  renderDays(); renderSlots(); renderTicket();
}

function demoData() {
  // 只給 ?demo=1 預覽用，畫面上會標明是示範資料
  const full = {};
  buildDays({ hours, booking }).forEach((d, i) => { full[d.date] = d.slots.filter((_, j) => (i * 5 + j * 7) % 11 < 5).map((s) => s.time); });
  return { updatedAt: new Date().toISOString(), full, closed: [] };
}

async function loadLive() {
  if (demo) return demoData();
  if (!booking.apiUrl) return null;
  const res = await fetch(booking.apiUrl, { signal: AbortSignal.timeout(10000) });
  const data = await res.json();
  if (!data.full) throw new Error('行事曆回應格式不對');
  return data;
}

async function refresh() {
  const legend = $('slot-legend');
  try {
    const live = await loadLive();
    state.days = buildDays({ hours, booking, live });
    legend.hidden = !live;
    if (live) {
      const at = new Date(live.updatedAt).toLocaleTimeString('zh-TW', { timeZone: 'Asia/Taipei', hour: '2-digit', minute: '2-digit', hour12: false });
      legend.textContent = demo ? '這是示範資料，不是真的預約狀況。' : `劃掉的時段已經有人約了。${at} 更新。`;
    }
  } catch (err) {
    console.warn('讀不到預約狀況', err);
    state.days = buildDays({ hours, booking });
    legend.hidden = false;
    legend.textContent = '現在讀不到即時空檔，先選想要的時段，店家會在 LINE 回覆有沒有空。';
  }
  renderBooking();
}

document.querySelectorAll('input[name=service]').forEach((i) => i.addEventListener('change', renderTicket));
$('needs-removal').addEventListener('change', renderTicket);

$('send').addEventListener('click', async () => {
  const text = message();
  if (matchMedia('(pointer: coarse)').matches) {
    location.href = `https://line.me/R/oaMessage/${encodeURIComponent(shop.lineId)}/?${encodeURIComponent(text)}`;
    return;
  }
  // 電腦版 LINE 不能預先帶入文字，改成複製
  const tab = window.open(shop.lineUrl, '_blank');
  if (tab) tab.opener = null;
  try {
    await navigator.clipboard.writeText(text);
    $('send-hint').textContent = '預約內容已複製，到 LINE 聊天室貼上就可以送出。';
  } catch {
    $('send-hint').textContent = '請選取上面的預約內容，複製後貼到 LINE 聊天室。';
  }
});

state.days = buildDays({ hours, booking });
renderBooking();
refresh();
if (booking.apiUrl && !demo) setInterval(() => { if (!document.hidden) refresh(); }, 120000);
