# 專案：note_generator - 個人化筆跡合成工具（開發中）

## 基本資訊 (Overview)
- 專案名稱：note_generator（repo 名稱 Note_generator，亦稱 Note Generator）
- 類型：桌面應用程式，目前仍在開發中（WIP）
- 團隊與分工：團隊共 2 人，Shuan 負責所有程式開發、專案規劃與設計；另一位成員負責繪圖與介面素材。
- 開發期間：主要開發於 2023 年 6 月至 9 月，2026 年 2 月更新說明文件（依 commit 紀錄）
- 原始碼：https://github.com/Shuan0402/Note_generator

## 核心價值 (Core Value)
note_generator 讓使用者用「自己的手寫字」產生筆記圖片。使用者先為文本中出現的每個字上傳自己的手寫樣本，系統再把整篇 `.txt` 文字排版成一張看起來像手寫的筆記圖。

## 技術架構 (Technologies)
- 語言：Python 3.10+
- 介面：Tkinter，包含無邊框可拖曳視窗、圖片按鈕、捲動區域與顏色選擇器。
- 影像處理：Pillow（PIL）負責圖片合成。
- 檔案管理：`pathlib` 與 `shutil` 管理每個字的樣本資料夾。
- 執行環境：Windows 與 WSL（WSLg）；在 WSL 下會呼叫 `explorer.exe` 開啟輸出資料夾。

## 運作流程 (How It Works)
1. 讀取 UTF-8 文字檔，找出所有不重複的非空白字元，並為每個字建立資料夾（`Generated_txt/<檔名>/<字>/`）。
2. 使用者可為每個字上傳多張手寫樣本圖片。
3. 產生預覽：在 1200×1600 的白色畫布上，以每字 80px、行高 100px 排版；每個字從多張樣本中隨機挑選一張，並加上 ±3px 的隨機位移，模擬自然的手寫感；超出寬度自動換行，沒有樣本的字會略過，結果存成 `preview.png`。

## 開發動機 (Development Motivation)
- 某堂課有一部分成績是繳交課堂手寫筆記，需要手寫的字量太大，Shuan 因此萌生用自己的字跡自動產生筆記的想法。

## 遇到的挑戰與解決方案 (Challenges & Solutions)
### 挑戰 1：讓合成結果不像「印刷字」
- 問題：每個字都用同一張圖，排出來會很機械、不自然。
- 解決方案：每個字支援多張樣本並隨機挑選，排版時再加入微小的隨機位移。
### 挑戰 2：跨 Windows 與 WSL 執行
- 問題：在 WSL 中開啟輸出資料夾的方式與 Windows 不同。
- 解決方案：偵測 WSL 環境並改用 `explorer.exe` 開啟資料夾。

## 專案亮點 (Project Highlights)
- 以字為單位的樣本管理，自動從文本建立所需字元清單。
- 多樣本隨機挑選與位移，產生自然的手寫效果。
- 自訂風格的 Tkinter 介面（無邊框、可拖曳視窗）。
- 開發中項目：程式碼中已有字跡影像正規化函式（灰階、二值化、裁切置中），但尚未接入主流程；另有 OpenCV 筆畫加粗與裁切的實驗程式。

## Key facts / Keywords (English)
- note_generator (repo: Note_generator, also "Note Generator"): desktop tool that turns a .txt file into a handwritten-style note image using the user's own handwriting samples; work in progress; mainly developed Jun–Sep 2023.
- Team: 2 people; Shuan did all of the coding, planning and design, and the other member created the drawings and UI assets.
- Motivation: part of a course grade was handwritten class notes, and writing that much by hand inspired Shuan to generate notes from their own handwriting.
- Tech: Python 3.10+, Tkinter GUI, Pillow, pathlib/shutil; runs on Windows and WSL (WSLg).
- Features: per-character sample folders built from the text; multiple samples per character chosen at random; ±3 px random jitter; automatic line wrapping on a 1200×1600 canvas; preview.png output.
- In progress: handwriting image normalization (grayscale, threshold, crop, center) is written but not yet wired in; OpenCV experiments.
- Keywords: handwriting synthesis, handwritten notes, image composition, desktop app, automation tool, team project.
- Repo: github.com/Shuan0402/Note_generator
