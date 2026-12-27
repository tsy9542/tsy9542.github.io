import { feed, invalidate, equities } from './feeds.js?v=872006310d93'
import { metrics, returns, corr, eventStudy, avg } from './analytics.js?v=60f399a4b098'
const en = document.documentElement.lang.startsWith('en')
const t = (zh, us) => (en ? us : zh)
const $ = (id) => document.getElementById(id)
const h = (x) =>
  String(x ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
const fmt = (n, d = 2) => (Number.isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: d }) : '—')
const pc = (n, u = '%') => (Number.isFinite(n) ? (n > 0 ? '+' : '') + fmt(n) + u : '—')
const tone = (n) => (n > 0 ? 'positive' : n < 0 ? 'negative' : '')
const date = (v) => v?.slice(0, 10) || '—'
const time = (v) =>
  v ? new Date(v).toLocaleString('sv-SE', { timeZone: 'Asia/Taipei' }).slice(0, 16) + ' UTC+8' : '—'
const select = (id, n, opts) =>
  `<select aria-label="${n}" id="${id}">${opts.map(([a, b]) => `<option value="${h(a)}">${h(b)}</option>`).join('')}</select>`
const btn = (id, n) => `<button class="lab-btn" id="${id}">${n}</button>`
const facts = (rows) =>
  `<div class="lab-facts">${rows.map(([k, v, sub]) => `<div><small>${h(k)}</small><strong>${h(v)}</strong>${sub ? `<small>${h(sub)}</small>` : ''}</div>`).join('')}</div>`
const head = (tag, title, sub) =>
  `<header class="lab-head"><small>${tag}</small><h2>${title}</h2><p>${sub}</p></header>`
const csv = (file, rows) => {
  const cell = (x) => {
    let v = String(x ?? '')
    if (typeof x === 'string' && /^\s*[-+=@]/.test(v)) v = "'" + v
    return '"' + v.replaceAll('"', '""') + '"'
  }
  const url = URL.createObjectURL(
    new Blob(['\ufeff' + rows.map((r) => r.map(cell).join(',')).join('\r\n')], {
      type: 'text/csv;charset=utf-8',
    }),
  )
  const a = document.createElement('a')
  a.href = url
  a.download = file + '.csv'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 5000)
}
function plot(a, small = false) {
  if (!a?.length || a.length < 2) return ''
  const data = a.map((x) => x[1]),
    lo = Math.min(...data),
    hi = Math.max(...data),
    W = small ? 108 : 540,
    H = small ? 32 : 155
  const y = (x) => (hi === lo ? H / 2 : H - 5 - ((x - lo) / (hi - lo)) * (H - 10))
  const points = data.map((v, i) => 4 + ((W - 8) * i) / (data.length - 1) + ',' + y(v)).join(' ')
  return `<svg class="lab-plot" viewBox="0 0 ${W} ${H}" role="img" aria-label="${h(a[0][0])} — ${h(a.at(-1)[0])} · ${fmt(lo)} ~ ${fmt(hi)}"><polygon points="4,${H} ${points} ${W - 4},${H}" fill="currentColor" opacity=".08"/><path stroke="currentColor" opacity=".38" stroke-dasharray="3 4" d="M4 ${y(data[0])} H${W}"/><polyline points="${points}" stroke="currentColor" stroke-width="${small ? 1.6 : 2.2}" stroke-linejoin="round" fill="none"/><circle cx="${W - 4}" cy="${y(data.at(-1))}" r="${small ? 2.3 : 3.7}" fill="currentColor"/></svg>`
}
const chart = (a, unit = '') =>
  plot(a) +
  `<div class="lab-scale"><span>${h(a[0][0])}</span><span>${fmt(Math.min(...a.map((x) => x[1])))} — ${fmt(Math.max(...a.map((x) => x[1])))}${unit}</span><span>${h(a.at(-1)[0])}</span></div>`
const urlTW = 'https://openapi.twse.com.tw/'
const core = new Set(
  'AAPL MSFT NVDA AMZN GOOGL META TSLA AVGO AMD TSM ASML PLTR JPM XOM 2330.TW 2317.TW 2454.TW 2308.TW'.split(
    ' ',
  ),
)
function describe(s) {
  const info = [
    [t('收盤', 'Close'), fmt(s.price) + ' ' + s.currency, s.date],
    [t('日漲跌', 'Day'), pc(s.change)],
    [t('成交股數', 'Shares'), fmt(s.volume, 0)],
  ]
  if (s.rows?.length)
    info.push(
      ['5D / 20D', pc(s.r5) + ' / ' + pc(s.r20)],
      ['60D / 120D', pc(s.r60) + ' / ' + pc(s.r120)],
      [t('相對大盤 20D', 'Relative 20D'), pc(s.rel, ' pp'), s.tw ? 'TAIEX' : 'S&P 500'],
      ['RSI (14)', fmt(s.rsi)],
      [t('20 日量比', 'Volume / 20D'), fmt(s.volumeRatio)],
      [t('200 日均線', 'SMA 200'), fmt(s.ma200)],
      [t('60 日最大回撤', '60D drawdown'), pc(s.dd)],
      [t('年化波動', 'Ann. volatility'), pc(s.vol)],
      [t('前 252 日收盤區間', 'Prior 252 closes'), fmt(s.lo) + ' – ' + fmt(s.hi)],
    )
  if (s.tw)
    info.push(
      [t('本益比', 'P/E'), fmt(s.pe), s.valuationDay],
      [t('股價淨值比', 'P/B'), fmt(s.pb)],
      [t('現金殖利率', 'Dividend yield'), pc(s.yield)],
      [t('月營收（億台幣）', 'Sales (NT$100m)'), fmt(s.sales), s.month],
      [t('營收年增', 'Sales YoY'), pc(s.yoy)],
      [t('營收月增', 'Sales MoM'), pc(s.mom)],
      [t('累計基本 EPS', 'YTD basic EPS'), fmt(s.eps), s.quarter],
      [t('累計營業利益率', 'YTD operating margin'), pc(s.margin)],
    )
  return (
    facts(info) +
    (s.tw
      ? `<p class="lab-foot"><a href="${urlTW}" target="_blank" rel="noopener">TWSE OpenAPI ↗</a> · ${t('財報按年度累計，缺值不以零替代。', 'Year-to-date filings. Missing fields are omitted.')}</p>`
      : '')
  )
}
const pref = {}
let holdings = new Set()
try {
  holdings = new Set(JSON.parse(localStorage.getItem('seren-stock-list') || '[]'))
} catch {}
const sectorGroups = [
  'NVDA AMD TSM ASML AVGO MU INTC QCOM AMAT ARM',
  'AAPL MSFT PLTR ORCL IBM ADBE CRM CSCO PANW CRWD',
  'JPM GS V MA BAC BRK-B COIN MSTR',
  'PFE JNJ ABBV UNH LLY',
  'XOM CVX GE BA CAT',
  'GOOGL META DIS NFLX',
]
const industry = (s) =>
  [
    t('半導體', 'Chips'),
    t('科技', 'Technology'),
    t('金融與數位資產', 'Finance & digital assets'),
    t('醫療', 'Healthcare'),
    t('工業與能源', 'Industrials & energy'),
    t('傳媒', 'Media'),
    t('消費與服務', 'Consumer & services'),
  ][
    sectorGroups.findIndex((g) => g.split(' ').includes(s)) < 0
      ? 6
      : sectorGroups.findIndex((g) => g.split(' ').includes(s))
  ]
