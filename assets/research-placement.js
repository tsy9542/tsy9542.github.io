// One manual display unit per public research page. No link tracking or retries.
import { preference } from '/privacy/choices.js'

const client = 'ca-pub-7794899368475645'
const slot = { notes:'7471066254', finance:'7716065105' }
const en = document.documentElement.lang === 'en'
const path = location.pathname.replace(/\/index\.html$/, '/').replace(/^\/en\//, '/')
const finance = path === '/finance/'
const notes = /^\/blog\/(?:[a-z0-9_-]+\/)?$/.test(path)
const main = document.getElementById('main')

function place(box) {
  if (finance) {
    // The tab panels are replaced independently. Never put a unit inside a tool.
    const panels = main.querySelector('.finance-body')
    if (!panels) return false
    panels.append(box)
  } else {
    const article = main.querySelector('.reader .article-content')
    const entries = main.querySelector('#entries')
    if (article) {
      // Use a complete section boundary, never split figures, sources, or code.
      const headings = article.querySelectorAll(':scope > h2')
      const next = headings.length >= 4 && headings[2]
      if (next && !next.previousElementSibling?.matches('form,details,figure,table,pre,button') &&
          !next.previousElementSibling?.querySelector('input,select,button,textarea,iframe')) next.before(box)
      else article.append(box)
    } else if (entries) {
      const fourth = entries.querySelectorAll(':scope > .entry')[3]
      if (!fourth) return false
      fourth.after(box)
    } else {
      const index = main.querySelector('.question-book, .sec-index')
      if (!index) return false
      index.append(box)
    }
  }
  return true
}

function eligible() {
  if (location.origin !== 'https://madebyseren.com' || self !== top ||
      document.prerendering || document.hidden || location.hash === '#traffic-settings' ||
      preference() !== 'default' || matchMedia('print').matches) return false
  // Do not load third-party code with a free-text search or arbitrary URL data.
  if (location.search && !(finance && /^\?tab=(calendar|options|signals|bitcoin|macro)$/.test(location.search))) return false
  return !document.querySelector('#entries .entry[hidden]')
}

function request(box) {
  if (!eligible() || box.clientWidth < 250) return
  const unit = document.createElement('ins')
  unit.className = 'adsbygoogle'
  unit.style.display = 'block'
  Object.assign(unit.dataset, {
    adClient: client, adSlot: finance ? slot.finance : slot.notes,
    adFormat: 'horizontal', fullWidthResponsive: 'false'
  })
  const label = document.createElement('span')
  label.className = 'seren-placement-label'
  label.textContent = en ? 'Advertisements' : '廣告'
  box.setAttribute('aria-label',label.textContent)
  box.append(label,unit)
  const watch = new MutationObserver(() => {
    if (unit.dataset.adStatus === 'unfilled') {
      watch.disconnect()
      box.hidden = true
    } else if (unit.dataset.adStatus === 'filled') {
      box.dataset.ready = 'true'
    }
  })
  watch.observe(unit,{attributes:true,attributeFilter:['data-ad-status']})
  function fail() {
    watch.disconnect()
    if (!unit.dataset.adStatus) box.remove()
  }
  const script = document.createElement('script')
  script.async = true
  script.crossOrigin = 'anonymous'
  script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + client
  script.onerror = fail
  script.onload = () => {
    if (!eligible() || !box.isConnected || box.clientWidth < 250) return fail()
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}) }
    catch { fail() }
  }
  document.head.append(script)
}

function mount() {
  const box = document.createElement('aside')
  box.className = 'seren-placement'
  box.setAttribute('data-nosnippet','')
  if (!place(box)) return
  function observe() {
    if (document.hidden || document.prerendering) return
    document.removeEventListener('visibilitychange',observe)
    document.removeEventListener('prerenderingchange',observe)
    if (!eligible() || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      if (document.hidden || !entries.some(e=>e.isIntersecting)) return
      observer.disconnect()
      request(box)
    }, {rootMargin:'850px 0px'})
    observer.observe(box)
  }
  document.addEventListener('visibilitychange',observe)
  document.addEventListener('prerenderingchange',observe)
  observe()
}

if (main && (finance || notes) && !document.getElementById('seren-privacy-link')) {
  const link = document.createElement('a')
  link.id = 'seren-privacy-link'
  link.href = en ? '/privacy/#en' : '/privacy/'
  link.textContent = en ? 'Ad settings' : '廣告設定'
  document.querySelector('.contact-links-inline')?.append(link)
  const css = document.createElement('link')
  css.rel = 'stylesheet'
  css.href = '/assets/research-placement.css'
  css.onload = mount
  document.head.append(css)
}
