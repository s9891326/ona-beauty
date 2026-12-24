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
  igId: 'onabeauty_nail',
  igUrl: 'https://www.instagram.com/onabeauty_nail/',
  fbUrl: 'https://www.facebook.com/YayanailTP',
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

// 服務分三大類。項目的 id 對應 src/art/services/<id>.svg
export const services = [
  {
    id: 'nail', name: '美甲', removal: '卸甲',
    items: [
      { id: 'gel', name: '凝膠美甲', text: '單色、跳色到造型都可以，單色已含基礎保養。', pickStyle: true },
      { id: 'acrylic', name: '水晶指甲', text: '硬度高，想延長或調整甲型都適合。', pickStyle: true },
      { id: 'shape', name: '指甲矯正', text: '想改善甲型，先傳指甲照片來討論。' },
      { id: 'spa', name: '手足保養', text: '修甲型、去硬皮、保養指緣，可升級足浴和按摩。' },
      { id: 'toe', name: '嵌甲處理', text: '先傳照片評估。已經紅腫疼痛，請先看醫師。' },
    ],
  },
  {
    id: 'lash', name: '美睫', removal: '卸睫',
    items: [
      { id: 'lash3d', name: '3D 日式', text: '根根分明，自然乾淨。' },
      { id: 'lash6d', name: '6D 韓式', text: '細緻羽毛款，輕柔蓬鬆。' },
      { id: 'lash9d', name: '9D 中式', text: '層次豐富，束感又蓬鬆。' },
    ],
  },
  {
    id: 'brow', name: '紋繡', removal: null,
    items: [
      { id: 'brow', name: '霧眉', text: '粉霧感的眉色，素顏也好看。' },
      { id: 'eyeliner', name: '美瞳線', text: '眼睛有神，看不出畫過。' },
      { id: 'lips', name: '嘟嘟唇', text: '改善偏暗或偏白的唇色。' },
    ],
  },
];

// 老師經歷，年份新的在前面
export const teacher = {
  name: 'Sharon 老師',
  intro: '美甲、美睫都通過 TNL、NCCA 中級檢定。',
  career: [
    { year: '2021', items: ['歐娜指藝工作室負責人', '在美國學習獨特水晶技術'] },
    { year: '2019', items: ['鳳凰盃美甲沙龍彩繪組冠軍', '鳳凰盃美睫韓式 6D 靜態組冠軍', '稻江中山社區大學美甲講師', '台北亞樣美甲店長'] },
    { year: '2017', items: ['取得 TNA、TNL、NCCA 證照'] },
  ],
  care: [
    { name: '美睫', text: '依眼型調整，使用 SGS 合格認證產品和日本黑膠。' },
    { name: '紋繡', text: '工具完整消毒，一人一套。' },
  ],
};

// 價目表，來源是店內紙本價目表。改價格改這裡就好。
// rows：[項目, 補充, 價格] 或 [項目, 補充, 價格, 回補價]
// brief 是收合時顯示的代表價格，金額要和 rows 裡的一樣（npm test 會檢查）
export const prices = [
  {
    name: '美甲',
    brief: '單色凝膠 $1,200',
    tables: [
      { title: '凝膠', rows: [
        ['單色凝膠', '含基礎保養', '$1,200'],
        ['造型', '含跳色', '$1,400 起'],
        ['快速延甲', '', '$150／指'],
        ['補甲', '', '$50／指'],
        ['加厚', '', '$200'],
      ] },
      { title: '水晶', note: '水晶加凝膠，凝膠半價。', rows: [
        ['單指', '', '$200 起'],
        ['十指短甲', '', '$1,200'],
        ['十指延甲', '甲片一半', '$1,600'],
        ['十指延甲', '超過甲片一半', '$2,200 起'],
        ['回補短甲', '', '$800'],
        ['回補長甲', '', '$1,400 起'],
      ] },
      { title: '手足保養', note: '做足部保養，每項加 $200。', rows: [
        ['手部基礎保養', '30 分鐘', '$380'],
        ['Jo Malone 去角質', '', '$100'],
        ['升級 Sabon 保養', '20 分鐘，原價 $900', '加 $690'],
        ['足底去繭', '', '$500'],
        ['指甲油', '', '$100'],
      ] },
      { title: '卸甲', rows: [
        ['卸甲續做', '', '$200 起'],
        ['單純卸甲', '', '$500 起'],
      ] },
    ],
    ask: '指甲矯正、嵌甲處理',
  },
  {
    name: '美睫',
    brief: '3D $1,500 起，6D $1,700 起',
    tables: [
      { title: '3D 日式', refill: '3 週內回補', rows: [
        ['100 根', '', '$1,500', '$1,000'],
        ['150 根', '', '$2,000', '$1,400'],
        ['200 根', '', '$2,500', '$1,700'],
      ] },
      { title: '6D 韓式', refill: '3 週內回補', rows: [
        ['300 根', '', '$1,700', '$1,200'],
        ['400 根', '', '$2,100', '$1,400'],
        ['500 根', '', '$2,400', '$1,600'],
        ['600 根', '', '$2,700', '$1,800'],
        ['接滿', '', '$3,000', '$2,100'],
      ] },
      { title: '卸睫', rows: [
        ['本店接的，卸除續接', '', '免費'],
        ['本店接的，單純卸除', '', '$200'],
        ['他店接的，卸除續接', '', '$300'],
        ['他店接的，單純卸除', '', '$400'],
      ] },
      { title: '下睫毛與修眉', rows: [
        ['下睫毛', '不限根數', '$400'],
        ['專業修眉', '', '$200'],
      ] },
    ],
    note: '9D 中式不加價。',
  },
  {
    name: '紋繡',
    brief: '$5,000 起',
    tables: [
      { title: '半永久紋繡', note: '可維持 1 至 2 年。', rows: [
        ['美瞳線', '', '$5,000'],
        ['粉霧眉', '', '$8,000'],
        ['嘟嘟唇', '', '$12,000'],
      ] },
    ],
  },
];

