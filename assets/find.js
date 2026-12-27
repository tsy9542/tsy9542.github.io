const catalog=[["/projects/","作品集"],["/projects/aji-graph/","味旅 AJI｜世界美食地圖"],["/projects/kyushu/","九州旅行規劃工具"],["/projects/otoha/","音葉 OTOHA"],["/projects/yoin-graph/","餘韻 Yoin｜Anime 探索地圖"],["/projects/ai-interview/","資人知面｜AI 面試訓練系統"],["/projects/chunbi/","一筆迎春｜手寫春聯"],["/projects/crewinvest/","CrewInvest AI"],["/projects/nagi/","凪 Nagi"],["/projects/night-market/","今晚逛夜市"],["/projects/yunxiao-xiamen/","金廈小三通旅遊企劃"],["/","Seren｜互動作品、旅行地圖與技術筆記"],["/blog/markdown-paste-kit/","Markdown 貼進 OneNote 為什麼會跑版？我做了一個離線轉換工具"],["/blog/","研究筆記"],["/blog/certificates-trust-paths/","憑證由誰簽發，就該相信誰嗎？從 X.509 到 TLS 身分驗證"],["/blog/kubernetes-intro/","報名開放那一刻，誰來把當掉的服務補回來？Kubernetes 入門"],["/blog/macro-economics/","總經入門｜從臺灣 GDP 讀懂通膨、利率與股債匯"],["/blog/n8n-workflow-automation/","報名之後的雜事，能不能自己跑完？n8n 流程自動化入門"],["/blog/penetration-testing-intro/","掃描器都說沒問題，為什麼還要找人來攻擊？滲透測試入門"],["/blog/quorum-failure-domains/","五台伺服器可以壞兩台，Coinbase 為什麼還是停了八小時？"],["/blog/tooljet-internal-tools/","藏起刪除按鈕，資料就安全了嗎？用 ToolJet 做活動後台"],["/finance/","金融研究"],["/blog/aead-encrypted-exports/","加密後的檔案可以直接採用嗎？用 AES-GCM 理解機密性與完整性"],["/blog/browser-navigation-timing/","從輸入網址到網頁出現，瀏覽器經歷了什麼？"],["/blog/code-review-regression-tests/","1,862 組測試都通過，為什麼還會漏掉錯誤？從程式碼審查到回歸測試"],["/blog/compilers-runtime-assertions/","同一份程式碼，為什麼正式版少做了一次檢查？從編譯到執行"],["/blog/cookies-sessions-jwt/","Cookie、Session 與 JWT 有什麼差別？從登入到撤銷編輯權"],["/blog/dns-resolution-trust/","DNS 如何找到網站？從快取、委派到 DNSSEC 的信任關係"],["/blog/google-project-zero/","Google Project Zero 平常在做什麼？從 18 個零時差漏洞看修補品質"],["/blog/hashes-hmac-integrity/","檔案的 SHA-256 相同，能證明誰寄的嗎？從雜湊到 HMAC"],["/blog/http-etag-conditional-requests/","HTTP 請求與回應如何運作？用 ETag 避免兩人互相覆蓋筆記"],["/blog/input-validation-json/","一份 JSON 如何變成可信的匯出請求？從解析、驗證到輸出編碼"],["/blog/key-management-rotation/","換了金鑰，舊備份還能讀嗎？從信封加密到資料銷毀"],["/blog/linux-memory-pressure/","記憶體用量一直升高，就是洩漏嗎？讀懂 RSS、PSS 與 Linux OOM"],["/blog/memory-safety-lifetimes/","一段資料何時可以讀？從堆疊與堆積理解記憶體安全"],["/blog/processes-system-calls/","程式如何變成行程？從一次檔案讀取看懂作業系統的權限邊界"],["/blog/public-keys-digital-signatures/","要保密給誰，又要證明誰發布？公鑰加密與數位簽章"],["/blog/security-research-mindset/","資安研究員究竟是怎麼發現漏洞的？"],["/blog/security/","資訊安全系列"],["/blog/spannercg/","Google SpannerCG 怎麼用？讓 AI 找出改一個函式會影響哪些程式"],["/blog/tcp-ip-delivery/","TCP/IP 如何傳送資料？從一筆逾時的儲存請求看懂封包與連線"],["/blog/threads-concurrency/","兩條執行緒為什麼都領到同一份工作？從競爭條件到死結"],["/blog/tls-https-service-identity/","HTTPS 怎麼確認網站身分？讀懂 TLS 1.3 交握與憑證鏈"],["/blog/transactions-idempotency/","按了兩次匯出，怎麼只建立一份工作？交易、重試與冪等性"],["/blog/types-and-invariants/","型別正確就代表資料有效嗎？用頁碼設計程式契約"],["/blog/virtual-memory-page-faults/","虛擬記憶體如何運作？用 16 MiB 實驗看懂頁表與缺頁"],["/blog/xz-utils-backdoor/","XZ Utils 後門事件：PostgreSQL 開發者如何從半秒延遲追到發行檔？"],["/blog/zero-day-cve-cwe-cvss/","什麼是零時差漏洞？用 Log4Shell 讀懂 CVE、CWE 與 CVSS"],["/blog/claude-red/","Claude-Red 是什麼？從 79 份資安技能看懂 AI 代理的權限與風險"],["/blog/distributed-graphflow/","Google GraphFlow 入門｜按時間切分資料，為什麼同一秒會出現在兩邊？"],["/blog/google-deep-review/","Google Deep Review 怎麼審論文？從 29 個已知錯誤看懂 AI 審稿"],["/blog/google-research-2026/","Google Research 2026 年度回顧｜當 AI 開始提出假設、執行實驗，甚至審查論文"],["/blog/immersive-section-skill/","Immersive Section 怎麼用？讓 AI 做出跟著捲動的網頁動畫"],["/blog/openai-cookbook/","OpenAI Cookbook 導讀：從 329 篇範例與指南，拆解 AI 搜尋的 90.48%"],["/blog/openai-skydive/","OpenAI Skydive 好用嗎？從試算表到《CS 1.6》，看 AI 如何操作電腦"],["/blog/rattle-vs-rust/","Anthropic Rattle 和 Rust 差在哪？從記憶體安全到程式正確性"],["/blog/ai-agent-permissions/","AI 代理能替你做到哪一步？比較 Muse、Claude Duet、Grok Bot、Antigravity 與 Codex"],["/blog/ai-agent-workflows/","AI 代理和固定流程差在哪裡？從替讀書會找教室談起"],["/blog/ai-coding-evidence/","AI 寫程式解對八成題目，能幫你省幾小時？"],["/blog/ai-inference-cost/","AI 變便宜了，為什麼做一份報告可能更貴？"],["/blog/ai-open-source-rebuild/","AI 真的重寫了 GTA 6 和 Adobe 嗎？拆解開源專案的證據"],["/blog/ai-sdlc-change/","AI 參與軟體開發後，誰決定一個功能可以上線？"],["/blog/ai-tool-playbook/","Claude Code 實戰筆記：先問清楚，再把好用的流程留下來"],["/blog/architecture-cache/","快取只留 30 秒，為什麼一分鐘前的名額還在？"],["/blog/architecture-queue/","報名只按一次，為什麼系統可能發兩張票？"],["/blog/architecture-request-path/","網頁打開了，為什麼還看不到剩餘名額？"],["/blog/architecture-tail-latency/","平均只要 59 毫秒，為什麼還是有人等了一秒？"],["/blog/bitcoin-fees/","一筆比特幣交易付的費用，最後到哪裡？"],["/blog/grok-bot-tools/","做一個 Grok Bot，怎麼讓它知道自己查不到資料？"],["/blog/jobs-vintages/","非農就業公布後，為什麼同一個月有三個答案？"],["/blog/mcp-server-first-tool/","MCP 是什麼？讓 AI 助理學會使用一個工具"],["/blog/meta-muse-privacy/","Meta 靠廣告賺錢，Muse 能看見多少？從隱私爭議到權限自查"],["/blog/prediction-markets/","預測市場入門：Polymarket 的 62% 怎麼來？"],["/blog/qa-example-mapping/","「半小時內算一次」怎麼驗收？用範例釐清需求"],["/blog/qa-mfq-ppdcs-sbe/","海盜派測試分析與實例化需求怎麼搭配？從 MFQ、PPDCS 到 GenAI 驗收"],["/blog/qa-pirate-tco/","收藏按鈕亮了就算成功嗎？從零練習測試分析"],["/blog/quant-backtest/","量化交易入門：回測賺到的錢，當時買得到嗎？"],["/blog/risk-drawdown/","同樣漲了 10%，哪條路更難抱住？"],["/blog/rust-rewrite/","什麼時候值得用 Rust 重寫？從 Python 實測到漸進遷移"],["/blog/security-cloud-access/","沒拿到你的密碼，也能讀走客服工單嗎？從 Drift 事件認識 OAuth 授權"],["/blog/security-incidents-2026/","2026 資安事件時間軸：AI 在攻擊中做了什麼？"],["/blog/security-prompt-injection/","AI 讀完一封信，為什麼不該照信裡的要求做事？"],["/blog/security-supply-chain/","我沒改程式，為什麼更新也會出事？從 Axios 事件看軟體供應鏈"],["/blog/seo-aio-geo/","SEO、AIO、GEO 有什麼差別？從關鍵字到 AI 引用"],["/blog/shared-markets/","兩個錢包在同一市場交易，就代表有人跟單嗎？"],["/blog/shioaji-order-agent/","用 AI 協作做下單助手：從永豐 Shioaji 到委託預檢"],["/blog/sqlite-query-plan/","SQLite 查詢變慢，先看資料庫怎麼找資料"],["/blog/system-design-trade-pipeline/","系統架構設計入門：交易資料抓到一半，怎麼接著跑？"],["/blog/temporal-gnn/","時間 GNN 如何預測走路的下一步？"],["/blog/txo-first-order/","第一次下臺指選擇權：從報價到平倉"],["/blog/txo-greeks/","指數上漲，買權為什麼反而跌？"],["/blog/txo-open-interest/","賣權成交比買權多，市場就看空嗎？"],["/#about","關於我"],["/#experience","經歷與方向"],["/#contact","聯絡方式"],["/blog/questions/","按問題找筆記"],["/rss/","訂閱研究筆記"]]
const source="/assets/search.json?v=82245ed4b80ee269"
const digest="sha384-rjtd8HmnsB7Lb/jdaZsMkCtKoRlZb5m5LhK3EMDwW415wT5f6Rq7FEyc8uHM3iY8"
// Compiled once per locale. Titles remain searchable when the full text is unavailable.
const en = document.documentElement.lang.startsWith('en')
const finder = document.querySelector('#finder')
const field = finder.querySelector('input')
const status = finder.querySelector('output')
const norm = s => s.normalize('NFKC').toLowerCase()
const rows = catalog.map(([path, title]) => ({path, title, key: norm(title)}))
let task, loaded = false, version = 0, composing = false

