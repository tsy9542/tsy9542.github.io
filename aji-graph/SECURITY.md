# 味旅的資料與安全設計

## 網站

- 不提供帳戶、付款、留言、公開寫入或後端查詢代理。GitHub Pages 的公開程式、網址與檔案都可能被讀取。任何私密 API 金鑰、完整工作資料庫、抓取日誌、審查理由及未發布資料都不應出現在公開目錄。不要把 SQLite 移到網頁資料夾。
- 文字欄位進入 HTML 前經過轉義。地圖提示以 textContent 建立。電話只允許有限位數與格式，外連限制 HTTPS、排除憑證和非標準埠，另開分頁不傳遞 opener。開放地圖匯入只認來源 ID，不採用社群自由填寫的商家網址。選店官網需人工核對。同名店和錯誤電話仍可能存在。
- 內容安全政策（Content Security Policy, CSP）預設拒絕載入，腳本、背景工作執行緒及字型限同源。街區圖磚只使用指定來源。Leaflet 和動態節點需要行內樣式。網域為共用的 GitHub Pages，其他同源專案的腳本同樣可以讀取瀏覽器儲存區。路徑與鍵名前綴不構成機密性保護。需要帳號或跨裝置同步時，應獨立網域、身分驗證、最小權限和伺服器端資料隔離。
- 前端只在 localStorage 的 aji-graph:bookmarks:v1 保存使用者主動收藏的編目 ID。沒有第三方分析 SDK。地圖定位由使用者按鈕觸發，取得位置後只移動當前地圖，不把 GPS 自動寫到分享連結或收藏。使用者自行複製的地圖網址可能包含地點與座標。
- 使用地圖時，[OSM](https://osmfoundation.org/wiki/Privacy_Policy) 和 [OpenFreeMap](https://openfreemap.org/privacy/) 可收到 IP、來源網域及可推知瀏覽區域的圖磚編號。頁面使用 strict-origin-when-cross-origin；打開外部評論搜尋會把所選店家資訊送往對方。GitHub Pages 也會保留平台層級的連線紀錄。
- 向量圖層只在地圖開啟且放大時繪製視窗內的店家，不做背景資料蒐集。從指定 TileJSON 接受固定主機、路徑及格式。禁止重新導向、移動時中止過時請求，同時最多 3 條連線。每張圖磚解壓後上限 5 MiB，獨立 Web Worker 解碼並限制時間，最多 350 個可見點。外部服務無可用性保證。
- GitHub Pages 上的 HTML meta 政策不能取代所有 HTTP 安全標頭，尤其無法以 meta 設定 frame-ancestors。若日後加入敏感操作，應先改用可設定標頭的獨立主機。

## 維護端

- [Rust 來源](collector/src/osm.rs) 限固定 HTTPS 端點、數值範圍、區域大小、速率及逾時。不接受使用者自訂的擷取網址，不追蹤第三方連結。[區域建置](tools/osm/make_catalog.py) 只應使用受信任的維護端區域清單與資料供應商。不執行遠端程式。對應 [OWASP 伺服器端請求偽造防護](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html)。
- SQLite 採參數綁定、交易與欄位限制。停用清單獨立保留，過舊資料不輸出。來源雜湊用來確認重現版本，無法證明商家仍營業。新一批資料量、座標或分類異常，先保留先前發布版本。維護端僅開啟自己建立的資料庫。處理大型區域檔應限制磁碟、記憶體和作業時長。
- 依賴保留授權及 Rust 鎖定檔。更新後重跑 Node、Rust、離線篩選與兩種螢幕尺寸的瀏覽器測試，檢查網路中斷、空結果、時間例外、分享網址與收藏。參見 [OWASP 跨網站指令碼防護](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)。
- 有安全或個資疑慮請透過[作者網站](https://tsy9542.github.io/)的聯絡管道私下告知。避免在公開議題貼出金鑰、私密位置或個人資訊。發現疑似停業或誤植時，可提供店家識別碼與公開公告，維護者以 hold 暫停上架、重建並複核。原始圖資錯誤也可到 [OSM 回報](https://www.openstreetmap.org/fixthemap)。

