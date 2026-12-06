# 圍棋 19路・定石練習

純網頁 19×19 圍棋，打開就能玩，不需安裝。

**線上遊玩：** https://rick-34.github.io/go-game/

## 功能
- **對局**：對 AI 或兩人同一台輪流下；提子、禁自殺、打劫規則；虛手、悔棋、認輸；讓 2–9 子、可調貼目；數子法點目；匯出 SGF。
- **AI**：佈局與定石照規則與定石庫下，中盤以後用蒙地卡羅搜尋（RAVE），在瀏覽器背景執行。棋力約業餘入門。
- **定石模式**：演示（逐手看說明）與練習（我下一方、下錯標紅、提示）；可隨機換角與翻轉；可自錄定石（存在本機瀏覽器）。

整個遊戲就是一個 `index.html`，沒有外部相依（字型除外）。

## 協作與開發

本專案由 Rick 與 AI 代理（Claude、Codex）協作改善，規則見 [AGENTS.md](AGENTS.md)：任務以 Issue 開立，AI 開分支提 PR、由另一個 AI 交叉審查，最後由 Rick 合併。

```bash
npm ci
npx playwright install --with-deps chromium
npm test   # 冒煙測試：桌機／iPad／手機
```

## 授權

[MIT License](LICENSE)
