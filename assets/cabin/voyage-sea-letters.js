"use strict";(()=>{var xt="sea-letters",Mt=It,bt={"islands.v":`layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 color;
layout(location=3) in float code;
uniform float drift,hailed;
uniform vec2 pivot;
out vec3 p,n,tint,rest;
flat out int material;
void main(){
material=int(code+.5);
float f=phase();
vec3 P=position;
if(part==90&&material==8){
P.y+=3.6*cos(4.*f+.071*P.x+.03*P.z);
P.x+=2.6*sin(3.*f+.04*P.y);
}
if(part==91&&material>=12){
P.xy=pivot+turn(P.xy-pivot,hailed*(material==12?4.92:.41));
}
if(part==92){
float m=smoothstep(5.,63.,P.y);
P.y+=m*1.67*sin(f*2.+.023*P.x);
if(material==6||material==15)P.x+=.341*sin(f*6.+.46*P.y+.17*P.z);
}
if(part==93){
P.y+=3.09*cos(f*2.+.026*P.x);
P.z+=2.35*sin(f*2.-.023*P.x);
}
if(material==14){
float age=fract(color.r+time*.05*(1.+step(.38,color.g)));
float a=color.b*TAU+age*TAU;
P.y+=part==92?-54.*age:57.*age;
P.x+=4.9*sin(2.*a);
P.z+=3.2*cos(3.*a);
if(hailed==0.||age<.012||age>.987){gl_Position=vec4(2.,0.,0.,1.);return;}
}
P.x+=drift;
p=P; n=normal; tint=color; rest=position;
gl_Position=project(P);
}`,"islands.f":`in vec3 p,n,tint,rest;
flat in int material;
uniform float drift,hailed;
out vec4 frag;
void main(){
float f=phase();
vec3 N=normalize(n),V=normalize(eye-p);
if(dot(V,N)<0.)N=-N;
float edge=pow(1.-ss(dot(N,V)),2.);
vec3 L=normalize(vec3(-.43,.87,.68));
float sun=ss(dot(N,L));
float shine=pow(ss(dot(reflect(-V,N),L)),12.);
vec2 tile=vec2(abs(N.x)>.76?rest.z:rest.x,rest.y);
float damage=field(tile*1.6);
vec3 gilt=vec3(.95,.61,.255);
float grain=grit(tile*1.21);
vec3 c=tint*(.21+.29*sun+.12*N.y+.17*damage+.11*grain);
if(material==1){
vec2 g=tile*vec2(.264,.141);
vec2 st=fract(g)-.5;
float arch=max(abs(st.x),abs(st.x)*.74+st.y*.91-.146);
float window=1.-smoothstep(.16,.22,max(arch,-.63*st.y));
float on=field(floor(g)*7.83);
float pane=smoothstep(.015,.061,min(abs(st.x),abs(st.y+.076)));
float pale=smoothstep(.49,.87,on)*window*(.33+.67*pane);
c*=.71-.56*window;
c+=mix(gilt,vec3(.27,.77,.84),step(.823,on))*pale;
c+=gilt*.074*(1.-smoothstep(.012,.072,abs(st.y-.42)));
}else if(material==2){
c+=gilt*(.084+.47*shine+.154*edge);
}else if(material==3){
c*=.31+.14*damage+.088*sin(rest.y*10.61);
}else if(material==4){
c+=vec3(.174,.021,.013)*(.31+edge+shine);
c*=.93+.12*field(vec2(tile.x*2.34,tile.y*.16));
}else if(material==5){
c=tint*(1.19+.17*cos(f*11.+p.x*.84));
}else if(material==6||material==15){
float leaf=field(tile*.892);
if(N.y>-.39&&grain+.51*leaf+.47*(1.-edge)<.396)discard;
c+=vec3(.121,.283,.176)*(.58*edge+.29*damage+.38*leaf);
c*=.58+.52*grain+.18*sin(.26*p.y+rest.z);
}else if(material==7){
float line=abs(fract(rest.x*.07)-.5);
c+=gilt*(1.-smoothstep(.016,.05,line))*.62;
}else if(material==8){
c=tint*(.45+.34*sun+.2*edge);
}else if(material==9){
float row=fract(1.08*tile.y+.08*grain);
c*=.81+.3*row;
c+=mix(vec3(.06,.11,.14),gilt*.147,step(.68,grain))*smoothstep(.65,1.,row)*edge;
}else if(material==10){
float sheet=field(tile*vec2(1.6,.083)+vec2(0.,12.8*time));
float veil=smoothstep(.39,.79,sheet)*smoothstep(.0,.43,grain);
if(veil<.27)discard;
c=vec3(.123,.257,.273)+vec3(.28,.398,.392)*veil;
}else if(material==11){
float seam=.5+.5*cos(.09*rest.x+f*4.);
c+=vec3(.08,.243,.27)*(.19+.26*seam+.36*edge);
c+=gilt*.32*shine;
}
if(hailed>0.){
float shimmer=.5+.5*cos(.081*rest.x+.13*rest.y-3.*f);
if(part==90){
float kindle=smoothstep(.0,.22,hailed-.0047*rest.y);
if(material==1){
vec2 st=fract(tile*vec2(.264,.141))-.5;
float arch=max(abs(st.x),abs(st.x)*.74+st.y*.91-.146);
float glass=1.-smoothstep(.17,.26,max(arch,-.63*st.y));
c+=gilt*(.078+.1*damage+glass*(.61+.53*shimmer))*kindle;
}
if(material==2||material==3||material==8)c+=gilt*kindle*(material==2?.61:1.06);
}else if(part==91){
if(material==4)c+=vec3(1.,.18,.059)*hailed*(.54+.28*shimmer);
if(material==2||material>=12)c+=gilt*hailed*(.76+.41*edge);
if(material==6)c+=vec3(.7,.92,1.)*hailed;
}else if(material==14){
float age=fract(tint.r+time*.05*(1.+step(.38,tint.g)));
float glow=hailed*sin(age*PI);
if(glow<.12)discard;
vec3 color=part==92?mix(gilt,vec3(1.,.42,.51),tint.b):mix(vec3(.32,.84,.87),gilt,tint.b);
c=color*(.18+1.02*glow);
}else if(part==92){
if(material==15){
float petal=field(tile*.31);
float bloom=smoothstep(.32,.69,petal+.16*grain);
vec3 blush=mix(vec3(.18,.061,.104),vec3(.854,.351,.362),bloom);
c=mix(c,blush*(.45+.52*sun+.54*damage+.21*edge),hailed);
c+=hailed*vec3(.82,.61,.49)*smoothstep(.72,.96,grain);
}
if(material==6)c+=vec3(.43,.163,.146)*hailed*shimmer*shimmer;
if(material==10)c+=vec3(.31,.57,.7)*hailed;
if(material==2||material==9)c+=vec3(.53,.33,.25)*hailed*(.08+.68*edge+.21*shimmer);
}else if(part==93){
if(material==11){
float ray=.5+.5*cos(.098*rest.x-f*6.+.078*rest.y);
c+=vec3(.02,.43,.54)*hailed*(.12+.54*ray+.89*edge);
c+=vec3(.73,.617,.49)*hailed*pow(ray,6.)*(edge+.14);
}else if(material==2)c+=gilt*hailed*(.69+.3*shimmer);
}
}
float dist=distance(eye,p);
float mist=smoothstep(104.,501.,dist+15.*(damage-.5));
vec3 smoke=mix(vec3(.078,.112,.151),seaHaze,.84*mist);
float wet=field(tile*vec2(.047,.14)+vec2(6.*sin(f),0.));
float haze=1.-exp(-.0015*dist);
if(material==5)haze*=.33;
c=mix(c,smoke,haze);
float fog=ss(exp(-.034*max(0.,p.y-5.+8.*(wet-.5)))*(.87+.27*wet));
c=mix(c,seaHaze,mix(1.,fog,smoothstep(7.,24.,p.y)));
float fade=max(smoothstep(384.,612.,abs(drift)),smoothstep(378.,604.,dist));
if(fade>=1.)discard;
if(fade>0.)c=mix(c,horizon(-V),fade);
frag=vec4(c,1.);
}`,"spindrift.v":`out vec2 uv;
out vec4 dust;
flat out int kind;
void main(){
int j=gl_VertexID/6;
float i=float(j),s=(j%2==0)?1.:-1.;
float h=H(i+7.),v=H(i+136.),w=H(i+53.),f=phase();
vec3 o;
uv=quadID(gl_VertexID);
vec2 q=uv;
if(j<274){
float t=fract(time*.8+h);
float aft=j<190?0.:1.;
float u=(.55+.45*w)*course.y;
float x=mix(-47.,35.,aft)+9.*v+t*(7.+11.*u);
float z=mix(4.72,8.46,aft)+v*2.5+t*(4.+2.7*w);
o=vec3(x,.029+(9.9+5.9*v)*t*(1.-t)*u,z*s);
float r=(.145+.315*h)*(.65+u)*smoothstep(0.,.21,t);
q=turn(q*vec2(1.76,.53)*r,.81-1.36*t);
dust=vec4(mix(vec3(.54,.79,.92),vec3(.99,.81,.51),.47*w),
course.y*ss(3.37*(1.-t))*(.27+.32*v));
kind=0;
}else{
float t=fract(course.x/160.+h);
float a=f*6.+TAU*v;
o=vec3(-80.+160.*t,6.+56.*w+3.2*sin(a),s*(22.+49.*v)+3.5*sin(f*4.+i));
q=turn(q*vec2(.254+.23*h,(.28+.051*v)*cos(a)),.5*a);
dust=vec4(mix(vec3(1.,.76,.38),vec3(.83,.96,.93),v),.9*(1.-smoothstep(.31,.5,abs(t-.5))));
kind=1;
}
dust.a*=smoothstep(2.,15.,distance(eye,o));
vec3 side=rightVec();
gl_Position=project(o+side*q.x+cross(side,dir)*q.y);
}`,"spindrift.f":`in vec2 uv;
in vec4 dust;
flat in int kind;
out vec4 frag;
void main(){
frag=dust;
if(kind==0){
float foam=grit(uv*4.+11.3);
frag.a*=smoothstep(.0,.91,foam)*(1.-smoothstep(.03,1.,dot(uv,uv)));
}
else frag.rgb*=.62+.38*smoothstep(-.062,.062,uv.y-.62*abs(uv.x));
}`},M=(s,n)=>[s[0]+n[0],s[1]+n[1],s[2]+n[2]],X=(s,n)=>[s[0]-n[0],s[1]-n[1],s[2]-n[2]],G=(s,n)=>[s[0]*n,s[1]*n,s[2]*n],ft=(s,n,w)=>M(G(s,1-w),G(n,w)),nt=(s,n)=>[s[1]*n[2]-s[2]*n[1],s[2]*n[0]-s[0]*n[2],s[0]*n[1]-s[1]*n[0]],$=s=>G(s,1/(Math.hypot(...s)||1));var yt=[0,1,0];var wt=[0,0,1],S=2*Math.PI,I=null,O=0;function Pt(){let s=new ArrayBuffer(I.buffer.byteLength*2);new Uint8Array(s).set(new Uint8Array(I.buffer)),I=new Float32Array(s,I.byteOffset)}function st(s,n,w,y,r,h){I[O++]=s[0],I[O++]=s[1],I[O++]=s[2],I[O++]=n[0],I[O++]=n[1],I[O++]=n[2],I[O++]=w,I[O++]=y,I[O++]=r,I[O++]=h}function K(s,n,w,y,r=0,h,P,_){O+30>I.length&&Pt();let g=h||$(nt(X(n,s),X(w,s))),b=(y>>16&255)/255,m=(y>>8&255)/255,d=(y&255)/255;st(s,g,b,m,d,r),st(n,P||g,b,m,d,r),st(w,_||g,b,m,d,r)}function E(s,n,w,y,r,h=0){K(s,n,w,r,h),K(s,w,y,r,h)}function dt(s,n,w,y,r,h){let P=G(X(X(X(G(s,2),n),w),y),.5),_=M(P,n),g=M(_,w),b=M(P,w),m=M(P,y),d=M(_,y),N=M(g,y),p=M(b,y);E(m,d,N,p,r,h),E(_,P,b,g,r,h),E(g,b,p,N,r,h),E(P,_,d,m,r,h),E(d,_,g,N,r,h),E(P,m,p,b,r,h)}function at(s,n,w,y=0,r=0,h=0,P=0){let _=Math.cos(r),g=Math.sin(r),b=Math.cos(h),m=Math.sin(h),d=Math.cos(P),N=Math.sin(P);function p(V,U,A){let z=d*U-N*A,R=N*U+d*A,C=b*V-m*z;return[_*C+g*R,m*V+b*z,_*R-g*C]}dt(s,p(n[0],0,0),p(0,n[1],0),p(0,0,n[2]),w,y)}function vt(s){let n=$(nt(Math.abs(s[1])>.999?wt:yt,s));return[n,nt(s,n)]}function tt(s,n,w,y,r=0,h=w){let P=X(n,s),[_,g]=vt($(P));dt(ft(s,n,.5),P,G(_,w),G(g,h),y,r)}function gt(s,n,w,y,r,h){let P,_,g;for(let b=0;b<s.length;b++){let m=$(X(s[Math.min(s.length-1,b+1)],s[Math.max(0,b-1)])),d=g?$(nt(g,m)):vt(m)[0],N=nt(m,d);g=N;let p=[],V=[],U=s[b];for(let A=0;A<r;A++){let z=S*A/r,R=M(G(d,Math.cos(z)),G(N,Math.sin(z)));V.push(R),p.push(M(U,G(R,typeof n=="number"?n:n[b])))}for(let A=0;A<r;A++){let z=(A+1)%r;b>0&&(K(P[A],P[z],p[z],w,y,_[A],_[z],V[z]),K(P[A],p[z],p[A],w,y,_[A],V[z],V[A])),h&&A>=1&&z>0&&(b||K(p[0],p[z],p[A],w,y),b===s.length-1&&K(p[0],p[A],p[z],w,y))}P=p,_=V}}function it(s,n,w,y,r=0,h=7,P=w){gt([s,n],[w,P],y,r,h,!0)}function F(s,n,w,y=0,r=5){gt(s,n,w,y,r,!1)}function ct(s,n,w,y=0,r=12,h=8){typeof n=="number"&&(n=[n,n,n]);let P,_;for(let g=0;g<=h;g++){let b=S*.5*g/h,m=Math.cos(b),d=Math.sin(b),N=[],p=[];for(let V=0;V<r;V++){let U=S*V/r,A=Math.cos(U)*d,z=Math.sin(U)*d;N.push(M(s,[A*n[0],m*n[1],z*n[2]])),p.push($([A/n[0],m/n[1],z/n[2]]))}if(g)for(let V=0;V<r;V++){let U=(V+1)%r;g>1&&K(P[V],P[U],N[U],w,y,_[V],_[U],p[U]),g<h&&K(P[V],N[U],N[V],w,y,_[V],p[U],p[V])}P=N,_=p}}var ut=2106667;var Q=[-1,1];function mt(s){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}var At=192;function jt(s,n=0,w=At,y=null){let r=[];for(let h=n;h<s;h+=w){let P=Math.min(h+w,s),_=1/0,g=1/0,b=1/0,m=-1/0,d=-1/0,N=-1/0;for(let p=h*10;p<P*10;p+=10){if(y&&I[p+9]>=10){[_,g,b,m,d,N]=y;break}_=Math.min(_,I[p]),m=Math.max(m,I[p]),g=Math.min(g,I[p+1]),d=Math.max(d,I[p+1]),b=Math.min(b,I[p+2]),N=Math.max(N,I[p+2])}r.push([_,g,b,m,d,N,P])}return r}function qt(s,n,w=!0){let y=O/10,r=new Uint32Array(I.buffer,I.byteOffset,I.length),h=I.byteOffset/20,P=new Int32Array(4096).fill(-1),_=new Uint8Array(y),g=0;for(let m=0,d=0;m<y;m++,d+=10){let N=s[m]??237,p=r[d]^r[d+1]^r[d+2],V=Math.imul(p,2654435761)>>>20,U=P[V];if(U>=0&&_[U]===N){let A=0;for(;A<10&&r[d+A]===r[U*10+A];)A++;if(A===10){n[m]=h+U;continue}}n[m]=h+g,P[V]=g,_[g]=N;for(let A=0;A<10;A++)r[g*10+A]=r[d+A];g++}let b=new Uint8Array(I.buffer,I.byteOffset,g*20);for(let m=0;m<g;m++){let d=m*10,N=m*20,p=I[d+3],V=I[d+4],U=I[d+5],A=I[d+9],z=w&&A%10===9,R=z?127:127/(Math.sqrt(p*p+V*V+U*U)||1);for(let C=0;C<3;C++)r[m*5+C]=r[d+C],b[N+16+C]=Math.round(I[d+6+C]*255);b[N+12]=Math.round(p*R),b[N+13]=Math.round(V*R),b[N+14]=z?U:Math.round(U*R),b[N+15]=A,b[N+19]=_[m]}return b.byteLength}function It(){I=new Float32Array(167e3*10),O=0;let s=[],n=mt(295973),w=mt(19765),y=4015186,r=1647410,h=12355149,P=9713451,_=14996913,g=16757857,b=8448476,m=(f,a,e,t,i,x,c=0,o=i,v=8)=>it([f,e,a],[f,t,a],i,x,c,v,o),d=(f,a,e=g)=>ct(f,a,e,5,6,4),N=(f,a,e,t,i=2,x=44)=>{F(Array.from({length:x+1},(c,o)=>M(f,[a*Math.cos(o*S/x),a*Math.sin(o*S/x),0])),e,t,i,5)},p=(f,a,e,t,i=r)=>{let x=Array.from({length:17},(c,o)=>M(ft(f,a,o/16),[0,-e*Math.sin(Math.PI*o/16),0]));return F(x,t,i,0,4),x};function V(f,a,e,t,i,x,c,o=0){at([f,a,e],[t,i,x],c,o)}function U(f,a){let e=O/10,t=a(),i=O/10-e,x=jt(e+i,e,i)[0];for(let c=0;c<3;c++)x[c]-=7,x[c+3]+=7;s.push([90+f,e,i,x,t])}function A(f,a,e,t){for(let i=0;i<t;i++){let x=M(f,[a*(w()-.5),0,e*(w()-.5)]),c=.37+w()*.81;E(M(x,[-c,.21,0]),M(x,[0,.7*c,.25]),M(x,[c,0,0]),M(x,[0,-c,0]),Math.floor(w()*16777216),14)}}function z(f,a,e,t,i,x){let c=n()*.48-.24,o=[7616051,2172460,5981237,2704455,2306892];for(let v=0;v<i;v++){let u=t*(1+.35*n()),q=u*(.12+.155*n()),l=u*(n()-.5)*.22,j=u*.64,H=o[n()*o.length|0],D=(L,T,B,Y,W,Z,J)=>at([f+l,a+L,e+T],[B,Y,W],Z,J,c,x);D(q*.5,0,u,q,j,H,7),D(q*.5,j*.5,u*.84,q*.74,.6,_,3),D(.16,0,u*1.017,.37,j*1.04,h,2),a+=q,f-=Math.sin(x)*q,c=.27*(n()-.5)}}function R(f,a,e,t,i){m(f,e,a,i,.92*t,y,1,.76*t,9);let x=Math.ceil((i-a)/(t*1.25));for(let o=0;o<=x;o++){let v=a+(i-a)*o/x;m(f,e,v,v+.14*t,t,r,2,.984*t,9)}let c=(o,v,u,q,l,j)=>m(f,e,i+o*t,i+v*t,t*u,l,j,t*q,10);if(c(.11,.42,.99,1.19,y,0),c(.42,.48,1.22,1.25,h,2),c(.48,.88,1.27,.76,r,9),c(.88,2.47,.78,.098,r,9),c(1.49,1.53,.54,.49,h,2),c(2.42,3.33,.056,.011,h,2),d([f,i+2.5*t,e],t*.069),!(t<9))for(let o=0;o<7;o++){let v=S*o/7,u=f+t*.895*Math.cos(v),q=e+t*.895*Math.sin(v);m(u,q,i-t*.9,i+t*.67,t*.133,y,1,t*.126,5),m(u,q,i+t*.66,i+t*1.38,t*.176,r,9,t*.018,5),m(u,q,i+1.18*t,i+1.52*t,.39,h,2,.04,4),F([[u,i,q],[u,i-3.6*t,q]],[.38,.57],r,0,4)}}function C(f,a,e,t){let i=(c,o)=>[f+e*Math.cos(c*Math.PI/12),o?t+e*1.13:t+e*Math.sin(c*Math.PI/12),a],x=[];for(let c=0;c<12;c++)E(i(c,0),i(c,1),i(c+1,1),i(c+1,0),y,1),x.push(i(c,0));x.push(i(12,0)),F(x,e*.076,r,0,5),F(x.map(c=>M(c,[0,1.75,0])),.42,h,2,4),V(f,t+e*1.127,a,e*2.14,3.43,7,r),V(f,t+e*1.127+2,a,e*2.14,.61,8,h,2),m(f-e,a,-6,t+e*1.12,4.53,y,1,3)}U(0,()=>{for(let f=0;f<7;f++)C(38*f-81,-211,19,16);for(let[f,a,e,t]of[[-42,20,81,-232],[-8,12,103,-254],[191,18,96,-201],[222,11,68,-229]]){R(f,-3,t,a,e);for(let i of Q){let x=i*a*.76,c=a*.53;R(f+x,14,t+a*.57,a*.296,e-a*(.35+.53*n())),p([f+x,1.17*e,t],[f+x*2.8,47,t-7],19,.315);for(let o=0;o<4;o++)d([f+i*c,34+o*8,t+a*.92],1.1)}}z(-44,-3,-181,39,7,.11),z(13,-1,-188,25,5,-.155),z(97,-1,-177,27,4,.09),z(147,0,-181,31,8,-.08);for(let f=0;f<26;f++){let a=-99+n()*286,e=22+n()*103,t=-180-n()*74,i=.53*Math.sin(f*5),x=[a,e,t];for(let c of Q){let o=M(x,[c*4,2+1.6*Math.cos(f),i]);E(x,o,M(o,[0,.62,-4.2]),M(x,[0,0,-4]),f%4?_:g,8)}}}),U(0,()=>{for(let f=0;f<5;f++){let a=f*49-118,e=183+19*n();z(a,-3,e,34,6+Math.floor(6*n()),.18*f-.32),R(a+17,0,e+20,10,64+40*n())}});function et(f,a,e,t){let i=(o,v,u=0)=>[f+e*o,e*v,a+u*e],x=(o,v,u,q,l,j,H,D)=>at(i(o,v,u),[q*e,l*e,j*e],H,D);for(let o of Q){let v=41*o;it(i(v,-7),i(v*.85,116),e*5.87,P,4,10,4.78*e);for(let[u,q,l]of[[4,24,7],[18,3.7,7.65],[83,5.2,6.47],[106,4.41,6.77]])m(f+e*v*(1-u*.00113),a,e*(u-q/2),e*(u+q/2),l*e,u===4?r:h,2,l*e,9);for(let u of[49,56,62]){let q=i(o*u,107),l=i(o*u,60+n()*34);F([q,l],e*.32,h,2,4),d(l,[1.51*e,2.64*e,1.51*e],u===56?b:g),tt(l,M(l,[0,-e*7,0]),.426*e,P,4,e*1.14)}}x(0,83,0,111,5.9,6.1,P,4),x(0,85.9,0,113,1.27,6.4,r),x(0,98,0,5,31,4,P,4);for(let o=0;o<3;o++){let v=[];for(let u=0;u<=24;u++){let q=(u-12)*(5.72+o*.17);v.push(i(q,108+o*3.8+7.6*(q/68)**4))}F(v,e*[3.08,2.6,3.3][o],[P,h,r][o],o===1?2:0,7)}for(let o of Q){let v=p(i(-36,83,o*4),i(36,83,o*4),11*e,1.014*e,h);for(let u=1;u<16;u+=2){let q=v[u];for(let l=0;l<4;l++)tt(M(q,[l%2*1.6*e,-l*2*e,0]),M(q,[(1-l%2)*1.6*e,(-l-1)*2*e,0]),1.62*e,_,6,.39*e)}}if(!t)return;let c=i(0,48,-12);for(let o of[22,25.4,28])N(c,e*o,(o===25.4?.35:1.08)*e,o===25.4?g:h,o===25.4?5:2);for(let o=0;o<36;o++){let v=u=>M(c,[Math.cos(o*S/36)*u*e,Math.sin(o*S/36)*u*e,0]);tt(v(o%3?24:19),v(27),e*(o%3?.48:1.16),o%3?h:g,o%3?2:5)}for(let[o,v]of[[.39,23],[2.85,16]]){let u=[Math.cos(o),Math.sin(o),0];tt(M(c,G(u,-6*e)),M(c,G(u,v*e)),1.48*e,h,v===23?12:13)}return d(c,3.67*e,g),c.slice(0,2)}U(1,()=>{let f=et(-27,-217,1.09,!0);for(let a of Q)et(-27+131*a,-251,.52,!1);for(let a=0;a<27;a++){let e=a*11.8-88,t=-168-n()*28,i=1+n()*14;m(e,t,-5,i,.72,r,0,.57,5),d([e,i+2,t],[1.07,2.38,1.07],a%2?g:16732211)}return f}),U(1,()=>{let f=et(-41,190,1.28,!0);return et(102,210,.69,!1),f});function k(f,a,e,t){let i=(c,o,v)=>[f+c*t,a+o*t,e+v*t];m(f,e,a-7*t,a,t*24,r,0,t*28,13),m(f,e,a-3*t,a+.18*t,t*27,2708294,6,t*31,13);for(let c=0;c<21;c++){let o=S*c/21,v=Math.sin(o)*24,u=Math.cos(o)*24,q=(9+43*n())*t,l=(3+4*n())*t;m(f+v*t,e+u*t,a-q,a-5*t,.09,y,9,l,6);let j=i(v*1.228,0,u*1.228),H=(17+38*n())*t,D=Array.from({length:7},(L,T)=>M(j,[2*Math.sin(T*.73+o),-H*T/6,.38*Math.cos(.54*T)]));F(D,.226*t,4691571,6,4);for(let L=1;L<7;L++){let T=D[L],B=L%2?-1:1,Y=M(T,[3.45*t*B,-3*t,t]);K(M(T,[0,.5*t,0]),M(T,[0,-2*t,.6*t]),Y,L>4?6456443:4289363,6),n()<.3&&d(Y,.32*t,b)}if(c%5===0){let L=M(j,[0,-a,0]),T=[2.04*t,0,1.41*t];E(X(j,T),M(j,T),M(L,T),X(L,T),b,10)}}for(let c=0;c<8;c++){let o=c*S/8,[v,,u]=i(Math.cos(o)*15,0,Math.sin(o)*15),q=t*(9+12*n());m(v,u,a-23*t,a,2*t,P,4,2.5*t),m(v,u,a-44*t,a-21*t,.12*t,r,0,4.71*t),d([v,a-43*t,u],.78*t),m(v,u,a,a+q,1.2*t,ut,0,.44*t,6);for(let l=0;l<3;l++){let j=[v+5*Math.sin(l+2*o)*t,a+q+l*t*3.41,u+5*Math.cos(l+2*o)*t];F([[v,a+q*.65,u],j],t*.59,ut,0,4),ct(j,[t*8.3,t*4.29,t*8.3],l===2?5470041:l?3234633:2310968,15,7,4)}}let x=i(0,27,0);for(let c of[15,17])N(x,t*c,.36*t,h,2,32);d(x,t*3.46,b),m(f,e,a-59*t,a-13*t,1.1*t,r,0,t*15),d(i(0,-60,0),1.71*t,b),A(i(0,16,0),t*76,t*66,93)}U(2,()=>{k(-37,90,-197,1.27),k(54,51,-211,.82),k(211,92,-236,1.22);for(let f of[0,9])p([-37,92+f,-197],[54,51+f,-211],28,.54),p([54,51+f,-211],[211,92+f,-236],39,.54)}),U(2,()=>{k(-68,96,197,1.32),k(86,103,226,1.46)});function lt(f,a,e,t,i){let c=(l,j,H)=>[f+l*t*i,a+j*t,e+H*t],o=l=>{let j=l/29;return c(-72+184*j,34*Math.sin(j*3.93)-3.75*j,10*Math.sin(j*6.01))},v=Array.from({length:30},(l,j)=>o(j));F(v,v.map((l,j)=>t*(4.45-.12*j)),y,0,7);for(let l=0;l<29;l++){let j=o(l),H=Math.sin(l*.121+.42),D=(5-.127*l)*t,L=ft(j,v[l+1],.57);it(j,L,D,11244665,11,7);let T=M(j,[4*i*t,t*(4+8*H),0]);if(F([j,T],[t*2,t*.27],11244665,11,5),l%3||d(T,.81*t,b),!(l>=18))for(let B of Q){let Y=t*(31+19*H),W=Array.from({length:12},(Z,J)=>{let ot=J*Math.PI/11;return M(j,[i*(4+l*.46)*t*(1-Math.cos(ot)),.51*Y*(Math.cos(ot)-1),B*(.462*Y*Math.sin(ot)+.14*Y*J/11)])});if(F(W,W.map((Z,J)=>t*(2.09-.14*J)),11244665,11,6),F(W.map(Z=>M(Z,[-.27*i*t,.52*t,B*.84*t])),.21*t,h,2,4),!(l%3)){let Z=W[10],J=M(Z,[0,-t*(6+15*n()),0]);F([Z,J],.16*t,h,2,4),d(J,.8*t)}}}let u=c(-83,-4,0);for(let l of Q){let j=M(u,[-2*i*t,0,l*14*t]);ct(M(u,[-2*i*t,0,l*7.8*t]),[9.8*t,8.72*t,5.85*t],3814449,11,9,6),N(j,4.01*t,.93*t,h,2,24),d(j,1.9*t,b);let H=[[-71,1,2],[-79,7,10],[-89,8,12],[-98,2,11],[-127,-12,4],[-132,-16,.4]];F(H.map(([L,T,B])=>c(L,T,B*l)),[5,5,4.6,4.6,3.2,.65].map(L=>L*t),11244665,11,7),F(H.map(([L,T,B])=>c(L-1,T-23+.0032*(L+71)**2,B*l)),[4,3.6,3,2.8,1.6,.67].map(L=>L*t),11244665,11,7),F([c(-69,0,l*6),c(-81,-17,l*8),c(-94,-20,l*12)],t*2,11244665,11,6);for(let L=0;L<23;L++){let T=L/23,B=c(-99-28*T,2-14*T,l*(11-7*T));F([B,M(B,[i*1.51*t,-t*(5+8*Math.cos(T*1.44)),0])],[t*.65,t*.12],11244665,11,4)}let D=o(28);for(let L=0;L<7;L++){let T=l*(.24+L*.146);F([D,M(D,[16*t*i,11*t*Math.sin(T),16*t*Math.cos(T)]),M(D,[i*t*(31-L),t*41*Math.sin(T),t*37*Math.cos(T)])],[1.51*t,.99*t,.22*t],11244665,11,5)}}let q=c(-73,-4,-13);A(c(-8,-31,0),t*208,t*54,138);for(let l of[37,42,47])N(q,l*t,(l===42?.53:.28)*t,l===42?g:h,l===42?5:2,57);for(let l=0;l<38;l++){let j=l*S/38,H=[Math.sin(j)*t,Math.cos(j)*t,0];tt(M(q,G(H,43)),M(q,G(H,l%3?47:52)),.68*t,h,2)}}U(3,()=>lt(70,87,-214,1.06,1)),U(3,()=>lt(-51,81,232,1.15,-1));let rt=new Uint32Array(O/10),ht=qt(new Uint8Array(0),rt,!1),pt=I.buffer.transferToFixedLength?.(ht)??I.buffer;return{details:s,vertices:new Uint8Array(pt,0,ht),indices:rt,lamps:new Float32Array,counts:[0]}}self.onmessage=({data:s})=>{if(s!==xt)throw new Error("Journey mismatch");self.postMessage({sources:bt});let n=Mt();self.postMessage(n,[n.vertices.buffer,n.indices.buffer,n.lamps.buffer]),self.close()};})();
