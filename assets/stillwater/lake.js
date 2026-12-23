import {scenePicker} from '/assets/scene-picker.js?v=8612121746b9'
// Seren · Moon Window / Still Water. No framework or render loop at rest.
const $=id=>document.getElementById(id)
const en=document.documentElement.lang==='en', tr=(a,b)=>en?b:a
// Reflect only the visible portion of the picture. The clipped strip shares
// the lake's bitmap and the boat's SVG, with no canvas or animation loop.
const sill=make('div',null,'sw-sill')
const mirror=make('div',null,'sw-mirror')
const reflected=make('div',null,'sw-inverse')
sill.setAttribute('aria-hidden','true')
reflected.innerHTML='<svg width="100%" height="100%" aria-hidden="true"><use href="#skiff"/></svg>'
mirror.append(reflected)
sill.append(mirror)
$('border').after(sill)
function alignMirror(){
 const {cy,cx,r,H,m,dw,dh,l,t}=g
 const line=cy+.975*r
 const boat=$('skiff').style
 const depth=Math.min(m ? .6*r : .91*r,H-line)
 Object.assign(sill.style,{top:px(line),height:px(depth)})
 Object.assign(reflected.style,{
   left:px(cx-r),top:px(cy-r-line),width:px(2*r),height:px(2*r),
   backgroundPosition:px(l-cx+r)+' '+px(t-cy+r),backgroundSize:px(dw)+' '+px(dh)
 })
 Object.assign(reflected.firstChild.style,{
    left:px(parseFloat(boat.left)-cx+r),top:px(parseFloat(boat.top)-cy+r),
    width:boat.width,height:boat.height
 })
}