function snippet(row, terms) {
  if (!row.body) return row.summary
  const first = terms.find(t => !row.key.includes(t) && row.lower.includes(t))
  if (!first) return row.summary
  const index = row.lower.indexOf(first)
  const start = Math.max(0, index - (en ? 48 : 18))
  const end = start + (en ? 155 : 72)
  return (start ? '…' : '') + row.body.slice(start, end) + (end < row.body.length ? '…' : '')
}

function render() {
  const q = norm(field.value.trim())
  const terms = q ? q.split(/\s+/) : []
  const hits = [], body = []
  for (const row of rows) {
    if (terms.every(t => row.key.includes(t))) hits.push(row)
    else if (loaded && terms.every(t => row.text.includes(t))) body.push(row)
  }
  hits.push(...body)
  const fragment = document.createDocumentFragment()
  for (const row of hits) {
    const a = document.createElement('a')
    a.href = row.path
    a.textContent = row.title
    if (q && loaded && row.summary) {
      a.append(document.createElement('br'))
      const small = document.createElement('small')
      small.textContent = snippet(row, terms)
      a.append(small)
    }
    fragment.append(a)
  }
  const result = hits.length
  const count = en ? result + (result === 1 ? ' match' : ' matches') : result + ' 筆結果'
  status.textContent = loaded
    ? result ? count : en ? 'No matches. Try “SQLite”.' : '找不到符合的內容，試試「網絡」或「SQLite」。'
    : (en ? 'Titles · ' : '標題 · ') + count + (task
        ? en ? ' · Loading full text…' : ' · 正在載入全文…'
        : en ? ' · Reopen to retry full text.' : ' · 重新開啟可重試全文搜尋。')
  // Keep the input mounted during IME composition and preserve keyboard focus on links.
  const active = document.activeElement
  const selected = active?.closest('#finder a')?.pathname
  while (status.nextSibling) status.nextSibling.remove()
  status.after(fragment)
  if (selected) {
    const link = [...finder.querySelectorAll('a')].find(a => a.pathname === selected)
    ;(link || field).focus({preventScroll:true})
  }
}

