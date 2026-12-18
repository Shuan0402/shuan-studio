# 專案：ArticleReader - 智慧朗讀助手（開發中）

## 基本資訊 (Overview)
- 專案名稱：ArticleReader（Article Reader）
- 類型：個人獨立開發，目前仍在開發中（WIP），由 Shuan 獨立完成
- 開發期間：主要開發於 2025 年 7 月，2026 年 2 月更新說明文件（依 commit 紀錄）
- 原始碼：https://github.com/Shuan0402/ArticleReader

## 核心價值 (Core Value)
ArticleReader 是一個「把網路文章唸給你聽」的朗讀工具。它會抓取網頁上的書籍或連載文章，逐段用語音朗讀，讀完一章自動接續下一章，並記錄讀到哪一段，下次可以從同一段繼續。

## 技術架構 (Technologies)
專案包含兩個彼此獨立的實作：
- Flutter 應用程式（主要版本）：
  - 使用 `http` 與 `html` 套件抓取並解析網頁，取得書籍簡介、章節列表與內文段落。
  - 使用 `flutter_tts` 以繁體中文（zh-TW）逐段朗讀，章節結束後自動載入下一章。
  - 書籤（書籍、章節、段落位置）以 JSON 檔儲存在裝置本機（`path_provider`）。
  - 專案設定涵蓋 Android、iOS、Web、Windows、macOS、Linux。
- Python 原型（`backend/python`）：
  - 使用 Selenium（搭配 webdriver-manager 與 Chrome）載入動態網頁，BeautifulSoup 解析內文段落並跟隨「下一章」連結。
  - 使用 `pyttsx3` 進行離線語音朗讀。
  - 書籤管理以 JSON 檔依網址記錄閱讀進度。
  - 提供命令列介面，以及一個 Flask API（解析、開始、暫停、繼續、停止朗讀、書籤與章節查詢）。
- 目前 Flutter App 直接在本機完成抓取與朗讀，尚未串接 Python 端的 API。

## 開發動機 (Development Motivation)
- Shuan 想用「聽」的方式閱讀長篇文章或小說，同時藉此練習 Android App 開發（以 Flutter 實作）。

## 遇到的挑戰與解決方案 (Challenges & Solutions)
### 挑戰 1：動態載入的網頁內容
- 問題：部分網頁的內文由 JavaScript 動態產生，單純抓 HTML 取不到內容。
- 解決方案：Python 原型以 Selenium 開啟瀏覽器並等待內文元素出現後再解析，並把 `<br>` 換行轉成段落。
### 挑戰 2：精確到段落的閱讀進度
- 問題：長篇文章分很多章，使用者希望下次能從上次停下的段落繼續。
- 解決方案：書籤同時記錄章節索引與段落索引，Flutter 版本可直接跳回該段落繼續朗讀；Python 版本也支援從舊的書籤格式自動轉換。

## 專案亮點 (Project Highlights)
- 段落級朗讀與自動換章，提供連續的「聽書」體驗。
- 本機書籤，記錄到段落層級。
- 同一個構想用兩種技術路線實作：Flutter 跨平台 App 與 Python 自動化原型。

## Key facts / Keywords (English)
- ArticleReader (Article Reader): text-to-speech web article / novel reader, solo project by Shuan, work in progress; mainly developed in Jul 2025.
- Motivation: listen to long articles and novels instead of reading them, and practice Android app development (built with Flutter).
- Flutter app: http + html parsing, flutter_tts (zh-TW) paragraph-by-paragraph reading, auto-advance to the next chapter, local JSON bookmarks at paragraph level; targets Android, iOS, Web and desktop.
- Python prototype: Selenium + BeautifulSoup scraping, pyttsx3 offline TTS, JSON bookmark manager, CLI and Flask API.
- The Flutter app currently runs standalone and does not yet call the Python API.
- Keywords: TTS, read-aloud, audiobook, web scraping, automation, Android, cross-platform app, Flutter, Python, solo project.
- Repo: github.com/Shuan0402/ArticleReader