function setArtwork(m){
 const file='/assets/stillwater/'+(scene==='white'?'white-':'')+(m?'m':'d')+'.webp'
 if(artSource===file)return
 artSource=file
 const view=$('view')
 viewport.classList.remove('art-ready')
 view.onload=()=>viewport.classList.add('art-ready')
 reflected.style.backgroundImage='url("'+file+'")'
 view.src=file
 if(view.complete&&view.naturalWidth)viewport.classList.add('art-ready')
}
const api='https://tsy-personal-site.aptmarmot.chatgpt.site/api/lake'
const motionQuery=matchMedia('(prefers-reduced-motion:reduce)')
const finePointer=matchMedia('(hover:hover) and (pointer:fine)')
function read(key){try{return localStorage.getItem(key)}catch{return null}}
function save(key,value){try{if(value==null)localStorage.removeItem(key);else localStorage.setItem(key,value)}catch{}}
let settings={season:'moon',terms:true,accepting:true,showLights:true}
let syncStarlight
let scene='moon',lights=[],inView=true,position=null,customScene=read('tsy-season')
let classic=read('sw-classic')==='yes',termPreview=false,sky={},lastSky=''
const validScenes=['moon','white','spring','summer','autumn','winter','off','auto']
if(!validScenes.includes(customScene))customScene=read('tsy-winter')==='off'?'off':null
function composition(W,H){
 const {max,min,hypot}=Math
 const m=W<=660||W/H<1.012,aw=m?660:2112,ah=m?960:1160
 const short=!m&&H<=560
 const s=m?min(W/390,H/800,1.56):min(W/1440,short?(H-120)/680:H/850)
 const X=W/2,Y=H/2
 const cx=m?X:short?W*.71:X+287*s,cy=m?Math.max(Y-178*s,112+125*s):short?Y+5:Math.max(Y-23*s,92+273*s),r=m?Math.min(129*s,Y-cy-40*s):Math.min(282*s,cy-94)
 const edge=hypot(max(cx,W-cx),max(cy,H-cy))+3
 const anchorX=m?X:short?W*.095:X-541*s,actionY=m?cy+r+32*s:cy+r*1.054+44*max(.8,s)
 // Extend the scene on wide, very tall or narrow screens while keeping the window centered.
 const dw=max(aw*s,m?W:1.17*W),dh=max(ah*s,H),l=min(0,max(W-dw,cx-(m?330:1343)*dw/aw)),t=min(0,max(H-dh,cy-(m?315:short?584:557)*dh/ah))
 const sx=dw/aw,sy=dh/ah,hy=t+sy*(m?374:741),mx=l+sx*(m?353:1391),my=t+sy*(m?248:452)
 const bx=mx-(m?43:91)*sx,by=hy+(m?31:61)*sy
 const pw=min((m?119:286)*s,(W-mx)*.73),px=W-pw,py=my-pw*.28
 const footY=H-(m?max(34,41*s):max(36,58*s)),footX=m?X:W-max(173,184*s)
 return {m,W,H,s,X,Y,cx,cy,r,edge,anchorX,actionY,dw,dh,l,t,aw,ah,sx,sy,bx,by,hy,mx,my,pw,px,py,footX,footY}
}
function revealBox(g,u){
 const {r,cx,cy,edge}=g
 const t=u*u*(3-2*u)
 const radius=r+(edge-r)*t
 return {radius,x:cx+.018*r*(1-u),y:cy-.016*r*(1-u),rim:radius+.047*r*(1-u),fade:Math.max(0,1-u*2.56),shade:Math.min(1,t*4.8),pine:Math.min(1,t*2.6),jewel:-.427+.165*t}
}
function shore(g,y){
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
function onWater(g,x,y){
 const {left,right}=shore(g,y)
 return y>g.hy+6*g.sy&&x>=left&&x<=right&&y<=g.H
}
function reflect(p,g,x,y,age){
 if(age<=0||age>=1.85)return
 const {sin,cos,PI,pow,max,min}=Math
 const {m,W,H,s,sy,hy}=g
 const depth=min(1,max(0,(y-hy)/(H-hy))),size=s*(m?83:147)*(.64+.63*depth)
 const ratio=.144+.137*depth
 p.save()
 p.beginPath()
 const top=max(hy,y-size*.38),bottom=y+size*.38
 for(let i=0;i<=60;i++){let Y=top+(bottom-top)*i/60;p.lineTo(shore(g,Y).left,Y)}
 for(let i=60;i>=0;i--){let Y=top+(bottom-top)*i/60;p.lineTo(shore(g,Y).right,Y)}
 p.closePath();p.clip()
 p.translate(x,y)
 if(age<.58){
   const R=(m?23:33)*s,amt=sin(PI*age/.58)
   const light=p.createRadialGradient(0,0,0,0,0,R)
   light.addColorStop(0,'rgba(255,254,240,'+.82*amt+')');light.addColorStop(.38,'rgba(205,229,250,'+.23*amt+')');light.addColorStop(1,'#e5efff00')
   p.save();p.scale(1,.58);p.fillStyle=light;p.fillRect(-R,-R,R*2,R*2);p.restore()
 }
 for(let j=0;j<4;j++){
   let t=(age-j*.134)/1.435
   if(t<0||t>=1)continue
   let R=(1-(1-t)**1.65)*size*(1-.094*j),amp=(1-t)**1.3*Math.min(1,t*11)*(1-j*.118)
   for(let part=0;part<12;part++){
      let angle=part*PI/6,shine=.46+.51*cos(2*angle+R*.056+j*.47)**2
      for(let pass=0;pass<2;pass++){
         p.beginPath()
         for(let i=0;i<=16;i++){
          let a=angle+i*PI/96
          let X=R*cos(a),Y=ratio*R*sin(a)+t*.97*(sin(13*a+.12*R)+.43*sin(32*a+.19*R))
          p.lineTo(X,Y+pass*1.31*s)
         }
         p.strokeStyle=pass?'rgba(7,27,46,'+.58*amp*shine+')':'rgba(235,246,255,'+amp*shine+')'
         p.lineWidth=max(.54,(pass?1.22:.92)*s);p.stroke()
      }
   }
 }
 p.restore()
}
function gleam(p,g,phase){
 if(phase<=0||phase>=1)return
 const {sin,PI,abs,exp}=Math
 const {mx,hy,H,m,s,bx,by}=g
 const weight=sin(phase*PI)**1.18
 const R=(m?15:29)*s
 let x=bx-2*s,y=by-(m?8:15)*s
 const G=p.createRadialGradient(x,y,0,x,y,R)
 G.addColorStop(0,'rgba(255,224,172,'+weight*.79+')');G.addColorStop(.48,'rgba(255,205,131,'+weight*.176+')');G.addColorStop(1,'#ffcf9d00')
 p.fillStyle=G;p.fillRect(x-R,y-R,R*2,R*2)
 let seed=521
 function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 for(let i=0;i<330;i++){
   let d=rnd()**1.2,dx=(rnd()+rnd()-1)*s*(m?38:88)*(.27+d),L=s*rnd()*(m?10:20)*(.37+d)
   let light=weight*exp(-105*(d-phase*.91)**2)*(.28+rnd()*.7)
   if(light<.02)continue
   p.fillStyle='rgba(254,251,237,'+light+')'
   p.fillRect(mx+dx-L/2,hy+d*(H-hy)*.69,L,.42+rnd()*.83)
 }
}

const viewport=$('stage'),reduce={get matches(){return window.tsyMotion.reduced||scene==='off'||motionQuery.matches}};
let g,progress=0,full=false,picking=false,anim=0,layout=0,artSource=null,feedback=0,glint=null,waves=[],ctx=null
const px=n=>n+'px',fx=$('ripples')
function resetFX(){
 cancelAnimationFrame(feedback)
 feedback=0;glint=null;waves.length=0
 if(ctx){ctx.clearRect(0,g.hy-4,g.W,g.H-g.hy+5);fx.hidden=true}
}
function animateFX(){
 if(reduce.matches||document.hidden||!inView||!full||feedback)return
 fx.hidden=false
 if(!ctx)ctx=fx.getContext('2d')
 if(!ctx)return
 const z=Math.min(window.devicePixelRatio||1,1.6)
 const ww=Math.ceil(g.W*z),hh=Math.ceil((g.H-g.hy+5)*z)
 if(fx.width!==ww||fx.height!==hh){fx.width=ww;fx.height=hh}
 ctx.setTransform(z,0,0,z,0,-z*(g.hy-4))
 function draw(now){
   feedback=0
   ctx.clearRect(0,g.hy-4,g.W,g.H-g.hy+5)
   if(glint!==null){
     let t=(now-glint)/1590
     if(t>=1)glint=null
     else gleam(ctx,g,t)
   }
   waves=waves.filter(b=>now-b.t<1850)
   for(let b of waves)reflect(ctx,g,b.x,b.y,(now-b.t)/1000)
   if(waves.length||glint!==null)feedback=requestAnimationFrame(draw)
   else fx.hidden=true
 }
 feedback=requestAnimationFrame(draw)
}
function tapWater(x,y){
 if(!full||!onWater(g,x,y))return
 if(reduce.matches){$('notice').textContent=tr('已開啟減少動態效果，湖面維持靜止。','Lake motion is off.');return}
 const now=performance.now()
 if(waves.length&&now-waves[waves.length-1].t<105)return
 if(waves.length>=2)waves.shift()
 waves.push({x,y,t:now})
 animateFX()
}
function circle(id,x,y,r){
 const el=$(id)
 el.setAttribute('cx',x);el.setAttribute('cy',y);el.setAttribute('r',r)
}
function paint(){
 const q=revealBox(g,progress)
 const style=$('lake').style
 style.clipPath=progress===1?'none':'circle('+px(q.radius)+' at '+px(g.cx)+' '+px(g.cy)+')'
 style.webkitClipPath=style.clipPath
 $('filter').style.opacity=q.shade
 $('pine').style.opacity=q.pine
 $('border').style.opacity=q.fade
 $('arc').style.opacity=q.fade
 sill.style.opacity=q.fade
 $('actions').style.opacity=full?Math.min(1,Math.max(0,(progress-.48)*2.9)):Math.max(0,1-progress*3)
 $('actions').style.pointerEvents=+$('actions').style.opacity<.5?'none':'auto'
 if(q.fade>0){
  circle('circle',g.cx,g.cy,q.radius+1.43*g.s)
  circle('inset',g.cx,g.cy,q.radius)
  circle('orbit',q.x,q.y,q.rim)
  $('jewel').setAttribute('transform','translate('+(q.x+Math.cos(q.jewel)*q.rim)+' '+(q.y+Math.sin(q.jewel)*q.rim)+') scale('+g.r*.0044+')')
 }
}
function resize(){
 if(g&&g.W===viewport.clientWidth&&g.H===viewport.clientHeight)return
 resetFX()
 g=composition(viewport.clientWidth,viewport.clientHeight)
 const {W,H,s,X,Y,cx,cy,r,m,anchorX,actionY,l,t,dw,dh,px:pineX,py,pw,footX,footY,hy}=g
 viewport.classList.toggle('portrait',m)
 const vars={s,cx,cy,r,anchor:anchorX,action:actionY,footX,footY,logo:m?Math.max(28,Math.min(W*.088,42)):Math.max(42,95*s),nav:m?Math.max(28,36*s):Math.max(28,61*s)}
 for(const [key,n] of Object.entries(vars))viewport.style.setProperty('--'+key,px(n))
 Object.assign($('view').style,{width:px(dw),height:px(dh),left:px(l),top:px(t)})
 Object.assign($('pine').style,{width:px(pw),height:px(pw*.7),left:px(pineX),top:px(py)})
 Object.assign($('look').style,{width:px(2*r),height:px(2*r),left:px(cx-r),top:px(cy-r)})
 Object.assign(fx.style,{width:px(W),height:px(H-hy+5),top:px(hy-4)})
 positionLayers();alignMirror();paint()
}
function settle(){
 cancelAnimationFrame(anim);anim=0;progress=full?1:0;paint()
}
function toggle(){
 if(picking)stopPick()
 cancelAnimationFrame(anim);anim=0;full=!full;resetFX()
 viewport.classList.toggle('full',full);updateActivity()
 if(!full&&termPreview){termPreview=false;timeSky()}
 renderLights()
 $('toggle').setAttribute('aria-expanded',String(full))
 $('caption').textContent=full?tr('收窗','Close window'):tr('開窗','Open window')
 $('touch').hidden=!full||reduce.matches
 $('look').hidden=full
 $('notice').textContent=full?tr('已展開月窗。','Window open.'):tr('已收回月窗。','Window closed.')
 $('filter').style.transition='none'
 if(reduce.matches||document.hidden){settle();return}
 const from=progress,to=full?1:0,ms=(full?1250:1040)*Math.abs(to-from)
 if(ms<16){settle();return}
 let first=null
 function move(t){
   first??=t
   const dt=Math.min(1,(t-first)/ms)
   progress=from+(to-from)*dt
   if(full&&progress>.64&&glint===null){
    glint=t;animateFX()
   }
   if(dt===1){settle();return}
   paint();anim=requestAnimationFrame(move)
 }
 paint();anim=requestAnimationFrame(move)
}
$('look').onclick=$('toggle').onclick=toggle
function chooseWater(x,y){
 if(!full||!onWater(g,x,y))return
 tapWater(x,y)
 if(picking){
   position={x:x/g.W,y:(y-g.hy)/(g.H-g.hy)}
   stopPick();compose()
 }
}
$('touch').onclick=()=>chooseWater(g.mx,g.hy+(g.H-g.hy)*.42)
$('lake').onclick=e=>{
 const box=viewport.getBoundingClientRect()
 chooseWater(e.clientX-box.left,e.clientY-box.top)
}
document.addEventListener('keydown',e=>{
 if(!e.defaultPrevented&&e.key==='Escape'&&!e.repeat&&!document.querySelector('.scene-picker [aria-expanded=true]')&&!document.querySelector('dialog[open]')){
  if(picking){stopPick();compose()}
  else if(full){toggle();$('toggle').focus({preventScroll:true})}
 }
})
if('ResizeObserver' in window)new ResizeObserver(resize).observe(viewport)
else window.addEventListener('resize',()=>{cancelAnimationFrame(layout);layout=requestAnimationFrame(resize)},{passive:true})
document.addEventListener('visibilitychange',()=>{if(document.hidden){resetFX();settle()}})
window.addEventListener('tsy-motion',()=>{resetFX();$('touch').hidden=!full||reduce.matches&&!picking;settle()})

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
// The pre-window landscape atlas contains two separate crops of each season.
// The moon window clips the lake above this backdrop. The near bank and
// weather sit behind the text and never receive taps.
const panorama=make('div',null,'scenery')
const weather=make('div',null,'season-field')
const bank=make('div',null,'sw-bank')
for(const layer of [panorama,weather,bank])layer.setAttribute('aria-hidden','true')
$('lake').before(panorama)
$('lake').after(weather,bank)
let backdropKey='',weatherKey='',mills=[],flies=[]
async function backdrop(theme,tall){
 const profile=tall?'tall':'wide',key=theme+'-'+profile
 if(key===backdropKey)return
 backdropKey=key
 if(theme==='white'){panorama.replaceChildren();return}
 const base='/assets/scenes/'+(['moon','off'].includes(theme)?'winter':theme)+'-'
 const img=new Image()
 img.src=base+profile+'.webp'
 try{await img.decode()}catch{if(backdropKey===key)backdropKey='';return}
 if(backdropKey!==key)return
 const art=make('div',null,'scene-paint')
 for(const part of ['sky','shore']){
   const layer=make('div',null,part)
   layer.style.backgroundImage='url("'+img.src+'")'
   art.append(layer)
 }
 const old=panorama.lastElementChild
 panorama.replaceChildren(art)
 if(old&&old.animate&&!reduce.matches){
   old.style.zIndex='1'
   panorama.prepend(old)
   const fade=old.animate([{opacity:1},{opacity:0}],{duration:420,easing:'ease-out'})
   fade.onfinish=fade.oncancel=()=>old.remove()
 }
}
function paintWeather(){
 const {W,H,m}=g
 const key=[W,H,scene].join('/')
 if(weatherKey===key)return
 weatherKey=key
 const k=Math.min(W/1100,H/710,1.45)
 viewport.style.setProperty('--edge-size',px(640*k/1.45))
 viewport.style.setProperty('--drop',px(H+64))
 backdrop(scene,m)
 weather.replaceChildren();bank.replaceChildren();mills=[];flies=[]
 if(['white','moon','off'].includes(scene)){
   bank.style.backgroundImage='none'
   return
 }
 bank.style.backgroundImage='url("/assets/scenes/'+scene+'-edge.webp")'
 const summer=scene==='summer',winter=scene==='winter'
 if(summer)for(const [x,b,size] of [[52,188,27],[157,136,19],[236,85,14]]){
   const mill=make('i',null,'mill')
   const blades=make('i')
   mill.append(blades);bank.append(mill)
   Object.assign(mill.style,{left:px(x*k),bottom:px(b*k-86),transform:'scale('+k*size/24+')'})
   blades.style.animationDuration=(size/28*9.65)+'s'
   mills.push({x:x*k,y:H-b*k,blades})
 }
 const count=summer?Math.max(9,Math.min(38,Math.round(W*H/55000))):
   Math.max(22,Math.min(m?28:100,Math.round(W*H/16500)))
 const scale=Math.max(.93,Math.min(1.52,Math.sqrt(W*H/1030000)))
 let seed=733
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 for(let i=0;i<count;i++){
   const x=W*rand(),depth=.35+.65*rand()
   const y=summer?H*(m ? .817+.08*depth : .74+.22*depth):H*rand()
   const size=scale*(winter?5+rand()*5:summer?8+rand()*9:14+rand()*12)
   const sprite=make('i',null,summer?'sw-firefly':'flake')
   Object.assign(sprite.style,{width:px(size),height:px(size),left:px(x),top:px(y)})
   const period=summer?3+rand()*4:(H+64)/((winter?34:37)*depth*scale)
   sprite.style.setProperty('--time',period.toFixed(3)+'s')
   sprite.style.setProperty('--delay',(-period*y/H).toFixed(3)+'s')
   sprite.style.rotate=rand()*360+'deg'
   sprite.style.setProperty('--spin',rand()>.5?'1turn':'-1turn')
   sprite.style.setProperty('--alpha',(.32+.52*depth).toFixed(2))
   if(summer)flies.push({sprite,x,y})
   weather.append(sprite)
 }
}
function wind(x,y){
 for(const mill of mills){
   const near=Math.hypot(x-mill.x,y-mill.y)<100
   if(near===mill.near)continue
   mill.near=near
   for(const anim of mill.blades.getAnimations?.()||[])anim.updatePlaybackRate?.(near?7:1)
 }
 for(const fly of flies){
   const pull=.45*Math.max(0,1-Math.hypot(x-fly.x,y-fly.y)/145)
   const offset=pull?px((x-fly.x)*pull)+' '+px((y-fly.y)*pull):''
   if(fly.sprite.style.translate!==offset)fly.sprite.style.translate=offset
 }
}

function timeSky(){
 const now=Date.now()
 sky=ephemeris(now)
 const day=new Date(now+28800000).toISOString()
 $('taipei').textContent='TPE  '+day.slice(11,16)
 $('taipei').dateTime=new Date(now).toISOString()
 const key=[day.slice(0,13),customScene,settings.season,settings.terms,classic,termPreview].join(':')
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
 setArtwork(g.m)
 paintPicker(customScene==='auto'?'auto':scene)
 $('lake').setAttribute('aria-label',scene==='white'?tr('霧藍遠山映在湖面，白月下有一葉小舟。','A pale moon over misty blue hills and a boat on the lake.'):nightLabel)
 const selected=classic?.156:sky.phase
 const c=Math.cos(2*Math.PI*selected), waxing=selected<.5
 const radius=Math.max(.01,Math.abs(50*c)), sweep=Number(waxing)
 $('lit').setAttribute('d','M0 -50 A50 50 0 0 '+sweep+' 0 50 A'+radius+' 50 0 0 '+(c>=0?1-sweep:sweep)+' 0 -50Z')
 $('luna').style.transform=classic?'rotate(23deg)':''
 $('phaseText').textContent=special?sky.termName:classic?tr('弦月','Crescent'):sky.label
 paintWeather()
 updateActivity()
}
function positionLayers(){
 const {mx,my,bx,by,m,s,sx,sy}=g
 const moon=(m?21.25:46)*Math.min(sx,sy),boat=(m?.78:1.5)*s
 Object.assign($('luna').style,{left:px(mx-moon),top:px(my-moon),width:px(2*moon),height:px(2*moon)})
 Object.assign($('skiff').style,{left:px(bx-27*boat),top:px(by-24*boat),width:px(54*boat),height:px(50*boat)})
 lastSky='';timeSky();renderLights();fitBio()
}
let audio=null,gain=null,timbre=null,swell=null,chimes=null,kind='off',volume=.32
function chime(){
 if(!audio||audio.state!=='running'||kind!=='bell'||!inView||document.hidden||!full)return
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
 const visible=inView&&!document.hidden
 viewport.classList.toggle('alive',visible&&!reduce.matches)
 if(scene==='white')$('pine').style.transform=''
 if(!visible||reduce.matches){resetFX();settle();$('pine').style.transform=''}
 clearInterval(chimes);chimes=null
 if(audio){
  if(visible&&full&&kind!=='off'){
    audio.resume().catch(()=>{})
    if(kind==='bell')chimes=setInterval(chime,17000)
  }else audio.suspend().catch(()=>{})
 }
 $('soundOff').hidden=kind==='off'||!full
}
async function sound(next){
 kind=next
 if(next==='off'){
   if(audio)audio.close().catch(()=>{})
   audio=null;gain=null;updateActivity();return
 }
 try{
  if(!full)toggle()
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
function showPanel(title){
 panel.replaceChildren()
 const heading=make('h2',title);heading.id='swTitle'
 const close=button('×',()=>panel.close());close.className='close';close.setAttribute('aria-label',tr('關閉','Close'))
 panel.append(heading,close)
 if(!panel.open)panel.showModal()
 panel.scrollTop=0;close.focus({preventScroll:true})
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
 panel.append(make('p',[tr('臺北','Taipei'),$('taipei').textContent.slice(4),sky.label,illumination+'%',sky.near?sky.termName:''].filter(Boolean).join('  ·  ')))
 selectBox(panel,tr('月相','Moon'),{today:tr('跟隨今日月相','Today’s phase'),classic:tr('固定弦月','Classic crescent')},classic?'classic':'today',v=>{classic=v==='classic';save('sw-classic',classic?'yes':null);timeSky()})
 if(motionQuery.matches)panel.append(make('small',tr('系統已開啟減少動態效果。','Reduced motion is active.')))
 selectBox(panel,tr('全景環境音','Panorama sound'),{off:tr('關閉','Off'),lake:tr('湖水','Water'),pine:tr('松風','Wind in the pines'),bell:tr('湖水與風鈴','Water & chimes')},kind,sound)
 const label=make('label',tr('音量','Volume')),input=make('input')
 input.type='range';input.min=0;input.max=100;input.value=volume*100
 input.oninput=()=>{volume=+input.value/100;if(gain)gain.gain.setTargetAtTime(volume,audio.currentTime,.04)}
 label.append(input);const msg=make('small',tr('使用聲音時會展開全景，離開湖面即暫停。','Sound opens the panorama and pauses when the lake is out of view.'));msg.id='soundMsg'
 panel.append(label,msg)
 if(settings.terms)panel.append(button(termPreview?tr('結束節氣預覽','End preview'):tr('預覽鄰近節氣 · ','Preview · ')+sky.termName,()=>{
   termPreview=!termPreview;lastSky='';timeSky();panel.close()
   if(!full)toggle()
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
$('skyInfo').onclick=preferences
window.addEventListener('pageshow',e=>{
 if(!e.persisted)return
 const value=read('tsy-season')
 customScene=validScenes.includes(value)?value:null
 termPreview=false;timeSky()
})
let moveFrame
viewport.addEventListener('pointermove',ev=>{
 if(!full||reduce.matches||scene==='white'||!inView||!finePointer.matches||ev.pointerType!=='mouse'||moveFrame)return
 moveFrame=requestAnimationFrame(()=>{
   moveFrame=0
   $('pine').style.transform='translate('+px(-3+ev.clientX/g.W*3)+','+px((ev.clientY/g.H-.5)*5)+')'
 })
},{passive:true})
if('IntersectionObserver' in window)new IntersectionObserver(entries=>{
 inView=entries.at(-1).isIntersecting
 if(!inView&&picking)stopPick()
 if(inView)timeSky()
 updateActivity()
}).observe(viewport)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)timeSky();updateActivity()})
window.addEventListener('tsy-motion',updateActivity)
window.addEventListener('pagehide',()=>{inView=false;updateActivity()})
window.addEventListener('pageshow',()=>{inView=viewport.getBoundingClientRect().bottom>0;updateActivity()})
setInterval(()=>{if(!document.hidden&&inView)timeSky()},30000)
let loaded=false,failed=false,draft=null,posting=false
const palette={amber:'#ffe1a0',silver:'#daefff',rose:'#ffc9ba'}
const nameOf=i=>i.name||tr('匿名訪客','Anonymous')
function renderLights(){
 const layer=$('lights')
 layer.replaceChildren()
 // On narrow screens keep the lamps between the horizon and the wordmark.
 layer.hidden=!full||!settings.showLights
 if(layer.hidden)return
 const occupied=[],{hy,W,H,m,bx,by}=g
 const bottom=m?Math.min(H-87,g.Y-6*g.s):H-87
 // A requested position is a preference. Snap to the nearest clear patch of water.
 for(const item of lights.slice(0,m&&W<480?4:m?5:9)){
   let best=Infinity,spot
   for(let y=hy+24;y<=bottom;y+=10){
     const {left,right}=shore(g,y)
     for(let x=Math.max(26,left+9);x<Math.min(W-26,right-9);x+=12){
       if((!m&&x<W*.51)||(Math.abs(x-bx)<54&&Math.abs(y-by)<35)||occupied.some(b=>Math.abs(x-b.x)<48&&Math.abs(y-b.y)<50))continue
       // Map each stored depth into the smaller usable water area in portrait.
       const preferredY=m?hy+24+(bottom-hy-24)*item.y:y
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
function book(id){
 showPanel(tr('湖上的燈','Lake letters'))
 if(!loaded){
   panel.append(make('p',failed?tr('暫時讀不到留言。','Messages unavailable.'):tr('正在讀取…','Loading…')),button(tr('重新讀取','Retry'),async()=>{if(await loadLake()&&panel.open)book()}));return
 }
 if(!lights.length)panel.append(make('p',settings.accepting&&settings.showLights?tr('湖面還很安靜，留下第一盞燈吧。','The lake is quiet. Leave the first light.'):tr('目前沒有公開的留言。','No public messages at the moment.')))
 const entries=id?lights.filter(i=>i.id===id):lights
 let index=0
 const rows=make('div'),more=button(tr('顯示更多','Show more'),append)
 function append(){
   for(const item of entries.slice(index,index+10)){
     const article=make('article')
     const stamp=new Date(item.at).toLocaleDateString(en?'en-US':'zh-TW',{timeZone:'Asia/Taipei'})
     article.append(make('small',(item.pinned?'✦  ':'')+nameOf(item)+'　·　'+stamp),make('p',item.text))
     if(item.reply)article.append(make('p','Seren　／　'+item.reply,'reply'))
     rows.append(article)
   }
   index+=10;more.hidden=index>=entries.length
 }
 append()
 if(id)panel.append(button(tr('全部湖燈','All messages'),()=>book()))
 if(settings.accepting)panel.append(button(tr('我也想點燈','Leave a light'),compose,'primary'))
 panel.append(rows,more)
}
function compose(){
 showPanel(tr('留一盞燈','Leave a light'))
 if(!settings.accepting){panel.append(make('p',tr('目前暫停接收新留言。','New messages are paused.')));return}
 if(posting){panel.append(make('p',tr('正在送出…','Sending…')));return}
 if(!draft)draft={name:'',text:'',color:'amber',ticket:crypto.randomUUID()}
 const form=make('form')
 form.method='dialog'
 const note=tr('暱稱與留言經站主審核後會公開，請勿填寫聯絡方式或個人資料。','Your name and message will appear after review. Please leave out contact details and personal information.')
 form.append(make('p',note))
 const privacy=make('details')
 privacy.append(make('summary',tr('資料如何使用','Privacy')),make('small',tr('留言由站主保管，若要移除請透過頁尾聯絡。防濫用使用來源位址產生的代碼，超過 24 小時的紀錄於後續收件時清理。','Messages are stored for moderation. Contact Seren via the footer to request removal. Rate limits use an address-derived token. Entries older than 24 hours are cleared on the next successful submission.')))
 form.append(privacy)
 function input(field,title,max,multi){
   const label=make('label',title),n=make(multi?'textarea':'input')
   n.value=draft[field];n.maxLength=max;n.autocomplete='off'
   if(multi){n.rows=3;n.required=true}
   n.oninput=()=>{draft[field]=n.value;draft.ticket=crypto.randomUUID();counter.textContent=draft.text.length+' / 160'}
   label.append(n);form.append(label);return n
 }
 input('name',tr('暱稱（可留空）','Name (optional)'),24)
 const message=input('text',tr('想留給 Seren 的話','Message for Seren'),160,true)
 const counter=make('small',draft.text.length+' / 160');form.append(counter)
 const trap=make('input');trap.hidden=true;trap.tabIndex=-1;trap.name='website';trap.autocomplete='off'
 form.append(trap)
 selectBox(form,tr('燈色','Light'),en?{amber:'Amber',silver:'Moonlight',rose:'Rose'}:{amber:'琥珀',silver:'月白',rose:'櫻色'},draft.color,v=>{draft.color=v;draft.ticket=crypto.randomUUID()})
 const tools=make('div',null,'tools'),pick=button(position?tr('重新選位','Move light'):tr('選擇湖面位置','Choose a spot'),()=>{
   panel.close()
   if(!full)toggle()
   settle()
   picking=true;viewport.classList.add('place-light')
   $('placement').hidden=$('touch').hidden=false
   $('touch').textContent=tr('放在湖心','Place at lake centre')
   $('cancelSpot').focus({preventScroll:true})
 })
 const send=make('button',tr('送出審核','Submit for review'),'primary');send.type='submit'
 const msg=make('output');msg.setAttribute('role','status')
 tools.append(pick)
 form.append(tools,send,msg);panel.append(form)
 form.onsubmit=async ev=>{
   ev.preventDefault()
   if(posting)return
   if(!draft.text.trim()){message.focus();return}
   posting=true;send.disabled=true;pick.disabled=true
   for(const ctrl of form.querySelectorAll('input,select,textarea'))ctrl.disabled=true
   msg.textContent=tr('正在送出…','Sending…')
   try{
    const payload={...draft,website:trap.value,...(position||{x:.18+Math.random()*.64,y:.24+Math.random()*.32})}
    const resp=await lakeRequest({method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
    if(resp.status!==202||!(await resp.json()).pending){
      const errors={429:tr('點燈次數較多，請稍後再試。每分鐘一則，每天最多六則。','Try later. Limit of one per minute and six daily.'),403:tr('目前暫停收件。','Submissions paused.'),400:tr('請檢查留言內容與長度。','Check the message and its length.')}
      throw errors[resp.status]||null
    }
    draft=null;position=null
    const thanks=tr('留言已送達，審核通過後就會出現在湖面。','Message received. Your light will appear after review.')
    if(panel.contains(form)&&panel.open){showPanel(tr('謝謝你的燈','Thank you'));panel.append(make('p',thanks),button(tr('回到湖邊','Back to the lake'),()=>panel.close(),'primary'))}
    else $('notice').textContent=thanks
   }catch(err){
    msg.textContent=typeof err==='string'?err:tr('無法確認送達，文字已留在這個分頁，請稍後再試。','Delivery unconfirmed. Your draft is here. Please retry.')
   }finally{posting=false;send.disabled=false;pick.disabled=false;for(const ctrl of form.querySelectorAll('input,select,textarea'))ctrl.disabled=false}
 }
}
function stopPick(){
 if(!picking)return
 picking=false;viewport.classList.remove('place-light')
 $('placement').hidden=true
 $('touch').hidden=!full||reduce.matches
 $('touch').textContent=tr('輕觸湖面','Touch the lake')
}
$('cancelSpot').onclick=()=>{stopPick();compose()}
$('lightOpen').onclick=()=>{stopPick();compose()}
$('readOpen').onclick=()=>{stopPick();book()}
const bio=viewport.querySelector('.bio')
function fitBio(){
 bio.style.fontSize=''
 const width=g.m?g.W*.91:g.cx-g.r-g.anchorX-36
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
 try{return await fetch(api,{...options,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal})}
 finally{clearTimeout(timeout)}
}
async function loadLake(){
 try{
   const r=await lakeRequest()
   if(!r.ok)throw Error()
   const data=await r.json()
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
 const outer=make('div',null,'layer sw-sky'),inner=make('div',null,'layer sw-sky')
 for(const layer of [outer,inner])layer.setAttribute('aria-hidden','true')
 $('lake').before(outer)
 // The sky belongs to the landscape. Pine needles, moon and boat occlude it.
 $('luna').before(inner)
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
 // Duplicate only the sky visible on both sides of the moving circular rim.
 function populate(box){
   const {W,H,m,mx,my,s,hy,cx,cy,r}=g
   const key=[W,H,finePointer.matches,viewport.querySelector('.bio').textContent].join('/')
   if(measured===key)return
   measured=key
   let seed=30117
   const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
   const avoid=[...viewport.querySelectorAll('.identity>*')].map(node=>node.getBoundingClientRect())
   stars=[];outer.replaceChildren();inner.replaceChildren()
   const count=Math.min(finePointer.matches?145:44,Math.max(m?44:34,Math.round(W*H/10600)))
   const scale=Math.max(.93,Math.min(1.52,Math.sqrt(W*H/1030000)))
   const skyLine=my+(hy-my)*.30
   inner.style.height=px(Math.ceil(skyLine+18))
   outer.style.height=px(Math.ceil(H*.68+18))
   for(let i=0;i<count;i++){
     const x=random()*W,y=m ? 81+random()*(H*.52-81) : random()*H*.68
     const depth=.35+.65*random(),phase=random(),v=random()
     const spark=v>.88,size=(spark?6+(v-.88)*44:1.1+v*1.85)*scale
     const rim=Math.hypot(x-cx,y-cy)-r
     if(y>skyLine&&rim<0)continue
     if(Math.hypot(x-mx,y-my)<Math.max(36,s*(m?43:78)))continue
     if(Math.abs(x-cx)<105&&Math.abs(y-g.actionY)<30)continue
     if(stars.some(p=>(p.x-x)**2+(p.y-y)**2<100))continue
     const over=avoid.some(b=>x>b.left-box.left-8&&x<b.right-box.left+12&&y>b.top-box.top-10&&y<b.bottom-box.top+8)
     const strength=(.5+.5*depth)*(over ? .17 : 1),halfCycle=Math.PI/(.74+.7*depth)
     const node=make('i',null,'sw-star'+(spark?' sw-cross':''))
     Object.assign(node.style,{left:px(x-size/2),top:px(y-size/2),width:px(size),height:px(size)})
     node.style.setProperty('--depth',strength.toFixed(3))
     node.style.setProperty('--period',halfCycle.toFixed(3)+'s')
     node.style.setProperty('--phase',(-2*phase*halfCycle).toFixed(3)+'s')
     if(over)node.style.setProperty('--response','.17')
     const nodes=[node]
     if(y<=skyLine){
       inner.append(node)
       if(rim>=-12){
         const twin=node.cloneNode()
         outer.append(twin);nodes.push(twin)
       }
     }else outer.append(node)
     stars.push({nodes,x,y,level:0})
   }
 }
 function measure(){
   if(!g)return
   const box=viewport.getBoundingClientRect(),dest=mark.getBoundingClientRect()
   // An optional announcement should stay readable; start below it.
   const announcement=!$('bulletin').hidden
   const x=dest.left+dest.width/2,y=dest.top+dest.height/2
   const dx=announcement?Math.min(146,box.right-x-28):box.left+g.mx-x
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
     for(const node of p.nodes){
       node.style.setProperty('--proximity',level/100)
       node.classList.toggle('sw-over',level>0)
     }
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
   if(previousY!==y){
     previousY=y
     inner.style.transform=outer.style.transform='translateY('+px(skyShift)+')'
     // Keep the background bitmap, waterline and hit targets stationary.
     $('luna').style.translate='0 '+px(Math.min(g.r*.078,shift*.035))
     $('pine').style.translate='0 '+px(-shift*.046)
     panorama.style.setProperty('--sky-y',px(shift*.095))
     panorama.style.setProperty('--lake-y',px(shift*.032))
     bank.style.transform='scale('+(1+shift*.00016)+')'
     trace(y)
   }
   if(pointer){
     const x=pointer.x-geometry.left,localY=pointer.y+y-geometry.top
     if(scene==='moon')highlight(x,localY,skyShift)
     if(scene==='summer')wind(x,localY)
   }
 }
 function queue(){if(!frame)frame=requestAnimationFrame(draw)}
 function layout(){requested=true;queue()}
 function hover(e){
   if(e.pointerType!=='mouse'||!active)return
   pointer={x:e.clientX,y:e.clientY};queue()
 }
 function leave(){
   if(!pointer)return
   pointer=null;highlight(-1000,-1000,0);wind(-1000,-1000)
 }
 function sync(){
   const enabled=finePointer.matches&&inView&&!reduce.matches&&!document.hidden&&scene!=='white'&&scene!=='off'
   if(enabled===active)return
   active=enabled
   if(active){
     viewport.addEventListener('pointermove',hover,{passive:true})
     window.addEventListener('scroll',queue,{passive:true})
     layout()
   }else{
     viewport.removeEventListener('pointermove',hover)
     window.removeEventListener('scroll',queue)
     leave()
     panorama.style.removeProperty('--sky-y')
     panorama.style.removeProperty('--lake-y')
     bank.style.transform=''
     comet.setAttribute('opacity','0')
     inner.style.transform=outer.style.transform=''
     $('pine').style.translate=$('luna').style.translate=''
   }
 }
 viewport.addEventListener('pointerleave',leave)
 viewport.addEventListener('pointercancel',leave)
 window.addEventListener('blur',leave)
 window.addEventListener('pageshow',layout)
 finePointer.addEventListener('change',()=>{sync();layout()})
 if('ResizeObserver' in window){
   const observer=new ResizeObserver(layout)
   for(const node of [viewport,$('about'),$('bulletin'),label,viewport.querySelector('.bio')])observer.observe(node)
 }else window.addEventListener('resize',layout,{passive:true})
 document.fonts.ready.then(layout)
 sync();layout()
 return sync
}

syncStarlight=installStarlight()
