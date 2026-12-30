// Selected official calendars and first-release vintages checked 2026-12-20.
// Dates with no published time stay on the local civil date in every time zone.
const bls = 'https://www.bls.gov/',
  archive = bls + 'news.release/archives/'
const tw = 'https://www.moea.gov.tw/mns/populace/news/'
const dgbas = 'https://www.dgbas.gov.tw/News_Content.aspx?n=3602&s='
const rows = []
function add(series, region, title, original, source, url, day, date = null, extra = {}) {
  rows.push({
    id: 'official-' + series + '-' + day,
    kind: 'macro',
    impact: 'High',
    series,
    region,
    title,
    original,
    source,
    url,
    day,
    date,
    official: true,
    ...extra,
  })
}
const meetings = [
  [
    'fed',
    'USD',
    '聯準會 FOMC 會議末日',
    'FOMC meeting ends',
    'Federal Reserve',
    'https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm',
    '0127 0317 0428 0609 0728 0915 1027 1117',
  ],
  [
    'boj',
    'JPY',
    '日本銀行貨幣政策會議末日',
    'BOJ monetary policy meeting ends',
    'BOJ',
    'https://www.boj.or.jp/mopo/mpmsche_minu/',
    '0122 0318 0428 0611 0722 0922 1029 1217',
  ],
  [
    'cbc',
    'TWD',
    '中央銀行理監事聯席會議',
    'CBC board meeting',
    'CBC',
    'https://www.cbc.gov.tw/tw/cp-357-197354-6795d-1.html',
    '0318 0617 0923 1216',
  ],
  [
    'bok',
    'KRW',
    '韓國央行利率決策會議',
    'BOK policy decision meeting',
    'BOK',
    'https://www.bok.or.kr/cdnFileSrc/portal/44824ee833934c1c8013acfb996a87ef/2/filedown.pdf',
    '0114 0225 0409 0527 0715 0826 1015 1125',
  ],
]
const iso = (year, d) => year + '-' + d.slice(0, 2) + '-' + d.slice(2)
for (const [key, region, zh, en, source, url, days] of meetings) {
  for (const d of days.split(' ')) {
    const strategy = key === 'fed' && d === '1027'
    add(
      key,
      region,
      strategy ? 'FOMC 貨幣政策策略會議末日' : zh,
      strategy ? 'FOMC strategy meeting ends' : en,
      source,
      url,
      iso(2027, d),
      null,
      { meeting: true },
    )
  }
}
for (const [key, zh, en, days] of [
  [
    'cpi',
    '消費者物價指數 CPI',
    'Consumer Price Index',
    '0113 0211 0310 0413 0512 0610 0714 0811 0914 1014 1110 1210',
  ],
  [
    'ppi',
    '生產者物價指數 PPI',
    'Producer Price Index',
    '0114 0212 0312 0414 0513 0611 0715 0810 0910 1015 1112 1215',
  ],
  [
    'empsit',
    '非農就業報告',
    'Employment Situation',
    '0108 0205 0305 0402 0507 0604 0702 0806 0903 1008 1105 1203',
  ],
]) {
  for (const d of days.split(' ')) {
    const day = iso(2027, d)
    const time = d > '0314' && d < '1107' ? '12:30' : '13:30' // 08:30 ET, US DST in 2027
    add(
      key,
      'USD',
      zh,
      en,
      'BLS',
      bls + 'schedule/news_release/' + key + '.htm',
      day,
      day + 'T' + time + ':00Z',
    )
  }
}
for (const [key, zh, en] of [
  ['gdp', '國內生產毛額 GDP · 2026 Q3 第三次估計', 'GDP · Q3 2026 third estimate'],
  ['pce', '個人所得與支出 PCE · 2026/11', 'Personal income and outlays · Nov 2026'],
])
  add(key, 'USD', zh, en, 'BEA', 'https://www.bea.gov/news/schedule', '2026-12-23', '2026-12-23T13:30:00Z')
for (const [key, zh, en, dates] of [
  ['jpcpi', '日本全國消費者物價指數 CPI', 'Japan CPI', '1023 1120 1218 0122 0219 0319'],
  ['tokyo', '東京區部消費者物價指數 CPI 速報', 'Tokyo CPI preliminary', '1030 1127 1225 0129 0226 0326'],
]) {
  for (const d of dates.split(' ')) {
    const day = iso(d < '0400' ? 2027 : 2026, d)
    const date = new Date(Date.parse(day + 'T08:30:00+09:00')).toISOString()
    add(
      key,
      'JPY',
      zh,
      en,
      'Statistics Bureau of Japan',
      'https://www.stat.go.jp/english/data/cpi/1582.htm',
      day,
      date,
      { usual: true },
    )
  }
}
// Never compare annual and monthly changes. The October 2026 US annual rate was unavailable.
for (const [day, value] of [
  ['0911', '0.4%'],
  ['1014', '0.6%'],
  ['1110', '0.4%'],
  ['1210', '-0.1%'],
]) {
  const date = iso(2026, day)
  add(
    'cpi',
    'USD',
    '消費者物價指數 CPI',
    'Consumer Price Index',
    'BLS',
    archive + 'cpi_' + day + '2026.htm',
    date,
    date + (day < '1101' ? 'T12:30' : 'T13:30') + ':00Z',
    { actual: value, unit: 'mom' },
  )
}
for (const [series, title, original, actual, revised] of [
  ['jobs', '非農就業人數變動', 'Non-Farm Employment Change', '-6K', '144K'],
  ['unemployment', '失業率', 'Unemployment Rate', '4.0%'],
  ['wages', '平均時薪月增率', 'Average Hourly Earnings m/m', '0.2%'],
])
  add(
    series,
    'USD',
    title,
    original,
    'BLS',
    archive + 'empsit_12042026.htm',
    '2026-12-04',
    '2026-12-04T13:30:00Z',
    { actual, revised },
  )
