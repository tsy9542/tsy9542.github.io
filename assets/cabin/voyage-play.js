function Va(G){let P=G?"BOW":"\u8239\u9996",X=G?"STERN":"\u8239\u5C3E";return`<figure id="chart" hidden>
    <svg viewBox="-56 -13.5 106 30" aria-hidden="true">
      <g stroke="#947754" stroke-width=".19">
        <path d="M-52-8h11M-42 6.6h-10m5 1.4h10M37-8h11M41 7h6m-9 1.4h6"/>
        <path d="M-54 0Q-43-9-21-10.3Q9-11.5 28-10.1Q46-8.8 48 0Q46 8.8 28 10.1Q9 11.5-21 10.3Q-43 9-54 0Z" fill="#101d21" stroke="#d8ba84" stroke-width=".31"/>
        <path d="M-52 0Q-40-8.8-20-9.6Q9-10.8 28-9.4Q45-8.1 47 0Q45 8.1 28 9.4Q9 10.8-20 9.6Q-40 8.8-52 0Z"/>
        <path d="M-55 0H49" stroke-dasharray="2 .94"/>
        <g id="lowerPlan">
          <path d="M-38-3L-33-4.5H-20V4.5H-33L-38 3ZM25-4.5H33L39-3V3L33 4.5H25Z" fill="#2b2926"/>
          <path d="M-34-4V4M-30-4V4M-25-4V4M29-4V4M33-4V4M36-3V3"/>
          <rect x="-7.3" y="-5.9" width="7.7" height="11.8" fill="#68352e"/>
          <rect x=".4" y="-5.9" width="7.7" height="11.8" fill="#264962"/>
          <rect x="8.1" y="-5.9" width="7.7" height="11.8" fill="#265347"/>
          <path d="M-6-1H-1V1H-6ZM10-1H14V1H10ZM-15-6.5H-11V-4.7H-15ZM18 4.6H21.4V6.5H18Z"/>
          <circle cx="4.25" r="2"/>
          <path d="M-3.45-6.7V6.7M4.25-6.7V6.7M11.95-6.7V6.7" stroke-dasharray=".7 .65" stroke="#e9c58d"/>
          <path d="M2 10L-4 15M6 10L-.5 15"/>
        </g>
        <g id="upperPlan" stroke="#dbb77b">
          <rect x="-7.3" y="-8.19" width="23.1" height="16.38" fill="#213239"/>
          <path d="M-7.3-3.1H1.2V3.1H-7.3ZM7.3-3.1H15.8V3.1H7.3Z" fill="#284540"/>
          <circle cx="-3.15" r="1.21"/><circle cx="4.25" r="2"/><circle cx="11.65" r="1.21"/>
          <path d="M-1-5H13M-4 5H10M4.25-5V5" stroke-dasharray=".73 .64"/>
        </g>
        <g stroke="#f2bd73" stroke-width=".17">${[1,-1].map(Q=>`<g transform="translate(4.25 0) scale(${Q}) translate(2.1 7.34)">
      <rect y="-.85" width="6.24" height="1.7" fill="#9c4e35"/>
      <path d="M.6-.65V.65M1.35-.65V.65M2.1-.65V.65M2.85-.65V.65M3.6-.65V.65M4.35-.65V.65M5.1-.65V.65M5.85-.65V.65"/>
    </g>`).join("")}</g>
      </g>
      <g fill="#d3b785" stroke="none" font-size="3.3" text-anchor="middle" letter-spacing=".36">
        <text x="-46.5" y="-9.4">${P}</text><text x="42.5" y="-9.4">${X}</text>
      </g>
      <g id="chartPoint" stroke="#191615" stroke-width=".37" fill="#fff3bd">
        <circle r="2.9" opacity=".28"/><circle r="1.32" fill="#fffbe5"/>
        <path d="M-1.42-1.91L0-4.87L1.42-1.91L0-2.46Z"/>
      </g>
    </svg>
    <figcaption id="where"></figcaption>
  </figure>`}function Xn(G){let P=(A,E)=>G?E:A,X=G?"/en/cabin/":"/cabin/",_=A=>`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${A}</svg>`,Q=A=>`title="${A}" aria-label="${A}"`;return`<main aria-labelledby="name">
  <canvas id="scene" aria-label="${P("\u672A\u520A\u865F\u7B2C\u4E09\u4EBA\u7A31\u63A2\u7D22","Explore The Unpublished in third person")}" aria-describedby="controls"></canvas>
  <div id="veil" aria-hidden="true"></div>
  <header>
    <a id="returnCabin" href="${X}#from-unpublished" aria-keyshortcuts="Escape" ${Q(P("\u8FD4\u56DE\u5C0F\u5C4B","Return to the cabin"))}>${_('<path d="M20 12 H4 M11 5l-7 7 7 7"/>')}<span>${P("\u5C0F\u5C4B","Cabin")}</span></a>
    <h1 id="name">${P("\u672A\u520A\u865F","The Unpublished")}</h1><span id="place" hidden aria-live="polite"></span>
  </header>
  <nav id="actions" aria-label="${P("\u63A2\u7D22\u5DE5\u5177","Exploration controls")}" hidden>
    <button id="issue" hidden aria-haspopup="dialog" aria-controls="panel" ${Q(P("\u95B1\u8B80\u672A\u520A\u865F\u7B2C\u3007\u671F","Read issue No. 0"))}>${_('<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14"/><path d="m7 8 1 2 1 1-1 1-1 2-1-2-1-1 1-1Z"/>')}</button>
    <button id="orbit" aria-keyshortcuts="V" aria-pressed="false">${_('<path d="m3 15 9-3 9 3-3 5H6ZM12 2v10M12 3l7 8-7-2ZM10 5v5l-5 2Z"/>')}<span id="orbitText">${P("\u770B\u5168\u8239","View ship")}</span></button>
    <button id="portrait" ${Q(P("\u8FD1\u770B\u7CBE\u9748","View the spirit"))} aria-pressed="false">${_('<path d="M7 12 12 2l5 10c3 5 2 9-5 9s-8-4-5-9ZM7 12q5 2 10 0M12 2 6 9l-2 6"/><path d="M10.5 16v1m3-1v1" stroke-width="1.8"/>')}</button>
    <button id="sound" ${Q(P("\u74B0\u5883\u97F3","Ambient sound"))} aria-pressed="false">${_('<path d="M4 9h3l5-4v14l-5-4H4Z"/><path id="audioIcon" d="m16 10 5 5m0-5-5 5"/>')}</button>
    <button id="help" aria-haspopup="dialog" aria-controls="panel" aria-keyshortcuts="H" ${Q(P("\u822A\u884C\u6307\u5357","Voyage guide"))}>${_('<circle cx="12" cy="12" r="9"/><path d="m7 17 3.4-6.6L17 7l-3.4 6.6Z"/><circle cx="12" cy="12" r=".7"/>')}</button>
  </nav>
  <div id="stick" aria-hidden="true" hidden><div id="thumb"></div></div>
  <p id="controls" class="sr">${P("\u7528\u65B9\u5411\u9375\u6216 WASD \u79FB\u52D5\u3002Q \u548C R \u8F49\u5411\u3002\u6309 H \u67E5\u770B\u6307\u5357\uFF0C\u6309 Esc \u56DE\u5C0F\u5C4B\u3002","Move with WASD or the arrow keys. Turn with Q and R. Press H for the guide or Escape to return to the cabin.")}</p>
  <div id="discovery" role="status" hidden></div>
  <div id="hint" role="status"></div>
  <button id="act" aria-keyshortcuts="E" aria-haspopup="dialog" aria-controls="panel" hidden></button>
  <dialog id="panel" aria-labelledby="heading" aria-describedby="text">
    <div id="mark"></div><h2 id="heading"></h2>
    <div id="leaves" tabindex="0" role="region" aria-labelledby="heading">
      ${Va(G)}
      <div id="text"></div>
    </div>
    <footer>
      <button id="restart">${P("\u56DE\u5230\u77F3\u968E","Back to the steps")}</button>
      <button id="board">${P("\u524D\u5F80\u7532\u677F","Go to the deck")}</button>
      <button id="stairs">${P("\u524D\u5F80\u6A13\u68AF","Find the stairs")}</button>
      <button id="close" autofocus>${P("\u7E7C\u7E8C","Resume")}</button>
    </footer>
  </dialog>
  <div id="curtain">
    <div>
      ${_('<path d="M12 1C11 9 9 11 1 12c8 1 10 3 11 11 1-8 3-10 11-11-8-1-10-3-11-11Z"/><circle cx="12" cy="12" r="2"/>')}
      <div id="loading" role="status">${P("\u6B63\u5728\u8F09\u5165\u672A\u520A\u865F\u2026","Loading The Unpublished\u2026")}</div>
      <noscript>${P("\u8ACB\u555F\u7528 JavaScript \u4E26\u91CD\u65B0\u6574\u7406\u9801\u9762\u3002","Enable JavaScript and reload the page.")}</noscript>
      <a id="retry" href="${X}unpublished/">${P("\u91CD\u65B0\u8F09\u5165","Reload")}</a>
    </div>
  </div>
</main>`}function Yn(G,P,X){let _=document.createElement("link");return _.rel="stylesheet",_.href=P,new Promise((Q,A)=>{X.throwIfAborted();let E=()=>A(X.reason);X.addEventListener("abort",E,{once:!0}),_.onload=()=>{X.removeEventListener("abort",E),Q()},_.onerror=()=>A(new Error("Voyage stylesheet unavailable")),G.append(_,document.createRange().createContextualFragment(Xn(document.documentElement.lang.startsWith("en"))))})}var qe={ao:"/assets/cabin/voyage-ao.bin?v=9bf991bd798b",noise:"/assets/cabin/voyage-noise.bin?v=43bee01f8d81",etching:"/assets/cabin/voyage-etching.webp?v=33928433d411",sky:"/assets/cabin/voyage-sky.webp?v=9dd00e374eec",floor:"/assets/cabin/voyage-floor.webp?v=2907a8accaf5",sea:"/assets/cabin/voyage-sea.m4a?v=c1608f7639f2",hatch:"/assets/cabin/voyage-hatch.m4a?v=58706598252d",worker:"/assets/cabin/voyage-shapes.js?v=dec9dc62426e"},Kn={"air.f":`in vec2 st;
in vec4 ink;
flat in int effect;
uniform sampler2D plates;
out vec4 frag;
void main(){
 float mask;
 if(effect==0){
   float t=.5*st.y+.5;
   float dust=field(vec2(55.*st.x,st.y*8.)+vec2(cos(phase()),sin(phase()))*2.);
   float rays=ss(.75+.46*dust-.64*exp(-sq(st.x*10.)));
   mask=exp(-3.76*sq(st.x))*rays*sq(1.-t)*smoothstep(0.,.083,t);
 }else if(effect==1){
   float d=dot(st,st);
   mask=.22*exp(-3.79*d)+.79*exp(-13.*d);
 }else if(effect==2){
   mask=exp(-4.34*dot(st,st))*(.46+field(st*63.));
 }else{
   mask=texture(plates,(vec2(5.5,5.5)+st*.49)*.125).r;
 }
 frag=vec4(ink.rgb,ink.a*mask);
}
`,"air.v":`// One room-length ribbon of light per porthole, then dust in the two
// storeys, steam from the spout and windfall in the maple grove.
out vec2 st;
out vec4 ink;
flat out int effect;
uniform vec4 tales;
void main(){
 int id=gl_VertexID/6;
 float i=float(id),f=phase();
 vec2 q=quadID(gl_VertexID);
 st=q;
 vec3 right=rightVec(),up=cross(right,dir);
 float a=H(i+.15),b=H(i+71.3),c=H(i+46.8);
 vec3 center;
 vec3 diff;
 if(id<12){
   effect=0;
   float x=-3.45+7.7*float(id/4);
   float s=id%2==0?-1.:1.;
   float k=id%4<2?-1.:1.;
   vec3 sill=vec3(x+2.57*k,15.283,5.714*s);
   vec3 ray=vec3(-.888*k,-1.626,-2.648*s);
   float t=.5+.5*q.y;
   vec3 wing=cross(eye-sill,ray);
   float angle=length(wing)/max(.1,length(eye-sill)*length(ray));
   center=sill+ray*t;
   diff=wing/max(.001,length(wing))*q.x*mix(.393,.774,t);
   ink=vec4(.49,.729,.916,.172*smoothstep(.08,.63,angle));
   ink.a*=1.-smoothstep(5.,7.35,abs(eye.z));
   ink.a*=1.-smoothstep(3.63,6.9,abs(hero.x-x));
   if(hero.y>15.46)ink.a=0.;
 }else if(id<204){
   effect=1;
   int room=(id-12)/32;
   bool high=room>=3;
   float x=4.25+(high?7.4:7.7)*float(room%3-1);
   float z=(c-.5)*(high?5.67:9.93);
   center=vec3(x+(a-.5)*5.483,(high?18.31:14.)+2.82*b,z);
   center+=vec3(.213*sin(f*2.+i),.18*sin(f*3.+i*4.),.192*cos(f+i));
   float r=.012+.019*H(i-.33);
   diff=r*(q.x*right+q.y*up);
   float pulse=.71+.29*cos(f*5.+i*3.1);
   ink=vec4(abs(z)>3.3?vec3(.71,.89,1.):vec3(1.,.775,.432),pulse*.746);
   ink.a*=1.-smoothstep(5.,10.,distance(eye,center));
   if(high!=(hero.y>16.74))ink.a=0.;
 }else if(id<220){
   effect=2;
   float age=fract(i/16.+time*.65);
   center=vec3(-11.602,15.011,-5.907);
   center+=vec3(.083*sin(9.*age+f*3.)+.122*age,.73,.056*cos(f*2.+9.*age))*age;
   float r=.036+.126*age;
   diff=r*(q.x*right+q.y*up);
   ink=vec4(.826,.883,.85,.248*sin(age*PI));
   ink.a*=1.-smoothstep(4.7,8.8,distance(eye,center));
   if((eye.z-hero.z)*(center.z-hero.z)>0.&&abs(hero.z+5.6)>1.)ink.a=0.;
 }else{
   effect=3;
   float t=fract(i/42.+time*(c>.53?.15:.10));
   float s=id%2==0?-1.:1.;
   float wind=1.34*sin(f*4.+a*TAU+t*5.);
   center=vec3(-45.46+4.89*t+1.3*b,20.95-.7*b-4.55*t,s*(3.47+wind-2.53*t));
   center.y+=.135*sin(t*23.+i);
   float turnAngle=f*6.+a*TAU;
   vec2 u=turn(q,turnAngle);
   diff=(.061+.071*b)*(right*u.x+up*u.y*cos(t*14.7+i)+dir*u.y*sin(t*14.7+i));
   ink=vec4(mix(vec3(.732,.169,.072),vec3(.98,.583,.173),b),smoothstep(0.,.14,t));
   ink.a*=1.-smoothstep(.773,1.,t);
   ink.rgb+=vec3(.22,.296,.13)*tales.x;
   ink.a*=1.-smoothstep(10.,16.,distance(eye,center));
 }
 ink.a*=smoothstep(.42,1.62,distance(eye,center));
 gl_Position=effect!=0&&ink.a<.003?vec4(2.,2.,2.,1.):project(center+diff);
}
`,base:`uniform vec3 eye,dir;
uniform vec2 proj; // inverse focal distance in units of half height, aspect
uniform vec4 hero; // xyz,yaw
uniform vec4 run; // phase, amplitude, lamp, magic
uniform vec4 sentry; // censor's lens pivot and tracking strength
uniform int part;
uniform sampler2D clouds,noiseMap;
uniform float time,reply;
const float PI=3.1415926536;
const vec3 seaHaze=vec3(.329,.395,.425);
const vec3 eclipse=normalize(vec3(.435,.279,-.856));
const float TAU=6.283185307;
float sq(float x){return x*x;}
float ss(float x){return clamp(x,0.,1.);}
float H(float x){return fract(sin(x*63.071)*23047.62);}
float field(vec2 u){return texture(noiseMap,u/256.).r;}
float grit(vec2 u){return texture(noiseMap,u/256.).g;}
vec2 turn(vec2 p,float r){float c=cos(r),s=sin(r);return mat2(c,s,-s,c)*p;}
float phase(){return time*.31415926536;}
// Cut the old houses and everything mounted on them at the same plane.
// On the open promenade the lens has a clear view along the houses.
bool cutHouse(vec3 p){
 if(run.z<.5||hero.y<=13.||p.y<=hero.y+.07)return false;
 float side=eye.z*hero.z>0.?min(abs(eye.z),abs(hero.z)):0.;
 float cutoff=.47+8.*smoothstep(5.73,6.92,side);
 return dot(p.xz-hero.xz,normalize(eye.xz-hero.xz))>cutoff;
}
vec3 rightVec(){return normalize(cross(dir,vec3(0.,1.,0.)));}
vec4 project(vec3 v){
 vec3 r=rightVec(),delta=v-eye;
 float z=dot(delta,dir);
 return vec4(dot(delta,r)/proj.x/proj.y,dot(delta,cross(r,dir))/proj.x,z*1.00018-.18,z);
}
vec2 quadID(int id){
 int j=id%6;
 return vec2(j==1||j==2||j==4?1.:-1.,j>=2&&j!=3?1.:-1.);
}
vec3 colorFog(vec3 c,vec3 p){
 float dist=distance(p,eye);
 float fog=dist*(.00126+.00195*exp(-max(0.,p.y)*.186));
 float mist=1.-exp(-fog*fog*2.7-.34*fog);
 return mix(c,seaHaze,mist);
}
float seaHeight(vec2 q){
 float f=phase();
 return .32*sin(dot(q,vec2(.387,.285))+4.*f)+.22*sin(dot(q,vec2(-.48,.76))+6.*f)+.115*sin(dot(q,vec2(.855,1.157))+8.*f)+.104*sin(dot(q,vec2(1.48,-.52))+8.*f);
}
`,"glow.f":`in vec2 st;
out vec4 frag;
void main(){
 float d=dot(st,st);
 float halo=(.112*exp(-d*4.5)+.21*exp(-d*35.))*(1.-smoothstep(.7,1.,d));
 frag=vec4(1.,.54,.156,halo);
}
`,"glow.v":`layout(location=0) in vec3 source;
layout(location=1) in float radius;
out vec2 st;
void main(){
 vec2 uv=quadID(gl_VertexID);
 vec3 p=source;
 if(run.z<.5)p.y+=.26*sin(phase()*4.-.63);
 vec3 view=normalize(eye-p);
 float q=radius*(1.+.025*sin(phase()*27.+p.x));
 vec3 r=rightVec();
 p+=view*min(.6,radius*.34)+q*(uv.x*r+uv.y*cross(r,dir));
 st=uv;
 gl_Position=project(p);
 // Do not project a room light over the player when the camera backs
 // directly into a lamp or through the orrery.
 if((radius<1.1||distance(source,eye)<5.4) && run.z>.5 && (distance(source,eye)<1.32 ||
   dot(source.xz-hero.xz,normalize(eye.xz-hero.xz))>.25))gl_Position=vec4(2.,2.,2.,1.);
}
`,"hatch.f":`uniform sampler2D floorArt;
uniform float opening;
in vec2 screen;
out vec4 frag;

float edgeBox(vec2 q, vec2 halfsize){
    vec2 v=abs(q)-halfsize;
    return max(v.x,v.y);
}
vec3 oak(vec2 p){
 vec2 uv=p/size;
 vec2 excess=abs(uv-.5)-.5;
 float dim=max(excess.x,excess.y);
 return texture(floorArt,abs(mod(uv+1.,2.)-1.)).rgb*(1.-.93*smoothstep(-.10,.24,dim));
}
void main(){
    float d=opening;
    float pushIn=smoothstep(1.74,5.20,d);
    float lean=smoothstep(.0,2.3,d);
    float angle=1.375*smoothstep(.26,2.30,d)+.009*exp(-sq((d-2.17)/.1))*lean;
    float co=cos(angle);
    float si=sin(angle);
    float scale=1.02+.046*lean+2.45*pow(pushIn,2.);
    vec2 center=vec2(763.,511.);
    vec2 q=screen*mid;
    q.x/=frame.y;
    q*=mix(min(frame.y,1.42),1.,smoothstep(1.9,4.9,d))*step(frame.y,1.)+max(1.,min(1.64,frame.y*.575))*(1.-step(frame.y,1.));
    q=q/scale+vec2(2.3*cos(a*2.),1.54*sin(a*3.))*(1.-pushIn);
    vec2 p=center+q;
    vec2 halfSize=vec2(391.,372.);
    float panel=edgeBox(q,halfSize);
    float cold=smoothstep(.13,.91,d);
    float flare=bell((p-vec2(780,992))/vec2(372,163))*(.27+.2*sin(6.*a));
    float hue=.93+.037*sin(4.*a)+.015*sin(11.*a)+.012*sin(23.*a);
    vec3 c=oak(p)*hue;
    vec3 blue=vec3(.36,.64,.89);
    float alpha=1.;
    if(panel>0.){
        c+=blue*exp(-abs(panel)*.076)*(.115*cold+.10*flare);
        c+=blue*exp(-abs(panel)/64.)*(cold*.17+.25*flare);
        c*=1.-.71*pushIn;
        float sh=1.-smoothstep(-8.,38.,max(abs(q.x)-391.-si*80.,abs(q.y)-372.));
        c*=1.-.37*sh*si*(1.-smoothstep(15.,275.,q.y));
    }else{
        // The shaft has a timber rim, a blackened lower course and mist beyond.
        float gap=-panel;
        float side=step(abs(q.y)-halfSize.y,abs(q.x)-halfSize.x);
        float u=mix(q.x,q.y,side)/(1.-gap/422.);
        float grain=f(vec2(u*.55,gap*3.6))*.68+.32*rnd(vec2(u*.34,gap*.69));
        float band=smoothstep(1.,3.,gap)*(1.-smoothstep(26.,29.,gap));
        float b2=smoothstep(29.,31.,gap)*(1.-smoothstep(73.,76.,gap));
        float seam=exp(-sq((gap-28.)/2.2))+.49*exp(-sq((gap-71.)/2.2));
        float rim=exp(-sq((gap-1.)/1.2));
        vec3 wall=vec3(.028,.031,.035)+vec3(.042,.046,.051)*grain;
        wall+=vec3(.23,.145,.073)*grain*band*(1.-pushIn);
        wall+=blue*(.14*grain*b2+.14*rim+.077*seam)*cold;
        float smoke=f(p*.4+vec2(-t*12.8,0.)+orbit(9.,3.));
        c=mix(wall,vec3(.021,.04,.053)+vec3(.088,.13,.16)*smoke,smoothstep(71.,94.,gap));
        float hole=smoothstep(74.,90.,gap)*(.08+.92*smoothstep(77.,205.,gap));
        float sky=hole*smoothstep(.93,3.85,d);
        alpha=1.-mix(sky,1.,smoothstep(3.67,5.20,d));
        c*=.37+.63*cold;
    }
    // Intersect the view ray with the thick oak panel rotating about its two hinges.
    float eye=2050.;
    float front=744.;
    float height=26.;
    float den=co+q.y*si/eye;
    float along=(q.y+372.)/max(.001,den);
    float dy=q.y+372.;
    float z=1.-along*si/eye;
    float xo=q.x*z;
    float bottom=(-372.+front*co)/(1.-front*si/eye);
    float backY=(-372.+front*co+height*si)/(1.-(front*si-height*co)/eye);
    float edgeX=abs(q.x)*(1.-front*si/eye);
    float onFace=max(abs(xo)-391.,max(-dy,q.y-bottom));
    float onLip=max(edgeX-391.,max(bottom-q.y,q.y-backY));
    float rimFade=1.-smoothstep(3.6,4.7,d);
    if(onLip<.7 && angle>.001 && rimFade>0.){
        float g=f(vec2(xo*.76,dy*3.2));
        float edge=exp(-sq((q.y-bottom)/1.4));
        vec3 wood=vec3(.022,.016,.012)+vec3(.165,.117,.077)*(g*.64+.36*rnd(vec2(xo*.24,dy)));
        wood+=vec3(.25,.115,.044)*edge+blue*pow(sat((q.y-bottom)/(max(.01,backY-bottom))),5.)*.14;
        c=mix(c,wood,1.-smoothstep(.0,.67,onLip));
        alpha=max(alpha,(1.-smoothstep(.0,.67,onLip))*rimFade);
    }
    if(onFace<.7 && rimFade>0.){
        vec2 st=vec2(xo+center.x,139.+along);
        vec3 lid=oak(st);
        float shine=exp(-sq((st.y-783.+st.x*.18-660.*si)/56.));
        float A=1.-smoothstep(.0,.67,onFace);
        vec2 g=st-vec2(762,766);
        float gold=smoothstep(.21,.64,lid.r);
        float glint=smoothstep(.61,1.,sin(3.*a+g.x*.014+g.y*.007));
        lid+=vec3(1.,.75,.38)*gold*(.26*glint+.073)*bell(g/105.);
        lid+=vec3(.46,.28,.13)*shine*si*(.13+gold);
        lid*=hue*(1.-.71*si);
        lid+=blue*.052*si*pow(sat(along/744.),4.);
        c=mix(c,lid,A);
        alpha=max(alpha,A*rimFade);
    }
    float vignette=1.-.42*smoothstep(.39,1.76,dot(screen,screen));
    c*=vignette;
    c+=vec3(.65,.39,.18)*.054*bell((p-vec2(328,286))/vec2(407,504))*(1.-lean);
    frag=vec4(c,alpha);
}
`,"hatch.v":`out vec2 screen;
void main(){
    screen=corner(gl_VertexID);
    gl_Position=vec4(screen*vec2(1,-1),0.,1.);
}
`,hatchBase:`uniform float t;
uniform vec2 look, frame;
uniform sampler2D art;
uniform sampler2D noiseMap;
const float pi=3.14159265359, tau=2.*pi;
const vec2 size=vec2(1536.,1024.), mid=vec2(768.,512.);
const float lens=1275.;
#define a (t*.314159265359)
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float bell(vec2 p){return exp(-dot(p,p));}
float event(float at,float duration){return exp(-sq((t-at)/duration));}
float lightning(){
    return .58*event(4.91,.26)+.84*event(5.29,.5)+.48*event(15.725,.26)+.31*event(16.3,.58);
}
vec2 rot(vec2 p,float r){float c=cos(r),s=sin(r);return mat2(c,s,-s,c)*p;}
vec3 col(vec2 p){return texture(art,p/size).rgb;}
float f(vec2 p){return texture(noiseMap,p*.00390625).r;}
float rnd(vec2 p){return texture(noiseMap,p*.00390625).g;}
vec2 orbit(float r,float n){return vec2(cos(a*n),sin(a*n))*r;}
float hash(float x){vec3 p=fract(vec3(x)*vec3(.1031,.1030,.0973)); p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float heave(){return .61*sin(a*4.+.22)+.27*sin(a*6.-1.5)+.15*sin(a*9.+.1);}
float roll(){return .7*cos(a*4.-.65)+.34*sin(a*7.-.17)+.13*sin(a*10.+1.);}
float push(){return .5-.5*cos(a);}
vec3 camera(){
    return vec3(.019*sin(a*2.+.4)+.011*cos(4.*a)+.047*look.x, -.0095*heave()+.024*look.y,.003+.044*push());
}
vec2 shift(){
    return vec2(12.*cos(a*2.+1.1)+7.*roll()+41.*look.x,6.*sin(4.*a+1.2)+4.*sin(3.*a)+8.*push()+21.*look.y);
}
vec2 lensRoll(vec2 p){
    return mid+rot(p-mid,.013*roll()+.003*look.x);
}
vec4 clipPos(vec2 p,float z){
    vec2 q=(p-mid)/mid;
    q.x-=frame.x;
    q.x*=frame.y;
    return vec4(q*vec2(1,-1)*z,0.,z);
}
vec2 project(vec3 world){
    vec3 c=world-camera();
    return lensRoll((c.xy*lens/c.z)+mid+shift());
}
vec3 atDepth(vec2 p,float d){return vec3((p-mid)*(d/lens),d);}
vec2 grid(int id, int width, int height){
    int i=id/6, j=id%6;
    ivec2 v=ivec2(i%width,i/width);
    v.x+=(j==1||j==2||j==4)?1:0;
    v.y+=(j==2||j==4||j==5)?1:0;
    return vec2(v)/vec2(width,height);
}
vec2 corner(int id){return grid(id%6,1,1)*2.-1.;}
float seaRoll(){return .004*sin(a*3.);}
float wake(float x){
    return .5+.5*sin(.009*x+4.*a+.8*sin(2.*a));
}
float whiteX(){return 302.+53.*cos(2.*a)+23.*sin(a*5.);}
float breakHeight(){return .55+.27*sin(5.*a-.4)+.22*cos(a*3.);}
float crestY(float x){
    return 913.-(100.+48.*breakHeight())*exp(-sq((x-whiteX())/208.))-27.*exp(-sq((x-540.)/280.))-27.*smoothstep(1160.,1520.,x)+6.*sin(x*.022+8.*a)+3.*sin(x*.054-11.*a);
}
vec2 fore(vec2 p){
    vec2 off=vec2(18.*sin(a*4.)+12.*sin(a*3.)-69.*look.x,-17.-19.*heave()+7.*sin(8.*a+.45)-24.*look.y);
    return mid+rot((p-mid)*1.015,-.020*roll()+.004*look.x)+off;
}
vec2 wakeScreen(vec2 p){
    vec3 c=camera();
    p+=vec2(12.*cos(a)-1650.*c.x,6.*heave()-41.*look.y);
    return lensRoll((p-mid)*(1.+.036*push())+mid+.65*shift());
}
float boatTop(float x){
    float q=x-1030.;
    float k=957.+.000080*sq(q)+max(0.,906.-x)*.019+2.*sin(.012*x);
    k+=.00014*sq(max(0.,x-1120.))-.00013*sq(max(0.,490.-x));
    k-=5.*smoothstep(442.,461.,x)*(1.-smoothstep(513.,518.,x));
    k-=5.*exp(-sq((x-470.)/11.))+6.*exp(-sq((x-1132.)/11.))+4.*exp(-sq((x-1170.)/51.));
    return k;
}
`,"model.f":`in vec3 p,n,tint;
in vec3 rest;
in float lightness;
flat in int m;
uniform vec4 arrival;
uniform vec4 tales,devices;
uniform vec3 wisp;
uniform float cut;
uniform sampler2D plates;
uniform vec3 instruments;
out vec4 frag;
void main(){
 // The crown of the old town sits on the two new storeys. Preserve
 // the underlying hull and original high roofs in both camera modes.
 if(part==0 && abs(rest.x-4.25)<11.55 && abs(rest.z)<8.66 &&
    rest.y>13.15 && rest.y<(abs(rest.z)<3.10?23.83:26.8))discard;
 vec3 v=normalize(eye-p);
 if(part>=4 && cut<90. && ((part<8 && p.y>13.686 && hero.y<17.94) ||
    (part>=9 && p.y>17.98 && hero.y>=17.94)) &&
    dot(p.xz-hero.xz,normalize(eye.xz-hero.xz))>cut)discard;
 // Preserve every visible riser looking down the same flight, including
 // the last step when the camera is still on the high landing.
 float along=(hero.x-4.25)*sign(hero.z);
 float ground=13.61+4.34*ss((along-2.1)/6.24);
 bool stairView=abs(abs(hero.z)-7.34)<.88 && abs(hero.y-ground)<.17 &&
    along>-.8 && along<10.6 && abs(eye.z-hero.z)<1.42;
 // Near a tall house the wall may be right behind the lens. Cut the
 // entire foreground slice rather than leaving a tunnel around the player.
 if(part==0&&rest.y>13.54&&cutHouse(p))discard;
 // Cull a bollard or crate as a unit, including its base. Retain the
 // continuous railing and sloped boards outside of the camera cut.
 if(run.z>.5&&part==0&&rest.y< -15.5){
   if(dot(p.xz-hero.xz,normalize(eye.xz-hero.xz))>.13&&p.y<22.)discard;
 }else if(run.z>.5&&part==0&&rest.y< -11.5&&(rest.y> -12.5||rest.y< -14.5)){
   // Only the near side of the promenade may obstruct an inward view.
   if((eye.z-hero.z)*sign(p.z)>.39&&(eye.z-p.z)*sign(p.z)>-.18&&
      dot(p.xz-hero.xz,normalize(eye.xz-hero.xz))>.08)discard;
 }else if(run.z>.5&&part==0&&rest.y< -12.5){
   bool crate=rest.y< -13.5;
   vec2 center=crate?vec2(p.x<0.?-46.:44.,0.):sign(p.xz)*vec2(42.,2.5);
   vec2 axis=eye.xz-hero.xz;
   vec2 delta=center-hero.xz;
   float t=dot(axis,delta)/max(.01,dot(axis,axis));
   if(t>0.&&t<1.2&&length(delta-t*axis)<(crate?1.24:.77))discard;
 }
 bool deckTrim=part==0&&(rest.y< -11.5||(m==3&&abs(n.y)>.8));
 if(run.z>.5&&!deckTrim&&(part<4||(part==8&&!stairView))&&part!=2&&p.y>hero.y+.16&&
    (part!=3||p.y>hero.y+.23+.56*length(p.xz-hero.xz))){
   vec3 d=hero.xyz+vec3(0.,.67,0.)-eye;
   float h=dot(p-eye,d)/dot(d,d);
   if(h>0.&&h<.99&&length(p-eye-h*d)<1.22-h*.47)discard;
 }
 vec3 N=normalize(n);
 if(dot(N,v)<0.)N=-N;
 vec3 l=normalize(vec3(-.55,.93,.33));
 vec3 b=normalize(vec3(.54,.45,-.81));
 float facing=ss(dot(v,N));
 bool promenade=part==0&&abs(rest.y+2.)<.1;
 vec2 uv=promenade?rest.xz:abs(N.y)>.7?p.xz:vec2(abs(N.x)>.67?p.z:p.x,p.y);
 float g=field(uv*vec2(41.,6.));
 float dirt=field(uv*15.+.1*g);
 float grain=grit(uv*12.);
 float aa=max(length(dFdx(uv)),length(dFdy(uv)));
 float age=.61+.27*dirt+.29*g+.23*grain;
 vec3 base=tint;
 float sky=ss(N.y*.5+.5);
 float gloss=.08;
 float bevel=.0;
 float warmth=.0;
 bool wet=m==1||m==2;
 if(m==6){gloss=.24;base=mix(base,vec3(.17,.195,.205),.46);}
 if(wet){
    float ore=field(uv*vec2(36.,3.7));
    float wash=smoothstep(.54,.91,ore+grain*.07);
    base=mix(base,vec3(.146,.237,.218),wash*(.48+.31*dirt));
    base+=vec3(.143,.063,.022)*smoothstep(.67,.9,g);
    gloss=m==1?.31:.50;
    if(m==1&&p.y<15.&&part==0&&abs(N.y)<.64){
      vec2 D=vec2(uv.x*.376,uv.y*.549);
      D.x+=.5*mod(floor(D.y),2.);
      vec2 d=abs(fract(D)-.5);
      float line=max(d.x,d.y);
      age*=1.-.25*smoothstep(.476,.505,line);
      vec2 riv=vec2((d.x-.454)*2.66,(fract(D.y*6.)-.5)*.31);
      bevel+=.14*exp(-dot(riv,riv)*475.)*(1.-smoothstep(.05,.16,aa));
      age*=.95+.087*cos(dot(floor(D),vec2(271.,83.)));
    }
 }else if(m==3||m==7||m==4){
    bool wood=m==3;float sx=wood?.27:m==7?1.28:2.56;float sy=wood?3.47:m==7?3.47:3.1;
    vec2 st=uv*vec2(sx,sy);st.x+=floor(st.y)*.5;
    vec2 bnd=abs(fract(st)-.5);
    float rough=field(uv*vec2(8.,91.));
    age*=.79+.19*rough+.09*sin(dot(floor(st),vec2(42.,93.)))+.09*dirt;
    float edge=max(bnd.x,bnd.y);
    float fade=1.-smoothstep(.05,.24,aa);
    age*=1.-.31*smoothstep(.442,.5,edge)*fade;
    bevel+=.064*exp(-sq((bnd.y-.402)/.044))*fade;
    gloss=wood?.136:.077;
 }
 if(part==2){age=1.;gloss=.07;}
 float ao=mix(.38,1.,sqrt(lightness));
 float light=.18+.43*sky+.5*max(0.,dot(N,l))+.28*max(0.,dot(N,b));
 float glint=pow(ss(dot(reflect(-v,N),l)),23.)+1.4*pow(ss(dot(reflect(-v,N),b)),12.);
 float spec=gloss*(glint+.35*pow(1.-facing,3.)+.28*pow(max(0.,N.y),6.))*(.36+.96*dirt);
 vec3 c=base*age*light*vec3(.998,1.,1.02);
 c+=(spec+bevel)*vec3(1.,.963,.873);
 c+=vec3(.078,.083,.09)*pow(1.-facing,4.);
 c*=ao;
 if(part!=2){
  float wave=seaHeight(p.xz);
  c*=.81+.19*smoothstep(.27,2.15,p.y-wave);
  c=mix(c,vec3(.68,.72,.72),ss(1.-abs(p.y-wave)*2.4)*grain*.87);
 }
 if(run.z>.5){
  vec3 delta=hero.xyz+vec3(.2,.78,.12)-p;
  float dist=length(delta);
  c+=arrival.y*vec3(1.,.66,.308)*(.015+.34*sq(ss(1.-dist/3.37)))*ss(dot(N,normalize(delta))+.22)/(1.+dist*.75);
  if(part==2&&m!=5){
    c=base*(.60+.23*sky+.25*max(0.,dot(N,l))+.115*max(0.,dot(N,b)))*vec3(1.,1.,1.034);
    c+=vec3(.13,.122,.1)*pow(1.-facing,2.)+spec*.73;
    c=mix(c,vec3(.87,.91,.93),.04);
  }
 }
 if(m==5){
  c=tint*(1.09+.091*sin(phase()*31.+p.x*3.))+.08*vec3(1.,.54,.06);
  if(part==2)c+=vec3(.27,.18,.073);
 }
 // Four bronze mooring caps with the compass rose cast into their tops.
 // The rusty silhouettes are still the same solids as the collision mesh.
 if(part==0&&abs(rest.y+13.)<.25){
   vec2 q=abs(rest.xz)-vec2(42.,2.5);
   float r=length(q);
   float brass=ss(.74+.23*g+.29*grain);
   c*=vec3(.62,.519,.417)*(.58+.39*sky);
   if(N.y>.8){
     vec2 uv=vec2(7.5,.5)+clamp(q*.977,vec2(-.484),vec2(.484));
     float mark=texture(plates,uv/8.).r;
     float outside=smoothstep(.403,.431,r);
     c+=vec3(.306,.167,.056)*brass*ss(.945*mark+.69*outside);
     c*=1.-.51*exp(-sq((r-.384)*56.));
     c+=.15*sky*grain;
   }else{
     float seam=ss(1.-abs(fract(p.y*15.)-.5)*3.35);
     c+=vec3(.093,.058,.021)*seam*brass;
     c+=.114*pow(ss(1.-facing),2.);
   }
 }
 // Printed straight onto the moving shutters: gaps, bent ribs and
 // missing slats break the seal, instead of a billboard across the rig.
 if(part==0&&m==3&&rest.y>27.&&abs(rest.x)>9.){
   bool bow=rest.x<0.;
   vec2 shift=vec2(rest.x+(bow?19.79:-30.68),rest.z);
   float u=dot(shift,bow?vec2(.807,.591):vec2(.703,.711));
   vec2 plate=vec2(u,(bow?38.18:32.51)-rest.y)/(bow?13.2:9.2)+.5;
   if(min(plate.x,plate.y)>0.&&max(plate.x,plate.y)<1.){
     float ink=texture(plates,(vec2(bow?3.:5.,0.)+plate)/8.).r;
     c=mix(c,vec3(.694,.476,.269),ink*(.39+.44*dirt));
   }
 }
 if(part==3&&m!=5){
  c*=vec3(.54,.55,.59)*(.86+.28*field(p.xz*5.));
  vec2 quay=p.xz-vec2(-7.75,20.5);
  float effect=dot(quay,vec2(.8660254,.5));
  float trail=56.+dot(quay,vec2(.5,-.8660254));
  float edge=abs(effect);
  if(N.y>.69){
    float shore=1.-smoothstep(50.5,53.,trail);
    float lichen=field(p.xz*vec2(5.3,9.3));
    float water=smoothstep(.46,.72,.63*lichen+.37*field(p.xz*1.7));
    float side=smoothstep(1.68,3.23,edge)*shore;
    c*=mix(vec3(.73,.807,.82),vec3(.35,.56,.47),side*ss(lichen*1.91));
    c+=vec3(.057,.109,.135)*water*ss(1.29-facing);
    float lamp=trail<16.?12.:min(50.66,20.+11.8125*round((trail-20.)/11.8125));
    if(trail<6.)lamp=1.52;
    float pathlight=exp(-.29*sq(edge-3.12)-.16*sq(trail-lamp));
    float rise=exp(-sq((edge-3.06)*1.84))*shore;
    c+=vec3(.427,.201,.043)*(pathlight*(.44+.91*water)+.13*rise);
    if(trail>50.&&m==2){
      float charge=1.-smoothstep(1.55,6.25,distance(hero.xz,vec2(-7.75,20.5)));
      c+=vec3(.874,.526,.165)*charge*(.62+.25*sin(phase()*4.+length(quay)*6.));
    }
  }
  c*=1.-.31*smoothstep(1.7,3.2,abs(effect))*(1.-smoothstep(3.,5.,abs(effect)));
 }
 // Cool deck planks broken up by plank seams, salt, rail shadows and
 // skylight in the wet varnish. Keep the line of lamps warm and local.
 if(promenade&&N.y>.72){
     vec2 a=abs(uv);
     float edge=10.52-.006*sq(max(0.,a.x-21.));
     float wet=smoothstep(.37,.78,field(uv*vec2(3.8,7.2))+.18*dirt);
     float rail=abs(a.y-edge);
     float band=smoothstep(6.1,9.09,a.y);
     float stamp=smoothstep(.053,.15,abs(fract(uv.x*.50+.19*uv.y)-.5));
     // The two adjacent lamps share a reflection across their midpoint.
     // Each reaches zero before the next pair, even at the narrow gate.
     float x=uv.x;
     vec2 pair=x<7.?(x< -13.?(x< -38.?vec2(-60.,-38.):x< -26.?vec2(-38.,-26.):vec2(-26.,-13.)):
                     x< -1.?vec2(-13.,-1.):vec2(-1.,7.)):
                     x<29.?(x<17.?vec2(7.,17.):vec2(17.,29.)):x<40.?vec2(29.,40.):vec2(40.,60.);
     vec2 dx=pair-x;
     float lamps=min(abs(dx.x),abs(dx.y));
     float pool=exp(-(.28*sq(lamps)+.38*sq(rail)));
     c*=vec3(.48,.56,.67)*(.73+.27*band);
     c*=1.-.17*band*(1.-stamp);
     c+=vec3(.052,.101,.126)*wet*(.3+.65*band)*(1.-.46*facing);
     c+=vec3(.303,.14,.034)*pool*(.77+.49*wet);
     if(band>.0){
       vec3 reflection=reflect(-v,normalize(N+vec3(g-.5,0.,grain-.5)*.185));
       float dz=sign(uv.y)*(edge-.21)-uv.y;
       vec2 spec=dx*reflection.x+2.63*reflection.y+dz*reflection.z;
       spec*=inversesqrt(dx*dx+sq(2.63)+sq(dz));
       vec2 falloff=1.-smoothstep(vec2(2.6),vec2(7.98),abs(dx));
       float longLight=dot(falloff,pow(clamp(spec,0.,1.),vec2(19.)));
       c+=vec3(.814,.423,.127)*longLight*band*(.16+.69*wet)*(1.-.38*dirt);
       // Ghost of a painted stripe and little square nails set in pairs.
       float line=abs(rail-.723);
       float warn=ss(1.-abs(line-.064)*83.)+.46*ss(1.-line*34.);
       float wear=smoothstep(.32,.81,dirt+.14*grain);
       float clear=1.-smoothstep(35.,39.,a.x);
       clear*=1.-(1.-smoothstep(.72,1.7,abs(x-4.)))*step(0.,uv.y);
       c+=vec3(.342,.215,.087)*ss(warn)*clear*wear;
       float row=uv.y*3.47;
       vec2 nail=vec2((abs(fract(x*.27+floor(row)*.5)-.5)-.469)*3.7,
                      (abs(fract(row)-.5)-.241)*.288);
       c*=1.-.54*exp(-dot(nail,nail)*3512.)*(1.-smoothstep(.013,.059,aa));
     }
     // Ground the outer desks and bollards on the sloping deck.
     vec2 letter=abs(uv-vec2(19.78,5.55))-vec2(1.31,.67);
     vec2 tea=abs(uv+vec2(13.37,5.6))-vec2(2.04,.78);
     vec2 gate=abs(uv-vec2(44.61,-3.98))-vec2(.49,1.03);
     vec2 bell=abs(uv+vec2(44.88,0.))-vec2(.32,2.23);
     float dist=min(min(length(max(tea,0.)),length(max(letter,0.))),min(length(max(gate,0.)),length(max(bell,0.))));
     float post=length(a-vec2(42.,2.5));
     c*=.31+.69*smoothstep(-.1,.62,min(dist,post-.41));
     vec3 shine=vec3(.345,.126,.034);
     float bounce=.44+.46*wet+.135*grain;
     bounce*=smoothstep(-.088,.57,dist);
     c+=shine*bounce*(.78*exp(-length(max(tea,0.)))+.74*exp(-length(max(letter,0.))));
     c+=mix(shine,vec3(.033,.194,.21),tales.y)*bounce*exp(-.88*length(max(gate,0.)));
     c+=vec3(.31,.084,.031)*bounce*exp(-.89*length(max(bell,0.)));
     // A censor's stamp falls across the visitor's shadow. Re-use the
     // same two engraved plates as the redacted notices and the reply.
     if(sentry.w>0.){
       vec2 spot=uv-mix(sentry.xz,hero.xz,.88);
       spot.y*=sign(sentry.z);
       float halo=exp(-dot(spot,spot)*1.56);
       vec2 q=spot*vec2(.46,.409);
       float stamp=0.;
       if(max(abs(q.x),abs(q.y))<.49){
         vec2 uv0=(vec2(3.5,.5)+q)*.125;
         stamp=mix(texture(plates,uv0,-.5).r,texture(plates,uv0+vec2(.125,0.),-.5).r,reply);
       }
       vec3 ink=mix(vec3(.88,.098,.039),vec3(.10,.62,.59),reply);
       c+=ink*sentry.w*(.137*halo+.66*stamp)*(.69+.36*wet);
     }
 }
 if(run.z>.5&&part!=2){
  vec3 x=p-hero.xyz;
  c*=1.-.83*smoothstep(.75,.84,arrival.x)*exp(-5.45*dot(x,x));
 }
 if(arrival.x<1.){
  if(part==2){
   float rim=sq(1.-facing)*(1.-smoothstep(.7,.92,arrival.x));
   c=mix(vec3(1.,.73,.34),c,smoothstep(.2,1.,arrival.y))+vec3(.45,.201,.026)*rim;
  }else if(part==3){
   vec3 delta=wisp-p;
   float light=.89*ss(dot(N,normalize(delta)))/(1.+2.2*dot(delta,delta));
   c+=vec3(1.,.57,.165)*light*(1.-smoothstep(.73,.935,arrival.x));
  }
 }
 if(part>=4 && part<8 && m!=5){
   // Lamp pools on dark timber, cool rim light from the brass portholes,
   // and contact shadows under the furniture. Use the same sun as the deck.
   float unit=clamp(round((rest.x-4.25)/7.7),-1.,1.);
   vec3 q=rest-vec3(4.25+7.7*unit,13.658,0.);
   vec3 a=abs(q);
   vec3 d=vec3(unit<-.5?-1.13:0.,1.56,unit<-.5?.51:0.)-q;
   float central=1.04/(.76+.99*dot(d,d));
   vec3 side=vec3(a.x-3.19,q.y-1.77,a.z-(unit==0.?2.29:3.39));
   float lamps=.71/(.62+dot(side,side)*1.87);
   vec3 tray=vec3(a.x,q.y-3.04,a.z-3.65);
   lamps+=.60/(.59+1.03*dot(tray,tray));
   vec3 frame=vec3(a.x-1.6,q.y-2.23,a.z-6.16);
   lamps+=.69/(.65+dot(frame,frame)*2.92);
   vec3 sea=vec3(a.x-2.57,q.y-1.625,a.z-5.9);
   float day=.56/(.83+dot(sea,sea)*2.2);
   float metal=(m==1||m==2)?.27:.041;
   vec3 nearLamp=vec3(.0,3.04,sign(q.z)*3.65)-q;
   float lum=central*(.42+.64*ss(dot(N,normalize(d))))+lamps*(.48+.58*ss(dot(N,normalize(nearLamp))));
   vec3 candle=vec3(1.,.675,.374)*lum;
   vec3 wash=vec3(.40,.579,.92)*(day+.109);
   // A different secondary light in each workshop, in addition to the
   // common brass lanterns. Wash from both portholes walks over the floor.
   vec3 night=unit<-.5?vec3(.73,.19,.094):unit>.5?vec3(.167,.544,.353):vec3(.162,.462,.783);
   vec2 windowSpot=vec2(a.x-2.57+.337*(5.714-a.z),a.z-3.066);
   float lens=ss(1.-dot(windowSpot*vec2(1.81,.797),windowSpot*vec2(1.81,.797)));
   lens*=smoothstep(.008,.048,abs(windowSpot.x))*smoothstep(.03,.088,abs(windowSpot.y));
   wash+=night*.081+vec3(.173,.301,.411)*lens*(1.-smoothstep(.01,.41,a.y));
   vec3 albedo=tint*age;
   if(m==8)albedo*=.93+.32*grain;
   float glossLight=pow(ss(dot(reflect(-v,N),normalize(d))),13.);
   float diffusion=.26+.74*pow(ss(lightness),.71);
   vec3 soft=vec3(.25,.263,.304)*(.59+.50*sky);
   c=(albedo*(soft+candle+wash)+c*.19)*diffusion;
   if(part==4 && m==3)c*=.82;
   if(q.y>3.18)c*=1.-.49*smoothstep(3.18,3.86,q.y);
   c+=metal*(.52*glint+.82*glossLight+.22*pow(1.-facing,3.))*vec3(1.,.81,.57)*diffusion;
   // Thin incised brass dials around the orrery, inlaid into the boards.
   if(abs(unit)<.5 && q.y<.006 && N.y>.5){
     float r=length(q.xz);
     float turn=atan(q.x,q.z);
     float rim=ss(1.-abs(r-2.)/.022)+ss(1.-abs(r-1.78)/.013)+ss(1.-abs(r-2.13)/.013);
     float tick=ss(1.-abs(sin(48.*turn))*4.)*smoothstep(1.78,1.81,r)*(1.-smoothstep(1.91,1.94,r));
     float spike=ss(1.-abs(sin(8.*turn))*2.7)*ss(1.-abs(r-1.90)/.22);
     c=mix(c,vec3(.54,.345,.143),ss(rim+tick+spike)*.85);
   }
   if(unit==0.){
     float activeStars=smoothstep(0.,1.57,devices.y);
     vec2 q0=turn(q.xz+vec2(.0,q.y*.26),-.18*devices.y);
     vec2 plate=vec2(4.,4.)+q0/6.48+.5;
     float stars=texture(plates,plate*.125).r;
     float radial=1.-smoothstep(2.35,3.22,length(q0));
     float halo=exp(-.28*dot(q0,q0));
     c+=vec3(.14,.56,.85)*activeStars*radial*(.133+1.42*stars)*(1.-smoothstep(.17,1.2,min(a.y,abs(3.92-q.y))));
     c+=vec3(.015,.07,.104)*activeStars*halo;
   }else if(unit<0.){
     float ink=smoothstep(0.,.128,devices.x);
     vec3 d=q-vec3(-3.12,2.01,0.);
     c+=mix(vec3(.29,.032,.006),vec3(.019,.143,.123),ink)*(.62/(.39+dot(d,d)));
   }else{
     c+=vec3(.018,.116,.09)*devices.z*exp(-.29*dot(q.xz,q.xz));
   }
   c+=vec3(.028,.015,.009)*lum;
   if(q.y<.08){
     vec2 edge=a.xz-vec2(unit<0.?1.46:1.38,unit<0.?1.06:.94);
     float shape=abs(unit)<.5?length(q.xz)-1.24:length(max(edge,0.));
     float threshold=smoothstep(.88,1.55,a.z);
     float contact=min(shape,min(mix(4.4,3.06,threshold)-a.x,5.82-a.z));
     c*=.86+.14*ss(q.y+.5);
     c*=.49+.51*smoothstep(-.06,.69,contact);
     if(run.z>.5)c*=1.-.82*exp(-5.4*dot(p-hero.xyz,p-hero.xyz));
   }
   // Tone-map brass reflections without lifting the dark ship timbers.
   c+=vec3(.034,.017,.009)*exp(-.9*length(q.xz));
   c*=1.16;
   c=min(c,vec3(.56))+.43*(1.-exp(-max(c-.56,vec3(0.))*2.33));
   c=mix(c,vec3(.07,.084,.11),smoothstep(3.,17.,length(p-eye))*.36);

 }
 if(part==12 && m!=5 && abs(instruments.x)>.36){
   float spill=ss(1.-distance(rest,vec3(.25,1.23,0.))/2.42);
   c+=vec3(.91,.434,.079)*spill*spill;
 }
 if(part>=8 && part<=11 && m!=5){
   // Cool open air along the rails, pockets of amber in the two houses.
   float unit=clamp(round((rest.x-4.25)/7.4),-1.,1.);
   vec3 q=rest-vec3(4.25+unit*7.4,17.95,0.);
   vec3 a=abs(q);
   float inner=1.-smoothstep(2.66,3.85,a.z);
   float metal=(m==1||m==2)?1.:0.;
   vec3 lamp=vec3(0.,unit==0.?3.58:3.18,0.)-q;
   vec3 portal=a-vec3(1.5,2.04,3.1);
   vec3 panel=a-vec3(3.73,1.43,1.9);
   float lit=1.25/(.83+dot(lamp,lamp))+.62/(.61+dot(portal,portal)*1.1)
     +.67/(.62+dot(panel,panel)*1.43);
   if(part==8){
     float u=(rest.x-4.25)*sign(rest.z);
     float along=clamp((u-2.1)/6.24,0.,1.);
     float rise=4.34*(1.-along);
     vec3 d=vec3(min(abs(u-2.1),abs(u-8.34)),q.y+rise-1.28,abs(a.z-7.34)-.85);
     lit+=.95/(.6+dot(d,d));
   }
   vec3 soft=vec3(.29,.345,.42)*(.83+.27*sky);
   vec3 brass=vec3(1.,.645,.286);
   float diffuse=.52+.47*ss(dot(N,normalize(lamp)));
   vec3 ink=tint*age;
   float ambient=.53+.47*lightness;
   vec3 local=(ink*(soft+brass*lit*diffuse)+c*.22)*ambient;
   float reflected=pow(ss(dot(reflect(-v,N),normalize(lamp))),17.);
   vec3 outside=c*vec3(.69,.73,.83)+.13*ink+ink*brass*lit*.95;
   c=mix(outside,local*1.18,inner);
   c+=brass*metal*(.23*glint+.36*reflected*inner+.23*pow(1.-facing,3.))*ambient;
   c+=vec3(.053,.028,.012)*lit;
   if(part==8&&abs(q.y)<.049&&unit==0.){
     // Leaded light spilling onto the boards beneath the reply clock.
     vec2 pane=vec2((a.x-2.57)*1.28,q.z*.49);
     float glass=texture(plates,vec2(pane.x*.49+.5,4.5+pane.y*.378)/8.).r;
     float ray=smoothstep(1.07,2.69,a.x)*(1.-smoothstep(2.185,2.93,a.z));
     c+=mix(vec3(.339,.115,.024),vec3(.093,.495,.464),reply)*ray*(.056+glass*.63);
     c+=vec3(.11,.267,.254)*reply*ss(1.-length(q.xz)*.48);
   }
   if(part==8 && a.y<.055 && unit!=0.){
     float contact=smoothstep(.87,1.68,length(q.xz));
     c*=.51+.49*contact;
   }
   if(run.z>.5)c*=1.-.63*exp(-5.4*dot(p-hero.xyz,p-hero.xyz));
 }
 c=colorFog(c,p);
 frag=vec4(c,1.);
}
`,"model.v":`layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 color;
layout(location=3) in float code;
layout(location=4) in float ao;
uniform vec4 arrival; // transition, materialisation, height above stone, compression
uniform vec3 wisp;
out vec3 p,n,tint;
out vec3 rest;
uniform vec4 devices;
uniform vec3 instruments;
out float lightness;
flat out int m;
void main(){
 m=int(mod(code,10.)+.5);
 int group=int(code*.1);
 vec3 P=position,N=normal;
 float ph=phase();
 tint=color;
 lightness=ao;
 rest=position;
 if(part==0 && (group<10||group>=12))rest.y=group>=12?-float(group):group==8?-2.:-1.;
 if(part>=8){
   if(part==9 && (group==1||group==2)){
     float angle=-sign(P.z)*instruments.z*(group==1?1.:1./12.);
     vec2 pivot=vec2(4.25,23.07);
     P.xy=pivot+turn(P.xy-pivot,angle);
     N.xy=turn(N.xy,angle);
   }else if(part==10 && group==3){
     vec2 axle=vec2(-3.15,19.31);
     P.xy=axle+turn(P.xy-axle,instruments.x);
     N.xy=turn(N.xy,instruments.x);
   }else if(part==11 && group==4){
     vec2 center=vec2(11.65,0.);
     P.xz=center+turn(P.xz-center,instruments.y);
     N.xz=turn(N.xz,instruments.y);
   }
 }else if(part>=4){
   if(group==4||group==5){
     float x=4.25+7.7*round((P.x-4.25)/7.7);
     // Keep the panels open until the trailing camera clears the sill,
     // even if the player sprints out backwards or uses a long zoom.
     vec2 toDoor=vec2(x,sign(P.z)*5.9)-hero.xz;
     vec2 boom=eye.xz-hero.xz;
     float along=ss(dot(toDoor,boom)/max(.001,dot(boom,boom)));
     float nearDoor=length((toDoor-boom*along)*vec2(.92,1.));
     float open=1.-smoothstep(1.45,3.15,nearDoor);
     // Two telescoping panels fit into the pocket before each porthole.
     float shift=open*run.z;
     P.x=x+(P.x-x)*(1.-.47*shift)+(group==4?1.:-1.)*shift*1.29;
   }else if(group==1){
     float a=devices.y;
     P.xz=vec2(4.25,0.)+turn(P.xz-vec2(4.25,0.),a);
     N.xz=turn(N.xz,a);
   }else if(group==2){
     P.y-=.18*devices.x;
   }else if(group==3){
     // Lift the seven loose folios from the binding, then let them hover.
     float f=devices.z;
     vec3 spine=vec3(11.95,14.75,0.);
     P.y+=.26+.074*cos(phase()*6.+P.x);
     P=mix(spine,P,f);
     P.xz=spine.xz+turn(P.xz-spine.xz,.75*(1.-f));
   }else if(group==6||group==7){
     // The handle and first gear share the flywheel axis. The nine-tooth
     // companion turns in the opposite direction to the larger gear.
     vec3 axle=vec3(cos(.399),0.,sin(.399));
     vec3 origin=vec3(-3.45+.951,13.658+1.078,-.045);
     if(group==7)origin+=vec3(.357*axle.z,.101,-.357*axle.x);
     float a=devices.w*(group==6?1.:-16./9.);
     float c=cos(a),s=sin(a);
     vec3 v=P-origin;
     P=origin+v*c+cross(axle,v)*s+axle*dot(v,axle)*(1.-c);
     N=N*c+cross(axle,N)*s+axle*dot(N,axle)*(1.-c);
   }
 }
 if(part==1||part==12){
  vec3 d=part==1?vec3(-18.,0.,34.):vec3(21.,0.,35.);
  if(part==12&&m==5&&abs(instruments.x)<.36){tint=vec3(.12,.09,.08);m=0;}
  P.xy=turn(P.xy,.086*sin(4.*ph-.69));
  P.yz=turn(P.yz,.147*cos(6.*ph+.19));
  P.xz=turn(P.xz,.34+.08*sin(2.*ph));
  P+=d+vec3(.74*cos(3.*ph),.13+seaHeight(d.xz),.42*sin(2.*ph));
 }else if(part==2){
  const float scale=.76;
  P/=scale;
  float s=sin(run.x),r=run.y,flex=sin(2.*run.x-.3);
  if(group==0&&m==0)tint*=mix(vec3(1.),vec3(.69,.70,.725),smoothstep(.902,1.035,P.y));
  vec3 anchor=vec3(0.);
  float swing=.0,roll=.0;
  if(group==1||group==2){
   swing=s*(group==1?1.:-1.)*.92*r;
   anchor=vec3(0.,.22,0.);
   P.y+=.07*max(swing,0.);
  }else if(group==3||group==4){
   swing=s*(group==3?1.:-1.)*.76*r;anchor=vec3(0.,.465,0.);
   roll=(group==3?1.:-1.)*(.14*sin(3.*ph)+run.w*.67);
   if(arrival.x<1.)roll+=(group==3?1.:-1.)*.44*(1.-smoothstep(.79,.93,arrival.x));
  }else if(group>=5){
   anchor=vec3(0.,.92,0.);roll=.0;
   swing=0.;
   if(group==6){
    // Only the free tail responds to gravity and to the footfalls.
    vec3 hinge=vec3(.259,.78988,-.142);
    float drop=max(0.,hinge.y-P.y);
    float sway=.055*sin(6.*ph-2.*drop)+r*.136*sin(run.x-1.5-drop*1.2);
    float trail=.042*cos(4.*ph-2.*drop)+r*(.27+.116*cos(2.*run.x-1.1));
    if(arrival.x<1.){
      // Only the free end lifts in flight and swings past its rest point.
      float settle=smoothstep(.82,1.,arrival.x);
      float lag=max(0.,arrival.x-.815-.023*drop);
      sway+=.52*(1.-settle)*cos(46.*lag);
      trail+=.71*(1.-settle)*cos(54.*lag);
    }
    vec3 dif=P-hinge;
    if(drop>0.){
      dif.xy=turn(dif.xy,max(sway,-.028));
      dif.yz=turn(dif.yz,-trail);
      dif.x+=max(0.,trail)*drop*.95;
      P=hinge+dif;
    }
   }
  }
  P-=anchor;P.yz=turn(P.yz,swing);P.xy=turn(P.xy,roll);P+=anchor;
  N.yz=turn(N.yz,swing);N.xy=turn(N.xy,roll);
  P.y*=1.+.024*sin(7.*ph)+.032*r*flex;
  P.xy=turn(P.xy,.05*s*r);
  P.xz=turn(P.xz,hero.w);N.xz=turn(N.xz,hero.w);
  P.y+=.064*(1.-abs(cos(run.x)))*r+.013;
  P=hero.xyz+scale*P;
  if(arrival.x<1.){
    vec3 stretch=vec3(1.+.48*arrival.w,1.-arrival.w,1.+.48*arrival.w);
    P=hero.xyz+(P-hero.xyz)*stretch;
    N/=stretch;
    P.y+=arrival.z;
    P=mix(wisp,P,arrival.y);
  }
 }else if((part==0||part>=4)&&run.z<.5){
  P.yz=turn(P.yz,.0095*cos(ph*3.));
  P.xy=turn(P.xy,.0038*sin(ph*4.));
  P.y+=.26*sin(ph*4.-.63);
 }
 p=P;n=N;
 gl_Position=project(p);
 if(part==8&&group==8&&run.z>.5&&hero.y>17.94&&eye.z*sign(P.z)>8.04&&eye.y<20.15){
   gl_Position=vec4(2.,2.,2.,1.);
 }
}
`,"motes.f":`in vec2 st;
in float strength;
flat in int kind;
out vec4 frag;
void main(){
 float r=dot(st,st);
 float halo,core;
 if(kind==0){
  halo=.24*exp(-4.*st.y*st.y);
  core=.68*exp(-56.*st.y*st.y);
 }else if(kind==1){
  halo=.17*exp(-5.*r)+.29*exp(-38.*r);
  vec2 star=abs(st);
  core=exp(-185.*r)+.68*exp(-92.*min(star.x,star.y)-13.*max(star.x,star.y));
 }else{
  halo=.27*exp(-4.*r);
  core=.91*exp(-29.*r);
 }
 vec3 gold=mix(vec3(1.,.53,.123),vec3(1.,.83,.455),core);
 frag=vec4(gold,strength*(halo+core));
}
`,"motes.v":`uniform vec4 arrival;
uniform vec3 wake[32];
out vec2 st;
out float strength;
flat out int kind;

// Three fine strands share an axis. Their tips meet in the seed of light.
vec3 strand(int i, int lane, vec3 up, vec3 right){
 float u=float(i)/31.;
 float angle=u*7.+float(lane)*TAU/3.+arrival.x*15.;
 float width=(.038+.082*u)*smoothstep(0.,.22,u);
 return wake[i]+width*(up*cos(angle)+right*sin(angle));
}
void main(){
 int id=gl_VertexID/6;
 vec2 corner=quadID(gl_VertexID);
 vec3 right=rightVec(),up=cross(right,dir);
 float t=arrival.x;
 vec3 p;
 st=corner;
 if(id<93){
  // Join successive samples with ribbons facing the lens.
  kind=0;
  int lane=id/31;
  int i=id%31+(corner.x>0.?1:0);
  float u=float(i)/31.;
  vec3 a=strand(max(i-1,0),lane,up,right);
  vec3 b=strand(min(i+1,31),lane,up,right);
  vec3 side=cross(b-a,dir);
  p=strand(i,lane,up,right)+side/max(.001,length(side))*corner.y*(.031-.019*u);
  strength=(lane==0?.85:.53)*(1.-u)*(1.-smoothstep(.65,.805,t-.071*u));
 }else if(id==93){
  kind=1;
  p=wake[0]+.67*(right*corner.x+up*corner.y);
  strength=1.-smoothstep(.625,.754,t);
 }else{
  // Embers loosen from the trail, circle once, then draw into the cloak.
  kind=2;
  float k=float(id-93),a=H(k),b=H(k+67.),c=H(k+132.);
  int i=int(31.*a);
  float angle=k*2.4+13.*t+2.*b;
  float gather=smoothstep(.55+b*.15,.81+b*.15,t);
  float r=(.14+.79*c)*(1.-gather);
  vec3 centre=mix(wake[i],hero.xyz+vec3(0.,.16+.85*a,0.),smoothstep(.49,.788,t));
  vec3 offset=vec3(cos(angle),.68*cos(k+10.*t),sin(angle))*r;
  float size=.021+.053*b*b;
  p=centre+offset+size*(right*corner.x+up*corner.y);
  strength=(.5+.35*sin(t*31.+k*4.))*(1.-gather*gather);
 }
 gl_Position=project(p);
}
`,"post.f":`in vec2 uv;
out vec4 frag;
void main(){
 float v=dot(uv,uv);
 float grain=grit(gl_FragCoord.xy*.86+floor(time*20.)*vec2(2.,5.));
 frag=vec4(vec3(.008,.019,.026)+grain*.03,.026+.43*smoothstep(.46,2.34,v)+.039*grain);
}
`,"post.v":`out vec2 uv;
void main(){uv=quadID(gl_VertexID);gl_Position=vec4(uv,.0,1.);}
`,"sky.f":`in vec2 uv;
out vec4 frag;
void main(){
 vec3 R=rightVec();
 vec3 d=normalize(dir+proj.x*(uv.x*proj.y*R+uv.y*cross(R,dir)));
 float f=phase();
 vec2 st=vec2(.52+atan(d.x,-d.z)*.955-.018*sin(f),.953-1.047*tanh(1.76*d.y)+.016*cos(f));
 st=abs(mod(st+1.,2.)-1.);
 vec2 drift=vec2(13.*cos(f),9.*sin(f));
 float fog=field(vec2(112.,49.)*st+drift);
 float stratus=field(st*vec2(37.,89.)+drift*.61);
 vec3 cloud=texture(clouds,st).rgb;
 float lum=dot(cloud,vec3(.26,.63,.11));
 vec3 c=mix(vec3(.023,.036,.059),vec3(.54,.646,.682),lum*.78+.097*fog);
 c*=.72+.28*smoothstep(-.26,.43,d.y);
 // A low belt of iron-grey haze lets the far shore disappear in layers.
 float air=smoothstep(.0,.32,d.y*(1.+.56*(fog-.5)+.36*(stratus-.5)));
 vec3 mist=mix(seaHaze,vec3(.438,.497,.526),smoothstep(.0,.11,d.y));
 c=mix(mist,c,air);
 // Occulted sun over the mainmast. Part of the broken rim, as well as
 // the black disc, is veiled by the same clouds that pass in front of it.
 float dist=length(d-eclipse);
 if(dist<.72){
   vec2 q=vec2(dot(d,normalize(cross(eclipse,vec3(0,1,0)))),d.y-eclipse.y);
   float a=atan(q.y,q.x);
   float r=.108;
   float rim=dist-r;
   float side=ss(.63-.35*sin(a)+.22*cos(a));
   float veil=ss(.13+.75*smoothstep(.07,.53,lum)+.38*(fog-.43));
   vec3 amber=vec3(1.,.553,.239);
   vec3 pearl=vec3(1.,.863,.622);
   c+=vec3(.69,.265,.116)*exp(-dist*6.2)*(.44+lum+.3*stratus)*(1.-smoothstep(.39,.72,dist));
   float rays=field(vec2(cos(a),sin(a))*82.+drift*.15);
   float corona=exp(-abs(rim)*36.)*(.43+.83*rays);
   float crescent=1.-smoothstep(.104,.108,length(q+vec2(.004,-.005)));
   vec3 ash=vec3(.026,.031,.046)+vec3(.096,.061,.047)*lum;
   vec3 disc=mix(ash+vec3(.077,.042,.034)*ss(1.-abs(rim)*16.),pearl,.95*(1.-crescent)*side);
   float occult=1.-smoothstep(-.001,.001,rim);
   vec3 sun=mix(c+amber*(.53+.42*side)*corona,disc,occult);
   sun+=pearl*(.38+.67*side)*exp(-abs(rim)*479.);
   sun+=amber*.32*side*exp(-abs(rim-.013)*840.);
   c=mix(c,sun,.38+.61*veil);
 }
 frag=vec4(c,1.);
}
`,"sky.v":`out vec2 uv;
void main(){uv=quadID(gl_VertexID);gl_Position=vec4(uv,.99999,1.);}
`,"steam.f":`in vec2 st;
in float fade,seed;
out vec4 frag;
void main(){
 float f=field(st*112.+seed);
 float d=1.-smoothstep(.23,.95,length(st)+(f-.51)*.45);
 frag=vec4(vec3(.048,.048,.044)+.08*f,d*fade*(.38+f));
}
`,"steam.v":`out vec2 st;
out float fade,seed;
void main(){
 int id=gl_VertexID/6;
 float i=float(id/2);
 float life=fract(i/42.+time*.15);
 float r=H(i+.1);
 vec3 o=id%2==0?vec3(-.8,36.,0.):vec3(6.85,33.,0.);
 float h=phase();
 float wav=sin(4.*h+15.*life+i*.1);
 vec3 p=o+vec3(life*(23.+12.*life)+life*wav*1.34,12.*life+(1.+.57*wav)*sqrt(life),sin(life*6.+h)*2.+r*life*2.);
 if(run.z<.5)p.y+=.26*sin(4.*h-.63);
 vec2 v=quadID(gl_VertexID);
 float rad=1.56+(6.+2.*r)*life;
 p+=rad*(v.x*rightVec()+v.y*cross(rightVec(),dir));
 st=turn(v,2.*r+life*3.1);
 seed=182.*r;
 fade=.36*pow(1.-life,1.4)*smoothstep(0.,.04,life);
 gl_Position=project(p);
}
`,"trim.f":`in vec3 p,n,tint;
flat in int m,kind;
uniform sampler2D plates;
uniform vec4 tales;
uniform vec3 instruments;
uniform vec4 devices;
uniform float cut;
out vec4 frag;
void main(){
 vec3 v=normalize(eye-p);
 float dist=distance(eye,p);
 if(run.z>.5){
   if(part==28&&cutHouse(p))discard;
   bool lower=part>=21&&part<=23;
   if(cut<90.&&((lower&&hero.y<17.94)||(part>=24&&part<=26&&hero.y>=17.94))&&
      dot(p.xz-hero.xz,normalize(eye.xz-hero.xz))>cut)discard;
   if((part==13||part==16||part>=21)&&p.y>hero.y+.13){
     vec3 axis=hero.xyz+vec3(0.,.66,0.)-eye;
     float u=dot(p-eye,axis)/dot(axis,axis);
     if(u>0.&&u<.98&&length(p-eye-u*axis)<1.12-.56*u)discard;
   }
 }
 // Air perspective is deliberately strongest in the drowned city.
 if(part==14||part==15){
   if(run.z<.5&&dot(p.xz-vec2(7.,9.),normalize(eye.xz-vec2(7.,9.)))>56.)discard;
   if(part==15&&abs(atan(p.x-7.,9.-p.z))>2.157)discard;
   float sea=exp(-max(p.y,0.)*.091);
   float mist=sea*.49+.23*field(vec2(p.x*.062+p.z*.034,p.y*.235)+.71*cos(phase()));
   float haze=1.-exp(-dist*(.0048+.0037*sea+.0048*mist));
   vec3 c=tint*(.42+.30*ss(n.y+.3));
   if(m==5)c=tint*(1.38+.14*sin(phase()*7.+p.x*.32));
   if(part==15){
     if(m==5)c*=1.27;
     haze=mix(1.,haze*.91,smoothstep(0.,.87,tales.y));
   }
   c=mix(c,seaHaze,ss(haze+.17*mist+.045*sea));
   c=mix(c,seaHaze,smoothstep(164.,306.,dist));
   frag=vec4(c,1.);
   return;
 }
 vec3 N=normalize(n);
 vec3 ink=tint;
 bool leaf=m==4;
 bool light=m==5;
 if(m==9){
   float mask=texture(plates,n.xy,kind==3?-1.22:-.36).r;
   // There is no backplate on cut-outs. The notices themselves are paper.
   if(kind==5&&part==24){
     // Phosphor sweep and a single return from the lamp on the skiff.
     vec2 loc=fract(n.xy*8.)-.5;
     vec2 ray=turn(loc,phase()*4.);
     float wave=exp(-28.*abs(ray.x))*smoothstep(.0,.28,ray.y);
     float ping=exp(-sq(length(loc-vec2(.109,-.139))*28.));
     float onAir=smoothstep(.16,1.31,abs(instruments.x));
     float signal=.084+mask*.29+onAir*(.14*mask+1.52*ping+.44*wave);
     ink*=signal*(.88+.12*cos(p.y*243.));
     light=true;
   }else if(kind==5&&part==25){
     vec2 uv=fract(n.xy*8.)-.5;
     float r=length(uv);
     if(r>.486)discard;
     vec3 enamel=vec3(.024,.056,.073)+.061*exp(-sq(length(uv+vec2(.267,.24))*4.));
     vec3 phosphor=mix(vec3(.917,.576,.212),vec3(.51,1.,.91),reply);
     ink=enamel+phosphor*(.93*mask+.48*exp(-sq((r-.472)*154.)));
     light=true;
   }else if(kind==5&&part==21){
     float done=smoothstep(0.,.125,devices.x);
     float page=texture(plates,n.xy+vec2(.25,-.125)).r;
     float glass=.84+.16*sin(p.y*207.);
     ink=mix(ink,vec3(.57,.913,.818),done)*(.068+.84*mix(mask,page,done))*glass;
     light=true;
   }else if(kind==2||kind==6)ink*=1.-.94*mask;
   else if(kind==3){ink*=.043+.94*mask;light=true;}
   else{
     if(mask<.32)discard;
     ink*=.57+.43*mask;
     light=kind==1||kind==5;
   }
   leaf=kind==8;
   N=normalize(cross(dFdx(p),dFdy(p)));
 }
 if(dot(N,v)<0.)N=-N;
 vec2 uv=abs(N.y)>.7?p.xz:vec2(abs(N.x)>.67?p.z:p.x,p.y);
 float noise=field(uv*vec2(9.,2.8));
 float age=.71+.23*noise+.25*grit(uv*17.);
 float sky=ss(.5+.5*N.y);
 float facing=ss(dot(v,N));
 vec3 key=normalize(vec3(-.48,.89,.43));
 float rim=pow(1.-facing,3.);
 bool metal=m==1||m==2||m==6;
 float spec=metal?.59:.063;
 vec3 refl=reflect(-v,N);
 float shine=pow(ss(dot(refl,key)),27.)+1.14*pow(ss(dot(refl,normalize(vec3(.38,.53,-.77)))),18.);
 vec3 brass=vec3(1.,.655,.332);
 vec3 moon=vec3(.46,.61,.78);
 vec3 ambient=moon*(.43+.65*sky)+.24*ss(dot(N,key));
 float heat=.14;
 if(part>=21&&part<=26){
   vec3 c=part<24?vec3(-3.45+float(part-21)*7.7,15.53,0.):vec3(-3.15+float(part-24)*7.4,20.17,0.);
   vec3 a=abs(p-c);
   float d=length(a);
   float pool=length(a-vec3(3.,.16,part==22?2.29:3.16));
   heat+=1.8/(1.8+.27*d*d)+1.03/(.99+.78*pool*pool);
   ambient*=part<24?.48:.67;
   heat*=.55+.56*ss(dot(N,normalize(c-p)));
 }else{
   float depth=ss((p.y-7.)*.07);
   ambient*=.75+.17*depth;
   heat+=.37*ss(dot(N,vec3(.21,.41,-.46))+.44);
 }
 if(run.z>.5)heat+=.40/(.43+sq(length(p-hero.xyz-vec3(.15,.87,0.))));
 if(leaf){
   ambient=ambient*.8+vec3(.09,.18,.137);
   rim+=.16*ss(-dot(N,key));
   spec=.10;
 }
 if(metal)ink=mix(ink,vec3(.093,.27,.252),smoothstep(.56,.87,noise)*.58);
 vec3 c=ink*age*(ambient+brass*heat)+spec*(shine*.59+rim*.36)*mix(brass,moon,.51);
 c+=rim*.044;
 if(light){
   c=ink*(1.03+.055*sin(phase()*9.+p.x*3.));
   if(m==5)c*=.915+.085*smoothstep(-1.,.6,sin(p.y*91.));
 }
 if(run.z>.5&&!light)c*=1.-.76*exp(-6.14*dot(p-hero.xyz,p-hero.xyz));
 frag=vec4(colorFog(c,p),1.);
}
`,"trim.v":`layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 color;
layout(location=3) in float code;
uniform vec3 instruments;
uniform vec4 devices;
uniform vec4 tales; // shrine, railway, manuscript, mailbox
uniform float service;
out vec3 p,n,tint;
flat out int m,kind;
void main(){
 m=int(mod(code,10.)+.5);
 kind=int(code*.1);
 vec3 P=position,N=normal;
 float f=phase();
 tint=color;
 if(m==9){
   // A 1.5-pixel safety margin between adjacent plates in the print atlas.
   float id=round(normal.z*127.);
   N.xy=(vec2(mod(id,8.),floor(id/8.))+mix(vec2(.01),vec2(.99),normal.xy))*.125;
   if(kind==8){
     P.x+=.055*normal.y*sin(f*4.+P.y*2.+P.z);
   }
 }else if(kind==1||kind==2){
   float a=sin(f*3.+P.x*1.4+P.y*2.3)+.43*sin(f*6.+P.z);
   P.x+=a*.026;
   P.z+=a*(kind==2?.055:.025);
 }
 if(kind==3&&m!=9||kind==4&&m==9){
   float wind=.087*sin(P.y*1.86+P.x+3.*f)+.049*sin(P.x*3.+P.y*2.-4.*f);
   P.z+=wind;
   P.x+=wind*.39;
 }
 if(part==15){
   // Train coordinates are distance along the viaduct, height and gauge.
   float a=service+P.x/98.;
   vec2 base=vec2(7.,9.);
   P.xz=base+turn(vec2(0.,P.z-98.),a);
   N.xz=turn(N.xz,a);
 }
 if(part==16&&m==5&&kind==6)tint=mix(tint,vec3(.32,.97,.85),ss(abs(instruments.x)*.26));
 if(part==28&&kind==11&&sentry.w>0.&&distance(P,sentry.xyz)<.87){
   vec3 target=hero.xyz+vec3(0.,.38,0.)-sentry.xyz;
   float s=sign(sentry.z);
   float pitch=s*sentry.w*min(.48,atan(-target.y,length(target.xz)));
   float yaw=-sentry.w*clamp(atan(target.x*s,max(.12,target.z*s)),-1.04,1.04);
   vec3 q=P-sentry.xyz;
   q.yz=turn(q.yz,pitch);
   q.xz=turn(q.xz,yaw);
   P=sentry.xyz+q;
   N.yz=turn(N.yz,pitch);
   N.xz=turn(N.xz,yaw);
   if(m==5&&color.b<.5)tint=mix(tint,mix(vec3(1.83,.29,.092),vec3(.27,1.64,1.51),reply),sentry.w);
 }
 if(part==28&&(kind==9||kind==10)){
   float nearGlass=run.z*(1.-smoothstep(2.4,6.6,distance(P.xz,hero.xz)));
   if(kind==9){
     tint*=.22+.61*nearGlass;
   }else{
     // A small shift in silhouette, independent of the camera. When
     // effects are reduced the idle motion stops, but proximity still works.
     P.y+=.157*nearGlass+.012*sin(3.*f);
     P.x+=.096*nearGlass*clamp((hero.x-P.x)*.45,-1.,1.);
     if(m==5)tint*=nearGlass*(.87+.13*sin(f*7.));
   }
 }
 if(part==17){
   if(kind>=10){
     float i=float(kind-10);
     vec3 o=vec3(-44.,18.814,0.);
     float a=f*2.+i*.785398;
     float k=smoothstep(.04*i,.72+.04*i,tales.x);
     vec3 q=(P-o)*k;
     q.xz=turn(q.xz,atan(-.81*cos(a),-sin(a)));
     q.y+=.052*sin(f*13.+i+6.*q.z)*k;
     P=o+q+vec3(.29+.64*sin(a),.59+1.22*cos(2.*a+.53)+.25*sin(i+f*3.),3.23*cos(a))*k;
   }else if(kind==6||(m==9&&kind==7)){
     vec2 pin=vec2(19.939,0.);
     float angle=.31*sin(tales.x*16.)*sin(tales.x*PI);
     P.yz=pin+turn(P.yz-pin,angle);
     if(m!=9)N.yz=turn(N.yz,angle);
   }else if(kind==8&&m==5)tint=mix(vec3(.28,.185,.114),vec3(.62,1.,.926),tales.x);
 }
 if(part==18){
   if(kind==6&&m==9){
     // The ticket rises out of the slot.
     P.y=16.361+tales.y*(P.y-16.361);
     P.x=43.983+tales.y*(P.x-43.983);
   }else if(kind==6&&m==5)tint=mix(vec3(.95,.23,.073),vec3(.21,.94,.79),tales.y);
   else if(kind==6){
     vec2 pin=vec2(19.63,-3.034);
     P.yz=pin+turn(P.yz-pin,tales.y*1.14);
     N.yz=turn(N.yz,tales.y*1.14);
   }else if(kind==7)tint*=.08+.92*tales.y;
   else if(kind==8)tint*=1.-.92*tales.y;
 }
 if(part==19&&m!=9){
   // The cat wakes under the tea curtain. Keep the tail anchored at its base.
   if(kind==6||kind==7){
     if(kind==7){
       float blink=smoothstep(.975,1.,sin(5.*f));
       P.y=15.016+(P.y-15.016)*(.075+.925*tales.z)*(1.-.93*blink);
       tint*=.15+.85*tales.z;
     }
     P.y+=mix(-.092,.017,tales.z)+.008*sin(6.*f);
   }else if(kind==8){
     P.y+=tales.z*.126*sin(4.*f+P.x*7.)*smoothstep(-5.46,-5.11,P.z);
   }
 }
 if(part==20&&kind>=10){
   vec3 o=vec3(20.35,14.37,5.55);
   float k=smoothstep(.039*float(kind-10),1.,tales.w);
   vec3 d=P-o;
   d.xz=turn(d.xz,k*(1.14+.11*sin(f*2.)));
   P=o+d*k;
   P.y+=.069*k*sin(float(kind)+4.*f);
 }
 if(part==21&&m!=9){
   float fed=smoothstep(0.,.128,devices.x);
   if(kind==6)tint*=.22+.78*fed;
   if(kind==7)P=mix(vec3(-3.112,14.58,.877),P,fed);
 }
 if(part==22&&(kind==6||kind==7)){
   vec3 center=vec3(4.25,15.218,0.);
   float show=smoothstep(.06,1.57,devices.y);
   P=mix(center,P,show);
   float angle=devices.y*(kind==6?.39:-.62);
   P.xz=center.xz+turn(P.xz-center.xz,angle);
   P.y+=.089*show*sin(3.*f+P.x);
   N.xz=turn(N.xz,angle);
 }
 if(part==23&&kind>=10){
   float i=float(kind-10);
   vec3 spine=vec3(11.95,15.099,0.);
   vec3 q=P-spine;
   float a=i*.785398+f*(i<4.?2.:-2.);
   float open=smoothstep(.031*i,.88+.017*i,devices.z);
   q.xy=turn(q.xy,sign(q.x)*(.467+.68*sin(f*23.+i*8.)));
   q.xz=turn(q.xz,-a);
   float r=.81+.78*(.5+.5*cos(f*3.+i*2.));
   q+=vec3(r*sin(a),.817+.56*cos(f*4.+i*.7)+.153*sin(f*6.+i),r*cos(a));
   P=spine+q*open;
 }
 if(part==24&&kind==6){
   tint=mix(vec3(.68,.216,.039),vec3(.371,.936,.784),ss(abs(instruments.x)*.191));
 }
 if(part==25){
   if(kind==8&&m!=9){
     float angle=sign(4.25-P.x)*instruments.z*.5;
     vec2 pin=vec2(0.,19.865);
     P.zy=pin+turn(P.zy-pin,angle);
     N.zy=turn(N.zy,angle);
   }else if(kind==7){
     tint*=.52+.35*reply+.085*sin(P.y*4.+P.z+phase()*3.);
   }else if(kind==6)tint*=.31+.69*reply;
 }
 if(part==27){
   vec2 base=round(P.xz/3.)*3.;
   P.yz=vec2(0.,base.y)+turn(P.yz-vec2(0.,base.y),.11*sin(f*4.+base.x));
   P.y+=seaHeight(base)+.037;
   P.xz+=.113*vec2(sin(f+base.x),cos(2.*f+base.y));
 }else if(part>=16 && run.z<.5){
   P.yz=turn(P.yz,.0095*cos(f*3.));
   P.xy=turn(P.xy,.0038*sin(f*4.));
   P.y+=.26*sin(f*4.-.63);
 }
 p=P;n=N;
 gl_Position=project(p);
}
`,"wave.f":`in vec3 p,n;
in float ww;
out vec4 frag;
void main(){
 vec2 q=p.xz;
 float dt=distance(eye,p);
 float a=phase();
 vec3 v=normalize(eye-p);
 vec2 st=q*vec2(61.,82.);
 float w=field(st+vec2(-12.8*time,12.8*time));
 float u=field(st.yx*.73+vec2(25.6*time,0));
 float m=field(st*2.4+vec2(25.6*time,12.8*time));
 float g=grit(q*7.+vec2(0,time*12.8));
 vec3 N=normalize(n+vec3(w-.5,0.,u-.5)*.87+vec3(m-.5,0.,g-.5)*.32);
 vec3 d=reflect(-v,N);
 float spec=exp(-sq((d.y-.18)/.158))*(.53+.35*d.x);
 float crest=smoothstep(.27,.51,ww+(w-.5)*.38+(m-.5)*.32);
 float shadow=(1.-smoothstep(0.,25.,abs(q.y)))*(1.-smoothstep(40.,57.,abs(q.x)));
 float intensity=.054+.164*ss(d.y)+.209*spec+.17*spec*spec+.39*crest*(.40+.5*g);
 intensity*=1.-.64*shadow;
 float nX=abs(q.x+2.);
 float trace=exp(-sq((abs(q.y)-(10.5-.012*pow(max(0.,nX-23.),2.)))/1.5))*(1.-smoothstep(41.,54.,nX));
 intensity+=.65*trace*(.23+g)*smoothstep(.29,.68,u);
 vec3 c=vec3(.018,.037,.053)+intensity*vec3(.498,.695,.738);
 // The cold upper sky and the warm wake use the same broken wave normals.
 float silver=pow(ss(dot(d,eclipse)),27.)+.46*pow(ss(dot(d,eclipse)),156.);
 float ripple=.30+1.18*smoothstep(.34,.77,g*.26+.74*w);
 c+=vec3(.595,.333,.156)*silver*ripple*(.31+.69*(1.-shadow));
 vec2 lights=q+1.7*N.xz;
 float y=abs(lights.y);
 float line=abs(lights.x-round((lights.x+1.)/12.)*12.+1.);
 float lamps=exp(-.58*line)*(1.-smoothstep(10.,35.,y))*(1.-smoothstep(38.,50.,abs(lights.x)));
 float lateral=dot(lights-vec2(-7.75,20.5),vec2(.8660254,.5));
 lamps+=.41*exp(-.18*abs(abs(lateral)-3.6))*smoothstep(15.,27.,lights.y)*(1.-smoothstep(67.,78.,lights.y));
 c+=vec3(.87,.381,.116)*lamps*ripple*smoothstep(.28,.76,w+.26*N.x);
 c=mix(c,seaHaze,smoothstep(85.,292.,dt));
 c=mix(c,seaHaze,smoothstep(.64,.987,1.-abs(v.y))*.51*smoothstep(8.,98.,dt));
 frag=vec4(c,1.);
}
`,"wave.v":`out vec3 p,n;
out float ww;
uniform vec2 grid;
vec2 slope;
float dh,qc;
void sea(vec2 x,vec2 d,float k,float rate){
 float a=dot(x,d)+phase()*rate;
 slope+=d*(k*cos(a));dh+=sin(a)*k;qc+=sin(a)*k*length(d);
}
void main(){
 // Each instance is one row of the polar mesh. Start with the far
 // vertex to keep the same diagonal across each pair of triangles.
 vec2 uv=vec2(gl_VertexID/2,gl_InstanceID+1-gl_VertexID%2)/grid;
 vec2 forward=normalize(dir.xz);
 float theta=(uv.x-.5)*(2.64+3.643*smoothstep(.05,.53,-dir.y));
 vec2 d=turn(forward,theta);
 float t=uv.y;
 float rr=.02+pow(t,1.36)*min(139.,abs(eye.y)*1.8+51.)+108.*pow(t,4.)+666.*pow(t,27.);
 vec2 x=eye.xz+rr*d;
 dh=0.;qc=0.;slope=vec2(0);
 sea(x,vec2(.387,.285),.32,4.);
 sea(x,vec2(-.48,.76),.22,6.);
 sea(x,vec2(.855,1.157),.115,8.);
 sea(x,vec2(1.48,-.52),.104,8.);
 sea(x,vec2(-1.7,2.27),.051,11.);
 sea(x,vec2(1.,3.67),.035,14.);
 n=vec3(-slope.x,1.,-slope.y);
 p=vec3(x.x,dh,x.y);
 ww=qc;
 gl_Position=project(p);
}
`},on={step:.08,min:-600,max:600,rows:[[-569,-569,-59,-59,59,59],[-568,-568,-60,-59,59,60],[-567,-567,-60,-59,58,60],[-566,-566,-60,-59,56,60],[-565,-565,-61,-59,56,61],[-564,-564,-61,-59,57,61],[-563,-562,-62,-58,57,62],[-561,-561,-62,-58,56,62],[-560,-559,-63,-58,56,63],[-558,-558,-64,-57,39,40,55,64],[-557,-557,-64,-56,36,41,49,64],[-556,-556,-65,-55,-51,-47,-36,-36,-34,-34,-31,-29,29,65],[-555,-555,-65,-25,25,65],[-554,-554,-65,-20,20,65],[-553,-553,-66,-16,16,66],[-552,-552,-66,-11,11,66],[-551,-551,-67,-7,7,67],[-550,-549,-67,67],[-548,-547,-68,68],[-546,-544,-69,69],[-543,-542,-70,70],[-541,-539,-71,71],[-538,-536,-72,72],[-535,-535,-73,-33,-30,30,33,73],[-534,-534,-73,-36,-26,26,36,73],[-533,-533,-74,-38,-25,25,38,74],[-532,-532,-74,-39,-24,24,39,74],[-531,-531,-74,-40,-23,23,40,74],[-530,-529,-75,-41,-22,22,41,75],[-528,-528,-75,-41,-21,21,41,75],[-527,-524,-76,-42,-21,21,42,76],[-523,-523,-77,-42,-21,21,42,77],[-522,-522,-77,-41,-21,21,41,77],[-521,-520,-78,-41,-22,22,41,78],[-519,-519,-78,-40,-23,23,40,78],[-518,-518,-79,-39,-24,24,39,79],[-517,-517,-79,-38,-25,25,38,79],[-516,-516,-80,-36,-26,26,36,80],[-515,-515,-80,-33,-30,30,33,80],[-514,-514,-80,80],[-513,-510,-81,81],[-509,-507,-82,82],[-506,-505,-83,83],[-504,-504,-83,-21,-17,-16,-2,-2,3,4,17,18,22,83],[-503,-503,-84,-23,24,84],[-502,-502,-84,-23,25,84],[-501,-500,-84,-25,26,84],[-499,-499,-84,-26,27,84],[-498,-497,-85,-26,27,85],[-496,-496,-86,-25,27,86],[-495,-494,-86,-25,26,86],[-493,-490,-87,-25,25,87],[-489,-487,-88,-25,25,88],[-486,-486,-89,-25,25,88],[-485,-483,-89,-25,25,89],[-482,-478,-90,-25,25,90],[-477,-475,-89,-25,25,89],[-474,-473,-89,-24,25,89],[-472,-472,-89,-24,25,90],[-471,-471,-90,-24,25,90],[-470,-470,-92,-24,25,92],[-469,-468,-93,-24,25,93],[-467,-466,-94,-24,25,94],[-465,-465,-94,-25,25,61,73,94],[-464,-464,-94,-25,26,59,75,94],[-463,-463,-95,-25,26,59,75,95],[-462,-462,-95,-25,26,59,76,95],[-461,-461,-95,-25,26,58,76,95],[-460,-460,-95,-25,25,58,76,95],[-459,-458,-96,-25,25,59,76,96],[-457,-457,-96,-25,25,25,29,35,49,55,59,59,76,96],[-456,-456,-96,-25,31,33,51,53,76,96],[-455,-455,-97,-25,76,96],[-454,-452,-97,-25,76,97],[-451,-451,-97,-58,-52,-49,-33,-30,76,97],[-450,-450,-97,-59,76,97],[-449,-449,-97,-63,76,97],[-448,-447,-98,-65,76,98],[-446,-446,-98,-66,76,98],[-445,-443,-99,-66,76,99],[-442,-442,-99,-65,76,99],[-441,-441,-100,-65,76,100],[-440,-440,-100,-64,76,100],[-439,-436,-100,-62,76,100],[-435,-432,-101,-62,76,101],[-431,-428,-102,-62,76,102],[-427,-427,-102,-73,-67,-62,76,102],[-426,-426,-103,-75,-65,-62,76,103],[-425,-425,-103,-76,-65,-61,77,103],[-424,-424,-103,-76,-64,-61,78,103],[-423,-423,-103,-77,-63,-61,78,103],[-422,-422,-103,-77,-63,-60,78,103],[-421,-421,-104,-77,-63,-60,78,104],[-420,-420,-104,-77,-64,-60,62,66,78,104],[-419,-419,-104,-76,-64,-60,63,66,78,104],[-418,-418,-104,-76,-64,-60,63,66,77,104],[-417,-417,-104,-75,-65,-60,63,67,76,104],[-416,-416,-104,-74,-66,-62,63,69,75,104],[-415,-415,-105,-63,62,105],[-414,-410,-105,-63,63,105],[-409,-404,-106,-63,63,106],[-403,-403,-107,-63,65,107],[-402,-398,-107,-63,67,107],[-397,-395,-108,-63,67,108],[-394,-394,-108,-63,66,108],[-393,-393,-108,-62,62,108],[-392,-392,-108,-62,68,108],[-391,-391,-109,-62,69,109],[-390,-390,-109,-62,70,109],[-389,-389,-109,-61,70,109],[-388,-388,-109,-60,70,109],[-387,-387,-109,-66,71,109],[-386,-385,-109,-68,71,109],[-384,-384,-110,-72,71,110],[-383,-383,-110,-73,71,110],[-382,-380,-110,-74,70,110],[-379,-378,-110,-74,72,110],[-377,-377,-111,-74,73,111],[-376,-375,-111,-73,73,111],[-374,-371,-111,-69,73,111],[-370,-370,-112,-69,73,112],[-369,-364,-112,-70,73,112],[-363,-362,-113,-70,73,113],[-361,-361,-113,-69,73,113],[-360,-359,-113,-69,72,113],[-358,-357,-113,-69,71,113],[-356,-348,-114,-69,70,114],[-347,-345,-115,-69,71,115],[-344,-344,-115,-69,72,115],[-343,-342,-115,-70,72,115],[-341,-341,-115,-71,72,115],[-340,-333,-116,-71,72,116],[-332,-331,-117,-71,72,117],[-330,-330,-117,-71,73,75,87,117],[-329,-329,-116,-71,73,73,89,116],[-328,-328,-115,-81,-75,-73,89,115],[-327,-327,-115,-82,90,115],[-326,-326,-114,-82,90,114],[-325,-324,-114,-83,89,114],[-323,-322,-115,-83,89,115],[-321,-321,-116,-83,89,116],[-320,-320,-118,-83,90,117],[-319,-315,-118,-83,90,118],[-314,-306,-119,-83,90,119],[-305,-305,-119,-82,90,119],[-304,-304,-120,-82,90,120],[-303,-303,-120,-81,90,120],[-302,-297,-120,-77,90,120],[-296,-296,-120,-76,90,120],[-295,-295,-120,-88,-83,-76,90,120],[-294,-294,-121,-90,-81,-76,90,121],[-293,-292,-121,-91,-80,-76,90,121],[-291,-291,-121,-91,-79,-76,90,121],[-290,-289,-121,-92,-79,-76,90,121],[-288,-287,-121,-91,-80,-77,90,121],[-286,-286,-121,-90,-81,-77,90,121],[-285,-285,-121,-89,-82,-77,90,121],[-284,-284,-121,-87,-84,-77,90,121],[-283,-283,-121,-77,90,121],[-282,-281,-122,-77,91,122],[-280,-279,-122,-77,92,122],[-278,-278,-122,-77,79,80,91,122],[-277,-277,-122,-77,76,80,91,122],[-276,-276,-122,-77,77,81,90,122],[-275,-275,-122,-77,77,82,89,122],[-274,-274,-122,-77,76,84,87,122],[-273,-273,-122,-77,76,122],[-272,-270,-122,-77,77,122],[-269,-269,-122,-76,77,122],[-268,-268,-123,-76,77,123],[-267,-267,-123,-77,77,123],[-266,-266,-123,-78,77,123],[-265,-265,-123,-78,78,123],[-264,-259,-123,-78,79,123],[-258,-258,-123,-78,80,123],[-257,-251,-123,-78,81,123],[-250,-250,-123,-78,80,123],[-249,-249,-123,-78,78,123],[-248,-248,-123,-78,75,123],[-247,-247,-123,-78,74,123],[-246,-246,-123,-77,37,123],[-245,-244,-123,-76,37,123],[-243,-242,-124,-75,37,124],[-241,-241,-124,-73,37,124],[-240,-227,-124,-31,37,124],[-226,-224,-124,-32,37,124],[-223,-223,-124,-33,37,124],[-222,-221,-124,-32,37,124],[-220,-219,-124,-31,37,124],[-218,-218,-125,-30,37,125],[-217,-217,-125,-30,36,125],[-216,-216,-125,-28,34,125],[-215,-197,-125,125],[-196,-196,-125,-79,-61,125],[-195,-195,-125,-80,-60,125],[-194,-188,-125,-81,-59,125],[-187,-169,-126,-81,-59,126],[-168,-167,-126,-80,-60,126],[-166,-166,-125,124],[-165,-164,-124,124],[-163,-162,-123,123],[-161,-160,-124,124],[-159,-159,-124,125],[-158,-149,-126,126],[-148,-148,-127,-32,25,127],[-147,-146,-127,-33,26,127],[-145,-143,-127,-34,27,127],[-142,-140,-127,-34,28,127],[-139,-95,-127,-34,27,127],[-94,-94,-127,-34,78,127],[-93,-93,-127,-34,80,127],[-92,-91,-127,-34,81,127],[-90,-89,-127,-34,82,127],[-88,-88,-127,-80,83,127],[-87,-87,-128,-80,83,128],[-86,-86,-128,-81,83,128],[-85,-82,-128,-81,82,128],[-81,-81,-128,-83,82,128],[-80,-76,-128,-84,82,128],[-75,-74,-127,-84,82,127],[-73,-63,-128,-84,82,128],[-62,-59,-128,-84,81,128],[-58,-58,-128,-84,82,128],[-57,-57,-128,-84,84,128],[-56,-56,-128,-83,84,128],[-55,-54,-128,-81,85,128],[-53,-35,-128,-82,85,128],[-34,-33,-128,-82,84,128],[-32,-32,-128,-82,83,128],[-31,-29,-128,-82,81,128],[-28,-27,-128,-83,81,128],[-26,-26,-128,-83,80,128],[-25,-25,-128,-83,78,128],[-24,-24,-128,-82,79,128],[-23,-22,-128,-81,80,128],[-21,-21,-128,-80,81,128],[-20,-20,-128,-81,82,128],[-19,-18,-128,-83,82,128],[-17,-17,-127,-84,82,127],[-16,-16,-126,-84,81,126],[-15,-15,-126,-85,81,126],[-14,-13,-125,-87,80,125],[-12,-11,-125,-88,80,125],[-10,-10,-126,-88,80,126],[-9,-9,-126,-88,81,126],[-8,-8,-127,-88,81,127],[-7,8,-128,-88,81,128],[9,10,-128,-87,81,128],[11,11,-128,-85,81,128],[12,12,-128,-84,81,128],[13,13,-128,-85,81,128],[14,24,-128,-85,80,128],[25,25,-128,-85,81,128],[26,30,-128,-85,83,128],[31,35,-128,-85,83,133],[36,38,-128,-84,83,133],[39,44,-128,-85,83,133],[45,45,-128,-97,-90,-88,83,133],[46,46,-128,-97,-89,-89,83,133],[47,49,-128,-98,83,133],[50,50,-127,-98,91,133],[51,51,-128,-98,92,133],[52,53,-128,-98,93,133],[54,69,-128,-98,94,133],[70,73,-128,-98,94,128],[74,74,-128,-97,94,128],[75,75,-127,-96,94,127],[76,76,-127,-85,94,127],[77,78,-128,-85,93,128],[79,79,-128,-85,91,128],[80,82,-128,-85,81,128],[83,83,-127,-85,81,127],[84,84,-126,-85,81,126],[85,90,-125,-85,81,125],[91,91,-126,-84,81,126],[92,92,-127,-84,80,127],[93,99,-128,-82,80,128],[100,101,-127,-82,80,127],[102,104,-128,-82,80,128],[105,105,-128,-82,82,128],[106,112,-128,-82,83,128],[113,115,-127,-82,83,127],[116,118,-127,-81,83,127],[119,129,-127,-82,83,127],[130,130,-127,-82,82,127],[131,133,-127,-82,80,127],[134,134,-127,-82,80,80,94,127],[135,136,-127,-82,95,127],[137,137,-127,-82,96,127],[138,141,-127,-83,96,127],[142,142,-127,-82,96,127],[143,144,-127,-81,96,127],[145,145,-127,-80,96,127],[146,146,-127,-79,96,127],[147,147,-127,-77,96,127],[148,149,-127,-78,96,127],[150,151,-127,-79,96,127],[152,152,-127,-80,96,127],[153,153,-127,-81,96,127],[154,176,-127,-82,96,127],[177,177,-127,-81,96,127],[178,180,-127,-79,96,127],[181,192,-127,-80,96,127],[193,193,-127,-80,95,127],[194,194,-127,-80,94,127],[195,196,-127,-80,83,127],[197,198,-127,-80,82,127],[199,199,-127,-80,83,127],[200,201,-126,-80,85,126],[202,206,-126,-79,86,126],[207,208,-126,-80,86,126],[209,209,-125,-80,86,125],[210,210,-124,-80,86,124],[211,211,-124,-80,-22,22,86,124],[212,213,-123,-80,-22,22,86,123],[214,215,-124,-80,-22,22,86,124],[216,216,-125,-80,-22,22,86,125],[217,222,-126,-80,-22,22,86,126],[223,224,-126,-80,-22,22,85,126],[225,225,-126,-80,-22,22,83,126],[226,228,-126,-80,-22,22,82,126],[229,229,-126,-80,-22,23,81,126],[230,230,-126,-80,-22,24,80,126],[231,232,-126,-79,-22,126],[233,234,-126,-78,-22,126],[235,235,-126,-77,-23,126],[236,240,-126,126],[241,241,-126,62,77,126],[242,242,-126,60,78,126],[243,243,-126,60,79,126],[244,246,-125,60,79,125],[247,247,-125,59,79,125],[248,249,-125,59,80,125],[250,251,-125,60,79,125],[252,257,-125,59,79,125],[258,259,-125,60,79,125],[260,261,-125,59,80,125],[262,262,-125,59,79,125],[263,266,-125,60,79,125],[267,267,-125,61,78,125],[268,268,-125,63,66,73,76,125],[269,274,-125,125],[275,276,-124,124],[277,278,-125,125],[279,279,-125,-30,27,125],[280,280,-125,-31,29,125],[281,281,-124,-32,29,124],[282,283,-124,-32,30,124],[284,285,-124,-32,31,124],[286,286,-124,-32,32,124],[287,288,-124,-32,31,124],[289,299,-124,-32,30,124],[300,300,-123,-32,30,72,87,123],[301,301,-123,-32,30,71,88,123],[302,305,-124,-32,30,71,88,124],[306,307,-123,-32,30,71,88,123],[308,312,-123,-32,88,123],[313,313,-123,-73,88,123],[314,314,-123,-74,88,123],[315,315,-123,-75,88,123],[316,316,-123,-79,88,123],[317,318,-123,-80,88,123],[319,320,-123,-81,88,123],[321,322,-122,-81,88,122],[323,324,-122,-80,88,122],[325,335,-122,-79,88,122],[336,336,-122,-78,88,122],[337,337,-122,-88,-82,-78,88,122],[338,338,-122,-89,-81,-76,88,122],[339,339,-122,-89,-81,-75,88,122],[340,340,-122,-90,-80,-75,88,122],[341,341,-122,-90,-80,-76,88,122],[342,343,-121,-89,-81,-76,88,121],[344,344,-121,-87,-83,-76,88,121],[345,347,-121,-76,88,121],[348,348,-121,-76,89,121],[349,350,-121,-76,90,121],[351,351,-121,-76,74,78,90,121],[352,352,-121,-76,75,79,90,121],[353,353,-121,-76,75,79,89,121],[354,354,-121,-76,75,80,89,121],[355,355,-121,-76,75,82,87,121],[356,357,-121,-76,75,121],[358,358,-119,-76,75,119],[359,359,-118,-76,75,118],[360,360,-118,-76,76,118],[361,361,-117,-77,76,117],[362,363,-117,-78,76,117],[364,364,-117,-78,75,117],[365,366,-118,-78,75,118],[367,367,-119,-78,75,119],[368,370,-120,-78,75,120],[371,371,-119,-78,78,119],[372,373,-119,-78,79,119],[374,377,-119,-78,80,119],[378,379,-119,-78,79,119],[380,380,-119,-78,78,119],[381,382,-119,-78,74,119],[383,383,-119,-78,72,119],[384,384,-118,-77,68,118],[385,386,-118,-75,69,118],[387,387,-118,-74,70,118],[388,388,-118,-73,71,118],[389,389,-118,-64,71,118],[390,390,-118,-66,71,118],[391,391,-118,-68,70,118],[392,392,-118,-69,70,118],[393,395,-118,-69,69,118],[396,398,-117,-69,69,117],[399,400,-117,-68,70,117],[401,402,-117,-68,71,117],[403,403,-117,-67,71,117],[404,404,-117,-67,72,117],[405,406,-117,-65,72,117],[407,407,-116,-65,72,116],[408,409,-116,-65,71,116],[410,413,-116,-65,72,116],[414,415,-116,-65,71,116],[416,416,-116,-65,72,116],[417,419,-115,-64,72,115],[420,422,-115,-64,71,115],[423,423,-114,-64,70,114],[424,424,-114,-64,69,114],[425,428,-114,-65,69,114],[429,429,-114,-76,-71,-68,69,114],[430,430,-114,-77,-70,-69,69,114],[431,431,-114,-78,69,114],[432,436,-113,-78,69,113],[437,437,-113,-78,81,113],[438,438,-113,-78,83,113],[439,439,-112,-78,83,112],[440,442,-112,-78,84,112],[443,444,-112,-78,83,112],[445,445,-112,-78,81,112],[446,449,-111,-78,70,111],[450,450,-110,-78,70,110],[451,451,-111,-78,70,111],[452,457,-110,-78,70,110],[458,460,-109,-78,70,109],[461,462,-109,-78,69,109],[463,466,-108,-78,69,108],[467,467,-108,-78,72,108],[468,468,-107,-78,73,107],[469,471,-107,-78,74,107],[472,474,-106,-78,74,106],[475,475,-106,-78,73,106],[476,476,-106,-78,72,106],[477,478,-105,-78,68,105],[479,479,-105,-78,66,105],[480,480,-105,-78,32,105],[481,482,-104,-78,32,104],[483,483,-104,-78,-55,-52,-34,-31,32,104],[484,484,-104,-78,-61,-61,-57,-50,-36,-29,-25,-25,32,104],[485,488,-103,-78,-61,-25,32,103],[489,490,-102,-78,-61,-25,32,102],[491,491,-102,-77,-62,-25,32,102],[492,492,-102,-76,-63,-25,32,102],[493,494,-101,-25,32,101],[495,495,-100,-25,32,100],[496,496,-98,-25,32,98],[497,497,-98,-25,32,97],[498,501,-97,-25,32,97],[502,502,-97,-25,31,97],[503,504,-98,-25,31,98],[505,506,-98,-26,31,98],[507,507,-97,-27,31,97],[508,509,-97,-27,32,97],[510,511,-96,-26,32,96],[512,512,-96,-25,32,96],[513,513,-95,-25,32,95],[514,514,-95,-24,-17,-10,10,24,31,95],[515,515,-95,-33,-30,-11,11,30,33,95],[516,516,-94,-36,-26,-11,11,26,36,94],[517,517,-94,-38,-25,-11,12,25,38,94],[518,518,-94,-39,-24,-11,12,24,39,94],[519,519,-93,-40,-23,-11,12,23,40,93],[520,521,-93,-41,-22,-11,12,22,41,93],[522,522,-92,-41,-21,-11,12,21,41,92],[523,523,-91,-42,-21,-11,12,21,42,91],[524,526,-91,-42,-21,-12,12,21,42,91],[527,527,-90,-42,-21,-12,12,21,42,90],[528,528,-90,-41,-21,-12,12,21,41,90],[529,530,-89,-41,-22,-11,12,22,41,89],[531,531,-88,-40,-23,-11,12,23,40,88],[532,532,-88,-39,-24,-11,12,24,39,88],[533,533,-87,-38,-25,-10,12,25,38,87],[534,534,-87,-36,-26,-10,12,26,36,87],[535,535,-86,-33,-30,-10,12,30,33,86],[536,536,-86,-10,11,86],[537,537,-85,-9,10,85],[538,538,-85,-12,12,85],[539,539,-84,-13,13,84],[540,540,-84,-14,14,84],[541,541,-83,-14,14,83],[542,543,-82,-14,14,82],[544,545,-81,-14,14,81],[546,546,-80,-14,14,80],[547,547,-79,-14,14,79],[548,549,-78,-14,14,78],[550,550,-77,-14,14,77],[551,552,-76,-14,14,76],[553,553,-75,-14,14,75],[554,554,-74,-14,14,74],[555,556,-73,-14,14,73],[557,557,-72,-14,14,72],[558,558,-71,-14,14,71],[559,560,-70,-14,14,70],[561,561,-69,-13,13,69],[562,562,-68,-12,12,68],[563,563,-67,67],[564,564,-66,66],[565,565,-65,65],[566,566,-64,64],[567,567,-63,63],[568,568,-62,62],[569,569,-61,61],[570,570,-60,60],[571,571,-59,59],[572,572,-58,58],[573,573,-56,56],[574,574,-54,54],[575,575,-51,51],[576,576,-49,49],[577,577,-47,47],[578,578,-45,45],[579,579,-43,43],[580,580,-41,41],[581,581,-39,39],[582,582,-36,36],[583,583,-34,34],[584,584,-32,32],[585,585,-29,29],[586,586,-26,26],[587,587,-24,24],[588,588,-21,21],[589,589,-18,18],[590,590,-15,15],[591,591,-12,12],[592,592,-9,9],[593,593,-6,6],[594,594,-4,4],[595,595,-1,1]]};async function Qa(G,{signal:P,motion:X,exit:_,failedToLoad:Q}){let A=G!==document,E=X(),Zn=A?Yn(G,"/assets/cabin/voyage-screen.css?v=17b1ce4a79d8",P):Promise.resolve(),W=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],ne=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Y=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],It=(e,t,n)=>W(Y(e,1-n),Y(t,n)),Te=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],xe=e=>Y(e,1/(Math.hypot(...e)||1)),ye=e=>13.6+6.4*Math.pow(Math.max(0,-e/54),3)+2.5*Math.pow(Math.max(0,e/48),4),Be=[[-54,0],[-52,1.4],[-47,4.5],[-40,7.2],[-32,9],[-20,10.3],[5,10.65],[28,10.1],[40,8.4],[46,5],[48,0]];function Qn(e){if(e<=-54||e>=48)return 0;let t=0;for(;Be[t+1][0]<e;)t++;let[n,a]=Be[t],[o,r]=Be[t+1],c=l=>{let f=Be[Math.max(0,l-1)],h=Be[Math.min(Be.length-1,l+1)];return(h[1]-f[1])/(h[0]-f[0])},s=(e-n)/(o-n);return a+(r-a)*s*s*(3-2*s)+(o-n)*s*(1-s)*((1-s)*c(t)-s*c(t+1))}function Ca(e,t){let n=Math.max(0,Math.min(1.4,1-t/ye(e)));return Qn((e-(-54+n*5))*102/(102-9*n)+-54)*(1-.084*n-.073*n*n)}let sn=[0,1,0],Ba=[1,0,0],Jn=[0,0,1],Dt=2*Math.PI,V=null,J=0;function ea(){let e=new ArrayBuffer(V.buffer.byteLength*2);new Uint8Array(e).set(new Uint8Array(V.buffer)),V=new Float32Array(e,V.byteOffset)}function _t(e,t,n,a,o,r){V[J++]=e[0],V[J++]=e[1],V[J++]=e[2],V[J++]=t[0],V[J++]=t[1],V[J++]=t[2],V[J++]=n,V[J++]=a,V[J++]=o,V[J++]=r}function be(e,t,n,a,o=0,r,c,s){J+30>V.length&&ea();let l=r||xe(Te(ne(t,e),ne(n,e))),f=(a>>16&255)/255,h=(a>>8&255)/255,p=(a&255)/255;_t(e,l,f,h,p,o),_t(t,c||l,f,h,p,o),_t(n,s||l,f,h,p,o)}function Ue(e,t,n,a,o,r=0){be(e,t,n,o,r),be(e,n,a,o,r)}function rn(e,t,n,a,o,r){let c=Y(ne(ne(ne(Y(e,2),t),n),a),.5),s=W(c,t),l=W(s,n),f=W(c,n),h=W(c,a),p=W(s,a),w=W(l,a),d=W(f,a);Ue(h,p,w,d,o,r),Ue(s,c,f,l,o,r),Ue(l,f,d,w,o,r),Ue(c,s,p,h,o,r),Ue(p,s,l,w,o,r),Ue(c,h,d,f,o,r)}function Ua(e,t,n,a=0,o=0,r=0,c=0){let s=Math.cos(o),l=Math.sin(o),f=Math.cos(r),h=Math.sin(r),p=Math.cos(c),w=Math.sin(c);function d(g,y,m){let z=p*y-w*m,S=w*y+p*m,le=f*g-h*z;return[s*le+l*S,h*g+f*z,s*S-l*le]}rn(e,d(t[0],0,0),d(0,t[1],0),d(0,0,t[2]),n,a)}function cn(e){let t=xe(Te(Math.abs(e[1])>.999?Jn:sn,e));return[t,Te(e,t)]}function Fa(e,t,n,a,o=0,r=n){let c=ne(t,e),[s,l]=cn(xe(c));rn(It(e,t,.5),c,Y(s,n),Y(l,r),a,o)}function ln(e,t,n,a,o,r){let c,s,l;for(let f=0;f<e.length;f++){let h=xe(ne(e[Math.min(e.length-1,f+1)],e[Math.max(0,f-1)])),p=l?xe(Te(l,h)):cn(h)[0],w=Te(h,p);l=w;let d=[],g=[],y=e[f];for(let m=0;m<o;m++){let z=Dt*m/o,S=W(Y(p,Math.cos(z)),Y(w,Math.sin(z)));g.push(S),d.push(W(y,Y(S,typeof t=="number"?t:t[f])))}for(let m=0;m<o;m++){let z=(m+1)%o;f>0&&(be(c[m],c[z],d[z],n,a,s[m],s[z],g[z]),be(c[m],d[z],d[m],n,a,s[m],g[z],g[m])),r&&m>=1&&z>0&&(f||be(d[0],d[z],d[m],n,a),f===e.length-1&&be(d[0],d[m],d[z],n,a))}c=d,s=g}}function Ga(e,t,n,a,o=0,r=7,c=n){ln([e,t],[n,c],a,o,r,!0)}function Wa(e,t,n,a=0,o=5){ln(e,t,n,a,o,!1)}function Oa(e,t,n,a=0,o=12,r=8){typeof t=="number"&&(t=[t,t,t]);let c,s;for(let l=0;l<=r;l++){let f=Dt*.5*l/r,h=Math.cos(f),p=Math.sin(f),w=[],d=[];for(let g=0;g<o;g++){let y=Dt*g/o,m=Math.cos(y)*p,z=Math.sin(y)*p;w.push(W(e,[m*t[0],h*t[1],z*t[2]])),d.push(xe([m/t[0],h/t[1],z/t[2]]))}if(l)for(let g=0;g<o;g++){let y=(g+1)%o;l>1&&be(c[g],c[y],w[y],n,a,s[g],s[y],d[y]),l<r&&be(c[g],w[y],w[g],n,a,s[g],d[y],d[g])}c=w,s=d}}let O=Object.freeze({quayX:-7.75,quayZ:20.5,quayS:56,quayY:5.8,topY:14.5,stairStart:4,stairEnd:20,gateX:4,gateZ:10.55,gateY:13.65,openingSeconds:2,approachSpeed:5.43,deckSpeed:4.35}),ee=[{x:-3.45,rx:1.46,rz:1.06,color:6499366},{x:4.25,radius:1.24,color:1784916},{x:11.95,rx:1.38,rz:.94,color:2244918}],dt=3.85,fe=5.9,Lt=13.658,fn=1.28,he=ee[0].x-dt,we=ee[2].x+dt,hn=e=>Math.min(2,Math.max(0,Math.floor((e-he)/(dt*2))));function Ht(e,t){return e>he&&e<we&&Math.abs(t)<fe?hn(e):-1}function dn(e,t,n){let a=ee[e],o=Math.abs(t-a.x),r=Math.abs(n);return a.radius?Math.hypot(o,r)-a.radius:Math.hypot(Math.max(0,o-a.rx),Math.max(0,r-a.rz))}function ut(e,t){let n=hn(e),a=Math.abs(e-ee[n].x),o=Math.abs(t);if(!(e<he-.4||e>we+.4||o>8))return o>fe+.61?ye(e)+.012:e<he+.4||e>we-.4||o>fe-.57&&a>fn-.35?null:o>fe-.57?Lt+(ye(e)+.012-Lt)*Math.max(0,(o-fe)/.61):a>dt-.43&&o>fn-.35||a>2.71&&(o>1.25||e<ee[0].x||e>ee[2].x)||dn(n,e,t)<.295?null:Lt}function ta(e,t){let n=t[0]-e.x,a=t[2]-e.z,o=Math.hypot(n,a);if(e.x<he-o||e.x>we+o||Math.abs(e.z)>fe+o)return 99;let r=de(e);for(let c=.2;c<o;c+=.095){let s=e.x+n*c/o,l=e.z+a*c/o;if(r?pn(s,l)===null:ut(s,l)===null)return Math.max(.16,c-.07)}return 99}let ae=17.95,j=ee[1].x,M={toe:2.1,top:8.34,z:7.34,half:.85,steps:24,clearance:.35},un=[{x:j-7.4,radius:1.02},{x:j+7.4,radius:1.15}];function Vt(e,t){let n=ye(j+t*M.toe)+.012,a=Math.max(0,Math.min(1,(e-M.toe)/(M.top-M.toe)));return n+(ae-n)*a}function de(e){return e.y===ae&&e.x>he&&e.x<we&&Math.abs(e.z)<8.34}function ze(e){let t=Math.sign(e.z),n=(e.x-j)*t;return n>=M.toe&&n<M.top&&Math.abs(Math.abs(e.z)-M.z)<M.half&&Math.abs(e.y-Vt(n,t))<.001}function na(e,t){return Math.abs(t)<3.1?e<1?0:e>7.5?1:2:-1}function pn(e,t){let n=Math.abs(t),a=(e-j)*Math.sign(t);if(e<he+.34||e>we-.34||n>M.z+M.half-M.clearance||a>M.toe-.3&&a<M.top+.29&&n>M.z-M.half-.29&&(a<M.top||n<M.z-M.half+.29))return null;if(n>3.73)return ae;let o=Math.abs(e-j);if(o<2.55)return ae;if(o<3.25)return null;let r=un[e<j?0:1],c=Math.abs(e-r.x);return n>2.47&&c>.91||c>3.23||Math.hypot(c,n)<r.radius+.3?null:ae}function aa(e,t,n){if(e<he-.3||e>we+.3||Math.abs(t)>8.7)return;let a=Math.sign(t),o=(e-j)*a,r=Math.abs(Math.abs(t)-M.z);if(o>=M.toe&&o<M.top&&r<=M.half-M.clearance){let c=Vt(o,a);if(c<ye(e)+.23||Math.abs(n-c)<.22)return c}if(n>ae-.22)return pn(e,t);if(o>=M.toe-.22&&o<M.toe+3.04&&r<M.half+.24&&(o>=M.toe||r>M.half-M.clearance))return null}let pt=-44.88,Ct=44.61,Bt=-3.98,vn=[[pt,0,.72,2.82],[Ct,Bt,.92,1.47],[-13.37,-5.6,2.43,1.06],[19.78,5.55,1.73,.96]];function oa(e,t){return vn.some(([n,a,o,r])=>Math.abs(e-n)<o&&Math.abs(t-a)<r)}function ia(e,t){for(let n=0;n<2;n++){let[a,o,r]=vn[3-n];if(Math.hypot(Math.max(0,Math.abs(e-a)-r+.61),t-o)<2.88)return n}return-1}function sa(e,t){return Math.hypot(e-pt,t)<3.01?0:Math.hypot(e-Ct,t-Bt)<2.99?1:-1}let L=(e,t,n)=>Math.min(n,Math.max(t,e)),Fe=e=>L(e,0,1),x=e=>Fe(e)**2*(3-2*Fe(e)),Je=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t)),{quayX:Ge,quayZ:We,quayS:oe,quayY:vt,topY:Ut,stairStart:mn,stairEnd:et,gateX:gn,gateY:ra,gateZ:xn}=O,Oe=Math.sqrt(.75),tt=Math.hypot(gn-Ge,We-xn),Ae=(gn-Ge)/tt,Ee=(We-xn)/tt,ke=Math.PI/6,mt=Math.atan2(Ae,Ee);function Se(e,t){let n=e-Ge,a=t-We;return{s:oe+.5*n-Oe*a,l:Oe*n+.5*a,d:Ae*n-Ee*a,b:Ee*n+Ae*a}}function yn(e){return Ut-Fe((e-mn)/(et-mn))*(Ut-vt)}function ca(e,t=0){return[Ge+.5*(e-oe)+Oe*t,We-Oe*(e-oe)+.5*t]}function ja(e,t=0){return[Ge+Ae*e+Ee*t,We-Ee*e+Ae*t]}function bn(){let[e,t]=ca(2.8);return{x:e,z:t,y:Ut,yaw:ke,view:ke,tilt:0,distance:4.15,step:0,gait:0}}let wn=new Map;for(let[e,t,...n]of on.rows)for(let a=e;a<=t;a++)wn.set(a,n);function la(e,t){if(oa(e,t))return!1;let n=ut(e,t);if(n!==void 0)return n!==null;let a=wn.get(Math.round(e/on.step)),o=Math.round(t/on.step);if(!a)return!1;for(let r=0;r<a.length;r+=2)if(o>=a[r]&&o<=a[r+1])return!0;return!1}function zn(e,t,n=0){let a=aa(e,t,n);if(a!==void 0)return a;if(t<10.46&&la(e,t))return ut(e,t)??ye(e)+.012;let{s:o,l:r,d:c,b:s}=Se(e,t),l=tt-c,f=-1.346+.5*x((3.8-l)/1.6);if(c>=0&&l>=0&&s>=f&&s<=1.346){let h=vt+.011+(ra-vt)*c/tt,p=1-x((t-10.46)/.62);return h+p*Math.max(0,ye(e)+.012-h)}return l<0&&e>2.43&&e<5.61&&t>=9.3&&t<=10.72+Math.max(0,5.6-e)*1.65&&s<1.45?ye(e)+.012:o>=-1.58&&o<=oe+.3&&Math.abs(r)<2.69?yn(o):(e-Ge)**2+(t-We)**2<=4.85**2&&(c<=.14||Math.abs(s)>2.14)?vt+.01:null}function fa(e,t,n){let{s:a,d:o,b:r}=Se(e.x,e.z),c=(s,l)=>{let f=zn(s,l,e.y);return f===null||Math.abs(f-e.y)>.22?!1:(e.x=s,e.z=l,e.y=f,!0)};if(!c(e.x+t,e.z+n)){if(o<tt+.1&&Math.abs(r)<1.72&&o>-.2){let s=t*Ae-n*Ee;if(c(e.x+Ae*s,e.z-Ee*s))return}else if(a<=oe-4.5){let s=.5*t-Oe*n;if(c(e.x+.5*s,e.z-Oe*s))return}if(!(Math.abs(t)>1e-7&&c(e.x+t,e.z))&&!(Math.abs(n)>1e-7&&c(e.x,e.z+n))&&!(ut(e.x,e.z)!==void 0||ze(e)||de(e))){for(let s of[1,-1])if(Math.abs(t)>Math.abs(n)&&c(e.x+t,e.z+s*.081)||Math.abs(n)>Math.abs(t)&&c(e.x+s*.081,e.z+n))return}}}function Ft(e){if(de(e))return x((4.85-Math.abs(e.z))/2.6);if(ze(e))return x((fe+2.35-Math.abs(e.z))/3.25)*x((ae-e.y)/1.35);let t=Math.min(e.x-he,we-e.x);return x((t+1.8)/1.8)*x((fe+2.35-Math.abs(e.z))/3.25)}function kn(e,t){if(ze(e))return t?3.8:2.24;if(de(e))return(t?5.1:3.08)-.56*Ft(e);let n=Ft(e);if(n>0){let o=t?7.25:O.deckSpeed;return o+((t?4.7:2.58)-o)*n}if(t)return 7.25;let a=x((10.48-e.z)/1.4);return O.approachSpeed+(O.deckSpeed-O.approachSpeed)*a}function ha(e,t,n,a,o){let r=Math.hypot(n,a),c=Math.min(1,r);(!r||e.routeHeading!==e.view)&&(e.approaching=!1);let s=e.x,l=e.z,f=Math.max(1,Math.ceil(t*kn(e,o)*c/.048));for(let p=0;p<f&&r>.01;p++){let{s:w,l:d,d:g,b:y}=Se(e.x,e.z),m=n>.5&&Math.abs(a)<.14&&w>oe-6&&g<7&&(Math.abs(d)<3.36||Math.abs(y)<1.5)&&Math.abs(Je(e.view,ke+(mt-ke)*x((w-oe+2)/4)))<.48,z=kn(e,o)*c*t/f,S=e.view+Math.atan2(a,n);if(m){let le=ke+(mt-ke)*x((w-oe+2)/4);e.view+=Je(le,e.view)*(1-Math.exp(-t*5/f)),S=g<0?ke-Math.atan2(d,Math.max(.45,oe-w)):mt-Math.atan2(y,2.3)}m&&(e.approaching=!0),(!n||Math.abs(a)>.04||Math.abs(Je(S,e.view))>.35||e.z<6.2)&&(e.approaching=!1),e.approaching&&e.z<10.46&&e.x>3.1&&e.x<5.5&&(S=Math.atan2(ee[1].x-e.x,Math.max(.4,e.z-fe)),e.view+=Je(S,e.view)*(1-Math.exp(-t*5/f))),e.approaching&&(e.routeHeading=e.view),fa(e,Math.sin(S)*z,-Math.cos(S)*z)}let h=Math.hypot(e.x-s,e.z-l);if(h>5e-4){let p=Math.atan2(e.x-s,l-e.z);e.yaw+=Je(p,e.yaw)*(1-Math.exp(-t*15)),e.step+=h*(o?3.25:3.92)}e.gait+=((h>.001?c:0)-e.gait)*(1-Math.exp(-13*t))}function da(e){if(!ze(e))return e.y;let t=Vt(M.toe,Math.sign(e.z)),n=(ae-t)/M.steps;return e.y+.5*n*x((e.y-t)/n)*x((ae-e.y)/n)}function Mn(e,t=1.5){let{s:n}=Se(e.x,e.z),a=Ft(e),o=Math.sin(e.view),r=-Math.cos(e.view),c=Math.sign(e.z),s=(e.x-j)*c,h=x((1.66-Math.abs(Math.abs(e.z)-M.z))/.99)*x((s-M.toe+2.05)/2.65)*x((M.top+2-s)/2.65)*(ze(e)||de(e)?1:1-x((s-M.toe)/1.9)),p=de(e)?1:ze(e)?x((s-M.top+1.6)/1.6):0,w=Math.max(a,h*.83,p*.33),d=e.distance+(L(e.distance*.78,2.38,4.1)-e.distance)*w,g=(1-x((n-3.2)/6.8))*x((t-.58)/.65)*x((Math.cos(e.view-ke)-.15)/.75),y=g*d*.157,m=g*d*.106,z=e.x-o*d-r*y,S=e.z-r*d+o*y,le=x((n-3)/5)*(1-x((n-et+1.8)/6)),Jt=n<et+8?Math.max(0,yn(Se(z,S).s)-e.y):0,me=x((13-e.z)/3),Ce=2.06+.2*le+.39*me,B=e.y+Ce+d*e.tilt+Jt*.74,ge=e.y+1.76-.41*le-.35*me-.23*x((n-et)/12),k=e.y+L(1.96+d*e.tilt,.7,3.08),en=x((7.4-Math.hypot(e.x-pt,e.z))/4.6)*x((-o-.3)/.64)+x((6.7-Math.hypot(e.x-Ct,e.z-Bt))/4.1)*x((o-.28)/.66),tn=x((1.01-t)/.58),q=o*c*h,Qe=L(B+(k-B)*a-d*(.26*q-.29*Math.max(0,-q)),e.y+.66,e.y+9);return[[z,Qe,S],[e.x+r*m,ge+(e.y+1.07-ge)*a+.56*q+.09*p+.57*en,e.z-o*m],61+5*a+5*h+tn*18]}function ua(e,t,n,a,o,r,c=0){let s=Math.max(0,t+n-Math.max(t,O.openingSeconds));for(;s>1e-8;){let l=Math.min(s,.016666666666666666);c&&(e.approaching=!1),e.view+=c*l*1.8,ha(e,l,a,o,r),s-=l}}function pa(e){return 5.2*e/O.openingSeconds}function va(e,t,n){let a=Mn(e,t);if(n>=1)return a;let o=x((n-.28)/.58),r=x((n-.67)/.33),{x:c,y:s,z:l,view:f}=e,h=1.65+1.03*o,p=-.36*(1-o),w=[c-h*Math.sin(f+p),s+7.35-5.7*o,l+h*Math.cos(f+p)],d=[c,s+2.67-2*x((n-.31)/.43),l],g=51+6*(1-x((t-.45)/.42)),y=.33+.16*x((1.01-t)/.58),m=x(1-(1-n)/y);return[It(w,a[0],r),It(d,a[1],r),g+(a[2]-g)*m]}let Ne=new Float32Array(96);function ma(e,t){let n=x((t-.625)/.158),a=Fe((t-.742)/.09),o=.245*(1-a*a),r=x((t-.832)/.037)*(1-x((t-.869)/.085)),c=x((t-.91)/.035)*(1-x((t-.945)/.055));for(let s=0;s<32;s++){let l=t-s*.0058,f=e.view+(l-.29)*17.5,h=.47*x((l-.2)/.22)*(1-x((l-.53)/.22));Ne[3*s]=e.x+Math.cos(f)*h,Ne[3*s+1]=e.y+2.95-2.15*x((l-.24)/.5)-.245*x((l-.742)/.09),Ne[3*s+2]=e.z+Math.sin(f)*h}return[t,n,o,.084*r-.018*c]}let Pn=e=>G.getElementById(e),R=Pn("scene"),gt=matchMedia("(pointer: coarse)").matches,i=R.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:gt?"default":"high-performance"}),je=!1,nt=null;function qn(){if(!i||i.isContextLost())return;let e=Math.max(1,innerWidth),t=Math.max(1,innerHeight),n=je?780:gt?1280:1780,a=je?5e5:gt?95e4:21e5,o=Math.min(devicePixelRatio||1,n/Math.max(e,t),Math.sqrt(a/(e*t))),r=Math.max(1,Math.floor(e*o)),c=Math.max(1,Math.floor(t*o));R.width!==r&&(R.width=r),R.height!==c&&(R.height=c),i.viewport(0,0,i.drawingBufferWidth,i.drawingBufferHeight)}async function Tn(e,t){let n=await fetch(e,{mode:"same-origin",signal:t});if(!n.ok)throw new Error("Scene asset HTTP "+n.status);return new Uint8Array(await n.arrayBuffer())}async function Gt(e,t){let n=new Image,a=()=>n.removeAttribute("src");t.addEventListener("abort",a,{once:!0});try{return n.src=e,await n.decode(),n}finally{t.removeEventListener("abort",a)}}async function ga(e){e.throwIfAborted();let t=new Worker(qe.worker),n=new AbortController,a=()=>{t.terminate(),n.abort(e.reason)};e.addEventListener("abort",a,{once:!0});try{let o=new Promise((r,c)=>{n.signal.addEventListener("abort",()=>c(n.signal.reason),{once:!0}),t.onmessage=s=>r(s.data),t.onerror=s=>c(new Error(s.message||"Scene worker failed")),t.onmessageerror=()=>c(new Error("Unreadable scene data")),Tn(qe.ao,n.signal).then(s=>{n.signal.aborted||t.postMessage(s,[s.buffer])}).catch(c)});return await Promise.all([o,Gt(qe.sky,n.signal),A?null:Gt(qe.floor,n.signal),Tn(qe.noise,n.signal),Gt(qe.etching,n.signal)])}finally{e.removeEventListener("abort",a),n.signal.aborted||a()}}function xa(e){let t=`#version 300 es
precision highp float;
precision highp int;
`+Kn[e==="hatch"?"hatchBase":"base"],n=i.createProgram();for(let[a,o]of[[".v",i.VERTEX_SHADER],[".f",i.FRAGMENT_SHADER]]){let r=i.createShader(o),c=Kn[e+a];i.shaderSource(r,t+`
`+c),i.compileShader(r),i.attachShader(n,r),i.deleteShader(r)}return i.linkProgram(n),{name:e,program:n}}function ya({name:e,program:t}){if(!i.getProgramParameter(t,i.LINK_STATUS)){let o=i.getAttachedShaders(t)?.map(r=>i.getShaderInfoLog(r))||[];throw new Error([e,i.getProgramInfoLog(t),...o].join(`
`))}i.useProgram(t);let n={},a=i.getProgramParameter(t,i.ACTIVE_UNIFORMS);for(let o=0;o<a;o++){let r=i.getActiveUniform(t,o).name;n[r]=i.getUniformLocation(t,r)}return n.clouds&&i.uniform1i(n.clouds,0),n.noiseMap&&i.uniform1i(n.noiseMap,1),n.plates&&i.uniform1i(n.plates,3),n.floorArt&&i.uniform1i(n.floorArt,2),{u:n,program:t}}function xt(e,t){let n=e===1;i.activeTexture(i.TEXTURE0+e),i.bindTexture(i.TEXTURE_2D,i.createTexture());for(let a of[i.TEXTURE_MIN_FILTER,i.TEXTURE_MAG_FILTER])i.texParameteri(i.TEXTURE_2D,a,i.LINEAR);for(let a of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(i.TEXTURE_2D,a,n?i.REPEAT:i.CLAMP_TO_EDGE);if(n){if(t.length!==256*256*2)throw new Error("Noise asset mismatch");i.texImage2D(i.TEXTURE_2D,0,i.RG8,256,256,0,i.RG,i.UNSIGNED_BYTE,t)}else e===3?(i.texImage2D(i.TEXTURE_2D,0,i.R8,i.RED,i.UNSIGNED_BYTE,t),i.generateMipmap(i.TEXTURE_2D),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR)):i.texImage2D(i.TEXTURE_2D,0,i.RGB,i.RGB,i.UNSIGNED_BYTE,t)}function An(e,t,n){i.bindBuffer(i.ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ARRAY_BUFFER,e,i.STATIC_DRAW);for(let[a,o,r,c=i.FLOAT,s=!1]of n)i.enableVertexAttribArray(a),i.vertexAttribPointer(a,o,c,s,t,r)}function ba(e){let t=i.createVertexArray();i.bindVertexArray(t),An(e.vertices,20,[[0,3,0],[1,3,12,i.BYTE,!0],[2,3,16,i.UNSIGNED_BYTE,!0],[3,1,15,i.UNSIGNED_BYTE],[4,1,19,i.UNSIGNED_BYTE,!0]]),i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ELEMENT_ARRAY_BUFFER,e.indices,i.STATIC_DRAW);let n=i.createVertexArray();i.bindVertexArray(n),An(e.lamps,16,[[0,3,0],[1,1,12]]),i.bindVertexArray(null),i.bindBuffer(i.ARRAY_BUFFER,null);let{details:a,sentries:o,ranges:r,counts:c,boxes:s,pierBoxes:l,roomBoxes:f,upperBoxes:h}=e;return{vao:t,lamps:n,details:a,sentries:o,ranges:r,counts:c,boxes:s,pierBoxes:l,roomBoxes:f,upperBoxes:h}}function En(e,t,n){let a=xe(Te(e,sn)),o=Te(a,e),r=Y(e,t),c=Y(r,n);return[ne(r,o),W(r,o),ne(c,a),W(c,a)]}function yt([e,t,n,a,o,r],c,s){return s.some(([l,f,h])=>((l<0?e:a)-c[0])*l+((f<0?t:o)-c[1])*f+((h<0?n:r)-c[2])*h<-.03)}function wa(e,t,n,a,o,r=En(n,a,o),c=0){let s=[];for(let l of e){let f=l[6];if(!yt(l,t,r)){let h=s[s.length-1];h&&h[1]===c?h[1]=f:s.push([c,f])}c=f}return s}function za([e,t,n,a],o,r){let c=0,s=1;for(let[l,f,h,p]of[[r.x,o[0],e,n],[r.z,o[2],t,a]]){let w=f-l;if(Math.abs(w)<1e-4){if(Math.abs(h-l)>p)return!1}else{let d=(h-l-p)/w,g=(h-l+p)/w;c=Math.max(c,Math.min(d,g)),s=Math.min(s,Math.max(d,g))}}return c<=s}let Sn=[0,0,0,0];function ka(e,t){let n=Sn;for(let[a,o,r]of e){let c=Math.abs(t.x-a),s=(t.z-r)*Math.sign(r);if(c>=2.78||s<=-.24||s>=5.6||t.y>o-1.3)continue;let l=x((2.78-c)/1.43)*x((s+.24)/1.24)*x((5.6-s)/1.7);l>n[3]&&(n=[a,o,r,l])}return n}async function Ma(){if(P.throwIfAborted(),!i)throw new Error("WebGL 2");let e=i.getExtension("WEBGL_debug_renderer_info");je=!!e&&/swiftshader|llvmpipe|software/i.test(i.getParameter(e.UNMASKED_RENDERER_WEBGL)),qn();let t=["sky","wave","model","trim","steam","air","glow","post",A?"motes":"hatch"].map(xa),[n,a,o,r,c]=await ga(P);if(P.throwIfAborted(),i.isContextLost())throw new Error("WebGL context lost");xt(0,a),xt(1,r),o&&xt(2,o),xt(3,c);let s=ba(n),l={};for(let h of t)l[h.name]=ya(h);let f=i.getError();if(f!==i.NO_ERROR)throw new Error("WebGL scene setup failed: "+f);i.clearColor(.045,.05,.052,1),nt=Pa(s,l)}function Pa(e,t){let[n,a]=je?[124,80]:gt?[208,128]:[272,162];return function(r,c,s,l,f,h=1){let[p,w,d]=c,g=da(s),y=xe(ne(w,p)),m=R.width/R.height,z=Math.tan(Math.PI*d/360),S=A&&l&&h<1,le=S?ma(s,h):null,Jt=l?ka(e.sentries,s):Sn;function me(B){let{program:ge,u:k}=t[B];return i.useProgram(ge),k.eye&&i.uniform3fv(k.eye,p),k.dir&&i.uniform3fv(k.dir,y),k.time&&i.uniform1f(k.time,r),k.cut&&i.uniform1f(k.cut,l?ta(s,p):99),k.instruments&&i.uniform3fv(k.instruments,s.instruments??[0,0,0]),k.devices&&i.uniform4fv(k.devices,s.devices??[0,0,0,0]),k.tales&&i.uniform4fv(k.tales,s.tales??[0,0,0,0]),k.reply&&i.uniform1f(k.reply,s.reply??0),k.service&&i.uniform1f(k.service,s.service??0),k.sentry&&i.uniform4fv(k.sentry,Jt),k.hero&&i.uniform4f(k.hero,s.x,g,s.z,s.yaw),k.run&&i.uniform4f(k.run,s.step,s.gait,+l,0),k.proj&&i.uniform2f(k.proj,z,m),k.arrival&&(S?i.uniform4fv(k.arrival,le):i.uniform4f(k.arrival,1,1,0,0)),S&&k.wisp&&i.uniform3f(k.wisp,Ne[0],Ne[1],Ne[2]),S&&k["wake[0]"]&&i.uniform3fv(k["wake[0]"],Ne),k}function Ce(B,ge){me(B),i.drawArrays(i.TRIANGLES,0,ge)}if(i.depthMask(!0),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),i.disable(i.DEPTH_TEST),i.disable(i.BLEND),f>.88){let B=En(y,z,m),ge=de(s),k=l&&s.y<ae&&Ht(s.x,s.z)>=0&&Math.abs(s.z)<2.7&&Ht(p[0],p[2])>=0;Ce("sky",6),i.enable(i.DEPTH_TEST);let en=me("model");i.bindVertexArray(e.vao);for(let[q,Qe,nn]of e.ranges)if(!(!l&&(q===2||q===3))&&!(k&&(q<2||q===3||q>=8))&&!(l&&q>=4&&q<8&&yt(e.roomBoxes[q-4],p,B))&&!(l&&q>=8&&q<12&&yt(e.upperBoxes[q-8],p,B))&&!(q>4&&q<8&&(!l||ge||Math.abs(s.z)>10.8||Math.abs(s.x-ee[q-5].x)>14))&&!(S&&q===2&&le[1]===0))if(i.uniform1i(en.part,q),l&&(q===0||q===3)){let an=q===0?e.boxes:e.pierBoxes;for(let[ht,Ha]of wa(an,p,y,z,m,B,Qe))i.drawElements(i.TRIANGLES,Ha-ht,i.UNSIGNED_INT,ht*4)}else i.drawElements(i.TRIANGLES,nn,i.UNSIGNED_INT,Qe*4);let tn=me("trim");for(let[q,Qe,nn,an,ht]of e.details)if(!(!l&&q===13)&&!(k&&(q<21||q>23))&&!(q>=21&&q<=23&&(!l||ge||Math.abs(s.z)>10.8||Math.abs(s.x-ee[q-21].x)>14))){if(q===15){if(!s.tales?.[1])continue}else if((l||q===14)&&yt(an,p,B))continue;l&&ht&&za(ht,p,s)||(i.uniform1i(tn.part,q),i.drawElements(i.TRIANGLES,nn,i.UNSIGNED_INT,Qe*4))}i.bindVertexArray(null),i.uniform2f(me("wave").grid,n,a),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,(n+1)*2,a),i.depthMask(!1),i.enable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),k||Ce("steam",504),l&&!S&&(me("air"),Math.abs(s.x-j)<17&&Math.abs(s.z)<13&&i.drawArrays(i.TRIANGLES,0,1224),Math.abs(s.x+13)<11&&Math.abs(s.z+5.6)<10&&i.drawArrays(i.TRIANGLES,1224,96),Math.abs(s.x-pt)<17&&i.drawArrays(i.TRIANGLES,1320,252)),i.blendFunc(i.SRC_ALPHA,i.ONE),i.bindVertexArray(e.lamps),Ce("glow",e.counts[+l]),i.bindVertexArray(null),S&&Ce("motes",960),i.disable(i.DEPTH_TEST),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),Ce("post",6)}if(!A&&f<5.2){i.enable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA);let B=me("hatch");i.uniform1f(B.t,r),i.uniform1f(B.opening,f),i.uniform2f(B.frame,0,1.5/m),i.drawArrays(i.TRIANGLES,0,6)}}}function qa(e){let t=[[e("\u6D3B\u7248\u5370\u5237\u5BA4","Print room"),e("\u58D3\u4E0B\u5370\u5237\u6A5F","Pull the press"),e("\u7D19\u4E0A\u6D6E\u51FA\u4E00\u6392\u6C92\u6709\u5730\u5740\u7684\u7A97\u3002","A row of windows appears on the paper. None has an address."),e("\u7A97\u7684\u53CD\u9762","The Other Side of a Window"),e(`\u6392\u5B57\u76E4\u88E1\uFF0C\u53EA\u6709\u4E00\u500B\u925B\u5B57\u6C92\u6709\u5DE6\u53F3\u985B\u5012\u3002

\u6211\u628A\u5B83\u6392\u5728\u6700\u5F8C\u3002\u5370\u51FA\u4F86\u624D\u767C\u73FE\uFF0C\u90A3\u662F\u4E00\u6247\u7A97\uFF0C\u7A97\u88E1\u6709\u4EBA\u4E5F\u6B63\u4F4E\u982D\u8B80\u8457\u6211\u3002`,`One piece of type in the tray was the right way round.

I set it last. On the printed page it became a window. Someone on the other side was looking down, reading me.`)],[e("\u661F\u5716\u5BA4","Chart room"),e("\u8F49\u52D5\u661F\u8C61\u5100","Turn the orrery"),e("\u6709\u9846\u661F\u812B\u96E2\u8ECC\u9053\uFF0C\u843D\u5728\u4E00\u884C\u5C0F\u5B57\u65C1\u3002","A star slips out of orbit and settles beside a line of type."),e("\u6D77\u5716\u4E0A\u591A\u51FA\u4F86\u7684\u661F","The Extra Star"),e(`\u9818\u822A\u54E1\u6BCF\u665A\u90FD\u8981\u6578\u5169\u6B21\u661F\u661F\u3002

\u7B2C\u4E00\u6B21\u78BA\u5B9A\u8239\u7684\u4F4D\u7F6E\u3002\u7B2C\u4E8C\u6B21\uFF0C\u662F\u70BA\u4E86\u627E\u51FA\u54EA\u4E00\u76DE\u7A97\u71C8\uFF0C\u9084\u5728\u7B49\u6211\u5011\u56DE\u5BB6\u3002`,`The navigator counts the stars twice every night.

Once to find our position. Once to find the light in the window of whoever is waiting for us to come home.`)],[e("\u85CF\u66F8\u5BA4","Library"),e("\u559A\u9192\u66F8\u9801","Wake the pages"),e("\u7D19\u9801\u96E2\u958B\u4E86\u66F8\u810A\uFF0C\u61F8\u5728\u71ED\u5149\u4E0A\u3002","The pages lift from the binding and hang above the candles."),e("\u501F\u66F8\u5361","The Library Card"),e(`\u501F\u95B1\u4EBA\u90A3\u4E00\u6B04\uFF0C\u5BC6\u5BC6\u9EBB\u9EBB\u5BEB\u8457\u540C\u4E00\u500B\u540D\u5B57\u3002

\u6700\u5F8C\u4E00\u6B21\u501F\u51FA\u662F\u4E00\u767E\u5E74\u5F8C\u7684\u4ECA\u5929\u3002\u5B57\u8DE1\u662F\u6211\u7684\u3002`,`The same name fills every line of the card.

The last loan is dated a hundred years from today. The handwriting is mine.`)]],n=[e("\u672A\u520A\u865F\u30FB\u7B2C\u3007\u671F","The Unpublished \xB7 No. 0"),e(`\u672C\u671F\u53EA\u5370\u4E00\u4EFD\u3002

\u90A3\u4EBA\u628A\u661F\u661F\u593E\u9032\u66F8\u88E1\uFF0C\u7A7F\u904E\u7D19\u4E0A\u7684\u7A97\uFF0C\u5C07\u9019\u4E00\u518A\u64F1\u5728\u5C0F\u5C4B\u5E8A\u908A\u3002

\u5929\u4EAE\u5F8C\uFF0C\u8ACB\u628A\u66F8\u7559\u5728\u539F\u8655\u3002\u4ECA\u665A\u7684\u4F60\u9084\u6C92\u8B80\u904E\u3002`,`Only one copy was printed.

Someone tucked a star between its leaves, stepped through the window on the page, and left this volume beside the bed in the cabin.

In the morning, please leave it there. The you who arrives tonight has yet to read it.`)],a=new Set,o=[0,0,0],r=[0,0,0,0];function c(s,l){for(let f of a)o[f]+=s;a.has(0)&&(r[0]=l?1:x(o[0]*3.1)*(1-.87*x((o[0]-.44)*2.65)),r[3]=l?0:x(o[0]*.84)*5.92),a.has(1)&&(r[1]=l?1.57:1.57*x(o[1]*.69)+.23*o[1]),a.has(2)&&(r[2]=l?1:x(o[2]*.74))}return{rooms:t,issue:n,found:a,tick:c,devices:r}}function Ta(e){let t=[e("\u99D5\u99DB\u5BA4","Pilot house"),e("\u89C0\u6E2C\u5BA4","Observatory"),e("\u9418\u5854\u62F1\u5ECA","Clock arcade")],n=[e("\u8F49\u52D5\u8235\u8F2A","Turn the wheel"),e("\u671B\u5411\u6D77\u9762","Look through the telescope"),e("\u8B80\u7F85\u76E4\u4E0A\u7684\u523B\u5B57","Read the inscription")],a=[0,0,n[2],e("\u7D66\u503C\u591C\u7684\u4EBA","For the Night Watch"),e(`\u4EA4\u73ED\u524D\uFF0C\u628A\u8235\u8F2A\u5411\u53F3\u8F49\u4E00\u5708\u3002

\u518D\u53BB\u9418\u5854\u53E6\u4E00\u982D\uFF0C\u5F80\u671B\u9060\u93E1\u88E1\u770B\u3002\u53EA\u8981\u90A3\u76DE\u71C8\u9084\u4EAE\u8457\uFF0C\u5C31\u6709\u4EBA\u8A18\u5F97\u56DE\u4F86\u7684\u8DEF\u3002`,`Before you leave the wheel, give it a turn to starboard.

Then cross under the clock and look through the telescope. As long as that lantern burns, someone remembers the way home.`)],o=[0,0,0],r=!1,c=0,s=0,l=0,f=0,h=1;function p(y,m,z){s+=y,o[0]=c+((r?-6.57:0)-c)*(m?1:x(s/1.72));let S=z?1.57+l:0;o[1]+=(S-o[1])*(m?1:1-Math.exp(-y*3.4)),m||(o[2]=(o[2]+y*Math.PI/10)%(Math.PI*24))}function w(){return r=!r,c=o[0],s=0,r?e("\u6D77\u4E0A\u4EAE\u8D77\u4E00\u76DE\u71C8\u3002\u53BB\u89C0\u6E2C\u5BA4\u770B\u770B\u3002","A light appears at sea. Look through the telescope."):e("\u8235\u8F2A\u56DE\u5230\u539F\u4F4D\uFF0C\u9060\u8655\u7684\u71C8\u7184\u4E86\u3002","The wheel returns. The distant light goes out.")}function d(y){let m=360/Math.PI*Math.atan(.165*h/Math.min(1,y)),z=[11.65,19.52,10.82],S=Math.atan2(9.35,24.18)+l;return[z,[z[0]+26*Math.sin(S),.57+f,z[2]+26*Math.cos(S)],m]}function g(y,m,z=1){l=L(l+y,-.32,.32),f=L(f+m,-6,8),h=L(h*z,.66,1.8)}return{names:t,prompts:n,plaque:a,angles:o,tick:p,steer:w,sight:d,point:g,get lit(){return r},reset(){l=f=0,h=1}}}function Aa(e){let t=[[e("\u6416\u97FF\u8239\u9996\u7684\u9234","Ring the bow bell"),e("\u518D\u6416\u4E00\u6B21\u9234","Ring the bell again")],[e("\u6309\u4E0B\u5019\u8ECA\u9215","Call the night train"),e("\u6536\u56DE\u8ECA\u7968","Return the ticket")]],n=[[e("\u9234\u8072\u843D\u9032\u6C34\u88E1\u3002\u90A3\u4E9B\u4FE1\uFF0C\u9577\u51FA\u4E86\u5C3E\u5DF4\u3002","The bell rings under water. The letters have grown tails."),e("\u6F6E\u6C34\u628A\u4FE1\u5E36\u56DE\u4E86\u8239\u9996\u3002","The tide carries the letters back to the bow.")],[e("\u7B2C\u3007\u6708\u53F0\u4EAE\u4E86\u3002\u5F80\u6D77\u4E0A\u770B\uFF0C\u591C\u8ECA\u9032\u7AD9\u4E86\u3002","Platform 0 lights up. Look out to sea for the night train."),e("\u9A57\u7968\u53E3\u5410\u51FA\u4E00\u5F35\u4FE1\u5C01\u3002\u5730\u5740\u662F\u4F60\u7684\u5C0F\u5C4B\u3002","The ticket slot returns an envelope, addressed to your cabin.")]],a=[!1,!1,!1,!1],o=[0,0,0,0],r=[e("\u8B80\u7F85\u76E4\u4E0B\u7684\u56DE\u4FE1","Read the letter under the compass"),e("\u5BC4\u4EF6\u4EBA\u7559\u767D","No Return Address"),e(`\u7F85\u76E4\u5E95\u4E0B\u58D3\u8457\u4E00\u5F35\u8ECA\u7968\uFF0C\u80CC\u9762\u662F\u6211\u81EA\u5DF1\u7684\u5B57\u3002

\u300C\u4F60\u6416\u9234\u7684\u6642\u5019\uFF0C\u6211\u5728\u7B2C\u4E03\u7BC0\u8ECA\u5EC2\u9192\u4F86\u3002\u8ECA\u7A97\u5916\u6709\u4E00\u9593\u7DA0\u8272\u7684\u5C0F\u5C4B\u3002\u71C8\u9084\u4EAE\u8457\u3002\u300D

\u6211\u6578\u904E\u4E86\u3002\u525B\u624D\u7D93\u904E\u7684\u591C\u8ECA\uFF0C\u53EA\u6709\u4E94\u7BC0\u3002`,`Under the compass is a ticket. I know the handwriting on the back. It\u2019s mine.

\u201CWhen you rang the bell, I woke up in the seventh car. There was a green cabin outside my window. The light was still on.\u201D

I counted the cars as the night train passed. There were only five.`)],c=new Set,s=0,l=0;function f(d,g){c.size===2&&(l=g?1:Fe(l+d*.65));for(let y=0;y<4;y++){let m=a[y]?1:-1;o[y]=g?+a[y]:Fe(o[y]+m*d*(y===0?.52:1.13))}!g&&a[1]&&(s=(s+d)%34)}function h(d,g){let y=n[d][+a[d]],m=!c.has(d);return c.add(d),a[d]=!a[d],d===1&&a[d]&&(s=0),f(0,g),m&&c.size===2?y+e(" \u9418\u5854\u7684\u7F85\u76E4\u4E0B\u6709\u4E00\u5C01\u56DE\u4FE1\u3002"," A reply waits under the clock tower compass."):y}function p(d,g){(d===0||d===1)&&(a[3-d]=!0),f(0,g)}function w(d){return d?1.129:2.26-(.883+s*5.03/34)%5.03}return{values:o,act:h,read:p,tick:f,service:w,answer:r,prompt:d=>t[d][+a[d]],get answered(){return c.size===2},get reply(){return l}}}function Ea(){let e=null,t=null,n=null;function a(){n?.disconnect(),n=null,t=null,e?.close().catch(()=>{}),e=null}function o(r){try{let s=function(h,p,w,d,g,y){let m=c+w,z=e.createGain();z.gain.setValueAtTime(0,m),z.gain.linearRampToValueAtTime(y,m+d),z.gain.exponentialRampToValueAtTime(5e-5,m+g),p.connect(z).connect(n),h.start(m),h.stop(m+g+.01)},l=function(h,p,w,d,g){let y=e.createBufferSource(),m=e.createBiquadFilter();y.buffer=t,y.loop=!0,m.type="bandpass",m.frequency.setValueAtTime(w,c+h),m.frequency.exponentialRampToValueAtTime(d,c+h+p),y.connect(m),s(y,m,h,Math.min(.07,p*.21),p,g)},f=function(h,p,w,d){let g=e.createOscillator();g.frequency.value=p,s(g,g,h,.004,w,d)};if(!e){e=new AudioContext,t=e.createBuffer(1,Math.ceil(e.sampleRate*.5),e.sampleRate);let h=t.getChannelData(0);for(let p=0;p<h.length;p++)h[p]=Math.random()*2-1}e.state==="suspended"&&e.resume().catch(()=>{});let c=e.currentTime;if(n&&n.gain.setTargetAtTime(0,c,.017),n=e.createGain(),n.connect(e.destination),r==="bell")l(.012,.087,1800,454,.152),f(.018,317,2.94,.059),f(.018,663,2.1,.038),f(.018,909,1.76,.016),f(.018,1497,.73,.012);else if(r==="ticket")l(0,.089,2410,913,.132),f(.01,213,.106,.065),l(.096,.576,821,2206,.092),l(.409,.164,3365,1663,.071),f(.435,137,.108,.042);else if(r==="press")l(0,.5,449,129,.126),f(.29,103,.38,.141),l(.286,.21,1151,317,.225),f(.52,231,.13,.057);else if(r==="gear"){l(0,1.01,253,712,.163);for(let h=0;h<6;h++)l(.024*h*(h+1),.083,1544,496,.072-h*.006)}else l(0,.358,1165,5741,.056),l(.126,.296,4233,1156,.049)}catch{a()}}return{touch:o,release:a}}let u=e=>Pn(e),$e=u("scene").closest("main");A&&($e.inert=!0,u("curtain").hidden=!0);let H=(e,t,n,a={})=>e.addEventListener(t,n,{...a,signal:P}),K=!1,bt=!1,v=(e,t)=>document.documentElement.lang.startsWith("en")?t:e,U=u("panel"),at=matchMedia("(pointer: coarse)").matches,Re=new Set,ue=new Map,F=qa(v),D=Ta(v),$=Aa(v),Ie=Ea(),Z=[[20.35,5.55,v("\u6253\u958B\u4FE1\u7BB1","Open the letter box"),v("\u7B2C\u4E03\u5C01\u9000\u4FE1","Returned for the Seventh Time"),v(`\u4FE1\u5C01\u4E0A\u53EA\u5BEB\u4E86\u300C\u7D66\u660E\u5929\u7684\u6211\u300D\u3002

\u90F5\u6233\u84CB\u4E86\u6574\u6574\u4E03\u6B21\u3002\u6BCF\u4E00\u6B21\uFF0C\u6536\u4FE1\u4EBA\u90FD\u5DF2\u7D93\u642C\u53BB\u4E86\u5F8C\u5929\u3002`,`The envelope says only \u201CTo my future self, tomorrow.\u201D

Seven postmarks. Each time, the addressee had already moved on to the day after tomorrow.`)],[-14.5,-5.6,v("\u7FFB\u958B\u624B\u7A3F","Read the manuscript"),v("\u71C8\u4E0B\u7684\u7A7A\u767D","A Blank Page by Lamplight"),v(`\u7D19\u4E0A\u6709\u4E00\u9053\u5F88\u6DFA\u7684\u647A\u75D5\u3002\u628A\u5B83\u6CBF\u8457\u5149\u5C0D\u647A\uFF0C\u5169\u908A\u7684\u58A8\u9EDE\u525B\u597D\u5408\u6210\u4E00\u8258\u8239\u3002

\u80CC\u9762\u7684\u5C0F\u5B57\u5BEB\u8457\u300C\u4ECA\u5929\u5148\u756B\u5230\u9019\u88E1\u3002\u300D`,`There\u2019s a faint crease in the paper. Hold it up to the light and fold it along that line. The ink on either side comes together in the shape of a ship.

On the back, in tiny letters, \u201CThat\u2019s enough drawing for today.\u201D`)],[42.1,0,v("\u8B80\u822A\u6D77\u8A8C","Read the logbook"),v("\u7121\u540D\u7684\u9760\u5CB8\u65E5","An Undated Entry"),v(`\u591C\u88E1\uFF0C\u7532\u677F\u4E0A\u53C8\u591A\u4E86\u4E00\u68DF\u623F\u5B50\u3002

\u6709\u4EBA\u5728\u5CB8\u4E0A\u64F1\u4E0B\u4E86\u4E00\u500B\u5FF5\u982D\u3002\u7B49\u5B83\u7684\u7A97\u71C8\u4EAE\u8D77\uFF0C\u6211\u5011\u5C31\u8D77\u822A\u3002`,`Another house appeared on deck overnight.

Someone ashore set an idea aside. When the light in its window comes on, we\u2019ll sail.`)]],ot=Z.length;for(let[e,[,t,,n,a]]of F.rooms.entries())Z.push([ee[e].x,0,t,n,a]);let Nn=Z.length;Z.push([0,0,"",...F.issue]);let te=Z.length;Z.push([0,0,D.prompts[0]],[0,0,D.prompts[1]],D.plaque);let Xe=Z.length,T=bn(),b="floor",wt=0,pe=-1,N=-1,zt=!1,ie=!1,Wt=!0,De=0,se=!1,re=null,ve=null,I=!1,kt=0,Mt=0,Pt=2.52,qt=.667,_e=-.128,Ye=130,Tt=!1,Ke=null,Le=null,it=0,st=0,Ot=0;function rt(e,t=6200){clearTimeout(Ot),u("hint").textContent=e,u("hint").style.opacity=1,Ot=setTimeout(()=>u("hint").style.opacity=0,t)}function Rn(){Le=null,it=st=0,u("thumb").style.transform="",u("stick").style.left=u("stick").style.top=""}function At(){Re.clear();for(let e of ue.keys())R.hasPointerCapture(e)&&R.releasePointerCapture(e);ue.clear(),Ke=null,Rn()}function He(e=!1){u("discovery").hidden=!0,u("issue").hidden=F.found.size!==3||I||b!=="play",e||At();let t=b==="scope";$e.toggleAttribute("data-scope",t),u("portrait").hidden=u("orbit").hidden=t,u("portrait").disabled=b==="opening",u("portrait").title=I?v("\u8FD4\u56DE","Back"):v("\u8FD1\u770B\u7CBE\u9748","View the spirit"),u("portrait").setAttribute("aria-label",u("portrait").title),u("portrait").setAttribute("aria-pressed",String(I)),u("place").hidden=I||b!=="play",u("orbitText").textContent=b==="ship"?v("\u53BB\u63A2\u7D22","Explore"):v("\u770B\u5168\u8239","View ship"),u("orbit").setAttribute("aria-label",u("orbitText").textContent),u("orbit").setAttribute("aria-pressed",String(!I&&b==="ship")),u("stick").hidden=I||!(at&&b==="play"),u("act").hidden=!0,u("hint").hidden=!1,N=-1;let n=at?v("\u62D6\u66F3\u8F49\u52D5\u3000\u96D9\u6307\u7E2E\u653E","Drag to turn \xB7 Pinch to zoom"):v("\u62D6\u66F3\u8F49\u52D5\u3000\u6EFE\u8F2A\u7E2E\u653E","Drag to turn \xB7 Scroll to zoom");rt(I?v("\u62D6\u66F3\u8F49\u52D5\u8996\u89D2\u3000\u518D\u9EDE\u5C16\u5E3D\u8FD4\u56DE","Drag to turn \xB7 Tap the hat to return"):b==="ship"?n:b==="opening"?"":at?v("\u5DE6\u5074\u8D70\u52D5\u3000\u53F3\u5074\u8F49\u52D5\u8996\u89D2","Move on the left \xB7 Look on the right"):v("W A S D  \u8D70\u52D5\u3000\xB7\u3000\u62D6\u66F3\u8F49\u5411\u3000\xB7\u3000Shift \u5FEB\u8D70","WASD to walk \xB7 Drag to look \xB7 Shift to hurry")),b==="play"&&!I&&Cn(),t&&(N=te+1,u("act").hidden=!1,u("hint").hidden=!0,ft()),C()}function In(){!K||!se||document.hidden||ie||re.play().catch(()=>{!K||!se||document.hidden||ie||(Dn(!1),rt(v("\u74B0\u5883\u97F3\u66AB\u6642\u7121\u6CD5\u64AD\u653E\u3002","Ambient sound is unavailable.")))})}function Dn(e){se=e,e?(re||(re=new Audio(qe.sea),re.volume=.59,re.loop=!0),In()):(re?.pause(),ve?.pause(),Ie.release()),u("sound").setAttribute("aria-pressed",String(e)),u("audioIcon").setAttribute("d",e?"M16 9q3 3 0 6M19 6q6 6 0 12":"m16 10 5 5m0-5-5 5")}function _n(){pe=E?O.openingSeconds:0,b=E?"play":"opening",De=performance.now(),He(!0),se&&!E&&!document.hidden&&(ve||(ve=new Audio(qe.hatch)),ve.volume=.8,ve.currentTime=0,ve.play().catch(()=>{}))}function ct(){pe=O.openingSeconds,b="play",He(!0)}function Ln(){b!=="opening"&&(I=!I,kt=0,Mt=0,Pt=2.52,He())}function Sa(){let e=T,t=e.yaw+kt,n=Pt;return[[e.x+n*Math.sin(t),e.y+.965+Mt,e.z-n*Math.cos(t)],[e.x,e.y+.601,e.z],Math.max(36,Math.min(61,21*innerHeight/innerWidth))]}function jt(){I=!1,b==="ship"?(b="play",pe=O.openingSeconds):(b="ship",qt=.667,_e=-.128,Ye=130,Tt=!1),He()}function Hn({s:e,d:t}){return e<et?v("\u77F3\u968E","Stone steps"):e<oe-4.5?v("\u77F3\u677F\u9577\u5824","Stone pier"):t<.5?v("\u7F85\u76E4\u5EE3\u5834","Compass rose"):v("\u767B\u8239\u68AF","Gangway")}function Na(){let e=de(T),t=ze(T),n=T.z<=10.47&&T.y>13;u("chart").toggleAttribute("data-upper",e);let o=e?v("\u4E0A\u5C64\u7532\u677F","Upper deck"):t?v("\u8237\u68AF","Stairs"):n?v("\u4E3B\u7532\u677F","Main deck"):v("\u767B\u8239\u524D","Approach"),r=n?u("place").textContent:Hn(Se(T.x,T.z));u("where").textContent=r&&r!==o?o+"\u3000\xB7\u3000"+r:o;let c=n?T.x:-1.42,s=n?T.z:14.2,l=n?T.view:mt;u("chartPoint").setAttribute("transform",`translate(${c} ${s}) rotate(${l*180/Math.PI})`)}function lt(e){let t=e<0;U.toggleAttribute("data-guide",t),u("chart").hidden=!t,t&&Na(),se&&!t&&Ie.touch("paper");let n=e===te+2&&$.answered;At(),u("mark").textContent=t?"THE UNPUBLISHED":e===Nn?"N\xBA  00":e>=te?D.names[e-te]:e>=ot?F.rooms[e-ot][0]:"LOG  \xB7  0"+(e+1),u("heading").textContent=t?v("\u822A\u884C\u6307\u5357","Voyage guide"):n?$.answer[1]:Z[e][3];let a=t?(at?v("\u5DE6\u5074\u6ED1\u52D5\u8D70\u8DEF\uFF0C\u53F3\u5074\u62D6\u66F3\u8F49\u5411\u3002\u9760\u8FD1\u7269\u4EF6\u5F8C\uFF0C\u9EDE\u4E0B\u65B9\u7684\u63D0\u793A\u3002","Slide on the left to walk. Drag on the right to turn. Tap a prompt to interact."):v("\u7528 WASD \u6216\u65B9\u5411\u9375\u8D70\u52D5\uFF0C\u6309\u4F4F Shift \u5FEB\u8D70\u3002\u62D6\u66F3\u6216\u6309 Q\u3001R \u8F49\u5411\uFF0C\u6EFE\u8F2A\u7E2E\u653E\u3002\u6309 E \u4E92\u52D5\uFF0CEsc \u56DE\u5C0F\u5C4B\u3002","Walk with WASD or the arrows. Hold Shift to hurry. Drag or use Q and R to turn. Scroll to zoom. Press E to interact and Esc to return to the cabin."))+v(`

\u9760\u8FD1\u85CD\u9580\uFF0C\u9580\u5C31\u6703\u6253\u958B\u3002\u4E09\u9593\u8239\u8259\u7531\u5074\u9580\u76F8\u901A\u3002\u8F49\u52D5\u661F\u8C61\u5100\u3001\u58D3\u4E0B\u5370\u5237\u6A5F\u3001\u559A\u9192\u66F8\u9801\uFF0C\u96C6\u9F4A\u4E09\u9801\u5C31\u80FD\u8B80\u7B2C\u3007\u671F\u3002`,`

The blue doors open as you approach. Side arches link the rooms. Collect a page in each to bind issue No.\xA00.`)+v(`

\u85CD\u9580\u53F3\u908A\u7684\u7D05\u6BEF\u6A13\u68AF\u901A\u5F80\u4E0A\u5C64\u3002\u7A7F\u904E\u9418\u5854\u62F1\u5ECA\uFF0C\u5C31\u80FD\u5F9E\u53E6\u4E00\u8237\u4E0B\u6A13\u3002`,`

Take the red stairs to the right of the blue doors. Cross under the clock to find the other stairs.`)+v(`

\u8D70\u5230\u7532\u677F\u5169\u7AEF\uFF0C\u7559\u610F\u7E69\u7D50\u4E0B\u7684\u9234\u548C\u671D\u6D77\u7684\u5019\u8ECA\u9215\u3002`,`

Look for a bell at the bow and a call button at the stern.`):n?$.answer[2]+v(`

\u2500\u2500 \u7F85\u76E4\u523B\u5B57 \u2500\u2500
`,`

\u2014 On the compass \u2014
`)+D.plaque[4]:Z[e][4];t?u("text").replaceChildren(...a.split(`

`).map(o=>{let r=document.createElement("p");return r.textContent=o,r})):u("text").textContent=a,u("restart").hidden=u("board").hidden=u("stairs").hidden=!t,u("close").textContent=t?v("\u7E7C\u7E8C","Resume"):v("\u6536\u597D","Put it back"),U.showModal(),u("leaves").scrollTop=0,Nt()}function $t(e,t=!1){if(U.close(),I=!1,T=bn(),Wt=!e,e){let n=t?M.z:9.35,a=t?Math.PI/2:0;Object.assign(T,{x:j,y:zn(j,n),z:n,view:a,yaw:a}),b="play",pe=O.openingSeconds,He()}else A?ct():_n()}function ce(e,t){H(u(e),"click",n=>{K&&t(n)})}ce("portrait",Ln),ce("orbit",jt),ce("sound",()=>Dn(!se)),ce("help",()=>lt(-1)),ce("close",()=>U.close()),ce("board",()=>$t(!0)),ce("stairs",()=>$t(!0,!0)),ce("restart",()=>$t(!1)),ce("act",Kt),ce("issue",()=>lt(Nn));let Xt;function Vn(){b=b==="scope"?"play":"scope",D.reset(),D.tick(0,E,b==="scope"),He()}function Yt(e){u("discovery").hidden=!1,u("discovery").textContent=e,clearTimeout(Xt),Xt=setTimeout(()=>u("discovery").hidden=!0,4900)}function Kt(){if(!Pe()||N<0)return;if(N>=Xe){se&&Ie.touch(N===Xe?"bell":"ticket"),Yt($.act(N-Xe,E)),ft(),C();return}if(N===te){se&&Ie.touch("gear"),Yt(D.steer()),D.tick(0,E,!1),ft(),C();return}if(N===te+1)return Vn();if(N===te+2)return lt(N);let e=N-ot;if(e<0&&$.read(N,E),e<0||F.found.has(e))return lt(N);se&&Ie.touch(["press","gear","paper"][e]),F.found.add(e),F.tick(0,E);let t=F.found.size;u("issue").hidden=t!==3,Yt(F.rooms[e][2]+"  \xB7  "+(t===3?v("\u7B2C\u3007\u671F\u5DF2\u88DD\u8A02","Issue No. 0 is bound"):t+" / 3")),ft(),C()}function ft(){let e=N-ot,t=F.found.has(e),n=b==="scope"?v("\u653E\u4E0B\u671B\u9060\u93E1","Step back"):N===te+2&&$.answered?$.answer[0]:N>=Xe?$.prompt(N-Xe):N===te&&D.lit?v("\u56DE\u6B63\u8235\u8F2A","Reset the wheel"):t?v("\u95B1\u8B80\u9019\u4E00\u9801","Read this page"):Z[N][2];u("act").setAttribute("aria-haspopup",e<0||t||N===te+2?"dialog":"false"),u("act").textContent=(at?"":"E\u3000")+n}A&&H(u("returnCabin"),"click",e=>{e.preventDefault(),K&&_()}),H(U,"click",e=>{let t=U.getBoundingClientRect();e.target===U&&(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&U.close()}),H(U,"close",Zt);function Cn(){let e=T,t=e.z<=10.47&&e.y>13,n=de(e),a=ze(e),o=n||a?-1:Ht(e.x,e.z),r=n?na(e.x,e.z):-1,c=t?sa(e.x,e.z):-1,s=t?ia(e.x,e.z):-1,l=v("\u8237\u68AF","Stairs"),f=a?l:n?r>=0?D.names[r]:v("\u4E0A\u5C64\u7532\u677F","Upper deck"):o>=0?F.rooms[o][0]:c===0?v("\u8239\u9996\u7960","Bow shrine"):c===1?v("\u7B2C\u3007\u6708\u53F0","Platform 0"):s===0?v("\u9000\u4FE1\u8655","Dead letters"):s===1?v("\u5BB5\u5F85\u8336\u5C4B","Night tea"):t?e.x<-39?v("\u8239\u9996","Bow"):e.x>39?v("\u8239\u5C3E","Stern"):Math.abs(e.z)<6.9?v("\u62F1\u5ECA","Arcade"):e.z>0?v("\u5DE6\u8237\u7532\u677F","Port deck"):v("\u53F3\u8237\u7532\u677F","Starboard deck"):Hn(Se(e.x,e.z));if(u("place").textContent!==f){let w=n&&u("place").textContent===l;u("place").textContent=f,$e.toggleAttribute("data-inside",o>=0||n||a),$e.toggleAttribute("data-stop",c>=0||s>=0),w&&rt(v("\u4E0A\u6A13\u5F8C\u5DE6\u8F49\uFF0C\u6CBF\u8457\u5916\u5ECA\u627E\u6708\u4EAE\u9418\u3002","Turn left at the top and look for the moon clock."),4200),o>=0&&rt(v("\u7A7F\u904E\u62F1\u9580\uFF0C\u63A2\u7D22\u9694\u58C1\u8239\u8259","Side arches lead to the next room"),3100)}t&&Wt&&(Wt=!1,rt(v("\u85CD\u9580\u901A\u5F80\u661F\u5716\u5BA4\uFF0C\u53F3\u908A\u7684\u6A13\u68AF\u901A\u5F80\u4E0A\u5C64\u3002","Blue doors to the chart room \xB7 Stairs on the right")));let p=r>=0&&Math.hypot(e.x-(un[r]?.x??j),e.z)<(r===2?2.02:2.38)?te+r:a||n?-1:o>=0?dn(o,e.x,e.z)<1.65?ot+o:-1:c>=0?Xe+c:s>=0?s:t&&Math.hypot(Z[2][0]-e.x,Z[2][1]-e.z)<2.88?2:-1;p!==N&&(N=p,u("act").hidden=p<0,u("hint").hidden=p>=0,p>=0&&(u("hint").style.opacity=0,ft()))}function Ra(e,t){let n=3.35/Math.max(480,Math.min(innerWidth,innerHeight*1.37));b==="scope"?D.point(e*n*.17,t*n*4.2):I?(kt-=e*n,Mt=L(Mt+t*n,-.8,2.85)):b==="ship"?(Tt=!0,qt-=e*n,_e=L(_e+t*n*.49,Math.asin(-18.2/Ye),1.29)):b==="play"&&(T.view-=e*n,T.tilt=L(T.tilt-t*n*.49,-.49,.82)),C()}function Et(e){b==="scope"?D.point(0,0,e):I?Pt=L(Pt*e,2.22,4.3):b==="ship"?(Ye=L(Ye*e,42,195),_e=Math.max(_e,Math.asin(-18.2/Ye))):T.distance=L(T.distance*e,2.85,7.5),C()}H(R,"pointerdown",e=>{if(!Pe()||e.button!==0)return;let t=e.pointerId,n=e.clientX,a=e.clientY;if(R.setPointerCapture(t),ue.set(t,[n,a]),!I&&e.pointerType!=="mouse"&&(b==="play"||b==="opening")&&n<innerWidth*.47&&!Le){Le={id:t,x:n,y:a};let o=u("stick");o.hidden=!1,o.style.left=n-o.offsetWidth*.5+"px",o.style.top=a-o.offsetHeight*.5+"px"}else Ke||(Ke={id:t})}),H(R,"pointermove",e=>{let t=e.pointerId,n=e.clientX,a=e.clientY;if(!ue.has(t))return;let[o,r]=ue.get(t);if(ue.set(t,[n,a]),(I||b==="ship"||b==="scope")&&ue.size===2)for(let[c,[s,l]]of ue)c!==t&&Et(L(Math.hypot(s-o,l-r)/Math.max(1,Math.hypot(s-n,l)),.8,1.25));else if(Le?.id===t){let c=n-Le.x,s=a-Le.y,l=Math.max(32,Math.hypot(c,s));it=c/l,st=-s/l,u("thumb").style.transform="translate("+it*32+"px,"+-st*32+"px)",C()}else Ke?.id===t&&Ra(n-o,a-r)});function Ia(e){ue.delete(e.pointerId),Le?.id===e.pointerId&&Rn(),Ke?.id===e.pointerId&&(Ke=null),C()}for(let e of["pointerup","pointercancel","lostpointercapture"])H(R,e,Ia);H(R,"wheel",e=>{!Pe()||e.ctrlKey||(e.preventDefault(),Et(Math.exp(L(e.deltaY*.001,-.25,.25))))},{passive:!1});let Ve=(e,t)=>+(Re.has(e)||Re.has(t)),Bn=["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyR","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];H(window,"keydown",e=>{if(A&&!K||e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;let t=e.code;if(t==="Escape"){if(e.preventDefault(),A&&e.stopPropagation(),e.repeat)return;U.open?U.close():b==="scope"?Vn():I?Ln():b==="ship"?jt():A?_():u("returnCabin").click();return}if(Pe()){if(t==="Enter"||t==="Space"){if(e.composedPath()[0]?.closest?.("a,button"))return;e.preventDefault(),b==="opening"?ct():N>=0&&!e.repeat&&Kt();return}t==="KeyE"&&N>=0&&!e.repeat?Kt():t==="KeyV"&&!e.repeat?jt():t==="KeyH"&&!e.repeat?lt(-1):(Bn.includes(t)||t==="ShiftLeft"||t==="ShiftRight")&&(e.preventDefault(),Re.add(t),C())}},{capture:A}),H(window,"keyup",e=>{K&&Re.delete(e.code)&&C()}),H(window,"blur",At),H(window,"resize",()=>{nt&&!ie&&(qn(),C())});function Da(){let e=qt+(Tt||E?0:.042*Math.sin(wt*Math.PI/10)),t=R.width/R.height,n=.275*Math.max(1,1.44/t),a=Ye*Math.max(1,n/.77),o=Math.atan(Math.min(.77,n))*360/Math.PI,r=[-5-15*Math.sin(e)**2,20.05,0],c=a*Math.cos(_e);return[[r[0]-c*Math.sin(e),Math.max(1.7,20.05+a*Math.sin(_e)),c*Math.cos(e)],r,o]}function Un(e){if(!Pe())return;let t=De?L((e-De)/1e3,0,2):0;if(De=e,t<=0)return;E||(wt=(wt+t)%20),D.tick(t,E,b==="scope"),F.tick(t,E),$.tick(t,E);let n=pe;b==="opening"&&(pe+=t,(pe>=O.openingSeconds||E)&&ct());let a=Ve("KeyW","ArrowUp")-Ve("KeyS","ArrowDown"),o=Ve("KeyD","ArrowRight")-Ve("KeyA","ArrowLeft");b==="scope"?D.point(-t*.2*o,t*5*a):I?(T.gait*=Math.exp(-10*t),kt+=t*1.6*o,a&&Et(Math.exp(-a*t*.62))):b==="play"?(ua(T,n,t,st+a,it+o,Ve("ShiftLeft","ShiftRight"),Ve("KeyR")-Ve("KeyQ")),Cn()):b==="ship"&&(o&&(Tt=!0),qt+=t*.68*o,a&&Et(Math.exp(-a*t*.62)))}let Me=null,Ze=0,St=0;function Pe(){return K&&zt&&!ie&&!P.aborted&&!document.hidden&&!U.open}function _a(){return Math.abs(it)+Math.abs(st)>.001||Bn.some(e=>Re.has(e))}function C(){!Pe()||Ze||(De||(De=performance.now()),Ze=requestAnimationFrame(La),je&&!St&&(St=setInterval(()=>Un(performance.now()),1e3/60)))}function La(){if(Ze=0,!!Pe())try{if(Un(performance.now()),Me){if(i.clientWaitSync(Me,0,0)===i.TIMEOUT_EXPIRED){C();return}i.deleteSync(Me),Me=null}let e=!I&&b==="ship",t=b==="scope"?D.sight(R.width/R.height):I?Sa():e?Da():Mn(T,R.width/R.height);T.reply=$.reply,T.tales=$.values,T.service=$.service(E),T.devices=F.devices,T.instruments=D.angles,nt(wt,t,E?{...T,gait:0}:T,!e,e||I?6:pa(pe)),je&&(Me=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0),i.flush()),!E||_a()?C():Ze||Fn()}catch(e){Rt(e)}}function Fn(){cancelAnimationFrame(Ze),clearInterval(St),Ze=0,St=0,De=0}function Nt(){Fn(),At(),(document.hidden||ie)&&(re?.pause(),ve?.pause(),Ie.release())}function Zt(){Pe()&&(re?.paused&&In(),C())}H(document,"visibilitychange",()=>document.hidden?Nt():Zt()),H(window,"pagehide",Nt),H(window,"pageshow",Zt);function Gn(){E=X(),F.tick(0,E),$.tick(0,E),D.tick(0,E,b==="scope"),A&&(G.host.dataset.motion=E?"off":"on"),K&&(E&&b==="opening"&&ct(),C())}let Wn=new MutationObserver(Gn);Wn.observe(document.documentElement,{attributes:!0,attributeFilter:["data-motion"]}),Gn();function Rt(e){if(!(ie||P.aborted)){if(ie=!0,zt=!1,Qt(),A){Q(e);return}console.error(e),u("curtain").hidden=!1,u("actions").hidden=u("stick").hidden=u("act").hidden=u("hint").hidden=!0,u("loading").textContent=!i||i.isContextLost()?v("\u7121\u6CD5\u958B\u555F 3D \u756B\u9762\u3002\u8ACB\u78BA\u8A8D\u700F\u89BD\u5668\u652F\u63F4 WebGL 2 \u4E26\u555F\u7528\u786C\u9AD4\u52A0\u901F\uFF0C\u518D\u8A66\u4E00\u6B21\u3002","The 3D view is unavailable. Check that your browser supports WebGL 2 and hardware acceleration, then try again."):v("\u672A\u520A\u865F\u8F09\u5165\u5931\u6557\u3002\u8ACB\u6AA2\u67E5\u7DB2\u8DEF\u9023\u7DDA\u5F8C\u518D\u8A66\u4E00\u6B21\u3002","The ship couldn\u2019t load. Check your connection and try again.")}}H(R,"webglcontextlost",e=>{e.preventDefault(),Rt(new Error("WebGL context lost"))});let $a;function On(e){if(!(bt||ie||K))try{nt(0,va(T,R.width/R.height,e),T,!0,6,e)}catch(t){throw Rt(t),t}}function jn(e=[]){if(!(bt||ie||K))if(K=!0,zt=!0,u("curtain").hidden=!0,u("actions").hidden=!1,A){$e.inert=!1;for(let t of e)Re.add(t);ct()}else location.hash==="#ship"||location.hash==="#play"?(b=location.hash.slice(1),pe=O.openingSeconds,He()):_n()}function Qt(){K=!1,zt=!1,A&&($e.inert=!0),clearTimeout(Ot),clearTimeout(Xt),Nt(),U.open&&U.close(),se=!1,Ie.release(),re?.pause(),ve?.pause()}function $n(){if(!bt){bt=!0,Qt(),Wn.disconnect();for(let e of[re,ve])e&&(e.removeAttribute("src"),e.load());i&&!i.isContextLost()&&(Me&&i.deleteSync(Me),i.getExtension("WEBGL_lose_context")?.loseContext()),Me=null,nt=null}}P.aborted?$n():P.addEventListener("abort",$n,{once:!0});try{if(P.throwIfAborted(),await Promise.all([Ma(),Zn]),P.throwIfAborted(),ie)throw new Error("WebGL context lost");return A?On(0):jn(),{draw:On,begin:jn,stop:Qt}}catch(e){if(Rt(e),A)throw e}}export{Qa as start};
