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

// Both locales share this early entry point, including newly published notes.
;(() => {
  const css = document.createElement('link')
  css.rel = 'stylesheet'
  css.href = '/assets/moonlight.css?v=1'
  document.head.append(css)
  const script = document.createElement('script')
  script.type = 'module'
  script.src = '/assets/moonlight.js?v=1'
  document.head.append(script)

  // Register before first render. Only name the pair taking part in this trip.
  function share(event, other) {
    const transition = event.viewTransition
    if (!transition) return
    const root = document.documentElement
    if (root.dataset.motion !== 'on' || !other || document.prerendering) {
      transition.ready.catch(() => {})
      transition.skipTransition()
      return
    }
    const path = url => new URL(url).pathname.replace(/^\/en\//, '/')
    const here = path(location.href)
    const there = path(other)
    const named = []
    function mark(el, name) {
      if (!el || !el.getClientRects().length) return
      el.style.viewTransitionName = name
      named.push(el)
    }
    if (here === there) {
      mark(document.querySelector('main h1'), 'seren-title')
    } else if (/^\/(projects|blog)\/[^/]+\/$/.test(here) && !here.endsWith('/questions/')) {
      mark(document.querySelector('.project-detail h1,.note-head h1'), 'seren-title')
      mark(document.querySelector('.project-detail .project-art,.project-detail .ng-path'), 'seren-cover')
    } else {
      // Prefer a visible link when a note appears in several reading lists.
      const candidates = document.querySelectorAll('.book-spread:not([inert]) h3 a,.project-card h3 a,.entry,.article-item,.sec-item > a')
      const link = Array.from(candidates).find(a => {
        if (path(a.href) !== there) return false
        const r = a.getBoundingClientRect()
        return r.bottom > 0 && r.top < innerHeight
      })
      if (link) {
        mark(link.closest('h3') || link.querySelector('h2,h3'), 'seren-title')
        mark(link.closest('.book-spread,.project-card')?.querySelector('.book-art,.project-art'), 'seren-cover')
      }
    }
    const reset = () => named.forEach(el => el.style.removeProperty('view-transition-name'))
    transition.finished.then(reset, reset)
  }
  addEventListener('pageswap', e => share(e, e.activation?.entry?.url))
  addEventListener('pagereveal', e => share(e, window.navigation?.activation?.from?.url))
})()
