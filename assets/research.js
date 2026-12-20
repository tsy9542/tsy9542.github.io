import { enrich, seriesOf } from './releases.js?v=dec20'
const en = document.documentElement.lang.startsWith('en')
const t = (zh, english) => (en ? english : zh)
const $ = (s) => document.querySelector(s)
const fmt = (n, d = 2) => n.toLocaleString('en-US', { maximumFractionDigits: d })
const signed = (n) => (n > 0 ? '+' : '') + fmt(n)
const tzone = (m) => (m.symbol === '^TWII' ? 'Asia/Taipei' : 'America/New_York')
const marketName = (m) =>
  en
    ? { '^TWII': 'TAIEX', '^TNX': 'US 10Y yield', 'DX-Y.NYB': 'US Dollar Index' }[m.symbol] || m.label
    : m.label
const themeNames = [
  t('全部主題', 'All topics'),
  t('物價與通膨', 'Prices'),
  t('就業與薪資', 'Labour'),
  t('央行與利率', 'Monetary policy'),
  t('景氣與生產', 'Activity'),
  t('消費與信心', 'Demand'),
  t('貿易與資金', 'Trade & finance'),
  t('公司財報', 'Earnings'),
  t('其他', 'Other'),
]
function topic(e) {
  const s = e.title + ' ' + (e.original || '')
  if (['earnings','call','report'].includes(e.kind)) return 7
  if (e.meeting || /FOMC|利率|聯準會|monetary|interest rate|Fed Chair/i.test(s)) return 3
  if (/CPI|PPI|物價|通膨|inflation|price index|PCE/i.test(s)) return 1
  if (/就業|勞動|失業|薪資|時薪|job|employment|payroll|wage|labor|earnings|JOLTS/i.test(s)) return 2
  if (/消費|零售|餐飲|信心|retail|sentiment|confidence/i.test(s)) return 5
  if (/訂單|貿易|進出口|外匯|收支|存款|放款|證券|貨幣|trade|balance|money|credit/i.test(s)) return 6
  if (/景氣|工業|製造|GDP|生產|國民所得|經濟成長|PMI|productivity|manufactur/i.test(s)) return 4
  return 8
}
const units = {
  eps:t('每股盈餘','EPS'),diluted:t('稀釋每股盈餘','Diluted EPS'),
  mom: t('季調月增率', 'MoM, adjusted'),
  yoy: t('年增率', 'YoY'),
  usd: t('美元計價年增率', 'YoY in USD'),
}
const label = (e) => {
  if (en) return e.original || e.title
  if (e.id.startsWith('tw-stat-149-')) return '勞動力統計與失業率'
  if (e.region !== 'KRW') return e.title
  const months =
    'January February March April May June July August September October November December'.split(' ')
  return e.title
    .replace(/([A-Za-z]+) (20\d{2})/g, (s, m, y) =>
      months.includes(m) ? y + ' 年 ' + (months.indexOf(m) + 1) + ' 月' : s,
    )
    .replace('(preliminary)', '初值')
}
const quote = (m, a, b) =>
  m.symbol === '^TNX' ? signed((b - a) * 100) + ' bp' : signed((b / a - 1) * 100) + '%'
const values = (m) =>
  m.bars
    .filter((b) => Number.isFinite(b.close) && b.close > 0 && Number.isFinite(b.time))
    .sort((a, b) => a.time - b.time)
