// Keep the reporting periods, check time and visitor's connection separate.
const en = typeof document !== 'undefined' && document.documentElement.lang.startsWith('en')
const t = (zh, us) => (en ? us : zh)
const rows = [
  ['twd', 'TWSE', '上市收盤價', 'Closing prices', 5],
  ['pe', 'TWSE', '每日估值', 'Valuations', 5],
  ['rev', 'TWSE', '月營收', 'Monthly revenue', 76],
  ['eps', 'TWSE', '累計每股盈餘', 'Cumulative EPS', 185],
  ['reports', 'TWSE', '財報公告篩選 · 出表日', 'Results · bulletin date', 5],
  ['calls', 'TDCC', '法說會 · 收錄至', 'Conferences · through', 2],
  ['tw', 'Yahoo Finance', '台股歷史日線', 'Taiwan stocks', 5],
  ['us', 'Yahoo Finance', '美股歷史日線', 'US stocks', 5],
  ['assets', 'Yahoo Finance', '跨資產日線', 'Cross-asset history', 4],
  ['txo', 'TAIFEX', '臺指選擇權鏈', 'TXO chain', 5],
  ['pcr', 'TAIFEX', '賣買權比', 'Put / call', 5],
  ['sentiment', 'Alternative.me', '比特幣恐懼與貪婪', 'Fear & Greed', 2],
  ['ff', 'Forex Factory', '市場預期 · 收錄至', 'Forecasts · through', 7],
  ['schedule', 'BLS', '美國公布時程 · 收錄至', 'Release calendar · through', 18],
  ['actuals', 'BLS', '初報存檔完整性', 'Release archive coverage', 42],
  ['CUSR0000SA0', 'BLS', '消費者物價 · 季調', 'CPI · adjusted', 76],
  ['CUUR0000SA0', 'BLS', '消費者物價 · 原始', 'CPI · unadjusted', 76],
  ['LNS14000000', 'BLS', '失業率', 'Unemployment', 76],
  ['CES0000000001', 'BLS', '非農就業', 'Payrolls', 76],
  ['CES0500000003', 'BLS', '平均時薪', 'Hourly earnings', 76],
  ['fed', 'Federal Reserve', '政策聲明', 'Policy statements', 75],
  ['rates', 'Federal Reserve', '政策利率 · 上次調整', 'Target rate · last change', null],
]
const names = Object.fromEntries(rows.map(([k, provider, zh, us]) => [k, t(zh, us)]))
const endpoints = {
  calendar: t('財經日曆', 'Calendar'),
  earnings: t('美股財報', 'Earnings'),
  markets: t('市場指數', 'Market indices'),
  bitcoin: t('比特幣', 'Bitcoin'),
  stock: t('個股補充資料', 'Company details'),
}
const labels = {
  ok: t('正常', 'OK'),
  partial: t('部分缺漏', 'Partial'),
  failed: t('檢查失敗', 'Failed'),
  late: t('資料偏舊', 'Aged'),
  unknown: t('尚未確認', 'Unverified'),
  cached: t('使用快照', 'Cached'),
}
const esc = (v) =>
  String(v ?? '—')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const time = (v) =>
  Number.isFinite(Date.parse(v))
    ? new Date(v).toLocaleString('sv-SE', { timeZone: 'Asia/Taipei' }).slice(0, 16)
    : '—'
const tag = (s) => '<span class="dh-pill" data-level="' + s + '">' + esc(labels[s]) + '</span>'

export function assessment(entry, days, now = Date.now()) {
  if (!entry || !['ok', 'partial', 'failed'].includes(entry.status)) return 'unknown'
  if (entry.status !== 'ok') return entry.status
  if (!Number.isFinite(Date.parse(entry.success)) || !entry.count) return 'unknown'
  const day = entry.observed?.replace(/ Q([1-4])$/, (_, q) => '-' + String(+q * 3).padStart(2, '0'))
  const stamp = Date.parse(day?.length === 7 ? day + '-01' : day)
  if (!Number.isFinite(stamp)) return 'unknown'
  return days != null && Math.floor((now + 8 * 3600000 - stamp) / 86400000) > days ? 'late' : 'ok'
}
// The longest scheduled interval is 11h. Allow an extra two hours for queued jobs.
export const overdue = (v, now = Date.now()) =>
  !Number.isFinite(Date.parse(v)) || now - Date.parse(v) > 13 * 3600000