for (const [series, title, original, items] of [
  [
    'tw166',
    '消費者物價指數',
    'Taiwan CPI',
    [
      ['1007', '2.73%', dgbas + 236759],
      ['1105', '2.33%', dgbas + 236836],
      ['1208', '2.53%', dgbas + 236918],
    ],
  ],
  [
    'tw1826',
    '生產者物價指數',
    'Taiwan PPI',
    [
      ['1007', '18.12%', dgbas + 236759],
      ['1105', '19.66%', dgbas + 236836],
      ['1208', '20.14%', dgbas + 236918],
    ],
  ],
  [
    'tw207',
    '外銷訂單統計',
    'Export orders',
    [
      ['1020', '62.4%', tw + 'News.aspx?kind=1&menu_id=40&news_id=124297'],
      ['1120', '78.3%', tw + 'News.aspx?kind=1&menu_id=40&news_id=124631'],
      ['1222'],
    ],
  ],
  [
    'tw1110',
    '工業生產統計',
    'Industrial production',
    [
      ['1023', '19.17%', tw + 'wHandNews_File.ashx?file_id=128431'],
      [
        '1124',
        '29.03%',
        'https://www.moea.gov.tw/Mns/DOS/content/wHandMenuFile.ashx?file_id=40516',
        '19.38%',
      ],
      ['1223'],
    ],
  ],
]) {
  for (const [d, actual, url, revised] of items) {
    const day = iso(2026, d)
    add(
      series,
      'TWD',
      title,
      original,
      series === 'tw166' || series === 'tw1826' ? 'DGBAS' : 'MOEA',
      url ||
        'https://www.stat.gov.tw/News_NoticeCalendar_Content_temp.aspx?MetaI_D=' +
          series.slice(2) +
          '&year=2026&n=3717',
      day,
      day + 'T08:00:00Z',
      { actual, revised, unit: series === 'tw207' ? 'usd' : 'yoy' },
    )
  }
}
export const official = rows
export function seriesOf(e) {
  if (e.series) return e.series
  const tw = e.id.match(/^tw-stat-(\d+)-/)
  if (tw) return 'tw' + tw[1]
  const o = e.original || e.title
  if (e.region === 'USD')
    return (
      {
        'Employment Situation': 'empsit',
        'Consumer Price Index': 'cpi',
        'Producer Price Index': 'ppi',
        'Non-Farm Employment Change': 'jobs',
        'Average Hourly Earnings m/m': 'wages',
        'Unemployment Rate': 'unemployment',
      }[o] || o
    )
  return o.replace(/ (in|for) [A-Z][a-z]+ 20\d\d.*$/, '')
}
// The week view and CSV share chronological order. Month cells sort their own arrays separately.
export function orderedDays(grouped, from, to) {
  const days = new Map()
  const keys = [...grouped.keys()].filter((day) => day >= from && day <= to).sort()
  for (const day of keys) {
    const items = [...grouped.get(day)]
    items.sort((a, b) => (Date.parse(a.date) || Infinity) - (Date.parse(b.date) || Infinity))
    days.set(day, items)
  }
  return days
}
export function enrich(events) {
  const key = (e) => [e.region, e.day, seriesOf(e)].join('|')
  const merged = new Map(rows.map((e) => [key(e), { ...e }]))
  for (const e of events) {
    const k = key(e),
      snap = merged.get(k)
    if (!snap?.official) {
      merged.set(k, e)
      continue
    }
    merged.set(k, {
      ...e,
      ...snap,
      id: e.id,
      date: e.date || snap.date,
      feed: e.source,
      feedURL: e.url,
      actual: snap.actual ?? e.actual,
      forecast: e.forecast,
      previous: e.previous,
    })
  }
  const result = [...merged.values()].sort((a, b) => a.day.localeCompare(b.day))
  const last = new Map()
  for (const e of result) {
    const id = e.region + seriesOf(e),
      prev = last.get(id)
    if (
      prev?.actual &&
      e.unit === prev.unit &&
      e.unit &&
      Date.parse(e.day) - Date.parse(prev.day) < 45 * 86400000
    ) {
      e.previous ??= prev.actual
      e.previousURL = prev.url
    }
    last.set(id, e)
  }
  return result
}
