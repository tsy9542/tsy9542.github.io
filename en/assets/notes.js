const one=s=>document.querySelector(s)
const many=s=>[...document.querySelectorAll(s)]
if(one('#entries')){
  const rows=many('.entry'), buttons=many('[data-topic-filter]'), field=one('#note-query')
  let text,ready=false
  function index(terms){
    // Legacy HTML can still pair this module with the earlier DOM-backed search.
    const links=terms ? null : new Map(many('#finder a').map(a=>[a.pathname,a]))
    text=new Map(rows.map(row=>{
      const link=links?.get(row.pathname)
      const extra=terms?.get(row.pathname)||[link?.textContent,link?.dataset.words].join(' ')
      return [row,(row.textContent+' '+extra).normalize('NFKC').toLowerCase()]
    }))
  }
  index()
  function requestTerms(){
    if(!ready)document.dispatchEvent(new Event('tsy-terms-needed'))
  }
  document.addEventListener('tsy-terms-ready',e=>{
    ready=true
    index(e.detail)
    refresh()
  },{once:true})
  field.addEventListener('focus',requestTerms)
  let topic=''
  function refresh(write=false){
    for(const button of buttons)button.setAttribute('aria-pressed',String(button.dataset.topicFilter===topic))
    const q=field.value.trim(), terms=q.normalize('NFKC').toLowerCase().split(/\s+/)
    if(q)requestTerms()
    let count=0
    for(const row of rows){
      const content=text.get(row)
      row.hidden=Boolean((topic&&row.dataset.topic!==topic)||!terms.every(term=>content.includes(term)))
      if(!row.hidden)count++
    }
    one('#note-count').textContent=(topic||q?'Matches '+count:'Total '+count)+' notes'
    one('#no-match').hidden=!!count
    if(write){
      const url=new URL(location.href)
      for(const [name,value] of Object.entries({q,topic})) value?url.searchParams.set(name,value):url.searchParams.delete(name)
      history.replaceState(null,'',url)
    }
  }
  function init(){
    const p=new URLSearchParams(location.search)
    field.value=p.get('q')||''
    topic=buttons.some(b=>b.dataset.topicFilter===p.get('topic'))?p.get('topic'):''
    refresh()
  }
  for(const button of buttons)button.onclick=()=>{topic=button.dataset.topicFilter;refresh(true)}
  field.oninput=()=>refresh(true)
  one('#no-match button').onclick=()=>{field.value='';topic='';refresh(true);field.focus()}
  addEventListener('pageshow',init);init()
}
if(one('.reader')){
  const sections=many('.article-content h2'), links=many('.contents nav a'), panel=one('.contents')
  const compact=matchMedia('(max-width: 900px), (max-width: 1024px) and (pointer:coarse) and (max-height:540px)')
  function layout(){panel.open=!compact.matches}
  layout();compact.addEventListener('change',layout)
  for(const a of links)a.onclick=()=>{if(compact.matches)panel.open=false}
  // The collapsed mobile outline has no scroll work. Resync on opening.
  let frame=0, current=null
  function update(){
    if (frame || !panel.open) return
    frame=requestAnimationFrame(()=>{
      frame=0
      if (!panel.open) return
      let low=0, high=sections.length, line=innerHeight*.28
      while (low<high) {
        const mid=(low+high)>>>1
        if (sections[mid].getBoundingClientRect().top<line) low=mid+1
        else high=mid
      }
      const next=links[Math.max(0,low-1)]
      if (current===next) return
      current?.removeAttribute('aria-current')
      next?.setAttribute('aria-current','location')
      current=next
    })
  }
  function syncOutline(){
    if (panel.open) {
      addEventListener('scroll',update,{passive:true})
      update()
    } else removeEventListener('scroll',update)
  }
  panel.addEventListener('toggle',syncOutline)
  addEventListener('resize',update)
  addEventListener('pageshow',syncOutline)
  syncOutline()
  for(const button of many('[data-snippet]')){
    let timer
    button.onclick=async()=>{
      const code=button.closest('figure,.audit-choice').querySelector('code'),label=button.querySelector('span')
      try{
        await navigator.clipboard.writeText(code.textContent)
        label.textContent='Copied'
      }catch{
        const range=document.createRange();range.selectNodeContents(code)
        getSelection().removeAllRanges();getSelection().addRange(range)
        label.textContent='Selected, please copy'
      }
      clearTimeout(timer)
      timer=setTimeout(()=>{label.textContent='Copy'},2200)
    }
  }
  for(const demo of many('.ferry-demo')){
    const list=demo.querySelector('[data-list]'),form=demo.querySelector('form'),result=form.querySelector('output')
    list.onclick=()=>{
      form.hidden=!form.hidden
      list.setAttribute('aria-expanded',String(!form.hidden))
    }
    form.oninput=()=>{result.textContent=''}
    form.onreset=()=>{form.oninput();form.hidden=true;list.setAttribute('aria-expanded','false');list.focus()}
    form.onsubmit=e=>{
      e.preventDefault()
      const {boat,ride,buffer}=form.elements
      const [h,m]=boat.value.split(':').map(Number)
      const minutes=h*60+m,travel=ride.valueAsNumber,checkin=buffer.valueAsNumber
      const total=minutes-travel-checkin,day=Math.floor(total/1440),clock=total-day*1440
      const pad=n=>String(n).padStart(2,'0')
      const date=day===0?'today':day===-1?'the previous day':`Earlier by ${-day} days`
      const time=`${pad(Math.floor(clock/60))}:${pad(clock%60)}`
      result.textContent=`Leave ${date} at ${time}
Inputs　${minutes} − ${travel} − ${checkin} ＝ ${total} min
Output　day_offset = ${day}, time = ${time}`
    }
    demo.hidden=false
  }
  for(const demo of many('.latency-demo')){
    const count=demo.querySelector('input'),chance=demo.querySelector('select')
    function calculate(){
      const n=count.valueAsNumber,p=Number(chance.value)
      // Complement of the event that every independent request finishes in time.
      const pct=100*(1-(1-p)**n)
      demo.querySelector('[data-fanout]').textContent=n
      demo.querySelector('output').value=pct.toFixed(2)+'%'
      demo.querySelector('.probability i').style.width=pct+'%'
    }
    count.oninput=chance.onchange=calculate
    calculate()
    demo.hidden=false
  }
  for(const demo of many('.replay')){
    let attempts=0,raw=[],unique=new Set()
    function run(reset=false){
      if(reset){attempts=0;raw=[];unique.clear()}
      attempts++
      for(const id of ['A','B','C']){raw.push(id);unique.add(id)}
      demo.querySelectorAll('b').forEach((el,i)=>el.textContent=[attempts,raw.length,unique.size][i])
    }
    demo.querySelector('[data-retry]').onclick=()=>run()
    demo.querySelector('[data-reset]').onclick=()=>run(true)
    run()
  }
}

