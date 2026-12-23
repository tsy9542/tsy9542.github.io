// Season controls and pointer-responsive decorations share one animation loop.
const motion = window.tsyMotion;
const readingPage = document.body.classList.contains('view-blog')
// Touch screens use a stationary sky. A handful of stars glow with CSS.
const touchScene = matchMedia('(hover:none) and (pointer:coarse)')
let inView = true
const scenes = {spring:'Spring · Blossoms',summer:'Summer · Pinwheels',autumn:'Fall · Ginkgo',winter:'Winter · Snow',moon:'Moonlight Silver',off:'Off'};
let scene=document.documentElement.dataset.season;
const controls=document.createElement('div');controls.className='season-controls';
const icons={
 spring:Array.from({length:5},(_,i)=>`<path transform="rotate(${72*i} 12 12)" d="M12 12Q5 4 10 2L12 4 14 2Q19 4 12 12Z"/>`).join(''),
 summer:'<path d="M12 12V2L5 5 12 12H2L5 19 12 12V22L19 19 12 12H22L19 5Z"/>',
 autumn:'<path d="M12 17Q7 11 2 10Q3 3 10 3L12 8 14 3Q21 3 22 10Q17 11 12 17L14 22M12 17 7 7M12 17 17 7"/>',
 winter:[0,60,120].map(a=>`<path transform="rotate(${a} 12 12)" d="M12 2V22M9 4L12 7 15 4M9 20L12 17 15 20"/>`).join(''),
 moon:'<path d="M20.9 14.1A9.1 9.1 0 0 1 9.7 2.9 9.25 9.25 0 1 0 20.9 14.1Z" fill="currentColor" fill-opacity=".18"/><path d="M17 3v5m-2.5-2.5h5"/>',
 off:'<circle cx="12" cy="12" r="9"/><path d="M6 6L18 18"/>'
}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round">${icons[k]}</svg>`
controls.innerHTML=`
  <button class="season-trigger" type="button" aria-expanded="false" aria-controls="season-panel"></button>
  <section class="season-panel" id="season-panel" aria-label="Scenery and motion" hidden>
    <div class="scene-heading"><strong>Scenery</strong><span id="season-name"></span></div>
    <div class="season-options" role="group" aria-label="Scene">
      ${Object.entries(scenes).map(([key,label])=>`<button type="button" data-season="${key}" aria-label="${label}" title="${label}" aria-pressed="false">${icon(key)}</button>`).join('')}
    </div>
    <div class="scene-heading"><strong>Motion</strong><span id="play-status" role="status"></span></div>
    <div class="motion-options" role="group" aria-label="Playback">
      <button type="button" data-mode="auto">System</button>
      <button type="button" data-mode="on">On</button>
      <button type="button" data-mode="off">Pause</button>
    </div>
    ${motion.home?'<button type="button" class="replay-intro"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10a9 9 0 1 1 1 7M3 4v6h6"/></svg>Replay intro</button>':''}
  </section>`;