let root,
  snapshot,
  offline = false,
  onlyAlerts = false,
  reading = false
const live = new Map(),
  fileErrors = new Set()
export function connection(path, data) {
  const key = path.split('?')[0]
  if (!endpoints[key]) return
  const bad = (data?.feeds || []).filter((f) => !f.ok || f.retained).length + (data?.failed?.length || 0)
  const status = !data
    ? 'failed'
    : data.stale || (data.feeds?.some((f) => f.retained) && !data.feeds.some((f) => !f.ok && !f.retained))
      ? 'cached'
      : bad
        ? 'partial'
        : 'ok'
  live.set(key, { status, bad, at: new Date().toISOString() })
  paint()
}
function paint() {
  if (!root) return
  const list = rows.map(([key, provider, zh, us, days]) => {
    const record = snapshot?.sources?.[key]
    return { key, provider, record, status: assessment(record, days) }
  })
  const issues = list.filter((x) => x.status !== 'ok').length
  const connections = [...live.values()].filter((v) => v.status !== 'ok').length + fileErrors.size
  const late = snapshot && overdue(snapshot.checked)
  const status = offline
    ? t('監控中斷', 'Monitor unavailable')
    : !snapshot
      ? t('讀取中', 'Loading')
      : late
        ? t('排程延遲', 'Check overdue')
        : issues
          ? t(issues + ' 組待確認', issues + ' to review')
          : t('排程資料正常', 'Checks passed')
  const summary = root.querySelector('#dh-brief')
  summary.dataset.level =
    offline || late ? 'failed' : !snapshot ? 'unknown' : issues || connections ? 'partial' : 'ok'
  summary.textContent =
    status + (connections ? t(' · 查詢異常 ' + connections, ' · Query issues ' + connections) : '')
  root.querySelector('#dh-time').textContent = snapshot ? time(snapshot.checked) + ' UTC+8' : ''
  root.querySelector('#dh-info').textContent = offline
    ? t(
        '無法讀取最新報告。請稍後重試，保留的紀錄可能已過期。',
        'Cannot read the latest report. Saved records may be outdated.',
      )
    : !snapshot
      ? ''
      : late
        ? t(
            '超過 13 小時未收到新報告，下方為上一次結果。',
            'No new report for over 13 hours. Last known results below.',
          )
        : t('排程檢查通過 ', 'Checks passed ') +
          (list.length - issues) +
          ' / ' +
          list.length +
          ' · ' +
          (snapshot.runner === 'actions' ? 'GitHub Actions' : t('手動檢查', 'Manual check'))
  root.querySelector('#dh-only').setAttribute('aria-pressed', onlyAlerts)
  root.querySelector('#dh-sources').innerHTML =
    list
      .filter((x) => !onlyAlerts || x.status !== 'ok')
      .sort((a, b) => Number(a.status === 'ok') - Number(b.status === 'ok'))
      .map(({ key, provider, status, record: r }) => {
        const missing = r?.missing || []
        const note = missing.length
          ? t('未更新 ', 'Missing ') +
            missing.length +
            ' · ' +
            missing
              .slice(0, 6)
              .map(
                (k) =>
                  (k === 'CL=F'
                    ? t('原油期貨', 'Crude oil futures')
                    : k === 'GC=F'
                      ? t('黃金期貨', 'Gold futures')
                      : k) + (r?.lastDates?.[k] ? ' (' + r.lastDates[k] + ')' : ''),
              )
              .join(' · ') +
            (missing.length > 6 ? '…' : '')
          : status === 'failed'
            ? t('連續失敗 ', 'Consecutive failures ') +
              (r?.failures || 1) +
              t(' 次，保留前次資料', ' · prior data retained')
            : ''
        return (
          '<div class="dh-source"><div><b>' +
          esc(names[key]) +
          '</b><small>' +
          esc(r?.via?.length ? r.via.join(' · ') : provider) +
          '</small></div>' +
          tag(status) +
          '<div><small>' +
          t('資料日期', 'Data period') +
          '</small>' +
          esc(r?.observed) +
          '</div><div><small>' +
          t('筆數', 'Count') +
          '</small>' +
          esc(r?.count) +
          '</div><div><small>' +
          t('最近完整通過', 'Last complete check') +
          '</small>' +
          time(r?.complete) +
          '</div>' +
          (note ? '<small class="dh-note">' + esc(note) + '</small>' : '') +
          '</div>'
        )
      })
      .join('') || '<p>' + t('排程資料沒有待確認項目。', 'No flagged datasets.') + '</p>'
  root.querySelector('#dh-live').innerHTML =
    [...live]
      .map(
        ([k, v]) =>
          '<div>' + esc(endpoints[k]) + tag(v.status) + '<small>' + time(v.at).slice(11) + '</small></div>',
      )
      .join('') +
      [...fileErrors].map((k) => '<div>' + esc(k) + '.json' + tag('failed') + '</div>').join('') || '—'
}
export async function refreshHealth() {
  if (reading || !root) return
  reading = true
  root.querySelector('#dh-retry').disabled = true
  try {
    const res = await fetch('/assets/finance/health.json', {
      cache: 'no-store',
      signal: AbortSignal.timeout(15000),
    })
    if (!res.ok) throw Error()
    const data = await res.json()
    if (
      !data?.sources ||
      !Number.isFinite(Date.parse(data.checked)) ||
      Date.parse(data.checked) < Date.parse(snapshot?.checked)
    )
      throw Error()
    snapshot = data
    offline = false
  } catch {
    offline = true
  } finally {
    reading = false
    root.querySelector('#dh-retry').disabled = false
    paint()
  }
}
export function healthPanel() {
  root = document.createElement('details')
  root.id = 'data-health'
  root.className = 'shell'
  root.innerHTML =
    '<summary><span class="dh-title">' +
    t('資料健康監控', 'Data health') +
    '</span><span id="dh-brief" aria-live="polite"></span><small id="dh-time"></small><i aria-hidden="true">⌄</i></summary>' +
    '<div class="dh-body"><div class="dh-tools"><b id="dh-info"></b><button type="button" id="dh-only">' +
    t('只看異常', 'Issues only') +
    '</button><button type="button" id="dh-retry">' +
    t('重讀報告', 'Reload report') +
    '</button></div>' +
    '<p>' +
    t(
      '台北時間每日 06:40、17:40、22:40 排程檢查。重讀報告只查詢已發布的結果。',
      'Scheduled at 06:40, 17:40 and 22:40 Taipei time. Reload reads the published report.',
    ) +
    '</p>' +
    '<h3>' +
    t('本次瀏覽的查詢', 'Requests this visit') +
    '</h3><div id="dh-live"></div><h3>' +
    t('排程資料', 'Scheduled datasets') +
    '</h3><div id="dh-sources"></div>' +
    '<p>' +
    t(
      '初報依已知時程檢查存檔完整性。資料日期為各組最新一期，個別標的可能不同。日線以標的數計，公告以事件數計。交易日資料超過 5 個日曆日、月資料超過 76 日才提醒。政策利率依實際調整日顯示。',
      'Release coverage uses the saved schedule. Dates show the latest period in each group. Counts refer to instruments, events or observations. Trading data is flagged after 5 calendar days, monthly series after 76 days. Rates use the last change date.',
    ) +
    '</p></div>'
  document.getElementById('market-strip').after(root)
  root.querySelector('#dh-retry').onclick = refreshHealth
  root.querySelector('#dh-only').onclick = () => {
    onlyAlerts = !onlyAlerts
    paint()
  }
  window.addEventListener('finance-file', ({ detail: { key, ok } }) => {
    if (ok) fileErrors.delete(key)
    else fileErrors.add(key)
    paint()
  })
  if (location.hash === '#data-health') {
    root.open = true
    requestAnimationFrame(() => root.scrollIntoView())
  }
  root.ontoggle = paint
  paint()
  refreshHealth()
  setInterval(() => {
    if (!document.hidden) paint()
  }, 60000)
}
