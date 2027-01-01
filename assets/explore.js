// Older pages have a local title list. Merge new notes by path when a query needs full text.
const one=s=>document.querySelector(s)
const finder=one('#finder'),query=finder.querySelector('input')
const list=[...finder.querySelectorAll('a')]
const en=document.documentElement.lang.startsWith('en')
const base=en?'/en/':'/'
// A whitespace-delimited word containing both character classes can match
// either one. The common file includes those words, titles and other sections.
let tasks=new Map(), loaded=new Set(), words=Object.create(null), revision, notePaths
let reload=false, failed=false, local
function parts(q){
  const need=['data']
  if(!en){
    const terms=q?.toLowerCase().split(/\s+/)
    if(!terms||terms.some(t=>/^[\x00-\x7f]+$/.test(t)))need.push('ascii')
    if(!terms||terms.some(t=>/^[^\x00-\x7f]+$/.test(t)))need.push('unicode')
  }
  return need
}
export function available(q){
  return parts(q).every(name=>loaded.has(name))?words:null
}
function prepare(){
  local=new Map(list.map(a=>[a,(a.textContent+' '+(a.dataset.words||'')).toLowerCase()]))
}
prepare()
function restoreTitles(data){
  const byPath=new Map(list.map(a=>[a.pathname,a]))
  const fragment=document.createDocumentFragment()
  const fresh=[]
  for(const [path,text] of Object.entries(data)){
    if(!path.startsWith(base+'blog/')||!/^\/(?:en\/)?blog\/[a-z0-9_-]+\/$/.test(path)||!text.includes('\n'))continue
    const title=text.slice(0,text.indexOf('\n'))
    let link=byPath.get(path)
    if(!link){
      link=document.createElement('a')
      link.href=path
      fresh.push(link)
      fragment.append(link)
    }
    if(link.textContent!==title)link.textContent=title
  }
  if(fresh.length){
    list[0].before(fragment)
    list.unshift(...fresh)
  }
  prepare()
}
const version='/#search-parts'
function fetchPart(name){
  if(loaded.has(name))return null
  if(!tasks.has(name)){
    const cache=tasks
    const task=fetch(base+'assets/search-'+name+'.json',reload?{cache:'reload'}:{}).then(response=>{
      if(!response.ok)throw Error('Search unavailable')
      return response.json()
    }).then(data=>{
      if(!data||typeof data!=='object'||Array.isArray(data)||!Object.keys(data).length||
        Object.entries(data).some(([k,v])=>!/^\/(?!\/)[\w/#-]*$/.test(k)||typeof v!=='string'))
        throw Error('Invalid search data')
      return data
    }).catch(error=>{cache.delete(name);throw error})
    cache.set(name,task)
  }
  return tasks.get(name)
}
function invalidate(){
  // Never silently merge revisions on opposite sides of a deployment.
  tasks=new Map()
  loaded=new Set()
  words=Object.create(null)
  notePaths=revision=null
  reload=true
  throw Error('Reload search data')
}
export function loadWords(q){
  const names=parts(q), current=tasks
  if(finder.open)failed=false
  return Promise.all(names.map(fetchPart)).then(data=>{
    if(current!==tasks)return null
    if(!loaded.has('data')){
      const common=data[0]
      notePaths=Object.keys(common).filter(path=>common[path].includes('\n')&&path.startsWith(base+'blog/'))
      revision=common[version]
      if(!notePaths.length||(!en&&!revision))invalidate()
    }
    for(const part of data.slice(1)){
      if(part&&(part[version]!==revision||notePaths.some(path=>!Object.hasOwn(part,path))||
         Object.keys(part).length!==notePaths.length+1))invalidate()
    }
    if(!loaded.has('data'))restoreTitles(data[0])
    for(const [i,name] of names.entries()){
      if(loaded.has(name))continue
      for(const [path,text] of Object.entries(data[i])){
        if(path!==version)words[path]=(words[path]?words[path]+' ':'')+text.toLowerCase()
      }
      loaded.add(name)
      tasks.delete(name)
    }
    if(finder.open)filter()
    return words
  }).catch(()=>{
    if(finder.open&&query.value===q)failed=true
    if(finder.open)filter()
    return null
  })
}
function filter(){
  const data=available(query.value)
  const terms=query.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
  let count=0
  for(const a of list){
    const hidden=!terms.every(t=>local.get(a).includes(t)||data?.[a.getAttribute('href')]?.includes(t))
    if(hidden!==a.hidden)a.hidden=hidden
    if(!hidden)count++
  }
  const status=finder.querySelector('output')
  if(terms.length&&!data){
    status.textContent=failed?(en?'Full text unavailable. Local matches '+count:'全文暫時無法載入，本頁符合 '+count+' 筆'):(en?'Searching full text…':'正在搜尋全文…')
  }else status.textContent=count?(en?count+(count===1?' result':' results'):count+' 筆結果'):(en?'No results. Try “networks” or “SQLite”.':'找不到符合的內容，試試「網絡」或「SQLite」。')
}
function search(){
  if(query.value.trim()&&!available(query.value))loadWords(query.value)
  filter()
  finder.scrollTop=0
}
// Keep the query in sight when the on-screen keyboard reduces the visual viewport.
const compactSearch=matchMedia('(max-width:900px), (pointer:coarse) and (max-width:1024px)')
let fitFrame=0
function queueFit(){
  if (!fitFrame) fitFrame=requestAnimationFrame(fitFinder)
}
function fitFinder(){
  fitFrame=0
  const view = window.visualViewport
  if (!finder.open || !view || !compactSearch.matches || Math.abs(view.scale-1)>.01) {
    finder.style.removeProperty('max-height')
    finder.style.removeProperty('top')
    return
  }
  finder.style.maxHeight = Math.max(72, Math.floor(view.height)-24) + 'px'
  finder.style.top = Math.max(0,Math.round(view.offsetTop)) + 'px'
}
function openSearch(){
  finder.showModal()
  finder.scrollTop=0
  query.select()
  activate()
}
export function activate(){
  search()
  fitFinder()
  window.visualViewport?.addEventListener('resize',queueFit)
  window.visualViewport?.addEventListener('scroll',queueFit)
}
finder.addEventListener('close',()=>{
  cancelAnimationFrame(fitFrame)
  window.visualViewport?.removeEventListener('resize',queueFit)
  window.visualViewport?.removeEventListener('scroll',queueFit)
  fitFinder()
})

document.querySelector('#search-open').onclick=openSearch
finder.querySelector('button').onclick=()=>finder.close()
finder.onclick=e=>{if(e.target===finder||e.target.closest('a'))finder.close()}
query.oninput=e=>{if(!e.isComposing)search()}
query.oncompositionend=search
query.onkeydown=async e=>{
 if(e.key==='Enter' && !e.isComposing && e.keyCode!==229){
   e.preventDefault()
   const value=query.value
   if(value.trim()&&!available(value)&&!await loadWords(value))return
   if(finder.open&&value===query.value)list.find(a=>!a.hidden)?.click()
 }
}
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.target.closest('input,textarea,select,[contenteditable]')&&!document.querySelector('dialog[open]')){e.preventDefault();openSearch()}
})
for(const button of document.querySelectorAll('[data-copy]')){
 button.onclick=async()=>{
  try{await navigator.clipboard.writeText(location.href);button.textContent=en?'Link copied':'已複製連結'}catch{button.textContent=en?'Copy the URL in your browser':'請複製網址列的連結'}
 }
}
const article=document.querySelector('.article-content')
if(article && document.querySelector('#reading')){
 const meter=document.querySelector('#reading')
 let readingFrame=0
 function progress(){
   if (readingFrame) return
   readingFrame=requestAnimationFrame(()=>{
     readingFrame=0
     const {top,height}=article.getBoundingClientRect()
     const value=Math.min(1,Math.max(0,(innerHeight-top)/Math.max(1,height)))
     if (value!==meter.value) meter.value=value
   })
 }
 addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);new ResizeObserver(progress).observe(article);progress()
 const size=document.querySelector('#size')
 function setSize(large){article.classList.toggle('large',large);size.setAttribute('aria-pressed',String(large));size.textContent=large?'標準字級':'放大字級';progress()}
 try{setSize(localStorage.getItem('large-type')==='1')}catch{}
 size.onclick=()=>{setSize(!article.classList.contains('large'));try{localStorage.setItem('large-type',article.classList.contains('large')?'1':'0')}catch{}}
}

