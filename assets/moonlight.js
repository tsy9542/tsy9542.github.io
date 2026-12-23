// Small, independent enhancements. All links and form controls remain native.
const root = document.documentElement
const one = (selector, parent = document) => parent.querySelector(selector)
const all = (selector, parent = document) => [...parent.querySelectorAll(selector)]
const fine = matchMedia('(hover:hover) and (pointer:fine)')
const reading = /^\/(?:en\/)?blog(?:\/|$)/.test(location.pathname)
const active = () => !reading && root.dataset.motion === 'on'
const en = root.lang === 'en'
const label = (zh, english) => en ? english : zh

function setupTracks() {
  // The selection is painted by a pseudo-element. Grid item indices, aria
  // attributes and focus order are owned entirely by the original controls.
  for (const group of all('.filter-bar,.finance-tabs,.calendar-toolbar .segmented,.motion-options,.season-options,.nagi-tabs')) {
    let frame, previous, selected
    group.classList.add('silver-track')
    const paint = () => {
      frame = 0
      const target = one(':scope > :is([aria-pressed=true],[aria-selected=true],[aria-current],.active)', group)
      if (!target || !target.offsetWidth) {
        previous = null
        group.removeAttribute('data-silver')
        return
      }
      const box = group.getBoundingClientRect(), r = target.getBoundingClientRect()
      const metrics = {
        x:r.left-box.left-group.clientLeft+group.scrollLeft,
        y:r.top-box.top-group.clientTop+group.scrollTop,
        w:r.width, h:r.height
      }
      // Resizes and wrapped rows should snap. Only glide along a single row.
      if (previous && target === selected && Object.keys(metrics).every(k => metrics[k] === previous[k])) return
      const glide = selected && target !== selected && previous && Math.abs(previous.y-metrics.y) < 1
      selected = target
      group.toggleAttribute('data-glide',Boolean(glide))
      previous = metrics
      for (const [k,v] of Object.entries(metrics)) group.style.setProperty('--track-'+k,v+'px')
      group.setAttribute('data-silver','')
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint) }
    new MutationObserver(schedule).observe(group,{subtree:true,attributes:true,attributeFilter:['aria-pressed','aria-selected','aria-current']})
    const resize = new ResizeObserver(schedule)
    resize.observe(group)
    for (const el of group.children) resize.observe(el)
    addEventListener('resize',schedule,{passive:true})
    paint()
  }
}

function setupLight() {
  // Move the contents by a few pixels, never the hit area or the focus ring.
  for (const el of all('.hero-actions .button,.contact-actions a,.project-actions .launch,.contact-top')) {
    const inside = document.createElement('span')
    inside.className = 'silver-pull'
    inside.append(...el.childNodes)
    el.append(inside)
    let frame
    const reset = () => { cancelAnimationFrame(frame); inside.style.translate = '' }
    el.addEventListener('pointermove', e => {
      if (!fine.matches || e.pointerType !== 'mouse' || !active()) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        inside.style.translate = ((e.clientX-r.left)/r.width-.5)*7+'px '+((e.clientY-r.top)/r.height-.5)*5+'px'
      })
    },{passive:true})
    el.addEventListener('pointerleave',reset)
    el.addEventListener('pointercancel',reset)
    el.addEventListener('blur',reset)
    addEventListener('tsy-motion',reset)
  }
  const orbit = one('.hero-orbit'), moon = one('.orbit-center')
  if (!orbit || !moon) return
  let frame
  const rest = () => {
    cancelAnimationFrame(frame)
    moon.style.removeProperty('--silver-x')
    moon.style.removeProperty('--silver-y')
  }
  orbit.addEventListener('pointermove',e => {
    if (!fine.matches || !active() || e.pointerType !== 'mouse' || root.dataset.season !== 'moon') return
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      const r = orbit.getBoundingClientRect()
      moon.style.setProperty('--silver-x', (100*(e.clientX-r.left)/r.width)+'%')
      moon.style.setProperty('--silver-y', (100*(e.clientY-r.top)/r.height)+'%')
    })
  },{passive:true})
  orbit.addEventListener('pointerleave',rest)
  addEventListener('tsy-motion',rest)
  one('.season-options')?.addEventListener('click', e => {
    if (!e.target.closest('[data-season=moon]') || !active()) return
    moon.classList.remove('silver-flash')
    requestAnimationFrame(() => moon.classList.add('silver-flash'))
  })
  moon.addEventListener('animationend',()=>moon.classList.remove('silver-flash'))
}

