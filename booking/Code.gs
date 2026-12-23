/**
 * 歐娜指藝：把 Google 日曆變成網站上的「預約狀況」。
 * 只回傳哪些時段已滿，不會回傳客人姓名、電話或行程標題。
 * 安裝步驟在 booking/README.md。
 */

// 預約用的日曆 ID。日曆設定 → 整合日曆 → 日曆 ID。
var CALENDAR_ID = '請貼上日曆 ID';

// 同一時間最多可以接幾位客人（幾位美甲師就填幾）
var CAPACITY = 1;

// 以下三項要和網站 src/data/shop.js 一致
var HOURS = {
  0: null,
  1: ['08:30', '20:30'],
  2: ['08:30', '20:30'],
  3: ['08:30', '20:30'],
  4: ['09:00', '20:30'],
  5: ['08:30', '21:00'],
  6: ['09:00', '21:00']
};
var SLOT_MINUTES = 60;
var DAYS_AHEAD = 14;

function doGet() {
  var cache = CacheService.getScriptCache();
  var body = cache.get('availability');
  if (!body) {
    body = JSON.stringify(availability(new Date()));
    cache.put('availability', body, 60); // 最多慢 1 分鐘
  }
  return ContentService.createTextOutput(body).setMimeType(ContentService.MimeType.JSON);
}

function availability(now) {
  var calendar = CalendarApp.getCalendarById(CALENDAR_ID);
  if (!calendar) throw new Error('找不到日曆，請檢查 CALENDAR_ID');

  var DAY = 24 * 60 * 60 * 1000;
  var today = Utilities.formatDate(now, 'Asia/Taipei', 'yyyy-MM-dd');
  var start = new Date(today + 'T00:00:00+08:00');
  var events = calendar.getEvents(start, new Date(start.getTime() + DAYS_AHEAD * DAY)).map(function (e) {
    var allDay = e.isAllDayEvent();
    return {
      allDay: allDay,
      dayOff: allDay && e.getTitle().indexOf('休') !== -1, // 整天行程標題有「休」就是公休
      from: e.getStartTime().getTime(),
      to: e.getEndTime().getTime()
    };
  });

  var full = {};
  var closed = [];
  for (var i = 0; i < DAYS_AHEAD; i++) {
    var dayStart = start.getTime() + i * DAY;
    var date = Utilities.formatDate(new Date(dayStart), 'Asia/Taipei', 'yyyy-MM-dd');
    var hours = HOURS[new Date(date + 'T00:00:00Z').getUTCDay()];
    var off = events.some(function (e) { return e.dayOff && e.from < dayStart + DAY && e.to > dayStart; });
    if (!hours || off) { closed.push(date); continue; }

    var taken = [];
    for (var m = minutes(hours[0]); m < minutes(hours[1]); m += SLOT_MINUTES) {
      var from = dayStart + m * 60000;
      var to = from + SLOT_MINUTES * 60000;
      var count = events.filter(function (e) { return !e.allDay && e.from < to && e.to > from; }).length;
      if (count >= CAPACITY) taken.push(clock(m));
    }
    if (taken.length) full[date] = taken;
  }
  return { updatedAt: now.toISOString(), full: full, closed: closed };
}

function minutes(t) { var p = t.split(':'); return Number(p[0]) * 60 + Number(p[1]); }
function clock(n) { return ('0' + Math.floor(n / 60)).slice(-2) + ':' + ('0' + (n % 60)).slice(-2); }
