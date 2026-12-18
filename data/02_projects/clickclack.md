# 專案：ClickClack - AI 智慧打字練習平台

## 基本資訊 (Overview)
- 專案名稱：ClickClack（repo 名稱 click-clack）
- 類型：個人獨立開發的網頁應用，Shuan 獨立完成前端與後端
- 開發期間：2025 年 12 月至 2026 年 3 月（依 commit 紀錄）
- 線上體驗：https://shuan0402.github.io/click-clack/
- 原始碼：https://github.com/Shuan0402/click-clack

## 核心價值 (Core Value)
ClickClack 是一個結合生成式 AI 的打字練習網站。除了貼上文字或上傳 `.txt` 練習外，使用者還能讓 AI 依主題生成文章，或上傳 PDF / PPTX 讓 AI 擷取重點、擴寫成練習文本，把「讀資料」和「練打字」結合在一起。
- 支援英文與繁體中文文本，文章長度可選短、中、長。
- 提供限時模式（15～300 秒，每 15 秒一級）與無限模式。

## 技術架構 (Technologies)
- 前端：React 19 + Vite、Tailwind CSS、Zustand（狀態管理）、React Router（HashRouter）、Framer Motion（動畫）、use-sound（打字音效）、lucide-react（圖示），部署於 GitHub Pages。
- 後端：Python FastAPI，部署於 Render。
- AI 模型：透過 OpenAI 相容 SDK 呼叫 Groq API，使用 `llama-3.3-70b-versatile` 模型。
- 文件解析：`pypdf` 解析 PDF、`python-pptx` 解析 PPTX。
- API 端點：
  - `/api/generate`：AI 創意寫手，依主題、語言、長度生成文章。
  - `/api/analyze`：上傳文件後以「重點擷取（extract）」或「延伸擴寫（expand）」模式產生練習文本。

## 開發動機 (Development Motivation)
- Shuan 在練習打字時發現，一般的打字練習網站多半使用隨機文章或無意義的字串。Shuan 希望練打字的同時，也能閱讀自己當下想讀的文獻或吸收新知，因此結合 LLM 開發了 ClickClack，讓練習內容由使用者自己決定。

## 遇到的挑戰與解決方案 (Challenges & Solutions)
### 挑戰 1：長文件超過模型輸入長度
- 問題：PDF / PPTX 內容可能很長，一次送進 LLM 容易超出限制或品質下降。
- 解決方案：後端將超過 4,000 字元的文字切成多個區塊，先分別摘要，再把各段摘要合併成最終練習文本。
### 挑戰 2：準確的打字統計
- 問題：需要即時計算速度與正確率，並正確處理大小寫與錯字。
- 解決方案：以標準公式計算 WPM（字元數 ÷ 5 ÷ 分鐘數）與正確率（正確字元 ÷ 已輸入字元），比對採大小寫敏感。
### 挑戰 3：中英文長度標準不同
- 問題：英文以單字計、中文以字數計，同樣的「中等長度」不能套用相同數字。
- 解決方案：為兩種語言分別設定長度目標（英文約 100 / 250 / 500 字，中文約 150 / 350 / 600 字）。

## 專案亮點 (Project Highlights)
- 練習內容由使用者決定：可用 AI 依主題生成文章，或把自己的 PDF / PPTX 轉成練習文本。
- 虛擬鍵盤提示：即時高亮下一個要按的鍵，大寫字母與符號會同時提示 Shift；打錯時閃紅色提示。
- 打字音效：每次按鍵隨機微調播放速度（0.95～1.05 倍），聲音更自然不單調。
- 成績分級：依 WPM 顯示 Grandmaster（> 80）、Professional（> 60）、Great Job（> 40）等評價。
- 前後端分離並各自部署：前端於 GitHub Pages、後端 FastAPI 於 Render。

## Key facts / Keywords (English)
- ClickClack (repo: click-clack): AI-powered typing practice web app, solo project by Shuan, developed Dec 2025 – Mar 2026.
- Motivation: typical typing sites use random or meaningless text; Shuan wanted to practice typing while reading papers or learning new topics of their own choice, so they built it with an LLM.
- Frontend: React 19, Vite, Tailwind CSS, Zustand, React Router, Framer Motion, use-sound; hosted on GitHub Pages.
- Backend: Python FastAPI on Render; LLM via Groq (Llama 3.3 70B, OpenAI-compatible SDK); pypdf and python-pptx for document parsing.
- Features: AI article generation by topic; PDF/PPTX upload with extract or expand modes; chunked summarization for long documents; English and Traditional Chinese; timed (15–300 s) and endless modes; WPM and accuracy; virtual keyboard hints; typing sounds; rank tiers.
- Keywords: typing trainer, EdTech, generative AI, LLM, document analysis, frontend development, solo project.
- Live: shuan0402.github.io/click-clack · Repo: github.com/Shuan0402/click-clack