// List and dialog share a single controller, cached text and in-flight requests.
if(one('#entries')&&one('#note-tools')?.hidden){
  const field=one('#note-query'), bar=one('#note-tools'), count=one('#note-count')
  const buttons=[...document.querySelectorAll('[data-topic-filter]')]
  const options=[...bar.querySelectorAll('input')], reset=one('#note-reset')
  const links=new Map(list.map(a=>[a.pathname,a]))
  const rows=[...document.querySelectorAll('.entry')].map(row=>({
    row, path:row.pathname, title:row.querySelector('h2').textContent.toLowerCase(),
    material:row.querySelector('.entry-meta').dataset.material?.split(' ')||[],
    text:[row.textContent,links.get(row.pathname)?.dataset.words].join(' ').toLowerCase()
  }))
  let topic='', pending='', unavailable='', attempt=0
  async function request(q){
    const id=++attempt
    pending=q
    unavailable=''
    const data=await loadWords(q)
    if(attempt!==id)return
    pending=''
    unavailable=data?'':q
    render()
  }
  function render(write=false){
    const q=field.value.trim(), terms=q.toLowerCase().split(/\s+/).filter(Boolean)
    const selected=options.filter(b=>b.checked).map(b=>b.value)
    const titleOnly=selected.includes('title'), full=q&&!titleOnly
    const active=!!(q||topic||selected.length)
    const data=full&&available(q)
    if(!full||data){
      attempt++
      pending=unavailable=''
    }else if(pending!==q&&unavailable!==q)request(q)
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
    const loading=full&&!data&&pending===q, partial=full&&!data&&unavailable===q
    const status=en?(active?'Matches ':'Total ')+n+(n===1?' note':' notes'):(active?'符合條件 ':'共 ')+n+' 篇'
    const message=loading?(en?'Searching full text…':'正在搜尋全文…'):partial?(en?'Full text unavailable. Local matches '+n:'全文暫時無法載入，僅顯示本頁符合的 '+n+' 篇'):status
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
    if(e.key!=='Enter'||e.isComposing||e.keyCode===229||!field.value.trim()||pending||unavailable)return
    const shown=rows.filter(({row})=>!row.hidden)
    if(shown.length===1){e.preventDefault();shown[0].row.click()}
  }
  bar.onchange=()=>render(true)
  one('#note-retry').onclick=()=>request(field.value.trim())
  one('#no-match button').onclick=reset.onclick=clear
  bar.hidden=false
  addEventListener('pageshow',init)
  addEventListener('popstate',init)
  init()
}
