"use strict";(()=>{var X="sky-post",Y=st,Z={"paper.v":`layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 color;
layout(location=3) in float code;
uniform float manifest;
out vec3 p,n,tint,rest;
flat out float number;
void main(){
vec3 P=position,N=normal;
float f=phase(),h=H(code+5.7),q=H(code+41.377);
rest=P;number=code;tint=color;
float u=smoothstep(.0,1.,manifest);
if(part==82){
float v=fract(code*.1243+time*.05);
float a=21.*v+q*9.;
float r=3.+h*8.+4.*v;
float flap=.94*cos(f*19.+code);
P*=smoothstep(.0,.112,v)*(1.-smoothstep(.67,1.,v));
P.xy=turn(P.xy,.42*a+flap);N.xy=turn(N.xy,.42*a+flap);
P.yz=turn(P.yz,.63*a);N.yz=turn(N.yz,.63*a);
P+=vec3((1.48+.55*q)*r*sin(a),r*cos(a),-7.-34.*v);
P*=u;
}else{
float x=abs(P.x);
float flap=sin(4.*f-.085*x-.141*P.z);
float a=sign(P.x)*smoothstep(2.6,27.,x)*(.44*flap+.132);
P.xy=turn(P.xy,a);N.xy=turn(N.xy,1.76*a);
P.y+=.42*cos(f*4.+.214*P.z+x*.12);
float tail=smoothstep(8.,37.,-P.z);
P.x+=tail*(3.8*sin(f*7.+.418*P.z));
P.y+=tail*(1.17*sin(f*5.+.56*P.z));
if(part==81){
float settle=smoothstep(.029+.33*h,.61+.389*h,manifest);
float a=q*22.+2.*f+settle*7.7;
float r=(3.+17.*h)*sin((.085+.915*settle)*PI);
vec3 swirl=vec3(r*sin(a),r*.29*cos(a*1.37)-10.+7.*settle,r*cos(a));
P=mix(P*(.168+.32*u)+swirl,P,settle);
N.yz=turn(N.yz,a*(1.-settle));
}
}
float yaw=-.48+.32*sin(f);
P.xz=turn(P.xz,yaw);N.xz=turn(N.xz,yaw);
P+=vec3(-4.+2.*sin(f),68.+1.3*sin(2.*f),3.*cos(f));
p=P;n=N;
gl_Position=project(p);
}`,"paper.f":`in vec3 p,n,tint,rest;
flat in float number;
uniform float manifest;
out vec4 frag;
void main(){
vec3 V=normalize(eye-p),N=normalize(n);
if(dot(V,N)<0.)N=-N;
float rim=pow(1.-ss(dot(V,N)),2.);
float f=phase();
vec3 gold=vec3(1.,.612,.239),aqua=vec3(.27,.819,.862);
float light=.53+.48*ss(dot(normalize(vec3(-.671,.742,.332)),N))+.18*N.y;
vec3 c=tint*(light+.215*rim);
if(part==80){
if(manifest<.54+.32*smoothstep(0.,28.,length(rest.xz)))discard;
float grain=grit(rest.xz*12.8);
c*=.74+.47*grain;
c+=aqua*.28*rim;
if(number==2.)c+=gold*(.14+.52*rim);
if(number==5.)c=tint*(1.74+.3*sin(f*8.+rest.z));
}else if(part==81){
if(manifest<.035+.22*H(number*.451))discard;
vec2 pos=rest.xz;
float grain=grit(vec2(pos.x+.41*rest.y,pos.y)*3.7);
float age=field(pos*1.37);
float back=ss((tint.b-tint.r)*9.);
float detail=1.-smoothstep(.088,.43,length(fwidth(pos)));
float stroke=fract((pos.x+.18*pos.y)*3.78);
float line=(1.-smoothstep(.032,.235,abs(stroke-.5)))*smoothstep(.24,.61,age);
c*=.935+(.31*grain-.34*line)*detail;
float pin=smoothstep(.9,.965,H(number+7.793));
float chain=.5+.5*cos(length(pos)*1.42+f*5.);
float band=pow(ss(.5+.5*cos(pos.y*1.524+abs(pos.x)*.891-f*2.)),12.);
c+=mix(gold,aqua,back)*(.219*rim+.277*pin*chain+.183*band);
c+=gold*ss(.13+grain-.86)*.36*detail;
vec2 st=vec2(abs(pos.x)-7.76,pos.y+.19+.25*abs(pos.x));
float d=length(st*vec2(.8,1.));
float meridian=min(abs(d-4.05),abs(d-4.69));
float sun=1.-smoothstep(.61,1.28,d);
float rays=smoothstep(.962,1.,cos(12.*atan(st.y,st.x)))*(1.-smoothstep(1.,3.29,d));
c+=back*(gold*(sun+.41*rays+.65*(1.-smoothstep(.042,.222,meridian)))+aqua*.06*chain);
if(manifest<.91)c+=gold*(1.-manifest)*.65;
}else{
c*=.94+.24*cos(f*7.+number)+.5*rim;
c+=gold*.143;
}
frag=vec4(colorFog(c,p),1.);
}`},A=(n,o)=>[n[0]+o[0],n[1]+o[1],n[2]+o[2]],B=(n,o)=>[n[0]-o[0],n[1]-o[1],n[2]-o[2]],G=(n,o)=>[n[0]*o,n[1]*o,n[2]*o];var H=(n,o)=>[n[1]*o[2]-n[2]*o[1],n[2]*o[0]-n[0]*o[2],n[0]*o[1]-n[1]*o[0]],O=n=>G(n,1/(Math.hypot(...n)||1));var D=[0,1,0];var Q=[0,0,1],C=2*Math.PI,l=null,q=0;function W(){let n=new ArrayBuffer(l.buffer.byteLength*2);new Uint8Array(n).set(new Uint8Array(l.buffer)),l=new Float32Array(n,l.byteOffset)}function V(n,o,M,y,f,P){l[q++]=n[0],l[q++]=n[1],l[q++]=n[2],l[q++]=o[0],l[q++]=o[1],l[q++]=o[2],l[q++]=M,l[q++]=y,l[q++]=f,l[q++]=P}function j(n,o,M,y,f=0,P,v,w){q+30>l.length&&W();let x=P||O(H(B(o,n),B(M,n))),r=(y>>16&255)/255,h=(y>>8&255)/255,u=(y&255)/255;V(n,x,r,h,u,f),V(o,v||x,r,h,u,f),V(M,w||x,r,h,u,f)}function _(n,o,M,y,f,P=0){j(n,o,M,f,P),j(n,M,y,f,P)}function $(n){let o=O(H(Math.abs(n[1])>.999?Q:D,n));return[o,H(n,o)]}function E(n,o,M,y,f,P){let v,w,x;for(let r=0;r<n.length;r++){let h=O(B(n[Math.min(n.length-1,r+1)],n[Math.max(0,r-1)])),u=x?O(H(x,h)):$(h)[0],g=H(h,u);x=g;let b=[],i=[],d=n[r];for(let t=0;t<f;t++){let s=C*t/f,e=A(G(u,Math.cos(s)),G(g,Math.sin(s)));i.push(e),b.push(A(d,G(e,typeof o=="number"?o:o[r])))}for(let t=0;t<f;t++){let s=(t+1)%f;r>0&&(j(v[t],v[s],b[s],M,y,w[t],w[s],i[s]),j(v[t],b[s],b[t],M,y,w[t],i[s],i[t])),P&&t>=1&&s>0&&(r||j(b[0],b[s],b[t],M,y),r===n.length-1&&j(b[0],b[t],b[s],M,y))}v=b,w=i}}function tt(n,o,M,y,f=0,P=7,v=M){E([n,o],[M,v],y,f,P,!0)}function I(n,o,M,y=0,f=5){E(n,o,M,y,f,!1)}function F(n,o,M,y=0,f=12,P=8){typeof o=="number"&&(o=[o,o,o]);let v,w;for(let x=0;x<=P;x++){let r=C*.5*x/P,h=Math.cos(r),u=Math.sin(r),g=[],b=[];for(let i=0;i<f;i++){let d=C*i/f,t=Math.cos(d)*u,s=Math.sin(d)*u;g.push(A(n,[t*o[0],h*o[1],s*o[2]])),b.push(O([t/o[0],h/o[1],s/o[2]]))}if(x)for(let i=0;i<f;i++){let d=(i+1)%f;x>1&&j(v[i],v[d],g[d],M,y,w[i],w[d],b[d]),x<P&&j(v[i],g[d],g[i],M,y,w[i],b[d],b[i])}v=g,w=b}}var U=[-1,1];function nt(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function ot(n,o,M=!0){let y=q/10,f=new Uint32Array(l.buffer,l.byteOffset,l.length),P=l.byteOffset/20,v=new Int32Array(4096).fill(-1),w=new Uint8Array(y),x=0;for(let h=0,u=0;h<y;h++,u+=10){let g=n[h]??237,b=f[u]^f[u+1]^f[u+2],i=Math.imul(b,2654435761)>>>20,d=v[i];if(d>=0&&w[d]===g){let t=0;for(;t<10&&f[u+t]===f[d*10+t];)t++;if(t===10){o[h]=P+d;continue}}o[h]=P+x,v[i]=x,w[x]=g;for(let t=0;t<10;t++)f[x*10+t]=f[u+t];x++}let r=new Uint8Array(l.buffer,l.byteOffset,x*20);for(let h=0;h<x;h++){let u=h*10,g=h*20,b=l[u+3],i=l[u+4],d=l[u+5],t=l[u+9],s=M&&t%10===9,e=s?127:127/(Math.sqrt(b*b+i*i+d*d)||1);for(let a=0;a<3;a++)f[h*5+a]=f[u+a],r[g+16+a]=Math.round(l[u+6+a]*255);r[g+12]=Math.round(b*e),r[g+13]=Math.round(i*e),r[g+14]=s?d:Math.round(d*e),r[g+15]=t,r[g+19]=w[h]}return r.byteLength}function st(){let v=nt(76032),w=[];l=new Float32Array(81e3*10),q=0;let x=0;function r(t){let s=q/10-x;w.push([t,x,s]),x+=s}function h(t,s,e){let a=Math.abs(t),c=a/25,p=9.84-a*(.234+.0128*a),N=-11.78+8.06*(1-Math.exp(-.17*a))+.88*Math.sin(a/5),m=p+(N-p)*s,z=Math.pow(Math.max(0,1-c*c),.63),k=Math.pow(Math.max(0,Math.sin(s*Math.PI)),.57),R=(.57+2.42*Math.exp(-.027*a*a))*k*z*e*(e===1?1:.729);return[t,R+.325*z-.116*a+.00271*a*a,m]}for(let t of U){for(let c=0;c<25;c++)for(let p=0;p<16;p++)for(let N of U){let m=(z,k)=>h(t*(c+z),(p+k)/16,N);_(m(0,0),m(0,1),m(1,1),m(1,0),N===1?2106417:11826758,6)}for(let c of[0,1]){let p=Array.from({length:38},(N,m)=>h(25*t*m/37,c,1));I(p,.086,15115340,2,5)}let s=(c,p)=>{let N=p*Math.PI*(1.04+c*.69)+c*.95,m=.93-.37*c;return[t*(3.18-.72*c+.278*Math.sin(4*c)+m*Math.cos(N)),.14+.47*Math.sin(4.25*c)-c*1.03+m*Math.sin(N),7.13+6.127*c+.23*p]};for(let c=0;c<12;c++){let p=c/12,N=(c+1)/12;for(let m=0;m<8;m++){let z=m/8,k=(m+1)/8;_(s(p,z),s(p,k),s(N,k),s(N,z),c%3===0?12159057:m<3?1529435:2106417,2)}for(let m of[0,1])tt(s(p,m),s(N,m),.074,16763504,5,5)}let e=[t*4.09,.339,7.693];F(e,[1.24,1.05,1.58],2106417,0,14,7);let a=A(e,[t*.48,.083,1.01]);F(a,[.753,.723,.64],15115340,2,12,6),F(A(a,[t*.096,0,.159]),[.659,.589,.557],12072483,0,12,6),F(A(a,[t*.19,0,.309]),[.51,.487,.41],16763504,5,14,7),F(A(a,[t*.286,0,.552]),[.133,.363,.209],2106417,0,9,5);for(let c=0;c<5;c++){let p=Array.from({length:9},(N,m)=>{let z=h(t*(.75+.72*m),.251+c*.062-.072*Math.sin(m*Math.PI/8),-1);return z[1]-=.257,z});I(p,.13,2106417,0,6),I(p.map(N=>A(N,[0,-.073,.067])),.049,15115340,2,6)}}let u=Array.from({length:17},(t,s)=>[.36*(s-8),.16+.009*(s-8)**2,9.48+.006*(s-8)**2]);I(u,.42,2106417,0,8);for(let t of U)I(u.map(s=>A(s,[0,.34*t,.247])),.101,15115340,2,6);I(u.map(t=>A(t,[0,-.12,.394])),.062,16763504,5,5);let g=Array.from({length:39},(t,s)=>[0,.43+.26*Math.sin(.15*s),-7.56-s*.74]);I(g,g.map((t,s)=>.702*Math.exp(-s*.178)+.094),2106417,0,7);for(let t of U)I(g.map(([s,e,a],c)=>[s+.17*Math.sin(c*.68)*t,e+.173*Math.cos(c*.68)*t,a]),.057,15115340,2,5);for(let t=-1;t<=1;t++){let s=(e,a)=>[t*(1+e*.045)+.52*Math.sin(e*.47+t)+a*.37,.49*Math.cos(e*.32+t),-9.3-e*.912];for(let e=0;e<22-3*Math.abs(t);e++)_(s(e,-1),s(e,1),s(e+1,1),s(e+1,-1),e%7===0?16763504:t?12072483:15785393,e%7===0?5:0)}r(80);for(let t of U)for(let s of U)for(let e=0;e<25;e++)for(let a=0;a<16;a++){let c=(L,T,K)=>A(h(t*(e+L),(a+T)/16,s),[0,s*K,0]),p=v(),N=Math.floor(v()*249),m=s===1?p<.32?3167848:p<.6?2441041:p<.88?2507601:9593668:p<.16?11702375:p<.37?16311743:p<.7?14140057:14931642,z=c(.046,.025,.063),k=c(.951,.025,.06),R=c(.026,.96,.088),S=c(.977,.99,.104+.155*v()),J=c(.495,.435,.162);for(let[L,T]of[[z,k],[k,S],[S,R],[R,z]])j(L,T,J,m,N)}r(81);for(let t=0;t<192;t++){let s=.275+v()*.4,e=(a,c,p=0)=>[s*a,s*c,p];_(e(-1,-.64),e(1,-.64),e(1,.64),e(-1,.64),t%4?15785393:8705485,t);for(let a of U)j(e(-1,.64,.018*a),e(1,.64,.018*a),e(0,-.181,.044*a),12492140,t),_(e(-.14,0,.056*a),e(0,.14,.056*a),e(.14,0,.056*a),e(0,-.14,.056*a),12072483,t)}r(82);let b=new Uint32Array(q/10),i=ot(new Uint8Array(0),b,!1),d=l.buffer.transferToFixedLength?.(i)??l.buffer;return{details:w,vertices:new Uint8Array(d,0,i),indices:b,lamps:new Float32Array,counts:[0]}}self.onmessage=({data:n})=>{if(n!==X)throw new Error("Journey mismatch");self.postMessage({sources:Z});let o=Y();self.postMessage(o,[o.vertices.buffer,o.indices.buffer,o.lamps.buffer]),self.close()};})();
