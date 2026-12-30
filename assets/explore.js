const finder=document.querySelector('#finder'), query=finder.querySelector('input')
// Older notes ship a static list of projects. Reuse this link on updated pages.
const firstProject=finder.querySelector('a[href="/projects/otoha/"]')
if(firstProject && !finder.querySelector('a[href="/projects/encore/"]')){
 const link=document.createElement('a')
 link.href='/projects/encore/'
 link.textContent='Encore｜演出手帳'
 link.dataset.words='Flutter PWA IndexedDB 演唱會 演出 票根 限時動態 限動工坊 海報原色 歌單 安可 場館 座位 視野 TICC 本機 免費 免登入'
 firstProject.after(link)
}
const list=[...finder.querySelectorAll('a')]
// Article controls and title search work without loading the full-text index.
let indexTask
function loadWords(){
 if(!indexTask)indexTask=import('./search-data.js?v=fef1277551ba').then(({default:words})=>{
  for(const a of list){
   const body=words[a.getAttribute('href')]
   if(body)a.dataset.words=[a.dataset.words,body].filter(Boolean).join(' ')
  }
  searchable=null
  if(finder.open)filter()
 }).catch(()=>{indexTask=null})
 return indexTask
}
let searchable
function filter(){
 if (!searchable) searchable=new Map(list.map(a=>[a,(a.textContent+' '+(a.dataset.words||'')).toLowerCase()]))
 const terms=query.value.toLowerCase().trim().split(/\s+/)
 let count=0
 for(const a of list){
   const hidden=!terms.every(t=>searchable.get(a).includes(t))
   if (hidden!==a.hidden) a.hidden=hidden
   if(!a.hidden)count++
 }
 finder.querySelector('output').textContent=count?count+' 筆結果':'找不到符合的內容，試試「網絡」或「SQLite」。'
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
  loadWords()
  filter()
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
query.oninput=()=>{filter();finder.scrollTop=0}
query.onkeydown=e=>{
 if(e.key==='Enter' && !e.isComposing && e.keyCode!==229){
   e.preventDefault()
   list.find(a=>!a.hidden)?.click()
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

// The notes index builds its own search cache as soon as this module resolves.
if(document.querySelector('#entries') || finder.open)await loadWords()
