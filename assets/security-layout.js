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
      while (i > 0 && (chapters[i].hidden || chapters[i].getBoundingClientRect().top > line)) i--
      if (chapters[i].hidden) i = chapters.findIndex(c => !c.hidden)
      if (i < 0) return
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


// The series remains a complete index and code samples stay selectable without JS.
;(() => {
  const en = document.documentElement.lang === 'en'
  const tools = document.querySelector('.sx-tools')
  if (tools) {
    const grid = tools.closest('.sx-grid')
    const field = tools.querySelector('input')
    const result = grid.querySelector('.sx-result')
    const modes = [...tools.querySelectorAll('button')]
    const chapters = [...grid.querySelectorAll('.sec-chapter')]
    const groups = [...grid.querySelectorAll('.sx-group')]
    const norm = s => s.normalize('NFKC').toLowerCase().replace(/[\s‐‑–—-]/g, '')
    const notes = chapters.map(c => [...c.querySelectorAll('.sec-item')].map(row => {
      const text = [c.querySelector('h2').textContent,row.textContent,row.dataset.keywords].map(norm)
      return { row, text }
    }))
    function display(n) {
      grid.classList.toggle('sx-compact', n === 0)
      modes.forEach((b,i) => b.setAttribute('aria-pressed', String(i === n)))
      dispatchEvent(new Event('resize'))
    }
    function search(){
      const terms = field.value.trim().split(/\s+/).map(norm).filter(Boolean)
      const active = terms.length > 0
      let count = 0
      for (const [i,rows] of notes.entries()) {
        let matches = 0
        for (const {row,text} of rows) {
          row.hidden = !terms.every(term => text.some(v => v.includes(term)))
          if (!row.hidden) matches++
        }
        chapters[i].hidden = !matches
        groups[i].classList.toggle('sx-dim',!matches)
        count += matches
      }
      grid.classList.toggle('sx-filtering',active)
      grid.classList.toggle('sx-empty',!count)
      result.hidden = !active
      result.querySelector('span').textContent = count
        ? (en ? count + ' of 25 notes' : '符合條件 ' + count + ' 篇，共 25 篇')
        : (en ? 'No matches. Try TLS or Python.' : '沒有符合的筆記，試試 TLS 或 Python。')
      dispatchEvent(new Event('resize'))
    }
    function clear() { field.value = ''; search() }
    field.addEventListener('input',search)
    result.querySelector('button').addEventListener('click',()=>{clear(); field.focus()})
    modes.forEach((b,n)=>b.addEventListener('click',()=>display(n)))
    // Restore hidden targets before following chapter links, even with an active query.
    grid.addEventListener('click',e=>{
      if(field.value && e.target.closest('a[href^="#chapter-"],.sx-extra')) clear()
    })
    addEventListener('hashchange',()=>{if (field.value && location.hash.startsWith('#chapter-')){
      clear()
      document.getElementById(location.hash.slice(1))?.scrollIntoView()
    }})
    tools.hidden = false
    display(0)
    search()
    addEventListener('pageshow',search)
  }
  for (const figure of document.querySelectorAll('.security-view .snippet')){
    const pre = figure.querySelector('pre')
    const wrap = document.createElement('button')
    wrap.type = 'button'
    wrap.className = 'sx-wrap'
    wrap.textContent = en ? 'Wrap' : '換行'
    wrap.setAttribute('aria-label',en?'Wrap long lines':'自動換行')
    const toggle = v => {
      pre.classList.toggle('sx-wrap-on',v)
      wrap.setAttribute('aria-pressed',String(v))
    }
    toggle(matchMedia('(max-width: 640px)').matches)
    wrap.addEventListener('click',()=>toggle(!pre.classList.contains('sx-wrap-on')))
    figure.querySelector('figcaption').insertBefore(wrap,figure.querySelector('[data-snippet]'))
  }
  const bank = document.querySelector('.term-bank')
  if (bank) {
    const show = () => {
      const target = document.getElementById(location.hash.slice(1))
      if (target && bank.contains(target)) bank.open=true
    }
    show()
    document.querySelector('.note-keywords a[href="#terms"]')?.addEventListener('click',()=>{
      bank.open = true
      if(matchMedia('(max-width: 900px)').matches) document.querySelector('.contents').open=false
    })
    addEventListener('hashchange',show)
  }
})()

// Normal links still open the full screenshot without JavaScript.
;(() => {
  if (!window.HTMLDialogElement || !document.querySelector('.lab-open')) return;
  const en = document.documentElement.lang.startsWith('en');
  const viewer = document.createElement('dialog');
  viewer.className = 'lab-view';
  viewer.setAttribute('aria-label', en ? 'Lab screenshot' : '實驗截圖');
  viewer.innerHTML = '<header><button type="button"></button><button type="button"></button></header><div tabindex="0"><img alt=""></div>';
  const [zoom,close] = viewer.querySelectorAll('button');
  const frame = viewer.querySelector('div'), image = viewer.querySelector('img');
  function resize(full) {
    frame.classList.toggle('full', full);
    zoom.textContent = full ? (en ? 'Fit to window' : '符合視窗') : (en ? 'Actual size' : '原始尺寸');
    frame.scrollTo(0,0);
  }
  image.onclick = zoom.onclick = () => resize(!frame.classList.contains('full'));
  close.textContent = en ? 'Close ×' : '關閉 ×';
  close.onclick = () => viewer.close();
  viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
  document.body.append(viewer);
  document.querySelectorAll('.lab-open').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      resize(false);
      viewer.showModal();
    });
  });
})();
