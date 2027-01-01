"use strict";(()=>{var i1="seventh-car",f1=d1,a1={"coach.v":`layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 color;
layout(location=3) in float code;
uniform float slide;
uniform vec4 school[17];
out vec3 p,n,tint,rest;
flat out int material,kind;
void main(){
material=int(mod(code,10.)+.5);
kind=int(code*.1);
vec3 P=position,N=normal;
float a=phase();
tint=color;
rest=P;
if(part==40){
if(kind==1){
P.z-=archive.w*.36;
P.y+=archive.w*.31;
}else if(kind==4){
vec2 pivot=vec2(0.,2.47);
P.xy=pivot+turn(P.xy-pivot,-a);
N.xy=turn(N.xy,-a);
}
}else if(part==41){
float k=float(kind),swim=a*(kind%3==0?3.:2.)+k*2.39996;
float feed=archive.z,ang=atan(.219*sin(swim),cos(swim));
P.x+=.028*sin(14.*a+k+P.z*8.)*smoothstep(-.03,.21,P.z);
if(inkNib.z>=0.){
vec4 q=school[clamp(kind-1,0,16)];
P.yz=turn(P.yz,q.z);
N.yz=turn(N.yz,q.z);
P+=q.wyx;
tint=mix(tint,glassInk(inkNib.w),.46*ss(1.-length(q.xy-inkNib.xy)));
}else{
P.xz=turn(P.xz,ang);
N.xz=turn(N.xz,ang);
P+=vec3(mix(2.226,2.105,feed)-.168*cos(swim),
1.61+mix(.472,.36,feed)*sin(k*7.27)+.092*sin(4.*a+k),
-mix(1.128,.51,feed)*sin(swim));
}
}else if(part==42||part==43){
P.z+=slide;
if(part==43){
float q=position.z*.27;
float w=1.-smoothstep(-2.1,3.4,P.y);
P.y+=.34*sin(2.*a+q)+.097*cos(4.*a+position.x);
P.z+=.28*sin(a+q)+.43*w*sin(3.*a+.96*P.y+q);
P.x+=.46*w*cos(3.*a+.83*P.y+q);
}else if(kind==3||kind==4){
vec2 pivot=vec2(1.69,-27.+slide);
float r=kind==3?a:-2.*a;
P.yz=pivot+turn(P.yz-pivot,r);
N.yz=turn(N.yz,r);
}else if(kind==5){
P.y+=.43*sin(2.*a+P.x);
}else if(kind==6){
P.y+=.37*sin(3.*a+position.x);
P.z+=.43*cos(2.*a+position.x);
}
}
p=P;n=N;
gl_Position=project(P);
}`,"coach.f":`in vec3 p,n,tint,rest;
flat in int material,kind;
out vec4 frag;
float ripple(vec2 st){
float f=phase();
float w=sin(dot(st,vec2(.94,.632))+f*2.)+.47*cos(dot(st,vec2(-1.62,.482))-f*3.);
return sq(.48+.31*sin(1.5*st.y+w*2.7+f)+.21*cos(1.03*st.x+2.6*w-2.*f));
}
vec3 runner(vec2 q,float grain){
float x=abs(q.x),z=abs(fract(q.y*1.65+.5)-.5),r=abs(fract(q.y*.825)-.5);
vec2 d=abs(vec2(x,r*1.215));
float star=min(max(d.x,d.y),.7071*(d.x+d.y));
float width=max(.55*(fwidth(q.x)+fwidth(q.y)),.004);
vec3 c=mix(tint,vec3(.144,.084,.111),step(.731,x));
float braid=abs(abs(x-.842)+.21*z-.073);
float lozenge=abs(.66-x)-.06+.456*z;
float w=min(min(abs(x-.766),abs(x-.921)),min(braid,max(lozenge,0.)));
w=min(w,min(abs(star-.261),abs(star-.293)));
float stitch=1.-smoothstep(.008,.013+width,w);
float goldThread=abs(abs(star-.158)-.014);
float thread=1.-smoothstep(.003,.006+width,min(goldThread,min(abs(x-.712),abs(x-.939))));
c=mix(c,vec3(.689,.352,.196),thread*(1.-smoothstep(.012,.048,width)));
c=mix(c,vec3(.849,.586,.299),stitch*(1.-smoothstep(.019,.083,width)));
c*=.879+.193*grain;
return c;
}
float shade(vec2 d,vec2 box){
vec2 edge=max(vec2(0.),abs(d)-box);
return 1./(1.+21.*dot(edge,edge));
}
void main(){
if(part<=41&&inPortraitForeground(p))discard;
if(part==40&&rail.y<.5&&p.y>.006&&abs(p.x)>2.57&&
(abs(eye.x)>2.62&&p.x*eye.x>0.)&&
dot(p.xz-hero.xz,normalize(eye.xz-hero.xz))>.28)discard;
vec3 V=normalize(eye-p),N=normalize(n);
if(dot(N,V)<0.)N=-N;
float rim=sq(1.-ss(dot(N,V)));
vec3 cool=vec3(.41,.84,1.),gold=vec3(1.,.646,.319);
float dist=distance(eye,p),ph=phase();
if(part==43){
float wave=.5+.5*sin(4.*ph+rest.y*2.83);
float a=material==6?.128+rim*.531:material==7?.316+rim*.28:material==8?.24:.588;
vec3 c=tint*(.77+.88*rim+.31*wave);
c+=.42*rim*cool;
float sparks=grit((rest.zy+.24*rest.x)*21.);
c+=cool*.79*smoothstep(.76,.99,sparks);
float radiance=smoothstep(.51,1.,sin(2.*ph-3.06*rest.y+rest.z*.46));
c+=.26*radiance;
if(material==6)a+=.22*smoothstep(.75,.98,sparks)+.089*radiance;
c+=vec3(.38,.14,.098)*(material==8?1.:.09);
frag=vec4(c,a*(1.-smoothstep(19.,37.,dist)));
return;
}
if(part==42){
float depth=smoothstep(-6.,9.,p.y);
float caustic=ripple(rest.zy*.78);
vec3 bloom=vec3(.019,.298,.371);
vec3 c=tint*(.364+.42*ss(dot(N,normalize(vec3(-.38,.84,.29))))+.64*caustic);
c+=bloom*(.08+.16*rim);
if(material==5){
float light=kind==2?.12+.88*archive.w:1.;
c+=tint*(1.105-.57*smoothstep(9.,36.,dist))*light;
}else if(material==2)c+=tint*(.33+.63*rim);
float haze=smoothstep(7.,46.,dist);
c=mix(c,vec3(.04,.311,.386)*(.331+.95*depth),haze*.85);
c*=.78+.124*grit(rest.zy*4.)+.19*field(rest.zy*1.59);
float ray=smoothstep(.53,.98,field(vec2(.62*(rest.z-.36*p.y)+.28*cos(ph),3.)));
c+=ray*bloom*.41*depth;
c*=.52+.62*depth;
frag=vec4(c,1.);
return;
}
if(part==44){
float edge=smoothstep(1.05,1.59,abs(p.z));
float glaze=smoothstep(.82,.98,cos(p.z*3.21+p.y*1.45));
vec3 reflection=mix(vec3(.033,.528,.551),tint,glaze);
float alpha=.054+.093*glaze+.19*edge+.27*rim;
if(inkNib.z>=0.){
float d=length(inkNib.xy-p.zy);
float r=exp(-14.*sq(d));
reflection=mix(reflection,glassInk(inkNib.w),r);
alpha+=.312*r;
}
frag=vec4(reflection,alpha);
return;
}
if(part==41){
vec3 c=tint;
if(material>0){
c*=.78+.23*N.y+.24*archive.z;
float fold=abs(rest.z-.065*sign(rest.y)+.62*abs(rest.y)+1.07*abs(rest.x));
c*=.78+.23*grit(467.*rest.yz)+.14*rim;
c+=vec3(.17,.14,.129)*(1.-smoothstep(.001,.008,fold));
if(inkNib.z>=0.)c+=glassInk(inkNib.w)*.57*exp(-8.*sq(distance(p.zy,inkNib.xy)));
}
frag=vec4(c,1.);return;
}
vec3 lamp=vec3(-p.x,3.46-p.y,1.875-mod(p.z,3.75));
vec3 L=normalize(lamp);
vec3 side=vec3(sign(p.x)*(3.18-abs(p.x)),2.18-p.y,1.51);
float front=ss(dot(L,N)),ambient=.46+.14*N.y;
float window=ss(dot(N,normalize(side)));
float gleam=pow(ss(dot(reflect(-V,N),L)),24.);
float lampLight=1./(1.+.24*dot(lamp,lamp));
float stripes=.19+.81*ripple(vec2(p.z+.37*p.x,p.y+p.x*.69)*1.01);
float caustic=stripes*window*smoothstep(.1,1.7,abs(p.x));
vec3 warmth=gold*(.34+lampLight*(.489+.95*front));
vec3 light=vec3(.251,.315,.374)*(ambient+.5)+warmth*.793+cool*(.121*window+.48*caustic);
vec3 c=tint;
vec2 uv=rest.xz+vec2(rest.y*.82,rest.y*.384);
float grain=grit(uv*59.);
if(material==4)c=runner(p.xz,grain);
else if(material==1)c*=.72+.11*grain+.31*field(uv*vec2(10.,1.2));
else if(material==3)c*=.71+.31*grain+.62*rim;
c*=light;
if(material==2){
float glint=.5+.5*sin(dot(N,V)*9.21+.73*p.y+dot(V,vec3(1.3,5.7,2.1)));
c*=.645+.458*glint+.117*grain;
c+=gold*(.76*gleam+.29*rim+sq(sq(glint))*.128)+cool*.28*caustic;
}
else c+=gold*.16*gleam;
if(material==5)c=tint*(1.25-.29*rim)+gold*.3;
if(kind==3)c*=.738+.24*ss(N.y+.328)+.158*grain;
if(kind==2)c=mix(c,vec3(.25,1.,.841),archive.w);
if(material==6){
c=tint*(.56+.34*p.y+.47*stripes)+vec3(.032,.16,.145)*archive.z;
if(inkNib.z>=0.){
float shade=ss(1.-abs(p.y-1.74));
c*=.22+.49*shade+.23*ripple(p.zy*3.4);
c+=cool*.066+.23*glassInk(inkNib.w)*exp(-1.87*sq(distance(p.zy,inkNib.xy)));
}
}
float d=distance(vec3(2.,1.5,0.),p);
c+=vec3(.012,.44,.412)*(.23+archive.z*.38)/(1.+.99*d*d);
if(p.y<.027){
vec2 q=vec2(abs(p.x),p.z);
float occlusion=max(shade(q-vec2(2.15,7.5),vec2(.841,1.644)),shade(q-vec2(2.46,-7.41),vec2(.434,.498)));
occlusion=max(occlusion,shade(q-vec2(2.487,0.),vec2(p.x>0.?.69:.371,1.566)));
occlusion=max(occlusion,shade(q-vec2(0.,-10.19),vec2(2.059,.57)));
c*=1.-.64*occlusion;
vec2 foot=p.xz-hero.xz,cat=p.xz-companion.xz;
float shadow=.67*exp(-6.2*dot(foot,foot))+.31*exp(-26.*dot(foot,foot));
if(companion.y> -1.)shadow+=.72*exp(-12.6*dot(cat,cat));
if(rail.y<.5&&run.w<.5)c*=max(.128,1.-shadow);
c*=.62+.38*(1.-smoothstep(1.02,2.7,abs(p.x)));
c+=cool*(.055+.09*stripes)*sq(smoothstep(-.6,.3,cos(1.676*p.z+.32*p.x)))*
smoothstep(.75,1.5,abs(p.x))*(1.-occlusion);
}else{
c*=.48+.52*smoothstep(0.,.47,p.y);
c+=.062*cool*rim;
}
vec3 stray=vec3(1.653-abs(p.x),1.51-p.y,-9.983-p.z);
c+=gold*.324/(1.+dot(stray,stray)*2.3);
float dust=grit((p.zy+vec2(.24,.1)*p.x)*204.);
c*=.958+.074*dust;
c=mix(c,vec3(.033,.119,.123),.43*smoothstep(4.18,23.,dist));
frag=vec4(c,1.);
}`,"deep.v":`out vec2 uv;
void main(){uv=quadID(gl_VertexID);gl_Position=vec4(uv,1.,1.);}`,"deep.f":`in vec2 uv;
out vec4 frag;
void main(){
vec3 R=rightVec();
vec3 d=normalize(dir+proj.x*(uv.x*proj.y*R+uv.y*cross(R,dir)));
float f=phase(),z=d.z+.21*d.x;
float h=smoothstep(-.53,.65,d.y);
vec3 c=mix(vec3(.004,.046,.075),vec3(.098,.56,.596),h);
float theta=atan(d.z,abs(d.x)+.001);
float track=theta/TAU-rail.x/72.+eye.z*.00212;
for(int j=0;j<2;j++){
float layer=float(j),col=track*(49.+29.*layer)+12.*layer;
float center=H(mod(floor(col),49.+29.*layer));
float roof=.27*center-.184*layer-.11-.23*abs(fract(col)-.5);
float shade=1.-smoothstep(roof,roof+.021,d.y);
c*=1.-shade*(.266+layer*.132);
}
float p=z+d.y*.389+.016*cos(f*2.);
float shafts=field(vec2(p*14.,.94*sin(f)))+.61*field(vec2(p*41.,9.+.55*cos(f)));
float fog=field(vec2(p*4.1,d.y*2.76+.23*sin(f)));
c+=vec3(.155,.39,.391)*(pow(shafts*.63,3.)*.88+.31*fog)*h;
float light=pow(ss(dot(d,normalize(vec3(sign(d.x)*.69,.81,-.52)))),7.);
c+=vec3(.214,.295,.227)*light;
frag=vec4(c,1.);
}`,"plankton.v":`uniform vec4 trace[32];
out vec2 st;
flat out float ink;
out float opacity;
flat out int kind;
void main(){
int id=gl_VertexID/6;
ink=0.;
float j=float(id),f=phase();
float a=H(.62+j),b=H(8.31-j),c=H(5.13+j);
vec3 R=rightVec(),U=cross(R,dir);
vec3 P;
float size;
if(id<142){
kind=0;
P=vec3((id%2==0?-1.:1.)*(4.213+8.12*a),
14.*fract(b+time*.05)-5.5,mod(36.*c+rail.x*2.,36.)-18.);
size=.016+.061*b*b;
opacity=(.46+.381*a)*(1.-smoothstep(12.,18.,abs(P.z)));
}else if(id<186){
kind=1;
P=vec3(-2.54+5.06*c,2.83*fract(b+time*.05)+.238,21.*a-10.);
P.x+=.14*cos(f*2.+a);
size=.006+.011*c;
opacity=.34*ss(1.2-length(P-eye)/6.);
}else if(id<214){
kind=2;
P=vec3(2.043+.24*b,1.+1.421*fract(time*.25+c),.88*sin(f*2.+j*2.12)*a);
size=.011+.034*b;
opacity=max(archive.z,step(0.,inkNib.z))*.662*smoothstep(1.,1.14,P.y)*(1.-smoothstep(2.12,2.44,P.y));
}else{
bool nib=id==246;
kind=nib?4:3;
vec4 mark=nib?vec4(inkNib.xy,1.,inkNib.w):trace[clamp(id-214,0,31)];
P=vec3(1.818,mark.y,mark.x);
size=nib?.142:.092;
ink=mark.w;
opacity=nib?1.:.73*mark.z;
}
st=quadID(gl_VertexID);
gl_Position=project(P+size*(st.x*R+st.y*U));
if(inkNib.z<0.&&kind!=0&&rail.y<.5&&dot(P.xz-hero.xz,normalize(eye.xz-hero.xz))>1.)gl_Position=vec4(2.,2.,2.,1.);
}`,"plankton.f":`in vec2 st;
flat in float ink;
in float opacity;
flat in int kind;
out vec4 frag;
void main(){
float r=length(st);
if(kind>2){
float fall=ss(1.-r),a=fall*fall;
vec3 c=glassInk(ink);
if(kind==4){
vec2 d=abs(st);
float arms=ss(1.-22.*min(d.x,d.y))*fall;
float ring=1.-smoothstep(.02,.09,abs(r-.53));
a=ss(a+.75*ring+arms);
c=mix(c,vec3(1.,.96,.79),ss(arms+fall*fall));
}
frag=vec4(c,a*opacity);
return;
}
float v=kind==1?1.-r:.24+.61*smoothstep(.38,.82,r)+.25*smoothstep(.41,.81,st.y);
frag=vec4(kind==1?vec3(1.,.71,.28):vec3(.63,1.,.94),v*opacity*(1.-smoothstep(.81,1.,r)));
}`},V=(r,a)=>[r[0]+a[0],r[1]+a[1],r[2]+a[2]],S=(r,a)=>[r[0]-a[0],r[1]-a[1],r[2]-a[2]],H=(r,a)=>[r[0]*a,r[1]*a,r[2]*a],J=(r,a,w)=>V(H(r,1-w),H(a,w)),X=(r,a)=>[r[1]*a[2]-r[2]*a[1],r[2]*a[0]-r[0]*a[2],r[0]*a[1]-r[1]*a[0]],E=r=>H(r,1/(Math.hypot(...r)||1));var l1=[0,1,0];var r1=[0,0,1],L=2*Math.PI,U=null,C=0;function h1(){let r=new ArrayBuffer(U.buffer.byteLength*2);new Uint8Array(r).set(new Uint8Array(U.buffer)),U=new Float32Array(r,U.byteOffset)}function W(r,a,w,z,M,k){U[C++]=r[0],U[C++]=r[1],U[C++]=r[2],U[C++]=a[0],U[C++]=a[1],U[C++]=a[2],U[C++]=w,U[C++]=z,U[C++]=M,U[C++]=k}function R(r,a,w,z,M=0,k,N,g){C+30>U.length&&h1();let b=k||E(X(S(a,r),S(w,r))),P=(z>>16&255)/255,d=(z>>8&255)/255,e=(z&255)/255;W(r,b,P,d,e,M),W(a,N||b,P,d,e,M),W(w,g||b,P,d,e,M)}function O(r,a,w,z,M,k=0){R(r,a,w,M,k),R(r,w,z,M,k)}function o1(r,a,w,z,M,k){let N=H(S(S(S(H(r,2),a),w),z),.5),g=V(N,a),b=V(g,w),P=V(N,w),d=V(N,z),e=V(g,z),c=V(b,z),o=V(P,z);O(d,e,c,o,M,k),O(g,N,P,b,M,k),O(b,P,o,c,M,k),O(N,g,e,d,M,k),O(e,g,b,c,M,k),O(N,d,o,P,M,k)}function h(r,a,w,z=0,M=0,k=0,N=0){let g=Math.cos(M),b=Math.sin(M),P=Math.cos(k),d=Math.sin(k),e=Math.cos(N),c=Math.sin(N);function o(i,p,u){let x=e*p-c*u,v=c*p+e*u,l=P*i-d*x;return[g*l+b*v,d*i+P*x,g*v-b*l]}o1(r,o(a[0],0,0),o(0,a[1],0),o(0,0,a[2]),w,z)}function e1(r){let a=E(X(Math.abs(r[1])>.999?r1:l1,r));return[a,X(r,a)]}function T(r,a,w,z,M=0,k=w){let N=S(a,r),[g,b]=e1(E(N));o1(J(r,a,.5),N,H(g,w),H(b,k),z,M)}function Y(r,a,w,z,M,k){let N,g,b;for(let P=0;P<r.length;P++){let d=E(S(r[Math.min(r.length-1,P+1)],r[Math.max(0,P-1)])),e=b?E(X(b,d)):e1(d)[0],c=X(d,e);b=c;let o=[],i=[],p=r[P];for(let u=0;u<M;u++){let x=L*u/M,v=V(H(e,Math.cos(x)),H(c,Math.sin(x)));i.push(v),o.push(V(p,H(v,typeof a=="number"?a:a[P])))}for(let u=0;u<M;u++){let x=(u+1)%M;P>0&&(R(N[u],N[x],o[x],w,z,g[u],g[x],i[x]),R(N[u],o[x],o[u],w,z,g[u],i[x],i[u])),k&&u>=1&&x>0&&(P||R(o[0],o[x],o[u],w,z),P===r.length-1&&R(o[0],o[u],o[x],w,z))}N=o,g=i}}function A(r,a,w,z,M=0,k=7,N=w){Y([r,a],[w,N],z,M,k,!0)}function F(r,a,w,z=0,M=5){Y(r,a,w,z,M,!1)}function D(r,a,w,z=0,M=12,k=8){typeof a=="number"&&(a=[a,a,a]);let N,g;for(let b=0;b<=k;b++){let P=L*.5*b/k,d=Math.cos(P),e=Math.sin(P),c=[],o=[];for(let i=0;i<M;i++){let p=L*i/M,u=Math.cos(p)*e,x=Math.sin(p)*e;c.push(V(r,[u*a[0],d*a[1],x*a[2]])),o.push(E([u/a[0],d/a[1],x/a[2]]))}if(b)for(let i=0;i<M;i++){let p=(i+1)%M;b>1&&R(N[i],N[p],c[p],w,z,g[i],g[p],o[p]),b<k&&R(N[i],c[p],c[i],w,z,g[i],o[p],o[i])}N=c,g=o}}var p1=192;function x1(r,a=0,w=p1,z=null){let M=[];for(let k=a;k<r;k+=w){let N=Math.min(k+w,r),g=1/0,b=1/0,P=1/0,d=-1/0,e=-1/0,c=-1/0;for(let o=k*10;o<N*10;o+=10){if(z&&U[o+9]>=10){[g,b,P,d,e,c]=z;break}g=Math.min(g,U[o]),d=Math.max(d,U[o]),b=Math.min(b,U[o+1]),e=Math.max(e,U[o+1]),P=Math.min(P,U[o+2]),c=Math.max(c,U[o+2])}M.push([g,b,P,d,e,c,N])}return M}function u1(r,a,w=!0){let z=C/10,M=new Uint32Array(U.buffer,U.byteOffset,U.length),k=U.byteOffset/20,N=new Int32Array(4096).fill(-1),g=new Uint8Array(z),b=0;for(let d=0,e=0;d<z;d++,e+=10){let c=r[d]??237,o=M[e]^M[e+1]^M[e+2],i=Math.imul(o,2654435761)>>>20,p=N[i];if(p>=0&&g[p]===c){let u=0;for(;u<10&&M[e+u]===M[p*10+u];)u++;if(u===10){a[d]=k+p;continue}}a[d]=k+b,N[i]=b,g[b]=c;for(let u=0;u<10;u++)M[b*10+u]=M[e+u];b++}let P=new Uint8Array(U.buffer,U.byteOffset,b*20);for(let d=0;d<b;d++){let e=d*10,c=d*20,o=U[e+3],i=U[e+4],p=U[e+5],u=U[e+9],x=w&&u%10===9,v=x?127:127/(Math.sqrt(o*o+i*i+p*p)||1);for(let l=0;l<3;l++)M[d*5+l]=M[e+l],P[c+16+l]=Math.round(U[e+6+l]*255);P[c+12]=Math.round(o*v),P[c+13]=Math.round(i*v),P[c+14]=x?p:Math.round(p*v),P[c+15]=u,P[c+19]=g[d]}return P.byteLength}function d1(){let r=[],a=[];U=new Float32Array(274e3*10),C=0;function w(t,n,s=0,f=null){let m=C/10;n();let y=C/10,q=x1(y,m,y-m)[0];for(let j=0;j<3;j++)q[j]-=s,q[3+j]+=s;r.push([t,m,y-m,q,f])}function z(t,n,s,f){for(let m=0;m<6;m++)a.push(t,n,s,f)}let M=715703,k=()=>(M=Math.imul(M,1664525)+1013904223>>>0)/4294967296,N=1517612,g=6305059,b=3218204,P=1918019,d=11631160,e=14987366;function c(t,n,s,f,m,y=2,q=14){let j=[];for(let _=0;_<=q;_++)j.push([t+Math.cos(L*_/q)*f,n+Math.sin(L*_/q)*f,s]);F(j,.013,m,y,4)}function o(t,n,s,f,m,y){for(let q=0;q<f;q++){let j=k()*L,_=m*(.42+k()*.58),G=y*(.42+k()*.58),B=[Math.cos(j)*_,0,Math.sin(j)*_],Z=[[t,n,s],V([t,n+.08,s],H(B,.65)),V([t,n-G*.23,s],B),V([t,n-G,s],H(B,1.29))];F(Z,.009,2901546,0,3);for(let K=1;K<=4;K++){let Q=J(Z[2],Z[3],K*.24),$=K%2?1:-1,t1=V(Q,[B[2]*$*.38,-.12-k()*.1,-B[0]*$*.38]),s1=J(Q,t1,.38),c1=H(E(B),.055+k()*.049);for(let n1 of[-1,1])R(Q,V(s1,H(c1,n1)),t1,n1<0?[5669192,3444852,6649396][K%3]:2246457,0)}}}function i(t,n,s){A([t,n,s],[t,n+.035,s],.14,d,2,10),A([t,n,s],[t,n+.42,s],.024,e,2,6),A([t,n+.34,s],[t,n+.52,s],.18,15703622,35,18,.109);for(let f of[-1,1])A([t,n+.425+.09*f,s],[t,n+.445+.09*f,s],.146-.036*f,b,2,18),A([t,n+.426+.076*f,s],[t,n+.434+.076*f,s],.148-.03*f,d,2,18);A([t,n+.01,s],[t,n+.095,s],.121,d,2,12,.043);for(let f of[.104,.288,.554])D([t,n+f,s],[.039,.046,.039],e,2,8,5);for(let f=0;f<9;f++){let m=L*f/9,y=j=>[t+Math.sin(m)*j[0],n+j[1],s+Math.cos(m)*j[0]];T(y([.18,.351]),y([.112,.51]),.005,d,2);let q=y([.185,.327]);F([q,V(q,[0,-.047,0])],.0038,e,2,3),D(V(q,[0,-.064,0]),[.009,.023,.009],f%2?15383381:7050857,2,5,3)}z(t,n+.41,s,.59)}function p(t){return 3.04+1.02*Math.sqrt(Math.max(0,1-(t/3.11)**2))}function u(t){let n=[[-2.92,.014,t]];for(let s=-8;s<=8;s++)n.push([s*.365,p(s*.365),t]);n.push([2.92,.014,t]),F(n,.108,N,0,6);for(let s of[-1,1]){F(n.map(([y,q,j])=>[y,q,j+s*.075]),.028,d,2,5);let f=2.84*s;for(let[y,q,j]of[[.18,.37,.33],[.38,.41,.061],[2.51,.41,.083],[2.84,.38,.12],[2.98,.45,.086]])h([f,y,t],[q,j,q*.88],y===.18||y===2.84?g:d,2);h([f,1.45,t],[.281,2.21,.284],g,1);for(let y of[-1,1])h([f-s*.145,1.45,t+y*.069],[.02,2.07,.023],d,2);let m=[2.63*s,2.69,t];F([[2.79*s,2.46,t],m,[2.25*s,3.16,t],[1.66*s,3.54,t],[1.23*s,3.83,t]],.032,e,2),c(2.26*s,3.345,t,.205,d),A([2.28*s,3.29,t],[2.28*s,3.76,t],.015,e,2,4),D([2.28*s,3.23,t],[.052,.115,.052],5223080,6,6,4)}A([0,3.53,t],[0,4.04,t],.026,d,2);for(let[s,f,m,y,q,j]of[[3.72,.085,.14,.06,d,2],[3.57,.34,.15,.095,d,2],[3.37,.22,.2,.327,16758356,5],[3.33,.25,.044,.26,e,2],[3.23,.054,.104,.218,d,2]])A([0,s,t],[0,s+m,t],f,q,j,12,y);z(0,3.44,t,.91)}function x(t,n){let s=t*3.03;for(let[f,m,y,q,j]of[[.36,.8,.157,P,1],[.09,.18,.27,b,1],[.785,.113,.38,g,1],[.718,.021,.35,e,2],[.182,.028,.3,d,2],[3.13,.42,.23,b,1],[2.941,.066,.316,d,2]])h([s,f,n],[y,m,3.75],q,j);for(let f of[-1,1]){let m=n+1.705*f;h([s,1.84,m],[.18,2.26,.114],N,0),h([s-.089*t,1.836,m-f*.06],[.039,2.15,.035],e,2);let y=s-.065*t;F([[y,2.38,m],[y,2.61,m-.148*f],[y,2.78,m-.36*f],[y,2.941,m-.89*f]],.031,d,2),F([[y,2.66,m],[y,2.79,m-.177*f],[y,2.91,m-.35*f]],.012,e,2);let q=m-.26*f;A([y,2.6,q],[y,2.84,q],.009,d,2,4),D([y,2.55,q],[.034,.082,.045],2322542,2,5,3);for(let j=0;j<4;j++){let _=j*.067;Y([[2.79*t,.845,m+f*(.084-_)],[2.81*t,1.32,m+.11*f],[2.81*t,2.41,m-_*f],[2.8*t,3.05,m-(.071+2*_)*f]],[.112,.064,.132,.176],[6692395,8991543,5379876,9450804][j],3,5,!1)}h([2.78*t,1.36,m+.072*f],[.18,.052,.27],e,2)}for(let f of[-1,0,1])h([s-t*.1,.464,n+1.09*f],[.051,.41,1.02],g,1),h([s-t*.129,.464,n+1.09*f],[.017,.329,.925],N,1),h([s-t*.14,.464,n+1.09*f],[.024,.098,.098],d,2,0,0,.785);(n===3.75||n===-3.75||t>0&&n===7.5)&&o(2.69*t,3.15,n+1.39*t,5,.26,.82)}w(40,()=>{h([0,-.078,0],[6.11,.131,28],g,1);for(let t=-11;t<=11;t++)h([t*.264,-.031,0],[.259,.041,28],t%2?5650735:6570545,1);h([0,-.017,0],[1.96,.034,21.91],7611703,4);for(let t=-8;t<8;t++){let n=t*.382,s=[n,p(n),-11.27],f=[n+.382,p(n+.382),-11.27];O(s,f,V(f,[0,0,22.54]),V(s,[0,0,22.54]),t%2?2310981:1455671,1),h([n,s[1]-.02,0],[.029,.038,22.49],Math.abs(t)<3?d:g,2)}});for(let t=-2;t<=2;t++)w(40,()=>{let n=t*3.75;for(let s of[-1,1])x(s,n);u(n-1.875)});w(40,()=>u(9.375));for(let t of[-1,1])w(40,()=>{h([0,1.98,11.25*t],[6.22,4.33,.18],P,1);for(let n of[-1,1])for(let s=0;s<4;s++)h([n*(.35+.789*s),1.88,11.104*t],[.736,3.69,.13],b,1)},0,[0,11.06*t,3.2,.27]),w(40,()=>{for(let n of[-1,1])h([3.03*n,1.62,10.31*t],[.19,3.41,1.876],g,1)});m1(w,{glow:z,plant:o,readingLamp:i,circle:c,rand:k,iron:N,teak:g,dark:b,jade:P,brass:d,gilt:e}),v1(w,k);let v=new Uint32Array(C/10),l=u1(new Uint8Array(0),v),I=U.buffer.transferToFixedLength?.(l)??U.buffer;return{details:r,vertices:new Uint8Array(I,0,l),indices:v,lamps:new Float32Array(a),counts:[a.length/4]}}function m1(r,{glow:a,plant:w,readingLamp:z,circle:M,rand:k,iron:N,teak:g,dark:b,jade:P,brass:d,gilt:e}){function c(t,n,s,f,m=!1){h(t,[n,s,f],m?7284521:12026960,1);for(let y of[-1,1])h(V(t,[y*n*.336,0,0]),[.034,s+.009,f+.012],b,0);h(V(t,[0,.015,f*.501]),[.11,.093,.022],d,2),h(V(t,[.07,s*.507,0]),[.112,.021,.034],g,1);for(let y of[-1,1])h(V(t,[y*n*.501,0,0]),[.008,s+.01,.069],b,1),h(V(t,[y*n*.506,.016,0]),[.013,.109,.134],d,2),h(V(t,[y*n*.509,s*.271,.178]),[.014,.089,.172],14664598,0,0,0,-.31)}function o(t,n=0,s=0){let f=(m,y,q)=>V(t,[m*Math.cos(n)+q*Math.sin(n),y,q*Math.cos(n)-m*Math.sin(n)]);h(t,[.316,.014,.196],14203272,s,n),R(f(-.158,.008,-.097),f(.158,.008,-.097),f(0,.008,.021),16572853,s),A(f(0,.008,.013),f(0,.019,.013),.027,9313565,s,7)}function i(t,n){let s=t*2.11,f=7.5+n*1.183,m=n*t<0?9580866:1597790;h([s,.234,f],[1.51,.44,.818],g,1),h([s,.433,f],[1.57,.048,.884],d,2),h([s,.869,f+.364*n],[1.572,1.146,.173],b,1),h([s,1.435,f+.364*n],[1.595,.043,.183],d,2);for(let y=-2;y<=2;y++){let q=s+y*.299;h([q,.557,f-.05*n],[.286,.186,.677],m,3),h([q,.961,f+.227*n],[.292,.828,.152],m,3,0,0,.102*n),D([q,.963,f+.139*n],[.024,.024,.016],e,2,6,3)}for(let y of[-1,1]){let q=s+.753*y;h([q,.66,f-.09*n],[.095,.26,.72],b,1),T([q,.787,f-.464*n],[q,.826,f+.34*n],.083,d,2),D([q,.712,f-.432*n],.062,e,2,6,4)}}function p(t){for(let f of[-1,1])i(t,f);let n=2.412*t;h([n,.439,7.5],[.205,.809,.308],g,1),h([n,.788,7.5],[1.048,.054,.721],d,2),h([n,.83,7.5],[1.056,.059,.749],g,1),z(n+.174*t,.867,7.76),o([n-.24*t,.872,7.41],-.29);let s=n+.2*t;A([s,.866,7.37],[s,.88,7.37],.123,13090720,0,18,.14),A([s,.88,7.37],[s,.979,7.37],.055,15915970,0,18,.089),A([s,.948,7.37],[s,.957,7.37],.08,P,1,18,.084),A([s,.975,7.37],[s,.984,7.37],.091,d,2,18),A([s,.986,7.37],[s,.989,7.37],.081,b,1,18),F([[s,.967,7.295],[s,.97,7.24],[s,.928,7.24],[s,.899,7.296],[s,.899,7.327]],.01,16770467,0,6);for(let f of[2.28,2.438])h([2.42*t,f,7.5],[.068,.061,3.37],d,2);for(let f of[-1.33,0,1.33])T([2.43*t,2.286,7.5+f],[2.864*t,2.36,7.5+f],.055,d,2);for(let f=0;f<3;f++)c([2.671*t,2.54,6.66+f*.901],.384,.364,.861,f===1)}function u(){h([0,1.366,10.945],[2.086,2.811,.161],g,1);for(let t of[-1,1]){h([t*.474,1.375,10.84],[.912,2.628,.071],P,1),h([t*.479,1.776,10.789],[.73,1.236,.071],d,2),h([t*.479,1.776,10.724],[.659,1.145,.066],1398104,6);for(let n of[.97,2.5])h([.46*t,n,10.77],[.76,.038,.024],e,2);A([t*.213,.65,10.67],[t*.213,1.02,10.67],.032,e,2)}for(let[t,n]of[[[-.36,3.38],[-.218,2.989]],[[-.218,2.989],[-.073,3.38]],[[.089,3.38],[.089,2.989]],[[.27,3.38],[.27,2.989]]])T([-t[0],t[1],10.74],[-n[0],n[1],10.74],.044,e,5);M(0,3.16,10.8,.496,e)}function x(){h([2.399,.316,0],[1.07,.63,3.165],g,1);for(let t=-1;t<=1;t++)h([1.828,.347,t*.996],[.086,.435,.933],P,1),h([1.771,.347,t*.996],[.034,.161,.161],e,2,0,0,.785);for(let[t,n,s]of[[.053,.12,b],[.626,.08,d],[.741,.126,b],[.826,.029,e],[2.492,.102,d],[2.583,.126,g],[2.676,.059,e]])h([2.337,t,0],[1.203,n,3.276],s,2);for(let t of[-1.547,1.547]){for(let n of[1.823,2.861])A([n,.813,t],[n,2.446,t],.061,d,2,6);h([2.36,1.64,t],[.92,1.59,.054],N,1),w(2.138,2.71,t*.859,7,.262,.62)}h([2.89,1.628,0],[.063,1.69,3.189],1593429,6);for(let t=0;t<44;t++){let n=1.98+k()*.81,s=k()*2.98-1.49;if(D([n,.897,s],[.095,.119*k()+.039,.123],t%3?4476999:9727829,0,5,3),t%2)continue;let f=.215+.861*k(),m=(k()-.5)*.28;Y([[2.65,.854,s],[2.615,.88+f*.36,s+m],[2.734,.83+.7*f,s-m],[2.686,.815+f,s]],[.024,.049,.031,.003],t%4?2389611:7770947,0,3,!1)}for(let t of[-1.19,1.19])A([1.802,1.563,t],[1.802,1.973,t],.012,e,2,4);for(let t=0;t<18;t++){let n=(t-8.5)*.167;h([1.72,2.574,n],[.021,.066,.066],t%3?d:e,2,0,0,.785)}h([1.763,.634,0],[.19,.238,.609],6891052,1),h([1.649,.638,0],[.058,.124,.456],d,2),h([1.616,.644,0],[.023,.065,.347],N)}function v(){for(let t=1;t<=17;t++){let n=t%3===0?15893317:t%3===1?16772539:7526853,s=.67+k()*.72,f=t*10,m=(j,_,G)=>[j*s,_*s,G*s],y=m(0,0,-.178),q=m(0,0,.105);for(let j of[-1,1]){let _=m(.049*j,0,-.041);for(let G of[-1,1]){let B=m(0,G*.074,-.048);R(y,B,_,n,f+5),R(q,_,B,G===1?n:15110994,f+7)}R(_,m(j*.143,.039,.078),m(j*.032,0,.04),10288114,f+6),R(q,m(0,.078*j,.192),m(0,0,.162),n,f+5),R(m(j*.041,.023,-.092),m(j*.047,.008,-.081),m(j*.039,.012,-.11),1451306,f)}}}function l(){h([0,1.64,-10.93],[5.56,3.53,.529],b,1);for(let n=-4;n<=4;n++){let s=n*.566;for(let f=0;f<5;f++){if(Math.abs(n)<=1&&f>1)continue;let m=1.32+.362*f;if(h([s,m,-10.61],[.521,.337,.38],(n+f)%3?g:P,1),h([s,m+.04,-10.415],[.451,.201,.035],b,1),k()<.79){let y=.031+k()*.068;h([s,m-.041+y*.5,-10.378],[.349,y,.13],k()>.3?13086855:15981233,1)}h([s,m-.115,-10.398],[.124,.042,.033],d,2)}}for(let n=-5;n<5;n++){let s=Math.abs(n+.5)<1?.72:1.948;h([n*.565+.282,1.036+s*.5,-10.349],[.024,s,.171],g,1)}A([0,2.47,-10.513],[0,2.47,-10.292],.682,d,2,30),A([0,2.47,-10.29],[0,2.47,-10.267],.614,15915425,0,30),M(0,2.47,-10.257,.513,b,0,32);for(let n=0;n<12;n++){let s=L*n/12;h([.469*Math.sin(s),2.47+.469*Math.cos(s),-10.24],[.031,.089,.018],b,0,0,-s)}for(let n=0;n<60;n++){if(n%5===0)continue;let s=L*n/60;h([.482*Math.sin(s),2.47+.482*Math.cos(s),-10.245],[.009,.041,.012],b,0,0,-s)}for(let n of[.18,.559,.586])M(0,2.47,-10.233,n,d,2,44);T([0,2.47,-10.22],[-.257,2.604,-10.22],.043,b),T([0,2.47,-10.202],[.151,2.862,-10.202],.025,b),T([0,2.47,-10.181],[.024,2.05,-10.181],.018,11019043,40),D([0,2.47,-10.167],.048,d,2,7,5),h([0,.483,-10.17],[4.072,.947,.91],b,1),h([0,.926,-10.17],[4.178,.089,1.016],d,2),h([0,1.008,-10.17],[4.203,.092,1.066],g,1);for(let n=-2;n<=2;n++)h([n*.767,.497,-9.681],[.713,.718,.086],g,1),h([n*.767,.497,-9.618],[.615,.624,.044],P,1),h([n*.767,.497,-9.58],[.188,.188,.033],d,2,0,.785);for(let n of[-1,1]){z(n*1.653,1.062,-9.983);for(let s=0;s<6;s++)h([n*1.22,1.08+.045*s,-10.17],[.354,.039,.531],s%2?14728591:12358237,1,n*.184*s)}h([0,1.339,-10.17],[1.102,.561,.546],9970973,1),h([0,1.599,-10.17],[1.152,.078,.584],d,2),h([0,1.371,-9.876],[.821,.198,.052],d,2),h([0,1.37,-9.84],[.696,.104,.031],N,0),h([0,1.523,-9.834],[.097,.036,.031],16168535,25);for(let n of[-1,1]){h([n*.489,1.337,-9.892],[.027,.486,.031],d,2);for(let s of[1.125,1.534])D([n*.489,s,-9.861],.026,e,2,6,4)}for(let n=-3;n<=3;n++)h([.082*n,1.181,-9.881],[.039,.039,.022],e,2,0,.785);o([-.237,1.073,-9.754],.18,10),o([.864,1.071,-9.863],-.27),w(-2.246,3.202,-10.083,7,.419,.872),w(2.186,3.174,-10.108,9,.385,.692),a(0,1.61,-9.81,.438)}r(40,u,0,[0,10.89,1.08,.231]);for(let t of[-1,1])r(40,()=>p(t),0,[t*2.124,7.5,.84,1.758]),r(40,()=>{c([2.511*t,.31,10.321],.819,.586,.783,!0),c([2.511*t,.84,10.321],.727,.454,.801),A([2.52*t,1.08,10.31],[2.52*t,1.394,10.31],.187,P,1,8,.209),A([2.52*t,1.374,10.31],[2.52*t,1.419,10.31],.226,d,2,8),w(2.52*t,1.436,10.31,6,.462,.712)},0,[t*2.5,10.32,.46,.48]),r(40,()=>{for(let n=0;n<3;n++)c([t*2.462,.272+n*.49,-7.41],.832,.478,.96,n===1);w(t*2.447,1.506,-7.41,8,.565,.806)},0,[t*2.46,-7.41,.544,.62]);let I=[2.33,0,.764,1.746];r(40,x,0,I),r(40,()=>{h([-2.582,.373,0],[.774,.717,2.847],g,1);for(let t=-1;t<=1;t++)c([-2.605,1.06,1.023*t],.648,.607,.923,t===0),w(-2.579,1.386,1.071*t,5,.324,.673)},0,[-2.58,0,.43,1.54]),r(40,l,.2,[0,-10.319,2.822,.914]),r(41,v,3.12,I),r(44,()=>O([1.828,.861,-1.54],[1.828,.861,1.54],[1.828,2.422,1.54],[1.828,2.422,-1.54],9301985,7),0,I)}function v1(r,a){function N(e,c,o,i,p){let u=-Math.sign(e);h([e,c*.5-11,o],[i,c+22,i],3754326);for(let l=0;l<3;l++)h([e,c-l*2.6,o],[i+.36,.19,i+.36],1452084);let x=e+u*i*.51;for(let l=0;l<3;l++)for(let I of[-1,0,1]){let t=c-1.26-l*2.58;if(l===0&&p)continue;let n=a()<.48;h([x,t,o+I*i*.254],[.081,1.332,.432],n?15187844:1452084,n?5:0)}if(p){let l=.331*i;A([x,c-1.48,o],[x+.27*u,c-1.48,o],l,7819575,0,22),A([x+.29*u,c-1.48,o],[x+.33*u,c-1.48,o],l*.86,15054709,5,22);for(let I of[.29,-1.16])T([x+.4*u,c-1.48,o],[x+.4*u,c-1.48+l*.78*Math.cos(I),o+l*.78*Math.sin(I)],.106,1452084)}let v=p?i*1.61:i*.83;for(let l of[-1,1])for(let I of[-1,1]){let t=e+l*i*.584,n=o+I*i*.584;R([t,c,n],[l===I?2*e-t:t,c,l===I?n:2*o-n],[e,c+v,o],1519932)}A([e,c+v-.21,o],[e,c+v+1.47,o],.072,7819575,0,4,.017)}function g(e,c){let o=-Math.sign(e),i=-1.24,p=-3.42;h([e,i,c],[2.02,.81,12.005],1452084);for(let v of[-.9,-.29])h([e+o*.998,v,c],[.138,.091,12.01],3754326);for(let v=0;v<12;v++)h([e+o*1.004,-.58,c+v-5.72],[.04,.689,.038],1452084);let u=[];for(let v=0;v<=12;v++){let l=L*v/24,I=[e,p-1.35+3.038*Math.sin(l),c+5.483*Math.cos(l)];if(u.push(I),v){let t=u[v-1];O(t,I,[e,i,I[2]],[e,i,t[2]],3754326)}}F(u,.279,1452084,0,5),h([e,-9.5,c+6],[2.14,15.48,1.89],3754326);for(let v of[-2.33,-4.66,-6.42])h([e,v,c+6],[2.54,.33,2.284],1452084);let x=[e+o*.643,2.53,c+6];A([x[0],i,c+6],x,.069,1452084,0,5),T([x[0],2.32,c+5.22],[x[0],2.32,c+6.78],.103,1452084);for(let v of[-1,1]){let l=c+(v>0?6.68:5.32);A([x[0],1.66,l],[x[0],2.19,l],.148,16760674,5,6,.196)}F([[x[0],2.45,c-6],[x[0],1.61,c-3],[x[0],1.35,c],[x[0],1.61,c+3],x],.028,1452084,0,3)}function b(e,c,o){let x=(l,I,t,n,s,f,m,y=0)=>h([e+l,c+I,o+t],[n,s,f],m,y);x(.38,-.23,0,5.137,.413,7.33,1452084);for(let l=0;l<18;l++){let I=a()*4.3-1.78,t=a()*6.1-3.05;A([e+I,c-1.79-a()*2.81,o+t],[e+I,c-.327,o+t],.05,3754326,0,5,.691+a()*.64)}x(0,1.326,0,3.47,2.696,5.45,2120009);for(let l=0;l<10;l++)x(-1.747,.123+l*.267,0,.062,.029,5.45,1127984);for(let l of[-1,1]){let I=e-1.966,t=c+2.614;R([e-1.749,t,o+2.725*l],[e-1.749,c+4.835,o],[e-1.749,t,o-2.726*l],2120009),O([I,t,o+3.143*l],[I,c+5.05,o],[e+2.05,c+5.05,o],[e+2.05,t,o+3.143*l],6041633),T([I,t,o+3.143*l],[I,c+5.05,o],.161,6787447),T([I,t-.149,o+3.143*l],[I,c+4.899,o],.098,7819575);for(let n of[1.042,2.077])x(-1.796,1.51,n*l,.099,1.48,.894,3746596),x(-1.854,1.51,n*l,.064,1.311,.732,16757322,n>2?25:5),x(-1.903,1.51,n*l,.057,1.34,.046,1452084),x(-1.905,1.67,n*l,.057,.059,.741,1452084);x(-1.921,.712,1.566*l,.437,.212,2.08,6041633);for(let n=0;n<11;n++){let s=.77+a()*1.682;D([e-1.981,c+.846+a()*.12,o+s*l],[.253,.232,.196],n%2?6787447:2120009,0,5,3)}x(-.626,1.338,2.699*l,3.224,.135,.123,6787447)}x(-1.8,1.084,0,.134,2.174,.893,6041633),x(-1.886,1.244,0,.047,.162,.543,14781250,25),A([e-1.72,c+3.544,o],[e-1.92,c+3.544,o],.578,7819575,0,23),A([e-1.94,c+3.544,o],[e-1.97,c+3.544,o],.469,16767110,25,23),x(-2.002,3.544,0,.042,.934,.061,1452084),x(-2.002,3.544,0,.042,.061,.934,1452084),x(1.012,4.116,1.931,.57,2.69,.52,6041633),x(1.012,5.476,1.931,.73,.24,.72,1452084);let v=[];for(let l=0;l<=16;l++)v.push([e-2.446,c-1.384+.46*Math.sin(L*l/16),o+.46*Math.cos(L*l/16)]);F(v,.082,15314530,2),x(-2.446,-.66,0,.134,.708,.119,7819575),x(-2.446,-2.683,0,.166,1.861,.169,15383137,2);for(let l of[-2.88,-3.39])x(-2.446,l,.232,.168,.241,.627,15383137,2)}for(let e of[-1,1])for(let c=-6;c<6;c++){let o=7.5+c*12;r(42,()=>{let i=(25.5+a()*6)*e;N(i,c===0?4.94:a()*10-1.62,o+(e<0?5:-5),4.22+a()*1.24,c%3===0),N(i+3.25*e,a()*9-3.76,o-(e<0?1:-1),3.55+a()*2.21,!1),g(e*18.75,o)})}r(42,()=>b(14.82,-.68,7.5));function P(e,c,o,i,p,u,x){let v=[];for(let l=0;l<=32;l++)v.push([e,c+i*Math.cos(L*l/32),o+i*Math.sin(L*l/32)]);F(v,x,u,p,4)}r(42,()=>{let[e,c,o]=[-11.57,1.69,-27];for(let i of[2.74,2.883,3.031])P(e,c,o,i,2,14063696,i===2.883?.071:.027);for(let i=0;i<32;i++){let p=L*i/32,u=i%4===0,x=v=>[e,c+Math.cos(p)*v,o+Math.sin(p)*v];T(x(u?2.44:2.62),x(2.96),u?.089:.031,15646068,32),u&&D(x(3.26),.114,16766850,35,7,4)}for(let i of[.51,2.72,4.29]){let p=(u,x=0)=>[e,c+u*Math.cos(i)-x*Math.sin(i),o+u*Math.sin(i)+x*Math.cos(i)];for(let u of[-1,1])R(p(-.29),p(.14,.139*u),p(2.514),u===1?16306051:10251063,42)}D([e+.061,c,o],.301,16758632,5,10,6)},.2),r(42,()=>{for(let e=0;e<68;e++){let c=L*a(),o=.16+a()*.32,i=(a()-.5)*14,p=-7.86-a()*6.35,u=1.68+Math.sin(.49*i)*1.21+Math.cos(c),x=-51.12+i,v=(l,I,t=0)=>[p+o*t,u+l*o,x+I*o];for(let l of[-1,1])R(v(0,1),v(l*.51,.27),v(0,-.76,.042),l>0?11922127:6331814,65),R(v(0,-.664),v(l*.419,-1.22),v(0,-1.037),14139011,62),R(v(0,.35),v(0,-.37),v(l*.32,-.33,l*.69),16377272,62)}},.52),r(42,()=>{for(let o=-7;o<=7;o++){let i=o*.571,p=.021*o*o-.423;h([-13.94,p,41.04+i],[1.72,.72,.614],5908511,1,0,0,-o*.071),h([-13.94,p+.364,41.04+i],[1.821,.089,.609],16761474,2,0,0,-o*.071)}let c=[];for(let o=0;o<=12;o++){let i=L*o/24,p=[-12.961,.13+1.844*Math.sin(i),41.04+2.633*Math.cos(i)];if(c.push(p),o&&O(c[o-1],p,V(p,[-2.004,0,0]),V(c[o-1],[-2.004,0,0]),10433065,1),o>0&&o%2===0){let u=V(p,[.062,-.26,0]);T(p,u,.016,7819575),D(u,[.138,.201,.138],o%4?16746291:16768386,5,6,4),T(u,V(u,[0,-.398,0]),.025,12923169)}}F(c,.046,15120996,2,5);for(let o of[-1,1]){let i=41.04+o*2.38;T([-13.03,.066,i],[-13.03,1.026,i],.067,7819575),h([-13.55,1.179,i],[1.06,2.058,.076],8992555),T([-13.05,.124,i],[-13.05,2.88,i],.051,7819575),R([-13.05,2.87,i],[-13.05,2.426,i],[-13.05,2.86,i-.69],14332772,2)}A([-13.73,.272,41.04+3.18],[-13.73,1.463,41.04+3.18],.331,12931637,1,7,.162),D([-13.73,1.605,41.04+3.18],.213,16049347,5,8,5),A([-13.73,1.692,41.04+3.18],[-13.73,2.074,41.04+3.18],.465,12750932,2,9,.008),T([-13.62,-.83,41.04+2.02],[-13.62,2.436,41.04+3.954],.058,13940338,2),T([-13.69,1.41,41.04+3.18],[-13.62,1.198,41.04+3.284],.158,16763230,2)}),r(42,()=>{let[e,c]=[11.79,-27],o=11875619;for(let p of[-1,1]){let u=[e,-5.2,c+2.713*p],x=[e,3.75,c+2.234*p];A(u,x,.248,o,1,10,.193),A(J(u,x,.88),J(u,x,.91),.223,1452084,1,10),A(J(u,x,.97),x,.282,7819575,2,10);let v=[[e,3.95,c],[e,3.95,c+2.67*p],[e,4.099,c+3.34*p],[e,4.264,c+3.935*p]];F(v,.235,o,1,5),F(v.map(l=>V(l,[0,.254,0])),.195,1452084,1,4),D([e,1.548,c+1.953*p],[.215,.41,.215],16757317,5,8,5)}h([e,3.09,c],[.336,.219,6.566],o,1),h([e-.125,3.526,c],[.405,1.229,.592],1452084),h([e-.367,3.526,c],[.028,.312,.312],15581800,2,0,0,.78);let i=[];for(let p=-6;p<=6;p++){let u=p*.33,x=[e,2.018+u*u*.11,c+u];i.push(x),p%2===0&&h(V(x,[0,-.241,0]),[.062,.386,.103],16772308,0,0,0,.212)}F(i,.052,12889211,2,5)}),r(42,()=>{let[e,c,o]=[13.47,1.991,-51.12];A([e,c,o],[e+.17,c,o],1.481,15646083,5,36),A([e-.109,c+.38,o+.23],[e-.02,c+.38,o+.23],1.267,1056041,0,36);for(let i of[1.56,1.634,1.976])P(e,c,o,i,2,14131030,.026);for(let i=0;i<12;i++){let p=L*i/12;R([e,c+2.1*Math.cos(p+.079),o+2.1*Math.sin(p+.079)],[e,c+2.1*Math.cos(p-.079),o+2.1*Math.sin(p-.079)],[e,c+2.71*Math.cos(p),o+2.71*Math.sin(p)],16764275,2)}}),r(42,()=>{for(let e=0;e<49;e++){let c=7.26+a()*9.74,o=a()*9.61-3.84,i=41.04+a()*15.21-7.61,p=.082+a()*.122;A([c,o-p*1.141,i],[c,o+p*1.08,i],p,e%3?16757076:16739897,55,6,p*.876),A([c,o-p*1.188,i],[c,o-p*1.089,i],p,1452084,50,6)}},.61);function d(e,c,o,i,p){let u=[7464419,16760206,11968255][p],x=(l,I,t)=>[e+t*i*Math.cos(l),c+I*i,o+t*i*Math.sin(l)],v=[];for(let l=0;l<=7;l++){let I=l*.264,t=[];for(let n=0;n<=22;n++){let s=L*n/22,f=.618*Math.cos(I)+.044*Math.cos(s*11)*Math.pow(l/7,5),m=x(s,f,Math.sin(I));t.push(m),n&&l===1?R(v[0][0],m,t[n-1],u,6):n&&l>1&&O(v[l-1][n-1],v[l-1][n],m,t[n-1],u,6)}v.push(t)}F(v[7],i*.017,u,5,4);for(let l=0;l<14;l++){let I=L*l/14,t=l%2===0,n=[],s=[],f=t?1.9+1.7*a():1.22+a(),m=.207+a()*.364,y=[];for(let q=0;q<=13;q++){let j=q/13,_=j*Math.PI;n.push(x(I+j*.819+.139*Math.sin(3*_),-.08-f*j,m+.118*Math.sin(_*2+I))),s.push(i*(.008+.046*(1-j)**2)*(t?1.1:.493)),t&&y.push(x(I+.341*Math.sin(_),.087+.48*Math.cos(_*.602),.142+.706*Math.sin(_*.57)))}Y(n,s,u,7,4,!1),t&&F(y,i*.007,13238271,5,3)}D([e,c+.246*i,o],[i*.389,i*.168,i*.389],u,8,14,6)}for(let[e,c,o,i,p]of[[-11.79,2.98,6.98,2.331,0],[-8.14,.545,5.41,.454,1],[-10.71,1.544,10.61,.948,2],[-14,3.77,-27,2.88,1],[-8.57,1.314,-63.12,.927,0],[-8.67,2.64,32.04,1.67,2],[8.514,2.873,10.91,.876,1],[10.72,2.038,-21.27,1.743,0],[11.81,4.46,-57.12,3.66,2],[9.71,2.27,55.5,1.441,0]])r(43,()=>d(e,c,o,i,p),1.42)}self.onmessage=({data:r})=>{if(r!==i1)throw new Error("Journey mismatch");self.postMessage({sources:a1});let a=f1();self.postMessage(a,[a.vertices.buffer,a.indices.buffer,a.lamps.buffer]),self.close()};})();