function curve(bars, id, large = false) {
  if (bars.length < 2) return ''
  const a = bars.map((b) => b.close),
    lo = Math.min(...a),
    hi = Math.max(...a)
  const w = large ? 560 : 148,
    h = large ? 140 : 38
  const x = (i) => 3 + ((w - 6) * i) / (a.length - 1),
    y = (n) => (hi === lo ? h / 2 : 4 + ((h - 8) * (hi - n)) / (hi - lo))
  const points = a.map((n, i) => x(i) + ',' + y(n)).join(' ')
  return (
    '<svg class="price-path" viewBox="0 0 ' +
    w +
    ' ' +
    h +
    '" aria-hidden="true"><defs><linearGradient x2="0" y2="1" id="shade' +
    id +
    '"><stop stop-color="currentColor" stop-opacity=".24"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><polygon points="3,' +
    h +
    ' ' +
    points +
    ' ' +
    (w - 3) +
    ',' +
    h +
    '" fill="url(#shade' +
    id +
    ')"/><path d="M3 ' +
    y(a[0]) +
    ' H' +
    w +
    '" stroke="currentColor" opacity=".4" stroke-dasharray="2 4"/><polyline points="' +
    points +
    '" stroke="currentColor" fill="none" stroke-width="1.6" stroke-linejoin="round"/><circle cx="' +
    (w - 3) +
    '" cy="' +
    y(a.at(-1)) +
    '" r="2.7" fill="currentColor"/></svg>'
  )
}
function surprise(e) {
  const parse = (v) =>
    String(v ?? '')
      .trim()
      .match(/^([+-]?\d+(?:\.\d+)?)(%|K|M|B)?$/)
  const a = parse(e.actual),
    f = parse(e.forecast)
  if (!a || !f || a[2] !== f[2]) return ''
  return signed(+a[1] - f[1]) + (a[2] === '%' ? t(' 個百分點', ' pp') : a[2] || '')
}
export function research({
  state,
  escape: h,
  safeURL,
  dateKey,
  dayDate,
  addDays,
  calendarRange,
  renderCalendar,
  loadCalendarPeriod,
  eventDay,
  eventTime,
  regionLabel,
  showEvent,
  showEarningsDay,
  earningsCompany,
  openDialog,
  download,
}) {
  let markets = [],
    selected = '',
    period = '',
    results = [],
    q = '',
    category = 0,
    high = false,
    ready = false
  const region = (e) => regionLabel(e.region)
  const names = {
    台灣統計資訊網: 'Taiwan Statistics',
    韓國央行: 'Bank of Korea',
    美國勞工統計局: 'BLS',
    '美國／日本當週事件': 'US / Japan weekly',
    'BLS 官方時程': 'BLS schedule',
    台灣官方財經時程: 'Taiwan calendar',
    韓國央行時程: 'BOK calendar',
  }
  const feedName = (s) =>
    en ? names[s] || Object.entries(names).find(([k]) => s?.startsWith(k))?.[1] || s : s
  const link = (url, name) =>
    '<a href="' + safeURL(url) + '" target="_blank" rel="noopener noreferrer">' + h(name) + ' ↗</a>'
  const local = (e) => (e.date ? eventTime(e) : e.meeting ? t('當地日期', 'Local date') : eventTime(e))
  const status = (e) =>
    e.actual != null
      ? t('有公布值', 'Reported')
      : e.date
        ? Date.parse(e.date) > Date.now()
          ? t('預定', 'Scheduled')
          : t('未收錄數值', 'No reading')
        : t('時間未定', 'Time TBA')
  const text = (e) =>
    [
      e.title,
      e.original,
      region(e),
      e.source,
      themeNames[topic(e)],
      seriesOf(e),
      e.kind === 'earnings' ? earningsCompany(e).label : '',
    ]
      .join(' ')
      .toLowerCase()
  function match(e) {
    return (
      (!high || e.impact === 'High') && (!category || topic(e) === category) && (!q || text(e).includes(q))
    )
  }

  const filters = $('.calendar-filters')
  const tools = document.createElement('div')
  tools.className = 'study-tools'
  filters.before(tools)
  tools.innerHTML =
    '<label class="study-search"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg><input type="search" id="study-query" aria-label="' +
    t('搜尋期間內的事件或公司', 'Search this period') +
    '" placeholder="' +
    t('搜尋事件、公司或代號', 'Events, companies, tickers') +
    '"></label><select id="study-topic" aria-label="' +
    t('主題', 'Topic') +
    '">' +
    themeNames.map((v, i) => '<option value="' + i + '">' + v + '</option>').join('') +
    '</select><button id="study-high" aria-pressed="false"><i></i>' +
    t('只看重要', 'High only') +
    '</button><button id="study-more" aria-expanded="false" aria-controls="study-filters">' +
    t('篩選', 'Filters') +
    ' <span>＋</span></button><button id="study-reset">' +
    t('重設', 'Reset') +
    '</button><button id="study-csv" aria-label="' +
    t('匯出篩選結果 CSV', 'Export results as CSV') +
    '">↓ CSV</button>'
  filters.id = 'study-filters'
  filters.hidden = true
  const kinds=$('#calendar-kind')
  kinds.add(new Option(t('台股法說會','TW conferences'),'call'))
  kinds.add(new Option(t('台股財報','TW results'),'report'))
  kinds.options[2].text=t('美股財報','US earnings')
  const zone = $('#calendar-zone')
  zone.add(new Option(t('東京 UTC+9', 'Tokyo UTC+9'), 'Asia/Tokyo'))
  zone.add(new Option(t('首爾 UTC+9', 'Seoul UTC+9'), 'Asia/Seoul'))
  const summary = document.createElement('div')
  summary.className = 'study-note'
  $('#calendar-status').before(summary)
  const openSources = document.createElement('button')
  openSources.className = 'open-sources'
  openSources.textContent = t('資料範圍', 'Coverage') + ' ↓'
  $('#calendar-status').after(openSources)
  openSources.onclick = () => {
    source.open = true
    source.querySelector('summary').focus()
    source.scrollIntoView({ block: 'center' })
  }
  const review = document.createElement('button')
  review.id = 'review-releases'
  review.textContent = t('公布值回顧', 'Release archive') + ' ↗'
  $('#study-high').after(review)
  review.onclick = () => {
    const records = state.economic.filter((e) => e.actual != null).sort((a, b) => b.day.localeCompare(a.day))
    openDialog(
      'RELEASE ARCHIVE',
      '<h2 id="dialog-title">' +
        t('公布值回顧', 'Release archive') +
        '</h2><p>' +
        t(
          '跨期間查看已收錄的實際數據。點選一筆，對照前值、修正與市場表現。',
          'Selected readings across all dates. Select a release for revisions and returns.',
        ) +
        '</p><div class="review-list">' +
        records
          .map(
            (e) =>
              '<button data-history="' +
              h(e.id) +
              '"><small>' +
              h(eventDay(e)) +
              ' · ' +
              h(region(e)) +
              '</small><span>' +
              h(label(e)) +
              ' ' +
              h(units[e.unit] || '') +
              '</span><strong>' +
              h(e.actual) +
              ' ›</strong></button>',
          )
          .join('') +
        '</div>',
    )
  }
  const examples = $('.research-prompts')
  examples.className = 'field-notes'
  examples.innerHTML =
    '<span>FIELD NOTES</span><button id="jobs-case">' +
    t('非農就業與預期差多少？', 'How far did payrolls miss expectations?') +
    ' ↗</button><button id="industry-case">' +
    t('工業生產為何有兩個前值？', 'Why are there two prior readings?') +
    ' ↗</button>'
  $('#jobs-case').onclick = () => showEvent(state.economic.findLast(e=>e.series==='jobs' && e.actual!=null && e.forecast!=null) || state.economic.findLast(e=>e.series==='jobs'&&e.actual!=null))
  $('#industry-case').onclick = () =>
    showEvent(state.economic.find((e) => e.series === 'tw1110' && e.day === '2026-11-24'))
  const source = $('.coverage-details')

  source.querySelector('summary').after($('#calendar-coverage'))
  $('.source-row').remove()
  source.querySelectorAll('p')[2].textContent=t('美股財報依 Nasdaq 美東日期。台股法說會依集保平台，時間可換算，未定者保留當地日期。台股財報日期僅收錄已查核的公司公告，並非全部申報日期。','US earnings use Nasdaq dates. TW conferences use TDCC and TW results use selected company releases only.')
  source.querySelectorAll('p')[3].textContent=t('就業與物價採 BLS 當期新聞稿。美日等市場預期取自 Forex Factory 週曆，可能於事後取得，僅供比對。缺值不估算。','US price and labour actuals come from BLS archives. Forex Factory forecasts may have been collected after release. Missing values are not imputed.')
  source.insertAdjacentHTML(
    'beforeend',
    '<p>' +
      t(
        '另收錄 2026/12/20 查核的官方時程與部分歷史初報，來源可在各事件中開啟。2027 年涵蓋四地央行會議、美國 CPI、PPI 與就業報告。日本 CPI 補至 2027 年 3 月。這批資料為官方時程快照，會議可能調整。重要性沿用資料源，本站補列的重點指標與會議列為重要。',
        'Selected releases and initial readings checked Dec 20, 2026. Includes 2027 central bank meetings, US CPI, PPI and jobs, and Japanese CPI through March 2027. The supplemental snapshot is marked high priority by the editor. Dates can change. See individual sources.',
      ) +
      '</p>',
  )
  $('.finance-intro p:last-child').textContent = t(
    '追蹤四地財經事件，對照公布數據與市場反應。',
    'Follow releases across four economies and compare market moves.',
  )
  const focus = document.createElement('button')
  focus.className = 'next-release'
  focus.hidden = true
  $('.finance-intro').append(focus)
  function refresh() {
    selected = ''
    renderCalendar()
  }
  $('#study-query').oninput = (e) => {
    q = e.target.value.trim().toLowerCase()
    refresh()
  }
  $('#study-topic').onchange = (e) => {
    category = +e.target.value
    refresh()
  }
  $('#study-high').onclick = (e) => {
    high = !high
    e.currentTarget.setAttribute('aria-pressed', high)
    refresh()
  }
  $('#study-more').onclick = (e) => {
    filters.hidden = !filters.hidden
    e.currentTarget.setAttribute('aria-expanded', !filters.hidden)
    e.currentTarget.querySelector('span').textContent = filters.hidden ? '＋' : '−'
  }
  $('#study-reset').onclick = () => {
    category = 0
    q = ''
    high = false
    selected = ''
    $('#study-high').setAttribute('aria-pressed', false)
    $('#study-query').value = ''
    $('#study-topic').value = '0'
    for (const key of ['region', 'kind']) state[key] = $('#calendar-' + key).value = 'all'
    zone.value = state.zone = 'Asia/Taipei'
    loadCalendarPeriod()
  }
  $('#study-csv').onclick = () => {
    const cell = (v) => {
      let s = String(v ?? '')
      if (/^\s*[=+@\x2d]/.test(s) && !/^[-+]\d+(\.\d+)?[%KMB]?$/.test(s)) s = "'" + s
      return '"' + s.replaceAll('"', '""') + '"'
    }
    const rows = [
      [
        'date',
        'time',
        'timezone',
        'utc',
        'region',
        'event',
        'topic',
        'importance',
        'actual',
        'forecast',
        'previous',
        'previous_revised',
        'unit','period','forecast_captured',
        'status',
        'source',
        'url',
        'feed_url',
        'previous_url',
        'id',
      ],
      ...results.map((e) => [
        eventDay(e),
        e.date ? local(e) : '',
        e.date ? state.zone : e.kind === 'earnings' ? 'America/New_York' : 'local date',
        e.date ? new Date(e.date).toISOString() : '',
        e.kind === 'earnings' ? 'US' : e.region,
        label(e),
        themeNames[topic(e)],
        e.impact,
        e.actual,
        e.forecast,
        e.previous,
        e.revised,
        units[e.unit],e.period,
      e.checked,
        status(e),
        e.source,
        e.url,
        e.feedURL,
        e.previousURL,
        e.id,
      ]),
    ]
    download(
      'seren-' + calendarRange().from + '.csv',
      '\ufeff' + rows.map((row) => row.map(cell).join(',')).join('\r\n'),
      'text/csv;charset=utf-8',
    )
  }
  function setData(events, loaded = true) {
    state.economic = enrich(events)
    ready = loaded
  }
  setData([], false)
  function update(events, from, to) {
    const key = [from, to, state.kind, state.region, state.zone, state.view].join()
    if (period !== key) selected = ''
    period = key
    const list = events
      .filter((e) => eventDay(e) >= from && eventDay(e) <= to)
      .sort(
        (a, b) =>
          eventDay(a).localeCompare(eventDay(b)) ||
          (Date.parse(a.date) || Infinity) - (Date.parse(b.date) || Infinity),
      )
    results = selected ? list.filter((e) => eventDay(e) === selected) : list
    $('#study-csv').disabled = !results.length
    const next = state.economic
      .filter((e) => e.date && Date.parse(e.date) > Date.now() && e.impact === 'High')
      .sort((a, b) => Date.parse(a.date) - Date.parse(b.date))[0]
    focus.hidden = !next
    if (next) {
      focus.innerHTML =
        '<small>NEXT RELEASE　/　' +
        eventDay(next).slice(5).replace('-', '.') +
        '　' +
        local(next) +
        ' ' +
        h(zone.selectedOptions[0].text) +
        '</small><strong>' +
        h(region(next)) +
        '　' +
        h(label(next)) +
        ' <span>↗</span></strong>'
      focus.onclick = () => showEvent(next)
    }
    const n = list.filter((e) => e.kind === 'macro').length,
      saved = state.kind === 'saved'
    $('#calendar-subtitle').textContent = [
      t(n + ' 筆經濟事件', n + ' releases'),
      t(list.filter(e=>e.kind==='earnings').length+' 筆美股財報',list.filter(e=>e.kind==='earnings').length+' US earnings'),
      t(list.filter(e=>e.kind==='call'||e.kind==='report').length+' 筆台股公告與法說',list.filter(e=>e.kind==='call'||e.kind==='report').length+' TW events'),
      zone.selectedOptions[0].text,
      saved ? t('已關注', 'Saved') : '',
      state.region !== 'all' ? regionLabel(state.region) : '',
      !['all', 'saved'].includes(state.kind) ? $('#calendar-kind').selectedOptions[0].text : '',
    ]
      .filter(Boolean)
      .join('  ·  ')
    const failed = state.feeds.some((f) => !f.ok && !f.retained)
    summary.textContent =
      (!ready
        ? t('載入中，先顯示官方快照', 'Loading · official snapshot shown')
        : state.feedError
          ? t('連線失敗，顯示已保存資料', 'Offline · saved data')
          : failed
            ? t('主來源未更新', 'Primary feed unavailable') +
              ' · ' +
              state.feeds
                .filter((f) => !f.ok && !f.retained)
                .map((f) => feedName(f.name))
                .join(' / ')
            : t('依來源可用範圍顯示', 'Partial coverage')) +
      '　·　' +
      t('美股財報採美東日期', 'US earnings use ET dates')
    if (state.view !== 'week') return
    const grid = $('#calendar-grid')
    grid.className = 'week-list'
    let html = '<div class="date-line">'
    for (let i = 0; i < 7; i++) {
      const day = addDays(from, i),
        d = dayDate(day),
        items = list.filter((e) => eventDay(e) === day)
      const name = d.toLocaleDateString(en ? 'en-US' : 'zh-TW', { timeZone: 'UTC', weekday: 'short' })
      html +=
        '<button data-pick="' +
        day +
        '" aria-pressed="' +
        (selected === day) +
        '" ' +
        (day === dateKey(new Date(), state.zone) ? 'aria-current="date"' : '') +
        '><span>' +
        name +
        '</span><strong>' +
        d.getUTCDate() +
        '</strong><small>' +
        (items.length ? t(items.length + ' 筆', String(items.length)) : '—') +
        '</small></button>'
    }
    html += '</div>'
    if (selected)
      html +=
        '<button class="all-days" data-pick="">← ' + t('顯示完整七天', 'Show all seven days') + '</button>'
    if (!results.length)
      html +=
        '<p class="week-empty">' +
        t(
          '這段期間沒有符合條件的資料。可調整篩選或查看資料涵蓋範圍。',
          'No matching data. Change the filters or check source coverage.',
        ) +
        '</p>'
    for (const day of new Set(results.map(eventDay))) {
      const items = results.filter((e) => eventDay(e) === day),
        earn = items.filter((e) => e.kind === 'earnings')
      html +=
        '<div class="release-date"><strong>' +
        day.slice(5).replace('-', ' / ') +
        '　' +
        dayDate(day).toLocaleDateString(en ? 'en-US' : 'zh-TW', { timeZone: 'UTC', weekday: 'short' }) +
        '</strong><span>' +
        t('實際', 'Actual') +
        '</span><span>' +
        t('預期', 'Forecast') +
        '</span><span>' +
        t('前值', 'Prior') +
        '</span></div>'
      const calls=items.filter(e=>e.kind==='call')
      if(calls.length){
        html+='<button class="release-row earnings-row" data-calls="'+day+'"><span class="when"><b>'+t('台股','TW')+'</b>TDCC</span><span class="release-name"><b>'+t('法人說明會','Investor conferences')+' · '+calls.length+'</b><small>'+calls.slice(0,3).map(e=>h(e.title.split(' · ')[0])).join(' · ')+'</small></span><span class="schedule-source">'+t('查看場次','View all')+'</span><span class="go">›</span></button>'
      }
      for (const e of items.filter(e=>!['call','earnings'].includes(e.kind))) {
        const vals = [e.actual, e.forecast, e.previous]
        const meta = [
          themeNames[topic(e)],
          units[e.unit],e.period,
      
          status(e),
          state.saved.has(e.id) ? t('已關注', 'Saved') : '',
        ]
          .filter(Boolean)
          .join(' · ')
        const fields = vals.some((v) => v != null)
          ? vals
              .map(
                (v, i) =>
                  '<span class="reading"><small>' +
                  [t('實際', 'Actual'), t('預期', 'Forecast'), t('前值', 'Prior')][i] +
                  '</small>' +
                  h(v ?? '—') +
                  (i === 2 && e.revised ? ' ↺' : '') +
                  '</span>',
              )
              .join('')
          : '<span class="schedule-source">' + h(feedName(e.source)) + '</span>'
        html +=
          '<button class="release-row" data-event="' +
          h(e.id) +
          '"><span class="when"><b>' +
          h(local(e)) +
          '</b>' +
          h(region(e)) +
          '</span><span class="release-name"><b>' +
          (e.impact === 'High' ? '<i title="' + t('重要', 'High') + '"></i>' : '') +
          h(label(e)) +
          '</b><small>' +
          h(meta) +
          '</small></span>' +
          fields +
          '<span class="go">›</span></button>'
      }
      if (earn.length) {
        const names = [...new Set(earn.map((e) => earningsCompany(e).label))].slice(0, 3).join(' · ')
        html +=
          '<button class="release-row earnings-row" data-earnings-day="' +
          day +
          '"><span class="when"><b>' +
          t('美東', 'ET') +
          '</b>' +
          t('美股', 'US') +
          '</span><span class="release-name"><b>' +
          t('公司財報 · ' + earn.length + ' 家', 'Earnings · ' + earn.length + ' companies') +
          '</b><small>' +
          h(names) +
          '</small></span><span class="schedule-source">Nasdaq</span><span class="go">›</span></button>'
      }
    }
    grid.innerHTML = html
    for(const b of grid.querySelectorAll('[data-calls]'))b.onclick=()=>{
     const items=results.filter(e=>e.kind==='call'&&eventDay(e)===b.dataset.calls)
     openDialog('TDCC', '<h2 id="dialog-title">'+b.dataset.calls+' · '+t('法人說明會','Investor conferences')+'</h2><div class="review-list">'+items.map(e=>'<button data-history="'+h(e.id)+'"><small>'+h(local(e))+'</small><span>'+h(label(e))+'</span><strong>›</strong></button>').join('')+'</div>')
    }
    grid.querySelectorAll('[data-pick]').forEach(
      (b) =>
        (b.onclick = () => {
          const v = b.dataset.pick
          selected = selected === v ? '' : v
          renderCalendar()
          grid.querySelector('[data-pick="' + (v || from) + '"]')?.focus({ preventScroll: true })
        }),
    )
  }
  function reaction(e) {
    if (!e.date || Date.parse(e.date) > Date.now()) return ''
    const rows = []
    for (const m of markets.filter((m) => ['^GSPC', '^IXIC', '^TWII'].includes(m.symbol))) {
      const bars = values(m)
      // Use first opening print on or after release, skip a partially elapsed session.
      const idx = bars.findIndex((b) => b.time * 1000 >= Date.parse(e.date))
      if (
        idx < 0 ||
        Date.parse(e.date) < bars[0].time * 1000 ||
        bars[idx].time * 1000 - Date.parse(e.date) > 7 * 86400000
      )
        continue
      const open = bars[idx].open
      if (!Number.isFinite(open) || open <= 0) continue
      rows.push(
        '<tr><th>' +
          h(marketName(m)) +
          '</th><td>' +
          dateKey(new Date(bars[idx].time * 1000), tzone(m)).slice(5) +
          '</td>' +
          [0, 2, 4]
            .map((j) => '<td>' + (bars[idx + j] ? quote(m, open, bars[idx + j].close) : '—') + '</td>')
            .join('') +
          '</tr>',
      )
    }
    if (!rows.length)
      return (
        '<p class="secondary">' +
        t('可用日線尚未涵蓋此事件的完整交易時段。', 'No complete trading session available for this event.') +
        '</p>'
      )
    return (
      '<h3>' +
      t('公布後的市場表現', 'Post-release returns') +
      '</h3><div class="reaction"><table><thead><tr><th>' +
      t('指數', 'Index') +
      '</th><th>' +
      t('起算日', 'Start') +
      '</th><th>1D</th><th>3D</th><th>5D</th></tr></thead><tbody>' +
      rows.join('') +
      '</tbody></table></div><p class="secondary">' +
      t(
        '以公布後第一個完整交易日的開盤價為基準，計算至第 1、3、5 個交易日收盤的累積報酬。日期依各交易所，未計隔夜跳空與股息。日線來自 Yahoo Finance，僅供比較，無法單獨判斷因果。',
        'Yahoo Finance · cumulative price returns from the first session opening at or after release to closes 1, 3 and 5. Local exchange dates. Excludes the opening gap and dividends. Descriptive only.',
      ) +
      '</p>'
    )
  }
  const guides = {
    tw207: t(
      '外銷訂單反映廠商接單，生產地可能在海外。比較電子產品與資通訊接單，再對照海關出口與工業生產，判斷訂單是否轉成國內產出。',
      'Compare electronics and ICT orders with customs exports and domestic output. Orders can be filled abroad.',
    ),
    tw1110: t(
      '先比較製造業與整體工業，再看季調月增率。年增率會受去年基期影響，前一期也可能因廠商補報而修正。',
      'Compare manufacturing with total output, then inspect adjusted monthly growth. Check base effects and prior revisions.',
    ),
    gdp: t(
      '第三次估計可與第二次估計比較。分別檢查消費、固定投資、存貨與淨出口對成長的貢獻。',
      'Compare with the second estimate and separate consumption, investment, inventories and net exports.',
    ),
    pce: t(
      '同時看實質消費與核心個人消費支出物價指數，分辨名目支出變動來自價格還是購買量。',
      'Compare real spending and the core PCE price index to separate price and volume changes.',
    ),
  }
  function detail(e, context) {
    const diff = surprise(e),
      id = seriesOf(e)
    const history = state.economic
      .filter((x) => x.region === e.region && seriesOf(x) === id && x.day < e.day)
      .reverse()
      .slice(0, 4)
    const guide =
      (e.kind==='call'?t('對照管理層的出貨與毛利展望，與後續月營收及季報交叉核對。時間以公司最新公告為準。','Check management guidance against subsequent sales and margins. Confirm the schedule with the issuer.'):e.kind==='report'?t('單季每股盈餘與年度累計口徑不同。可前往個股訊號查詢最新累計財報與月營收。','Single-quarter EPS differs from year-to-date EPS. Check the stock screener for cumulative figures.'):null)||guides[id] ||
      {
        1: t(
          '先核對月增率與年增率、季節調整及統計範圍。消費者物價衡量家戶購買價格，生產者物價衡量生產端價格，兩者傳導可能有時間差。',
          'Check the frequency, seasonal adjustment and coverage. Producer and consumer prices can move at different times.',
        ),
        2: t(
          '就業人數、失業率與薪資要一起看。勞動參與率變動可能改變失業率，新增就業人數也可能在下一期修正。',
          'Check employment, participation, unemployment, wages and revisions together.',
        ),
        3: t(
          '分開看當期決策、聲明中的通膨評估，以及對未來利率路徑的說法。會議日期可能變動，請以央行公告為準。',
          'Separate the decision from inflation projections and guidance. Check the central bank for schedule changes.',
        ),
        5: t(
          '信心調查反映受訪者看法。可交叉比對同期間零售與實質消費，檢查意願和支出是否一致。',
          'Cross-check sentiment surveys against retail activity and real spending for the same period.',
        ),
      }[topic(e)] ||
      context
    const notes = [
      units[e.unit],e.period,
      e.checked?t('預期擷取日 ','Forecast captured ')+e.checked.slice(0,10):'',
      e.series === 'jobs' ? t('K 代表千人', 'K = thousands') : null,
      e.meeting
        ? t('會議所在地日期，未設定發布時刻。', 'Meeting date in local time. No release time assigned.')
        : null,
      e.usual
        ? t('按日本統計局通常發布時間 08:30 JST 換算。', 'Based on the usual 08:30 JST release time.')
        : null,
      e.official ? t('官方資料快照 · 2026/12/20', 'Official snapshot · Dec 20, 2026') : null,
    ]
    const previous = e.kind === 'earnings' ? t('去年同期 EPS', 'Year-ago EPS') : t('前值', 'Prior')
    return (
      '<p class="secondary">' +
      h(
        [eventDay(e), local(e), e.date ? zone.selectedOptions[0].text : '', region(e), status(e), ...notes]
          .filter(Boolean)
          .join(' · '),
      ) +
      '</p>' +
      '<div class="event-values">' +
      [t('實際', 'Actual'), t('預期', 'Forecast'), previous]
        .map(
          (key, i) =>
            '<div><span>' +
            key +
            '</span><strong>' +
            h([e.actual, e.forecast, e.previous][i] ?? '—') +
            '</strong></div>',
        )
        .join('') +
      '</div>' +
      (diff
        ? '<p class="diff-note">' +
          t('預期落差（實際減預期）', 'Surprise (actual minus forecast)') +
          '　' +
          diff +
          '</p>'
        : '') +
      (e.revised
        ? '<p class="diff-note">' +
          t('前期初報', 'Initial prior') +
          ' ' +
          h(e.previous ?? history[0]?.actual ?? '—') +
          ' → ' +
          t('本期公布時修正為', 'Revised to') +
          ' ' +
          h(e.revised) +
          '</p>'
        : '') +
      '<h3>' +
      t('觀察重點', 'What to watch') +
      '</h3><p>' +
      h(guide) +
      '</p>' +
      (['call','report','earnings'].includes(e.kind) ? '' : reaction(e)) +
      (history.length
        ? '<h3>' +
          t('歷次發布', 'Earlier releases') +
          '</h3><div class="history-links">' +
          history
            .map(
              (x) =>
                '<button class="quiet-button" data-history="' +
                h(x.id) +
                '">' +
                eventDay(x) +
                '　' +
                h(x.actual ?? t('時程', 'Date')) +
                ' ›</button>',
            )
            .join('') +
          '</div>'
        : '') +
      '<p class="secondary">' +
      t('「—」表示來源未提供或尚未收錄。', 'A dash means no reading is available.') +
      ' ' +
      h(
        e.kind === 'earnings'
          ? t(
              '預期與去年同期均為每股盈餘（EPS），日期可能調整。',
              'EPS estimates and year-ago EPS. Dates may change.',
            )
          : e.id.startsWith('tw-stat-')
            ? t('資料期（民國年月）', 'Period (ROC year/month)') +
              ' ' +
              (e.note?.match(/\(\d{5}\)/)?.[0] || '—')
            : '',
      ) +
      '</p>' +
      '<p class="detail-links">' +
      [
        link(e.url, feedName(e.source)),
        e.feedURL && e.feedURL !== e.url ? link(e.feedURL, feedName(e.feed)) : '',
        e.previousURL ? link(e.previousURL, t('前期初報', 'Prior release')) : '',
        e.ir ? link(e.ir, t('投資人關係', 'Investor relations')) : '',
        e.usual ? link('https://www.stat.go.jp/data/cpi/4-1.htm', t('發布時間', 'Timing')) : '',
      ]
        .filter(Boolean)
        .join('　') +
      '</p>'
    )
  }
  $('#dialog-content').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-history]')
    if (b) showEvent(state.economic.find((x) => x.id === b.dataset.history))
  })
  function inspect(m) {
    const all = values(m)
    openDialog(
      'MARKET DATA',
      '<h2 id="dialog-title">' +
        h(marketName(m)) +
        '</h2><div class="chart-switch">' +
        [5, 20, 60].map((n) => '<button data-bars="' + n + '">' + n + 'D</button>').join('') +
        '</div><div id="market-plot"></div><p class="secondary">' +
        t(
          '收盤價走勢，虛線代表區間首日收盤。變動從區間首日收盤算至末日收盤。美債殖利率以基點（bp）表示變動，1 bp 為 0.01 個百分點。',
          'Closing levels. Changes are measured from the first close (dotted line) to the last. Yield changes in basis points, 1 bp = 0.01 percentage point.',
        ) +
        '</p>' +
        link(m.source, 'Yahoo Finance'),
    )
    function draw(n) {
      const a = all.slice(-n),
        c = a.map((b) => b.close),
        suffix = m.symbol === '^TNX' ? '%' : ''
      const day = (b) => dateKey(new Date(b.time * 1000), tzone(m))
      $('#market-plot').innerHTML =
        '<p>' +
        day(a[0]) +
        ' — ' +
        day(a.at(-1)) +
        '</p>' +
        curve(a, 'detail', true) +
        '<div class="event-values">' +
        [t('區間變動', 'Change'), t('最低收盤', 'Low close'), t('最高收盤', 'High close')]
          .map(
            (v, i) =>
              '<div><span>' +
              v +
              '</span><strong>' +
              [quote(m, c[0], c.at(-1)), fmt(Math.min(...c), 3) + suffix, fmt(Math.max(...c), 3) + suffix][
                i
              ] +
              '</strong></div>',
          )
          .join('') +
        '</div>'
      document
        .querySelectorAll('[data-bars]')
        .forEach((b) => b.setAttribute('aria-pressed', +b.dataset.bars === n))
    }
    document.querySelectorAll('[data-bars]').forEach((b) => (b.onclick = () => draw(+b.dataset.bars)))
    draw(60)
  }
  function prices(data) {
    markets = data.items.filter((m) => Array.isArray(m.bars) && values(m).length >= 2)
    if (!markets.length) throw new Error(t('暫無可用日線', 'No daily data available'))
    const strip = $('#market-strip')
    if (!$('#market-legend'))
      strip.insertAdjacentHTML(
        'afterend',
        '<div id="market-legend" class="shell">' +
          t(
            '最近收盤與單日變動 · 近 20 日走勢 · 點選看區間表現',
            'Latest closes · Daily change · 20-session trends · Select for details',
          ) +
          '</div>',
      )
    strip.innerHTML =
      markets
        .map((m, i) => {
          const a = values(m).slice(-20),
            last = a.at(-1).close,
            prev = a.at(-2).close
          return (
            '<button class="ticker" aria-haspopup="dialog"><span>' +
            h(marketName(m)) +
            ' <em>↗</em></span><strong>' +
            fmt(last, m.symbol === '^TNX' ? 3 : 2) +
            (m.symbol === '^TNX' ? '%' : '') +
            '</strong>' +
            curve(a, i) +
            '<small><b class="' +
            (last >= prev ? 'positive' : 'negative') +
            '">' +
            quote(m, prev, last) +
            '</b> ' +
            h(m.date.slice(5).replace('-', '/')) +
            '</small></button>'
          )
        })
        .join('') +
      (data.stale || data.failed?.length
        ? '<p class="data-status">' +
          t('部分市場資料未更新', 'Incomplete market refresh') +
          ' ' +
          h(data.failed?.join(' · ')) +
          '</p>'
        : '')
    strip.querySelectorAll('.ticker').forEach((b, i) => (b.onclick = () => inspect(markets[i])))
  }
  return {
    update,
    match,
    setData,
    prices,
    detail,
    feedName,
    label,
    earningsStatus: t('已取得美股財報。', 'US earnings loaded.'),
  }
}
