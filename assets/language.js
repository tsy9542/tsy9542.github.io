// Apply the saved paper palette before any bilingual page paints.
try{document.documentElement.toggleAttribute('data-moon-white',localStorage.getItem('tsy-season')==='white')}catch{}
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
  css.href = '/assets/moonlight.css?v=2'
  // An unstyled preview must never expand cards during a slow stylesheet load.
  css.id = 'seren-motion-css'
  document.head.append(css)
  const script = document.createElement('script')
  script.type = 'module'
  script.src = '/assets/moonlight.js?v=2'
  document.head.append(script)

  // Only the portfolio index, home and project detail pages opt in. In
  // particular the notebook never opts in, even on history navigation.
  const path = url => new URL(url).pathname.replace(/^\/en\//, '/')
  const here = path(location.href)
  const index = p => p === '/' || p === '/projects/'
  const project = p => /^\/projects\/[^/]+\/$/.test(p)
  if (!index(here) && !project(here)) return
  const optIn = document.createElement('style')
  optIn.textContent = '@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}'
  document.head.append(optIn)

  function share(event, other, navigationType) {
    const transition = event.viewTransition
    if (!transition) return
    const there = other && path(other)
    const stop = () => {
      transition.ready.catch(() => {})
      transition.skipTransition()
    }
    // Returning through a header link is ordinary navigation. Only a
    // history traversal should carry a cover back to its original card.
    const [from, to] = event.type === 'pageswap' ? [here, there] : [there, here]
    const openCard = index(from) && project(to)
    const backToCard = navigationType === 'traverse' && project(from) && index(to)
    if (document.documentElement.dataset.motion !== 'on' || !there ||
        document.prerendering || !(openCard || backToCard)) {
      return stop()
    }
    const named = []
    function mark(el, name) {
      if (!el) return
      const r = el.getBoundingClientRect()
      if (!r.width || r.bottom <= 0 || r.top >= innerHeight) return
      el.style.viewTransitionName = name
      named.push(el)
    }
    if (project(here)) {
      mark(document.querySelector('.project-detail h1'), 'seren-title')
      mark(document.querySelector('.project-detail .project-art,.project-detail .ng-path'), 'seren-cover')
    } else {
      const cards = document.querySelectorAll('.book-spread:not([inert]),.project-card:not([hidden])')
      const card = Array.from(cards).find(c => {
        const link = c.querySelector('h3 a')
        return link && path(link.href) === there
      })
      mark(card?.querySelector('h3'), 'seren-title')
      mark(card?.querySelector('.book-art,.project-art'), 'seren-cover')
    }
    if (!named.length) return stop()
    const reset = () => named.forEach(el => el.style.removeProperty('view-transition-name'))
    transition.finished.then(reset, reset)
  }
  addEventListener('pageswap', e => share(e, e.activation?.entry?.url, e.activation?.navigationType))
  addEventListener('pagereveal', e => {
    const activation = window.navigation?.activation
    share(e, activation?.from?.url, activation?.navigationType)
  })
})()
