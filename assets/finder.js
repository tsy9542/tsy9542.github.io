// Section pages keep their own titles. Load the full index only for nonempty queries.
const one = s=>document.querySelector(s)
const finder=one('#finder'), query=finder.querySelector('input')
const english=document.documentElement.lang.startsWith('en')
const initial=[...finder.querySelectorAll('a')]
let engine
function load(){
  return engine ||= import('/assets/explore.js?v=research-4').then(api=>{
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
    if(value.trim()&&(!api||!await api.loadWords(value)))return
    if(finder.open&&value===query.value)finder.querySelector('a:not([hidden])')?.click()
  })
}
document.addEventListener('keydown',shortcut)

// A cached listing may still reference this small home-page loader.
if(one('#entries')&&one('#note-tools'))load()