function load() {
  if (task || loaded) return task
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 12000)
  task = fetch(source, {signal: controller.signal, credentials: 'omit', mode: 'same-origin', redirect: 'error', integrity: digest})
    .then(r => {
      if (!r.ok) throw Error('Search unavailable')
      return r.json()
    })
    .then(data => {
      const text = new Map()
      for (const row of rows) {
        const [summary, aliases, body] = data[row.path]
        row.summary = summary
        row.body = body
        row.lower = norm(body)
        row.text = [row.key, norm(summary), norm(aliases), row.lower].join(' ')
        text.set(row.path, row.text)
      }
      loaded = true
      document.dispatchEvent(new CustomEvent('tsy-terms-ready', {detail: text}))
    })
    .catch(() => { task = null })
    .finally(() => {
      clearTimeout(timer)
      if (finder.open && !composing) render()
    })
  return task
}

let frame = 0
function fit() {
  frame = 0
  const v = window.visualViewport
  if (!v || !finder.open || Math.abs(v.scale - 1) > .01 || !matchMedia('(max-width:900px),(pointer:coarse) and (max-width:1024px)').matches) {
    finder.style.removeProperty('max-height')
    finder.style.removeProperty('top')
    return
  }
  finder.style.maxHeight = Math.max(72, Math.floor(v.height) - 24) + 'px'
  finder.style.top = Math.max(0, Math.round(v.offsetTop)) + 'px'
}
function queueFit() {
  if (!frame) frame = requestAnimationFrame(fit)
}
function open() {
  if (finder.open) return
  load()
  render()
  finder.showModal()
  finder.scrollTop = 0
  field.select()
  fit()
  window.visualViewport?.addEventListener('resize', queueFit)
  window.visualViewport?.addEventListener('scroll', queueFit)
}
finder.addEventListener('close', () => {
  version++
  composing = false
  cancelAnimationFrame(frame)
  window.visualViewport?.removeEventListener('resize', queueFit)
  window.visualViewport?.removeEventListener('scroll', queueFit)
  fit()
})
document.querySelector('#search-open').onclick = open
finder.querySelector('button').onclick = () => finder.close()
finder.onclick = e => { if (e.target === finder || e.target.closest('a')) finder.close() }
function update() {
  version++
  if (!composing) {
    render()
    finder.scrollTop = 0
  }
}
field.oncompositionstart = () => { composing = true; version++ }
field.oncompositionend = () => { composing = false; update() }
field.oninput = update
field.onkeydown = async e => {
  if (e.isComposing || composing || e.keyCode === 229) return
  if (e.key === 'Escape') {
    e.preventDefault()
    finder.close()
    return
  }
  if (e.key === 'ArrowDown') {
    finder.querySelector('a')?.focus()
    return
  }
  if (e.key !== 'Enter') return
  e.preventDefault()
  const id = ++version
  if (!finder.querySelector('a') && task && !loaded) await task
  if (id === version && finder.open && document.activeElement === field) finder.querySelector('a')?.click()
}
document.addEventListener('keydown', e => {
  if (e.key === '/' && !e.ctrlKey && !e.altKey && !e.metaKey && !e.isComposing &&
      !e.target.closest('input,textarea,select,[contenteditable]') && !document.querySelector('dialog[open]')) {
    e.preventDefault()
    open()
  }
})
document.addEventListener('tsy-terms-needed', load)

