// 店家資料都在這裡，改文字、時間、連結只要改這個檔案。

export const shop = {
  name: 'Ona Beauty 歐娜指藝',
  nameZh: '歐娜指藝',
  nameEn: 'Ona Beauty',
  phone: '0979 667 548',
  address: '新北市新店區中興路一段50號',
  geo: { lat: 24.9593284, lng: 121.5391874 },
  mapUrl: 'https://maps.app.goo.gl/juc7kZWJQfKVTtYu9',
  lineId: '@kir0667a',
  lineUrl: 'https://lin.ee/2zLrwH9Q7',
};

// 0 是星期日。null 代表公休。改這裡時，booking/Code.gs 的 HOURS 也要一起改（npm test 會檢查）。
export const hours = {
  0: null,
  1: ['08:30', '20:30'],
  2: ['08:30', '20:30'],
  3: ['08:30', '20:30'],
  4: ['09:00', '20:30'],
  5: ['08:30', '21:00'],
  6: ['09:00', '21:00'],
};

export const booking = {
  // 部署 booking/Code.gs 後，把「網頁應用程式」網址貼在這裡，網站就會顯示即時空檔。
  apiUrl: '',
  daysAhead: 14,
  slotMinutes: 60,
  // 打烊前多久不再開始新的預約（分鐘）
  lastStartBefore: 90,
};

export const services = [
  { id: 'gel', name: '光療美甲', text: '修甲型、上色、照燈，單色到跳色都可以。' },
  { id: 'design', name: '美甲設計', text: '帶喜歡的圖來，或說個感覺，一起把款式定下來。' },
  { id: 'removal', name: '卸甲', text: '要換新款式，或想讓指甲休息一陣子，都先從卸乾淨開始。' },
  { id: 'spa', name: '手足按摩', text: '手部和足部都可以做，適合站了一整天之後。' },
  { id: 'brow', name: '霧眉', text: '想要自然一點還是明顯一點，先傳照片到 LINE 問問看。' },
];

// 甲片款式，id 對應 src/art/tips/<id>.svg
export const styles = [
  { id: 'solid', name: '單色' },
  { id: 'french', name: '法式' },
  { id: 'gradient', name: '漸層' },
  { id: 'cateye', name: '貓眼' },
  { id: 'marble', name: '暈染' },
  { id: 'check', name: '格紋' },
  { id: 'flower', name: '小花' },
  { id: 'foil', name: '金箔' },
];

// polish 主色、dark 暗面、light 亮面、wash 首頁底色、on 疊在主色上的文字
export const colors = [
  { id: 'lilac', name: '霧藕紫', polish: '#B9A3D0', dark: '#8A72A8', light: '#DDD0EA', wash: '#EBE4F2', on: '#2B1B33' },
  { id: 'rose', name: '豆沙', polish: '#CF8F92', dark: '#A8666B', light: '#EBC8C8', wash: '#F6E5E4', on: '#2B1B33' },
  { id: 'wine', name: '酒紅', polish: '#7A1F3A', dark: '#541226', light: '#C46A85', wash: '#F2DDE3', on: '#FFFFFF' },
  { id: 'milktea', name: '奶茶', polish: '#CDAE93', dark: '#A1805F', light: '#E9D7C6', wash: '#F3EAE1', on: '#2B1B33' },
  { id: 'forest', name: '墨綠', polish: '#1F4F45', dark: '#12342D', light: '#7FB3A4', wash: '#DCEAE5', on: '#FFFFFF' },
  { id: 'mist', name: '霧藍', polish: '#8DB0CC', dark: '#5F86A5', light: '#C8DCEA', wash: '#E2EDF5', on: '#2B1B33' },
  { id: 'coral', name: '珊瑚', polish: '#EE7D68', dark: '#C2543F', light: '#F9BFB2', wash: '#FCE6E0', on: '#2B1B33' },
  { id: 'night', name: '夜空', polish: '#2C2A5A', dark: '#1A183C', light: '#8683C4', wash: '#E1E0F1', on: '#FFFFFF' },
];

// 來源：Google 商家評論。rating、count、topics 是 asOf 當天的數字，記得偶爾更新。
export const reviews = {
  asOf: '2026 年 12 月 23 日',
  rating: '5.0',
  count: 397,
  topics: [
    { word: '技術', n: 40 },
    { word: '闆娘', n: 14 },
    { word: '美感', n: 12 },
    { word: '眉', n: 12 },
    { word: '作品', n: 11 },
    { word: '光療', n: 10 },
    { word: '自然', n: 10 },
    { word: '交通', n: 8 },
    { word: '精油', n: 5 },
  ],
  // 客人原文，一字不改，附上 Google 上的名字
  quote: { text: '很細心，比原圖還漂亮', author: '檸檬' },
  // 以下是評論重點整理，不是原文
  notes: [
    { title: '拿不定主意也沒關係', text: '第一次做美甲、或有選擇障礙的客人，都提到會得到清楚的說明和建議。' },
    { title: '做指甲像在休息', text: '有人天冷進門先泡了半小時的腳，在沙發上舒服到快睡著，也有人邊做邊追劇。' },
    { title: '快，但不馬虎', text: '有人臨時約也排得進去，也有人稱讚甲型修得好看、細節乾淨。' },
  ],
};
