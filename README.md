# 歐娜指藝 Ona Beauty

新店美甲店的介紹與預約網站。

**網站：https://ona-beauty.pages.dev/**
**接上預約之後的樣子（示範資料）：https://ona-beauty.pages.dev/?demo=1**

用 [Astro](https://astro.build) 產生純靜態網頁，push 到 `main` 就會自動測試並部署到 Cloudflare Pages。

## 要改什麼，去哪裡改

| 想改的東西 | 檔案 |
|---|---|
| 電話、地址、LINE、營業時間、服務、老師經歷、價目、體驗價、優惠、顏色、款式、評價 | `src/data/shop.js` |
| 接上即時預約狀況 | `booking/README.md` |
| 版面與文字段落 | `src/pages/index.astro` |
| 外觀 | `src/styles/global.css` |
| 插圖 | `src/art/`，規格在 `docs/ART.md` |
| 分享預覽圖 | `node tools/og.mjs` |

## 在自己電腦上跑

```
npm install
npm run dev
```

開 http://localhost:8138/ 。推上去之前跑 `npm test`。

## 部署設定

`.github/workflows/deploy.yml` 需要兩個 GitHub Actions secret：

- `CLOUDFLARE_API_TOKEN`：自訂 token，權限只給 Account、Cloudflare Pages、Edit
- `CLOUDFLARE_ACCOUNT_ID`：Cloudflare 帳號 ID

## 資料來源

店家資料、評分與評論關鍵字則數來自 Google 商家頁（2026-12-23）。評論只引用一句原文並註明作者，其餘是重點整理，附上連結看全部評論。
