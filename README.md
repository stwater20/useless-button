# 沒用按鈕 · The Useless Button

> 一顆全世界最沒用的按鈕。按下去什麼都不會發生 —— 但每一次點擊都會即時累加到全球計數器上。

**線上網站 → https://stwater20.github.io/useless-button/**

![沒用按鈕](og-image.png)

## 這是什麼?

畫面正中央只有一顆按鈕。按下去不會跳出獎品、不會解鎖成就、也不會改變你的人生。它唯一會做的事,就是把「你按了一下」這個毫無意義的動作,即時累加到一個**全球共用的計數器**上。你看到的數字,是全世界的陌生人一起累積出來的。

沒有排行榜、沒有輸贏、沒有目的。就只是一群人,一起按著一顆沒用的按鈕。

## 特色

- 🌍 **全球共用計數** — 所有人的點擊即時累加到同一個數字(每 8 秒同步一次,別人的點擊也會浮現)
- ✨ **精緻設計** — 深色極光背景、有質感的立體按鈕、漣漪與 `+1` 微互動、數字滾動動畫
- 📈 **完整 SEO** — meta / Open Graph / Twitter Card、JSON-LD 結構化資料(WebSite + FAQPage)、`sitemap.xml`、`robots.txt`、PWA manifest
- ⚡ **純靜態、零後端** — 只有 HTML / CSS / JS,可直接部署到 GitHub Pages
- ♿ **無障礙友善** — 真正的 `<button>`、鍵盤可操作、`aria-live` 即時播報、`prefers-reduced-motion` 支援
- 🔒 **不蒐集個資** — 「你貢獻幾次」只存在你自己的瀏覽器(localStorage)

## 技術

| 項目 | 說明 |
| --- | --- |
| 前端 | 原生 HTML / CSS / JavaScript,無框架 |
| 全球計數 | [Abacus](https://abacus.jasoncameron.dev) — 免費、免註冊的計數 API |
| 字型 | Sora + Noto Sans TC(Google Fonts) |
| 部署 | GitHub Pages(靜態) |

計數器設定在 `app.js` 最上方,想改成自己的計數器只要換掉 `NAMESPACE` / `KEY` 即可。

## 本地執行

因為是純靜態網站,任何靜態伺服器都能跑:

```bash
python3 -m http.server 8765
# 打開 http://localhost:8765
```

## 檔案結構

```
.
├── index.html          # 主頁面 + 完整 SEO meta / 結構化資料
├── styles.css          # 樣式:極光背景、按鈕、計數卡、FAQ
├── app.js              # 全球計數邏輯、樂觀更新、離線容錯、微互動
├── favicon.svg         # 網站圖示
├── og-image.svg / .png # 社群分享圖(1200×630)
├── site.webmanifest    # PWA manifest
├── robots.txt          # 允許索引 + sitemap 位置
└── sitemap.xml         # 網站地圖
```

## 授權

[MIT](LICENSE) — 什麼權利都沒有保留,因為它真的沒用。
