// 時段計算，不碰 DOM，方便測試。日期一律用台北時間的 'YYYY-MM-DD'，時間用 'HH:MM'。

const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const toTime = (n) => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;

export const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六'];

/** 台北現在的日期與分鐘數，客人在國外開網頁也不會錯 */
export function taipeiNow(now = new Date()) {
  const t = new Date(now.getTime() + 8 * 3600e3);
  return { date: t.toISOString().slice(0, 10), minutes: t.getUTCHours() * 60 + t.getUTCMinutes() };
}

export function addDays(date, n) {
  return new Date(Date.parse(`${date}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
}

export const weekday = (date) => new Date(`${date}T00:00:00Z`).getUTCDay();

/** 某一天可以開始預約的時間 */
export function slotsFor(date, hours, { slotMinutes, lastStartBefore }) {
  const h = hours[weekday(date)];
  if (!h) return [];
  const out = [];
  for (let t = toMin(h[0]); t <= toMin(h[1]) - lastStartBefore; t += slotMinutes) out.push(toTime(t));
  return out;
}

/**
 * 接下來幾天的時段。live 是行事曆 API 的回應 { full: {日期: [時間]}, closed: [日期] }，
 * 沒有 live 時 status 一律是 'ask'（只能當作希望時段，要由店家確認）。
 */
export function buildDays({ hours, booking, live = null, now = new Date() }) {
  const today = taipeiNow(now);
  return Array.from({ length: booking.daysAhead }, (_, i) => {
    const date = addDays(today.date, i);
    const closed = !hours[weekday(date)] || Boolean(live?.closed?.includes(date));
    const full = new Set(live?.full?.[date] ?? []);
    const slots = closed ? [] : slotsFor(date, hours, booking)
      .filter((t) => i > 0 || toMin(t) > today.minutes)
      .map((time) => ({ time, status: !live ? 'ask' : full.has(time) ? 'full' : 'free' }));
    return { date, weekday: weekday(date), isToday: i === 0, closed, slots };
  });
}

/** 現在有沒有營業 */
export function openStatus(hours, now = new Date()) {
  const { date, minutes } = taipeiNow(now);
  const today = hours[weekday(date)];
  if (today && minutes >= toMin(today[0]) && minutes < toMin(today[1])) {
    return { open: true, text: `營業中，今天到 ${today[1]}` };
  }
  if (today && minutes < toMin(today[0])) return { open: false, text: `還沒開門，今天 ${today[0]} 開始` };
  for (let i = 1; i <= 7; i++) {
    const wd = weekday(addDays(date, i));
    if (hours[wd]) return { open: false, text: `已打烊，${i === 1 ? '明天' : `星期${WEEKDAYS[wd]}`} ${hours[wd][0]} 開門` };
  }
  return { open: false, text: '目前休息中' };
}

export const dayLabel = (date) => `${Number(date.slice(5, 7))}/${Number(date.slice(8))}（${WEEKDAYS[weekday(date)]}）`;

export function lineMessage({ service, removal, color, style, styleNote, date, time }) {
  return [
    '你好，我想預約：',
    service && `服務：${service}${removal ? `（需要先${removal}）` : ''}`,
    (styleNote || style) && `款式：${styleNote || color + style}`,
    date && `時間：${dayLabel(date)}${time ? ` ${time}` : ''}`,
  ].filter(Boolean).join('\n');
}
