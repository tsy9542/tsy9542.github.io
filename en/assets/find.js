const catalog=[["/en/projects/","Projects"],["/en/projects/aji-graph/","AJI · Food Atlas"],["/en/projects/kyushu/","Kyushu Trip Planner"],["/en/projects/otoha/","Otoha"],["/en/projects/yoin-graph/","Yoin · Anime and Manga Map"],["/en/projects/ai-interview/","Zirenzhimian · AI Interview Coach"],["/en/projects/chunbi/","New Year Calligraphy"],["/en/projects/crewinvest/","CrewInvest AI"],["/en/projects/nagi/","Nagi 凪"],["/en/projects/night-market/","Night Market Tonight"],["/en/projects/yunxiao-xiamen/","Kinmen–Xiamen Ferry Guide"],["/en/","Seren | Interactive tools, travel maps and engineering notes"],["/en/blog/markdown-paste-kit/","Why Markdown Breaks When Pasted into OneNote — and How I Built an Offline Converter"],["/en/blog/","Research notes"],["/en/blog/certificates-trust-paths/","Which certificate should a client trust? X.509 paths and TLS identity"],["/en/blog/kubernetes-intro/","Who replaces a crashed service when sign-ups open? An introduction to Kubernetes"],["/en/blog/macro-economics/","Macroeconomics through Taiwan’s GDP, inflation and financial markets"],["/en/blog/n8n-workflow-automation/","Can the chores after a sign-up run themselves? An introduction to n8n"],["/en/blog/penetration-testing-intro/","The scanner found nothing. Why hire someone to attack? An introduction to penetration testing"],["/en/blog/quorum-failure-domains/","Five servers can lose two. Why did Coinbase still stop for eight hours?"],["/en/blog/tooljet-internal-tools/","Does hiding the delete button protect the data? Building an event back office in ToolJet"],["/en/finance/","Finance"],["/en/blog/aead-encrypted-exports/","Can you trust an encrypted file? Confidentiality and integrity with AES-GCM"],["/en/blog/browser-navigation-timing/","What happens between entering a URL and seeing a page?"],["/en/blog/code-review-regression-tests/","What 1,862 passing tests missed. Code review and regression testing"],["/en/blog/compilers-runtime-assertions/","Why did a check disappear? From source code to a running program"],["/en/blog/cookies-sessions-jwt/","Cookies, sessions and JWTs from sign-in to permission revocation"],["/en/blog/dns-resolution-trust/","How DNS finds a website, from delegation and caching to DNSSEC"],["/en/blog/google-project-zero/","What does Google Project Zero do? Lessons from 18 zero-days"],["/en/blog/hashes-hmac-integrity/","What does a matching SHA-256 digest prove? From hashes to HMAC"],["/en/blog/http-etag-conditional-requests/","How HTTP requests and ETags protect concurrent edits"],["/en/blog/input-validation-json/","When can an export service accept JSON? Parsing, validation and output encoding"],["/en/blog/key-management-rotation/","Can we still read yesterday’s backup? From envelope encryption to erasure"],["/en/blog/linux-memory-pressure/","Is rising memory a leak? Reading RSS, PSS and Linux OOM events"],["/en/blog/memory-safety-lifetimes/","When is a buffer valid? Stack, heap and memory safety"],["/en/blog/processes-system-calls/","How programs become processes and what a file read can reveal"],["/en/blog/public-keys-digital-signatures/","Who can read it, and who published it? Public-key encryption and digital signatures"],["/en/blog/security-research-mindset/","How do security researchers recognize a vulnerability?"],["/en/blog/security/","Security research series"],["/en/blog/spannercg/","Google SpannerCG: How AI agents trace the impact of a code change"],["/en/blog/tcp-ip-delivery/","What TCP/IP delivers when a save times out"],["/en/blog/threads-concurrency/","How two threads claim one job, from races to deadlocks"],["/en/blog/tls-https-service-identity/","How HTTPS verifies a site through TLS 1.3 and certificate chains"],["/en/blog/transactions-idempotency/","Two clicks, one export job. Transactions, retries and idempotency"],["/en/blog/types-and-invariants/","Can a well-typed page range still be wrong?"],["/en/blog/virtual-memory-page-faults/","How virtual memory works, with a 16 MiB paging experiment"],["/en/blog/xz-utils-backdoor/","The XZ Utils backdoor, from a half-second delay to a release archive"],["/en/blog/zero-day-cve-cwe-cvss/","What is a zero-day? Reading CVE, CWE and CVSS through Log4Shell"],["/en/blog/claude-red/","What Is Claude-Red? What 79 Security Skills Reveal About AI Agent Permissions and Risk"],["/en/blog/distributed-graphflow/","Google GraphFlow basics | Why can the same second appear on both sides of a time split?"],["/en/blog/google-deep-review/","How does Google Deep Review check a paper? What 29 known errors tell us"],["/en/blog/google-research-2026/","Google Research 2026 in review | When AI proposes hypotheses, runs experiments and even reviews papers"],["/en/blog/immersive-section-skill/","How to use Immersive Section to build scroll-driven animations with AI"],["/en/blog/openai-cookbook/","Inside the OpenAI Cookbook: 329 recipes and guides, and a closer look at a 90.48% search score"],["/en/blog/openai-skydive/","How useful is OpenAI Skydive? From spreadsheets to Counter-Strike 1.6"],["/en/blog/rattle-vs-rust/","Anthropic Rattle vs. Rust: From memory safety to program correctness"],["/en/blog/ai-agent-permissions/","How far can AI agents go? Muse, Claude Duet, Grok Bot, Antigravity and Codex"],["/en/blog/ai-agent-workflows/","AI agent or fixed workflow? A study room example"],["/en/blog/ai-coding-evidence/","Does an 80% coding score save you time?"],["/en/blog/ai-inference-cost/","How cheaper AI can make a report cost more"],["/en/blog/ai-open-source-rebuild/","Did AI rebuild GTA 6 and Adobe apps? Checking the open-source evidence"],["/en/blog/ai-sdlc-change/","Who decides when AI-assisted software is ready to ship?"],["/en/blog/ai-tool-playbook/","A practical guide to Claude Code, from clarifying requirements to reusable skills"],["/en/blog/architecture-cache/","How can a 30-second cache show minute-old data?"],["/en/blog/architecture-queue/","One registration, two tickets. What happened?"],["/en/blog/architecture-request-path/","Why does the poster load before the seat count?"],["/en/blog/architecture-tail-latency/","An average of 59 ms, yet someone waits a second"],["/en/blog/bitcoin-fees/","Where does a Bitcoin transaction fee go?"],["/en/blog/grok-bot-tools/","Teaching a Grok bot when to say “I don’t know”"],["/en/blog/jobs-vintages/","Why do three payroll numbers describe the same month?"],["/en/blog/mcp-server-first-tool/","Your first MCP tool for an AI assistant"],["/en/blog/meta-muse-privacy/","Meta earns money from ads. What can Muse see?"],["/en/blog/prediction-markets/","Where does Polymarket’s 62% come from?"],["/en/blog/qa-example-mapping/","What counts as one visit? Clarifying rules with examples"],["/en/blog/qa-mfq-ppdcs-sbe/","MFQ, PPDCS and Specification by Example for QA with GenAI"],["/en/blog/qa-pirate-tco/","Did the bookmark really save? A guide to test analysis"],["/en/blog/quant-backtest/","Quantitative trading ·Trading at the backtest price"],["/en/blog/risk-drawdown/","Two 10% gains. Which was harder to hold?"],["/en/blog/rust-rewrite/","When is a Rust rewrite worth it? A Python benchmark and migration plan"],["/en/blog/security-cloud-access/","How OAuth access exposed support tickets in the Drift incident"],["/en/blog/security-incidents-2026/","2026 security incidents ·What role did AI play?"],["/en/blog/security-prompt-injection/","Why an AI assistant should question the email it reads"],["/en/blog/security-supply-chain/","The Axios incident and the risks of software updates"],["/en/blog/seo-aio-geo/","SEO, AIO and GEO: From search terms to AI citations"],["/en/blog/shared-markets/","Does trading in the same markets imply copying?"],["/en/blog/shioaji-order-agent/","AI order assistant ·Preflight checks with Shioaji"],["/en/blog/sqlite-query-plan/","Reading SQLite query plans to diagnose slow searches"],["/en/blog/system-design-trade-pipeline/","System design ·Resuming a trade pipeline"],["/en/blog/temporal-gnn/","How can a temporal GNN predict the next step?"],["/en/blog/txo-first-order/","TAIEX options ·From quote to exit"],["/en/blog/txo-greeks/","Why can a call lose value as the index rises?"],["/en/blog/txo-open-interest/","Does higher put volume mean traders are bearish?"],["/en/#about","About me"],["/en/#experience","Experience"],["/en/#contact","Contact"],["/en/blog/questions/","Questions & answers"],["/en/rss/","Subscribe to notes"]]
const source="/en/assets/search.json?v=1121989f0ef2d657"
const digest="sha384-zcMLAiKWMB4H2MCviTx1zB2qJy7Rev77G5ZAQQ3i8qteZUssAdE4hZQnWJ/R925w"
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