const covers = ['otoha','yoin-graph','aji-graph','nagi','chunbi','kyushu','yunxiao-xiamen','night-market','crewinvest','ai-interview']
const imageURL = key => key === 'nagi' ? '/assets/nagi/v13-transfer.webp' : '/assets/views/'+key+'.webp'

// One icon per project, drawn in the same 24-unit frame as the header icons.
const symbols = [
  '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M5.5 12A6.5 6.5 0 0 1 12 5.5M18.5 12A6.5 6.5 0 0 1 12 18.5"/>',
  '<path d="m6 7 5 9m2 0 5-9M7 5h10"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="12" cy="18" r="3"/>',
  '<path d="M12 21S4 14 4 10a8 8 0 1 1 16 0c0 4-8 11-8 11Z"/><circle cx="12" cy="10" r="3"/>',
  '<path d="M3 8h17l-4-4M21 16H4l4 4"/>',
  '<path d="m10 14 8-11q4-2 3 2l-9 11M10 14Q6 12 5 17q0 3-3 3 11 2 10-4Z"/>',
  '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6h10a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h10"/>',
  '<path d="m4 15-2-5h20l-3 5M7 10V6h9l2 4M11 6V3M2 19q3-2 5 0t5 0q3-2 5 0t5 0"/>',
  '<path d="M12 2v3M8 5h8M8 18h8m-4 0v4"/><rect x="5" y="5" width="14" height="13" rx="6"/><path d="M10 6q-3 6 0 11M14 6q3 6 0 11"/>',
  '<path d="M4 20v-5M10 20v-8M16 20v-5M3 10l6-5 6 4 6-6m-5 0h5v5"/>',
  '<path d="M2 10v4M7 6v12M12 2v20M17 7v10M22 10v4"/>'
]
function setupCovers() {
  for (const block of all('.book-spread,.project-card,.project-detail')) {
    const art = one(':scope > .book-art,:scope > .project-art,:scope > a > .art-chunbi',block)
    const link = one('h3 a',block)
    const key = (block.matches('.project-detail') ? location.pathname : link?.pathname)?.split('/').filter(Boolean).pop()
    if (!art || !covers.includes(key)) continue
    block.dataset.work = key
    if (key === 'kyushu') {
      const gate = one('g[transform="translate(188 35)"]',art)
      gate?.insertAdjacentHTML('beforebegin','<path class="silver-route" pathLength="1" d="M26 137 Q74 48 182 86 T367 72 Q427 27 480 52" fill="none" stroke="#fef5da" stroke-width="3" stroke-linecap="round"/>')
    }
    if (art.getAttribute('aria-hidden') === 'true') {
      for (const el of art.children) el.setAttribute('aria-hidden','true')
      art.removeAttribute('aria-hidden')
    }
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'silver-switch'
    button.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+symbols[covers.indexOf(key)]+'</svg><span></span>'
    const title = (link || one('h1',block)).textContent
    const image = new Image()
    image.className = 'silver-screen'
    image.alt = ''
    image.decoding = 'async'
    let timer, loaded = false, pinned = false, pointing = false, dismissed = false
    const update = () => {
      clearTimeout(timer)
      timer = null
      const requested = pinned || (pointing && !dismissed)
      const visible = requested && loaded
      art.classList.toggle('silver-reveal',visible)
      image.alt = visible ? title+label(' 操作畫面',' interface') : ''
      const pending = requested && !loaded
      button.setAttribute('aria-busy',String(pending))
      const text = pending ? '…' : visible ? label('插畫','Art') : label('預覽','Preview')
      one('span',button).textContent = text
      button.setAttribute('aria-label',(pending ? label('取消載入預覽','Cancel preview') : text)+' · '+title)
      if (requested && !loaded && !image.src) image.src = imageURL(key)
    }
    image.onload = () => { loaded = true; update() }
    image.onerror = () => {
      pinned = pointing = loaded = false
      dismissed = true
      image.removeAttribute('src')
      update()
      one('span',button).textContent = label('重試','Retry')
      button.setAttribute('aria-label',label('預覽載入失敗，重試','Preview unavailable. Retry')+' · '+title)
    }
    art.append(image)
    // The New Year print is itself a live-site link. Keep controls siblings.
    if (art.parentElement.matches('a')) {
      const frame = document.createElement('div')
      frame.className = 'silver-frame'
      art.parentElement.before(frame)
      frame.append(art.parentElement,button)
    } else art.append(button)
    const zone = button.parentElement
    zone.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse' || !fine.matches || !active() || navigator.connection?.saveData) return
      if (pinned) return
      timer = setTimeout(()=>{
        if (zone.matches(':hover') && !button.matches(':hover') && !block.closest('[inert],[hidden]')) {
          pointing = true
          update()
        }
      },480)
    })
    const leave = () => { pointing = dismissed = false; update() }
    zone.addEventListener('pointerleave',leave)
    zone.addEventListener('pointercancel',leave)
    button.addEventListener('click',() => {
      pinned = !pinned && !(pointing && !dismissed)
      dismissed = !pinned
      update()
    })
    const close = () => {
      if (pinned || pointing || timer) {
        pinned = pointing = false
        dismissed = true
        update()
      }
    }
    document.addEventListener('keydown',e => { if (e.key === 'Escape') close() })
    addEventListener('pagehide',close)
    if (!block.matches('.project-detail')) new MutationObserver(()=>{
      if (block.hidden || block.inert) close()
    }).observe(block,{attributes:true,attributeFilter:['hidden','inert']})
    addEventListener('tsy-motion',leave)
    update()
  }
}

