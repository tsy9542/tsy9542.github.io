// Reproducible paper-cut ridgelines. Only the small airborne elements move continuously.
const sky=document.querySelector('.scenery')
if(sky){
 const shore=sky.cloneNode(false),near=sky.cloneNode(false)
 shore.classList.add('shore')
 near.classList.add('near')
 sky.after(shore,near)
 const motion=window.tsyMotion
 function parallax(){
  const y=motion.reduced||document.documentElement.dataset.season==='off'?0:Math.min(scrollY,sky.clientHeight)
  sky.style.transform='translateY('+y*.095+'px)'
  shore.style.transform='translateY('+y*.032+'px)'
  near.style.transform='scale('+(1+y*.00016)+')'
 }
 near.style.transformOrigin='left bottom'
 addEventListener('scroll',parallax,{passive:true})
 window.addEventListener('tsy-motion',parallax)
 let lastScene
 function draw(){
  const w=sky.clientWidth,h=sky.clientHeight,d=motion.scale(w,h)
  const css=getComputedStyle(sky.parentElement)
  const peakX=Number(css.getPropertyValue('--peak-x'))||.71
  const peakY=Number(css.getPropertyValue('--peak-y'))||.676
  const key=[w,h,d,peakX,peakY,document.documentElement.dataset.season].join('/')
  if(!w||!h||key===lastScene)return
  lastScene=key
  function layer(canvas){
   canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
   const context=canvas.getContext('2d')
   context.scale(d,d)
   return context
  }
  let ctx=layer(sky)
  parallax()
  let seed=894
  function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
  const theme=document.documentElement.dataset.season
  const colors=({spring:['#91869a','#655f7b','#3c405a'],autumn:['#ae8664','#795f55','#493f47'],summer:['#639698','#416d79','#264853']})[theme]||['#7894b2','#4c688c','#304964']
  const horizon=h*.86
  function polygon(points,color){ctx.fillStyle=color;ctx.beginPath();for(const [x,y] of points)ctx.lineTo(x,y);ctx.closePath();ctx.fill()}
  function line(x,y,end,alpha){ctx.fillStyle='rgba(213,231,252,'+alpha+')';ctx.fillRect(x,y,end,random()*1.2+.4)}
  for(let i=0;i<w*.13;i++){const x=random()*w,y=random()*h*.77;ctx.fillStyle='rgba(213,230,255,'+random()*.68+')';ctx.beginPath();ctx.arc(x,y,random()*.95+.25,0,7);ctx.fill()}
  const cx=w*peakX,peak=h*peakY,unit=Math.min(w*.32,h*.64)
  ctx.save();ctx.translate(cx,peak);ctx.scale(unit/400,(horizon-peak)/172)
  polygon([[-435,172],[-252,128],[-150,91],[-78,51],[-32,5],[-16,6],[-8,1],[9,4],[26,0],[43,15],[72,46],[155,98],[266,139],[420,172]],colors[0])
  if(theme!=="summer")polygon([[-151,92],[-76,50],[-32,5],[-16,6],[-8,1],[9,4],[26,0],[43,15],[72,46],[155,98],[56,53],[77,78],[24,38],[31,60],[5,24],[-9,42],[-10,26],[-50,62],[-36,36],[-101,82],[-66,49]],theme==='autumn'?'#f5d8b7':theme==='spring'?'#f4dce7':'#d5e3ef')
  for(let i=0;i<90;i++){let x=random()*125-62,y=Math.abs(x)*.73+random()*35+12;polygon([[x,y],[x*2.7,Math.min(153,y+random()*70+10)],[x+random()*6,y]],i%2?'#243a552d':'#ffffff24')}
  ctx.restore()
  for(let i=0;i<24;i++)line(cx+(random()-.55)*unit*1.9,peak+random()*(horizon-peak),random()*unit*.37,.23)
  ctx=layer(shore)
  const water=ctx.createLinearGradient(0,horizon,0,h);water.addColorStop(0,colors[0]);water.addColorStop(1,'#25374d');ctx.fillStyle=water;ctx.fillRect(0,horizon,w,h-horizon)
  ctx.save()
  ctx.globalAlpha=.29
  for(let row=0;row<h-horizon;row+=2){
   const offset=(random()-.5)*(3+row*.22)
   ctx.drawImage(sky,0,(horizon-2-row*1.32)*d,w*d,2*d,offset,horizon+row,w,2)
  }
  ctx.restore()
  for(let i=0;i<420;i++){let t=random();line(random()*w,horizon+t*h*.14,random()*55,.09+random()*.22)}
  for(let i=0;i<90;i++)line(cx+(random()-.5)*unit*.36,horizon+random()*h*.14,random()*35,.48)
  function ridge(left,level,color,trees){
   const length=w*level[0],points=[],forest=[]
   for(let x=0;x<=length;x+=2){
    const f=x/length,y=h*(level[1]+(level[2]-level[1])*f)+Math.sin(f*18+level[1]*20)*h*.012+Math.sin(f*44)*3+random()*2
    points.push([x,y]);if(trees&&random()<.49)forest.push([x,y,(random()*26+5)*(1-f)+3])
   }
   const shore=Math.max(h*level[2]+7,points.at(-1)[1]+4);points.push([length+16,shore],[0,shore]);ctx.save();if(!left){ctx.translate(w,0);ctx.scale(-1,1)}
   polygon(points,color)
   for(const [x,y,size] of forest)for(let j=0;j<4;j++){const a=size*(.075+j*.038),b=y-size+j*size*.2;polygon([[x,b],[x-a,b+size*.47],[x+a,b+size*.47]],color)}
   ctx.restore()
  }
  ridge(true,[.59,.72,.864],colors[1]);ridge(false,[.22,.698,.864],colors[1])
  ridge(true,[.48,.782,.923],colors[2],true);ridge(false,[.19,.79,.94],colors[2],true)
  ridge(true,[.35,.83,1.02],'#172536',true);ridge(false,[.15,.87,1.02],'#172536',true)
  // Lake village. Nearby roofs overlap the tree line; distant windows reflect in the bay.
  function glow(x,y,r,color){
   const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent')
   ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
  }
  function stroke(path,c,size){
   ctx.strokeStyle=c;ctx.lineWidth=size;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(...path[0])
   for(const point of path.slice(1))ctx.lineTo(...point)
   ctx.stroke()
  }
  const cold=theme==='winter',warm=theme==='autumn'
  const scale=Math.min(1.35,w/1050,h/660)
  for(let i=0;i<21;i++){
   const x=w*(.39+random()*.16),y=h*.866+random()*5,s=(3+random()*6)*scale
   ctx.fillStyle='#273246';ctx.fillRect(x-s,y-s,s*2,s)
   polygon([[x-s*1.35,y-s],[x-s*.64,y-s*1.7],[x+s*.58,y-s*1.7],[x+s*1.35,y-s]],cold?'#cad8eb':'#192939')
   for(let j=0;j<2;j++){
    const a=x+(j-.52)*s
    glow(a,y-s*.5,6*scale,'#ffc47588');ctx.fillStyle='#ffe2a2';ctx.fillRect(a,y-s*.7,1.8*scale,s*.45)
    for(let n=0;n<7;n++){ctx.fillStyle='#ffdc9438';ctx.fillRect(a+random()*6-3,h*.887+random()*h*.042,random()*6,.85)}
   }
  }
  // A narrow trail of reflected light, broken by ripples.
  for(let i=0;i<180;i++){
   const t=random(),x=cx+(random()+random()-1)*unit*(.055+t*.14)
   ctx.fillStyle=warm?'#ffe0a67d':'#f5ecda75'
   ctx.fillRect(x,horizon+t*(h-horizon),1+random()*(5+12*t),.3+random()*.95)
  }
  ctx=layer(near)
  ctx.save();ctx.translate(0,h);const k=Math.min(w/1100,h/710,1.45)
  ctx.scale(k,k)
  function flower(x,y,size){
   ctx.save();ctx.translate(x,y);ctx.rotate(random()*6);ctx.scale(size,size)
   const shade=['#f5bdcb','#ffdce0','#e19dae','#ffedf0'][Math.floor(random()*4)]
   for(let j=0;j<5;j++){
    ctx.rotate(Math.PI*.4);ctx.fillStyle=shade;ctx.beginPath();ctx.moveTo(0,0)
    ctx.bezierCurveTo(-.6,-.5,-.4,-1.18,-.09,-1);ctx.lineTo(0,-.84);ctx.lineTo(.12,-1)
    ctx.bezierCurveTo(.61,-1,.46,-.28,0,0);ctx.fill()
    stroke([[0,0],[.08,-.47]],'#b854736e',.047)
   }
   ctx.fillStyle='#ffe7a6';ctx.beginPath();ctx.arc(0,0,.16,0,7);ctx.fill();ctx.restore()
  }
  function fan(x,y,size,angle){
   ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(size,size)
   stroke([[0,0],[0,-.65]],'#cf9458',.058)
   ctx.translate(0,-.55)
   const pigment=ctx.createLinearGradient(0,0,0,-1.2)
   pigment.addColorStop(0,'#ad5729');pigment.addColorStop(1,['#ffcb58','#ffd986','#e7973c','#efb144'][Math.floor(random()*4)])
   const edge=[[0,0]]
   for(let j=-12;j<=12;j++){
    const a=j*.095,r=1.1+random()*.08-(j===0?.28:0)
    edge.push([Math.sin(a)*r,-Math.cos(a)*r])
   }
   polygon(edge,pigment)
   for(let j=2;j<25;j+=3)stroke([[0,0],edge[j]],'#fff1ae66',.023)
   ctx.restore()
  }
  if(theme==='spring'||warm){
   // Cropped boughs frame the lake without covering the copy.
   ctx.translate(-9,12)
   function limb(x,y,len,angle,depth){
    const endX=x+len*Math.cos(angle),endY=y+len*Math.sin(angle)
    const mid=[x+(endX-x)*.52+random()*8,y+(endY-y)*.5+random()*12]
    stroke([[x,y],mid,[endX,endY]],'#181e2c',depth**2*.83+.8)
    stroke([[x,y-1],mid,[endX,endY]],'#78515d66',depth*.65)
    if(depth>0){
     limb(endX,endY,len*(.64+random()*.16),angle+.24+random()*.48,depth-1)
     limb(endX,endY,len*(.56+random()*.24),angle-.25-random()*.56,depth-1)
     if(depth===2)limb(...mid,len*.67,angle-.88,1)
    }
    if(depth<=1){
     for(let n=0;n<(warm?4:6);n++){
      const a=random()*6.28,r=random()*19,tx=endX+Math.sin(a)*r,ty=endY+Math.cos(a)*r
      stroke([[endX,endY],[tx,ty]],'#593946',.95)
      if(warm)fan(tx,ty,6+random()*7,a)
      else flower(tx,ty,3+random()*6)
     }
    }
   }
   limb(-8,-16,105,-.78,4);limb(-10,-65,88,-1.13,3)
  }
  if(theme==='summer'){
   for(let i=0;i<180;i++){
    const x=random()*338,t=1-x/350,len=(25+random()*116)*t,y=-t*44
    const c=['#486d69','#152f38','#20494b','#608d81'][i%4]
    ctx.beginPath();ctx.moveTo(x,0);ctx.quadraticCurveTo(x-9,y-len*.6,x+len*.42,y-len)
    ctx.quadraticCurveTo(x-3,y-len*.6,x+5,0);ctx.fillStyle=c;ctx.fill()
    if(i%6===0)for(let j=0;j<12;j++)stroke([[x+len*.42+j,y-len-j*1.1],[x+len*.42+j+random()*9,y-len-j*1.1-6]],'#e7d7aa9e',1.4)
   }
  }
  if(cold){
   for(const [x,y,s] of [[-8,0,233],[74,2,165],[140,18,126],[200,30,99]]){
    stroke([[x,y],[x,y-s]],'#16283b',5)
    for(let j=1;j<17;j++){
     const yy=y-s+s*j/19
     for(const side of [-1,1]){
      const len=side*(.06+j*.015)*s*(.76+random()*.36)
      const edge=[[x,yy-13]]
      for(let n=1;n<=10;n++)edge.push([x+len*n/10,yy-13+Math.sin(n*.16)*s*.13+random()*5])
      polygon([...edge,[x,yy+s*.16]],'#162a3c')
      polygon([...edge,...edge.slice().reverse().map(([a,b],i)=>[a,b+i*.64+random()*3])],j%3?'#9cb9d3':'#d6e3ed')
     }
    }
   }
  }
  ctx.restore()
  // Tile a small paper grain instead of issuing hundreds of thousands of
  // fillRect calls on the main thread while the opening doors are moving.
  const grain=document.createElement('canvas')
  grain.width=grain.height=192
  const grainCtx=grain.getContext('2d')
  for(let i=0;i<3686;i++){
   grainCtx.fillStyle=random()>.5?'#ffffff0d':'#08152814'
   grainCtx.fillRect(random()*192,random()*192,1,1)
  }
  ctx.fillStyle=ctx.createPattern(grain,'repeat')
  ctx.fillRect(0,0,w,h)
 }
 let pending=0
 function redraw(){
  if(!pending)pending=requestAnimationFrame(()=>{pending=0;draw();parallax()})
 }
 new ResizeObserver(redraw).observe(sky)
 addEventListener('resize',redraw,{passive:true})
 addEventListener('pageshow',redraw)
 new MutationObserver(redraw).observe(document.documentElement,{attributes:true,attributeFilter:['data-season']})
 redraw()
}
