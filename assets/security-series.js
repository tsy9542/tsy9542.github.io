(() => {
  const en = document.documentElement.lang === 'en'
  const t = (zh, english) => en ? english : zh
  const checks = [...document.querySelectorAll('[data-read-note]')]
  const meter = document.querySelector('#series-status')
  function refresh() {
    for (const box of checks) {
      try { box.checked = localStorage.getItem('seren-read-' + box.dataset.readNote) === '1' } catch {}
    }
    if (meter) {
      const n = checks.filter(box => box.checked).length
      meter.textContent = t('已讀 ' + n + ' / ' + checks.length, n + ' of ' + checks.length + ' read')
      document.querySelector('#series-progress').value = n
    }
  }
  for (const box of checks) {
    box.closest('label').hidden = false
    box.addEventListener('change', () => {
      try { localStorage.setItem('seren-read-' + box.dataset.readNote, box.checked ? '1' : '0') }
      catch { document.querySelector('#save-error').hidden = false }
      refresh()
    })
  }
  if (meter) meter.parentElement.hidden = false
  refresh()
  addEventListener('pageshow',refresh)
  addEventListener('storage',refresh)
  const timer = document.querySelector('#sec-timing')
  if (timer) {
    const draw = () => {
      const nav = performance.getEntriesByType?.('navigation')?.[0]
      if (!nav) return
      const fcp = performance.getEntriesByName('first-contentful-paint','paint')[0]
      const ms = num => Number.isFinite(num) && num >= 0 ? (Math.round(num*10)/10) + ' ms' : '—'
      const vals = [
        nav.nextHopProtocol || t('未提供','Unavailable'),
        ms(nav.domainLookupEnd-nav.domainLookupStart),
        ms(nav.connectEnd-nav.connectStart),
        ms(nav.responseStart-nav.startTime),
        ms(nav.responseEnd-nav.startTime),
        fcp ? ms(fcp.startTime) : t('未提供','Unavailable')
      ]
      timer.querySelectorAll('dd').forEach((dd,i) => {dd.textContent = vals[i]})
    }
    draw()
    addEventListener('load',draw)
    addEventListener('pageshow',draw)
    document.addEventListener('visibilitychange',draw)
    if (window.PerformanceObserver?.supportedEntryTypes?.includes('paint')) {
      const observer = new PerformanceObserver(draw)
      observer.observe({type:'paint',buffered:true})
    }
  }
  const range = document.querySelector('#sec-gap')
  if (range) {
    range.closest('div').hidden = false
    const calc = () => {
      const days = Number(range.value)
      const day = 20 + days
      document.querySelector('#sec-result').textContent = t('部署落差 ' + days + ' 天，通報後第 ' + day + ' 天安裝。', 'Patch gap in days: ' + days + '. Installed on day ' + day + '.')
      document.querySelector('#sec-install').style.width = day + '%'
    }
    range.addEventListener('input',calc)
    calc()
  }
})()
