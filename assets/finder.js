// Section pages keep their own titles. Load the full index only for nonempty queries.
const one = s=>document.querySelector(s)
const finder=one('#finder'), query=finder.querySelector('input')
const english=document.documentElement.lang.startsWith('en')
const initial=[...finder.querySelectorAll('a')]
let engine
function load(){
  return engine ||= import('/assets/explore.js?v=research-2').then(api=>{
    document.removeEventListener('keydown',shortcut)
    return api
  }).catch(()=>{engine=null;return null})
}
function titles(){
  const terms=query.value.toLowerCase().trim().split(/\s+/)
  let count=0
  for(const a of initial){
    a.hidden=!terms.every(term=>a.textContent.toLowerCase().includes(term))
    if(!a.hidden)count++
  }
  finder.querySelector('output').textContent=english?count+' title matches':count+' 筆標題符合'
}
function open(){
  finder.showModal()
  query.select()
  titles()
  load().then(api=>{if(api&&finder.open)api.activate()})
}
function shortcut(e){
  if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.target.closest('input,textarea,select,[contenteditable]')&&!one('dialog[open]')){
    e.preventDefault()
    open()
  }
}
one('#search-open').onclick=open
finder.querySelector('button').onclick=()=>finder.close()
finder.onclick=e=>{if(e.target===finder||e.target.closest('a'))finder.close()}
query.oninput=()=>{titles();finder.scrollTop=0}
query.onkeydown=e=>{
  if(e.key!=='Enter'||e.isComposing||e.keyCode===229)return
  e.preventDefault()
  const value=query.value
  load().then(async api=>{
    if(api&&value.trim())await api.loadWords()
    if(finder.open&&value===query.value)finder.querySelector('a:not([hidden])')?.click()
  })
}
document.addEventListener('keydown',shortcut)

if(one('#entries')&&one('#note-tools')){
  const field=one('#note-query'), bar=one('#note-tools'), count=one('#note-count')
  const buttons=[...document.querySelectorAll('[data-topic-filter]')]
  const options=[...bar.querySelectorAll('input')], reset=one('#note-reset')
  const links=new Map(initial.map(a=>[a.pathname,a]))
  const rows=[...document.querySelectorAll('.entry')].map(row=>({
    row, path:row.pathname, title:row.querySelector('h2').textContent.toLowerCase(),
    material:row.querySelector('.entry-meta').dataset.material?.split(' ')||[],
    text:[row.textContent,links.get(row.pathname)?.dataset.words].join(' ').toLowerCase()
  }))
  let topic='', data=null, busy=false, failed=false
  async function request(){
    busy=true
    failed=false
    const api=await load()
    data=api?await api.loadWords():null
    busy=false
    failed=!data
    render()
  }
  function render(write=false){
    const q=field.value.trim(), terms=q.toLowerCase().split(/\s+/).filter(Boolean)
    const selected=options.filter(b=>b.checked).map(b=>b.value)
    const titleOnly=selected.includes('title'), full=q&&!titleOnly
    const active=!!(q||topic||selected.length)
    if(full&&!data&&!busy&&!failed)request()
    for(const button of buttons){
      const val=String(button.dataset.topicFilter===topic)
      if(button.getAttribute('aria-pressed')!==val)button.setAttribute('aria-pressed',val)
    }
    let n=0
    for(const {row,path,title,material,text} of rows){
      const show=(!topic||row.dataset.topic===topic)&&
        selected.every(kind=>kind==='title'||material.includes(kind))&&
        terms.every(t=>titleOnly?title.includes(t):text.includes(t)||data?.[path]?.includes(t))
      if(row.hidden===show)row.hidden=!show
      if(show)n++
    }
    const loading=full&&busy, partial=full&&failed
    const status=english?(active?'Matches ':'Total ')+n+(n===1?' note':' notes'):(active?'符合條件 ':'共 ')+n+' 篇'
    const message=loading?(english?'Searching full text…':'正在搜尋全文…'):partial?(english?'Full text unavailable. Local matches '+n:'全文暫時無法載入，僅顯示本頁符合的 '+n+' 篇'):status
    if(count.textContent!==message)count.textContent=message
    const empty=one('#no-match'), retry=one('#note-retry')
    if(empty.hidden!==!!(n||loading||partial))empty.hidden=!!(n||loading||partial)
    if(retry.hidden===!!partial)retry.hidden=!partial
    if(reset.hidden===active)reset.hidden=!active
    if(write){
      const url=new URL(location.href)
      for(const [name,value] of Object.entries({q,topic,only:selected.join(',')})){
        if(value)url.searchParams.set(name,value)
        else url.searchParams.delete(name)
      }
      if(url.href!==location.href)history.replaceState(history.state,'',url)
    }
  }
  function init(){
    const p=new URLSearchParams(location.search)
    field.value=p.get('q')||''
    topic=buttons.some(b=>b.dataset.topicFilter===p.get('topic'))?p.get('topic'):''
    for(const b of options)b.checked=(p.get('only')||'').split(',').includes(b.value)
    render()
  }
  function clear(){
    field.value=topic=''
    for(const b of options)b.checked=false
    render(true)
    field.focus()
  }
  for(const button of buttons)button.onclick=()=>{topic=button.dataset.topicFilter;render(true)}
  field.oninput=e=>{if(!e.isComposing)render(true)}
  field.oncompositionend=()=>render(true)
  field.onkeydown=e=>{
    if(e.key!=='Enter'||e.isComposing||e.keyCode===229||!field.value.trim()||busy||failed)return
    const shown=rows.filter(({row})=>!row.hidden)
    if(shown.length===1){e.preventDefault();shown[0].row.click()}
  }
  bar.onchange=()=>render(true)
  one('#note-retry').onclick=request
  one('#no-match button').onclick=reset.onclick=clear
  bar.hidden=false
  addEventListener('pageshow',init)
  addEventListener('popstate',init)
  init()
}
