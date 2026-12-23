// Motion from the original seasonal panorama. Translation is always in lake
// coordinates. Only the leaf rotates, and its centre always travels down.
const clamp=(min,n,max)=>Math.max(min,Math.min(max,n))
const px=n=>n.toFixed(2)+'px'
const small=matchMedia('(pointer:coarse)')
const pinwheels=[[52,188,27],[157,136,19],[236,85,14]]
function sprite(parent,cls){
 const el=document.createElement('i')
 el.className=cls
 parent.append(el)
 return el
}
export function createSeasons(stage){
 const field=stage.querySelector('.season-field'),bank=stage.querySelector('.sw-bank')
 const particles=[],mills=[]
 let scene='',w=0,h=0,scale=1,time=0,frame=0,last=0,running=false
 let mouseX=-1000,mouseY=-1000
 function point(x=-1000,y=-1000){mouseX=x;mouseY=y}
 function suspend(){
   cancelAnimationFrame(frame)
   running=false
   for(const a of field.getAnimations?.()||[])a.cancel()
   frame=last=0
   point()
 }
 function play(enabled){
   if(!scene||!enabled){suspend();return}
   if(running)return
   running=true
   frame=requestAnimationFrame(tick)
 }
 function tick(now){
   if(!running)return
   frame=requestAnimationFrame(tick)
   const elapsed=now-last
   if(last&&elapsed<1000/(small.matches?24:34)-1)return
   const dt=last?Math.min(elapsed,65):16
   last=now
   time+=dt
   draw(dt)
 }
 function layout(next,width,height){
   const changed=scene!==next
   if(!changed&&w===width&&h===height)return
   if(changed){
     suspend()
     scene=next
     field.replaceChildren();bank.replaceChildren()
     particles.length=mills.length=0
     time=0
   }
   w=width;h=height
   bank.style.backgroundImage=scene?'url("/assets/scenes/'+scene+'-edge.webp")':'none'
   if(!scene)return
   const summer=scene==='summer',winter=scene==='winter'
   const k=Math.min(w/1100,h/710,1.45)
   stage.style.setProperty('--edge-size',px(640*k/1.45))
   scale=clamp(.93,Math.sqrt(w*h/1030000),1.52)
   if(summer)pinwheels.forEach(([x,b,size],i)=>{
     if(!mills[i]){
       const el=sprite(bank,'mill')
       mills.push({el,blade:sprite(el,''),size,angle:0,speed:.00065})
     }
     const m=mills[i]
     m.x=x*k;m.y=h-b*k
     Object.assign(m.el.style,{left:px(m.x),bottom:px(b*k-86),transform:'scale('+k*size/24+')'})
   })
   // Distribute the initial frame like the original. A resize keeps the
   // position of every existing leaf. Additional leaves enter above the sky.
   const count=summer?clamp(9,Math.round(w*h/55000),38):
     clamp(22,Math.round(w*h/16500),small.matches?28:124)
   while(particles.length>count)particles.pop().el.remove()
   while(particles.length<count){
     const el=sprite(field,summer?'sw-firefly':'flake')
     particles.push({el,u:Math.random(),v:changed?Math.random():-Math.random()*.32,
       depth:.35+Math.random()*.65,phase:Math.random()*Math.PI*2,
       turn:0,spin:Math.random()>.5?1:-1,weight:Math.random(),vx:0,melt:0})
   }
   for(const p of particles){
     const n=p.weight
     p.size=scale*(winter?5+n*5:summer?8+n*9:14+n*12)
     if(!summer)p.u=clamp(p.size*.48/w,p.u,1-p.size*.48/w)
     p.el.style.width=p.el.style.height=px(p.size)
     if(!summer){p.opacity=winter?.38+.51*p.depth:.32+.52*p.depth;p.el.style.opacity=p.opacity.toFixed(2)}
   }
   draw(0)
   if(changed&&stage.classList.contains('alive')&&field.animate){
     field.getAnimations().forEach(a=>a.cancel())
     field.animate([{opacity:0},{opacity:1}],{duration:420,easing:'ease-out'})
   }
 }
 function draw(dt){
   const summer=scene==='summer',winter=scene==='winter'
   const drag=Math.exp(-dt/275)
   for(const m of mills){
     const near=Math.hypot(mouseX-m.x,mouseY-m.y)<100
     m.speed+=((near?.0046:.00065)-m.speed)*(1-Math.exp(-dt/340))
     m.angle+=dt*m.speed*28/m.size
     m.blade.style.transform='rotate('+m.angle.toFixed(4)+'rad)'
   }
   for(const p of particles){
     const breeze=time*.00063+p.phase
     let x=p.u*w,y=p.v*(h+64)-32
     if(summer){
       x+=Math.sin(breeze)*14
       y=h*(.74+.22*p.depth)+Math.cos(breeze*1.2)*24
       const near=Math.max(0,1-Math.hypot(x-mouseX,y-mouseY)/145)
       const pull=.31*near
       x+=(mouseX-x)*pull;y+=(mouseY-y)*pull
       p.el.style.opacity=Math.min(1,.48+.38*Math.sin(breeze*2.3)+.48*near).toFixed(2)
     }else if(dt){
       // Wind can deflect leaves sideways, never lift them or wrap at a side.
       const dx=x-mouseX,dy=y-mouseY,d=Math.hypot(dx,dy)
       if(winter){
         // Melt in place once touched. Snow returns only from above.
         if(d<36||p.melt>0){
           p.melt=Math.min(1,p.melt+dt/460)
           p.el.style.opacity=(p.opacity*(1-p.melt)**1.5).toFixed(2)
         }
       }else if(scene==='autumn'){
         // A small tumble shows the other side of the ginkgo leaf.
         if(d<102)p.turn+=p.spin*dt*.012*(1-d/102)
       }else if(d>0&&d<128){
         // Spring petals ride a sideways eddy without ever rising.
         p.vx+=((dx-dy*.62*p.spin)/d)*(1-d/128)**2*dt*.002
       }
       p.vx=clamp(-.105,p.vx*drag,.105)
       x+=(Math.sin(time*.00062+p.phase)*.021*scale+p.vx)*dt
       x=clamp(p.size*.48,x,w-p.size*.48)
       y+=dt*(winter?.034:.037)*p.depth*scale
       p.turn+=dt*p.spin*((winter?.00022:.00045)+Math.abs(p.vx)*.008)
       if(y>h+32||p.melt>=1){
         y=-32;x=Math.random()*w;p.vx=p.melt=0
         if(winter)p.el.style.opacity=p.opacity.toFixed(2)
       }
       p.u=x/w;p.v=(y+32)/(h+64)
     }
     const angle=p.phase+p.turn+Math.sin(breeze)*.84
     const tilt=summer||winter?1:.62+.38*Math.sin(breeze*1.6+p.turn)
     p.el.style.transform='translate3d('+px(x)+','+px(y)+',0) translate(-50%,-50%)'+
       (summer?'':winter?' scale('+(1-p.melt).toFixed(3)+')':' rotate('+angle.toFixed(4)+'rad) scaleX('+tilt.toFixed(3)+')')
   }
 }
 return {layout,play,point}
}
