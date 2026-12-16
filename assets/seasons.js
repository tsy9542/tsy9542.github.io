// A single lightweight canvas owns all four scenes. No animation library required.
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const scenes = {spring:'春・櫻花',summer:'夏・小風車',autumn:'秋・銀杏',winter:'冬・雪景',off:'關閉背景'};
let scene='winter';
try { const saved=localStorage.getItem('tsy-season');if(Object.hasOwn(scenes,saved))scene=saved;else if(localStorage.getItem('tsy-winter')==='off')scene='off'; } catch {}
const controls=document.createElement('div');controls.className='season-controls';
const icons={
 spring:Array.from({length:5},(_,i)=>`<path transform="rotate(${72*i} 12 12)" d="M12 12Q5 4 10 2L12 4 14 2Q19 4 12 12Z"/>`).join(''),
 summer:'<path d="M12 12V2L5 5 12 12H2L5 19 12 12V22L19 19 12 12H22L19 5Z"/>',
 autumn:'<path d="M12 17Q7 11 2 10Q3 3 10 3L12 8 14 3Q21 3 22 10Q17 11 12 17L14 22M12 17 7 7M12 17 17 7"/>',
 winter:[0,60,120].map(a=>`<path transform="rotate(${a} 12 12)" d="M12 2V22M9 4L12 7 15 4M9 20L12 17 15 20"/>`).join(''),
 off:'<circle cx="12" cy="12" r="9"/><path d="M6 6L18 18"/>'
}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round">${icons[k]}</svg>`
controls.innerHTML=`<button class="season-trigger" type="button" aria-expanded="false" aria-controls="season-panel"></button><section class="season-panel" id="season-panel" aria-label="切換四季背景" hidden><div class="season-options" role="group" aria-label="背景景色">${Object.entries(scenes).map(([key,label])=>`<button type="button" data-season="${key}" aria-label="${label}" aria-pressed="false">${icon(key)}</button>`).join('')}</div></section>`;
document.body.append(controls);
const trigger=controls.querySelector('.season-trigger'),panel=controls.querySelector('.season-panel');
function closePanel(){panel.hidden=true;trigger.setAttribute('aria-expanded','false')}
function updateControl(){
  document.documentElement.dataset.season=scene;
  trigger.innerHTML=icon(scene);
  trigger.setAttribute('aria-label',`背景：${scenes[scene]}，切換景色`);
  controls.querySelectorAll('[data-season]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.season===scene)));
}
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
function resetParticles(){particles=Array.from({length:scene==='summer'?(panorama?(width<600?8:17):(width<600?3:6)):(width<600?21:44)},()=>({x:Math.random()*width,y:Math.random()*(height+60),size:scene==='winter'?2+Math.random()*2:7+Math.random()*6,depth:.35+Math.random()*.65,phase:Math.random()*Math.PI*2,rotation:0,vx:0,vy:0,spin:Math.random()>.5?1:-1}));}
function resize(){width=innerWidth;height=innerHeight;landscapeHeight=panorama?.offsetHeight||0;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=width*dpr;canvas.height=height*dpr;canvas.style.width=width+'px';canvas.style.height=height+'px';ctx?.setTransform(dpr,0,0,dpr,0,0);resetParticles();schedule()}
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
  const active=!motion.matches&&!document.hidden&&scene!=='off';
  const delta=active?Math.min((time-last)||16,48):0;last=time;
  if(active)clock+=delta;
  ctx.clearRect(0,0,width,height);
  if(orbit){const offset=motion.matches||scene==='off'?0:Math.min(scroll,innerHeight)*.045;orbit.style.setProperty('--parallax-y',`${offset.toFixed(1)}px`)}
  if(panorama){ctx.save();ctx.beginPath();ctx.rect(0,0,width,Math.max(0,landscapeHeight-scroll));ctx.clip()}
  if(active&&panorama&&scroll<landscapeHeight){
    const water=landscapeHeight*.86-scroll+scroll*.032
    const mid=width*(width<800?.59:.71)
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
    const k=Math.min(width/1100,landscapeHeight/710,1.45)*(1+(motion.matches?0:Math.min(scroll,landscapeHeight)*.00016))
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
    if(!panorama&&p.x>width*.045&&p.x<width*.955)continue
    if(active&&scene!=='summer'){
      p.y+=delta*(scene==='winter'?.016:.022)*p.depth;p.x+=Math.sin(clock*.00035+p.phase)*delta*.014;
      const dx=p.x-pointer.x,dy=((p.y-scroll*p.depth*.10)%(height+60)+(height+60))%(height+60)-30-pointer.y,d=Math.hypot(dx,dy);if(d>0&&d<128){
        const force=(1-d/128)**2*delta*.002
        p.vx+=(dx-dy*.62*p.spin)/d*force
        p.vy+=(dy+dx*.62*p.spin)/d*force
      }
      const drag=Math.exp(-delta/275)
      p.vx*=drag;p.vy*=drag
      p.x+=p.vx*delta;p.y+=p.vy*delta
      p.rotation+=delta*p.spin*((scene==='winter'?.00022:.00045)+Math.hypot(p.vx,p.vy)*.018)
      if(p.y< -29)p.y=-29
      if(p.y>height+40){p.y=-25;p.x=Math.random()*width}if(p.x>width+25)p.x=-25;if(p.x< -25)p.x=width+25;
    }
    const shift=motion.matches?0:scroll*p.depth*.10;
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
    const overCopy=panorama&&y+scroll<landscapeHeight*.7&&(width<800||p.x<width*.56)&&p.x>width*.065
    ctx.globalAlpha=(scene==='winter'?.25+p.depth*.47:.29+p.depth*.48)*(overCopy?.25:panorama&&y+scroll<landscapeHeight?1:.48)

    if(scene==='summer'){const near=Math.hypot(pointer.x-p.x,pointer.y-y)<110;if(active)p.rotation+=delta*(near?.00125:.00045)*p.spin;pinwheel(p.size,p.rotation+p.phase)}
    else{ctx.rotate(p.phase+p.rotation+Math.sin(breeze)*.84);ctx.scale(scene==="winter"?1:.62+.38*Math.sin(breeze*1.6+p.rotation),1);if(scene==='spring')petal(p.size);else if(scene==='autumn')ginkgo(p.size);else snow(p.size)}ctx.restore();
  }
  if(panorama)ctx.restore();
  if(active&&(!panorama||scroll<landscapeHeight))frame=requestAnimationFrame(render);
}
function schedule(){if(frame)cancelAnimationFrame(frame);frame=0;if(document.hidden)return;frame=requestAnimationFrame(render)}
// Freeze only the scenery during the dissolve, keeping navigation interactive.
function dissolve(){
  if(!panorama || motion.matches || !Element.prototype.animate)return
  const sky=panorama.querySelector('canvas.scenery')
  if(!sky || !sky.width)return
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
controls.querySelectorAll('[data-season]').forEach(button=>button.addEventListener('click',()=>{
  if(scene===button.dataset.season){closePanel();trigger.focus();return}
  dissolve()
  scene=button.dataset.season;try{localStorage.setItem('tsy-season',scene)}catch{}updateControl();resetParticles();schedule();closePanel();trigger.focus()}));
let ripple={time:-Infinity}
function stir(e){
  if(motion.matches||scene==='off')return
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
window.addEventListener('scroll',()=>{scroll=scrollY;if(scene==='off'||(motion.matches&&scene!=='summer'))return;if(!frame)schedule()},{passive:true});
if(panorama)new ResizeObserver(()=>{landscapeHeight=panorama.offsetHeight;schedule()}).observe(panorama)
window.addEventListener('resize',resize,{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(frame)cancelAnimationFrame(frame);frame=0;last=0}else schedule()});
motion.addEventListener('change',()=>{updateControl();schedule()});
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
