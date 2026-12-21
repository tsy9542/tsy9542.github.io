// The target is a real page even without JS. Keep the current filter, finance tab and content anchors.
(() => {
  const en = document.documentElement.lang === 'en'
  const here = new URL(location.href)
  const key = 'tsy-language'
  // Only the bare home page remembers the choice. Shared deep links keep their explicit language.
  try {
    if (here.pathname === '/' && !here.hash && !here.search &&
        localStorage.getItem(key) === 'en' && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') {
      location.replace('/en/')
      return
    }
  } catch {}
  document.addEventListener('DOMContentLoaded', () => {
    const link = document.querySelector('.lang-switch')
    if (!link) return
    const dest = new URL(link.href)
    function sync() {
      dest.search = location.search
      // A footer jump can remain in the URL long after scrolling back up.
      const hash = location.hash
      dest.hash = hash === '#contact' || hash === '#traffic-settings' ? '' : hash
      link.href = dest.href
    }
    sync()
    addEventListener('hashchange', sync)
    addEventListener('pageshow', sync)
    link.addEventListener('focus', sync)
    link.addEventListener('pointerdown', sync)
    link.addEventListener('click', e => {
      sync()
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      try { localStorage.setItem(key,en ? 'zh-Hant' : 'en') } catch {}
    })
  })
})()
