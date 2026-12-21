// Navigation only. Each article and every chapter link also work without scripting.
(() => {
  const grid = document.querySelector('.sx-grid')
  if (!grid) return
  const index = grid.querySelector('.sx-index')
  const groups = Array.from(index.querySelectorAll('.sx-group'))
  const wide = matchMedia('(min-width: 1180px)')
  const companion = grid.querySelector('.sx-companion')
  const desktop = matchMedia(companion ? '(min-width: 980px)' : '(min-width: 1180px)')

  // Keep all chapter headings reachable on shorter displays.
  const compact = matchMedia('(max-height: 1110px)')
  function adjustIndex() {
    for (const group of groups) {
      const list = group.querySelector('ol')
      const small = groups.length >= 4 && compact.matches && desktop.matches
      const collapsed = group.dataset.manual === 'closed' ||
        (small && !group.dataset.manual && !group.classList.contains('is-here'))
      if (collapsed && list.contains(document.activeElement)) continue
      list.hidden = collapsed
      group.querySelector('button').setAttribute('aria-expanded', String(!collapsed))
    }
  }
  compact.addEventListener('change', adjustIndex)
  desktop.addEventListener('change', adjustIndex)
  for (const group of groups) {
    const button = group.querySelector('button')
    const list = group.querySelector('ol')
    button.addEventListener('click', () => {
      group.dataset.manual = list.hidden ? 'open' : 'closed'
      list.hidden = !list.hidden
      button.setAttribute('aria-expanded', String(!list.hidden))
    })
  }
  index.addEventListener('focusout', () => requestAnimationFrame(adjustIndex))
  adjustIndex()
  index.classList.add('is-ready')
  function reveal(container, link) {
    if (!link || !container.clientHeight || container.contains(document.activeElement)) return
    const box = container.getBoundingClientRect()
    const target = link.getBoundingClientRect()
    if (target.top < box.top || target.bottom > box.bottom)
      container.scrollTop += target.top - box.top - (box.height - target.height) * .42
  }
  if (!companion) {
    const toc = grid.querySelector('.contents nav')
    const panel = grid.querySelector('.outline')
    const selected = index.querySelector('[aria-current="page"]')
    const position = () => {
      if (wide.matches) {
        reveal(index, selected)
        reveal(panel, toc.querySelector('[aria-current]'))
      }
    }
    new MutationObserver(() => {
      if (wide.matches) reveal(panel, toc.querySelector('[aria-current]'))
    }).observe(toc, {subtree: true, attributes: true, attributeFilter: ['aria-current']})
    wide.addEventListener('change', position)
    addEventListener('pageshow', position)
    position()
    return
  }
  const chapters = groups.map(group => document.getElementById(group.dataset.target))
  const badge = companion.querySelector('.sx-bar span')
  const paths = chapters.map(chapter => {
    const copy = chapter.querySelector('.study-path').cloneNode(true)
    copy.hidden = true
    companion.append(copy)
    return copy
  })
  const en = document.documentElement.lang === 'en'
  let active = -1
  function setChapter(i) {
    if (active === i) return
    if (companion.contains(document.activeElement)) return
    active = i
    groups.forEach((group, n) => {
      group.classList.toggle('is-here', i === n)
      const link = group.querySelector('.sx-section a')
      if (n === i) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
      paths[n].hidden = i !== n
    })
    const number = String(i + 1).padStart(2, '0')
    badge.textContent = en ? 'Chapter ' + number : '第 ' + number + ' 章'
    companion.dataset.chapter = String(i + 1)
    adjustIndex()
    companion.scrollTop = 0
    if (desktop.matches) reveal(index, groups[i].querySelector('.sx-section'))
  }
  let pending = false
  function track() {
    if (pending) return
    pending = true
    requestAnimationFrame(() => {
      pending = false
      if (!desktop.matches) return
      const line = Math.max(135, Math.min(innerHeight * .29, 285))
      let i = chapters.length - 1
      while (i > 0 && chapters[i].getBoundingClientRect().top > line) i--
      setChapter(i)
    })
  }
  companion.addEventListener('focusout', track)
  addEventListener('scroll', track, {passive:true})
  addEventListener('resize', track)
  addEventListener('pageshow', track)
  setChapter(0)
  grid.classList.add('with-path')
  track()
})()