function setupPreviews() {
  const article = one('.reader')
  if (!article) return
  // Do not send reading history to preview services, execute third-party
  // markup or request an external page. Reuse the local search index.
  const links = all('.article-content a[href]:not(.note-term),.more-notes > a[href]',article)
    .filter(a => /^https?:$/.test(a.protocol) && !a.hasAttribute('download') &&
      (a.origin !== location.origin || a.pathname !== location.pathname))
  if (!links.length) return
  const index = new Map(all('#finder a').map(a => [a.pathname,a]))
  const tip = document.createElement('aside')
  tip.id = 'silver-preview'
  tip.hidden = true
  tip.role = 'tooltip'
  tip.setAttribute('data-nosnippet','')
  document.body.append(tip)
  let owner, timer
  const cancel = () => clearTimeout(timer)
  const keyboard = () => owner?.matches('a:focus-visible')
  function hide() {
    cancel()
    if (owner?.getAttribute('aria-describedby') === tip.id) owner.removeAttribute('aria-describedby')
    if (owner?.matches('button')) owner.setAttribute('aria-expanded','false')
    owner = null
    tip.hidden = true
  }
  function part(type,value) {
    const el = document.createElement(type)
    el.textContent = value
    tip.append(el)
  }
  function show(anchor, control) {
    hide()
    if (control.closest('[inert],[hidden]')) return
    owner = control
    const url = new URL(anchor.href)
    const local = url.origin === location.origin ? index.get(url.pathname) : null
    const key = url.pathname.match(/^\/(?:en\/)?projects\/([^/]+)\/$/)?.[1]
    tip.replaceChildren()
    if (local && covers.includes(key)) {
      const img = new Image()
      img.alt = ''
      img.src = imageURL(key)
      tip.append(img)
    }
    const github = url.hostname === 'github.com'
    const path = url.pathname.split('/').filter(Boolean)
    const repo = github && path.length >= 2 ? path.slice(0,2).join(' / ') : ''
    const title = local?.textContent || anchor.textContent.trim() || anchor.getAttribute('aria-label') || url.hostname
    const file = path.slice(2).map(segment => /^[0-9a-f]{40}$/i.test(segment) ? segment.slice(0,7) : segment).join(' / ')
    const normal = value => value.toLowerCase().replace(/[^a-z0-9]/g,'')
    const topic = normal(one('.note-head h1')?.textContent || '')
    const related = repo && normal(path[1]).length > 3 && topic.includes(normal(path[1]))
    const summary = related && one('.note-head > p')?.textContent
    const detail = local?.dataset.words || summary || anchor.title || (repo ? file : url.pathname)
    part('small',local ? 'SEREN   /   '+path.at(-1) : url.hostname)
    part('strong',repo || title)
    if (repo && repo !== title) part('p',title)
    if (detail && detail !== '/' && detail !== title) part('p',detail.length > 155 ? detail.slice(0,155)+'…' : detail)
    tip.hidden = false
    if (!control.hasAttribute('aria-describedby')) control.setAttribute('aria-describedby',tip.id)
    if (control.matches('button')) control.setAttribute('aria-expanded','true')
    place()
  }
  function place(r = owner.getBoundingClientRect()) {
    const w = tip.offsetWidth, h = tip.offsetHeight
    const edge = innerWidth > 900 && innerHeight >= 570 ? 90 : 10
    const above = r.top - edge
    const below = innerHeight - r.bottom - 10
    const top = above >= h + 9 || above > below ? r.top - h - 9 : r.bottom + 9
    tip.style.left = Math.max(10,Math.min(innerWidth-w-10,r.left+r.width/2-w/2))+'px'
    tip.style.top = Math.max(edge,Math.min(innerHeight-h-10,top))+'px'
  }
  const leave = () => { cancel(); if (!keyboard()) timer = setTimeout(hide,170) }
  for (const a of links) {
    a.addEventListener('pointerenter',e => {
      if (e.pointerType !== 'mouse' || !fine.matches || keyboard()) return
      cancel()
      timer = setTimeout(()=>{ if (a.matches(':hover')) show(a,a) },460)
    })
    a.addEventListener('pointerleave',e => { if (e.pointerType === 'mouse') leave() })
    a.addEventListener('focus',()=>{ if (a.matches(':focus-visible')) show(a,a) })
    a.addEventListener('blur',hide)
    // Isolate touch previews from the primary tap. Do not insert controls
    // in the middle of inline prose, tables or the article footer grid.
    if (a.parentElement.matches('li,p') && a.parentElement.textContent.trim() === a.textContent.trim()) {
      const button = document.createElement('button')
      button.className = 'silver-peek'
      button.type = 'button'
      button.setAttribute('aria-label',label('預覽','Preview')+' · '+a.textContent.trim())
      button.setAttribute('aria-expanded','false')
      button.innerHTML = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 12Q12-3 22 12 12 27 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>'
      button.addEventListener('click',()=>owner === button ? hide() : show(a,button))
      button.addEventListener('blur',hide)
      a.after(button)
    }
  }
  tip.addEventListener('pointerenter',cancel)
  tip.addEventListener('pointerleave',leave)
  document.addEventListener('keydown',e=>{ if (e.key === 'Escape') hide() })
  document.addEventListener('pointerdown',e=>{ if (!owner?.contains(e.target) && !tip.contains(e.target)) hide() })
  addEventListener('pagehide',hide)
  addEventListener('resize',hide)
  // Tabbing to an off-screen citation also scrolls the page. Keep its
  // description beside the focused link until it leaves the viewport.
  addEventListener('scroll',()=>{
    if (!owner) return
    if (!keyboard()) return hide()
    const r = owner.getBoundingClientRect()
    if (r.bottom < 0 || r.top >= innerHeight) hide()
    else place(r)
  },{passive:true})
}

