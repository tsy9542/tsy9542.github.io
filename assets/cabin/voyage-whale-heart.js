"use strict";(()=>{var m1="whale-heart",g1=_1,M1={"engine.v":`layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 color;
layout(location=3) in float code;
out vec3 p,n,tint,rest;
flat out int material,kind;
void main(){
int id=int(code+.5);
kind=id/10;
material=id%10;
vec3 P=position,N=normal;
tint=color;rest=P;
float f=phase(),spring=pressure.z;
if(part==72){
float beat=heartbeat();
if(kind==1){
vec3 centre=vec3(0.,3.92,0.);
P=centre+(P-centre)*vec3(1.+beat*.115,1.+beat*.046,1.+beat*.117);
}else if(kind==2||kind==3){
vec3 pivot=vec3(2.27*sign(P.x),4.16,0.);
float angle=sign(P.x)*(.226*spring+.167*beat);
P.xy=pivot.xy+turn(P.xy-pivot.xy,angle);
N.xy=turn(N.xy,angle);
}else if(kind==4){
vec2 pivot=vec2(0.,3.908);
float a=sign(P.z)*(f+spring*.837);
P.xy=pivot+turn(P.xy-pivot,a);
N.xy=turn(N.xy,a);
}else if(kind==5)P.y+=.192*beat;
if(kind==1||kind==2||kind==3||kind==5)P.y+=.128*spring;
}else if(part==73||part==74){
float k=part==73?pressure.x:pressure.y;
if(kind==7||kind==11){
vec2 pivot=vec2(0.,kind==7?3.674:1.785);
float angle=kind==7?-sign(P.x)*k*2.27:k*5.61;
P.zy=pivot+turn(P.zy-pivot,angle);
N.zy=turn(N.zy,angle);
}else if(kind==9)P.y+=1.137*k;
else if(kind==10){
P.x-=.063*k;
P.y+=.861*k;
P.x-=.627*k*k;
tint=mix(tint,vec3(.97,.192,.047),k);
}
}else if(part==75&&kind==12){
vec2 pivot=vec2(0.,1.181);
float a=spring*7.61+pressure.w*f;
P.xy=pivot+turn(P.xy-pivot,a);
N.xy=turn(N.xy,a);
}
p=P;n=N;
gl_Position=project(P);
}`,"engine.f":`in vec3 p,n,tint,rest;
flat in int material,kind;
out vec4 frag;
float bevel(float x,float w,float blur){
return 1.-smoothstep(w,w+blur,abs(x));
}
vec3 pane(vec2 q,vec3 water){
float fleck=grit(92.*q);
float pane=field(q*7.+fleck*.36);
float a=phase();
vec2 tile=abs(fract(vec2(q.x+q.y,q.x-q.y)*.91)-.5);
float lead=smoothstep(.429,.492,max(tile.x,tile.y));
float glimmer=.5+.5*cos(3.6*q.y+2.66*q.x+3.82*pane+2.*a);
float shaft=ss(sin(q.x*2.54+.81*q.y+.23*cos(a)));
vec3 glass=water*(.119+.276*glimmer+.313*shaft+.19*fleck);
glass+=vec3(.062,.127,.352)*(.22+pane)*(.78+.28*glimmer);
return glass*(.89-.71*lead)*(.66+.34*smoothstep(1.,4.,p.y));
}
void main(){
vec2 toEye=eye.xz-hero.xz;
float side=dot(p.xz-hero.xz,toEye)/max(.05,length(toEye));
if(inPortraitForeground(p))discard;
if(run.w<.5&&p.y>.027&&side>.47&&
(part!=70||length(toEye)>1.))discard;
vec3 V=normalize(eye-p),N=normalize(n);
if(dot(V,N)<0.)N=-N;
vec3 fire=vec3(1.,.278,.068),tide=vec3(.078,.763,.763),gold=vec3(1.,.633,.255);
float r=length(p.xz),f=phase(),beat=heartbeat();
float aw=pressure.w;
float hot=pressure.x,cold=pressure.y;
vec3 glow=mix(vec3(.76,.178,.074),vec3(1.,.484,.116),aw)*(.43+.21*hot+.34*aw+.51*beat);
if(part==76){
vec2 q=p.xz+.52*V.xz;
float noise=field(q*19.+time*12.8);
float wave=field(q*vec2(4.,37.)+vec2(0.,-12.8*time));
float radius=length(q+1.89*vec2(noise-.5,wave-.5));
float rings=pow(.5+.5*cos(9.*radius-4.*f),4.);
vec3 sea=vec3(.024,.059,.078)+tide*(.054+wave*wave*.38)*(.54+.63*cold)+
glow*(.31+.73*noise+.37*wave)*exp(-.321*radius*radius);
sea+=gold*.39*wave*rings*(.17+.83*aw);
frag=vec4(sea,1.);
return;
}
vec2 uv=abs(N.y)>.746?rest.xz:abs(N.x)>.746?rest.zy:rest.xy;
float grain=grit(uv*62.+rest.y*.716);
float soot=field(uv*1.69+rest.z*.384);
float wash=field(uv*9.);
float dist=length(eye-p);
float edge=sq(1.-ss(dot(N,V)));
vec3 toHeart=vec3(.05,3.72,.12)-p;
float fall=1./(1.+.046*dot(toHeart,toHeart));
vec3 L=normalize(toHeart);
vec3 warm=vec3(-5.02,2.589,.23)-p;
vec3 cool=vec3(5.02,2.526,.09)-p;
float sky=ss(dot(N,normalize(vec3(-.31,.78,-.61))));
float amber=(.264+ss(dot(N,normalize(warm))))/(1.+.108*dot(warm,warm));
float blue=(.26+ss(dot(N,normalize(cool))))/(1.+.108*dot(cool,cool));
float nite=.48+.52*sky;
vec3 light=vec3(.21,.26,.327)*nite+glow*fall*(.74+1.36*ss(dot(N,L)))+
fire*(.43+hot*.8)*amber+tide*(.25+cold*.85)*blue;
light+=vec3(.37,.42,.5)*(.28+.19*sky);
vec3 lantern=hero.xyz+vec3(.08,1.24,.083)-p;
light+=gold*(.44+.85*ss(dot(N,normalize(lantern))))/(1.+dot(lantern,lantern)*.69);
vec3 c=tint*(.624+.24*grain+.214*soot+.16*wash);
vec3 R=reflect(-V,N);
float highlight=pow(ss(dot(R,L)),11.);
if(material==1){
vec2 block=vec2(uv.x*1.78,uv.y*3.76);
block.x+=floor(block.y)*.5;
vec2 q=abs(fract(block)-.5);
float groove=smoothstep(.366,.485,max(q.x,q.y));
c*=.58+.61*H(dot(floor(block),vec2(2.1,18.7)))-.474*groove;
}else if(material==2){
c*=.67+.425*soot+.224*wash;
c=mix(c,vec3(.056,.254,.183),.49*smoothstep(.62,.884,soot+.22*grain));
}else if(material==4){
vec2 q=rest.xz;
float aa=max(.003,max(fwidth(q.x),fwidth(q.y)));
vec2 b=abs(fract(q*vec2(.822,.516))-.5);
float seam=bevel(.5-max(b.x,b.y),.005,.004+aa);
float rivets=length((b-.429)*vec2(1.21,1.94));
float pin=bevel(rivets,.027,.002+aa);
float grid=bevel(abs(fract((q.x+q.y)*5.)-.5),.042,.061);
c*=.73+.46*field(q*4.77)-.48*seam+.12*grid*(1.-smoothstep(.004,.024,aa));
c+=vec3(.51,.297,.182)*pin;
float width=abs(rest.x);
float path=ss((1.093-width)*47.)*smoothstep(4.25,4.64,abs(q.y));
float chevron=fract(.84*(abs(q.y)+width*.67));
c=mix(c,vec3(.173,.083,.047)+c*.26,path*.72);
float thread=bevel(chevron-.32,.028,.012+aa);
c+=path*gold*(.368*thread+.28*bevel(chevron-.427,.013,.012+aa));
float track=abs(max(abs(q.x)/3.58,abs(q.y)/4.57)-1.);
c+=gold*.672*bevel(track,.009,.003+aa*.4);
c*=.59+.41*smoothstep(.05,1.52,abs(width-6.78));
}
c*=light;
if(material==2||material==4||material==0){
float rough=ss(.14+.42*grain+.64*wash);
float sheen=pow(ss(.5+.5*sin(5.421*R.y+1.14*R.x+.51*R.z)),4.);
c+=(glow*(highlight*fall*1.52+sheen*.104)+gold*.22*edge+
tide*.23*pow(ss(R.y),14.))*(.68+.52*rough)*(material==2?1.:.387);
}
if(material==7){
vec3 sea=tide*(.64+.372*cold);
c=pane(uv,sea);
}
if(material==6){
float theta=atan(rest.z,rest.x+.0001);
float strands=sin(13.*theta+2.68*rest.y+5.12*soot+sin(6.*rest.y+2.*f));
float vein=bevel(strands,.046,.21);
float under=field(vec2(11.*theta,9.2*rest.y)-vec2(0.,time*12.8));
float moving=.5+.5*sin(f*5.-rest.y*2.15+3.4*under);
float flux=ss(.61*hot+.75*cold+.412*pressure.z);
vec3 ink=mix(vec3(.29,.022,.012),vec3(.957,.054,.007),flux);
ink+=gold*(.041+.279*hot+.237*beat)*moving;
ink+=tide*smoothstep(.086,1.163,rest.x)*(.097+.769*cold)*(1.-aw*.72);
c=ink*(.431+.59*under+.26*wash+beat*.69);
c+=gold*(.11+.41*flux)*vein+edge*vec3(.86,.44,.28);
c+=vec3(1.,.65,.31)*ss(grain-.68)*3.;
}
if(material==5){
float flicker=.93+.07*sin(f*7.+13.41*p.x);
c=tint*flicker*(1.15+.31*aw);
if(kind==6)c*=.396+1.09*(part==73?hot:cold);
if(kind==8){
float y=uv.y-.37*sin(3.*f+uv.x*4.);
float gas=field(vec2(uv.x*6.86,12.*y-12.8*time));
float k=part==73?hot:cold;
vec3 hue=part==73?mix(fire,gold,gas):mix(tide,vec3(.57,.88,.99),gas);
c=hue*(.11+gas+.41*wash)*(.44+1.521*k);
}
if(part==72)c*=.561+.41*aw+.85*beat;
if(part==75)c*=.62+.57*pressure.z;
}
if(part==70&&p.y<.034){
vec2 offset=p.xz-hero.xz,pet=p.xz-companion.xz;
float shadow=run.w<.5?.67*exp(-7.46*dot(offset,offset))+.31*exp(-38.*dot(offset,offset)):0.;
if(companion.y> -1.)shadow+=.75*exp(-14.6*dot(pet,pet));
vec3 reflection=glow*exp(-sq(r-4.1)*.071)+tide*blue+fire*amber;
c+=reflection*pow(ss(R.y),2.)*(.27+.24*grain);
c+=gold*smoothstep(.63,.83,soot)*ss(1.-abs(p.x)*.75)*.12;
c*=max(.092,1.-shadow);
}
float mist=1.-exp(-.00076*sq(dist));
c=mix(c,vec3(.068,.12,.145),mist*.66);
c*=.776+.224*smoothstep(-.13,1.16,p.y);
frag=vec4(c,1.);
}`,"embers.v":`out vec2 st;
out vec4 tint;
flat out int kind;
void main(){
int id=gl_VertexID/6;
float i=float(id),a=H(i+.71),b=H(i+.07),c=H(i+23.6);
float f=phase();
vec3 q;
float r;
vec2 size;
vec2 uv=quadID(gl_VertexID);
st=uv;
kind=0;
if(id<138){
float t=fract(.1*time+a);
float angle=TAU*b+f*2.+t*4.;
r=1.46+c*1.51+.276*sin(2.*f+i);
q=vec3(r*cos(angle),-1.+9.51*t,r*sin(angle));
size=vec2(.021+.052*b);
tint=vec4(mix(vec3(1.,.398,.081),vec3(.28,.986,.855),step(.5,c)),ss(6.*sin(PI*t))*(.172+.61*pressure.w));
}else if(id<224){
float t=fract(.25*time+c);
q=vec3(-6.515+t*(1.51+b*2.)+.34*sin(i+3.*f),1.24+5.14*t,(a-.5)*3.156+sin(4.*f+i)*t);
size=vec2(.012+.051*b,.029+.066*b);
tint=vec4(1.,.569+.42*a,.116,pressure.x*ss(5.*sin(PI*t)));
if(id%5==0){
size*=1.89;
kind=1;
uv=turn(uv,5.*f+i);
}
}else if(id<298){
float t=fract(c+.15*time);
q=vec3(6.468-3.13*t,1.214+1.575*sin(t*2.29)+.39*sin(3.*f+i),1.82*(a-.5)+1.93*t*sin(f+i));
size=vec2(.021+.066*b);
tint=vec4(.251,.931,1.,pressure.y*ss(5.*sin(PI*t)));
kind=2;
}else if(id<315){
float h=i-298.,angle=f-h*.071;
q=vec3(2.91*cos(angle),3.92+2.87*sin(angle)-.033*h,.502);
size=vec2(.187-.007*h);
tint=vec4(1.,.729,.396,pressure.z*(1.-h/17.));
}else{
float side=mod(i,2.)*2.-1.;
q=vec3(side*1.96,3.672+.239*side,mod(floor(i*.5),2.)*2.8-1.4);
size=vec2(2.438+heartbeat()*.34);
tint=vec4(1.,.42,.116,.048+.098*pressure.w+.088*heartbeat());
}
gl_Position=project(q+size.x*uv.x*rightVec()+size.y*uv.y*cross(rightVec(),dir));
if(dot(q.xz-hero.xz,eye.xz-hero.xz)>.53||tint.a<.001)gl_Position=vec4(2.,2.,2.,1.);
}`,"embers.f":`in vec2 st;
in vec4 tint;
flat in int kind;
out vec4 frag;
void main(){
float r=length(st);
vec4 c=tint;
if(kind==1){
float edge=max(abs(st.x),abs(st.y));
c.a*=.72*(1.-smoothstep(.61,.77,edge));
if(abs(st.x)<.122&&abs(st.y)<.54)c.rgb*=.272;
}else if(kind==2){
c.a*=.62*(1.-smoothstep(.11,.24,abs(r-.603)))+.18*ss(1.-r);
}else c.a*=sq(ss(1.-r*r));
frag=c;
}`},U=(a,o)=>[a[0]+o[0],a[1]+o[1],a[2]+o[2]],Z=(a,o)=>[a[0]-o[0],a[1]-o[1],a[2]-o[2]],O=(a,o)=>[a[0]*o,a[1]*o,a[2]*o],o1=(a,o,d)=>U(O(a,1-d),O(o,d)),e1=(a,o)=>[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],t1=a=>O(a,1/(Math.hypot(...a)||1));var f1=[0,1,0];var k1=[0,0,1],D=2*Math.PI,N=null,G=0;function w1(){let a=new ArrayBuffer(N.buffer.byteLength*2);new Uint8Array(a).set(new Uint8Array(N.buffer)),N=new Float32Array(a,N.byteOffset)}function i1(a,o,d,h,c,y){N[G++]=a[0],N[G++]=a[1],N[G++]=a[2],N[G++]=o[0],N[G++]=o[1],N[G++]=o[2],N[G++]=d,N[G++]=h,N[G++]=c,N[G++]=y}function S(a,o,d,h,c=0,y,w,z){G+30>N.length&&w1();let M=y||t1(e1(Z(o,a),Z(d,a))),x=(h>>16&255)/255,b=(h>>8&255)/255,m=(h&255)/255;i1(a,M,x,b,m,c),i1(o,w||M,x,b,m,c),i1(d,z||M,x,b,m,c)}function Q(a,o,d,h,c,y=0){S(a,o,d,c,y),S(a,d,h,c,y)}function u1(a,o,d,h,c,y){let w=O(Z(Z(Z(O(a,2),o),d),h),.5),z=U(w,o),M=U(z,d),x=U(w,d),b=U(w,h),m=U(z,h),q=U(M,h),p=U(x,h);Q(b,m,q,p,c,y),Q(z,w,x,M,c,y),Q(M,x,p,q,c,y),Q(w,z,m,b,c,y),Q(m,z,M,q,c,y),Q(w,b,p,x,c,y)}function W(a,o,d,h=0,c=0,y=0,w=0){let z=Math.cos(c),M=Math.sin(c),x=Math.cos(y),b=Math.sin(y),m=Math.cos(w),q=Math.sin(w);function p(I,j,k){let A=m*j-q*k,F=q*j+m*k,L=x*I-b*A;return[z*L+M*F,b*I+x*A,z*F-M*L]}u1(a,p(o[0],0,0),p(0,o[1],0),p(0,0,o[2]),d,h)}function v1(a){let o=t1(e1(Math.abs(a[1])>.999?k1:f1,a));return[o,e1(a,o)]}function K(a,o,d,h,c=0,y=d){let w=Z(o,a),[z,M]=v1(t1(w));u1(o1(a,o,.5),w,O(z,d),O(M,y),h,c)}function d1(a,o,d,h,c,y){let w,z,M;for(let x=0;x<a.length;x++){let b=t1(Z(a[Math.min(a.length-1,x+1)],a[Math.max(0,x-1)])),m=M?t1(e1(M,b)):v1(b)[0],q=e1(b,m);M=q;let p=[],I=[],j=a[x];for(let k=0;k<c;k++){let A=D*k/c,F=U(O(m,Math.cos(A)),O(q,Math.sin(A)));I.push(F),p.push(U(j,O(F,typeof o=="number"?o:o[x])))}for(let k=0;k<c;k++){let A=(k+1)%c;x>0&&(S(w[k],w[A],p[A],d,h,z[k],z[A],I[A]),S(w[k],p[A],p[k],d,h,z[k],I[A],I[k])),y&&k>=1&&A>0&&(x||S(p[0],p[A],p[k],d,h),x===a.length-1&&S(p[0],p[k],p[A],d,h))}w=p,z=I}}function P(a,o,d,h,c=0,y=7,w=d){d1([a,o],[d,w],h,c,y,!0)}function E(a,o,d,h=0,c=5){d1(a,o,d,h,c,!1)}function B(a,o,d,h=0,c=12,y=8){typeof o=="number"&&(o=[o,o,o]);let w,z;for(let M=0;M<=y;M++){let x=D*.5*M/y,b=Math.cos(x),m=Math.sin(x),q=[],p=[];for(let I=0;I<c;I++){let j=D*I/c,k=Math.cos(j)*m,A=Math.sin(j)*m;q.push(U(a,[k*o[0],b*o[1],A*o[2]])),p.push(t1([k/o[0],b/o[1],A/o[2]]))}if(M)for(let I=0;I<c;I++){let j=(I+1)%c;M>1&&S(w[I],w[j],q[j],d,h,z[I],z[j],p[j]),M<y&&S(w[I],q[j],q[I],d,h,z[I],p[j],p[I])}w=q,z=p}}var p1=7349796,s1=2106667,x1=4796971,J=2642254,v=10580804,H=14727547,l1=15324333,X=1382690,C=16562017,c1=6737606,q1=14698798,V=[-1,1];function z1(a){return()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296}function P1(a,o,d,h,c=H,y=0){let w=Z(a,O(U(o,d),.5)),z=U(w,o),M=U(z,d),x=U(w,d),b=[0,1,h],m=[1,1,h],q=[1,0,h],p=[0,0,h];S(w,z,M,c,y*10+9,b,m,q),S(w,M,x,c,y*10+9,b,q,p)}function n1(a,o=0){let d=[Math.cos(o),0,-Math.sin(o)],h=[-d[2],0,d[0]],c=(x,b,m=0)=>[a[0]+x*d[0]+m*h[0],a[1]+b,a[2]+x*d[2]+m*h[2]],y=(x,b,m,q,p,I,j=x1,k=3,A=0,F=0,L=0)=>W(c(x,b,m),[q,p,I],j,k,o+A,F,L),w=(x,b,m,q,p,I,j,k,A=0)=>{let F=Math.cos(A),L=Math.sin(A);P1(c(x,b,m),O(U(O(d,F),O(f1,L)),q),O(Z(O(f1,F),O(d,L)),p),I,j,k)};return{at:c,slab:y,print:w,plaque:(x,b,m,q,p,I,j=H,k=X,A=1)=>{y(x,b,m,q+.075,p+.065,.084,v,2),y(x,b,m+.047,q,p,.025,k,0),w(x,b,m+.062,q,p,I,j,A)},loop:(x,b,m,q,p,I=v,j=2,k=18)=>{E(Array.from({length:k+1},(A,F)=>c(x+q*Math.cos(F*D/k),b+q*Math.sin(F*D/k),m)),p,I,j,4)},u:d,v:h}}function I1(a,o,d,h=2,c=8){E(o.map(([y])=>U(a,[0,y,0])),o.map(y=>y[1]),d,h,c)}function h1(a,o,d=C,h=0){let c=h?1.46:1.2;I1(a,[[-c*o,o*.62],[-.77*o,.91*o],[0,o],[.77*o,.91*o],[c*o,.62*o]],d,5,9);for(let w of V)P(U(a,[0,w*c*o,0]),U(a,[0,w*(c+.18)*o,0]),o*.69,s1,1,8,o*.58),P(U(a,[0,w*(c+.16)*o,0]),U(a,[0,w*(c+.24)*o,0]),o*.39,v,2,7);let y=U(a,[0,-(c+.24)*o,0]);E([y,U(y,[0,-.62*o,0]),U(y,[.06*o,-1.13*o,0])],[.045*o,.1*o,.25*o],p1,18,5)}var N1=192;function j1(a,o=0,d=N1,h=null){let c=[];for(let y=o;y<a;y+=d){let w=Math.min(y+d,a),z=1/0,M=1/0,x=1/0,b=-1/0,m=-1/0,q=-1/0;for(let p=y*10;p<w*10;p+=10){if(h&&N[p+9]>=10){[z,M,x,b,m,q]=h;break}z=Math.min(z,N[p]),b=Math.max(b,N[p]),M=Math.min(M,N[p+1]),m=Math.max(m,N[p+1]),x=Math.min(x,N[p+2]),q=Math.max(q,N[p+2])}c.push([z,M,x,b,m,q,w])}return c}function A1(a,o,d=!0){let h=G/10,c=new Uint32Array(N.buffer,N.byteOffset,N.length),y=N.byteOffset/20,w=new Int32Array(4096).fill(-1),z=new Uint8Array(h),M=0;for(let b=0,m=0;b<h;b++,m+=10){let q=a[b]??237,p=c[m]^c[m+1]^c[m+2],I=Math.imul(p,2654435761)>>>20,j=w[I];if(j>=0&&z[j]===q){let k=0;for(;k<10&&c[m+k]===c[j*10+k];)k++;if(k===10){o[b]=y+j;continue}}o[b]=y+M,w[I]=M,z[M]=q;for(let k=0;k<10;k++)c[M*10+k]=c[m+k];M++}let x=new Uint8Array(N.buffer,N.byteOffset,M*20);for(let b=0;b<M;b++){let m=b*10,q=b*20,p=N[m+3],I=N[m+4],j=N[m+5],k=N[m+9],A=d&&k%10===9,F=A?127:127/(Math.sqrt(p*p+I*I+j*j)||1);for(let L=0;L<3;L++)c[b*5+L]=c[m+L],x[q+16+L]=Math.round(N[m+6+L]*255);x[q+12]=Math.round(p*F),x[q+13]=Math.round(I*F),x[q+14]=A?j:Math.round(j*F),x[q+15]=k,x[q+19]=z[b]}return x.byteLength}function _1(){let a=[],o=[],d=z1(8027),h=2634039,c=10901558,y=2640980,w=12891537;N=new Float32Array(265e3*10),G=0;function z(l,r,t=0){let n=G/10;r();let i=G/10-n,e=j1(n+i,n,i)[0];for(let s=0;s<3;s++)e[s]-=t,e[3+s]+=t;a.push([l,n,i,e])}function M(l,r){for(let t=0;t<6;t++)o.push(...l,r)}let x=(l,r)=>Array.from({length:l+1},(t,n)=>r(D*n/l));function b(l,r,t,n,i=2,e=32){E(x(e,s=>[r*Math.sin(s),l,r*Math.cos(s)]),t,n,i,5)}function m(){for(let l of V){let r=l*5.72,t=l*8.35;W([0,-.24,t],[16.36,.472,8.18],h,4),W([r,-.24,0],[4.893,.472,8.514],h,4);for(let n of[3.309,3.47,6.19,6.36,7.13])W([l*n,.006,0],[.039,.025,8.56],n===6.36?c:v,2);for(let n of[4.3,4.461,10.75,10.96])W([0,.003,l*n],[15.63,.024,.044],v,2);for(let n of[0,1,2])for(let i of V){let e=(n*.087+1.09)*i;W([e,.007,t],[n===2?.052:.023,.02,8],n===2?v:J,2)}for(let n=-8;n<=8;n++){let i=n*.557;W([l*3.19,-.639,i*.84],[.273,.368,.33],v,2),W([i*.662,-.639,l*4.152],[.33,.368,.277],v,2)}for(let n of[-1,1]){let i=3.26*n,e=4.212*l;P([i,-3.26,e],[i,.39,e],.16,h,0),P([i,.304,e],[i,1.42,e],.09,v,2),P([i,.763,e],[i,1.163,e],.13,v,2,8),B([i,1.464,e],.114,C,5,7,4),M([i,1.464,e],.6)}}for(let l of V)for(let r=0;r<2;r++){let t=(n,i)=>r?[n*1.078,i,l*4.213]:[l*3.256,i,n*1.397];for(let n=-2;n<=2;n++)r&&l<0&&n===0||(K(t(n,0),t(n,1.052),.063,v,2),B(t(n,1.056),.071,v,2,5,3));for(let n=-3;n<3;n++)r&&l<0&&(n===0||n===-1)||(K(t(n,1.026),t(n+1,1.026),.065,v,2),E([t(n,.76),t(n+.26,.612),t(n+.5,.575),t(n+.74,.612),t(n+1,.76)],.027,c,2,4))}}function q(){for(let l of V){W([l*8.34,4.25,0],[.29,18,25.8],3948351,1),W([0,4.25,l*12.615],[16.54,18,.35],3683897,1);for(let r=0;r<4;r++){let t=[l*(1.91*r),11.86-r*r*.234,0],n=[l*(1.91*(r+1)),11.86-(r+1)**2*.234,0];K(t,n,26,h,0,.24)}}for(let l=-3;l<=3;l++){let r=l*3.81;for(let t of V){let n=[[7.81*t,-3,r],[7.81*t,5.46,r],[7.35*t,7.45,r],[5.3*t,9.66,r],[2.9*t,10.95,r],[0,11.65,r]];E(n,.243,h,0,6),E(n.map(([i,e])=>[i*.964,e-.232,r]),.053,v,2,5);for(let i of[.281,1.1,4.66,5.22,7.39]){let e=(i<6?7.81:7.35)*t;P([e,i,r],[e,i+.131,r],.395,v,2,8,.35)}}K([-7.8,7.24,r],[7.8,7.24,r],.14,h);for(let t of V)K([t*6.39,7.17,r],[t*3.16,10.47,r],.125,v,2)}for(let l=-2;l<=2;l++){let r=l*1.22;P([r,10.18-l*l*.18,-12.44],[r,10.18-l*l*.18,12.44],.18,l%2?J:c,2,8)}}function p(l,r){let{at:t,slab:n,loop:i}=n1([l*8.04,0,r],-l*Math.PI*.5);for(let e of[-1,1]){let s=e*2.04;n(s,2.947,0,3.16,4.75,.209,X,0),n(s,2.48,.15,2.64,3.18,.123,y,7),i(s,3.77,.162,1.32,.124,v,2,20),P(t(s,3.77,.109),t(s,3.77,.19),1.26,y,7,20);for(let u of[-1.31,-.73,0,.73,1.31]){let f=3.84+Math.sqrt(Math.max(0,1.79-u*u));K(t(s+u,.667,.275),t(s+u,f,.275),Math.abs(u)===1.31?.093:.053,v,2)}for(let u of[.78,1.235,3.737])n(s,u,.289,2.79,.085,.082,v,2);n(s,1.135,.298,.975,.141,.13,X);for(let u of[-1,0,1])n(s+.227*u,1.149,.369,.132,.067,.029,e*u===1?c1:C,5);for(let u of[0,1,2]){let f=5.606+.33*u;P(t(s-2.1,f,.33),t(s+2.1,f,.33),u===1?.17:.102,u===1?c:J,2,6),P(t(s-.14,f,.33),t(s+.14,f,.33),u===1?.196:.14,v,2,6)}}for(let e=-2;e<=2;e++){let s=e*.216,u=3.75-e*.37;E([t(s,-.43,.86),t(s,u,.86),t(s,u+.28,.61),t(s,u+.28,0)],.086,e%2?J:c,2,6);for(let f of[.139,1.583,u-.22])P(t(s,f,.86),t(s,f+.073,.86),.116,v,2,6)}for(let e of[-1,1]){let s=t(e*1.408,2.446,.81);E([U(s,[0,2,-.39*l]),U(s,[0,1.13,0]),s],.028,v,2,5),h1(s,.227,e===l?c1:C),M(s,1.038)}}z(70,m),z(71,q);for(let l of V)for(let r of[-8.04,8.04])z(71,()=>p(l,r));function I(){let l=[0,3.93,0];function r(t,n){let i=t*Math.PI,e=Math.sin(i)*(.55+.81*t),s=Math.cos(n),u=Math.sin(n);return[1.84*e*(1-.17*u*u)*s+.19*(1-t),1.086+5.181*t-.853*Math.exp(-9*s*s)*Math.pow(t,4)*Math.sin(Math.PI*t),1.48*e*u*(.89+.13*s)]}for(let t=0;t<19;t++)for(let n=0;n<32;n++){let i=(e,s)=>r((t+e)/19,(n+s)*D/32);Q(i(0,0),i(0,1),i(1,1),i(1,0),10237480,16)}for(let t=0;t<18;t++){let n=Array.from({length:15},(i,e)=>{let s=r(.053+e*.063,D*t/18+.26*Math.sin(e*.28));return[s[0]*1.027,s[1],s[2]*1.027]});if(E(n,.034,t%3?v:c,12,5),t%2===0)for(let i of[4,8,10])B(n[i],.071,H,12,6,3)}for(let t of V)for(let n of V){let i=[[.33*t,5.76,.36*n],[.62*t,6.67,.464*n],[1.29*t,7.23,.743*n],[1.78*t,7.17,1.119*n],[2.273*t,6.5,1.536*n],[3.24*t,6.66,2.44*n],[4.74*t,7.68,3.18*n],[4.87*t,9.1,3.55*n]];E(i,[.31,.307,.282,.254,.231,.216,.226,.231],t>0?J:c,2,9);for(let e=0;e<i.length-1;e++){let s=i[e],u=i[e+1],f=.332-.013*e;P(o1(s,u,.42),o1(s,u,.53),f,v,2,8)}E([[1.638*t,5.16,.971*n],[2.229*t,4.46,1.018*n],[3.408*t,4.147,1.286*n],[4.49*t,4.38,1.71*n],[5.14*t,6.178,1.83*n],[7.31*t,6.83,2.127*n]],[.159,.178,.191,.205,.174,.306],n===t?c:h,2,8)}for(let t of V)for(let n of V){for(let e=0;e<7;e++){let s=Array.from({length:13},(u,f)=>{let g=f/12,_=5.63-.585*e-g*(.84+.16*g),R=(.5+1.094*g)*Math.PI,T=(1.45+.97*Math.sin(.481*e+.31))*(.843+.187*Math.sin(g*Math.PI));return[n*(T*Math.cos((.138+.389*g)*Math.PI)+.439),_,t*(.124+(.982+.81*Math.sin(.426*e+.37))*Math.sin((.082+g*.398)*Math.PI)+.089*Math.cos(R))]});E(s,s.map((u,f)=>.143-.0071*f),w,t>0?22:32,7),P(s[10],s[11],.076,H,t>0?22:32,7,.069),B(s[12],.077,C,t>0?25:35,5,3)}let i=Array.from({length:18},(e,s)=>[n*(1.739+.922*Math.sin(Math.PI*s/17)),.747+s*.318,t*.21]);E(i,.171,h,2,7);for(let e of[1,4,8,13,16])B(i[e],[.222,.175,.22],v,2,8,4)}for(let t of V){let n=t*.328,{at:i,slab:e,loop:s}=n1([0,3.908,n]);s(0,0,0,3.173,.112,v,42,52),s(0,0,0,2.971,.048,H,42,52);for(let u=0;u<64;u++){let f=u*D/64,g=Math.cos(f),_=Math.sin(f);e(3.259*g,3.259*_,0,u%4?.23:.37,.147,.21,u%4?v:H,42,0,f),!(u%2)&&(K(i(2.94*g,2.94*_),i(3.156*g,3.156*_),.064,v,42),u%4===0&&B(i(2.947*g,2.947*_,.087*t),.058,C,45,6,3))}}for(let[t,n,i,e,s]of[[1.077,.26,.29,s1,2],[1.252,.589,.086,v,2],[1.426,.69,.083,H,2],[5.936,1.029,.183,h,0],[6.064,1.08,.094,H,2],[6.18,.775,.584,v,2],[6.55,.944,.126,c,2],[6.841,.629,2.94,X,0],[7.591,.877,.315,v,2],[8.209,1.186,.159,H,2],[8.518,1.421,.498,c,2],[8.976,1.536,.151,v,2]])P([0,t,0],[0,t+i,0],n,e,s,24);for(let t=0;t<18;t++){let n=t*D/18,i=(e,s)=>[e*Math.cos(n),s,e*Math.sin(n)];P(i(.912,7.19),i(1.46,8.87),.055,H,2,5),P(i(.812,6.31),i(.812,7.19),.048,C,55,5)}P([0,-.98,0],[0,1.086,0],.026,H,52,12,.302),B([0,1.106,0],.198,C,55);for(let t=0;t<4;t++)b(.76-t*.116,.74+.372*t,.04,v,52,32);for(let t=0;t<8;t++){let n=D*(t+.5)/8,i=Array.from({length:16},(e,s)=>{let u=.782+s*.179;return[u*Math.sin(n),.625-.176*s+.0012*s*s,u*Math.cos(n)]});E(i,.069,c,2,5)}M(l,2.46)}z(72,I,1.1);function j(l){let r=l<0,{at:t,slab:n,loop:i}=n1([l*7.568,0,0],-l*Math.PI/2),e=r?16740653:c1,s=r?7680034:1919050,u=r?c:J;for(let f of V){let g=f*2.305;n(g,1.872,-.236,1.821,4.017,.53,h),n(g,3.763,.243,2.13,.071,1.318,v,2);for(let R of[.217,3.521,4.488,6])n(g,R,.221,1.91,.132,.839,v,2);P(t(g,0,.33),t(g,5.243,.33),.597,u,2,12);for(let R of[.47,1.04,2.8,3.36,4.56])P(t(g,R,.33),t(g,R+.081,.33),.664,v,2,12);for(let R=-1;R<=1;R++){let T=g+.281*R,Y=.879-.06*Math.abs(R);P(t(T,1.16,Y),t(T,2.67,Y),.064,X,0,6),P(t(T,1.191,Y),t(T,2.582,Y),.045,e,65,6);for(let $=0;$<=5;$++)n(T,1.203+$*.254,Y+.031,.158,.024,.051,H,2)}let _=1.596*f;P(t(_,.37,.847),t(_,5.198,.847),.106,c,2),E([t(_,.741,.847),t(_,5.151,.847),t(_*.73,5.484,.847),t(_*.47,5.484,.847)],.119,v,2,7);for(let R of[1.61,2.278,4.721])P(t(_,R,.847),t(_,R+.081,.847),.169,v,2);for(let R=0;R<9;R++){let T=R/8;n(g+f*(.59+.244*Math.sin(T*7.3)),.677+.25*R,.623,.073,.076,.126,v,2)}}n(0,1.83,.074,3.12,3.751,.864,s,0),n(0,.336,.537,3.255,.591,1.18,h,0),n(0,.528,.671,3.337,.084,1.167,v,2),P(t(0,3.2),t(0,6.748),1.193,s,0,14,.61);for(let f=0;f<5;f++){let g=3.3+f*.789,_=1.37-f*.142;P(t(0,g),t(0,g+.126),_,v,2,16)}for(let f of V){n(f*1.33,1.759,.571,.17,2.754,.151,v,2);for(let g=0;g<8;g++)B(t(f*1.33,.751+g*.319,.661),.041,H,2,5,3)}i(0,1.785,.659,1.139,.126,v,2,30),P(t(0,1.785,.644),t(0,1.785,.722),1.052,X,0,28),i(0,1.785,.736,.981,.049,e,65,28);for(let f=0;f<20;f++){let g=f*D/20;B(t(1.141*Math.sin(g),1.785+1.141*Math.cos(g),.768),.048,H,2,5,3)}P(t(0,3.674,.87),t(0,3.674,1.227),.639,s1,0,20),P(t(0,3.674,1.21),t(0,3.674,1.252),.581,l1,0,24),i(0,3.674,1.265,.59,.051,H,2,24);for(let f=-10;f<=10;f++){let g=f*.21;n(-.463*Math.sin(g),3.674+.463*Math.cos(g),1.27,.033,f%5?.076:.162,.018,f<8?X:q1,0,0,g)}if(K(t(.063,3.678,1.302),t(-.391,3.63,1.302),.044,p1,70),B(t(0,3.674,1.321),.064,v,2,6,4),r){P(t(0,1.785,.717),t(0,1.785,.751),.958,e,85,28);for(let f=-4;f<=4;f++){let g=f*.208,_=Math.sqrt(.962**2-g*g);n(g,1.785,.817,.063,_*2,.09,s1,0);for(let R of V)n(g,1.785+R*(_-.053),.824,.108,.094,.141,v,2)}for(let f=-2;f<=2;f++)n(0,1.852+f*.249,.899,1.44,.228,.096,h,90),n(0,1.852+f*.249,.953,1.46,.047,.042,c,92);n(0,.76,.924,1.74,.082,.542,v,2);for(let f=0;f<7;f++)n(.088*Math.sin(3.71*f),.842+f*.027,.961,.647,.021,.432,f%2?l1:9732448,103,f*.131)}else{P(t(0,1.785,.711),t(0,1.785,.842),.81,e,85,28),i(0,1.785,1.029,.818,.092,11284513,112,28),i(0,1.785,1.07,.704,.031,H,112,28);for(let f=0;f<8;f++){let g=f*D/8,_=Math.cos(g),R=Math.sin(g);K(t(0,1.785,1.03),t(_*.807,1.785+R*.807,1.03),.082,v,112),B(t(.811*_,1.785+.811*R,1.032),.089,H,112,6,3)}P(t(0,1.785,.766),t(0,1.785,1.227),.164,H,112,12),P(t(0,2.599,1.023),t(0,2.599,1.329),.055,x1,113)}M(t(0,1.774,1.33),1.61)}for(let l of V)z(l<0?73:74,()=>j(l),1.6);function k(){let{at:l,loop:r,slab:t}=n1([0,0,-4.029],Math.PI);t(0,.21,0,1.88,.442,.754,h);for(let n of V){let i=n*.731;P(l(i,.02,.12),l(i,1.682,.12),.119,v,2,8,.067),B(l(i,1.743,.12),.091,C,5,7,4);for(let e=0;e<2;e++){let s=.19*e+.41;t(i,s,0,.307,.053,.561,v,2)}}t(0,.818,0,1.189,.862,.517,J),P(l(0,1.181,-.27),l(0,1.181,.296),.61,X,1,24),r(0,1.181,.295,.613,.041,v,2,28),r(0,1.181,.297,.489,.016,H,2,24),E(Array.from({length:64},(n,i)=>{let e=i*.37,s=.066+i*.0058;return l(Math.sin(e)*s,1.181+s*Math.cos(e),.333)}),.016,C,125,4);for(let n of V)r(.184*n,1.181,.473,.174,.034,H,122,20);P(l(0,1.181,.26),l(0,1.181,.482),.073,v,122,9),t(0,.151,.388,1.37,.108,.034,H,2),M(l(0,1.776,.25),.594)}z(75,k,.48);function A(l){let{at:r,slab:t,loop:n}=n1([0,0,l*12.19],l<0?0:Math.PI),i=5.731;P(r(0,i,-.186),r(0,i,.056),4.48,h,0,40),P(r(0,i,.056),r(0,i,.153),4.08,y,7,56);for(let e=0;e<16;e++){let s=e*D/16,u=Math.cos(s),f=Math.sin(s);K(r(.618*u,i+.618*f,.31),r(4.25*u,i+4.25*f,.31),.088,v,2),n(3.14*u,i+3.14*f,.337,.586,.037,v,2,12),t(u*2.099,i+f*2.099,.36,.293,.293,.121,e%2?H:C,e%2?2:5,0,s+D/8)}for(let e of[.82,1.037,2.457,3.84,4.18,4.418])n(0,i,.309,e,.078,v,2,44);if(B(r(0,i,.341),[.68,.68,.241],14314546,5,14,7),l>0){t(0,1.981,.533,3.81,4.107,.483,J,0),t(0,1.843,.848,3.406,3.703,.165,X,0);for(let e=-3;e<=3;e++){let s=e*.44;t(s,1.868,.925,.049,3.689,.056,c,2);for(let u of V)for(let f=0;f<4;f++){let g=f*.839+.191;K(r(s-.196*u,g,.969),r(s+.196*u,g+.861,.969),.044,v,2)}}for(let e of V)t(e*1.76,1.957,.974,.141,3.92,.19,v,2),t(e*1.75,1.686,1.09,.082,1.43,.058,C,5);t(0,3.84,.973,4.08,.351,.111,v,2),t(0,3.829,1.051,3.16,.194,.091,X);for(let e=-3;e<=3;e++)t(.41*e,3.83,1.117,.111,.111,.022,e===0?C:J,e===0?5:2,0,D/8)}for(let e of V){let s=5.73*e;t(s,3.676,.23,2.38,7.61,.803,h,0);for(let u=-2;u<=2;u++){let f=s+.493*u,g=6.81-1.53*Math.sin(u*1.7);P(r(f,-1,.626),r(f,g,.626),.211,u%2?v:c,2,9);for(let _ of[.439,2.83,g-.4])P(r(f,_,.626),r(f,_+.19,.626),.252,v,2)}for(let u of[2.37,4.72,6.91]){let f=r(4.317*e,u,.91);P(r(4.317*e,u+.23,.91),r(4.317*e,u+.56,.1),.064,v,2),h1(f,.284),M(f,1.1)}for(let u=0;u<7;u++){let f=s-1.412*e+.762*d(),g=4.3+3.47*d(),_=1.378+d()*2.61,R=r(f,g,1);for(let T=1;T<=11;T++){let Y=r(f+.137*Math.sin(T*.82+u),g-_*T/11,1+.18*Math.cos(T));K(R,Y,.014,2702115);let $=o1(R,Y,.46),r1=U($,[.271*(T%2?1:-1),-.23,.038]),b1=o1($,r1,.36);for(let a1 of V)S($,U(b1,[a1*.097,.08*a1,.059]),r1,a1<0?3500353:2443569);R=Y}}}}for(let l of V)z(71,()=>A(l));z(76,()=>Q([-8,-1.52,-12],[8,-1.52,-12],[8,-1.52,12],[-8,-1.52,12],J,1));let F=new Uint32Array(G/10),L=A1(new Uint8Array(0),F),y1=N.buffer.transferToFixedLength?.(L)??N.buffer;return{details:a,vertices:new Uint8Array(y1,0,L),indices:F,lamps:new Float32Array(o),counts:[o.length/4]}}self.onmessage=({data:a})=>{if(a!==m1)throw new Error("Journey mismatch");self.postMessage({sources:M1});let o=g1();self.postMessage(o,[o.vertices.buffer,o.indices.buffer,o.lamps.buffer]),self.close()};})();
