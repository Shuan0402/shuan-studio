# 專案：BoxBob - 2D 益智推箱子遊戲

## 基本資訊 (Overview)
- 專案名稱：BoxBob（遊戲內標題為 BOXBOB）
- 類型：北科大「物件導向程式設計實習（OOPL）」課程的期末遊戲專案，兩人團隊合作開發
- 開發期間：2023 年 2 月至 6 月，即 111 學年度第二學期（repo 名稱為 2022-Spring-OOPL）
- 成績：該課程學期總成績 96 分
- 原始碼：https://github.com/Kiri487/2022-Spring-OOPL
- 展示影片：https://youtu.be/WznII5vH8jw
- Shuan 的分工：負責人物移動、地圖建置、碰撞判定，以及過關成功與否的判定（包含過關判定與死局判定）。

## 核心價值 (Core Value)
BoxBob 是一款以「推箱子」為核心玩法的 2D 益智遊戲。玩家操控角色 Bob，把不同大小的箱子推到目標格上即可過關，共 16 個關卡。
- 玩法特色：箱子分為小（Sbox）、中（Mbox，佔兩格）、大（Lbox）三種尺寸；地圖上還有坑洞（Hole），箱子推入坑洞後會將其填平，讓角色可以通過。
- 過關條件：所有目標格（Goal）都被任一尺寸的箱子覆蓋時即過關。

## 技術架構 (Technologies)
- 語言與框架：C++，使用課程提供的 MFC 遊戲框架（`game_framework`，含 `CGameState`、`CMovingBitmap`、`CAudio` 等），以 Visual Studio 方案（`game.sln`）建置，Windows 桌面執行。
- 遊戲狀態機：沿用框架的 `CGameStateInit`（標題畫面）→ `CGameStateRun`（遊戲進行）→ `CGameStateOver`（結束）三種狀態。
- 團隊自行實作的模組（`Source/Game`，約 2,700 行）：
  - `Map`：從 `Resources/map1~16.txt` 讀取關卡矩陣（0=不可通行、1=可通行、2=角色、3=小箱、4=中箱、5=大箱、6=坑洞），並以 `std::stack` 保存每一步的地圖快照。
  - `ClearLevel`：從 `other_object1~16.txt` 讀取目標格圖層，判斷是否過關。
  - `Move`：處理角色移動、各尺寸箱子的推動、連續推動多個小箱子，以及箱子填入坑洞的邏輯。
  - `Dead`：依關卡設計判定「死局」（箱子已被推到無法再完成關卡的位置）。
  - `ChooseLevel`、`TextArt`：選關畫面與描邊文字繪製。
- 其中 Shuan 負責的部分對應人物移動與碰撞（`Move`）、地圖建置（`Map`）、過關判定（`ClearLevel`）以及死局判定（`Dead`）。
- 素材：bmp 圖片與 wav 音效（背景音樂、走路、轉場、失敗、過關）。

## 開發動機 (Development Motivation)
- 選擇推箱子題材，是因為這款遊戲風格很可愛，同時它的物件與互動規則適合用來練習物件導向概念，也符合課程的專案要求。

## 遇到的挑戰與解決方案 (Challenges & Solutions)
### 挑戰 1：多種尺寸箱子的推動與碰撞（Shuan 負責）
- 問題：中箱與大箱佔用多個格子，推動時需同時檢查多個目標格是否可通行，還要處理一次推動一排小箱子的情況。
- 解決方案：在 `Move` 類別中為不同箱型分別實作推動函式（`moveSbox`、`moveMbox`、`moveLbox` 等），並以 `moviable` 檢查邊界與障礙物後才更新地圖矩陣。
### 挑戰 2：資料驅動的地圖與過關判定（Shuan 負責）
- 問題：16 個關卡的地形、箱子與目標格都不同，若寫死在程式中會難以維護。
- 解決方案：以文字檔描述每關的地圖矩陣與目標格圖層，`Map` 與 `ClearLevel` 讀檔建構關卡；每次移動後檢查所有目標格是否都被箱子覆蓋，以判定是否過關。
### 挑戰 3：死局判定（Shuan 負責）
- 問題：箱子被推入角落或推入坑洞後，關卡可能已經無解，需要即時提示玩家。
- 解決方案：`Dead::IfDead` 依各關卡的地形設計檢查關鍵條件（例如特定箱子是否已被推到無法移動的位置、必要的箱子是否已消失），觸發失敗畫面與音效。
### 挑戰 4：復原功能（團隊功能）
- 每次移動後把整張地圖推入 `std::stack`，按 U 鍵即彈出回到上一步；步數直接以堆疊深度計算並顯示在畫面上。

## 專案亮點 (Project Highlights)
- 課程學期總成績 96 分。
- 16 個資料驅動的關卡：地圖與目標格皆以文字檔定義，新增關卡不需修改程式碼。
- 完整的遊戲體驗：標題畫面、選關畫面、步數與計時顯示（超過 60 分鐘判定時間到）、過關與失敗動畫、背景音樂與音效。
- 操作：方向鍵或 WASD 移動、U 復原、R 重新開始、Esc 回到選關；另有測試用的跳關作弊鍵。

## Key facts / Keywords (English)
- BoxBob (in-game title BOXBOB): 2D Sokoban-style puzzle game, two-person team project for the NTUT Object-Oriented Programming Lab (OOPL) course, developed Feb–Jun 2023 (academic year 111, second semester; Spring 2023); final course grade 96.
- Shuan's role: character movement, map construction (level loading), collision detection, level-clear (win) checks, and deadlock (dead-end) detection.
- Motivation: a cute game concept that suits practicing OOP and meets the course requirements.
- Tech: C++, MFC course game framework, Visual Studio, Windows desktop; bmp sprites, wav audio.
- Features: 16 text-file-defined levels; small / medium / large boxes; holes filled by pushed boxes; goal tiles; undo stack; step counter and timer; level select; deadlock (dead-end) detection; BGM and sound effects.
- Keywords: game development, OOP, puzzle game, Sokoban, state machine, collision detection, C++, MFC, team project.
- Repo: github.com/Kiri487/2022-Spring-OOPL · Demo: youtu.be/WznII5vH8jw
