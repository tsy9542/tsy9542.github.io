// The eight section indexes only need the full search module on demand.
// Keep article pages on the original entry point for their reading controls.
const finder=document.querySelector('#finder')
const openButton=document.querySelector('#search-open')
const query=finder.querySelector('input')
const links=[...finder.querySelectorAll('a')]
const english=document.documentElement.lang.startsWith('en')
const moduleURL=english?'/en/assets/explore.js?v=376bb1e977bf':'/assets/explore.js?v=d236bf2fff84'
let task,frame=0

function titles(){
  const terms=query.value.trim().toLowerCase().split(/\s+/)
  let count=0
  for(const link of links){
    const text=link.textContent.toLowerCase()
    link.hidden=!terms.every(term=>text.includes(term))
    if(!link.hidden)count++
  }
  finder.querySelector('output').textContent=english?count+' title matches':count+' 筆標題符合'
}
function load(){
  if(!task)task=import(moduleURL).then(()=>{
    // The full module now owns the search button, shortcut and input events.
    document.removeEventListener('keydown',shortcut)
    document.removeEventListener('tsy-terms-needed',load)
    if(finder.open)query.dispatchEvent(new Event('input'))
    document.dispatchEvent(new Event('tsy-terms-ready'))
  }).catch(()=>{
    task=null // Keep local title search usable without the index.
  })
  return task
}
function fit(){
  frame=0
  const v=window.visualViewport
  if(!v||!finder.open||Math.abs(v.scale-1)>.01)return
  finder.style.maxHeight=Math.max(72,Math.floor(v.height)-24)+'px'
  finder.style.top=Math.max(0,Math.round(v.offsetTop))+'px'
}
function queueFit(){
  if(!frame)frame=requestAnimationFrame(fit)
}
function open(){
  finder.showModal()
  query.select()
  titles()
  fit()
  window.visualViewport?.addEventListener('resize',queueFit)
  window.visualViewport?.addEventListener('scroll',queueFit)
  finder.addEventListener('close',()=>{
    cancelAnimationFrame(frame)
    frame=0
    window.visualViewport?.removeEventListener('resize',queueFit)
    window.visualViewport?.removeEventListener('scroll',queueFit)
    finder.style.removeProperty('max-height')
    finder.style.removeProperty('top')
  },{once:true})
  load()
}
function shortcut(e){
  if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.target.closest('input,textarea,select,[contenteditable]')&&!document.querySelector('dialog[open]')){
    e.preventDefault()
    open()
  }
}
openButton.onclick=open
finder.querySelector('button').onclick=()=>finder.close()
finder.onclick=e=>{if(e.target===finder||e.target.closest('a'))finder.close()}
query.oninput=()=>{titles();load();finder.scrollTop=0}
query.onkeydown=e=>{
  if(e.key!=='Enter'||e.isComposing||e.keyCode===229)return
  e.preventDefault()
  const value=query.value
  load().then(()=>{
    if(finder.open&&value===query.value)links.find(a=>!a.hidden)?.click()
  })
}
document.addEventListener('keydown',shortcut)
document.addEventListener('tsy-terms-needed',load)
