// Refresh public JSON at most once per feed per 15-minute visibility cycle.
// Keep the screener and drill-down on exactly the same published snapshot.
const store = new Map()
let epoch = Math.floor(Date.now() / 900000)
function snapshot(key, hash) {
  if (hash && !/^[a-f0-9]{64}$/.test(hash)) throw Error('Invalid snapshot version')
  const url = key + '.json?v=' + (hash || epoch)
  if (store.has(url)) return store.get(url)
  const options = { credentials: 'omit', cache: 'no-cache' }
  if (hash) {
    const bytes = hash.match(/../g).map(pair => parseInt(pair, 16))
    options.integrity = 'sha256-' + btoa(String.fromCharCode(...bytes))
  }
  const request = fetch(url, options)
    .then(response => {
      if (!response.ok) throw Error('No ' + key)
      return response.json()
    })
    .catch(error => {
      if (store.get(url) === request) store.delete(url)
      throw error
    })
  store.set(url, request)
  return request
}
export function feed(key, hash) {
  return snapshot('/assets/finance/' + key, hash)
}
export function invalidate() {
  epoch = Math.floor(Date.now() / 900000)
  store.clear()
}

export async function equities() {
  try {
    const { published } = await snapshot('/assets/site-build')
    const version = key => published['assets/finance/' + key + '.json']
    const keys = ['us', 'tw', 'assets', 'taiwan']
    if (![...keys, 'signals'].every(key => /^[a-f0-9]{64}$/.test(version(key))))
      throw Error('Missing versions')
    const [summary, tw] = await Promise.all([
      feed('signals', version('signals')), feed('taiwan', version('taiwan')),
    ])
    if (summary.schema !== 1 || keys.some(key => summary.hashes[key] !== version(key)))
      throw Error('Stale signal summary')
    const history = async stock => {
      const key = stock.tw ? 'tw' : 'us'
      const data = await feed(key, version(key))
      return data.bars[stock.symbol]
    }
    return { tw, us: summary.us, local: summary.tw, values: summary.values, history }
  } catch {
    // Works against a previous publisher, a partial deployment or a failed summary.
    const [tw, us, local, indices] = await Promise.all(
      ['taiwan', 'us', 'tw', 'assets'].map(key => feed(key)),
    )
    return { tw, us, local, indices }
  }
}
const dateKey = (iso) => iso.slice(0, 10)
const titles = {
  jobs: ['非農就業人數變動', 'Non-Farm Employment Change'],
  unemployment: ['失業率', 'Unemployment Rate'],
  ppi: ['生產者物價指數 PPI', 'PPI m/m'],
  cpi: ['消費者物價指數 CPI', 'CPI m/m'],
}
const links = {
  calls: 'https://irplatform.tdcc.com.tw/ir/event/list?lang=zh',
  ff: 'https://www.forexfactory.com/calendar',
}
export async function combine(input) {
  const [m, a, c, tw] = await Promise.all(
    ['macro', 'actuals', 'calls', 'reports'].map((k) => feed(k).catch(() => ({}))),
  )
  const merged = input.map((e) => ({ ...e }))
  for (const [code, title, date, impact, forecast, previous, checked] of m.ff || []) {
    const key = Object.keys(titles).find((k) => titles[k][1] === title && code === 'USD')
    const current = merged.find(
      (e) => e.region === code && Date.parse(e.date) === Date.parse(date) && e.original === title,
    )
    if (current) {
      // Events saved without a forecast must not erase one that the live calendar has since received.
      if (forecast) {
        current.forecast = forecast
        current.checked = checked
      }
      current.previous ??= previous
      continue
    }
    const [name] = titles[key] || [title]
    merged.push({
      id: 'ff-' + code + '-' + title + '-' + date,
      day:
        code === 'JPY' ? new Date(Date.parse(date) + 9 * 3600000).toISOString().slice(0, 10) : dateKey(date),
      series: key || title,
      original: title,
      title: name,
      kind: 'macro',
      impact,
      region: code,
      date,
      forecast,
      previous,
      checked: forecast ? checked : undefined,
      source: 'Forex Factory',
      url: links.ff,
    })
  }
  for (const [key, date] of m.schedule || []) {
    if (
      Date.parse(date) < Date.now() ||
      merged.some(
        (e) =>
          e.region === 'USD' &&
          Date.parse(e.date) === Date.parse(date) &&
          [titles[key][1], 'Employment Situation', 'Producer Price Index', 'Consumer Price Index'].includes(
            e.original,
          ),
      )
    )
      continue
    const original = {
      jobs: 'Employment Situation',
      ppi: 'Producer Price Index',
      cpi: 'Consumer Price Index',
    }[key]
    merged.push({
      id: 'scheduled-' + key + date,
      region: 'USD',
      kind: 'macro',
      date,
      day: dateKey(date),
      original,
      title: titles[key][0],
      impact: 'High',
      source: 'BLS',
      url: 'https://www.bls.gov/schedule/',
    })
  }
  for (const [slug, [date, period, vals, latest]] of Object.entries(a.items || {})) {
    for (const [key, actual] of Object.entries(vals)) {
      const [title, original] = titles[key]
      const index = merged.findIndex(
        (e) => e.region === 'USD' && Date.parse(e.date) === Date.parse(date) && e.original === original,
      )
      const parent = merged.findIndex(
        (e) =>
          e.region === 'USD' &&
          Date.parse(e.date) === Date.parse(date) &&
          e.original ===
            { jobs: 'Employment Situation', cpi: 'Consumer Price Index', ppi: 'Producer Price Index' }[key],
      )
      const i = index === -1 ? parent : index,
        old = merged[i]
      const entry = {
        ...old,
        series: key,
        day: dateKey(date),
        date,
        original,
        title,
        actual,
        period,
        unit: ['cpi', 'ppi'].includes(key) ? 'mom' : null,
        id: old?.id || 'bls-' + key + '-' + date,
        kind: 'macro',
        impact: 'High',
        region: 'USD',
        source: 'BLS',
        url: 'https://www.bls.gov/news.release/' + (latest || 'archives/' + slug + '.htm'),
        feed: old?.source,
        feedURL: old?.url,
      }
      if (parent !== -1 && parent !== i) merged[parent].replaced = true
      if (i !== -1) merged[i] = entry
      else merged.push(entry)
    }
  }
  for (const [symbol, name, date] of c.items || []) {
    const when = date.includes('T00:00:') ? null : date
    merged.push({
      kind: 'call',
      id: 'tdcc-' + symbol + '-' + date,
      region: 'TWD',
      title: symbol + ' ' + name + ' · 法說會',
      original: symbol + ' ' + name + ' · Investor conference',
      source: 'TDCC',
      url: links.calls,
      day: dateKey(date),
      date: when,
      impact: 'Medium',
      series: 'call-' + symbol + '-' + date,
    })
  }
  for (const [symbol, name, day, quarter, eps, url, unit] of tw.items || []) {
    merged.push({
      kind: 'report',
      id: 'ir-' + symbol + '-' + day,
      region: 'TWD',
      day,
      title: symbol + ' ' + name + ' · ' + quarter + ' 財報',
      original: symbol + ' ' + name + ' · ' + quarter + ' results',
      actual: eps == null ? null : 'NT$' + eps,
      source: name + ' IR',
      url,
      series: 'report-' + symbol,
      unit,
      impact: 'Medium',
    })
  }
  return merged.filter((e) => !e.replaced)
}
