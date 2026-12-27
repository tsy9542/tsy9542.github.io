import {scenePicker} from '/assets/scene-picker.js?v=852b82e1a044bb6e'
// Season controls and pointer-responsive decorations share one animation loop.
const motion = window.tsyMotion;
const readingPage = document.body.classList.contains('view-blog')
// Touch screens use a stationary sky. A handful of stars glow with CSS.
const touchScene = matchMedia('(hover:none) and (pointer:coarse)')
let inView = true
let scene=document.documentElement.hasAttribute('data-moon-white')?'white':document.documentElement.dataset.season
const paintPicker=scenePicker(setScene)
function updateControl(){
  document.documentElement.dataset.season=scene
  paintPicker(scene)
}
// Only small individual sprites move. No transparent fullscreen canvas and no
// devicePixelRatio-sized buffers when a window crosses between displays.
const panorama = document.querySelector('.panorama')
const orbit = document.querySelector('.hero-side')
const copy = document.querySelector('.hero-content')
const field = document.createElement('div')
field.className = 'season-field'
field.setAttribute('aria-hidden','true')
;(panorama || document.body).prepend(field)
const nodes = []
let width=0, height=0, scroll=0, scale=1, peak=.71, box=null
let frame=0, last=0, clock=0, resizeFrame=0
let pointer={x:-1000,y:-1000}
const water = document.createElement('div')
water.className = 'lake-light'
const mills = []
if (panorama) {
  field.append(water)
  for (let j=0; j<(touchScene.matches ? 8 : 20); j++) {
    const line=document.createElement('i')
    const t=(j*.381966)%1
    line.style.cssText=`left:${Math.sin(j*9.7)*(.018+.043*t)*100}%;top:${t*100}%;width:${4+t*15}px;animation-delay:-${j*.39}s`
    water.append(line)
  }
  for(const [x,b,size] of [[52,188,27],[157,136,19],[236,85,14]]) {
    const el=document.createElement('i')
    el.className='mill'
    el.append(document.createElement('i'))
    field.append(el)
    mills.push({x,b,size,el,angle:0,speed:0})
  }
}

