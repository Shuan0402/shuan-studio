# 專案：Ntut_RandomFood - 北科大校園美食隨機抽選（開發中）

## 基本資訊 (Overview)
- 專案名稱：Ntut_RandomFood（NTUT Random Food）
- 類型：純前端網頁工具，目前仍在開發中（WIP）
- 團隊與分工：團隊共 2 人，所有開發工作皆由 Shuan 負責；另一位成員擔任網頁語法指導。
- 開發期間：主要開發於 2024 年 1 月至 5 月，2026 年 2 月更新說明文件（依 commit 紀錄）
- 線上體驗：https://shuan0402.github.io/Ntut_RandomFood/
- 原始碼：https://github.com/Shuan0402/Ntut_RandomFood

## 核心價值 (Core Value)
Ntut_RandomFood 是幫北科大學生解決「午餐吃什麼」的抽選工具。使用者設定條件後，系統從符合條件的餐廳中隨機抽出一家。

## 技術架構 (Technologies)
- 原生 HTML5、CSS3、JavaScript（ES6），不使用任何框架。
- 頁面：條件設定頁（`index.html`）與抽選結果頁（`result.html`）。
- 資料：餐廳清單放在 `shop_list.js`，每家店標記料理風格、類別與距離；目前為少量範例資料。
- 狀態保存：預設黑名單與白名單存在 `localStorage`，抽選結果透過 `sessionStorage` 傳到結果頁。
- 動畫：以 CSS 動畫搭配 `animationend` 事件實作側邊選單與對話框的開關效果。
- 視覺設計：深綠色系設計稿（PDF）。

## 開發動機 (Development Motivation)
- Shuan 常想不到午餐要吃什麼，同時也想藉這個專案練習網頁開發。

## 遇到的挑戰與解決方案 (Challenges & Solutions)
### 挑戰 1：多條件篩選
- 問題：使用者可能同時想限定料理風格、餐點類別與距離。
- 解決方案：提供三種篩選維度——料理風格（台式、日式、韓式、美式、川菜、港式、印度等）、類別（飯、麵、火鍋、咖啡廳、飲料、便利商店等）、距離（校內、宿舍／光華、東南區、較遠）——依條件組出候選清單。
### 挑戰 2：個人偏好
- 問題：每個人都有不想吃或特別喜歡的店。
- 解決方案：支援可搜尋的黑名單與白名單，黑名單的店會被排除；白名單的店會在候選清單中多放一次，提高被抽中的機率。

## 專案亮點 (Project Highlights)
- 零框架、零後端，可直接部署在 GitHub Pages。
- 黑名單／白名單機制，讓隨機結果更符合個人偏好。
- 流暢的側邊選單與對話框動畫。
- 開發中項目：餐廳資料仍為範例，結果頁的地圖與分享連結功能尚未完成。

## Key facts / Keywords (English)
- Ntut_RandomFood (NTUT Random Food): random lunch picker for National Taipei University of Technology (NTUT) students; work in progress; mainly developed Jan–May 2024.
- Team: 2 people; Shuan did all of the development, and the other member gave guidance on web syntax.
- Motivation: not knowing what to eat for lunch, and wanting to practice web development.
- Tech: vanilla HTML5, CSS3 animations, JavaScript (ES6); no framework, no backend; GitHub Pages.
- Features: filters by cuisine style, food category and distance; searchable blacklist and whitelist (whitelisted shops get higher odds); localStorage for default lists; sessionStorage to pass results; animated side menu and dialogs; dark-green visual design.
- Keywords: campus app, decision tool, frontend development, random picker, team project.
- Live: shuan0402.github.io/Ntut_RandomFood · Repo: github.com/Shuan0402/Ntut_RandomFood
