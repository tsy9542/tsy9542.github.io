"use strict";(()=>{var on="night-ferry",sn=bn,cn={"beacon.v":`layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 color;
layout(location=3) in float code;
out vec3 p,n,tint,rest;
flat out int material,kind;
void main(){
int m=int(code+.5);
material=m%10;
kind=m/10;
vec3 P=position,N=normal;
rest=position;
tint=color;
float a=phase();
if(part==64){
if(kind==1||kind==2){
float side=kind==1?1.:-1.;
vec3 pivot=vec3(-.16,.719,.91*side);
vec3 q=P-pivot;
float raise=(.08-.25*cos(run.x))*side*strokes;
float sweep=.55*sin(run.x)*side*strokes;
q.yz=turn(q.yz,raise);N.yz=turn(N.yz,raise);
q.xz=turn(q.xz,sweep);N.xz=turn(N.xz,sweep);
P=q+pivot;
}
P.xy=turn(P.xy,.043*sin(4.*a-.69));
P.yz=turn(P.yz,.069*cos(6.*a+.19));
P.xz=turn(P.xz,tender.w);
N.xz=turn(N.xz,tender.w);
P+=tender.xyz;
}else if(part==60){
if(kind==3){
float r=P.y;
P.y+=beacons.x*(.91+.71*sin(3.*a+P.x));
P.x+=.44*sin(4.*a+r)*beacons.x;
}
if(kind==2)P.z+=.096*sin(6.*a+P.x);
}else if(part==61&&kind==1&&distance(P.xz,outerLights[1])<4.){
vec3 origin=vec3(outerLights[1].x,12.,outerLights[1].y);
float swing=sin(4.*a+.65)*.32*beacons.y;
P.yz=origin.yz+turn(P.yz-origin.yz,swing);
N.yz=turn(N.yz,swing);
}else if(part==62||part==65){
float k=float(kind);
float angle=3.*a+k*1.19;
float pulse=.5+.5*sin(angle);
float r=beacons.z;
P.y+=(r-1.)*4.2+(1.24*pulse-.2);
P.x+=.44*sin(2.*a+k+.71*position.y);
P.z+=.48*cos(3.*a+position.y*.38+k);
tint*=.83+.21*pulse;
}
p=P;
n=N;
gl_Position=project(P);
}`,"beacon.f":`in vec3 p,n,tint,rest;
flat in int material,kind;
out vec4 frag;
vec4 membrane(vec3 N,float edge){
float phi=atan(N.z,N.x+1e-6);
float polar=acos(clamp(N.y,-1.,1.));
float a=phase()*3.+float(kind)*1.19;
float wave=sin(14.*phi+2.*sin(a+polar*5.));
float ring=1.-smoothstep(.017,.06,abs(polar-1.79-.035*wave));
float vein=pow(.5+.5*sin(phi*28.+polar+1.54*wave),10.)*ss(2.*polar);
float fleck=smoothstep(.75,.935,grit(rest.xy*vec2(43.,40.)+rest.z*7.));
float iridescence=.54+.36*sin(5.*polar+a+.6*wave);
float pulse=ss(1.-abs(N.y-.63-.15*sin(a)) * 7.);
vec3 pearl=mix(vec3(.28,.46,.94),vec3(.46,.98,.917),iridescence);
vec3 c=pearl*(.58+.39*beacons.z)+vec3(.49,.59,.61)*(edge+.22*vein+ring+.86*fleck+.24*pulse);
c+=vec3(.34,.09,.29)*sin(float(kind)*.93);
float opacity=.21+.55*edge+.21*fleck+.48*ring+.15*vein+.068*pulse;
return vec4(colorFog(c,p),ss(opacity)*(gl_FrontFacing?1.:.56));
}
void main(){
vec3 V=normalize(eye-p),N=normalize(n);
float edge=sq(1.-abs(dot(N,V)));
if(part==65){frag=membrane(N,edge);return;}
if(dot(N,V)<0.)N=-N;
vec3 L=normalize(vec3(.58,.77,-.61)),lit=vec3(.95,.57,.19);
float shine=pow(ss(dot(reflect(-V,N),L)),19.);
float k=part==64?1.:beacons[clamp(part-60,0,3)];
vec2 grainUV=vec2(rest.x-rest.z,rest.y);
float grain=field(grainUV*vec2(5.,19.));
float rust=grit(vec2(rest.x+rest.y,rest.z)*1.24);
float wake=.22+.26*field(p.xz*2.+sin(phase()*6.));
vec3 c=tint*(vec3(.53,.697,.91)*(.46+.49*ss(dot(L,N))+.079*N.y)+
vec3(.53,.295,.169)*(.31+.29*k));
c*=.68+.34*grain+.22*rust;
if(part==64){
c+=lit*(.69*exp(-.55*sq(distance(rest,vec3(1.81,.94,-.49))))+.58*exp(-2.43*sq(rest.x+1.68)));
c*=1.-.85*exp(-4.7*dot(p-hero.xyz,p-hero.xyz))*(1.-run.w);
if(material==3)c*=.56+.6*grit(17.*rest.zy+rest.x*1.84);
if(material==8)c*=.81+.16*step(.45,fract(grainUV.y*62.));
}else if(part==62){
float caustics=field(rest.xy*vec2(2.,5.)+rest.z*.26+vec2(0.,sin(phase()*4.)*.6));
float pulse=.5+.5*cos(phase()*5.+rest.y*1.83+float(kind));
c=mix(c,vec3(.134,.092,.38)+tint*(.37+.39*caustics)+vec3(.27,.69,.91)*edge,.61+.3*k);
if(material==6){
float ribs=pow(.5+.5*cos(12.*atan(N.z,N.x+1e-6)+N.y*3.3),3.);
c=mix(vec3(.48,.18,.68),vec3(.34,.776,1.04),ss(.26+.6*N.y+edge));
c+=vec3(.54,.73,.69)*(.35*ribs+.45*pulse+.36*edge);
}else if(material==8)c+=vec3(.52,.26,.53)*pulse;
c*=.53+.54*k;
}else{
int id=clamp(part-60,0,3);
vec2 q=rest.xz-outerLights[id];
float r=length(q);
if(part==61)lit=vec3(.19,.81,.73);
if(part==60)lit=vec3(1.,.309,.09);
c+=tint*lit*(.12+.62*k)*(.45+ss(-N.y));
c+=lit*k*(.11+.23*edge)*exp(-.086*r);
if(part==60){
float y=rest.y;
if(material==3){
float grain2=grit(grainUV*(y<9.45?vec2(22.,.78):vec2(.72,34.)));
c*=.73+.25*grain2+.11*grain;
c+=vec3(.109,.031,.012)*ss(grain2-.25);
if(y>2.23&&y<9.09){
float band=abs(abs(y-3.1)-.14);
float knot=abs(abs(y-8.27)-.24);
c=mix(c,vec3(.96,.68,.29)*(grain*.62+.63),1.-smoothstep(.013,.042,min(band,knot)));
}
c*=.51+.49*smoothstep(.04,1.01,abs(y-9.77));
}
if(material==8&&kind==3){
float mark=step(.45,fract(rest.y*9.));
c*=.72+.32*mark;
}
}else if(part==61&&material==2&&kind==1){
float theta=atan(q.y,q.x+1e-6),h=rest.y;
float ox=field(q*1.71+rest.y*.432);
float speck=grit(grainUV*24.);
float band=abs(h-6.09+.12*cos(22.*theta));
float rim=abs(h-9.3-.14*cos(18.*theta));
float wave=1.-smoothstep(.013,.084,min(band,rim));
float ridge=ss(1.-abs(fract(h*3.64)-.5)*5.);
c*=.64+.28*ox+.29*speck;
c+=vec3(.019,.119,.093)*ss(ox-speck+.21);
c+=lit*(.08+.65*k)*wave;
c+=vec3(.25,.122,.061)*(.22*ridge+wave);
}else if(part==63){
if(material==0){
float bone=grit(q*12.8+rest.y*2.17);
float vein=field(grainUV*vec2(17.,1.3));
c*=.62+.36*bone+.34*vein;
c+=vec3(.14,.16,.13)*pow(edge,.54);
}else if(material==1&&rest.y<11.5){
float h=rest.y*2.22;
vec2 bricks=vec2(atan(q.x,q.y)*3.82+floor(h)*.5,h);
vec2 uv=abs(fract(bricks)-.5);
float seam=smoothstep(.382,.47,max(uv.x,uv.y));
float variation=H(dot(floor(bricks),vec2(41.7,37.1)));
c*=.76+.52*variation-.55*seam;
c+=vec3(.109,.118,.133)*smoothstep(.47,.5,uv.y)*grain;
}
}
float wet=1.-smoothstep(wake,2.21,rest.y);
c*=1.-.36*wet;
c+=vec3(.49,.67,.73)*ss(1.-abs(p.y-.23))*.29*rust;
c+=lit*k*wet*(.07+.46*field(p.xz*3.+p.y+phase()));
}
if(material==1||material==2){
c+=vec3(.85,.68,.43)*(.24*edge+.44*shine);
}
if(material==5){
float flame=.91+.08*sin(9.*phase()+rest.y*7.);
c=tint*flame*(.53+1.06*k);
if(part==63&&kind==1)c*=.53+k;
if(part==60||part==64)c*=.82+.14*grain-.137*ss(1.-abs(fract(rest.y*6.)-.5)*7.);
}
if(part<64){
float echo=echoes[clamp(part-60,0,3)];
if(echo>0.){
float glow=exp(-.085*sq(p.y-echo*36.+1.))*smoothstep(0.,.08,echo);
c+=(part==62?vec3(.48,.72,1.):lit)*glow*(.39+.57*edge);
}
}
frag=vec4(colorFog(c,p),1.);
}`,"flotilla.v":`out vec2 st;
out vec4 tint;
flat out int kind;
void main(){
int id=gl_VertexID/6;
float i=float(id),a=phase(),f=H(i+.23),g=H(i+5.04),h=H(i+1.73);
vec3 right=rightVec(),up=cross(right,dir);
vec2 uv=quadID(gl_VertexID);
vec2 size;
vec3 origin;
kind=0;
if(id<160){
int j=id/40,k=id%40;
vec2 pos=outerLights[j];
float lit=beacons[j];
if(tender.y< -5.&&lit==0.){gl_Position=vec4(2.,2.,2.,1.);return;}
float turnAngle=f*TAU+a;
vec2 d=vec2(sin(turnAngle),cos(turnAngle));
float t=fract(time*.1+g);
if(k==0){
float y=j==0?10.8:j==1?7.6:j==2?9.:13.66;
origin=vec3(pos.x,y,pos.y)+normalize(eye-vec3(pos.x,y,pos.y))*2.89;
size=vec2(6.2+2.*sin(a*3.));
tint=vec4(j==0?vec3(1.,.34,.16):j==1?vec3(.15,.97,.8):j==2?vec3(.48,.64,1.):vec3(1.,.644,.15),.085+.32*lit);
}else if(j==0){
kind=1;
vec2 q=pos+d*(2.+t*9.)+vec2(0.,-1.66);
origin=vec3(q.x,1.26+t*26.,q.y);
size=vec2(.158,.32)*(.8+.8*h);
uv=turn(uv,3.*a+g*14.);
tint=vec4(1.,.82,.49,lit*ss(sin(t*PI)*4.));
}else if(j==1){
float az=float(k)*TAU/39.;
float radius=6.86+1.27*sin(4.*a+.74);
origin=vec3(pos.x-1.1,7.85+sin(az)*radius,pos.y+cos(az)*radius);
size=vec2(.45+.117*sin(az*5.+a*3.));
tint=vec4(.41,.98,.84,lit*.94);
}else if(j==2){
vec2 q=pos+d*(4.+7.*g)+vec2(0.,2.);
origin=vec3(q.x,1.+15.*t,q.y);
size=vec2(.2+f*.26);
tint=vec4(.67,.79,1.,.93*lit*sin(PI*t));
}else{
float b=a*2.+.19;
float r=float(k);
vec2 q=pos+r*vec2(cos(b),sin(b));
origin=vec3(q.x,13.72-r*.122,q.y);
size=vec2(1.6+.105*r);
tint=vec4(1.,.73,.32,.147*lit*(1.-r/40.));
}
}else{
int j=id%4;
float t=fract(time*.05+f);
float b=g*TAU+a;
vec2 q=mix(outerLights[j],vec2(0.),.57+t*.3)+(18.+h*30.)*vec2(cos(b),sin(b));
origin=vec3(q.x,10.+t*59.,q.y);
size=vec2(1.,1.22)*(.48+h*.62);
uv=turn(uv,.11*sin(3.*a+b)+.12*g-.06);
tint=vec4(1.,.38+.37*g,.067+.205*g,ss(sin(t*PI)*3.1)*min(min(beacons.x,beacons.y),min(beacons.z,beacons.w)));
kind=2;
}
st=quadID(gl_VertexID);
gl_Position=project(origin+size.x*uv.x*right+size.y*uv.y*up);
}`,"flotilla.f":`in vec2 st;
in vec4 tint;
flat in int kind;
out vec4 frag;
void main(){
float r=dot(st,st);
vec4 c=tint;
if(kind==0){
c.a*=sq(ss(1.-r))*(.7+.3*exp(-36.*r));
}else if(kind==1){
if(abs(st.y)>.8||abs(st.x)>.77)discard;
c.rgb*=1.-.6*float(abs(st.x)<.14&&abs(st.y)<.5);
}else{
vec2 u=abs(st);
float body=max(u.y-.423,u.x-.356+.41*u.y*u.y);
float aa=clamp(fwidth(body)*.52,.018,.192);
float paper=1.-smoothstep(-aa,aa,body);
float flame=exp(-25.*sq(st.y+.211)-19.*u.x*u.x);
float wire=1.-smoothstep(.006,.028+aa,abs(u.x-.18+.14*u.y));
float cap=smoothstep(.309-aa,.358+aa,u.y);
c.a*=max(paper,.62*sq(ss(1.-r)));
c.rgb=mix(c.rgb,vec3(1.,.97,.72),.98*flame+.16*paper);
c.rgb*=1.-paper*(.53*cap+.21*wire);
}
frag=c;
}`},b=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],G=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],q=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],an=(n,t,l)=>b(q(n,1-l),q(t,l)),R=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],O=n=>q(n,1/(Math.hypot(...n)||1));var S=[0,1,0];var fn=[0,0,1],j=2*Math.PI,m=null,N=0;function rn(){let n=new ArrayBuffer(m.buffer.byteLength*2);new Uint8Array(n).set(new Uint8Array(m.buffer)),m=new Float32Array(n,m.byteOffset)}function W(n,t,l,a,e,o){m[N++]=n[0],m[N++]=n[1],m[N++]=n[2],m[N++]=t[0],m[N++]=t[1],m[N++]=t[2],m[N++]=l,m[N++]=a,m[N++]=e,m[N++]=o}function U(n,t,l,a,e=0,o,i,s){N+30>m.length&&rn();let c=o||O(R(G(t,n),G(l,n))),f=(a>>16&255)/255,u=(a>>8&255)/255,r=(a&255)/255;W(n,c,f,u,r,e),W(t,i||c,f,u,r,e),W(l,s||c,f,u,r,e)}function T(n,t,l,a,e,o=0){U(n,t,l,e,o),U(n,l,a,e,o)}function ln(n,t,l,a,e,o){let i=q(G(G(G(q(n,2),t),l),a),.5),s=b(i,t),c=b(s,l),f=b(i,l),u=b(i,a),r=b(s,a),x=b(c,a),p=b(f,a);T(u,r,x,p,e,o),T(s,i,f,c,e,o),T(c,f,p,x,e,o),T(i,s,r,u,e,o),T(r,s,c,x,e,o),T(i,u,p,f,e,o)}function B(n,t,l,a=0,e=0,o=0,i=0){let s=Math.cos(e),c=Math.sin(e),f=Math.cos(o),u=Math.sin(o),r=Math.cos(i),x=Math.sin(i);function p(y,h,v){let d=r*h-x*v,z=x*h+r*v,P=f*y-u*d;return[s*P+c*z,u*y+f*d,s*z-c*P]}ln(n,p(t[0],0,0),p(0,t[1],0),p(0,0,t[2]),l,a)}function un(n){let t=O(R(Math.abs(n[1])>.999?fn:S,n));return[t,R(n,t)]}function Z(n,t,l,a,e,o){let i,s,c;for(let f=0;f<n.length;f++){let u=O(G(n[Math.min(n.length-1,f+1)],n[Math.max(0,f-1)])),r=c?O(R(c,u)):un(u)[0],x=R(u,r);c=x;let p=[],y=[],h=n[f];for(let v=0;v<e;v++){let d=j*v/e,z=b(q(r,Math.cos(d)),q(x,Math.sin(d)));y.push(z),p.push(b(h,q(z,typeof t=="number"?t:t[f])))}for(let v=0;v<e;v++){let d=(v+1)%e;f>0&&(U(i[v],i[d],p[d],l,a,s[v],s[d],y[d]),U(i[v],p[d],p[v],l,a,s[v],y[d],y[v])),o&&v>=1&&d>0&&(f||U(p[0],p[d],p[v],l,a),f===n.length-1&&U(p[0],p[v],p[d],l,a))}i=p,s=y}}function M(n,t,l,a,e=0,o=7,i=l){Z([n,t],[l,i],a,e,o,!0)}function w(n,t,l,a=0,e=5){Z(n,t,l,a,e,!1)}function _(n,t,l,a=0,e=12,o=8){typeof t=="number"&&(t=[t,t,t]);let i,s;for(let c=0;c<=o;c++){let f=j*.5*c/o,u=Math.cos(f),r=Math.sin(f),x=[],p=[];for(let y=0;y<e;y++){let h=j*y/e,v=Math.cos(h)*r,d=Math.sin(h)*r;x.push(b(n,[v*t[0],u*t[1],d*t[2]])),p.push(O([v/t[0],u/t[1],d/t[2]]))}if(c)for(let y=0;y<e;y++){let h=(y+1)%e;c>1&&U(i[y],i[h],x[h],l,a,s[y],s[h],p[h]),c<o&&U(i[y],x[h],x[y],l,a,s[y],p[h],p[y])}i=x,s=p}}var X=7349796,L=2106667,Q=4796971,hn=2642254,g=10580804,k=14727547,$=15324333,H=1382690,D=16562017,J=6737606,nn=14698798,I=[-1,1];function tn(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function pn(n,t,l,a,e=k,o=0){let i=G(n,q(b(t,l),.5)),s=b(i,t),c=b(s,l),f=b(i,l),u=[0,1,a],r=[1,1,a],x=[1,0,a],p=[0,0,a];U(i,s,c,e,o*10+9,u,r,x),U(i,c,f,e,o*10+9,u,x,p)}function vn(n,t=0){let l=[Math.cos(t),0,-Math.sin(t)],a=[-l[2],0,l[0]],e=(f,u,r=0)=>[n[0]+f*l[0]+r*a[0],n[1]+u,n[2]+f*l[2]+r*a[2]],o=(f,u,r,x,p,y,h=Q,v=3,d=0,z=0,P=0)=>B(e(f,u,r),[x,p,y],h,v,t+d,z,P),i=(f,u,r,x,p,y,h,v,d=0)=>{let z=Math.cos(d),P=Math.sin(d);pn(e(f,u,r),q(b(q(l,z),q(S,P)),x),q(G(q(S,z),q(l,P)),p),y,h,v)};return{at:e,slab:o,print:i,plaque:(f,u,r,x,p,y,h=k,v=H,d=1)=>{o(f,u,r,x+.075,p+.065,.084,g,2),o(f,u,r+.047,x,p,.025,v,0),i(f,u,r+.062,x,p,y,h,d)},loop:(f,u,r,x,p,y=g,h=2,v=18)=>{w(Array.from({length:v+1},(d,z)=>e(f+x*Math.cos(z*j/v),u+x*Math.sin(z*j/v),r)),p,y,h,4)},u:l,v:a}}function E(n,t,l,a=2,e=8){w(t.map(([o])=>b(n,[0,o,0])),t.map(o=>o[1]),l,a,e)}function C(n,t,l=D,a=0){let e=a?1.46:1.2;E(n,[[-e*t,t*.62],[-.77*t,.91*t],[0,t],[.77*t,.91*t],[e*t,.62*t]],l,5,9);for(let i of I)M(b(n,[0,i*e*t,0]),b(n,[0,i*(e+.18)*t,0]),t*.69,L,1,8,t*.58),M(b(n,[0,i*(e+.16)*t,0]),b(n,[0,i*(e+.24)*t,0]),t*.39,g,2,7);let o=b(n,[0,-(e+.24)*t,0]);w([o,b(o,[0,-.62*t,0]),b(o,[.06*t,-1.13*t,0])],[.045*t,.1*t,.25*t],X,18,5)}function xn(n,t,l,a,e=.055){let o=O(G(t,n)),i=O(R(o,S)),s=c=>b(an(n,t,c),[0,-4*c*(1-c)*l,0]);w(Array.from({length:17},(c,f)=>s(f/16)),e,9597513,8,6);for(let c=0;c<a;c++){let f=(c+.5)/a,u=s(f),r=e*4.8;if(c%2===1){E(u,[[-e,e*.46],[-r*.44,e*.9],[-r*.63,e*.55],[-r*1.6,e*1.07]],12158537,8,6);continue}let x=(p,y,h=0)=>b(u,b(q(o,r*p),b(q(i,r*h),[0,-r*y,0])));for(let p=0;p<3;p++){let y=p*.26,h=p*.53;T(x(y,h,.01),x(y-.38,h,-.06),x(y-.36,h+.75,.21),x(y+.04,h+.72,.21),p===1?14140316:$,28),p<2&&T(x(y-.36,h+.75,.21),x(y+.04,h+.72,.21),x(y+.26,h+.53),x(y-.12,h+.53),8744276,28)}}}var yn=192;function dn(n,t=0,l=yn,a=null){let e=[];for(let o=t;o<n;o+=l){let i=Math.min(o+l,n),s=1/0,c=1/0,f=1/0,u=-1/0,r=-1/0,x=-1/0;for(let p=o*10;p<i*10;p+=10){if(a&&m[p+9]>=10){[s,c,f,u,r,x]=a;break}s=Math.min(s,m[p]),u=Math.max(u,m[p]),c=Math.min(c,m[p+1]),r=Math.max(r,m[p+1]),f=Math.min(f,m[p+2]),x=Math.max(x,m[p+2])}e.push([s,c,f,u,r,x,i])}return e}function gn(n,t,l=!0){let a=N/10,e=new Uint32Array(m.buffer,m.byteOffset,m.length),o=m.byteOffset/20,i=new Int32Array(4096).fill(-1),s=new Uint8Array(a),c=0;for(let u=0,r=0;u<a;u++,r+=10){let x=n[u]??237,p=e[r]^e[r+1]^e[r+2],y=Math.imul(p,2654435761)>>>20,h=i[y];if(h>=0&&s[h]===x){let v=0;for(;v<10&&e[r+v]===e[h*10+v];)v++;if(v===10){t[u]=o+h;continue}}t[u]=o+c,i[y]=c,s[c]=x;for(let v=0;v<10;v++)e[c*10+v]=e[r+v];c++}let f=new Uint8Array(m.buffer,m.byteOffset,c*20);for(let u=0;u<c;u++){let r=u*10,x=u*20,p=m[r+3],y=m[r+4],h=m[r+5],v=m[r+9],d=l&&v%10===9,z=d?127:127/(Math.sqrt(p*p+y*y+h*h)||1);for(let P=0;P<3;P++)e[u*5+P]=e[r+P],f[x+16+P]=Math.round(m[r+6+P]*255);f[x+12]=Math.round(p*z),f[x+13]=Math.round(y*z),f[x+14]=d?h:Math.round(h*z),f[x+15]=v,f[x+19]=s[u]}return f.byteLength}var mn=[{x:31,z:65,bx:40,bz:86,pitch:.22},{x:72,z:7,bx:94,bz:8,pitch:.25},{x:16,z:-65,bx:20,bz:-87,pitch:.23},{x:-60,z:-19,bx:-81,bz:-27,pitch:.319}];function bn(){m=new Float32Array(204e3*10),N=0;let n=[];function t(o,i,s){let c=N/10;i();let f=N/10-c,u=dn(c+f,c,f)[0];for(let r=0;r<3;r++)u[r]-=s,u[3+r]+=s;n.push([o,c,f,u])}for(let[o,i]of mn.entries()){let s=vn([i.bx,0,i.bz],Math.atan2(i.x-i.bx,i.z-i.bz));t(60+o,()=>[zn,kn,Y,wn][o](s),[1.8,2,5,1][o]),o===2&&t(65,()=>Y(s,!0),5)}t(64,Mn,2.2);let l=new Uint32Array(N/10),a=gn(new Uint8Array(0),l),e=m.buffer.transferToFixedLength?.(a)??m.buffer;return{details:n,vertices:new Uint8Array(e,0,a),indices:l,lamps:new Float32Array(0),counts:[0]}}function Mn(){for(let n=-9;n<=9;n++){let t=n*.221,l=1.49*(1-Math.pow(Math.abs(t)/3,1.88));B([t,.424,0],[.214,.081,l],n%2?7751977:7029550,3);for(let a of I)_([t,.465,a*l*.42],.016,k,2,5,3)}for(let n of I){let t=n>0?10:20;w([-1.97,-1.34,-.6,0,.6,1.34,1.97].map(l=>[l,.622+.58*l*l/9,n*(1-Math.pow(Math.abs(l)/3,1.85))*.903]),.032,k,2),M([-.16,.54,n*.91],[-.16,.75,n*.91],.059,g,2),M([-.16,.82,n*.55],[-.16,.19,n*2.47],.047,Q,t+3,7,.062),B([-.16,.125,n*2.67],[.26,.068,.76],9261612,t+3,0,0,.31*n);for(let l of[2.54,2.86])B([-.16,.124-(l-2.67)*.32,n*l],[.27,.075,.045],k,t+2,0,0,.31*n)}B([-1.04,.516,.18],[.54,.102,.55],9450275,8);for(let n of[-.26,.26])M([1.44,.47,n],[2.58,1.13,0],.033,g,2);for(let n=0;n<4;n++){let t=Array.from({length:21},(l,a)=>[-1.64+(.16+n*.014)*Math.cos(j*a/20),.49+n*.031,-.08+.133*Math.sin(j*a/20)]);w(t,.02,12228712,8,4)}for(let n of I)M([-1.68,.41,n*.46],[-1.68,.84,n*.46],.023,g,2),C([-1.68,.907,n*.46],.097,D)}function zn({at:n,slab:t,loop:l}){for(let o of I){let i=5.46*o;M(n(i,-2),n(i*.91,12.18),.783,11286821,3,14,.566);for(let[s,c,f,u]of[[.9,.91,1.62,H],[1.76,.94,.19,g],[2.1,.84,.15,k],[9.2,.76,.34,g],[11.1,.83,.24,L],[11.61,1.07,.42,X]])M(n(i*(1-.007*s),s-f*.5),n(i*(1-.007*s),s+f*.5),c,u,2,12);for(let s of[2.42,4.3,5.8,7.3]){let c=i*(1-.007*s);t(c,s,.742,.26,.28,.08,g,2,0,.7854),t(c,s,.792,.135,.135,.03,H,1,0,.7854)}for(let s of[-.456,.456]){w([n(i*.95,7.32,s),n(i*.79,8.83,s),n(i*.471,9.54,s)],.113,H,1,6),M(n(i*.962,8.39,s),n(i*.683,9.56,s),.109,g,2,6);for(let c of[.78,.92,1,1.08,1.22])_(n(i*c,9.83,s),.102,k,2,6,4)}for(let s of[-1,1]){let c=i*.93+.52*s;t(c,11.89,0,.256,.74,1.16,g,2),t(c,11.93,.63,.16,.314,.15,H,1)}for(let s of I)M(n(i,-2,s*2.43),n(i,3.15,s*2.43),.383,11286821,3),M(n(i,2.94,s*2.43),n(i,3.26,s*2.43),.473,k,2),t(i,2.56,s*1.62,.431,.44,3.4,11286821);w([n(o*7.88,9.63),n(o*7.81,8.35),n(o*7.86,7.97)],.048,g,2),C(n(o*7.86,7.01),.68,16736300,1);for(let s=0;s<4;s++){let c=i+o*(3.86+2.3*s),f=2.59+s*.82;M(n(c,-2,-s*1.56),n(c,f,-s*1.56),.317,L,1,7,.24),C(n(c,f+.7,-s*1.56),.36,D,1),s&&w([n(c,f,-s*1.56),n(c-1.15*o,f-1.36,-s*1.56+.78),n(c-2.3*o,f-.82,1.56-s*1.56)],.052,g,2)}}t(0,9.86,0,16.52,.78,.65,11286821),t(0,10.05,0,16.8,.146,.763,g,2),t(0,11,0,1.15,2.8,.55,11286821),t(0,11,.461,1.69,2.42,.212,g,2),t(0,11,.614,1.49,2.22,.135,H,1),l(0,11,.704,.55,.064,k,5),l(0,11,.708,.374,.03,k,2);for(let o of I){w([n(-.64,11,.766),n(0,11+.27*o,.786),n(.64,11,.766)],.039,k,2,5);for(let i=1;i<=6;i++){let s=o*(1.22+.563*i);t(s,9.67,.371,.114,.114,.096,k,2,0,.7854)}}_(n(0,11,.78),.145,D,5,9,6);for(let o=-12;o<12;o++){let i=(o+.5)*.784,s=12.22+1.53*Math.pow(i/9.4,4),c=Math.atan(6.12*i*i*i/Math.pow(9.4,4));t(i,s,0,.97,.788,1.19,11286821,3,0,c),t(i,s+.53,0,1,.49,1.54,H,1,0,c),t(i,s+.293,0,1,.1,1.61,g,2,0,c)}xn(n(-4.84,9.72,.46),n(4.84,9.72,.46),2.1,13,.118);let e=tn(41);for(let o=0;o<35;o++){let i=(e()-.5)*9.1,s=1.52+e()*4.86,c=-2+e()*3;t(i,s,c,.24,.75,.04,e()<.33?nn:$,38,e()*3,e()*.42)}}function kn({at:n,slab:t,loop:l}){for(let a of I){let e=a*5.34;M(n(e,-3),n(e,12.07),.763,hn,2,10,.468);for(let o of[-2,2])M(n(e*1.34,-2,o),n(e,9),.39,L,1,6,.18),M(n(e*1.31,1,o),n(e*1.31,1.45,o),.42,g,2);for(let o of[2,3,9,10,11.76,12.6])M(n(e,o),n(e,o+.246),.96,g,2,10,.817);for(let o of[2.34,3.46,8.67,10.31])M(n(e,o-.053),n(e,o+.053),o>8?.568:.757,k,2,12);M(n(e,11.9),n(e,16.21),.67,L,2,8,.04),_(n(e,15.81),.302,J,5),w([n(e,10.34),n(.76*e,12.64),n(0,14.17)],.286,g,2);for(let o=0;o<5;o++){let i=-.48+.244*o;w([n(e,12.67,0),n(e+a*(1+o),10.41+Math.sin(i)*2,1),n(e+a*(3+o*1.33),10-o*1.02,-1)],.08,g,1),C(n(e+a*(3+o*1.33),9.35-o*1.02,-1),.34,J)}}t(0,12.09,0,12,.55,.82,H,1),t(0,12.42,0,12.5,.15,.93,g,2);for(let a=0;a<3;a++)l(0,8.05,-2.23-a*.21,4.05+a*.24,.076,a===1?J:g,a===1?5:2,44);for(let a=0;a<48;a++){let e=j*a/48;t(4.35*Math.cos(e),8.05+4.35*Math.sin(e),-2.13,a%4===0?.65:.241,a%4===0?.137:.072,.13,a%4===0?k:g,2,0,e)}E(n(0,0),[[5.19,3.49],[5.62,3.54],[6.38,2.76],[8.67,2.47],[9.5,2.21],[10.24,1.3],[10.44,.64],[11.16,.37]],3629656,12,24);for(let[a,e]of[[5.16,3.5],[5.69,3.51],[6.41,2.8],[7.34,2.72],[8.8,2.49],[10.33,1.29]])M(n(0,a-.08),n(0,a+.08),e,g,12,24);for(let a=0;a<18;a++){let e=j*a/18,o=(i,s)=>n(Math.cos(e)*s,i,Math.sin(e)*s);M(o(6.62,2.65),o(8.76,2.44),.068,g,12),_(o(8.12,2.55),.192,k,12,6,4),_(o(6.88,2.73),.115,J,15,6,4)}l(0,11.1,0,.86,.279,g,12),M(n(0,7),n(0,4.5),.12,L,12),_(n(0,4.53),.63,g,12),w([n(0,4.6),n(0,3),n(0,2.3)],[.17,.15,.44],nn,18,8)}function Y({at:n},t=!1){let l=tn(152);function a(e,o,i,s,c){let f=c===1?28:14,u=(h,v,d)=>n(e+s*d*Math.cos(j*h),o+v*s,i+s*d*Math.sin(j*h)),r=(h,v)=>{let d=v*1.86;return u(h,.76*Math.cos(d)+.04*Math.sin(j*7*h)*v*v,Math.sin(d))},x=n(e,o,i),p=h=>O([h[0]-x[0],1.73*(h[1]-o),h[2]-x[2]]);function y(h,v,d){U(h,v,d,11725565,c*10+7,p(h),p(v),p(d))}for(let h=0;h<f;h++){let v=h/f,d=(h+1)/f,z=c*10;if(t){for(let A=0;A<9;A++){let V=A/9,F=(A+1)/9;y(r(v,V),r(d,F),r(v,F)),A>0&&y(r(v,V),r(d,V),r(d,F))}continue}if(h%2===1)continue;let P=Array.from({length:10},(A,V)=>r(v,V/9));w(P,.006*s,11914476,z+2,4),_(r(v,.97),.049*s,10811116,z+5,6,4);let en=.86+1.47*l(),K=Array.from({length:14},(A,V)=>{let F=V/13;return u(v+.036*Math.sin(9*F+h)*F,-.2-en*F,(.95-.4*F)*(.93+.06*Math.cos(16*F+h)))});if(w(K,K.map((A,V)=>(.033-.0019*V)*s),h%3===0?10215405:9599406,z+(h%3===0?5:2),4),h%4===0)for(let A=1;A<12;A+=3)_(K[A],s*(.062-.0027*A),10418903,z+5,5,3)}if(!t){_(x,[s*.48,s*.345,s*.48],13957606,c*10+6,14,8);for(let h=0;h<6;h++){let v=Array.from({length:12},(d,z)=>u(h/6+z*.014,-.12-z*.116,.37+.08*Math.cos(z*1.5)));w(v,v.map((d,z)=>s*(.124-.01*z)),h%2?12483482:8360893,c*10+8,5)}}}a(0,9,0,4.17,1),a(-6.32,5.02,1,1.81,2),a(6.78,6.18,1.2,2.13,3),a(-8.03,11.84,-.92,1.12,4),a(9.63,3.54,2.2,1.17,5)}function wn({at:n,slab:t,loop:l}){E(n(0,0),[[-1,3.87],[2.42,3.71],[2.84,3.3],[3.06,3.3],[3.18,2.6],[10.88,1.49],[11.6,2.47],[12.09,2.55],[12.17,1.56],[15.12,1.56],[15.18,2.35],[15.64,1.95],[17.34,.263]],2504764,1,18);let a=(e,o,i,s,c=2)=>M(n(0,e),n(0,e+o),i,s,c,18);for(let[e,o]of[[.72,3.94],[2.37,3.85],[2.86,3.48],[3.08,3.46]])a(e,.155,o,g);t(0,1.31,3.78,1.33,1.98,.184,g,2);for(let e of I){t(e*.286,1.31,3.879,.55,1.79,.069,X,3);for(let o of[.69,1.08,2.02])t(e*.412,o,3.947,.3,.094,.11,k,2);for(let o=0;o<4;o++){let i=e*(1.26+o*.56),s=Math.sqrt(3.812**2-i*i),c=n(i,1.73,s);t(i,1.63,s,.35,.624,.122,L,1,Math.atan2(i,s)),M(c,b(c,[0,.158,0]),.118,D,5)}w([n(e*.62,2.27,3.878),n(e*.411,2.535,3.678),n(0,2.62,3.67)],.065,k,2);for(let o of[1,2,3])t(e*.59,2.96,o*.62+1.36,.162,.162,.168,g,2)}l(0,1.53,3.938,.315,.074,g,2),M(n(0,1.53,3.92),n(0,1.53,3.953),.265,D,5,14);for(let e of I)t(e*.088,1.54,3.977,.05,.527,.07,L,1);for(let e=0;e<4;e++)t(0,.61-.14*e,4.06+.29*e,1.85,.186,.361,L,1);for(let e=0;e<5;e++){let o=3.51+e*1.44,i=2.62-.205*e;a(o,.43,i,e%2?9187879:g),a(o+.43,.1,i+.03,k);for(let s=0;s<8;s++){let c=j*s/8,f=i-.093,u=Math.sin(c),r=Math.cos(c);t(f*u,o+.88,f*r,.52,.663,.155,L,1,c),(e+s)%3!==1&&t((f+.077)*u,o+.88,(f+.077)*r,.323,.467,.126,D,5,c),t((f+.157)*u,o+.88,(f+.157)*r,.042,.527,.078,g,2,c),t((f+.112)*u,o+.544,(f+.112)*r,.629,.073,.236,g,2,c)}}for(let e=0;e<16;e++){let o=e*j/16,i=(e+1)*j/16,s=(c,f,u)=>n(u*Math.cos(c),f,u*Math.sin(c));M(s(o,12.03,2.46),s(o,12.99,2.46),.038,k,2);for(let c of[12.48,12.98])M(s(o,c,2.46),s(i,c,2.46),.038,g,2);M(s(o,12.19,1.63),s(o,15.22,1.63),.071,g,2),T(s(o,12.41,1.58),s(o,15,1.58),s(i,15,1.58),s(i,12.41,1.58),D,15),e%2===0&&M(s(o,10.02,1.58),s(o,11.93,2.58),.071,g,2)}for(let e of[11.84,12.08,15.23])a(e,.17,2.59,g);a(17.01,2.7,.068,g),_(n(0,17.93),.28,D,5);for(let e of I)for(let o=0;o<6;o++){let i=3.23+o*1.66,s=6-o*.38,c=Array.from({length:15},(f,u)=>{let r=u*.107;return n(e*(i+Math.sin(r)*s*.58),11.53-o*1.1-(1-Math.cos(r))*(14-o*1.1),-2.2+1.1*o)});if(w(c,c.map((f,u)=>.054+u*.04),11444094,0,7),o%2===0){let f=c[3];M(f,b(f,[0,-1.42,0]),.043,g,2),C(b(f,[0,-1.83,0]),.345)}}}self.onmessage=({data:n})=>{if(n!==on)throw new Error("Journey mismatch");self.postMessage({sources:cn});let t=sn();self.postMessage(t,[t.vertices.buffer,t.indices.buffer,t.lamps.buffer]),self.close()};})();