document.body.append(controls);
const trigger=controls.querySelector('.season-trigger'),panel=controls.querySelector('.season-panel');
function closePanel(){panel.hidden=true;trigger.setAttribute('aria-expanded','false')}
// Keep the scene picker out of the reading and navigation area on phones.
const compactHeader = matchMedia('(max-width: 660px)')
const contactLink = document.querySelector('.header-inner .contact-jump')
function placePicker(){
  if (!contactLink) return
  closePanel()
  if (compactHeader.matches) contactLink.before(controls)
  else document.body.append(controls)
}
placePicker()
compactHeader.addEventListener('change',placePicker)
function updateControl(){
  document.documentElement.dataset.season=scene;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',scene==='moon'?'#101725':'#141f2b');
  trigger.innerHTML=icon(scene);
  controls.querySelector('#season-name').textContent=scenes[scene];
  controls.querySelector('#play-status').textContent=readingPage?'Notes stay still':motion.reduced
    ?motion.mode==='auto'?'Reduced motion':'Paused'
    :scene==='off'?'Scene off':'Playing';
  controls.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===motion.mode)));
  if(motion.home)controls.querySelector('.replay-intro').disabled=motion.reduced;
  trigger.setAttribute('aria-label',`Scene: ${scenes[scene]}, Change scene`);
  controls.querySelectorAll('[data-season]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.season===scene)));
}
controls.querySelectorAll('[data-mode]').forEach(button=>button.addEventListener('click',()=>{
  // Explicitly restarting a hidden scene should visibly bring it back.
  if(button.dataset.mode==='on' && scene==='off')setScene('moon');
  motion.select(button.dataset.mode);
}));
controls.querySelector('.replay-intro')?.addEventListener('click',()=>{
  closePanel();trigger.focus({preventScroll:true});
  motion.play();
});
trigger.addEventListener('click',()=>{panel.hidden=!panel.hidden;trigger.setAttribute('aria-expanded',String(!panel.hidden))});
controls.addEventListener('keydown',e=>{if(e.key==='Escape'){closePanel();trigger.focus()}});
document.addEventListener('pointerdown',e=>{if(!controls.contains(e.target))closePanel()},{passive:true});
document.addEventListener('focusin',e=>{if(!controls.contains(e.target))closePanel()});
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
  const count=scene==='off'?0:scene==='moon'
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
      depth:.35+random()*.65,phase:random()*Math.PI*2,rotation:0,vx:0,vy:0,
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
  return !readingPage && visible() && !motion.reduced && scene!=='off'
    && !(touchScene.matches && scene==='moon')
}
function schedule(){
  if(!frame && visible() && scene!=='off')frame=requestAnimationFrame(render)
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
    const offset=motion.reduced||scene==='off'?0:Math.min(scroll,height)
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
  if (!visible() || scene==='off')return
  const play=active()
  // Cap updates on high-refresh monitors while keeping time-based movement.
  if (play && last && time-last<1000/(touchScene.matches?30:40)-1) {schedule();return}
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
    const shift=play?scroll*p.depth*.1:0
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
        if(d>0 && d<128){
          const force=(1-d/128)**2*dt*.002
          p.vx+=(dx-dy*.62*p.spin)/d*force
          p.vy+=(dy+dx*.62*p.spin)/d*force
        }
        const drag=Math.exp(-dt/275)
        p.vx*=drag;p.vy*=drag
        if(panorama)p.x+=(Math.sin(clock*.00062+p.phase)*.021*scale+p.vx)*dt
        p.y+=dt*((scene==='winter'?.034:.037)*p.depth*scale+p.vy)
        p.rotation+=dt*p.spin*((scene==='winter'?.00022:.00045)+Math.hypot(p.vx,p.vy)*.018)
        if(p.y>height+60){p.y=0;if(panorama)p.x=random()*width}
        if(p.x>width+25)p.x=-25
        if(p.x< -25)p.x=width+25
        p.y=Math.max(0,p.y)
      }
      const over=box && x>box.left && x<box.right && y+scrollOffset>box.top && y+scrollOffset<box.bottom
      p.el.style.opacity=((scene==='winter'?.38+p.depth*.51:.32+p.depth*.52)*(over?.25:panorama?1:.48)).toFixed(2)
    }
    const angle=p.phase+p.rotation+(scene==='summer'?0:Math.sin(breeze)*.84)
    const tilt=scene==='spring'||scene==='autumn'?.62+.38*Math.sin(breeze*1.6+p.rotation):1
    p.el.style.transform=`translate3d(${x.toFixed(1)}px,${(y+scrollOffset).toFixed(1)}px,0) translate(-50%,-50%) rotate(${angle.toFixed(3)}rad) scaleX(${tilt.toFixed(2)})`
  }
  if(play)schedule()
}
function setScene(next){
  if(scene===next)return
  scene=next
  try{localStorage.setItem('tsy-season',scene)}catch{}
  updateControl()
  for(const p of nodes)p.el.remove()
  nodes.length=0
  resume()
}
controls.querySelectorAll('[data-season]').forEach(button=>button.addEventListener('click',()=>{
  setScene(button.dataset.season)
  closePanel();trigger.focus({preventScroll:true})
}))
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
addEventListener('pageshow',resume)
addEventListener('focus',resume)
document.addEventListener('visibilitychange',()=>document.hidden?suspend():resume())
addEventListener('tsy-motion',()=>{updateControl();resume()})
updateControl()
measure()
