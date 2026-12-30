// All price inputs use chronological [exchange day, close, volume, open] rows.
export const avg = (a) => (a.length ? a.reduce((v, n) => v + n, 0) / a.length : null)
const pct = (x, y) => (y > 0 ? (x / y - 1) * 100 : null)
export function metrics(rows, bench = []) {
  if (!rows?.length) return {}
  const prices = rows.map((x) => x[1]),
    last = prices.at(-1)
  const ret = (n) => pct(last, prices.at(-1 - n))
  const ma = (n) => (prices.length >= n ? avg(prices.slice(-n)) : null)
  const vols = rows.slice(-21, -1).map((x) => x[2])
  const volume = rows.at(-1)[2]
  const prior = prices.slice(-253, -1),
    hi = Math.max(...prior),
    lo = Math.min(...prior)
  const signal = prior.length < 252 ? 'none' : last > hi ? 'high' : last < lo ? 'low' : 'none'
  const win = prices.slice(-61),
    r = win.slice(1).map((x, i) => pct(x, win[i]))
  let peak = 0,
    worst = 0
  for (const x of win) {
    peak = Math.max(peak, x)
    worst = Math.min(worst, pct(x, peak))
  }
  const mean = avg(r)
  const vol = r.length === 60 ? Math.sqrt((252 * r.reduce((s, x) => s + (x - mean) ** 2, 0)) / 59) : null
  let up = 0,
    down = 0
  for (let i = 1; i < prices.length; i++) {
    const diff = prices[i] - prices[i - 1]
    if (i <= 14) {
      up += Math.max(0, diff) / 14
      down += Math.max(0, -diff) / 14
    } else {
      up = (up * 13 + Math.max(0, diff)) / 14
      down = (down * 13 + Math.max(0, -diff)) / 14
    }
  }
  const bb = bench instanceof Map ? bench : new Map(bench),
    b = rows.length > 20 ? pct(bb.get(rows.at(-1)[0]), bb.get(rows.at(-21)[0])) : null
  return {
    price: last,
    change: ret(1),
    r5: ret(5),
    r20: ret(20),
    r60: ret(60),
    r120: ret(120),
    ma20: ma(20),
    ma60: ma(60),
    ma200: ma(200),
    volumeRatio:
      vols.length === 20 && vols.every(Number.isFinite) && avg(vols) > 0 && Number.isFinite(volume)
        ? volume / avg(vols)
        : null,
    rsi: prices.length >= 15 && up + down ? (100 * up) / (up + down) : null,
    signal,
    hi: prior.length === 252 ? hi : null,
    lo: prior.length === 252 ? lo : null,
    rel: Number.isFinite(b) ? ret(20) - b : null,
    dd: r.length === 60 ? worst : null,
    vol,
  }
}
// Pairwise complete daily returns with identical start and end dates (including holidays).
export function returns(rows) {
  const map = new Map()
  for (let i = 1; i < rows.length; i++)
    map.set(rows[i - 1][0] + '/' + rows[i][0], pct(rows[i][1], rows[i - 1][1]))
  return map
}
export function corr(a, b, n) {
  const keys = [...a.keys()].filter((k) => b.has(k)).slice(-n)
  const x = keys.map((k) => a.get(k)),
    y = keys.map((k) => b.get(k)),
    mx = avg(x),
    my = avg(y)
  let xy = 0,
    xx = 0,
    yy = 0
  for (let i = 0; i < x.length; i++) {
    const dx = x[i] - mx,
      dy = y[i] - my
    xy += dx * dy
    xx += dx ** 2
    yy += dy ** 2
  }
  return {
    n: keys.length,
    r: keys.length >= 10 && xx * yy > 0 ? xy / Math.sqrt(xx * yy) : null,
    from: keys[0]?.slice(0, 10),
    to: keys.at(-1)?.slice(-10),
  }
}
// A full session starts on release day for 08:30 ET releases, next session for FOMC.
export function eventStudy(days, rows, benchmark, horizon, afterOpen) {
  const bench = new Map(benchmark.map((row) => [row[0], row]))
  const result = []
  for (const day of days) {
    const i = rows.findIndex((r) => (afterOpen ? r[0] > day : r[0] >= day))
    if (i < 0 || day < rows[0][0] || Date.parse(rows[i][0]) - Date.parse(day) > 7 * 86400000) continue
    const start = rows[i],
      end = rows[i + horizon - 1]
    if (!end) continue
    const a = bench.get(start[0]),
      b = bench.get(end[0])
    if (!a || !b || !start[3] || !a[3]) continue
    const raw = pct(end[1], start[3]),
      base = pct(b[1], a[3])
    result.push({ day, start: start[0], end: end[0], raw, base, abnormal: raw - base })
  }
  return result
}