// 體驗價。was 是價目表上同一項的原價，價目表沒有完全相同的項目就不寫。
export const trial = {
  newcomer: '新客體驗 88 折',
  note: '體驗價已經是折扣後的價格，不再另外打折。',
  items: [
    { name: '手部美甲加保養', price: '$1,000' },
    { name: '足部美甲加保養', price: '$1,200' },
    { name: '美睫 3D 100 根', price: '$1,200', was: '$1,500' },
    { name: '美睫 6D 400 根', price: '$1,600', was: '$2,100' },
    { name: '手部基礎保養加 Sabon 深層保養', price: '$999' },
    { name: '足部基礎保養加 Sabon 深層保養', price: '$1,299' },
  ],
};

export const offers = [
  { value: '85 折', text: '美甲、美睫 30 天內回來重做' },
  { value: '9 折', text: '美甲、美睫 60 天內回來重做' },
  { value: '折 $100', text: '舊客推薦的新客' },
  { value: '折 $50', text: 'IG 限動標記我們，下次折抵' },
];

// 凝膠和水晶的差別，[比較項目, 凝膠, 水晶]
export const compare = [
  ['材質', '天然樹脂，較有彈性', '壓克力，硬度高，能調整甲型'],
  ['多久回來', '3 到 4 週卸掉重做', '2 到 4 週回補，超過 9 週建議重做'],
  ['對真甲', '每次重做都要拋磨', '回補不用全卸，不必再次拋磨'],
  ['味道', '一般', '施作時比較刺鼻'],
];

// 甲片款式，分兩組顯示，每組 8 片。id 對應 src/art/tips/<id>.svg
export const styleSets = [
  {
    name: '質感款',
    items: [
      { id: 'solid', name: '單色' },
      { id: 'french', name: '法式' },
      { id: 'slant', name: '斜法式' },
      { id: 'cateye', name: '貓眼' },
      { id: 'gradient', name: '漸層' },
      { id: 'blush', name: '腮紅' },
      { id: 'chrome', name: '鏡面' },
      { id: 'marble', name: '暈染' },
    ],
  },
  {
    name: '圖案款',
    items: [
      { id: 'check', name: '格紋' },
      { id: 'dots', name: '波點' },
      { id: 'leopard', name: '豹紋' },
      { id: 'flower', name: '小花' },
      { id: 'heart', name: '愛心' },
      { id: 'bow', name: '蝴蝶結' },
      { id: 'foil', name: '金箔' },
      { id: 'gem', name: '貼鑽' },
    ],
  },
];

// 不從色板選的客人可以選這些。note 會寫進 LINE 訊息的「款式」，tip 是選了之後的提醒
export const stylePlans = [
  { id: 'discuss', name: '當天討論款式', short: '當天討論', note: '當天討論' },
  { id: 'photo', name: '我有參考圖', short: '有參考圖', note: '有參考圖，等一下傳圖片', tip: '傳送預約後，再把參考圖傳到同一個聊天室。' },
];

// polish 主色、dark 暗面、light 亮面。畫面上一排 8 色
export const colors = [
  { id: 'lilac', name: '霧藕紫', polish: '#B48A9C', dark: '#8C6376', light: '#DCC3CD' },
  { id: 'lavender', name: '薰衣草', polish: '#B3A2D2', dark: '#8673AC', light: '#DCD3EC' },
  { id: 'sakura', name: '櫻花粉', polish: '#F0B3BE', dark: '#CC808E', light: '#FADDE2' },
  { id: 'rose', name: '豆沙', polish: '#CF8F92', dark: '#A8666B', light: '#EBC8C8' },
  { id: 'nude', name: '裸膚', polish: '#DDB49C', dark: '#B5866C', light: '#F2DCCD' },
  { id: 'milktea', name: '奶茶', polish: '#CDAE93', dark: '#A1805F', light: '#E9D7C6' },
  { id: 'milk', name: '奶白', polish: '#F1E6D8', dark: '#CDB9A2', light: '#FFFBF4' },
  { id: 'mist', name: '霧藍', polish: '#8DB0CC', dark: '#5F86A5', light: '#C8DCEA' },
  { id: 'coral', name: '珊瑚', polish: '#EE7D68', dark: '#C2543F', light: '#F9BFB2' },
  { id: 'red', name: '正紅', polish: '#C4242F', dark: '#8E141E', light: '#EE8A8C' },
  { id: 'wine', name: '酒紅', polish: '#7A1F3A', dark: '#541226', light: '#C46A85' },
  { id: 'caramel', name: '焦糖', polish: '#A9673B', dark: '#7A4522', light: '#DDAA82' },
  { id: 'sage', name: '鼠尾草', polish: '#9DB19B', dark: '#718870', light: '#D0DCCE' },
  { id: 'forest', name: '墨綠', polish: '#1F4F45', dark: '#12342D', light: '#7FB3A4' },
  { id: 'night', name: '夜空', polish: '#2C2A5A', dark: '#1A183C', light: '#8683C4' },
  { id: 'black', name: '霧黑', polish: '#2F2A2C', dark: '#171415', light: '#8B8286' },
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