function setupCopy() {
  // Show success only after the original clipboard handler confirms it.
  for (const b of all('[data-snippet],.copy-address')) {
    const text = b.matches('.copy-address') ? one('.copy-result') : one('span',b)
    if (!text) continue
    new MutationObserver(()=>{
      b.classList.toggle('silver-copied',/已複製|copied/i.test(text.textContent) && !/manually/i.test(text.textContent))
    }).observe(text,{childList:true,subtree:true,characterData:true})
  }
}

function setupMarkets() {
  if (!one('.view-finance')) return
  // Animate the real value as a single roll. Never interpolate a price,
  // change its precision, or add transient numbers to the accessible text.
  const selector = '.ticker strong,.lab-facts strong,.option-tape strong,.stock-metrics strong,.event-values strong,.macro-item strong,.ratio-pair b,.evidence-row b,.price-path polyline,.desk-plot polyline'
  const last = new Map(), timers = new WeakMap()
  const seen = new IntersectionObserver(entries=>{
    for (const {target:el,isIntersecting} of entries) {
      if (!isIntersecting) continue
      seen.unobserve(el)
      if (!active() || document.hidden || !el.isConnected || el.getBoundingClientRect().height === 0) continue
      const line = el.localName === 'polyline'
      const value = line ? el.getAttribute('points') : el.textContent.trim()
      if (!value || !/\d/.test(value)) continue
      const parent = el.closest('.ticker,.macro-item,.evidence-row,.option-tape a,div,section')
      const key = (el.closest('[id]')?.id || '')+'|'+(parent?.querySelector('small,span')?.textContent || parent?.textContent.split(value)[0].slice(-42))+'|'+el.localName
      if (last.get(key) === value) continue
      if (last.size > 320) last.clear()
      last.set(key,value)
      if (line) el.setAttribute('pathLength','1')
      if (el.classList.contains('silver-tick')) {
        // Updates can arrive before the previous visual cue expires.
        for (const animation of el.getAnimations()) {
          if (['quote-in','price-in'].includes(animation.animationName)) animation.currentTime = 0
        }
      }
      clearTimeout(timers.get(el))
      el.classList.add('silver-tick')
      timers.set(el,setTimeout(()=>el.classList.remove('silver-tick'),760))
    }
  })
  const watch = node => {
    if (node.nodeType !== 1) return
    if (node.matches(selector)) seen.observe(node)
    for (const item of all(selector,node)) seen.observe(item)
  }
  for (const region of all('main,#finance-dialog').filter(el=>el.matches('main') || !el.closest('main'))) {
    watch(region)
    new MutationObserver(records=>{
      for (const {target,addedNodes,removedNodes} of records) {
        if (target.nodeType === 3) {
          if (target.parentElement?.matches(selector)) seen.observe(target.parentElement)
          continue
        }
        if (target.matches(selector)) seen.observe(target)
        for (const child of addedNodes) watch(child)
        for (const child of removedNodes) {
          if (child.nodeType !== 1) continue
          seen.unobserve(child)
          for (const item of all(selector,child)) seen.unobserve(item)
        }
      }
    }).observe(region,{childList:true,characterData:true,subtree:true})
  }
}

function init() {
  if (!reading) {
    setupCovers()
    setupLight()
    if ('ResizeObserver' in window) setupTracks()
    if ('IntersectionObserver' in window) setupMarkets()
  } else setupPreviews()
  setupCopy()
}

async function ready() {
  if (document.readyState === 'loading' || (!one('.season-controls') && document.readyState !== 'complete')) {
    await new Promise(resolve => {
      addEventListener('DOMContentLoaded',resolve,{once:true})
      addEventListener('load',resolve,{once:true})
    })
  }
  const style = one('#seren-motion-css')
  if (!style || style.sheet) init()
  else style.addEventListener('load',init,{once:true})
}
ready()
