// Reproducible paper-cut ridgelines. Only the small airborne elements move continuously.
const sky=document.querySelector('.scenery')
if(sky){
 const ctx=sky.getContext('2d')
 function draw(){
  const w=sky.clientWidth,h=sky.clientHeight,d=Math.min(devicePixelRatio,2)
  sky.width=w*d;sky.height=h*d;ctx.scale(d,d)
  let seed=894
  function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
  const theme=document.documentElement.dataset.season
  const colors=({spring:['#91869a','#655f7b','#3c405a'],autumn:['#ae8664','#795f55','#493f47'],summer:['#639698','#416d79','#264853']})[theme]||['#7894b2','#4c688c','#304964']
  const horizon=h*.86
  function polygon(points,color){ctx.fillStyle=color;ctx.beginPath();for(const [x,y] of points)ctx.lineTo(x,y);ctx.closePath();ctx.fill()}
  function line(x,y,end,alpha){ctx.fillStyle='rgba(213,231,252,'+alpha+')';ctx.fillRect(x,y,end,random()*1.2+.4)}
  for(let i=0;i<w*.13;i++){const x=random()*w,y=random()*h*.77;ctx.fillStyle='rgba(213,230,255,'+random()*.68+')';ctx.beginPath();ctx.arc(x,y,random()*.95+.25,0,7);ctx.fill()}
  const cx=w*(w<800?.59:.71),peak=h*.648,unit=Math.min(w*.32,h*.64)
  ctx.save();ctx.translate(cx,peak);ctx.scale(unit/400,(horizon-peak)/172)
  polygon([[-435,172],[-252,128],[-150,91],[-78,51],[-32,5],[-16,6],[-8,1],[9,4],[26,0],[43,15],[72,46],[155,98],[266,139],[420,172]],colors[0])
  polygon([[-151,92],[-76,50],[-32,5],[-16,6],[-8,1],[9,4],[26,0],[43,15],[72,46],[155,98],[56,53],[77,78],[24,38],[31,60],[5,24],[-9,42],[-10,26],[-50,62],[-36,36],[-101,82],[-66,49]],'#d5e3ef')
  for(let i=0;i<90;i++){let x=random()*125-62,y=Math.abs(x)*.73+random()*35+12;polygon([[x,y],[x*2.7,Math.min(153,y+random()*70+10)],[x+random()*6,y]],i%2?'#243a552d':'#ffffff24')}
  ctx.restore()
  for(let i=0;i<24;i++)line(cx+(random()-.55)*unit*1.9,peak+random()*(horizon-peak),random()*unit*.37,.23)
  const water=ctx.createLinearGradient(0,horizon,0,h);water.addColorStop(0,colors[0]);water.addColorStop(1,'#25374d');ctx.fillStyle=water;ctx.fillRect(0,horizon,w,h-horizon)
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
  // Fine print grain
  for(let i=0;i<w*h/10;i++){ctx.fillStyle=random()>.5?'#ffffff0d':'#08152814';ctx.fillRect(random()*w,random()*h,1,1)}
 }
 new ResizeObserver(draw).observe(sky)
 new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-season']})
 draw()
}
