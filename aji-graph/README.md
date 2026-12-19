# 味旅 AJI ｜ 世界美食地圖

[開啟味旅](https://tsy9542.github.io/aji-graph/) · [雙店比較](https://tsy9542.github.io/aji-graph/#graph/fr-flore/jp-ginza-kimuraya) · [店家索引](https://tsy9542.github.io/aji-graph/#list) · [資料採集](collector/README.md) · [安全設計](SECURITY.md)

喜歡一家店的什麼？從餐點、老店氣氛或步行範圍出發，沿著共同標籤找到下一家。設計延續[餘韻](https://tsy9542.github.io/yoin-graph/)的選點、偏好標籤、雙起點和可解釋連線。

## 可以這樣用

- **附近的下一站**　開啟[台北永康街](https://tsy9542.github.io/aji-graph/#map/TW/台北/25.0328/121.5297)，選取店家後按「從這家探索」，把風味關係切到「起點 3 公里內」。直線距離只作為篩選依據，實際路程請看導航。
- **跨國比較**　試試[巴黎花神咖啡館與東京銀座木村家](https://tsy9542.github.io/aji-graph/#graph/fr-flore/jp-ginza-kimuraya/taste)，選「甜點」或「咖啡」，查看兩側各自的共同標籤。按「接著探索」即可切換起點。
- **旅行規劃**　按斜線鍵開啟搜尋。輸入「福岡 拉麵」「Taipei coffee」或店名，點書籤儲存編目店家。可以只看目前當地時間符合一般時段的店。點開店名核對截至何日、電話、地址與參考連結。
- **出發前**　點 Google 地圖和當地平台，檢查是否為正確分店和近期評論。日本 8 家選店有食べログ直接店頁，其他日本店家採限定網站搜尋。台灣、韓國、港澳、英美、泰國等依地區提供愛食記、Naver 地圖、OpenRice、Yelp、Wongnai 等，未對應者使用 Tripadvisor 搜尋。平台沒有該店的可能性始終存在。

## 資料範圍

| 資料 | 首版規模 | 如何判讀 |
| --- | ---: | --- |
| 店家來源選店 | 37 家 | 2026-12-19 整理，依來源列出時段與限制。沒有電話逐店訪查 |
| 開放街圖編目 | 6,473 筆 | 70 個城市範圍、52 個國家與地區。2026-12-12、12-18 資料快照，附節點 ID 及更新日 |
| 線上餐飲圖層 | 依目前視窗決定 | 縮放 15 級起，最多 350 個點。全球涵蓋程度受當地圖資與連線影響 |
| 地名索引 | 34,298 個地名 | GeoNames 城市資料，供地圖定位，地名數不代表店家覆蓋 |
| 實景照片 | 8 張 | 來源、作者與各自授權見[照片清單](data/photos.json)及網站「攝影與授權」 |

編目合計 6,510 筆。開放街圖樣本限具名、時間可解析、近兩年編輯的節點。排除有明確歇業、私人、季節性、施工等訊號的紀錄。要求快照起算 14 天內至少有一段表定可營業時間，並採同城品牌去重及店型配額。這會低估連鎖分店、小攤及更新較少的地區。詳見[抽樣與限制](tools/osm/README.md)。線上圖層保留目前視窗內的具名飲食點，沒有同等審核，不寫回目錄。使用者移動視窗跨越行政邊界時，地區提示可能仍沿用選取城市，請以原站為準。

**營業狀態**　來源快照日、地圖編輯日、一般營業時段和現場營業狀態分開處理。從當地時間推算每週含跨夜時段，遇到特殊節日、衝突、超過 30 天的資料或無法判讀的規則，停止時段推估。店家仍可能搬遷、臨休或售完。舊版目錄仍可供檢索。更新時重新查證來源，避免僅修改日期。

## 架構

1. [Rust 採集器](collector/) 支援指定小區域查詢、OSM PBF 區域檔、離線 Overpass JSON 及既有資料匯入。以 SQLite 交易儲存，保留來源、批次、日期與暫停上架名單。公用服務不適合當正式網站後端，也不用它拼接世界資料。
2. [離線篩選工具](tools/osm/) 使用開放的 BBBike、Geofabrik 區域檔與 Python 的 OSM、電話、營業時段解析套件。首版用 58 份區域快照完成初篩，透過 Rust 匯入完整 SQLite，再匯出、分檔與測試。原始檔及工作資料庫留在維護端。
3. [發布工具](tools/pack.py) 將已審核輸出拆成選店與每檔至多 700 筆的有序地圖資料，清單在 [shards.json](data/shards.json)。GitHub Pages 只提供靜態內容。網站不執行伺服器程式，也不會定期自動發佈未經核對的結果。
4. 前端先載入選店與世界輪廓，再以最多三條並行連線載入店家目錄。地名索引在打開搜尋時才讀取。Leaflet 只在街區地圖取得底圖，OpenFreeMap 的可見點位在 Web Worker 解碼。地圖供應商中斷時仍能用編目搜尋及風味圖。
5. 目前一次排名掃描所有已載入候選並排序，無須事先生成全世界兩兩組合。擴充至數十萬筆後，應按區域與標籤建立倒排索引、以地理範圍預選候選，再由前端抓取少量分檔。若需要多裝置同步、即時商業資料、集中查核與快取，到時再增設具權限控管的服務。

## 風味關係的分數

[engine.mjs](engine.mjs) 的加權 Dice 相似度為兩倍共同標籤權重除以兩店權重總和，分母下限 2.2。常見店型及設施每項 0.35，其他每項 1。這能抑制只知道「餐廳」就得到滿分的情況。鄰近程度為 1 / (1 + 公里數 / 1.5)，距離用球面大圓距離估算。

| 模式 | 標籤 | 鄰近程度 | 附加條件 |
| --- | ---: | ---: | --- |
| 綜合 | 68% | 32% | 可跨國 |
| 相似口味 | 100% | 0% | 至少一項共同標籤 |
| 3 公里內 | 24% | 76% | 距離第一家最多 3 公里 |

兩家店各自分數取調和平均。數字為初版設計參數，尚未用偏好問卷或評價訓練。第三方評論、星等不參與計分。Google 與食べログ保留在原平台，詳見 [Google Places 政策](https://developers.google.com/maps/documentation/places/web-service/policies)、[Maps URLs](https://developers.google.com/maps/documentation/urls/get-started) 和 [食べログ規約](https://tabelog.com/help/rules/)。

## 本機執行與資料維護

從 aji-graph 目錄執行。前端無須 npm 安裝。

~~~sh
node --test tests/engine.test.mjs
python -m http.server 8080 --bind 127.0.0.1
~~~

開啟 http://127.0.0.1:8080/ 。維護者執行 Rust 測試後，可將各分檔還原為本機資料庫。以下使用 Bash 和新的工作目錄。

~~~sh
cargo test --locked --manifest-path collector/Cargo.toml
cargo build --locked --release --manifest-path collector/Cargo.toml
bin=collector/target/release/aji-collector
mkdir -p ../aji-work
"$bin" curated ../aji-work/guide.sqlite data/guide.json
for part in data/places-*.json; do
  "$bin" snapshot ../aji-work/guide.sqlite "$part" || exit 1
done
"$bin" export ../aji-work/guide.sqlite > ../aji-work/export.json &&
  python tools/pack.py ../aji-work/export.json ../aji-work/stage
~~~

過期資料不會從 SQLite 匯出。正式更新使用[重新建置流程](tools/osm/README.md)下載最新資料，重新核對選店。全量替換用新的資料庫，移入既有停用名單，避免讓已移除的舊節點留在增量匯入結果。比較新增、移除、電話變更、時區和來源日期。更新城市時同步校正 centers.json 的時區與別名。先在暫存目錄驗證，再同次發布清單與分檔。確認來源或測試失敗時保留上版。工具限制見[採集手冊](collector/README.md)。

## 授權

- 店家地圖資料與相關座標 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，衍生資料庫依 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。可直接讀取本目錄 data/places-*.json。地圖參照 [OSM 圖磚政策](https://operations.osmfoundation.org/policies/tiles/)、[OpenFreeMap](https://openfreemap.org/)、[OpenMapTiles](https://openmaptiles.org/)。
- [GeoNames](https://download.geonames.org/export/dump/) cities15000 與 countryInfo 依 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用，重排、取代部分城市名稱並簡化欄位。首頁國界為 [Natural Earth](https://www.naturalearthdata.com/) 1:110m 公共領域地理資料的簡化投影。首頁跨國虛線示意探索方向，與兩店實際評分分開。
- Wikimedia Commons 八張原站 JPEG 縮圖以[逐張列明的授權](data/photos.json)提供。保留檔案、作者、標題、原始頁面與授權。作品集縮圖為本網站實際地圖畫面。
- 套件與字型授權見 assets 目錄的 LICENSE 檔。包含 Leaflet 1.9.4、Lucide 0.468.0、向量圖磚解析器、源泉圓體月 TW 2.100、Bebas Neue 和 Noto Serif CJK TC 字型子集。以上素材各自保留原授權。

