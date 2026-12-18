# 經歷：演算法工程暑期實習生 @ 台灣應用材料公司 (Applied Materials Taiwan)
## 基本資訊
- 時間：2026.07 - 2026.09
- 公司：台灣應用材料公司（Applied Materials Taiwan）
- 職稱：暑期實習生 / 演算法工程師（Summer Intern, Algorithm Engineer）
- 部門：GIS（Global Information Services，全球資訊服務部門）
- 類別：工作經驗
- 實習作品：倉儲機器人驗證與分析工具，由 Shuan 獨立開發。

## 詳細職責
- 倉儲系統演算法分析：分析倉儲（儲存）系統所使用的演算法。
- 倉儲機器人斷線分析：分析倉儲機器人的斷線分布情形。
- 分析程式與視覺化工具：撰寫資料分析程式與視覺化工具，支援上述分析工作。

上述工作的成果整合為一套倉儲機器人驗證與分析工具：以 Streamlit 開發的視覺化資料分析應用程式，用於倉儲機器人系統的數據驗證與分析。工具包含兩大模組：
- SKU 熱點分析：
  - 依「出貨頻次」或「出貨數量」排行熱門 SKU，並計算佔比與累計佔比。
  - 以倉庫地圖與貨架細部圖的色階呈現儲位熱度；點選排行圖中的 SKU 即可在地圖上標示其所在位置。
  - 支援兩種分析視角：依「目前庫存位置」或依「歷史訂單實際揀貨位置」統計熱度。
  - 可依月份等條件篩選，並自動載入最新資料。
- 機器人斷線分析：
  - 上傳機器人斷線紀錄後，自動清洗資料並轉換為地圖座標。
  - 以熱力圖呈現各位置的斷線狀況，可切換「斷線次數」或「斷線時長」（總和、中位數、平均數、P90、最大值）等指標，並可依機器人型號篩選。
  - 點選位置可查看詳細斷線數據，並列出受影響最嚴重的位置排行。

## 技術與架構
- 技術棧：Python 3.12+、Streamlit、Plotly、Pandas、PyArrow（Parquet）、Selenium、Requests。
- 資料擷取：自動化擷取分析所需的資料，並以多執行緒平行下載，失敗的項目會自動重試。
- 多層快取：資料依「處理後資料 → 原始資料 → 增量下載」的順序讀取，並依資料時效自動更新，減少重複下載與對外部系統的請求。
- 架構設計：採用 Clean Architecture（呈現層、應用層、領域層、基礎設施層）與領域驅動設計（DDD），並以依賴注入容器、策略模式、門面模式與倉儲模式降低模組耦合；另建立統一的自訂例外階層。
- 測試：以 Python `unittest` 撰寫單元測試（透過 pytest 執行並檢查覆蓋率），測試目錄與原始碼結構一一對應；所有外部連線與瀏覽器操作皆以 Mock 隔離，並使用固定的樣本資料驗證。
- 交付：提供一鍵啟動腳本，使用者雙擊即可啟動工具並開啟網頁；另撰寫完整的開發者文件（架構、業務規則、基礎設施、UI、測試指南）。

## 關鍵成就
- 獨立完成一套從資料擷取、清洗、分析到互動式視覺化的端到端工具。
- 工具已實際交付並由營運與管理人員使用，用於分析 SKU 熱度與機器人斷線熱點。

## Key facts / Keywords (English)
- Summer Intern, Algorithm Engineer at Applied Materials Taiwan (台灣應用材料公司), Global Information Services (GIS), Jul 2026 – Sep 2026.
- Responsibilities: analyzed warehouse/storage system algorithms; analyzed the distribution of warehouse robot disconnections; wrote analysis code and visualization tools.
- Independently built a warehouse robot verification and analysis tool (Streamlit app) that operations and management staff actually used.
- SKU heat analysis: SKU ranking by order frequency or quantity, warehouse and rack heatmaps, current-stock vs actual-pick location views, filters, automatic data loading.
- Robot disconnection analysis: log upload and cleaning, coordinate mapping, disconnection heatmap by count or duration (sum, median, mean, P90, max), robot model filter, location details, most-affected locations ranking.
- Tech: Python 3.12+, Streamlit, Plotly, Pandas, PyArrow/Parquet, Selenium, Requests; automated, multithreaded data collection with retries; multi-tier cache with incremental updates.
- Design: Clean Architecture, DDD, dependency injection, Strategy, Facade and Repository patterns; unittest suite run with pytest, external calls mocked; one-click launcher and developer documentation.
- Keywords: Applied Materials, AMAT, Global Information Services, GIS, internship, algorithm engineer, data analysis, data visualization, dashboard, Streamlit, warehouse automation, robotics, clean architecture, semiconductor industry.
