const finder=document.querySelector('#finder'), query=finder.querySelector('input'), list=[...finder.querySelectorAll('a')]
function filter(){
 const terms=query.value.toLowerCase().trim().split(/\s+/)
 let count=0
 for(const a of list){
   a.hidden=!terms.every(t=>(a.textContent+' '+a.dataset.words).toLowerCase().includes(t))
   if(!a.hidden)count++
 }
 finder.querySelector('output').textContent=count?count+' 筆結果':'找不到符合的內容，試試「網絡」或「SQLite」。'
}
function openSearch(){finder.showModal();query.select();filter()}
document.querySelector('#search-open').onclick=openSearch
finder.querySelector('button').onclick=()=>finder.close()
finder.onclick=e=>{if(e.target===finder||e.target.closest('a'))finder.close()}
query.oninput=filter
query.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)list.find(a=>!a.hidden)?.click()}
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.target.closest('input,textarea,select,[contenteditable]')&&!document.querySelector('dialog[open]')){e.preventDefault();openSearch()}
})
for(const button of document.querySelectorAll('[data-copy]')){
 button.onclick=async()=>{
  try{await navigator.clipboard.writeText(location.href);button.textContent='已複製連結'}catch{button.textContent='請複製網址列的連結'}
 }
}
const article=document.querySelector('.article-content')
if(article){
 const meter=document.querySelector('#reading')
 function progress(){meter.value=Math.min(1,Math.max(0,(innerHeight-article.getBoundingClientRect().top)/article.offsetHeight))}
 addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);progress()
 const size=document.querySelector('#size')
 function setSize(large){article.classList.toggle('large',large);size.setAttribute('aria-pressed',String(large));size.textContent=large?'標準字級':'放大字級';progress()}
 try{setSize(localStorage.getItem('large-type')==='1')}catch{}
 size.onclick=()=>{setSize(!article.classList.contains('large'));try{localStorage.setItem('large-type',article.classList.contains('large')?'1':'0')}catch{}}
}
