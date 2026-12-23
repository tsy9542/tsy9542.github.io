// Shared by the two homepages and the reading, finance and project pages.
const root=document.documentElement
const en=root.lang==='en', tr=(zh,english)=>en?english:zh
const symbols={
 moon:'<path d="M20.9 14.1A9.1 9.1 0 0 1 9.7 2.9 9.25 9.25 0 1 0 20.9 14.1Z" fill="currentColor" fill-opacity=".18"/><path d="M17 3v5m-2.5-2.5h5"/>',
 white:'<circle cx="12" cy="12" r="8.5" fill="currentColor" fill-opacity=".1"/><path d="m4 15 5-4 3 2 3-3 5 4M8 17h8"/><circle cx="12" cy="8" r="1" fill="currentColor" stroke="none"/>',
 spring:Array.from({length:5},(_,i)=>'<path transform="rotate('+72*i+' 12 12)" d="M12 12Q5 4 10 2L12 4 14 2Q19 4 12 12Z"/>').join(''),
 summer:'<path d="M12 12V2L5 5 12 12H2L5 19 12 12V22L19 19 12 12H22L19 5Z"/>',
 autumn:'<path d="M12 17Q7 11 2 10Q3 3 10 3L12 8 14 3Q21 3 22 10Q17 11 12 17L14 22M12 17 7 7M12 17 17 7"/>',
 winter:[0,60,120].map(a=>'<path transform="rotate('+a+' 12 12)" d="M12 2V22M9 4L12 7 15 4M9 20L12 17 15 20"/>').join(''),
 off:'<circle cx="12" cy="12" r="9"/><path d="M6 6L18 18"/>',
 auto:'<path d="M20 10a8 8 0 0 0-14-4L3 9m0-5v5h5m-4 5a8 8 0 0 0 14 4l3-3m0 5v-5h-5"/>'
}
function icon(key){
 return '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round">'+symbols[key]+'</svg>'
}
export function scenePicker(change,details){
 const motion=window.tsyMotion
 const choices={moon:tr('月光銀','Moonlight'),white:tr('月白','Moon White'),
   spring:tr('春','Spring'),summer:tr('夏','Summer'),autumn:tr('秋','Autumn'),winter:tr('冬','Winter'),
   ...(details?{auto:tr('四季','Auto')}:{}),off:tr('靜態','Still')}
 const controls=document.createElement('div')
 controls.className='season-controls scene-picker'
 const title=tr('背景主題','Theme')
 const trigger=document.createElement('button')
 trigger.className='season-trigger'
 trigger.type='button'
 if(details)trigger.id='swOptions'
 trigger.setAttribute('aria-expanded','false')
 trigger.setAttribute('aria-controls','season-panel')
 const panel=document.createElement('section')
 panel.id='season-panel';panel.className='season-panel'
 panel.setAttribute('aria-label',title)
 panel.hidden=true
 controls.append(trigger,panel)
 const row=(label,id)=>'<div class="scene-heading"><strong>'+label+'</strong><span id="'+id+'"></span></div>'
 const option=key=>'<button type="button" data-season="'+key+'" title="'+choices[key]+'">'+icon(key)+'<span>'+choices[key]+'</span></button>'
 panel.innerHTML=row(title,'season-name')+
  '<div class="palette-options" role="group" aria-label="'+title+'">'+option('moon')+option('white')+'</div>'+
  '<div class="season-options" role="group" aria-label="'+tr('景色','Scenes')+'">'+Object.keys(choices).slice(2).map(option).join('')+'</div>'+
  row(tr('動畫','Motion'),'play-status')+
  '<div class="motion-options" role="group" aria-label="'+tr('動畫','Motion')+'">'+
  ['auto','on','off'].map((v,i)=>'<button type="button" data-mode="'+v+'">'+[tr('跟隨系統','System'),tr('開啟','On'),tr('暫停','Off')][i]+'</button>').join('')+'</div>'
 const compact=matchMedia('(max-width:660px)')
 const contact=document.querySelector('.header-inner .contact-jump')
 function close(focus=false){
   panel.hidden=true;trigger.setAttribute('aria-expanded','false')
   if(focus)trigger.focus({preventScroll:true})
 }
 function place(){
   close()
   if(compact.matches&&contact)contact.before(controls)
   else document.body.append(controls)
 }
 place()
 compact.addEventListener('change',place)
 panel.querySelector('#play-status').setAttribute('role','status')
 let current
 function update(scene){
   current=scene
   const white=scene==='white'
   root.toggleAttribute('data-moon-white',white)
   document.querySelector('meta[name="theme-color"]')?.setAttribute('content',white?'#f7f6ef':scene==='moon'?'#101725':'#141f2b')
   trigger.innerHTML=icon(scene)
   trigger.title=tr('切換背景','Change theme')
   trigger.setAttribute('aria-label',trigger.title+' · '+choices[scene])
   panel.querySelector('#season-name').textContent=choices[scene]
   panel.querySelector('#play-status').textContent=document.body.classList.contains('view-blog')?tr('筆記維持靜態','Still while reading'):
     motion.reduced&&motion.mode==='auto'?tr('依系統設定暫停','Paused by system'):
     motion.reduced?tr('已暫停','Paused'):
     scene==='off'?tr('背景為靜態','Still background'):tr('已開啟','Playing')
   for(const el of panel.querySelectorAll('[data-season]'))el.setAttribute('aria-pressed',String(el.dataset.season===scene))
   for(const el of panel.querySelectorAll('[data-mode]'))el.setAttribute('aria-pressed',String(el.dataset.mode===motion.mode))
 }
 if(details){
   const more=document.createElement('button')
   more.type='button';more.className='scene-details'
   more.textContent=tr('月相與聲音','Moon & sound')
   more.onclick=()=>{close(true);details()}
   panel.append(more)
 }
 trigger.onclick=()=>{panel.hidden=!panel.hidden;trigger.setAttribute('aria-expanded',String(!panel.hidden))}
 panel.addEventListener('click',event=>{
   const button=event.target.closest('button')
   if(button?.dataset.season){change(button.dataset.season);close(true)}
   if(button?.dataset.mode){motion.select(button.dataset.mode);update(current)}
 })
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&!panel.hidden){e.preventDefault();close(true)}
 })
 document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!controls.contains(e.target))close()},{passive:true})
 document.addEventListener('focusin',e=>{if(!panel.hidden&&!controls.contains(e.target))close()})
 window.addEventListener('pagehide',()=>close())
 window.addEventListener('tsy-motion',()=>{if(current)update(current)})
 return update
}