// Switches between literal commands. Never executes them or reads local files.
for (const panel of document.querySelectorAll('.audit-picker')) {
  const fields = panel.querySelector('fieldset')
  const choices = [...panel.querySelectorAll('.audit-choice')]
  function choose() {
    const index = Number(fields.querySelector('input:checked').value)
    choices.forEach((choice, i) => {
      choice.hidden = i !== index
      choice.querySelector('[data-snippet]').hidden = false
    })
  }
  fields.addEventListener('change', choose)
  addEventListener('pageshow', choose)
  choose()
  fields.hidden = false
}

// Without JS every term remains an ordinary in-page link to its definition.
// One viewport-level popover avoids clipping at table edges and on phones.
const terms = document.querySelectorAll('.note-term')
if (terms.length) {
  const bubble = document.createElement('div')
  const title = document.createElement('b')
  const english = document.createElement('span')
  const explanation = document.createElement('div')
  english.lang = 'en'
  bubble.className = 'term-pop'
  bubble.setAttribute('role','tooltip')
  bubble.id = 'note-tip'
  bubble.hidden = true
  bubble.append(title,' ',english,explanation)
  document.body.append(bubble)
  let active, pinned = false, timer, frame
  function closeTip() {
    clearTimeout(timer)
    if (!active) return
    active.removeAttribute('data-shown')
    active.setAttribute('aria-describedby',active.hash.slice(1))
    bubble.hidden = true
    active = null
    pinned = false
  }
  function place() {
    if (!active) return
    const width = document.documentElement.clientWidth
    const height = window.innerHeight
    const r = active.getBoundingClientRect()
    if (r.bottom <= 0 || r.top >= height || r.right <= 0 || r.left >= width) return closeTip()
    const gap = 9, edge = 12
    const above = r.top - gap - edge, below = height - r.bottom - gap - edge
    bubble.style.maxHeight = Math.max(70,above,below)+'px'
    const h = bubble.offsetHeight, w = bubble.offsetWidth
    const left = Math.max(edge,Math.min(width - w - edge,r.left + r.width/2 - w/2))
    const top = (below >= h || below >= above) ? r.bottom + gap : r.top - h - gap
    bubble.style.left = left+'px'
    bubble.style.top = Math.max(edge,Math.min(height-h-edge,top))+'px'
  }
  function schedule() {
    if (!active || frame) return
    frame = requestAnimationFrame(() => { frame = null; place() })
  }
  function showTip(term) {
    clearTimeout(timer)
    if (active === term) return
    closeTip()
    const dd = document.getElementById(term.hash.slice(1))
    if (!dd) return
    active = term
    title.textContent = term.textContent
    english.hidden = true
    explanation.textContent = dd.textContent
    active.setAttribute('data-shown','')
    active.setAttribute('aria-describedby',bubble.id)
    bubble.hidden = false
    place()
  }
  function leave() {
    clearTimeout(timer)
    timer = setTimeout(() => {
      if (!pinned && !active?.matches(':focus-visible')) closeTip()
    }, 200)
  }
  for (const term of terms) {
    term.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'touch') showTip(term)
    })
    term.addEventListener('pointerleave', leave)
    term.addEventListener('focus', () => showTip(term))
    term.addEventListener('blur', () => { if (active===term) closeTip() })
    term.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      if (active === term && pinned) return closeTip()
      showTip(term)
      pinned = true
    })
  }
  bubble.addEventListener('pointerenter', () => clearTimeout(timer))
  bubble.addEventListener('pointerleave', leave)
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeTip() })
  document.addEventListener('pointerdown', e => {
    if (active && !active.contains(e.target) && !bubble.contains(e.target)) closeTip()
  })
  addEventListener('scroll',schedule,{passive:true,capture:true})
  addEventListener('resize',schedule)
  addEventListener('pagehide',closeTip)
  document.querySelector('#size')?.addEventListener('click',schedule)
}
