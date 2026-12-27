import {createSeasons} from './season-field.js?v=eda6c545d8f073f8'
import {scenePicker} from '/assets/scene-picker.js?v=852b82e1a044bb6e'
// Seren · Still Water. No framework or render loop at rest.
const $=id=>document.getElementById(id)
const en=document.documentElement.lang==='en', tr=(a,b)=>en?b:a
const seasons=['spring','summer','autumn','winter']
function setArtwork(){
 // The silver night uses the winter skyline, not the winter effects.
 const atlas=scene==='moon'?'winter':scene
 const file=g.fuji?'/assets/scenes/'+atlas+(g.m?'-tall':'-wide')+'.webp':
   '/assets/stillwater/'+(scene==='white'?'white-':'')+(g.m?'m':'d')+'.webp'
 if(artSource===file)return
 artSource=file
 const view=$('view')
 if(scene==='off'&&!$('pine').hasAttribute('src'))$('pine').src='/assets/stillwater/pine.webp'
 // Keep the previous atlas in place while a new season is loading.
 if(!g.fuji||!$('seasonArt').style.getPropertyValue('--atlas'))viewport.classList.remove('art-ready')
 const ready=()=>{
   if(artSource!==file)return
   if(g.fuji)$('seasonArt').style.setProperty('--atlas','url("'+file+'")')
   else $('seasonArt').style.removeProperty('--atlas')
   viewport.classList.add('art-ready')
 }
 view.onload=ready
 view.onerror=()=>{
   if(artSource!==file)return
   artSource=null
   if(g.fuji)viewport.classList.add('art-ready')
 }
 view.src=file
 if(view.complete&&view.naturalWidth)ready()
}
const api='https://site-api.madebyseren.com/api/lake'
// A touch-enabled computer can report a coarse primary pointer even
// when the visitor is using a mouse. Never treat a touch as a hover.
const finePointer=matchMedia('(hover:hover) and (pointer:fine), (any-hover:hover) and (any-pointer:fine)')
let mouseSeen=false
const hasMouse=()=>finePointer.matches||mouseSeen
function read(key){try{return localStorage.getItem(key)}catch{return null}}
function save(key,value){try{if(value==null)localStorage.removeItem(key);else localStorage.setItem(key,value)}catch{}}
let settings={season:'moon',terms:true,accepting:true,showLights:true}
let syncStarlight
let scene='moon',lights=[],inView=true,position=null,customScene=read('tsy-season')
let followMoon=read('sw-silver-phase')==='today'
function readWhitePhase(){
 const value=read('sw-white-phase')
 return value==='today'||value==='classic'?value:'full'
}
let whitePhase=readWhitePhase()
let classic=read('sw-classic')==='yes',termPreview=false,sky={},lastSky=''
const validScenes=['moon','white','spring','summer','autumn','winter','off','auto']
if(!validScenes.includes(customScene))customScene=read('tsy-winter')==='off'?'off':null
function composition(W,H,fuji,silverSky,white){
 const {max,min}=Math
 const m=W<=660||W/H<1.012,aw=m?660:2112,ah=m?960:1160
 const short=!m&&H<=560
 const s=m?min(W/390,H/800,1.56):min(W/1440,short?(H-120)/680:H/850)
 const X=W/2,Y=H/2
 const cx=m?X:short?W*.71:X+287*s,cy=m?Math.max(Y-178*s,112+125*s):short?Y+5:Math.max(Y-23*s,92+273*s)
 const anchorX=m?X:short?W*.095:X-541*s
 const footY=H-(m?max(34,41*s):max(36,58*s))
 if(fuji){
   // The old atlas has distinct summit and shoreline coordinates in each crop.
   const peak=W*(m?.59:.71),hy=H*.774
   const mx=silverSky&&m?W/2:peak
   const my=H*(silverSky?(m?.596:short?.45:.41):(m?.555:short?.42:.39))
   const bx=W*(m?.51:.645),by=hy+(H-hy)*.31
   return {m,W,H,s,Y,anchorX,footY,fuji,silverSky,white,peak,mx,my,hy,bx,by,sy:H/900}
 }
 // Keep the moon and boat aligned with the artwork at every aspect ratio.
 const dw=max(aw*s,m?W:1.17*W),dh=max(ah*s,H)
 // In Moon White, frame the reflected light and the horizon in each crop.
 const focusX=white?W*(m?.57:.74):cx,focusY=white?H*(m?.38:.69):cy
 const baseX=white?(m?353:1391):(m?330:1343)
 const baseY=white?(m?374:741):(m?315:short?584:557)
 const l=min(0,max(W-dw,focusX-baseX*dw/aw)),t=min(0,max(H-dh,focusY-baseY*dh/ah))
 const sx=dw/aw,sy=dh/ah,hy=t+sy*(m?374:741),mx=l+sx*(m?353:1391),my=t+sy*(m?248:452)
 const bx=mx-(m?43:91)*sx,by=hy+(m?31:61)*sy
 const pw=min((m?119:286)*s,(W-mx)*.73),px=W-pw,py=my-pw*.28
 return {m,W,H,s,Y,anchorX,fuji,silverSky,white,dw,dh,l,t,ah,sx,sy,bx,by,hy,mx,my,pw,px,py,footY}
}
function shore(g,y){
 if(g.fuji){
   const t=Math.max(0,Math.min(1,(y-g.hy)/(g.H-g.hy)))
   return g.m?{left:g.W*(.433+.14*t),right:g.W*(.774-.065*t)}:
     {left:g.W*(.455+.17*t),right:g.W*(.81-.035*t)}
 }
 const {sy,hy,l,m,dw,mx,sx,ah,t}=g
 let u=(y-hy)/(sy*(m?499:1070))
 let frac=(d)=>d<0?1:d<.012?.92:d<.073?.745:d<.164?.61:.055
 let left=mx-(mx-l)*(1-frac(u)),right=mx+(l+dw-mx)*(1-frac(u/1.2))
 if(m){
    let v=(y-t)/sy/ah
    let offset=n=>316*Math.pow(Math.max(0,(v-.526-.065*n)/.49),.58824)*sx
    left=Math.max(left,l+offset(0));right=Math.min(right,l+dw-offset(1))
 }
 return {left,right}
}
// The paper below the portrait lake belongs to the text, not the water.
function waterBottom(g){return g.white&&g.m?g.Y:g.H}
function onWater(g,x,y){
 const {left,right}=shore(g,y)
 return y>g.hy+6*g.sy&&x>=left&&x<=right&&y<=waterBottom(g)
}
const viewport=$('stage'),reduce={get matches(){return window.tsyMotion.reduced||scene==='off'}}
let g,picking=false,layout=0,artSource=null,lastTap=-Infinity
const px=n=>n+'px',fx=$('ripples')
function resetFX(){
 fx.replaceChildren()
 fx.hidden=true
 lastTap=-Infinity
}
function tapWater(x,y){
 if(reduce.matches){$('notice').textContent=tr('湖面動畫已暫停，可在背景選單調整。','Lake motion is off.');return}
 const now=performance.now()
 if(picking||!inView||document.hidden||now-lastTap<170)return
 lastTap=now
 // Clip once in local lake coordinates. Only the small rings animate.
 const depth=(y-g.hy)/(waterBottom(g)-g.hy)
 const radius=Math.min(168,Math.max(38,g.s*(g.m?80:133)*(.64+.58*depth)))
 const reach=radius*(.16+.105*depth)
 const wave=make('div',null,'water-pulse')
 const top=Math.max(y-reach,g.hy),bottom=Math.min(y+reach,waterBottom(g))
 const left=[],right=[]
 for(let i=0;i<=10;i++){
   const line=top+(bottom-top)*i/10,bank=shore(g,line)
   const point=u=>px(Math.round(u-x+radius))+' '+px(Math.round(line-y+reach))
   left.push(point(bank.left))
   right.push(point(bank.right))
 }
 Object.assign(wave.style,{left:px(x-radius),top:px(y-reach),width:px(2*radius),height:px(2*reach),
   clipPath:'polygon('+left.concat(right.reverse()).join(',')+')'})
 for(let i=0;i<3;i++)wave.append(make('i'))
 // Bound the number of live animations even when the user taps rapidly.
 if(fx.childElementCount===2)fx.firstElementChild.remove()
 fx.hidden=false
 fx.append(wave)
 const clear=()=>{
   wave.remove()
   if(!fx.childElementCount)fx.hidden=true
 }
 wave.lastChild.addEventListener('animationend',clear,{once:true})
 wave.lastChild.addEventListener('animationcancel',clear,{once:true})
}
function resize(){
 if(g&&g.W===viewport.clientWidth&&g.H===viewport.clientHeight)return
 lastSky=''
 timeSky()
 fitBio()
}
function layoutScene(){
 const W=viewport.clientWidth,H=viewport.clientHeight
 const silverSky=scene==='moon',white=scene==='white',fuji=silverSky||seasons.includes(scene)
 if(g&&g.W===W&&g.H===H&&g.fuji===fuji&&g.silverSky===silverSky&&g.white===white)return
 resetFX()
 g=composition(W,H,fuji,silverSky,white)
 const {s,m,anchorX,footY,hy}=g
 viewport.classList.toggle('portrait',m)
 viewport.classList.toggle('fuji',fuji)
 if(silverSky){
   viewport.style.setProperty('--waterline',px(hy))
   viewport.style.setProperty('--peak',px(g.peak))
 }
 for(const [key,n] of Object.entries({s,anchor:anchorX,footY}))viewport.style.setProperty('--'+key,px(n))
 if(!fuji){
   Object.assign($('view').style,{width:px(g.dw),height:px(g.dh),left:px(g.l),top:px(g.t)})
   Object.assign($('pine').style,{width:px(g.pw),height:px(g.pw*.7),left:px(g.px),top:px(g.py)})
 }
 const boat=(fuji?(m?.61:.87):(m?.78:1.5))*s
 Object.assign($('skiff').style,{left:px(g.bx-27*boat),top:px(g.by-24*boat),width:px(54*boat),height:px(50*boat)})
 renderLights()
}
function chooseWater(x,y){
 if(!onWater(g,x,y))return
 tapWater(x,y)
 if(picking){
   position={x:x/g.W,y:(y-g.hy)/(waterBottom(g)-g.hy)}
   stopPick();compose()
 }
}
$('touch').onclick=()=>chooseWater(g.peak??g.mx,g.hy+(waterBottom(g)-g.hy)*.42)
$('lake').onclick=e=>{
 const box=viewport.getBoundingClientRect()
 chooseWater(e.clientX-box.left,e.clientY-box.top)
}
document.addEventListener('keydown',e=>{
 if(!e.defaultPrevented&&e.key==='Escape'&&!e.repeat&&!document.querySelector('.scene-picker [aria-expanded=true]')&&!document.querySelector('dialog[open]')){
  if(picking){stopPick();compose()}
 }
})
if('ResizeObserver' in window)new ResizeObserver(resize).observe(viewport)
else window.addEventListener('resize',()=>{cancelAnimationFrame(layout);layout=requestAnimationFrame(resize)},{passive:true})
// Low-order solar and lunar longitude series for the illustration only.
// Use local noon in Taipei for the seasonal highlight, actual time for the crescent.
const termsZh='春分 清明 穀雨 立夏 小滿 芒種 夏至 小暑 大暑 立秋 處暑 白露 秋分 寒露 霜降 立冬 小雪 大雪 冬至 小寒 大寒 立春 雨水 驚蟄'.split(' ')
const termsEn='Spring equinox|Clear and bright|Grain rain|Start of summer|Grain buds|Grain in ear|Summer solstice|Minor heat|Major heat|Start of autumn|End of heat|White dew|Autumn equinox|Cold dew|Frost descent|Start of winter|Minor snow|Major snow|Winter solstice|Minor cold|Major cold|Start of spring|Rain water|Awakening of insects'.split('|')
function ephemeris(now){
 const d=now/86400000-10957.5, norm=x=>((x%360)+360)%360
 const sin=x=>Math.sin(x*Math.PI/180)
 function sun(t){
   const a=357.529+.98560028*t
   return norm(280.459+.98564736*t+1.915*sin(a)+.020*sin(2*a))
 }
 const m=134.963+13.064993*d, e=297.85+12.190749*d, a=357.529+.98560028*d,f=93.272+13.22935*d
 const moon=218.316+13.176396*d+6.289*sin(m)+1.274*sin(2*e-m)+.658*sin(2*e)+.214*sin(2*m)-.186*sin(a)-.114*sin(2*f)
 const phase=norm(moon-sun(d))/360
 const noon=Math.floor((now+28800000)/86400000)-10957.5+4/24
 const angle=sun(noon), nearest=Math.round(angle/15), term=nearest%24
 const season=['spring','summer','autumn','winter'][Math.floor(norm(angle+45)/90)]
 const labels=en?['New moon','Waxing crescent','First quarter','Waxing gibbous','Full moon','Waning gibbous','Last quarter','Waning crescent']:['新月','眉月','上弦月','盈凸月','滿月','虧凸月','下弦月','殘月']
 const quadrant=Math.round(phase*4), near=Math.abs(phase*4-quadrant)<.092
 return {phase,season,term,near:Math.abs(angle-nearest*15)<1.47,termName:(en?termsEn:termsZh)[term],label:labels[(near?quadrant*2:Math.floor(phase*4)*2+1)%8]}
}
const weather=createSeasons(viewport)
const bank=viewport.querySelector('.sw-bank')
const moon=$('luna')
function clearGlint(){
 moon.style.removeProperty('--silver-x')
 moon.style.removeProperty('--silver-y')
}
function paintMoon(){
 const {mx,my,sx,sy,m,W,H,fuji}=g
 const silver=scene==='moon'&&!followMoon
 const full=g.white&&whitePhase==='full'
 const fixed=g.white?whitePhase==='classic':scene!=='moon'&&classic
 const r=fuji?Math.min(W*(m?.109:.055),H*(m?.056:.083)):
   (m?21.25:46)*Math.min(sx,sy)
 moon.classList.toggle('silver',silver)
 moon.classList.toggle('full-moon',full)
 Object.assign(moon.style,{left:px(mx-r),top:px(my-r),width:px(2*r),height:px(2*r),transform:fixed?'rotate(23deg)':''})
 clearGlint()
 if(silver||full)return
 const selected=fixed?.156:sky.phase
 const c=Math.cos(2*Math.PI*selected),waxing=selected<.5
 const radius=Math.max(.01,Math.abs(50*c)),sweep=Number(waxing)
 $('lit').setAttribute('d','M0 -50 A50 50 0 0 '+sweep+' 0 50 A'+radius+' 50 0 0 '+(c>=0?1-sweep:sweep)+' 0 -50Z')
}
function glint(x,y){
 if(followMoon)return
 const size=g.m?128:205*g.s
 const distance=Math.hypot(x,y)/size
 if(distance>=1){if(moon.style.getPropertyValue('--silver-x'))clearGlint();return}
 const strength=Math.min(1,(1-distance)*3)
 moon.style.setProperty('--silver-x',(35+(x/size*40+15)*strength).toFixed(1)+'%')
 moon.style.setProperty('--silver-y',(65+(y/size*40-15)*strength).toFixed(1)+'%')
}
function timeSky(){
 const now=Date.now()
 sky=ephemeris(now)
 const day=new Date(now+28800000).toISOString()
 const key=[day.slice(0,13),customScene,settings.season,settings.terms,classic,followMoon,whitePhase,termPreview].join(':')
 if(key===lastSky)return
 lastSky=key
 scene=customScene||settings.season
 if(scene==='auto')scene=sky.season
 const special=settings.terms&&(termPreview||sky.near&&(customScene==='auto'||(!customScene&&['moon','auto'].includes(settings.season))))
 if(special&&(termPreview||scene!=='moon'))scene=['spring','summer','autumn','winter'][Math.floor(((sky.term+3)%24)/6)]
 viewport.toggleAttribute('data-term',special)
 viewport.style.setProperty('--term-glow',['#ffdae22b','#9dfff228','#ffbf772b','#e3edff2e'][Math.floor(((sky.term+3)%24)/6)])
 document.documentElement.dataset.season=scene
 viewport.dataset.scene=scene
 layoutScene()
 setArtwork()
 paintPicker(customScene==='auto'?'auto':scene)
 const description=scene==='moon'&&!followMoon?tr('銀色彎月與四芒星高懸，富士山倒映在小舟旁的湖面上。','A silver crescent and star over Mount Fuji, reflected beside a boat on the lake.'):
   g.fuji?tr('月下的富士山與湖面的小舟。','Mount Fuji and a boat on the moonlit lake.'):
   scene==='white'?tr('霧藍遠山映在湖面，白月下有一葉小舟。','A pale moon over misty blue hills and a boat on the lake.'):nightLabel
 $('lake').setAttribute('aria-label',description)
 paintMoon()
 weather.layout(seasons.includes(scene)?scene:'',g.W,g.H)
 updateActivity()
}
let audio=null,gain=null,timbre=null,swell=null,chimes=null,kind='off',volume=.32
function chime(){
 if(!audio||audio.state!=='running'||kind!=='bell'||!inView||document.hidden)return
 const start=audio.currentTime
 for(const [tone,level] of [[659,.052],[988,.025],[1320,.013]]){
   const wave=audio.createOscillator(),env=audio.createGain()
   wave.frequency.value=tone
   env.gain.setValueAtTime(0,start);env.gain.linearRampToValueAtTime(level,start+.05)
   env.gain.exponentialRampToValueAtTime(.0001,start+4)
   wave.connect(env).connect(gain);wave.start();wave.stop(start+4.1)
 }
}
function updateActivity(){
 syncStarlight?.()
 const visible=inView&&!document.hidden&&!document.querySelector("dialog[open]")
 viewport.classList.toggle('alive',visible&&!reduce.matches)
 weather.play(visible&&!reduce.matches)
 if(scene==='white')$('pine').style.transform=''
 $('touch').hidden=reduce.matches&&!picking
 if(!visible||reduce.matches){resetFX();$('pine').style.transform=''}
 clearInterval(chimes);chimes=null
 if(audio){
  if(visible&&kind!=='off'){
    audio.resume().catch(()=>{})
    if(kind==='bell')chimes=setInterval(chime,17000)
  }else audio.suspend().catch(()=>{})
 }
 $('soundOff').hidden=kind==='off'
}
async function sound(next){
 kind=next
 if(next==='off'){
   if(audio)audio.close().catch(()=>{})
   audio=null;gain=null;updateActivity();return
 }
 try{
  if(!audio){
    audio=new (window.AudioContext||window.webkitAudioContext)()
    gain=audio.createGain();gain.gain.value=volume;gain.connect(audio.destination)
    const buffer=audio.createBuffer(1,Math.round(audio.sampleRate*3),audio.sampleRate),data=buffer.getChannelData(0)
    for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
    const noise=audio.createBufferSource(),filter=audio.createBiquadFilter(),level=audio.createGain()
    noise.buffer=buffer;noise.loop=true;filter.type='bandpass';filter.frequency.value=495;filter.Q.value=.58
    level.gain.value=.092
    swell=audio.createOscillator();timbre=filter;const depth=audio.createGain()
    swell.frequency.value=.126;depth.gain.value=.034;swell.connect(depth).connect(level.gain)
    noise.connect(filter).connect(level).connect(gain);noise.start();swell.start()
  }
  timbre.frequency.setTargetAtTime(next==='pine'?870:395,audio.currentTime,.2)
  timbre.Q.setTargetAtTime(next==='pine'?1.8:.52,audio.currentTime,.2)
  swell.frequency.value=next==='pine'?.058:.136
  updateActivity();await audio.resume();chime()
 }catch{sound('off');if($('soundMsg'))$('soundMsg').textContent=tr('裝置無法播放，請稍後重試。','Audio unavailable. Try again.')}
}
$('soundOff').onclick=()=>sound('off')
const nightLabel=$('lake').getAttribute('aria-label')
const panel=$('swPanel')
// Fixed-size sheets share the same header, body and actions. Swap a complete
// view in one operation, never an empty dialog followed by a layout read.
function lakeMark(large=false){
 const art=make('div',null,large?'lake-print':'lake-seal')
 art.setAttribute('aria-hidden','true')
 art.innerHTML=`<svg viewBox="0 0 280 130" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path fill="currentColor" opacity=".09" d="M0 92V56l31 10 17-2 27 13 27 1 34 10 43-20 17-4 30-18 9 1 24-14 21 3v56Z"/>
  <path fill="currentColor" opacity=".14" d="M0 90V42l14 10 4-1 29 22 6-1 17 8 23 2 29 8h32l46-9 32-3 25-10 23-16v38Z"/>
  <path stroke="currentColor" opacity=".45" d="M20 90h235M57 97h29m108 0h20M23 101h20m24 4h40m71 1h66m-127 7H85m76 4h29"/>
  <path fill="currentColor" d="M129 18a21 21 0 1 0 21 30 23 23 0 0 1-21-30ZM154 25l1.6 6.2L161 33l-5.4 1.6L154 41l-1.6-6.4L147 33l5.4-1.8Z"/>
  <g fill="currentColor" opacity=".6"><circle cx="63" cy="32" r="1.5"/><circle cx="180" cy="13" r="1.1"/><circle cx="206" cy="39" r="1.5"/><circle cx="94" cy="55" r="1"/></g>
  <g fill="var(--glow)"><path d="M130 70h20l-2 17h-16Z"/><path d="M132 94h15v1.7h-15zm3 4h13v1h-13zm-7 4h16v1h-16zm8 5h13v1h-13zm-4 5h8v1h-8z" opacity=".78"/></g>
  <path d="M128 69h24m-21 19h18m-26 2h34" stroke="currentColor" stroke-width="1.6"/>
 </svg>`
 return art
}
function showPanel(title,mode='settings',...nodes){
 const heading=make('h2',title)
 heading.id='swTitle'
 heading.tabIndex=-1
 heading.autofocus=true
 const close=button('×',()=>panel.close(),'close')
 close.setAttribute('aria-label',tr('關閉','Close'))
 const header=make('div',null,'letter-heading')
 header.append(heading,lakeMark(),close)
 panel.dataset.mode=mode
 panel.replaceChildren(header,...nodes)
 if(!panel.open)panel.showModal()
 heading.focus({preventScroll:true})
 panel.scrollTop=0
}
function make(tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n}
function button(title,fn,cls){const n=make('button',title,cls);n.type='button';n.onclick=fn;return n}
function selectBox(parent,label,items,value,fn){
 const wrap=make('label',label),select=make('select')
 for(const [key,name] of Object.entries(items))select.add(new Option(name,key))
 select.value=value;select.onchange=()=>fn(select.value)
 wrap.append(select);parent.append(wrap);return select
}
function preferences(){
 showPanel(tr('月色與聲音','Scenery & sound'))
 const illumination=Math.round(50-50*Math.cos(sky.phase*2*Math.PI))
 panel.append(make('p',[tr('臺北','Taipei'),new Date(Date.now()+28800000).toISOString().slice(11,16),tr('今日','Today')+' '+sky.label,illumination+'%',sky.near?sky.termName:''].filter(Boolean).join('  ·  ')))
 const silverScene=scene==='moon'
 const today=tr('跟隨今日月相','Today’s phase')
 const phases={today,classic:tr('固定弦月','Classic crescent')}
 const styles=g.white?{full:tr('月白滿月','Full moon'),...phases}:
   silverScene?{classic:tr('經典銀月','Silver crescent'),today}:phases
 const selected=g.white?whitePhase:(silverScene?!followMoon:classic)?'classic':'today'
 selectBox(panel,tr('月相','Moon'),styles,selected,v=>{
   if(g.white){whitePhase=v;save('sw-white-phase',v)}
   else if(silverScene){followMoon=v==='today';save('sw-silver-phase',followMoon?'today':null)}
   else{classic=v==='classic';save('sw-classic',classic?'yes':null)}
   timeSky()
 })
 if(window.tsyMotion.mode==='auto'&&window.tsyMotion.reduced)panel.append(make('small',tr('系統已開啟減少動態效果。','Reduced motion is active.')))
 selectBox(panel,tr('全景環境音','Panorama sound'),{off:tr('關閉','Off'),lake:tr('湖水','Water'),pine:tr('松風','Wind in the pines'),bell:tr('湖水與風鈴','Water & chimes')},kind,sound)
 const label=make('label',tr('音量','Volume')),input=make('input')
 input.type='range';input.min=0;input.max=100;input.value=volume*100
 input.oninput=()=>{volume=+input.value/100;if(gain)gain.gain.setTargetAtTime(volume,audio.currentTime,.04)}
 label.append(input);const msg=make('small',tr('離開湖面時，環境音會自動暫停。','Sound pauses when the lake is out of view.'));msg.id='soundMsg'
 panel.append(label,msg)
 if(settings.terms)panel.append(button(termPreview?tr('結束節氣預覽','End preview'):tr('預覽鄰近節氣 · ','Preview · ')+sky.termName,()=>{
   termPreview=!termPreview;lastSky='';timeSky();panel.close()
 },'primary'))
 if(customScene)panel.append(button(tr('恢復網站預設景色','Use site default'),()=>{chooseScene(null);panel.close()},'reset-scene'))
 panel.append(button(tr('完成','Done'),()=>panel.close(),'primary'))
}
function chooseScene(next){
 customScene=next
 termPreview=false
 save('tsy-season',next)
 timeSky()
}
const paintPicker=scenePicker(chooseScene,preferences)
window.addEventListener('pageshow',e=>{
 if(!e.persisted)return
 const value=read('tsy-season')
 customScene=validScenes.includes(value)?value:null
 followMoon=read('sw-silver-phase')==='today'
 whitePhase=readWhitePhase()
 classic=read('sw-classic')==='yes'
 termPreview=false;timeSky()
})
// Native dialog open/close is shared by lake letters, preferences and search.
const modalObserver=new MutationObserver(updateActivity)
for(const dialog of document.querySelectorAll('dialog')){
 modalObserver.observe(dialog,{attributes:true,attributeFilter:['open']})
}
let moveFrame
viewport.addEventListener('pointermove',ev=>{
 if(g.fuji||reduce.matches||scene==='white'||!inView||!hasMouse()||ev.pointerType!=='mouse'||moveFrame)return
 moveFrame=requestAnimationFrame(()=>{
   moveFrame=0
   $('pine').style.transform='translate('+px(-3+ev.clientX/g.W*3)+','+px((ev.clientY/g.H-.5)*5)+')'
 })
},{passive:true})
const header=document.querySelector('.site-header')
if('IntersectionObserver' in window)new IntersectionObserver(entries=>{
 const entry=entries.at(-1)
 header.toggleAttribute('data-scrolled',entry.boundingClientRect.top<0&&entry.intersectionRatio<.96)
 if(inView===entry.isIntersecting)return
 inView=entry.isIntersecting
 if(!inView&&picking)stopPick()
 if(inView)timeSky()
 updateActivity()
},{threshold:[0,.96]}).observe(viewport)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)timeSky();updateActivity()})
window.addEventListener('tsy-motion',updateActivity)
window.addEventListener('online',()=>{if(!artSource)setArtwork()})
window.addEventListener('pagehide',()=>{inView=false;cancelAnimationFrame(moveFrame);moveFrame=0;updateActivity()})
window.addEventListener('pageshow',()=>{inView=viewport.getBoundingClientRect().bottom>0;updateActivity()})
setInterval(()=>{if(!document.hidden&&inView)timeSky()},30000)
let loaded=false,failed=false,draft=null,posting=false
const palette={amber:'#ffe1a0',silver:'#daefff',rose:'#ffc9ba'}
const nameOf=i=>i.name||tr('匿名訪客','Anonymous')
function renderLights(){
 const layer=$('lights')
 layer.replaceChildren()
 // Keep lanterns inside the visible water and clear of the controls.
 layer.hidden=!settings.showLights
 if(layer.hidden)return
 const occupied=[],{hy,W,H,m,bx,by}=g
 const start=hy+(g.silverSky?Math.max(24,H*.045):24)
 const bottom=g.fuji?(m?g.footY-49:H-Math.max(28,H*.09)):m?Math.min(H-87,g.Y-6*g.s):H-87
 // A requested position is a preference. Snap to the nearest clear patch of water.
 for(const item of lights.slice(0,m&&W<480?4:m?5:9)){
   let best=Infinity,spot
   for(let y=start;y<=bottom;y+=10){
     const {left,right}=shore(g,y)
     for(let x=Math.max(26,left+9);x<Math.min(W-26,right-9);x+=12){
       if((!m&&x<W*.51)||(Math.abs(x-bx)<(g.fuji?37:54)&&Math.abs(y-by)<35)||occupied.some(b=>Math.abs(x-b.x)<48&&Math.abs(y-b.y)<50))continue
       // Map each stored depth into the smaller usable water area in portrait.
       const preferredY=m?start+(bottom-start)*item.y:y
       const dy=m?y-preferredY:y-hy-(H-hy)*item.y
       const alignment=occupied.some(b=>Math.abs(y-b.y)<18&&Math.abs(x-b.x)<105)
       const dist=(x-W*item.x)**2+dy**2+(alignment?900:0)
       if(dist<best){best=dist;spot={x,y}}
     }
   }
   if(!spot)break
   const lamp=button('',()=>book(item.id),'floating')
   lamp.setAttribute('aria-label',tr('讀燈 · ','Read · ')+nameOf(item))
   lamp.style.setProperty('--glow',palette[item.color])
   lamp.style.left=px(spot.x);lamp.style.top=px(spot.y)
   layer.append(lamp);occupied.push(spot)
 }
}
const dates=new Intl.DateTimeFormat(en?'en-US':'zh-TW',{timeZone:'Asia/Taipei',year:'numeric',month:'short',day:'numeric'})
function book(id){
 const all=id==null
 const title=tr('湖上的燈','Lake letters')
 const body=make('div',null,'letter-body'),footer=make('div',null,'letter-footer')
 const paint=()=>showPanel(title,'read',body,footer)
 if(!loaded){
   body.append(make('p',failed?tr('暫時讀不到留言。','Messages unavailable.'):tr('正在讀取…','Loading…')))
   body.classList.add('quiet-lake')
   body.prepend(lakeMark(true))
   if(failed)footer.append(button(tr('重新讀取','Retry'),()=>{failed=false;book(id)}))
   paint()
   if(!failed)loadLake().then(()=>{
     if(panel.open&&body.isConnected)book(id)
   })
   return
 }
 const entries=!settings.showLights?[]:all?lights:lights.filter(i=>i.id===id)
 if(!entries.length){
   body.classList.add('quiet-lake')
   body.append(lakeMark(true),make('p',settings.accepting&&settings.showLights?
     tr('湖面還很安靜，留下第一盞燈吧。','The lake is quiet. Leave the first light.'):
     tr('目前沒有公開的留言。','No public messages at the moment.')))
 }
 let index=0
 const rows=make('div'),more=button(tr('顯示更多','Show more'),append,'more')
 function append(){
   for(const item of entries.slice(index,index+10)){
     const article=make('article'),meta=make('div',null,'letter-byline')
     article.style.setProperty('--glow',palette[item.color]||palette.amber)
     meta.append(make('bdi',(item.pinned?'✦  ':'')+nameOf(item)))
     const when=new Date(item.at)
     if(Number.isFinite(when.getTime())){
       const date=make('time',dates.format(when))
       date.dateTime=when.toISOString()
       meta.append(date)
     }
     article.append(meta,make('p',item.text))
     if(item.reply){
       const reply=make('div',null,'reply')
       reply.append(make('strong','Seren'),make('p',item.reply))
       article.append(reply)
     }
     rows.append(article)
   }
   index+=10;more.hidden=index>=entries.length
 }
 append()
 body.append(rows,more)
 if(!all)footer.append(button(tr('全部湖燈','All messages'),()=>book()))
 if(settings.accepting)footer.append(button(tr('我也想點燈','Leave a light'),compose,'primary'))
 paint()
}
function receipt(tone){
 const thanks=tr('留言已送達，審核通過後就會出現在湖面。','Message received. Your light will appear after review.')
 if(!panel.open||!['write','sending'].includes(panel.dataset.mode)){
   $('notice').textContent=thanks
   return
 }
 const body=make('div',null,'letter-body quiet-lake')
 body.style.setProperty('--glow',palette[tone])
 const text=make('p',thanks)
 text.setAttribute('role','status')
 body.append(lakeMark(true),text)
 const footer=make('div',null,'letter-footer')
 footer.append(button(tr('回到湖邊','Back to the lake'),()=>panel.close(),'primary'))
 showPanel(tr('謝謝你的點燈','Thank you'),'receipt',body,footer)
}
function compose(){
 const title=tr('留一盞燈','Leave a light')
 if(!settings.accepting||posting){
   const body=make('div',null,'letter-body quiet-lake')
   body.append(make('p',posting?tr('正在送出…','Sending…'):tr('目前暫停接收新留言。','New messages are paused.')))
   showPanel(title,posting?'sending':'read',body)
   return
 }
 if(!draft)draft={name:'',text:'',color:'amber',ticket:crypto.randomUUID()}
 const form=make('form'),body=make('div',null,'letter-body')
 form.method='dialog'
 const note=tr('暱稱與留言經審核後公開，請勿留下個人聯絡資訊。','Names and messages are public after review. Please omit contact details.')
 body.append(make('p',note,'letter-note'))
 const counter=make('small',draft.text.length+' / 160')
 function input(field,title,max,multi){
   const label=make('label'),n=make(multi?'textarea':'input')
   const caption=make('span',title)
   if(multi)caption.append(counter)
   else caption.append(make('small',tr('選填','Optional')))
   label.append(caption)
   n.value=draft[field];n.maxLength=max;n.autocomplete='off'
   if(multi){n.rows=3;n.required=true}
   n.oninput=()=>{draft[field]=n.value;draft.ticket=crypto.randomUUID();counter.textContent=draft.text.length+' / 160'}
   label.append(n);body.append(label);return n
 }
 input('name',tr('暱稱','Name'),24)
 const message=input('text',tr('想留給 Seren 的話','Message for Seren'),160,true)
 // If the software keyboard covers the input, scroll only the letter.
 // Do not resize or recenter the sheet during the keyboard animation.
 const view=window.visualViewport
 if(view){
   let fitFrame=0
   const fit=()=>{
     fitFrame=0
     const field=document.activeElement
     if(!form.isConnected||!field?.matches('textarea,input:not([type])')||!body.contains(field)||Math.abs(view.scale-1)>.01)return
     const area=body.getBoundingClientRect(),box=field.getBoundingClientRect()
     const top=Math.max(area.top,view.offsetTop)+8
     const bottom=Math.min(area.bottom,view.offsetTop+view.height)-8
     if(bottom-top<box.height)return
     if(box.bottom>bottom)body.scrollTop+=box.bottom-bottom
     else if(box.top<top)body.scrollTop+=box.top-top
   }
   const queue=()=>{if(!fitFrame)fitFrame=requestAnimationFrame(fit)}
   const detach=()=>{
     cancelAnimationFrame(fitFrame);fitFrame=0
     view.removeEventListener('resize',queue)
   }
   form.addEventListener('focusin',()=>{view.addEventListener('resize',queue);queue()})
   form.addEventListener('focusout',detach)
   panel.addEventListener('close',detach,{once:true})
 }
 const trap=make('input');trap.hidden=true;trap.tabIndex=-1;trap.name='website';trap.autocomplete='off'
 const colors=make('fieldset')
 colors.append(make('legend',tr('燈色','Light')))
 for(const [tone,name] of Object.entries(en?{amber:'Amber',silver:'Moonlight',rose:'Rose'}:{amber:'琥珀',silver:'月白',rose:'櫻色'})){
   const label=make('label'),radio=make('input'),text=make('span',name)
   label.style.setProperty('--glow',palette[tone])
   radio.type='radio';radio.name='tone';radio.value=tone;radio.checked=tone===draft.color
   radio.onchange=()=>{draft.color=tone;draft.ticket=crypto.randomUUID()}
   label.append(radio,text);colors.append(label)
 }
 const privacy=make('details')
 privacy.append(make('summary',tr('資料如何使用','Privacy')),make('small',tr('留言由站主管理，可透過頁尾聯絡要求移除。防濫用使用來源位址產生的代碼，超過 24 小時的紀錄於後續收件時清理。','Contact Seren via the footer to request removal. Rate limits use an address-derived token. Entries older than 24 hours are cleared on the next submission.')))
 body.append(trap,colors,privacy)
 const footer=make('div',null,'letter-footer')
 const tools=make('div',null,'tools'),pick=button(position?tr('重新選位','Move light'):tr('選擇湖面位置','Choose a spot'),()=>{
   panel.close()
   picking=true;viewport.classList.add('place-light')
   $('placement').hidden=$('touch').hidden=false
   $('touch').textContent=tr('放在湖心','Place at lake centre')
   $('cancelSpot').focus({preventScroll:true})
 })
 const send=make('button',tr('送出審核','Submit for review'),'primary');send.type='submit'
 const msg=make('output');msg.setAttribute('role','status')
 tools.append(pick)
 footer.append(msg,tools,send)
 form.append(body,footer)
 showPanel(title,'write',form)
 form.onsubmit=async ev=>{
   ev.preventDefault()
   if(posting)return
   if(!draft.text.trim()){message.focus();return}
   posting=true
   panel.querySelector('#swTitle').focus({preventScroll:true})
   for(const ctrl of form.elements)if('disabled' in ctrl)ctrl.disabled=true
   send.textContent=tr('正在送出…','Sending…')
   msg.textContent=''
   try{
    const payload={...draft,website:trap.value,...(position||{x:.18+Math.random()*.64,y:.24+Math.random()*.32})}
    const resp=await lakeRequest({method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
    if(resp.status!==202||!(await resp.json()).pending){
      const errors={429:tr('點燈次數較多，請稍後再試。每分鐘一則，每天最多六則。','Try later. Limit of one per minute and six daily.'),403:tr('目前暫停收件。','Submissions paused.'),400:tr('請檢查留言內容與長度。','Check the message and its length.')}
      throw errors[resp.status]||null
    }
    draft=null;position=null
    receipt(payload.color)
   }catch(err){
    const reason=typeof err==='string'?err:tr('無法確認送達，文字已留在這個分頁，請稍後再試。','Delivery unconfirmed. Your draft is here. Please retry.')
    if(panel.open&&panel.dataset.mode==='sending'){posting=false;compose();panel.querySelector('output').textContent=reason}
    else msg.textContent=reason
   }finally{
    posting=false
    if(form.isConnected){
      send.textContent=tr('送出審核','Submit for review')
      for(const ctrl of form.elements)if('disabled' in ctrl)ctrl.disabled=false
    }
   }
 }
}
function stopPick(){
 if(!picking)return
 picking=false;viewport.classList.remove('place-light')
 $('placement').hidden=true
 $('touch').hidden=reduce.matches
 $('touch').textContent=tr('輕觸湖面','Touch the lake')
}
$('cancelSpot').onclick=()=>{stopPick();compose()}
$('lightOpen').onclick=()=>{stopPick();compose()}
$('readOpen').onclick=()=>{stopPick();book()}
const bio=viewport.querySelector('.bio')
function fitBio(){
 bio.style.fontSize=''
 const width=g.m?g.W*.91:g.W/2-g.anchorX-30
 if(bio.scrollWidth>width)bio.style.fontSize=px(parseFloat(getComputedStyle(bio).fontSize)*width/bio.scrollWidth)
}
function applyContent(){
 const get=k=>settings[en?k+'En':k]
 if(get('bio')){
    const lines=get('bio').split('\n')
    bio.replaceChildren(lines[0],make('br'),lines[1]);fitBio()
 }
 if(get('about'))document.querySelector('#about .about-copy p').textContent=get('about')
 const bulletin=$('bulletin')
 bulletin.hidden=!get('announcement');bulletin.textContent=get('announcement')
 const prefix=en?'/en':''
 if(settings.note&&/^\/blog\/[\w-]+\/$/.test(settings.note)&&!document.querySelector('.sw-pick')){
   const a=make('a',tr('推薦閱讀　／　','Selected note · ')+get('noteTitle'),'sw-pick')
   a.href=prefix+settings.note;document.querySelector('.article-list')?.before(a)
 }
 if(settings.featured&&!history.state?.homeProject&&!location.hash&&window.scrollY<40){
   const i=[...document.querySelectorAll('.home-projects .book-spread h3 a')].findIndex(a=>a.getAttribute('href')===prefix+settings.featured)
   if(i>0)document.querySelectorAll('.home-projects .project-pages button')[i]?.click()
 }
}
async function lakeRequest(options={}){
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000)
 try{return await fetch(api,{...options,redirect:'error',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal})}
 finally{clearTimeout(timeout)}
}
let lakeLoading
function loadLake(){
 if(!lakeLoading)lakeLoading=fetchLake().finally(()=>{lakeLoading=null})
 return lakeLoading
}
// Treat the public response as data only. Ignore unknown fields, and keep
// the last rendered collection if an update has a malformed envelope.
function readLake(data){
 const raw=data?.settings
 if(!raw||typeof raw!=='object'||Array.isArray(raw)||!Array.isArray(data.lights))throw Error('Lake data')
 const next={season:validScenes.includes(raw.season)?raw.season:'moon'}
 for(const key of ['terms','showLights','accepting']){
   if(typeof raw[key]!=='boolean')throw Error('Invalid lake preferences')
   next[key]=raw[key]
 }
 for(const field of ['bio','about','announcement','noteTitle','note','featured']){
   for(const key of [field,field+'En'])if(typeof raw[key]==='string')next[key]=raw[key]
 }
 const rows=[]
 for(const item of data.lights){
   if(!item||typeof item.text!=='string'||!['string','number'].includes(typeof item.id))continue
   const unit=(x,def)=>Number.isFinite(x)?Math.max(0,Math.min(1,x)):def
   rows.push({id:item.id,text:item.text,name:typeof item.name==='string'?item.name:'',
     reply:typeof item.reply==='string'?item.reply:'',at:item.at,pinned:item.pinned===true||item.pinned===1,
     x:unit(item.x,.6),y:unit(item.y,.35),color:Object.hasOwn(palette,item.color)?item.color:'amber'})
 }
 return {settings:next,lights:rows}
}
async function fetchLake(){
 try{
   const r=await lakeRequest()
   if(!r.ok)throw Error()
   const data=readLake(await r.json())
   settings=data.settings;lights=data.lights;loaded=true;failed=false
   timeSky();renderLights();applyContent()
   return true
 }catch{failed=true;return false}
}
resize()
document.fonts.ready.then(fitBio)
// The deferred project pager must exist before applying the featured spread.
if(document.readyState==='complete')loadLake()
else document.addEventListener('DOMContentLoaded',loadLake,{once:true})


// Starlight and the silver thread into the profile. Keep all input passive:
// no smooth-scroll engine, repeated layout reads or idle animation loop.
function installStarlight(){
 const label=document.querySelector('#about .section-kicker')
 // The reflection follows the summit of each crop, independent of the moon.
 const glimmer=make('div',null,'lake-light')
 glimmer.setAttribute('aria-hidden','true')
 for(let i=0;i<20;i++){
   const line=make('i'),t=(i*.381966)%1
   Object.assign(line.style,{left:Math.sin(i*9.7)*(.018+.043*t)*100+'%',top:t*100+'%',
     width:px(4+t*15),animationDelay:-i*.39+'s'})
   glimmer.append(line)
 }
 $('skiff').before(glimmer)
 // Stars stay behind the crescent and above the ridgeline.
 const starField=make('div',null,'layer sw-sky')
 starField.setAttribute('aria-hidden','true')
 $('luna').before(starField)
 // The fixed star reserves exactly the same space as the CSS ornament.
 // Its coordinates remain measurable while the small companion travels.
 label.insertAdjacentHTML('beforeend',`
   <svg class="profile-reflection" viewBox="-5.5 -6.5 11 13" aria-hidden="true" focusable="false">
     <defs>
       <linearGradient id="sw-wake" gradientUnits="userSpaceOnUse" x1="0" x2="0">
         <stop stop-color="currentColor" stop-opacity="0"/>
         <stop offset=".64" stop-color="currentColor" stop-opacity=".2"/>
         <stop offset=".998" stop-color="#edf6ff" stop-opacity=".78"/>
         <stop offset="1" stop-color="#edf6ff" stop-opacity="0"/>
       </linearGradient>
       <radialGradient id="sw-glow"><stop stop-color="#eef5ff" stop-opacity=".58"/>
         <stop offset=".32" stop-color="#d1e8ff" stop-opacity=".17"/>
         <stop offset="1" stop-color="#b3d9ff" stop-opacity="0"/></radialGradient>
     </defs>
     <use href="#spark" fill="currentColor" transform="scale(.65)"/>
     <g class="sw-comet" opacity="0">
       <path class="trail" fill="none" stroke="url(#sw-wake)" stroke-width=".9"/>
       <g class="sw-travel"><circle r="16" fill="url(#sw-glow)"/><use href="#spark" transform="scale(.74)"/></g>
     </g>
   </svg>`)
 label.classList.add('has-reflection')
 const mark=label.querySelector('.profile-reflection'),comet=mark.querySelector('.sw-comet')
 const head=mark.querySelector('.sw-travel'),wake=mark.querySelector('linearGradient')
 const path=mark.querySelector('.trail')
 let stars=[],frame=0,active=false,pointer=null,geometry=null,previousY=null
 let measured=null,drawn=null,requested=false
 const clamp=v=>Math.max(0,Math.min(1,v))

 // Keep the original moonlight distribution, depths and individual phases.
 function populate(box){
   const {W,H,m,mx,my,silverSky}=g
   if(!silverSky)return
   const key=[W,H,hasMouse(),viewport.querySelector('.bio').textContent].join('/')
   if(measured===key)return
   measured=key
   let seed=30117
   const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
   const avoid=[...viewport.querySelectorAll('.identity>*')].map(node=>node.getBoundingClientRect())
   stars=[];starField.replaceChildren()
   // The original panorama filled 90% of the desktop viewport. Its sky was
   // the upper 68% of that space. Leave the mountain and signature clear.
   const artH=H*.90
   const count=Math.min(hasMouse()?145:72,Math.max(34,Math.round(W*artH/10600)))
   const scale=Math.max(.93,Math.min(1.52,Math.sqrt(W*artH/1030000)))
   const skyLine=artH*.68
   const moonRadius=moon.offsetWidth/2
   starField.style.height=px(Math.ceil(skyLine+10))
   for(let i=0;i<count*3&&stars.length<count;i++){
     const x=random()*W,y=random()*skyLine
     const depth=.35+.65*random(),phase=random(),v=random()
     const spark=v>.88,size=(spark?6+(v-.88)*44:1.1+v*1.85)*scale
     if(Math.hypot(x-mx,y-my)<moonRadius+size/2+4)continue
     if(!m&&y+size/2>artH*.67&&Math.abs(x-g.peak)<W*.045)continue
     if(m&&y+size/2>artH*.59&&(x<W*.22||x>W*.87))continue
     if(stars.some(p=>(p.x-x)**2+(p.y-y)**2<100))continue
     const over=avoid.some(b=>x>b.left-box.left-8&&x<b.right-box.left+12&&y>b.top-box.top-10&&y<b.bottom-box.top+8)
     const strength=(.5+.5*depth)*(over ? .17 : 1),halfCycle=Math.PI/(.74+.7*depth)
     const twinkle=stars.length%(hasMouse()?3:5)===0
     const node=make('i',null,'sw-star'+(spark?' sw-cross':'')+(twinkle?' twinkling':''))
     Object.assign(node.style,{left:px(x-size/2),top:px(y-size/2),width:px(size),height:px(size)})
     node.style.setProperty('--depth',strength.toFixed(3))
     node.style.setProperty('--period',halfCycle.toFixed(3)+'s')
     node.style.setProperty('--phase',(-2*phase*halfCycle).toFixed(3)+'s')
     if(over)node.style.setProperty('--response','.17')
     starField.append(node)
     stars.push({node,x,y,level:0})
   }
 }
 function measure(){
   if(!g)return
   const box=viewport.getBoundingClientRect(),dest=mark.getBoundingClientRect()
   // An optional announcement should stay readable; start below it.
   const announcement=!$('bulletin').hidden
   const x=dest.left+dest.width/2,y=dest.top+dest.height/2
   const dx=announcement?Math.min(146,box.right-x-28):box.left+(g.peak??g.mx)-x
   const dy=box.bottom-y-Math.min(98,g.H*.098)
   const startY=announcement?Math.min(-24,$('about').getBoundingClientRect().top-y+12):dy
   const start=Math.max(0,box.bottom+scrollY-innerHeight*.94+(announcement?$('bulletin').offsetHeight:0))
   geometry={top:box.top+scrollY,left:box.left,dx,dy:startY,start,distance:Math.max(160,Math.min(395,innerHeight*.4))}
   populate(box)
   path.setAttribute('d','M'+dx+' '+startY+' C'+dx+' '+startY*2/3+' 0 '+startY/3+' 0 0')
   previousY=drawn=null
 }
 function trace(y){
   const {dx,dy,start,distance}=geometry
   const t=clamp((y-start)/distance)
   if(t===drawn)return
   drawn=t
   // The cubic's vertical control points make the gradient linear in t.
   const u=1-t,x=dx*u*u*(1+2*t),v=dy*u
   comet.setAttribute('opacity',Math.min(1,t*8,u*9).toFixed(3))
   if(t===0||t===1)return
   head.setAttribute('transform','translate('+x+' '+v+') scale('+(1+.43*u)+')')
   wake.setAttribute('y1',v+dy*.32)
   wake.setAttribute('y2',v)
 }
 function highlight(x,y,shift){
   for(const p of stars){
     const dx=x-p.x,dy=y-p.y-shift
     const glow=Math.max(0,1-Math.hypot(dx,dy)/120)
     const level=Math.round(100*glow)
     if(level===p.level)continue
     p.level=level
     p.node.style.setProperty('--proximity',level/100)
     p.node.classList.toggle('sw-over',level>0)
   }
 }
 function draw(){
   frame=0
   if(requested){requested=false;measure()}
   if(!active||!geometry)return
   const y=scrollY
   const depth=clamp((y-geometry.top)/g.H)
   const shift=Math.min(g.H,1050)*depth
   const skyShift=shift*.035
   const moonShift=scene==='moon'?shift*.045:Math.min(g.s*(g.m?10:22),skyShift)
   if(previousY!==y){
     previousY=y
     starField.style.transform='translateY('+px(skyShift)+')'
     // Keep the background bitmap, waterline and hit targets stationary.
     moon.style.translate='0 '+px(moonShift)
     $('seasonArt').style.setProperty('--sky-y',px(shift*(scene==='moon'?.095:.048)))
     $('pine').style.translate='0 '+px(-shift*.046)
     bank.style.transform='scale('+(1+shift*.00016)+')'
     trace(y)
   }
   if(pointer){
     const x=pointer.x-geometry.left,localY=pointer.y+y-geometry.top
     if(scene==='moon'){highlight(x,localY,skyShift);glint(x-g.mx,localY-g.my-moonShift)}
     if(seasons.includes(scene))weather.point(x,localY)
   }
 }
 function queue(){if(!frame)frame=requestAnimationFrame(draw)}
 function layout(){requested=true;queue()}
 function hover(e){
   if(e.pointerType!=='mouse')return
   if(!hasMouse()){
     mouseSeen=true
     sync()
   }
   if(!active)return
   pointer={x:e.clientX,y:e.clientY};queue()
 }
 function leave(){
   if(!pointer)return
   pointer=null;highlight(-1000,-1000,0);weather.point();clearGlint()
 }
 function sync(){
   const enabled=hasMouse()&&inView&&!reduce.matches&&!document.hidden&&!document.querySelector('dialog[open]')&&scene!=='white'&&scene!=='off'
   if(enabled===active){layout();return}
   active=enabled
   if(active){
     window.addEventListener('scroll',queue,{passive:true})
     layout()
   }else{
     cancelAnimationFrame(frame);frame=0
     window.removeEventListener('scroll',queue)
     leave()
     bank.style.transform=''
     $('seasonArt').style.removeProperty('--sky-y')
     comet.setAttribute('opacity','0')
     starField.style.transform=''
     $('pine').style.translate=$('luna').style.translate=''
   }
 }
 viewport.addEventListener('pointermove',hover,{passive:true})
 viewport.addEventListener('pointerleave',leave)
 viewport.addEventListener('pointercancel',leave)
 window.addEventListener('blur',leave)
 window.addEventListener('pageshow',layout)
 finePointer.addEventListener('change',()=>{mouseSeen=false;sync();layout()})
 if('ResizeObserver' in window){
   const observer=new ResizeObserver(layout)
   for(const node of [viewport,$('about'),$('bulletin'),label,viewport.querySelector('.bio')])observer.observe(node)
 }else window.addEventListener('resize',layout,{passive:true})
 document.fonts.ready.then(layout)
 sync();layout()
 return sync
}

syncStarlight=installStarlight()