for (const button of document.querySelectorAll('[data-copy]')) {
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(location.href)
      button.textContent = en ? 'Link copied' : '已複製連結'
    } catch { button.textContent = en ? 'Copy the address above' : '請複製網址列的連結' }
  }
}
const article = document.querySelector('.article-content')
const meter = document.querySelector('#reading')
const size = document.querySelector('#size')
if (article && meter && size) {
  let readingFrame = 0
  function progress() {
    if (readingFrame) return
    readingFrame = requestAnimationFrame(() => {
      readingFrame = 0
      const {top, height} = article.getBoundingClientRect()
      const value = Math.min(1, Math.max(0, (innerHeight - top) / Math.max(1, height)))
      if (value !== meter.value) meter.value = value
    })
  }
  addEventListener('scroll', progress, {passive:true})
  addEventListener('resize', progress)
  new ResizeObserver(progress).observe(article)
  function setSize(large) {
    article.classList.toggle('large', large)
    size.setAttribute('aria-pressed', String(large))
    size.textContent = large ? en ? 'Standard size' : '標準字級' : en ? 'Larger text' : '放大字級'
    progress()
  }
  let large = false
  try { large = localStorage.getItem('large-type') === '1' } catch {}
  setSize(large)
  size.onclick = () => {
    setSize(!article.classList.contains('large'))
    try { localStorage.setItem('large-type', article.classList.contains('large') ? '1' : '0') } catch {}
  }
}
