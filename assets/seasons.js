// A single lightweight canvas owns all four scenes. No animation library required.
const motion = window.tsyMotion;
const scenes = {spring:'春・櫻花',summer:'夏・小風車',autumn:'秋・銀杏',winter:'冬・雪景',off:'關閉背景'};
let scene=document.documentElement.dataset.season;
const controls=document.createElement('div');controls.className='season-controls';
const icons={
 spring:Array.from({length:5},(_,i)=>`<path transform="rotate(${72*i} 12 12)" d="M12 12Q5 4 10 2L12 4 14 2Q19 4 12 12Z"/>`).join(''),
 summer:'<path d="M12 12V2L5 5 12 12H2L5 19 12 12V22L19 19 12 12H22L19 5Z"/>',
 autumn:'<path d="M12 17Q7 11 2 10Q3 3 10 3L12 8 14 3Q21 3 22 10Q17 11 12 17L14 22M12 17 7 7M12 17 17 7"/>',
 winter:[0,60,120].map(a=>`<path transform="rotate(${a} 12 12)" d="M12 2V22M9 4L12 7 15 4M9 20L12 17 15 20"/>`).join(''),
 off:'<circle cx="12" cy="12" r="9"/><path d="M6 6L18 18"/>'
}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round">${icons[k]}</svg>`
controls.innerHTML=`
  <button class="season-trigger" type="button" aria-expanded="false" aria-controls="season-panel"></button>
  <section class="season-panel" id="season-panel" aria-label="四季與動畫" hidden>
    <div class="scene-heading"><strong>四季背景</strong><span id="season-name"></span></div>
    <div class="season-options" role="group" aria-label="背景景色">
      ${Object.entries(scenes).map(([key,label])=>`<button type="button" data-season="${key}" aria-label="${label}" title="${label}" aria-pressed="false">${icon(key)}</button>`).join('')}
    </div>
    <div class="scene-heading"><strong>動畫</strong><span id="play-status" role="status"></span></div>
    <div class="motion-options" role="group" aria-label="動畫播放">
      <button type="button" data-mode="auto">跟隨系統</button>
      <button type="button" data-mode="on">開啟</button>
      <button type="button" data-mode="off">暫停</button>
    </div>
    ${motion.home?'<button type="button" class="replay-intro"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10a9 9 0 1 1 1 7M3 4v6h6"/></svg>重播開場</button>':''}
  </section>`;
