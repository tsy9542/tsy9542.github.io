const store = {}
export function feed(key) {
  return (store[key] ??= fetch('/assets/finance/' + key + '.json', { cache: 'no-cache' })
    .then((r) => {
      if (!r.ok) throw Error('No ' + key)
      return r.json()
    })
    .then((data) => {
      if (typeof window !== 'undefined')
        window.dispatchEvent(new CustomEvent('finance-file', { detail: { key, ok: true } }))
      return data
    })
    .catch((e) => {
      if (typeof window !== 'undefined')
        window.dispatchEvent(new CustomEvent('finance-file', { detail: { key, ok: false } }))

      delete store[key]
      throw e
    }))
}
export function invalidate() {
  for (const k of Object.keys(store)) delete store[k]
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
      current.forecast = forecast
      current.previous ??= previous
      current.checked = checked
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
      checked,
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