const random = Math.random
const clamp = (min,n,max)=>Math.min(max,Math.max(min,n))
function populate() {
  const count=(scene==='off'||scene==='white')?0:scene==='moon'
    ? (panorama ? clamp(20,Math.round(width*height/10600),touchScene.matches ? 28 : 145) : 14)
    : panorama
    ? scene==='summer' ? clamp(9,Math.round(width*height/55000),38)
                      : clamp(18,Math.round(width*height/16500),touchScene.matches ? 24 : 124)
    : scene==='summer'?6:2*clamp(3,Math.round(height/120),16)
  while(nodes.length>count) nodes.pop().el.remove()
  while(nodes.length<count){
    const el=document.createElement('i')
    el.className='flake'
    field.append(el)
    nodes.push({el,x:random()*width,y:random()*(height+60),side:nodes.length%2,
      depth:.35+random()*.65,phase:random()*Math.PI*2,rotation:0,vx:0,melt:0,
      spin:random()>.5?1:-1,size:random()})
  }
  for (const p of nodes){
    const size=scene==='moon'
      ? (p.size>.88 ? 6+(p.size-.88)*44 : 1.1+p.size*1.85)*scale
      : (scene==='winter'?5+p.size*5:scene==='summer'&&panorama?8+p.size*9:14+p.size*12)*scale
    p.el.classList.toggle('spark',scene==='moon' && p.size>.88)
    p.el.style.width=size+'px'
    p.el.style.height=size+'px'
  }
}
function measure(){
  resizeFrame=0
  const w=document.documentElement.clientWidth, h=panorama?.clientHeight || innerHeight
  if(!w || !h) return
  // Preserve normalised positions, velocities and phases through a display switch.
  if (width && height && (width!==w || height!==h)){
    for(const p of nodes){p.x*=w/width;p.y*=(h+60)/(height+60)}
  }
  width=w; height=h
  scroll=touchScene.matches ? 0 : Math.max(0,scrollY)
  scale=panorama?clamp(.93,Math.sqrt(w*h/1030000),1.52):1
  if(panorama){
    peak=Number(getComputedStyle(panorama).getPropertyValue('--peak-x'))||.71
    water.style.left=peak*100+'%'
    const r=copy.getBoundingClientRect()
    box={left:r.left-12,right:r.right+12,top:r.top+scroll-12,bottom:r.bottom+scroll+12}
  }
  populate()
  onScroll()
}
function queueMeasure(){
  if(!resizeFrame&&!document.hidden) resizeFrame=requestAnimationFrame(measure)
}
// A still margin keeps articles readable without a continuous frame loop.
function visible(){return !document.hidden && (!panorama || (touchScene.matches ? inView : scroll<height))}
function active(){
  return !readingPage && visible() && !motion.reduced && scene!=='off'&&scene!=='white'
    && !(touchScene.matches && scene==='moon')
}
function schedule(){
  if(!frame && visible() && scene!=='off'&&scene!=='white')frame=requestAnimationFrame(render)
}
function suspend(){
  cancelAnimationFrame(frame);frame=0;last=0
  cancelAnimationFrame(resizeFrame);resizeFrame=0
  pointer={x:-1000,y:-1000}
}
function resume(){
  suspend()
  queueMeasure()
}
function onScroll(){
  scroll=touchScene.matches ? 0 : Math.max(0,scrollY)
  if(panorama){
    const offset=motion.reduced||(scene==='off'||scene==='white')?0:Math.min(scroll,height)
    orbit.style.setProperty('--parallax-y',(offset*.045).toFixed(1)+'px')
    water.style.transform=`translateY(${offset*.032}px)`
  }
  if (!visible()) return suspend()
  // Position a still sky in the same task that creates its stars. Otherwise
  // the first paint can briefly stack every dot in the upper-left corner.
  if (readingPage || (touchScene.matches && scene==='moon')) {
    cancelAnimationFrame(frame)
    render(0)
  } else schedule()
}
function render(time){
  frame=0
  if (!visible() || (scene==='off'||scene==='white'))return
  const play=active()
  // Cap updates on high-refresh monitors while keeping time-based movement.
  if (play && last && time-last<1000/(touchScene.matches?24:30)-1) {schedule();return}
  const dt=play?clamp(0,last?time-last:16,65):0
  last=play?time:0
  clock+=dt
  const scrollOffset=panorama?scroll:0
  if(scene==='summer' && panorama){
    const k=Math.min(width/1100,height/710,1.45)*(1+(play?scroll*.00016:0))
    for(const m of mills){
      const x=m.x*k, y=height-m.b*k
      const near=Math.hypot(pointer.x-x,pointer.y+scroll-y)<100
      m.speed+=((near?.0046:.00065)-m.speed)*(1-Math.exp(-dt/340))
      m.angle+=dt*m.speed*(28/m.size)
      m.el.style.transform=`translate(${x}px,${y}px) scale(${k*m.size/24})`
      m.el.firstChild.style.transform=`rotate(${m.angle}rad)`
    }
  }
  for(const p of nodes){
    const breeze=clock*.00063+p.phase
    if(!panorama){
      const margin=Math.min(width*.065,Math.max(14,(width-1120)*.4))
      const inset=margin*(.5+.32*Math.sin(clock*.00046+p.phase))
      p.x=p.side?width-inset:inset
    }
    const shift=play&&scene==='moon'?scroll*p.depth*.1:0
    let x=p.x,y=((p.y-shift)%(height+60)+(height+60))%(height+60)-30
    if(scene==='moon'){
      // The stars have fixed positions. Only their light responds to touch,
      // so pausing motion also leaves a complete, still composition.
      if(panorama) y=(p.y/(height+60))*(height*.68)-shift*.4
      const dist=Math.hypot(x-pointer.x,y-pointer.y)
      const glow=play?Math.max(0,1-dist/120):0
      const pulse=.5+.5*Math.cos(clock*(.00074+.0007*p.depth)+p.phase)
      const over=box && x>box.left && x<box.right && y+scrollOffset>box.top && y+scrollOffset<box.bottom
      const light=(.24+.6*pulse)*(.5+.5*p.depth)+.62*glow
      p.el.style.opacity=(Math.min(1,light)*(over?.17:panorama?1:.52)).toFixed(2)
      const zoom=1+glow*.9
      p.el.style.transform=`translate3d(${x.toFixed(1)}px,${(y+scrollOffset).toFixed(1)}px,0) scale(${zoom.toFixed(2)})`
      continue
    }
    if(scene==='summer'&&panorama){
      x+=Math.sin(breeze)*14
      y=height*(.74+.22*p.depth)-scroll+Math.cos(breeze*1.2)*24
      const pull=play?.45*Math.max(0,1-Math.hypot(x-pointer.x,y-pointer.y)/145):0
      x+=(pointer.x-x)*pull;y+=(pointer.y-y)*pull
      p.el.style.opacity=(.5+.42*Math.sin(breeze*2.3)).toFixed(2)
    }else{
      const dx=x-pointer.x,dy=y-pointer.y,d=Math.hypot(dx,dy)
      if(scene==='summer'){
        p.rotation+=dt*(d<110?.00125:.00045)*p.spin
      }else if(play){
        if(scene==='winter'){
          if(d<36||p.melt>0)p.melt=Math.min(1,p.melt+dt/460)
        }else if(scene==='autumn'){
          if(d<102)p.rotation+=p.spin*dt*.012*(1-d/102)
        }else if(d>0 && d<128){
          const force=(1-d/128)**2*dt*.002
          p.vx+=(dx-dy*.62*p.spin)/d*force
        }
        const drag=Math.exp(-dt/275)
        p.vx*=drag
        if(panorama)p.x+=(Math.sin(clock*.00062+p.phase)*.021*scale+p.vx)*dt
        p.y+=dt*((scene==='winter'?.034:.037)*p.depth*scale)
        p.rotation+=dt*p.spin*((scene==='winter'?.00022:.00045)+Math.abs(p.vx)*.018)
        if(p.y>height+60||p.melt>=1){p.y=0;p.melt=0;y=-30;if(panorama)p.x=random()*width}
        if(p.x>width+25)p.x=-25
        if(p.x< -25)p.x=width+25
        p.y=Math.max(0,p.y)
      }
      const over=box && x>box.left && x<box.right && y+scrollOffset>box.top && y+scrollOffset<box.bottom
      p.el.style.opacity=((scene==='winter'?(.38+p.depth*.51)*(1-p.melt)**1.5:.32+p.depth*.52)*(over?.25:panorama?1:.48)).toFixed(2)
    }
    if(scene==='winter'){
      p.el.style.transform=`translate3d(${x.toFixed(1)}px,${(y+scrollOffset).toFixed(1)}px,0) translate(-50%,-50%) scale(${(1-p.melt).toFixed(3)})`
      continue
    }
    const angle=p.phase+p.rotation+(scene==='summer'?0:Math.sin(breeze)*.84)
    const tilt=scene==='spring'||scene==='autumn'?.62+.38*Math.sin(breeze*1.6+p.rotation):1
    p.el.style.transform=`translate3d(${x.toFixed(1)}px,${(y+scrollOffset).toFixed(1)}px,0) translate(-50%,-50%) rotate(${angle.toFixed(3)}rad) scaleX(${tilt.toFixed(2)})`
  }
  if(play)schedule()
}
function setScene(next,persist=true){
  if(persist)try{localStorage.setItem('tsy-season',next)}catch{}
  if(scene===next)return
  scene=next
  suspend()
  updateControl()
  for(const p of nodes)p.el.remove()
  nodes.length=0
  resume()
}
let lastRipple=-Infinity
function stir(e){
  if(!active())return
  pointer={x:e.clientX,y:e.clientY}
  const lakeY=pointer.y+scroll*.968-height*.86
  const now=performance.now()
  if(!panorama || pointer.x<width*.51 || pointer.x>width*.79 || lakeY<0 || lakeY>height*.14 || now-lastRipple<520)return
  lastRipple=now
  for(const delay of [0,230,460]){
    const wave=document.createElement('b')
    wave.style.left=pointer.x-width*peak+'px'
    wave.style.top=lakeY+'px'
    wave.style.animationDelay=delay+'ms'
    water.append(wave)
    setTimeout(()=>wave.remove(),1500)
  }
}
function release(){pointer={x:-1000,y:-1000}}
function bindMotion(){
  const method=touchScene.matches?'removeEventListener':'addEventListener'
  for(const event of ['pointermove','pointerdown']) window[method](event,stir,{passive:true})
  window[method]('scroll',onScroll,{passive:true})
  resume()
}
if (!readingPage) {
  bindMotion()
  touchScene.addEventListener('change',bindMotion)
  for(const event of ['pointerup','pointercancel']) addEventListener(event,e=>{if(e.pointerType!=='mouse')release()})
  document.addEventListener('pointerleave',release)
}
addEventListener('resize',queueMeasure,{passive:true})
if(panorama){
  // Stop decorative layers as soon as the masthead leaves the screen.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries=>{
      const next=entries[entries.length-1].isIntersecting
      if (next===inView) return
      inView=next
      panorama.classList.toggle('scene-away',!next)
      if (touchScene.matches) next ? resume() : suspend()
    }).observe(panorama)
  }
  const observer=new ResizeObserver(queueMeasure)
  observer.observe(panorama)
  if(copy)observer.observe(copy)
}
addEventListener('pagehide',suspend)
addEventListener('pageshow',e=>{
  if(e.persisted)try{
    const saved=localStorage.getItem('tsy-season')
    setScene(['moon','white','spring','summer','autumn','winter','off'].includes(saved)?saved:'moon',false)
  }catch{}
  resume()
})
addEventListener('focus',resume)
document.addEventListener('visibilitychange',()=>document.hidden?suspend():resume())
addEventListener('tsy-motion',()=>{updateControl();resume()})
updateControl()
measure()
