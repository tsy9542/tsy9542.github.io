// Older pages have a local title list. Merge new notes by path when a query needs full text.
const finder=document.querySelector('#finder'),query=finder.querySelector('input')
const list=[...finder.querySelectorAll('a')]
const en=document.documentElement.lang.startsWith('en')
const base=en?'/en/':'/'
// A whitespace-delimited word containing both character classes can match
// either one. The common file includes those words, titles and other sections.
const tasks=new Map(), loaded=new Set(), words=Object.create(null)
let revision, full=false, failed=false, local
function parts(q){
  const need=['data']
  if(!en&&!full){
    if(q===undefined||q.toLowerCase().split(/\s+/).some(t=>/^[\x00-\x7f]+$/.test(t)))need.push('ascii')
    if(q===undefined||q.toLowerCase().split(/\s+/).some(t=>/^[^\x00-\x7f]+$/.test(t)))need.push('unicode')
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
async function readPart(name){
  const response=await fetch(base+'assets/search-'+name+'.json')
  if(!response.ok)throw Error('Search unavailable')
  const data=await response.json()
  if(!data||typeof data!=='object'||Array.isArray(data)||!Object.keys(data).length||
     Object.entries(data).some(([k,v])=>!/^\/(?!\/)[\w/#-]*$/.test(k)||typeof v!=='string'))throw Error('Invalid search data')
  const id=data['/#search-parts']
  if(name==='data'){
    if(!Object.values(data).some(t=>t.includes('\n')))throw Error('Missing titles')
    revision=id
    full=!id
    restoreTitles(data)
  }else if(!id||id!==revision)throw Error('Search version changed')
  delete data['/#search-parts']
  for(const [path,text] of Object.entries(data)){
    words[path]=(words[path]?words[path]+' ':'')+text.toLowerCase()
  }
  loaded.add(name)
}
function fetchPart(name){
  if(!tasks.has(name)){
    tasks.set(name,readPart(name).catch(error=>{tasks.delete(name);throw error}))
  }
  return tasks.get(name)
}
export function loadWords(q){
  failed=false
  return fetchPart('data').then(()=>Promise.all(parts(q).map(fetchPart))).then(()=>{
    if(finder.open)filter()
    return words
  }).catch(()=>{
    failed=true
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
   if(value.trim()&&!await loadWords(value))return
   if(finder.open&&value===query.value)list.find(a=>!a.hidden)?.click()
 }
}
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.target.closest('input,textarea,select,[contenteditable]')&&!document.querySelector('dialog[open]')){e.preventDefault();openSearch()}
})
for(const button of document.querySelectorAll('[data-copy]')){
 button.onclick=async()=>{
  try{await navigator.clipboard.writeText(location.href);button.textContent='已複製連結'}catch{button.textContent='請複製網址列的連結'}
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