document.body.append(controls);
const trigger=controls.querySelector('.season-trigger'),panel=controls.querySelector('.season-panel');
function closePanel(){panel.hidden=true;trigger.setAttribute('aria-expanded','false')}
function updateControl(){
  document.documentElement.dataset.season=scene;
  trigger.innerHTML=icon(scene);
  controls.querySelector('#season-name').textContent=scenes[scene];
  controls.querySelector('#play-status').textContent=motion.reduced
    ?motion.mode==='auto'?'系統已減少動態':'已暫停'
    :scene==='off'?'背景已關閉':'已開啟';
  controls.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===motion.mode)));
  if(motion.home)controls.querySelector('.replay-intro').disabled=motion.reduced;
  trigger.setAttribute('aria-label',`背景：${scenes[scene]}，切換景色`);
  controls.querySelectorAll('[data-season]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.season===scene)));
}
controls.querySelectorAll('[data-mode]').forEach(button=>button.addEventListener('click',()=>{
  // Explicitly restarting a hidden scene should visibly bring it back.
  if(button.dataset.mode==='on' && scene==='off')setScene('winter');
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
const canvas=document.createElement('canvas');canvas.className='season-canvas';canvas.setAttribute('aria-hidden','true');document.body.prepend(canvas);
const ctx=canvas.getContext('2d');
let width=0,height=0,particles=[],frame=0,last=0,clock=0,scroll=scrollY;
let pointer={x:-1000,y:-1000};
const panorama=document.querySelector('.panorama');
let landscapeHeight=0;
const orbit=document.querySelector('.hero-side');
let copyBox=null, peakX=.71, resolution=0, sceneScale=1;
const copy=document.querySelector('.hero-content');
function particleCount(w,h,season,home){
  if(season==='off')return 0;
  if(!home){
    const edgeCount=Math.max(3,Math.min(16,Math.round(h/120)));
    return season==='summer'?Math.min(6,edgeCount):edgeCount*2;
  }
  const area=w*h;
  if(season==='summer')return Math.max(9,Math.min(52,Math.round(area/55000)));
  return Math.max(22,Math.min(190,Math.round(area/15000)));
}
function resetParticles(){
  const count=particleCount(width,height,scene,!!panorama);
  const random=Math.random;
  particles=Array.from({length:count},(_,i)=>({
    x:random()*width,side:i%2,
    // Stagger starting heights to avoid a bare sky after wide-screen resizes.
    y:(i+random())*(height+60)/count,
    size:(scene==='winter'?2.25+random()*2.4:7+random()*6)*sceneScale,
    depth:.35+random()*.65,phase:random()*Math.PI*2,rotation:0,
    vx:0,vy:0,spin:random()>.5?1:-1
  }));
}
function resize(){
  scroll=Math.max(0,window.scrollY);
  landscapeHeight=panorama?.offsetHeight||0;
  // Canvas pixels map to the visible sky, not the entire physical display.
  const w=document.documentElement.clientWidth||innerWidth;
  const h=panorama?Math.min(innerHeight,landscapeHeight):innerHeight;
  if(!w||!h)return;
  if(panorama)peakX=Number(getComputedStyle(panorama).getPropertyValue('--peak-x'))||.71;
  if(copy){
    const r=copy.getBoundingClientRect();
    copyBox={left:r.left-12,right:r.right+12,top:r.top+scroll-12,bottom:r.bottom+scroll+12};
  }
  const dpr=motion.scale(w,h);
  if(w!==width||h!==height||resolution!==dpr){
    width=w;height=h;resolution=dpr;
    sceneScale=panorama?Math.max(.93,Math.min(1.52,Math.sqrt(width*height/1030000))):1;
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    canvas.style.width=width+'px';canvas.style.height=height+'px';
    ctx?.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);
    resetParticles();
  }
  schedule();
}
function petal(size){
  ctx.scale(.7,1)

  const silk=ctx.createLinearGradient(-size,0,size,0)
  silk.addColorStop(0,'#df94bb');silk.addColorStop(.48,'#ffe7ef');silk.addColorStop(1,'#f6b2c1')
  ctx.fillStyle=silk;ctx.beginPath();ctx.moveTo(0,size);ctx.bezierCurveTo(-size*1.1,size*.1,-size*.7,-size,0,-size*.5);ctx.bezierCurveTo(size*.7,-size,size*1.1,size*.1,0,size);ctx.fill();
  ctx.strokeStyle='#f0cddc';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(0,size*.6);ctx.lineTo(0,-size*.2);ctx.stroke();
}
function ginkgo(size){
  const fan=ctx.createLinearGradient(0,-size,0,size)
  fan.addColorStop(0,'#ffe698');fan.addColorStop(1,'#da8332')
  ctx.fillStyle=fan;ctx.beginPath();ctx.moveTo(0,size*.8);ctx.quadraticCurveTo(-size*.6,0,-size,-size*.6);ctx.quadraticCurveTo(-size*.6,-size*1.25,-size*.1,-size*.8);ctx.lineTo(0,-size*.4);ctx.lineTo(size*.1,-size*.8);ctx.quadraticCurveTo(size*.6,-size*1.25,size,-size*.6);ctx.quadraticCurveTo(size*.6,0,0,size*.8);ctx.fill();
  ctx.strokeStyle='#f1d39a';ctx.lineWidth=.6;for(const x of [-.6,0,.6]){ctx.beginPath();ctx.moveTo(0,size*.7);ctx.lineTo(size*x,-size*.55);ctx.stroke()}ctx.beginPath();ctx.moveTo(0,size*.7);ctx.lineTo(size*.15,size*1.3);ctx.stroke();
}
function snow(size){ctx.strokeStyle='#e8f5ff';ctx.lineWidth=.9;ctx.beginPath();for(let n=0;n<3;n++){const angle=n*Math.PI/3,x=Math.cos(angle)*size,y=Math.sin(angle)*size;ctx.moveTo(-x,-y);ctx.lineTo(x,y);if(size>3.4)for(const side of [-1,1])for(const sign of [-1,1]){ctx.moveTo(side*x*.52,side*y*.52);ctx.lineTo(side*x*.8-sign*y*.22,side*y*.8+sign*x*.22)}}ctx.stroke()}
function pinwheel(size,rotation){
  ctx.strokeStyle='#9ac1f0';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,size*3.6);ctx.stroke();ctx.save();ctx.rotate(rotation);
  for(let n=0;n<4;n++){ctx.rotate(Math.PI/2);ctx.fillStyle=n%2?'#f9e9c6':'#86d7cf';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(size,-size*.25);ctx.lineTo(size*.6,-size);ctx.quadraticCurveTo(-size*.2,-size*.7,0,0);ctx.fill();ctx.fillStyle='#25536e88';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(size*.6,-size);ctx.lineTo(size*.31,-size*.16);ctx.fill()}ctx.fillStyle='#ffe4a1';ctx.beginPath();ctx.arc(0,0,1.6,0,Math.PI*2);ctx.fill();ctx.restore();
}
function render(time=0){
  frame=0;if(!ctx)return;
  const active=!motion.reduced&&!document.hidden&&scene!=='off';
  const delta=active?Math.min(last?time-last:16,80):0;last=time;
  if(active)clock+=delta;
  ctx.clearRect(0,0,width,height);
  if(orbit){const offset=motion.reduced||scene==='off'?0:Math.min(scroll,innerHeight)*.045;orbit.style.setProperty('--parallax-y',`${offset.toFixed(1)}px`)}
  if(panorama){ctx.save();ctx.beginPath();ctx.rect(0,0,width,Math.max(0,landscapeHeight-scroll));ctx.clip()}
  if(active&&panorama&&scroll<landscapeHeight){
    const water=landscapeHeight*.86-scroll+scroll*.032
    const mid=width*peakX
    ctx.save();ctx.strokeStyle='#ffecca'
    for(let j=0;j<28;j++){
      const t=(j*.381966)%1
      const x=mid+Math.sin(j*9.7)*width*(.018+.043*t)+Math.sin(clock*.001+j)*5
      const y=water+t*landscapeHeight*.14
      ctx.globalAlpha=.2+.19*Math.sin(j*5+clock*.002)
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+3+t*15,y);ctx.stroke()
    }
    const age=performance.now()-ripple.time
    if(age<1450){
      ctx.save();ctx.beginPath();ctx.rect(width*.51,water,width*.28,landscapeHeight*.14);ctx.clip()
      for(const delay of [0,230,460]){
        const t=(age-delay)/990
        if(t<=0||t>=1)continue
        ctx.globalAlpha=.65*(1-t)
        ctx.beginPath();ctx.ellipse(ripple.x,water+ripple.y,3+t*66,1+t*12,0,0,Math.PI*2);ctx.stroke()
      }
      ctx.restore()
    }
    ctx.restore()
  }
  if(scene==='summer'&&panorama){
    const k=Math.min(width/1100,landscapeHeight/710,1.45)*(1+(motion.reduced?0:Math.min(scroll,landscapeHeight)*.00016))
    for(const [x,b,size] of [[52,188,27],[157,136,19],[236,85,14]]){
      const y=landscapeHeight-scroll-b*k
      if(y < -120 || y>height+90)continue
      const near=Math.hypot(pointer.x-x*k,pointer.y-y)<100
      const p=particles[x%particles.length]
      p.vx+=((near?.0046:.00065)-p.vx)*(1-Math.exp(-delta/340));p.rotation+=delta*p.vx*(28/size)
      ctx.save();ctx.translate(x*k,y);ctx.scale(k,k);pinwheel(size,p.rotation);ctx.restore()
    }
  }
  if(scene!=='off'&&(!panorama||scroll<landscapeHeight))for(const p of particles){
    // Keep the inner pages alive without letting a particle cross the text.
    // Skipping particles which drifted into the content used to freeze them.
    if(!panorama){
      const margin=Math.min(width*.065,Math.max(14,(width-1120)*.4));
      const inset=margin*(.5+.32*Math.sin(clock*.00046+p.phase));
      p.x=p.side?width-inset:inset;
    }
    if(active&&scene!=='summer'){
      p.y+=delta*(scene==='winter'?.034:.037)*p.depth*sceneScale;
      if(panorama)p.x+=Math.sin(clock*.00062+p.phase)*delta*.021*sceneScale;
      const dx=p.x-pointer.x,dy=((p.y-scroll*p.depth*.10)%(height+60)+(height+60))%(height+60)-30-pointer.y,d=Math.hypot(dx,dy);if(d>0&&d<128){
        const force=(1-d/128)**2*delta*.002
        p.vx+=(dx-dy*.62*p.spin)/d*force
        p.vy+=(dy+dx*.62*p.spin)/d*force
      }
      const drag=Math.exp(-delta/275)
      p.vx*=drag;p.vy*=drag
      if(panorama)p.x+=p.vx*delta;
      p.y+=p.vy*delta
      p.rotation+=delta*p.spin*((scene==='winter'?.00022:.00045)+Math.hypot(p.vx,p.vy)*.018)
      if(p.y< -29)p.y=-29
      if(p.y>height+40){p.y=-25;if(panorama)p.x=Math.random()*width}if(p.x>width+25)p.x=-25;if(p.x< -25)p.x=width+25;
    }
    const shift=motion.reduced?0:scroll*p.depth*.10;
    let y=((p.y-shift)%(height+60)+(height+60))%(height+60)-30;
    const breeze=clock*.00063+p.phase
    if(scene==='summer'&&panorama){
      let x=p.x+Math.sin(breeze)*14
      y=landscapeHeight*(.74+.22*p.depth)-scroll+Math.cos(breeze*1.2)*24
      if(y<0||y>height)continue
      const distance=Math.hypot(x-pointer.x,y-pointer.y)
      if(distance<145){
        const pull=.45*(1-distance/145)
        x+=(pointer.x-x)*pull;y+=(pointer.y-y)*pull
      }
      ctx.save();ctx.globalAlpha=.5+.42*Math.sin(breeze*2.3)
      const glow=ctx.createRadialGradient(x,y,0,x,y,10)
      glow.addColorStop(0,'#ffffbd');glow.addColorStop(.2,'#e4ff8690');glow.addColorStop(1,'#cde67800')
      ctx.fillStyle=glow;ctx.fillRect(x-10,y-10,20,20);ctx.restore();continue
    }
    ctx.save();ctx.translate(p.x,y)
    const overCopy=copyBox&&p.x>copyBox.left&&p.x<copyBox.right&&y+scroll>copyBox.top&&y+scroll<copyBox.bottom
    ctx.globalAlpha=(scene==='winter'?.38+p.depth*.51:.32+p.depth*.52)*(overCopy?.25:panorama&&y+scroll<landscapeHeight?1:.48)

    if(scene==='summer'){const near=Math.hypot(pointer.x-p.x,pointer.y-y)<110;if(active)p.rotation+=delta*(near?.00125:.00045)*p.spin;pinwheel(p.size,p.rotation+p.phase)}
    else{ctx.rotate(p.phase+p.rotation+Math.sin(breeze)*.84);ctx.scale(scene==="winter"?1:.62+.38*Math.sin(breeze*1.6+p.rotation),1);if(scene==='spring')petal(p.size);else if(scene==='autumn')ginkgo(p.size);else snow(p.size)}ctx.restore();
  }
  if(panorama)ctx.restore();
  if(active&&(!panorama||scroll<landscapeHeight))frame=requestAnimationFrame(render);
  else last=0;
}
function schedule(){if(frame)cancelAnimationFrame(frame);frame=0;if(document.hidden)return;frame=requestAnimationFrame(render)}
// Freeze only the scenery during the dissolve, keeping navigation interactive.
function dissolve(){
  if(!panorama || motion.reduced || !Element.prototype.animate)return
  const sky=panorama.querySelector('canvas.scenery')
  if(!sky || !sky.width || !sky.clientWidth || !sky.clientHeight)return
  panorama.querySelector('.previous-scene')?.remove()
  const old=sky.cloneNode(false)
  old.classList.add('previous-scene')
  old.style.background=getComputedStyle(panorama).backgroundImage
  old.style.pointerEvents='none'
  const rect=panorama.getBoundingClientRect()
  old.style.transform='none'
  const paint=old.getContext('2d')
  paint.scale(old.width/rect.width,old.height/rect.height)
  for(const layer of panorama.querySelectorAll('canvas.scenery')){
    const box=layer.getBoundingClientRect()
    paint.drawImage(layer,box.x-rect.x,box.y-rect.y,box.width,box.height)
  }
  panorama.append(old)
  const fade=old.animate([{opacity:1},{opacity:0}],{duration:650,easing:'ease-in-out'})
  fade.onfinish=fade.oncancel=()=>old.remove()
}
function setScene(next){
  if(scene===next)return;
  dissolve();
  scene=next;
  try{localStorage.setItem('tsy-season',scene)}catch{}
  updateControl();resetParticles();schedule();
}
controls.querySelectorAll('[data-season]').forEach(button=>button.addEventListener('click',()=>{
  setScene(button.dataset.season);
  closePanel();trigger.focus({preventScroll:true});
}));
let ripple={time:-Infinity}
function stir(e){
  if(motion.reduced||scene==='off')return
  const x=e.clientX,y=e.clientY
  pointer={x,y}
  const lakeY=y+scroll*.968-landscapeHeight*.86
  const now=performance.now()
  if(panorama&&x>width*.51&&x<width*.79&&lakeY>=0&&lakeY<landscapeHeight*.14&&now-ripple.time>520)
    ripple={x,y:lakeY,time:now}
}
window.addEventListener('pointermove',stir,{passive:true})
window.addEventListener('pointerdown',stir,{passive:true})
function release(e){if(e.pointerType!=='mouse')pointer={x:-1000,y:-1000}}
window.addEventListener('pointerup',release)
window.addEventListener('pointercancel',release)
document.addEventListener('pointerleave',()=>{pointer={x:-1000,y:-1000}});
window.addEventListener('scroll',()=>{
  const wasVisible=!panorama||scroll<landscapeHeight;
  scroll=Math.max(0,scrollY);
  if(!frame && (wasVisible||!panorama||scroll<landscapeHeight))schedule();
},{passive:true});
if(panorama){
  const observer=new ResizeObserver(resize);
  observer.observe(panorama);
  if(copy)observer.observe(copy);
}
function suspend(){
  if(frame)cancelAnimationFrame(frame);
  frame=0;last=0;pointer={x:-1000,y:-1000};
}
window.addEventListener('resize',resize,{passive:true});
window.addEventListener('pagehide',suspend);
window.addEventListener('pageshow',resize);
document.addEventListener('visibilitychange',()=>document.hidden?suspend():resize());
window.addEventListener('tsy-motion',()=>{suspend();updateControl();resize()});
updateControl();resize();

// Count sessions on Pages, never previews or prerendered tabs.
async function visit(){
 const output=document.querySelector('#visit-total')
 if(!output)return
 const key='tsy-last-visit'
 let add=location.origin==='https://tsy9542.github.io'
 try{
  const prev=Number(localStorage.getItem(key))
  if(prev && Date.now()-prev<1800000)add=false
  localStorage.setItem(key,String(Date.now()))
 }catch{add=false}
 try{
  const res=await fetch('https://tsy-personal-site.aptmarmot.chatgpt.site/api/visits',{method:add?'POST':'GET',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:AbortSignal.timeout(9000)})
  const {total}=await res.json()
  if(res.ok&&Number.isSafeInteger(total))output.textContent=total.toLocaleString('zh-TW')
 }catch{}
}
function countVisible(){
 if(document.hidden)return
 document.removeEventListener('visibilitychange',countVisible)
 if(navigator.locks)navigator.locks.request('tsy-visits',visit)
 else visit()
}
document.addEventListener('visibilitychange',countVisible)
countVisible()