let stockMap = new Map()
export function decorate(s) {
  const row = stockMap.get(s.symbol)
  if (!row) return
  $('stock-fundamentals').insertAdjacentHTML('beforebegin', describe(row))
}
export async function stocks({ showStock, openDialog, isCurrent }) {
  const { tw, us, local, indices, values, history } = await equities()
  const rows = []
  const bars = { ...us.bars, ...local.bars }
  for (const symbol of new Set([...Object.keys(bars), ...Object.keys(tw.twd).map((c) => c + '.TW')])) {
    const c = symbol.split('.')[0],
      isTW = symbol.endsWith('.TW'),
      quote = tw.twd[c],
      raw = bars[symbol]
    if (isTW && !quote && !raw) continue
    const [name, day, close, delta, volume] = quote || []
    const [sector, month, rev, yoy, mom] = tw.rev[c] || [],
      [pe, pb, yieldVal, valuationDay] = tw.pe[c] || [],
      [quarter, eps, sales, op] = tw.eps[c] || []
    const arr = raw && (!day || day <= raw.at(-1)[0]) ? raw : null
    const last = arr?.at(-1)
    const s = {
      symbol,
      tw: isTW,
      label: isTW ? name || c : us.names[symbol] || symbol,
      sector: isTW ? sector || t('其他', 'Other') : industry(symbol),
      currency: isTW ? 'TWD' : 'USD',
      market: isTW ? t('台股', 'TW') : t('美股', 'US'),
      date: last?.[0] || day,
      price: close,
      change: delta != null && close > delta ? (100 * delta) / (close - delta) : null,
      volume: last?.[2] ?? volume,
      rows: arr,
      pe,
      pb,
      yield: yieldVal,
      valuationDay,
      quarter,
      eps,
      month,
      sales: rev != null ? rev / 100000 : null,
      yoy,
      mom,
      margin: sales && op != null ? (100 * op) / sales : null,
      ...(values ? (arr && values[symbol]) : metrics(arr, indices.bars[isTW ? '^TWII' : '^GSPC'])),
    }
    if (s.price > 0) rows.push(s)
  }
  stockMap = new Map(rows.map((s) => [s.symbol, s]))
  // Match the five calendar days used by the private refresh health checks.
  const now = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Taipei' })
  const stale = [local, us].some(market => {
    const latest = Math.max(...Object.values(market.bars).map(a => Date.parse(a.at(-1)?.[0])))
    return !Number.isFinite(latest) || Date.parse(now) - latest > 5 * 86400000
  })
  const body = $('panel-signals'),
    tech = rows.filter((s) => s.rows)
  const sorts = [
    ['r20', t('20 日報酬', '20D return')],
    ['change', t('單日漲跌', 'Day change')],
    ['r5', '5D'],
    ['r60', '60D'],
    ['volumeRatio', t('量比', 'Volume ratio')],
    ['rsi', 'RSI 14'],
    ['rel', t('相對大盤', 'Relative')],
    ['vol', t('波動率', 'Volatility')],
    ['dd', t('最大回撤', 'Drawdown')],
    ['pe', t('本益比', 'P/E')],
    ['yield', t('殖利率', 'Yield')],
    ['yoy', t('營收年增', 'Sales YoY')],
    ['volume', t('成交量', 'Volume')],
  ]
  const controls = ['signal-filter', 'ticker-query', 'sort-stocks', 'exchange']
  const saved = controls.map((id) => $(id)?.value)
  const filters = [
    ['tech', t('有歷史日線', 'With history')],
    ['all', t('全部個股', 'All stocks')],
    ['watch', t('我的自選', 'Watchlist')],
    ['high', t('252 日新高', '252D highs')],
    ['low', t('252 日新低', '252D lows')],
    ['trend', t('多頭排列', 'Uptrend')],
    ['burst', t('成交量 ≥ 2 倍', 'Volume ≥ 2×')],
    ['oversold', 'RSI < 30'],
    ['strong', t('領先大盤', 'Outperforming')],
    ['sales', t('台股營收年增 ≥ 20%', 'TW sales YoY ≥ 20%')],
  ]
  body.innerHTML =
    head(
      'EQUITY SCREENER',
      t('個股訊號', 'Stock signals'),
      t(
        '搜尋涵蓋全部個股。點選星號加入自選，點公司名稱查看技術面與財報。',
        'Search the full list. Star a ticker to track it or open the company for details.',
      ),
    ) +
    `<div class="lab-tools"><input type="search" aria-label="${t('搜尋個股', 'Search stocks')}" id="ticker-query" placeholder="${t('公司、代號或產業', 'Company, ticker or industry')}">${select(
      'exchange',
      t('市場', 'Market'),
      [
        ['all', t('台美股', 'TW + US')],
        ['TW', t('台股', 'Taiwan')],
        ['US', t('美股', 'US')],
      ],
    )}${select('signal-filter', t('訊號', 'Signal'), filters)}${select('sort-stocks', t('排序', 'Sort'), sorts)}${btn('sort-dir', '↓') + btn('compare', t('比較自選', 'Compare')) + btn('stocks-csv', '↓ CSV')}</div>
 <div id="signals-summary"></div><div id="signals-status" class="lab-foot" role="status"></div><div id="signals-grid"></div>
 <div class="lab-tools lab-pages">${btn('st-prev', '‹')}<span id="st-page"></span>${btn('st-next', '›')}</div>
 <details class="coverage-details"><summary>${t('涵蓋範圍、資料日期與計算方式', 'Coverage, dates and methodology')}</summary>
 <p>${t('證交所四位數非零開頭且有收盤價的上市證券，加上美股選樣。歷史日線另取台美股選樣，價格未還原現金股利。不同交易日以個股列示日期為準。僅有台股快照的公司可查看估值與財報。', 'TWSE four-digit non-zero-leading listings with closes, plus selected US stocks. History covers a subset. Excludes cash dividends. Check local trading dates.')}</p>
 <p>${t('多頭排列為收盤價 > 20 日均線 > 60 日均線。量比為當日量除以前 20 日均量。相對大盤為同期間 20 日報酬減去加權指數或 S&P 500 報酬（百分點）。RSI 採 Wilder 14 日平滑法。回撤與年化波動使用 60 個日報酬，波動為樣本標準差乘 √252。', 'Uptrend means close > SMA20 > SMA60. Relative volume uses 20 prior sessions. Relative return subtracts the TAIEX or S&P 500 over the same 20 sessions. Wilder RSI(14). Drawdown uses 61 closes, volatility uses 60 daily returns, sample SD × √252.')}</p>
 <p>TWSE · ${time(tw.twdAt)} · EPS ${time(tw.epsAt)} · ${t('月營收', 'Sales')} ${time(tw.revAt)} · Yahoo Finance / TWSE / Stock Analysis · ${time(us.at)}</p><a href="${urlTW}">TWSE OpenAPI ↗</a></details>`
  controls.forEach((id, i) => {
    if (saved[i]) $(id).value = saved[i]
  })
  let page = pref.page || 0,
    dir = pref.dir || -1,
    found = []
  $('sort-dir').textContent = dir === 1 ? '↑' : '↓'
  $('sort-dir').setAttribute('aria-label', t('反轉排序', 'Reverse sort'))
  const render = () => {
    const q = $('ticker-query').value.trim().toLowerCase(),
      market = $('exchange').value,
      mode = $('signal-filter').value,
      sort = $('sort-stocks').value
    const pass = (s) =>
      ({
        all: true,
        tech: !!s.rows || !!q,
        watch: holdings.has(s.symbol),
        high: s.signal === 'high',
        low: s.signal === 'low',
        trend: s.price > s.ma20 && s.ma20 > s.ma60,
        burst: s.volumeRatio >= 2,
        oversold: s.rsi != null && s.rsi < 30,
        strong: s.rel > 0,
        sales: s.yoy >= 20,
      })[mode]
    found = rows.filter(
      (s) =>
        (market === 'all' || s.tw === (market === 'TW')) &&
        pass(s) &&
        [s.symbol, s.label, s.sector].join(' ').toLowerCase().includes(q),
    )
    found.sort(
      (a, b) =>
        (a[sort] == null) - (b[sort] == null) ||
        (a[sort] - b[sort]) * dir ||
        a.symbol.localeCompare(b.symbol),
    )
    page = Math.min(page, Math.max(0, Math.ceil(found.length / 15) - 1))
    Object.assign(pref, { page, dir })
    const valid = found.filter((x) => x.change != null),
      hist = found.filter((x) => x.rows),
      strength = hist.filter((s) => s.price > s.ma60)
    $('signals-summary').innerHTML = facts([
      [t('符合條件', 'Matches'), found.length + ' / ' + rows.length],
      [
        t('上漲 / 下跌', 'Up / down'),
        valid.filter((x) => x.change > 0).length + ' / ' + valid.filter((x) => x.change < 0).length,
      ],
      [t('站上 60 日線', 'Above SMA60'), strength.length + ' / ' + hist.length],
      [t('量比 ≥ 2', 'Volume ≥ 2×'), hist.filter((x) => x.volumeRatio >= 2).length],
    ])
    $('signals-status').textContent =
      t('日線涵蓋 ', 'History ') +
      tech.length +
      ' · TW ' +
      (local.bars['2330.TW']?.at(-1)?.[0] || '—') +
      ' · US ' +
      (us.bars.AAPL?.at(-1)?.[0] || '—') +
      ' · ' +
      t('自選 ', 'Saved ') +
      holdings.size +
      (stale ? t(' · 部分市場日線已超過 5 天', ' · Some markets over 5 days old') : '')
    $('signals-status').textContent = $('signals-status').textContent.replaceAll('-', '‑')
    const names = [
      t('公司 / 市場', 'Company'),
      t('收盤 / 漲跌', 'Close / day'),
      t('60 日走勢', '60 closes'),
      '20D',
      'RSI',
      t('量比', 'Volume'),
      sorts.find((x) => x[0] === sort)[1],
    ]
    const value = (s, k) =>
      ['volumeRatio', 'rsi', 'pe', 'volume'].includes(k) ? fmt(s[k]) : pc(s[k], k === 'rel' ? ' pp' : '%')
    $('signals-grid').classList.toggle('sorted', sort !== 'r20')
    const extra = sort === 'r20' ? 'rel' : sort
    names[6] = sorts.find((x) => x[0] === extra)[1]
    $('signals-grid').innerHTML =
      `<div class="stock-line labels"><i></i>${names.map((x) => `<span>${h(x)}</span>`).join('')}</div>` +
      found
        .slice(page * 15, page * 15 + 15)
        .map(
          (s) => `<div class="stock-line">
   <button class="star-stock" data-star="${h(s.symbol)}" aria-label="${t('自選', 'Watch')} ${h(s.symbol)}" aria-pressed="${holdings.has(s.symbol)}">${holdings.has(s.symbol) ? '★' : '☆'}</button>
   <button class="open-stock" data-open="${h(s.symbol)}"><b>${h(s.symbol)} · ${h(s.label)}</b><small>${h(s.sector)} · ${h(s.date.slice(5))}</small></button>
   <span><b>${fmt(s.price)}</b><small class="${tone(s.change)}">${pc(s.change)}</small></span>
   <span>${plot(s.rows?.slice(-60), true) || t('單日', 'Snapshot')}</span><span class="${tone(s.r20)}">${pc(s.r20)}</span><span>${fmt(s.rsi, 1)}</span><span>${fmt(s.volumeRatio)}</span><span>${value(s, extra)}</span></div>`,
        )
        .join('') +
      (!found.length
        ? `<p>${t('沒有符合條件的標的，請切換篩選條件。', 'No matches. Try a different filter.')}</p>`
        : '')
    $('st-page').textContent = (found.length ? page + 1 : 0) + ' / ' + Math.ceil(found.length / 15)
    $('st-prev').disabled = !page
    $('st-next').disabled = (page + 1) * 15 >= found.length
    $('stocks-csv').disabled = !found.length
  }
  async function open(s) {
    if (!s.rows) {
      openDialog('TWSE', `<h2 id="dialog-title">${h(s.symbol)} ${h(s.label)}</h2>${describe(s)}`)
      return
    }
    let rows = s.rows
    if (history) {
      const title = '<h2 id="dialog-title">' + h(s.symbol) + ' ' + h(s.label) + '</h2>'
      const version = openDialog(s.market, title + '<p role="status">' +
        t('讀取完整日線…', 'Loading daily history…') + '</p>')
      try {
        rows = await history(s)
        if (rows?.at(-1)?.[0] !== s.date || rows.at(-1)[1] !== s.price)
          throw Error('Mismatched series')
      } catch {
        if (!isCurrent(version)) return
        openDialog(s.market, title + describe(s) + '<p role="alert">' +
          t('無法讀取相同版本的日線。請重試或重新整理頁面。', 'Matching history unavailable. Retry or reload the page.') +
          '</p>' + btn('retry-history', t('重試', 'Retry')))
        $('retry-history').onclick = () => open(s)
        return
      }
      if (!isCurrent(version)) return
    }
    const x = {
      ...s,
      bars: rows.map(([d, close, volume, open, high, low]) => ({
        time: Date.parse(d + 'T12:00Z') / 1000,
        close,
        volume,
        open,
        high,
        low,
      })),
      source: 'https://finance.yahoo.com/quote/' + encodeURIComponent(s.symbol) + '/history/',
    }
    showStock(x, core.has(s.symbol))
  }
  $('signals-grid').onclick = (e) => {
    const b = e.target.closest('button')
    if (!b) return
    if (b.dataset.open) return open(stockMap.get(b.dataset.open))
    const k = b.dataset.star
    holdings.has(k) ? holdings.delete(k) : holdings.add(k)
    try {
      localStorage.setItem('seren-stock-list', JSON.stringify([...holdings]))
    } catch {}
    if ($('signal-filter').value === 'watch') page = 0
    render()
  }
  for (const id of controls)
    $(id).oninput = () => {
      page = 0
      render()
    }
  $('sort-dir').onclick = () => {
    dir = -dir
    $('sort-dir').textContent = dir === 1 ? '↑' : '↓'
    page = 0
    render()
  }
  $('st-prev').onclick = () => {
    page--
    render()
    $('signals-summary').scrollIntoView()
  }
  $('st-next').onclick = () => {
    page++
    render()
    $('signals-summary').scrollIntoView()
  }
  $('stocks-csv').onclick = () => {
    const keys = [
      'symbol',
      'label',
      'date',
      'currency',
      'sector',
      'price',
      'change',
      'r5',
      'r20',
      'r60',
      'r120',
      'rel',
      'rsi',
      'volumeRatio',
      'ma20',
      'ma60',
      'ma200',
      'dd',
      'vol',
      'pe',
      'pb',
      'yield',
      'valuationDay',
      'month',
      'yoy',
      'mom',
      'quarter',
      'eps',
    ]
    csv('seren-equities', [keys, ...found.map((s) => keys.map((k) => s[k]))])
  }
  $('compare').onclick = () => {
    const picked = [...holdings].map((k) => stockMap.get(k)).filter(Boolean)
    openDialog(
      'WATCHLIST',
      `<h2 id="dialog-title">${t('我的自選', 'My watchlist')}</h2>` +
        (picked.length
          ? `<div class="lab-scroll"><table><thead><tr><th>${t('代號', 'Ticker')}</th><th>5D</th><th>20D</th><th>60D</th><th>RSI</th><th>${t('回撤', 'Drawdown')}</th><th>${t('波動', 'Volatility')}</th><th>PE</th><th>EPS</th></tr></thead><tbody>${picked.map((s) => `<tr><th>${h(s.symbol)}</th>${[pc(s.r5), pc(s.r20), pc(s.r60), fmt(s.rsi), pc(s.dd), pc(s.vol), fmt(s.pe), fmt(s.eps)].map((v) => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
          : t('點選個股旁的 ☆ 加入自選。', 'Use ☆ to add a stock.')),
    )
  }
  render()
}

const assetNames = {
  '^GSPC': 'S&P 500',
  '^IXIC': 'Nasdaq',
  '^TWII': t('加權指數', 'TAIEX'),
  '^VIX': 'VIX',
  'DX-Y.NYB': 'DXY',
  'BTC-USD': 'BTC',
  'ETH-USD': 'ETH',
  TLT: 'TLT',
  GLD: 'GLD',
  QQQ: 'QQQ',
  SOXX: 'SOXX',
  SPY: 'SPY',
}
export async function macro() {
  const opts = ['ev-type', 'ev-asset', 'ev-year', 'ev-n', 'corr-n'].map((id) => [id, $(id)?.value])
  const [m, { bars }] = await Promise.all([feed('macro'), feed('assets')])
  const series = (key, n = 0, f = (v) => v) =>
    Object.entries(m[key] || {})
      .sort()
      .map(([k, v]) => {
        const d = new Date(k + '-01T00:00:00Z')
        d.setUTCMonth(d.getUTCMonth() - n)
        const prev = m[key][d.toISOString().slice(0, 7)]
        return [k, v != null && prev != null ? f(v, prev) : null]
      })
      .filter((x) => Number.isFinite(x[1]))
  const panels = [
    [
      t('消費者物價年增率', 'CPI YoY'),
      series('CUUR0000SA0', 12, (a, b) => (a / b - 1) * 100),
      '%',
      'CUUR0000SA0',
    ],
    [t('失業率', 'Unemployment'), series('LNS14000000'), '%', 'LNS14000000'],
    [
      t('非農就業月變動', 'Payroll change'),
      series('CES0000000001', 1, (a, b) => a - b),
      'K',
      'CES0000000001',
    ],
    [
      t('平均時薪年增率', 'Hourly earnings YoY'),
      series('CES0500000003', 12, (a, b) => (a / b - 1) * 100),
      '%',
      'CES0500000003',
    ],
    [
      t('聯邦基金目標區間上限', 'Fed target upper bound'),
      Object.entries(m.rates || {})
        .sort()
        .map(([k, v]) => [k, v[1]]),
      '%',
      'rates',
    ],
    [t('美國十年期公債殖利率', 'US 10Y yield'), bars['^TNX']?.slice(-120) || [], '%', 'yield'],
  ]
  const el = $('panel-macro')
  el.innerHTML =
    head(
      'MACRO RESEARCH',
      t('總體經濟', 'Macro research'),
      t(
        '比較美國通膨、就業與利率，再用事件回測檢視不同資產的價格反應。',
        'Compare US prices, labour and rates, then examine returns around announcements.',
      ),
    ) +
    `<div id="lab-nav" class="lab-tools">${[t('經濟指標', 'Indicators'), t('事件回測', 'Event study'), t('相關係數', 'Correlations')].map((n, i) => btn('lab-view-' + i, n)).join('')}</div>
 <section id="indicators"><div class="macro-grid">${panels.map(([name, a, u, k], i) => (a.length > 1 ? `<button class="macro-item" data-metric="${i}"><small>${name}　↗</small><strong>${fmt(a.at(-1)[1], k === 'yield' ? 3 : 2)}${u}</strong>${plot(a)}<span>${a.at(-1)[0]} · ${k === 'rates' ? t('上次調整', 'Last change') : k === 'yield' ? t('收盤', 'Close') : t('統計期', 'Period')}</span></button>` : '')).join('')}</div><p class="lab-foot">${t('點擊指標查歷史數值與來源。統計期與公布日不同。BLS 使用最新修訂序列，跳過缺值。利率圖依歷次調整排列，各圖等距顯示可用觀測值。', 'Select an indicator for values and sources. Observation periods differ from release dates. Latest revised BLS series, missing months skipped. Charts space observations equally, including policy changes.')}</p></section>
 <section id="study-lab" hidden>
 <div class="lab-tools">${select('ev-type', t('事件', 'Event'), [
   ['cpi', 'CPI'],
   ['jobs', t('非農就業', 'Payrolls')],
   ['ppi', 'PPI'],
   ['fed', 'FOMC'],
 ])}
 ${select(
   'ev-asset',
   t('標的', 'Asset'),
   ['^IXIC', 'SOXX', 'QQQ', 'TLT', 'GLD', '^TWII'].filter((k) => bars[k]).map((k) => [k, assetNames[k]]),
 )}
 ${select(
   'ev-n',
   t('持有天數', 'Horizon'),
   [1, 3, 5, 10].map((n) => [n, n + 'D']),
 )}
 ${select('ev-year', t('年份', 'Year'), [
   ['all', t('全部年份', 'All years')],
   ...[...new Set([...m.schedule.map((x) => x[1].slice(0, 4)), ...m.fed.map((x) => x.slice(0, 4))])]
     .sort()
     .reverse()
     .map((y) => [y, y]),
 ])}
 ${btn('ev-csv', '↓ CSV')}</div><div id="study-out"></div>
 <details class="coverage-details"><summary>${t('回測方法與限制', 'Method and limitations')}</summary><p>${t('美東 08:30 公布的經濟指標採當日美股開盤，FOMC 和台股採下一個交易日開盤，計算至第 N 個交易日收盤。市場調整報酬為同一日期區間標的報酬減 S&P 500 報酬，單位為百分點。台股因時區與交易日不同，僅提供原始報酬。排除無足夠日線的事件。', 'For 08:30 ET releases use the US open that day. For FOMC and Taiwan use the next local opening. Measure to close N. Subtract S&P 500 over the same dates for US assets only. Exclude incomplete windows.')}</p><p>${t('價格未計股息、手續費及匯率。事件可能重疊，未做顯著性檢定。這是日期條件下的歷史統計，無法單獨識別因果。', 'No dividends, costs or FX effects. Windows may overlap. Descriptive, without significance tests or causal inference.')}</p>
 <a href="https://www.bls.gov/schedule/">BLS ↗</a> · <a href="https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm">FOMC ↗</a> · <a href="https://finance.yahoo.com/">Yahoo Finance ↗</a></details></section>
 <section id="correlation" hidden><div class="lab-tools">${
   select(
     'corr-n',
     t('共同樣本', 'Matched returns'),
     [60, 20, 120, 252].map((n) => [n, n + 'D']),
   ) + btn('corr-csv', '↓ CSV')
 }</div><div id="heat"></div></section>`
  for (const [id, value] of opts)
    if (value && [...$(id).options].some((x) => x.value === value)) $(id).value = value
  const views = ['indicators', 'study-lab', 'correlation']
  function view(i) {
    pref.view = i
    views.forEach((id, j) => {
      $(id).hidden = i !== j
      $('lab-view-' + j).setAttribute('aria-pressed', i === j)
    })
  }
  views.forEach((id, i) => ($('lab-view-' + i).onclick = () => view(i)))
  view(pref.view || 0)
  el.querySelectorAll('[data-metric]').forEach(
    (b) =>
      (b.onclick = () => {
        const [name, a, u, key] = panels[+b.dataset.metric]
        const url =
          key === 'rates'
            ? 'https://www.federalreserve.gov/monetarypolicy/openmarket.htm'
            : key === 'yield'
              ? 'https://finance.yahoo.com/quote/%5ETNX/history/'
              : 'https://data.bls.gov/timeseries/' + key
        const box = $('metric-table') || document.createElement('div')
        box.id = 'metric-table'
        $('indicators').append(box)
        box.innerHTML = `<div class="lab-tools"><h3>${name}</h3><a target="_blank" rel="noopener" href="${url}">${key} ↗</a>${btn('macro-csv', '↓ CSV') + btn('close-metric', '×')}</div><div class="lab-scroll"><table><tbody>${a
          .slice()
          .reverse()
          .map(([k, v]) => `<tr><th>${k}</th><td>${fmt(v, 3)}${u}</td></tr>`)
          .join('')}</tbody></table></div>`
        $('macro-csv').onclick = () =>
          csv(key, [['period', name + ' (' + u + ')'], ...a.map((r) => r.slice(0, 2))])
        $('close-metric').onclick = () => {
          box.remove()
          b.focus()
        }
        box.scrollIntoView({ block: 'center' })
      }),
  )
  function backtest() {
    const key = $('ev-type').value,
      sym = $('ev-asset').value,
      year = $('ev-year').value,
      n = +$('ev-n').value,
      tw = sym === '^TWII'
    const days = (
      key === 'fed'
        ? m.fed
        : m.schedule.filter(([s, v]) => s === key && v.includes('T08:30')).map((x) => date(x[1]))
    ).filter((d) => d <= new Date().toISOString().slice(0, 10) && (year === 'all' || d.startsWith(year)))
    const out = eventStudy(days, bars[sym], bars[tw ? sym : '^GSPC'], n, key === 'fed' || tw).reverse()
    const ret = out.map((x) => x.raw),
      diff = out.map((x) => x.abnormal),
      lo = Math.max(0.1, ...ret.map(Math.abs))
    $('study-out').innerHTML =
      facts([
        [t('有效事件', 'Events'), out.length + ' / ' + days.length],
        [t('平均報酬', 'Mean'), pc(avg(ret))],
        [t('上漲比例', 'Positive'), pc(avg(ret.map((v) => +(v > 0))) * 100 || (out.length ? 0 : null))],
        tw
          ? [t('最低報酬', 'Minimum'), pc(Math.min(...ret))]
          : [t('市場調整後', 'vs S&P 500'), pc(avg(diff), ' pp')],
      ]) +
      `<p class="lab-foot">${t('從公布後第一個完整交易日開盤起算。美股基準為 S&P 500，台股僅顯示原始報酬。', 'First full open after release. S&P 500 benchmark for US instruments only.')}</p><div class="lab-scroll"><table><thead><tr>${[t('事件日（美東）', 'Event (ET)'), t('進場', 'Open'), t('收盤', 'Close'), t('報酬', 'Return'), ...(tw ? [] : ['S&P 500', t('差距', 'Spread')])].map((v) => '<th>' + v + '</th>').join('')}</tr></thead><tbody>${out.map((x) => `<tr><th>${x.day}</th><td>${x.start}</td><td>${x.end}</td><td class="${tone(x.raw)}"><i class="move" style="width:${(Math.abs(x.raw) / lo) * 50}px"></i>${pc(x.raw)}</td>${tw ? '' : `<td>${pc(x.base)}</td><td>${pc(x.abnormal, ' pp')}</td>`}</tr>`).join('')}</tbody></table></div>`
    $('ev-csv').disabled = !out.length
    $('ev-csv').onclick = () =>
      csv('study-' + key + '-' + sym + '-' + n, [
        ['eventET', 'start', 'end', 'returnPct', 'sp500Pct', 'differencePP'],
        ...out.map((x) => [x.day, x.start, x.end, x.raw, tw ? null : x.base, tw ? null : x.abnormal]),
      ])
  }
  $('study-lab').onchange = backtest
  backtest()
  const keys = ['^GSPC', '^IXIC', '^TWII', 'TLT', 'GLD', 'DX-Y.NYB', 'BTC-USD', 'ETH-USD'].filter(
    (k) => bars[k],
  )
  const maps = keys.map((k) => returns(bars[k]))
  function heat() {
    const n = +$('corr-n').value,
      matrix = maps.map((a) => maps.map((b) => corr(a, b, n)))
    $('heat').innerHTML =
      `<p class="lab-foot">${t('日報酬皮爾森相關係數（Pearson correlation）。每對資產依相同起訖日期配對，點格子查看實際期間。不同市場收盤時間仍有落差。', 'Pearson correlation of paired daily returns with identical start and end dates. Select a cell for the exact sample. Market close times differ.')}</p><div class="lab-scroll"><table class="heatmap"><thead><tr><th></th>${keys.map((k) => '<th>' + assetNames[k] + '</th>').join('')}</tr></thead><tbody>${matrix.map((row, i) => `<tr><th>${assetNames[keys[i]]}</th>${row.map(({ r }, j) => `<td><button data-pair="${i},${j}" style="background:rgba(${r < 0 ? '198,105,70' : '89,145,209'},${i === j ? 0.12 : Math.abs(r) * 0.68 + 0.04})">${fmt(r)}</button></td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="lab-foot">−1　${t('橙色負相關', 'Orange · negative')}　/　0　/　+1　${t('藍色正相關', 'Blue · positive')}</p><p id="pair-info" aria-live="polite"></p>`
    $('heat')
      .querySelectorAll('[data-pair]')
      .forEach(
        (b) =>
          (b.onclick = () => {
            const [i, j] = b.dataset.pair.split(','),
              p = matrix[i][j]
            $('pair-info').textContent =
              assetNames[keys[i]] +
              ' × ' +
              assetNames[keys[j]] +
              '　r = ' +
              fmt(p.r, 3) +
              ' · n = ' +
              p.n +
              ' · ' +
              (p.from || '—') +
              ' — ' +
              (p.to || '—')
          }),
      )
    $('heat').querySelector('[data-pair="0,1"]')?.click()
    $('corr-csv').onclick = () =>
      csv('correlation-' + n, [
        ['a', 'b', 'r', 'n', 'from', 'to'],
        ...matrix.flatMap((row, i) => row.map((x, j) => [keys[i], keys[j], x.r, x.n, x.from, x.to])),
      ])
  }
  $('corr-n').onchange = heat
  heat()
}
export async function bitcoin(data) {
  const [a, m] = await Promise.all([feed('assets').catch(() => ({})), feed('macro').catch(() => ({}))])
  const price = a.bars?.['BTC-USD'] || [],
    fear = m.sentiment || [],
    hash = (data.hashrate?.hashrates || []).map((x) => [
      date(new Date(x.timestamp * 1000).toISOString()),
      x.avgHashrate / 1e18,
    ])
  const grid = $('bitcoin-grid')
  grid.className = 'bitcoin-lab'
  const f = data.fees || {},
    d = data.difficulty || {}
  grid.innerHTML = `<div class="lab-two"><article><small>BTC / USD</small><h2>$${fmt(data.price?.USD ?? price.at(-1)?.[1])}</h2><p>${data.price?.time ? time(new Date(data.price.time * 1000)) : price.length ? t('日線收盤 ', 'Daily close ') + h(price.at(-1)[0]) : t('未取得現價', 'Price unavailable')}</p>
 <div class="lab-tools">${[7, 30, 90, 365].map((n) => btn('btc-' + n, n + 'D')).join('')}</div><div id="btc-path"></div></article>
 <article><small>FEAR &amp; GREED</small><h2>${h(data.sentiment?.value || fear.at(-1)?.[1] || '—')} <small>/ 100</small></h2><p>${h(data.sentiment?.value_classification || fear.at(-1)?.[0] || '—')} · <a href="https://alternative.me/crypto/fear-and-greed-index/">Alternative.me ↗</a></p>${fear.length ? chart(fear) : ''}<p>${t('情緒指數描述市場狀態。各線使用獨立刻度，虛線為區間起點。', 'Sentiment describes market conditions. Charts use independent scales and dotted starting levels.')}</p></article></div>
 <div class="lab-two"><article><small>NETWORK</small><h3>${t('網路算力', 'Hash rate')} · ${fmt(data.hashrate?.currentHashrate / 1e18)} EH/s</h3>${hash.length ? chart(hash) : ''}</article><article><small>BLOCK SPACE</small><h3>${t('交易費率與難度', 'Fees and difficulty')}</h3>${facts(
   [
     [t('優先', 'Priority'), fmt(f.fastestFee) + ' sat/vB'],
     ['30 min', fmt(f.halfHourFee) + ' sat/vB'],
     ['60 min', fmt(f.hourFee) + ' sat/vB'],
     [t('難度預估變動', 'Est. change'), pc(d.difficultyChange)],
     [t('目前難度', 'Difficulty'), fmt(data.hashrate?.currentDifficulty / 1e12) + ' T'],
     [t('剩餘區塊', 'Blocks left'), fmt(d.remainingBlocks)],
   ],
 )}</article></div>`
  function draw(n) {
    pref.btc = n
    const z = price.slice(-n - 1)
    for (const v of [7, 30, 90, 365]) $('btc-' + v).setAttribute('aria-pressed', n === v)
    $('btc-path').innerHTML =
      z.length > 1
        ? chart(z, ' USD') +
          `<p>${t('完整日線區間報酬', 'Completed daily return')}　${pc((z.at(-1)[1] / z[0][1] - 1) * 100)} · ${h(a.fallback?.['BTC-USD'] || 'Yahoo Finance')}</p>`
        : '—'
  }
  for (const n of [7, 30, 90, 365]) $('btc-' + n).onclick = () => draw(n)
  draw(pref.btc || 30)
  $('bitcoin-status').textContent =
    (data.pending
      ? t('正在更新鏈上資料', 'Updating network data')
      : data.fetchedAt
        ? time(data.fetchedAt)
        : t('即時服務暫時無法取得', 'Live service unavailable')) +
    ' · mempool.space / Alternative.me ' +
    (data.stale ? t('歷史快照', 'Cached') : '') +
    ' ' +
    (data.failed || []).join(' · ')
}
export function addMacro() {
  const b = document.createElement('button')
  b.dataset.tab = 'macro'
  b.id = 'tab-macro'
  b.textContent = t('總經分析', 'Macro')
  b.role = 'tab'
  b.tabIndex = -1
  b.setAttribute('aria-controls', 'panel-macro')
  b.setAttribute('aria-selected', false)
  $('tab-bitcoin').after(b)
  $('panel-bitcoin').insertAdjacentHTML(
    'afterend',
    '<section id="panel-macro" role="tabpanel" aria-labelledby="tab-macro" hidden></section>',
  )
  $('panel-bitcoin')
    .querySelector('h2')
    .insertAdjacentHTML('beforebegin', '<small class="lab-eyebrow">BITCOIN / NETWORK</small>')
  $('panel-options').querySelector('h2').textContent = t('臺指選擇權', 'TAIEX options')
  $('panel-options').querySelector('.desk-top p:last-child').textContent = t(
    '從市場部位與買賣價差，回到一口合約的損益。',
    'From market positioning and spreads to the payoff of one contract.',
  )
  $('panel-signals').querySelector('h2').textContent = t('個股訊號', 'Stock signals')
  $('panel-signals').querySelector('.panel-heading p').textContent = t(
    '正在整理台美股日線與財報…',
    'Loading TW and US stocks…',
  )
}
export function refresh(fn) {
  let last = Date.now()
  function check() {
    if (document.hidden || Date.now() - last < 15 * 60 * 1000 || document.querySelector('dialog[open]'))
      return
    last = Date.now()
    invalidate()
    fn()
  }
  setInterval(check, 60000)
  document.addEventListener('visibilitychange', check)
}

export function txo(data, pcr) {
  const { day, chain } = data
  const dayText = day.slice(0, 4) + '/' + day.slice(4, 6) + '/' + day.slice(6)
  const rows = Object.values(chain).flat()
  const total = rows.length * 2
  const liquid = rows.reduce((a, r) => a + [1, 7].filter((i) => r[i] > 0 && r[i + 1] >= r[i]).length, 0)
  const latest = pcr.at(-1)
  const nav = document.querySelector('.desk-nav')
  nav.lastElementChild.textContent = t('選擇權鏈', 'Option chain')
  const box = $('txo-glance') || document.createElement('div')
  box.id = 'txo-glance'
  nav.after(box)
  box.innerHTML = `<div class="option-tape">${[3, 6]
    .map(
      (i) =>
        `<a href="#positioning"><small>${i === 3 ? t('成交量賣買比', 'Volume P/C') : t('未平倉賣買比', 'Open interest P/C')}</small><strong>${fmt(latest[i])}%</strong>${plot(
          pcr.map((v) => [v[0], v[i]]),
          true,
        )}</a>`,
    )
    .join(
      '',
    )}<a href="#surface"><small>${t('到期別 / 契約', 'Expiries / contracts')}</small><strong>${Object.keys(chain).length} / ${fmt(total)}</strong><span>${h(dayText)}</span></a><a href="#surface"><small>${t('雙邊報價比例', 'Two-sided quotes')}</small><strong>${fmt((liquid / total) * 100)}%</strong><span>${fmt(liquid)} / ${fmt(total)}</span></a></div><p class="lab-foot">TAIFEX · ${t('買賣權比', 'P/C')} ${h(latest[0])} · ${t('一般盤', 'Regular session')} ${h(dayText)} · ${t('下方委託區使用模擬行情', 'Order practice uses simulated quotes')}</p>`
  $('positioning').querySelector('.chip').textContent = latest[0]
  $('positioning').querySelector('p').textContent =
    pcr[0][0] +
    ' — ' +
    latest[0] +
    ' · ' +
    t('拖曳日期對照成交與未平倉部位。', 'Move the slider to compare volume and open interest.')
  $('download-pcr').textContent = '↓ CSV'
  $('surface').querySelector('.chip').textContent = dayText + ' · ' + t('一般盤', 'Day')
  $('surface').querySelector('p').textContent = t(
    '期交所一般盤收盤截面。包含當日到期與無成交契約，無雙邊報價時不試算價差。',
    'TAIFEX regular-session snapshot. Includes expiries on the day and inactive contracts. Both sides are required for a spread.',
  )
  const ps = $('surface').querySelectorAll('details p')
  ps[0].textContent = t(
    '相對價差為賣買價差除以報價中點。成交價與最後報價可能來自不同時間。',
    'Relative spread is ask minus bid divided by midpoint. The last trade and quotes may not be synchronous.',
  )
  ps[1].textContent = t(
    '價格單位為點，數量單位為口。W、F 為週契約，六位數字為月契約。無交易及無報價欄位以破折號呈現。',
    'Quotes in points, quantities in contracts. W and F identify weekly series. Six digits identify standard months.',
  )
}
export function chainRank(data, i) {
  const rows = data
    .map((x) => [x[0], x[7]])
    .filter((x) => x[1] > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
  const box = $('strike-rank') || document.createElement('div')
  box.id = 'strike-rank'
  $('chain-info').after(box)
  box.innerHTML = rows.length
    ? `<small>${t('未平倉量前五名', 'Top open interest')} · ${i === 1 ? 'CALL' : 'PUT'}</small>` +
      rows
        .map(
          ([k, oi]) =>
            `<button data-k="${h(k)}"><b>${fmt(k)}</b><i style="width:${(oi / rows[0][1]) * 100}%"></i><span>${fmt(oi)} ${t('口', 'contracts')}</span></button>`,
        )
        .join('')
    : ''
  box.querySelectorAll('button').forEach(
    (b) =>
      (b.onclick = () => {
        $('strike').value = b.dataset.k
        $('strike').dispatchEvent(new Event('input'))
      }),
  )
}
