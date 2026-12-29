var yp=0,Qh=1,_p=2;var Ja=1,Mp=2,qr=3,bi=0,cn=1,gt=2,js=0,Xr=1,Ks=2,eu=3,tu=4,Sp=5;var Ys=100,Tp=101,wp=102,Ep=103,Ap=104,Rp=200,Cp=201,Pp=202,Ip=203,nu=204,iu=205,Lp=206,Dp=207,Np=208,Fp=209,Op=210,Up=211,kp=212,Bp=213,zp=214,dl=0,pl=1,ml=2,Rr=3,gl=4,xl=5,bl=6,vl=7,su=0,Hp=1,Gp=2,vi=0,ru=1,au=2,ou=3,lu=4,cu=5,hu=6,uu=7,zh="attached",Vp="detached",fu=300,Js=301,jr=302,kl=303,Bl=304,Un=1e3,Jn=1001,Cr=1002,Dt=1003,zl=1004;var Zs=1005;var It=1006,Kr=1007;var Rn=1008;var Dn=1009,du=1010,pu=1011,Yr=1012,Hl=1013,ri=1014,kn=1015,ai=1016,Gl=1017,Vl=1018,$s=1020,mu=35902,gu=35899,xu=1021,bu=1022,$n=1023,ki=1026,ji=1027,Wl=1028,ql=1029,Ms=1030,Xl=1031;var jl=1033,Za=33776,$a=33777,Qa=33778,eo=33779,Kl=35840,Yl=35841,Jl=35842,Zl=35843,$l=36196,Ql=37492,ec=37496,tc=37488,nc=37489,to=37490,ic=37491,sc=37808,rc=37809,ac=37810,oc=37811,lc=37812,cc=37813,hc=37814,uc=37815,fc=37816,dc=37817,pc=37818,mc=37819,gc=37820,xc=37821,bc=36492,vc=36494,yc=36495,_c=36283,Mc=36284,no=36285,Sc=36286;var zs=2300,Hs=2301,ul=2302,Hh=2303,Gh=2400,Vh=2401,Wh=2402,Wp=2500;var vu=0,io=1,Jr=2,qp=3200;var Tc=0,Xp=1,Nt="",qt="srgb",en="srgb-linear",Ea="linear",mt="srgb";var fl=7680;var jp=519,Kp=512,Yp=513,Jp=514,yu=515,Zp=516,$p=517,_u=518,Mu=519,Su=35044;var Tu="300 es",Zn=2e3,Pr=2001;function Mg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Sg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qp(){let i=Ir("canvas");return i.style.display="block",i}var Rd={},Lr=null;function Aa(...i){let e="THREE."+i.shift();Lr?Lr("log",e,...i):console.log(e,...i)}function em(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ie(...i){i=em(i);let e="THREE."+i.shift();if(Lr)Lr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Be(...i){i=em(i);let e="THREE."+i.shift();if(Lr)Lr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Bs(...i){let e=i.join(" ");e in Rd||(Rd[e]=!0,Ie(...i))}function tm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var nm={[dl]:dl,[ml]:bl,[gl]:gl,[Rr]:xl,[pl]:pl,[bl]:ml,[vl]:vl,[xl]:Rr},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cd=1234567,Ta=Math.PI/180,Gs=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function wu(i,e){return(i%e+e)%e}function Tg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function wg(i,e,t){return i!==e?(t-i)/(e-i):0}function wa(i,e,t){return(1-t)*i+t*e}function Eg(i,e,t,n){return wa(i,e,1-Math.exp(-t*n))}function Ag(i,e=1){return e-Math.abs(wu(i,e*2)-e)}function Rg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Cg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Pg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ig(i,e){return i+Math.random()*(e-i)}function Lg(i){return i*(.5-Math.random())}function Dg(i){i!==void 0&&(Cd=i);let e=Cd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ng(i){return i*Ta}function Fg(i){return i*Gs}function Og(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ug(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Eu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function kg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),u=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*u,o*h,o*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Au(i,e){if(e.constructor===Float32Array)return i;let t=wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ru(i,e){if(e.constructor===Float32Array)return i;let t=wc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Zr={DEG2RAD:Ta,RAD2DEG:Gs,generateUUID:yi,clamp:$e,euclideanModulo:wu,mapLinear:Tg,inverseLerp:wg,lerp:wa,damp:Eg,pingpong:Ag,smoothstep:Rg,smootherstep:Cg,randInt:Pg,randFloat:Ig,randFloatSpread:Lg,seededRandom:Dg,degToRad:Ng,radToDeg:Fg,isPowerOfTwo:Og,ceilPowerOfTwo:Ug,floorPowerOfTwo:Eu,setQuaternionFromProperEuler:kg,normalize:Ru,denormalize:Au},Pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],u=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||l!==f||c!==u||h!==g){let m=l*f+c*u+h*g+d*x;m<0&&(f=-f,u=-u,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);p=Math.sin(p*v)/T,o=Math.sin(o*v)/T,l=l*p+f*o,c=c*p+u*o,h=h*p+g*o,d=d*p+x*o}else{l=l*p+f*o,c=c*p+u*o,h=h*p+g*o,d=d*p+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*u-c*f,e[t+1]=l*g+h*f+c*d-o*u,e[t+2]=c*g+h*u+o*f-l*d,e[t+3]=h*g-o*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fh.copy(this).projectOnVector(e),this.sub(fh)}reflect(e){return this.sub(fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fh=new I,Pd=new vt,Ve=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],T=s[4],_=s[7],y=s[2],M=s[5],b=s[8];return r[0]=a*x+o*v+l*y,r[3]=a*m+o*T+l*M,r[6]=a*p+o*_+l*b,r[1]=c*x+h*v+d*y,r[4]=c*m+h*T+d*M,r[7]=c*p+h*_+d*b,r[2]=f*x+u*v+g*y,r[5]=f*m+u*T+g*M,r[8]=f*p+u*_+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,g=t*d+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=u*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dh.makeScale(e,t)),this}rotate(e){return Bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dh.makeRotation(-e)),this}translate(e,t){return Bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dh=new Ve,Id=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ld=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bg(){let i={enabled:!0,workingColorSpace:en,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nt?Ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[en]:{primaries:e,whitePoint:n,transfer:Ea,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),i}var Ze=Bg();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cr,yl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cr===void 0&&(cr=Ir("canvas")),cr.width=e.width,cr.height=e.height;let s=cr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zg=0,Dr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ph(s[a].image)):r.push(ph(s[a]))}else r=ph(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var Hg=0,mh=new I,jt=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=It,a=Rn,o=$n,l=Dn,c=i.DEFAULT_ANISOTROPY,h=Nt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=yi(),this.name="",this.source=new Dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mh).x}get height(){return this.source.getSize(mh).y}get depth(){return this.source.getSize(mh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Un:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case Cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Un:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case Cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=fu;jt.DEFAULT_ANISOTROPY=1;var st=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,_=(u+1)/2,y=(p+1)/2,M=(h+f)/4,b=(d+x)/4,S=(g+m)/4;return T>_&&T>y?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=M/n,r=b/n):_>y?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=S/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=b/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_l=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new jt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:It,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Dr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends _l{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ps=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ml=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Oe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,d,f,u,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,f,u,g,x,m)}set(e,t,n,s,r,a,o,l,c,h,d,f,u,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/hr.setFromMatrixColumn(e,0).length(),r=1/hr.setFromMatrixColumn(e,1).length(),a=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,u=a*d,g=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,u=l*d,g=c*h,x=c*d;t[0]=f+x*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,u=l*d,g=c*h,x=c*d;t[0]=f-x*o,t[4]=-a*d,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,u=a*d,g=o*h,x=o*d;t[0]=l*h,t[4]=g*c-u,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,u=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-f*d,t[8]=g*d+u,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*d+g,t[10]=f-x*d}else if(e.order==="XZY"){let f=a*l,u=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+x,t[5]=a*h,t[9]=u*d-g,t[2]=g*d-u,t[6]=o*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gg,e,Vg)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),ls.crossVectors(n,Fn),ls.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),ls.crossVectors(n,Fn)),ls.normalize(),Uo.crossVectors(Fn,ls),s[0]=ls.x,s[4]=Uo.x,s[8]=Fn.x,s[1]=ls.y,s[5]=Uo.y,s[9]=Fn.y,s[2]=ls.z,s[6]=Uo.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],T=n[7],_=n[11],y=n[15],M=s[0],b=s[4],S=s[8],L=s[12],R=s[1],P=s[5],U=s[9],F=s[13],C=s[2],k=s[6],B=s[10],W=s[14],V=s[3],D=s[7],G=s[11],Z=s[15];return r[0]=a*M+o*R+l*C+c*V,r[4]=a*b+o*P+l*k+c*D,r[8]=a*S+o*U+l*B+c*G,r[12]=a*L+o*F+l*W+c*Z,r[1]=h*M+d*R+f*C+u*V,r[5]=h*b+d*P+f*k+u*D,r[9]=h*S+d*U+f*B+u*G,r[13]=h*L+d*F+f*W+u*Z,r[2]=g*M+x*R+m*C+p*V,r[6]=g*b+x*P+m*k+p*D,r[10]=g*S+x*U+m*B+p*G,r[14]=g*L+x*F+m*W+p*Z,r[3]=v*M+T*R+_*C+y*V,r[7]=v*b+T*P+_*k+y*D,r[11]=v*S+T*U+_*B+y*G,r[15]=v*L+T*F+_*W+y*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],g=e[3],x=e[7],m=e[11],p=e[15],v=l*u-c*f,T=o*u-c*d,_=o*f-l*d,y=a*u-c*h,M=a*f-l*h,b=a*d-o*h;return t*(x*v-m*T+p*_)-n*(g*v-m*y+p*M)+s*(g*T-x*y+p*b)-r*(g*_-x*M+m*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=t*o-n*a,T=t*l-s*a,_=t*c-r*a,y=n*l-s*o,M=n*c-r*o,b=s*c-r*l,S=h*x-d*g,L=h*m-f*g,R=h*p-u*g,P=d*m-f*x,U=d*p-u*x,F=f*p-u*m,C=v*F-T*U+_*P+y*R-M*L+b*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/C;return e[0]=(o*F-l*U+c*P)*k,e[1]=(s*U-n*F-r*P)*k,e[2]=(x*b-m*M+p*y)*k,e[3]=(f*M-d*b-u*y)*k,e[4]=(l*R-a*F-c*L)*k,e[5]=(t*F-s*R+r*L)*k,e[6]=(m*_-g*b-p*T)*k,e[7]=(h*b-f*_+u*T)*k,e[8]=(a*U-o*R+c*S)*k,e[9]=(n*R-t*U-r*S)*k,e[10]=(g*M-x*_+p*v)*k,e[11]=(d*_-h*M-u*v)*k,e[12]=(o*L-a*P-l*S)*k,e[13]=(t*P-n*L+s*S)*k,e[14]=(x*T-g*y-m*v)*k,e[15]=(h*y-d*T+f*v)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,g=r*d,x=a*h,m=a*d,p=o*d,v=l*c,T=l*h,_=l*d,y=n.x,M=n.y,b=n.z;return s[0]=(1-(x+p))*y,s[1]=(u+_)*y,s[2]=(g-T)*y,s[3]=0,s[4]=(u-_)*M,s[5]=(1-(f+p))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(g+T)*b,s[9]=(m-v)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=hr.set(s[0],s[1],s[2]).length(),o=hr.set(s[4],s[5],s[6]).length(),l=hr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ni.copy(this);let c=1/a,h=1/o,d=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=d,ni.elements[9]*=d,ni.elements[10]*=d,t.setFromRotationMatrix(ni),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Zn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Zn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Pr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Zn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),u=-(n+s)/(n-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Zn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Pr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hr=new I,ni=new Oe,Gg=new I(0,0,0),Vg=new I(1,1,1),ls=new I,Uo=new I,Fn=new I,Dd=new Oe,Nd=new vt,ln=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nd.setFromEuler(this),this.setFromQuaternion(Nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wg=0,Fd=new I,ur=new vt,Pi=new Oe,ko=new I,fa=new I,qg=new I,Xg=new vt,Od=new I(1,0,0),Ud=new I(0,1,0),kd=new I(0,0,1),Bd={type:"added"},jg={type:"removed"},fr={type:"childadded",child:null},gh={type:"childremoved",child:null},Et=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new ln,n=new vt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new Ve}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(Od,e)}rotateY(e){return this.rotateOnAxis(Ud,e)}rotateZ(e){return this.rotateOnAxis(kd,e)}translateOnAxis(e,t){return Fd.copy(e).applyQuaternion(this.quaternion),this.position.add(Fd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Od,e)}translateY(e){return this.translateOnAxis(Ud,e)}translateZ(e){return this.translateOnAxis(kd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ko.copy(e):ko.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(fa,ko,this.up):Pi.lookAt(ko,fa,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(Pi),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bd),fr.child=e,this.dispatchEvent(fr),fr.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jg),gh.child=e,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bd),fr.child=e,this.dispatchEvent(fr),fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e,qg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,Xg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Et.DEFAULT_UP=new I(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pt=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kg={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},im={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function xh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ze.workingColorSpace){if(e=wu(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=xh(a,r,e+1/3),this.g=xh(a,r,e),this.b=xh(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function n(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let n=im[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return Ze.workingToColorSpace(mn.copy(this),e),Math.round($e(mn.r*255,0,255))*65536+Math.round($e(mn.g*255,0,255))*256+Math.round($e(mn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(mn.copy(this),t);let n=mn.r,s=mn.g,r=mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=qt){Ze.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,s=mn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(Bo);let n=wa(cs.h,Bo.h,t),s=wa(cs.s,Bo.s,t),r=wa(cs.l,Bo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Ue;Ue.NAMES=im;var Ra=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ii=new I,Ii=new I,bh=new I,Li=new I,dr=new I,pr=new I,zd=new I,vh=new I,yh=new I,_h=new I,Mh=new st,Sh=new st,Th=new st,Oi=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ii.subVectors(s,t),Ii.subVectors(n,t),bh.subVectors(e,t);let a=ii.dot(ii),o=ii.dot(Ii),l=ii.dot(bh),c=Ii.dot(Ii),h=Ii.dot(bh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(a,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Mh.setScalar(0),Sh.setScalar(0),Th.setScalar(0),Mh.fromBufferAttribute(e,t),Sh.fromBufferAttribute(e,n),Th.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Mh,r.x),a.addScaledVector(Sh,r.y),a.addScaledVector(Th,r.z),a}static isFrontFacing(e,t,n,s){return ii.subVectors(n,t),Ii.subVectors(e,t),ii.cross(Ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ii.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;dr.subVectors(s,n),pr.subVectors(r,n),vh.subVectors(e,n);let l=dr.dot(vh),c=pr.dot(vh);if(l<=0&&c<=0)return t.copy(n);yh.subVectors(e,s);let h=dr.dot(yh),d=pr.dot(yh);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(dr,a);_h.subVectors(e,r);let u=dr.dot(_h),g=pr.dot(_h);if(g>=0&&u<=g)return t.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(pr,o);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return zd.subVectors(r,s),o=(d-h)/(d-h+(u-g)),t.copy(s).addScaledVector(zd,o);let p=1/(m+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(dr,a).addScaledVector(pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,si):si.fromBufferAttribute(r,a),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(da),Ho.subVectors(this.max,da),mr.subVectors(e.a,da),gr.subVectors(e.b,da),xr.subVectors(e.c,da),hs.subVectors(gr,mr),us.subVectors(xr,gr),Fs.subVectors(mr,xr);let t=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Fs.z,Fs.y,hs.z,0,-hs.x,us.z,0,-us.x,Fs.z,0,-Fs.x,-hs.y,hs.x,0,-us.y,us.x,0,-Fs.y,Fs.x,0];return!wh(t,mr,gr,xr,Ho)||(t=[1,0,0,0,1,0,0,0,1],!wh(t,mr,gr,xr,Ho))?!1:(Go.crossVectors(hs,us),t=[Go.x,Go.y,Go.z],wh(t,mr,gr,xr,Ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new I,new I,new I,new I,new I,new I,new I,new I],si=new I,zo=new tn,mr=new I,gr=new I,xr=new I,hs=new I,us=new I,Fs=new I,da=new I,Ho=new I,Go=new I,Os=new I;function wh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Os.fromArray(i,r);let o=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),l=e.dot(Os),c=t.dot(Os),h=n.dot(Os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var zt=new I,Vo=new Pe,Yg=0,Ht=class extends pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Su,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=e!==void 0?wc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Au(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ru(e,this.array)}};var Ca=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Pa=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jg=new tn,pa=new I,Eh=new I,In=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pa.subVectors(e,this.center);let t=pa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(pa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pa.copy(e.center).add(Eh)),this.expandByPoint(pa.copy(e.center).sub(Eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zg=0,Yn=new Oe,Ah=new Et,br=new I,On=new tn,ma=new tn,Qt=new I,St=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mg(e)?Pa:Ca)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return Ah.lookAt(e),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ma.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(On.min,ma.min),On.expandByPoint(Qt),Qt.addVectors(On.max,ma.max),On.expandByPoint(Qt)):(On.expandByPoint(ma.min),On.expandByPoint(ma.max))}On.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qt.fromBufferAttribute(o,c),l&&(br.fromBufferAttribute(e,c),Qt.add(br)),s=Math.max(s,n.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ht(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new I,l[L]=new I;let h=new I,d=new I,f=new I,u=new Pe,g=new Pe,x=new Pe,m=new I,p=new I;function v(L,R,P){c[L]=c[R]=c[P]=1,h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,R),f.fromBufferAttribute(n,P),u.fromBufferAttribute(r,L),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,P),d.sub(h),f.sub(h),g.sub(u),x.sub(u);let U=1/(g.x*x.y-x.x*g.y);isFinite(U)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(U),p.copy(f).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(U),o[L].add(m),o[R].add(m),o[P].add(m),l[L].add(p),l[R].add(p),l[P].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,R=T.length;L<R;++L){let P=T[L],U=P.start,F=P.count;for(let C=U,k=U+F;C<k;C+=3)v(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let _=new I,y=new I,M=new I,b=new I;function S(L){M.fromBufferAttribute(s,L),b.copy(M);let R=o[L];_.copy(R),_.sub(M.multiplyScalar(M.dot(R))).normalize(),y.crossVectors(b,R);let U=y.dot(l[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,U)}for(let L=0,R=n.count;L<R;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(e)for(let f=0,u=e.count;f<u;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[u++]}return new Ht(f,h,d)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Su,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Hd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=yi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Sn=new I,ms=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?wc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Au(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ru(e,this.data.array)}},Rh=new I,$g=new I,Qg=new Ve,Pn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Rh.subVectors(n,t).cross($g.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Qg.getNormalMatrix(e),s=this.coplanarPoint(Rh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},e1=0,wn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=Xr,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nu,this.blendDst=iu,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fl,this.stencilZFail=fl,this.stencilZPass=fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Bi=class extends wn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vr,ga=new I,yr=new I,_r=new I,Mr=new Pe,xa=new Pe,sm=new Oe,Wo=new I,ba=new I,qo=new I,Gd=new Pe,Ch=new Pe,Vd=new Pe,gs=class extends Et{constructor(e=new Bi){if(super(),this.isSprite=!0,this.type="Sprite",vr===void 0){vr=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vs(t,5);vr.setIndex([0,1,2,0,2,3]),vr.setAttribute("position",new ms(n,3,0,!1)),vr.setAttribute("uv",new ms(n,2,3,!1))}this.geometry=vr,this.material=e,this.center=new Pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Be('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yr.setFromMatrixScale(this.matrixWorld),sm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_r.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yr.multiplyScalar(-_r.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Xo(Wo.set(-.5,-.5,0),_r,a,yr,s,r),Xo(ba.set(.5,-.5,0),_r,a,yr,s,r),Xo(qo.set(.5,.5,0),_r,a,yr,s,r),Gd.set(0,0),Ch.set(1,0),Vd.set(1,1);let o=e.ray.intersectTriangle(Wo,ba,qo,!1,ga);if(o===null&&(Xo(ba.set(-.5,.5,0),_r,a,yr,s,r),Ch.set(0,1),o=e.ray.intersectTriangle(Wo,qo,ba,!1,ga),o===null))return;let l=e.ray.origin.distanceTo(ga);l<e.near||l>e.far||t.push({distance:l,point:ga.clone(),uv:Oi.getInterpolation(ga,Wo,ba,qo,Gd,Ch,Vd,new Pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Xo(i,e,t,n,s,r){Mr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(xa.x=r*Mr.x-s*Mr.y,xa.y=s*Mr.x+r*Mr.y):xa.copy(Mr),i.copy(e),i.x+=xa.x,i.y+=xa.y,i.applyMatrix4(sm)}var Ni=new I,Ph=new I,jo=new I,Ko=new I,xs=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ph.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),Ko.copy(this.origin).sub(Ph);let r=e.distanceTo(t)*.5,a=-this.direction.dot(jo),o=Ko.dot(this.direction),l=-Ko.dot(jo),c=Ko.lengthSq(),h=Math.abs(1-a*a),d,f,u,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let x=1/h;d*=x,f*=x,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ph).addScaledVector(jo,f),u}intersectSphere(e,t){if(e.radius<0)return null;Ni.subVectors(e.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,f=e.y-a.y,u=e.z-a.z,g=t.x-a.x,x=t.y-a.y,m=t.z-a.z,p=n.x-a.x,v=n.y-a.y,T=n.z-a.z,_=Math.abs(l),y=Math.abs(c),M=Math.abs(h),b,S,L,R,P,U,F,C,k,B,W,V;if(_>=y&&_>=M?(L=l,U=d,k=g,V=p,l>=0?(b=c,S=h,R=f,P=u,F=x,C=m,B=v,W=T):(b=h,S=c,R=u,P=f,F=m,C=x,B=T,W=v)):y>=M?(L=c,U=f,k=x,V=v,c>=0?(b=h,S=l,R=u,P=d,F=m,C=g,B=T,W=p):(b=l,S=h,R=d,P=u,F=g,C=m,B=p,W=T)):(L=h,U=u,k=m,V=T,h>=0?(b=l,S=c,R=d,P=f,F=g,C=x,B=p,W=v):(b=c,S=l,R=f,P=d,F=x,C=g,B=v,W=p)),L===0)return null;let D=b/L,G=S/L,Z=1/L,Q=R-D*U,K=P-G*U,z=F-D*k,ee=C-G*k,oe=B-D*V,ce=W-G*V,se=oe*ee-ce*z,Re=Q*ce-K*oe,et=z*K-ee*Q;if(s){if(se<0||Re<0||et<0)return null}else if((se<0||Re<0||et<0)&&(se>0||Re>0||et>0))return null;let Me=se+Re+et;if(Me===0)return null;let He=Z*(se*U+Re*k+et*V);return(Me>0?He<0:He>0)?null:this.at(He/Me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gn=class extends wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wd=new Oe,Us=new xs,Yo=new In,qd=new I,Jo=new I,Zo=new I,$o=new I,Ih=new I,Qo=new I,Xd=new I,el=new I,ut=class extends Et{constructor(e=new St,t=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Qo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Ih.fromBufferAttribute(d,e),a?Qo.addScaledVector(Ih,h):Qo.addScaledVector(Ih.sub(t),h))}t.add(Qo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(Yo.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Yo,qd)===null||Us.origin.distanceToSquared(qd)>(e.far-e.near)**2))&&(Wd.copy(r).invert(),Us.copy(e.ray).applyMatrix4(Wd),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],v=Math.max(m.start,u.start),T=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let _=v,y=T;_<y;_+=3){let M=o.getX(_),b=o.getX(_+1),S=o.getX(_+2);s=tl(this,p,e,n,c,h,d,M,b,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let v=o.getX(m),T=o.getX(m+1),_=o.getX(m+2);s=tl(this,a,e,n,c,h,d,v,T,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],v=Math.max(m.start,u.start),T=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let _=v,y=T;_<y;_+=3){let M=_,b=_+1,S=_+2;s=tl(this,p,e,n,c,h,d,M,b,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let v=m,T=m+1,_=m+2;s=tl(this,a,e,n,c,h,d,v,T,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function t1(i,e,t,n,s,r,a,o){let l;if(e.side===cn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===bi,o),l===null)return null;el.copy(o),el.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(el);return c<t.near||c>t.far?null:{distance:c,point:el.clone(),object:i}}function tl(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Jo),i.getVertexPosition(l,Zo),i.getVertexPosition(c,$o);let h=t1(i,e,t,n,Jo,Zo,$o,Xd);if(h){let d=new I;Oi.getBarycoord(Xd,Jo,Zo,$o,d),s&&(h.uv=Oi.getInterpolatedAttribute(s,o,l,c,d,new Pe)),r&&(h.uv1=Oi.getInterpolatedAttribute(r,o,l,c,d,new Pe)),a&&(h.normal=Oi.getInterpolatedAttribute(a,o,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new I,materialIndex:0};Oi.getNormal(Jo,Zo,$o,f.normal),h.face=f,h.barycoord=d}return h}var va=new st,jd=new st,Kd=new st,n1=new st,Yd=new Oe,nl=new I,Lh=new In,Jd=new Oe,Dh=new xs,Ia=class extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zh,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nl),this.boundingBox.expandByPoint(nl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nl),this.boundingSphere.expandByPoint(nl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lh.copy(this.boundingSphere),Lh.applyMatrix4(s),e.ray.intersectsSphere(Lh)!==!1&&(Jd.copy(s).invert(),Dh.copy(e.ray).applyMatrix4(Jd),!(this.boundingBox!==null&&Dh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Dh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;jd.fromBufferAttribute(s.attributes.skinIndex,e),Kd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(va.copy(t),t.set(0,0,0,0)):(va.set(t.x,t.y,t.z,1),t.set(0,0,0)),va.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Kd.getComponent(r);if(a!==0){let o=jd.getComponent(r);Yd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(n1.copy(va).applyMatrix4(Yd),a)}}return t.isVector4&&(t.w=va.w),t.applyMatrix4(this.bindMatrixInverse)}},Or=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},bs=class extends jt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Dt,h=Dt,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zd=new Oe,i1=new Oe,La=class i{constructor(e=[],t=[]){this.uuid=yi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Oe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:i1;Zd.multiplyMatrices(o,t[r]),Zd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new bs(t,e,e,$n,kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ie("Skeleton: No bone found with UUID:",r),a=new Or),this.bones.push(a),this.boneInverses.push(new Oe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},zi=class extends Ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Sr=new Oe,$d=new Oe,il=[],Qd=new tn,s1=new Oe,ya=new ut,_a=new In,Da=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,s1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),Qd.copy(e.boundingBox).applyMatrix4(Sr),this.boundingBox.union(Qd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),_a.copy(e.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(_a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(n),e.ray.intersectsSphere(_a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),$d.multiplyMatrices(n,Sr),ya.matrixWorld=$d,ya.raycast(e,il);for(let a=0,o=il.length;a<o;a++){let l=il[a];l.instanceId=r,l.object=this,t.push(l)}il.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bs(new Float32Array(s*this.count),s,this.count,Wl,kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ks=new In,r1=new Pe(.5,.5),sl=new I,vs=class{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,a=new Pn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],T=r[13],_=r[14],y=r[15];if(s[0].setComponents(c-a,u-h,p-g,y-v).normalize(),s[1].setComponents(c+a,u+h,p+g,y+v).normalize(),s[2].setComponents(c+o,u+d,p+x,y+T).normalize(),s[3].setComponents(c-o,u-d,p-x,y-T).normalize(),n)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,u-f,p-m,y-_).normalize();else if(s[4].setComponents(c-l,u-f,p-m,y-_).normalize(),t===Zn)s[5].setComponents(c+l,u+f,p+m,y+_).normalize();else if(t===Pr)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=r1.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(sl.x=s.normal.x>0?e.max.x:e.min.x,sl.y=s.normal.y>0?e.max.y:e.min.y,sl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ep=new Oe,Sl=class i{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ep.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vs),n[s].setFromProjectionMatrix(ep,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new vs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ur=class extends wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Tl=new I,wl=new I,tp=new Oe,Ma=new xs,rl=new In,Nh=new I,np=new I,Ws=class extends Et{constructor(e=new St,t=new Ur){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Tl.fromBufferAttribute(t,s-1),wl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Tl.distanceTo(wl);e.setAttribute("lineDistance",new ct(n,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(s),rl.radius+=r,e.ray.intersectsSphere(rl)===!1)return;tp.copy(s).invert(),Ma.copy(e.ray).applyMatrix4(tp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=c){let p=h.getX(x),v=h.getX(x+1),T=al(this,e,Ma,l,p,v,x);T&&t.push(T)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(u),p=al(this,e,Ma,l,x,m,g-1);p&&t.push(p)}}else{let u=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=c){let p=al(this,e,Ma,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=al(this,e,Ma,l,g-1,u,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function al(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Tl.fromBufferAttribute(o,s),wl.fromBufferAttribute(o,r),t.distanceSqToSegment(Tl,wl,Nh,np)>n)return;Nh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Nh);if(!(c<e.near||c>e.far))return{distance:c,point:np.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ip=new I,sp=new I,Na=class extends Ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ip.fromBufferAttribute(t,s),sp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ip.distanceTo(sp);e.setAttribute("lineDistance",new ct(n,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fa=class extends Ws{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},kr=class extends wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rp=new Oe,qh=new xs,ol=new In,ll=new I,mi=class extends Et{constructor(e=new St,t=new kr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(s),ol.radius+=r,e.ray.intersectsSphere(ol)===!1)return;rp.copy(s).invert(),qh.copy(e.ray).applyMatrix4(rp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=f,x=u;g<x;g++){let m=c.getX(g);ll.fromBufferAttribute(d,m),ap(ll,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=f,x=u;g<x;g++)ll.fromBufferAttribute(d,g),ap(ll,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ap(i,e,t,n,s,r,a){let o=qh.distanceSqToPoint(i);if(o<t){let l=new I;qh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Oa=class extends jt{constructor(e=[],t=Js,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xn=class extends jt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends jt{constructor(e,t,n=ri,s,r,a,o=Dt,l=Dt,c,h=ki,d=1){if(h!==ki&&h!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ua=class extends Hi{constructor(e,t=ri,n=Js,s,r,a=Dt,o=Dt,l,c=ki){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ka=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Br=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2));function g(x,m,p,v,T,_,y,M,b,S,L){let R=_/b,P=y/S,U=_/2,F=y/2,C=M/2,k=b+1,B=S+1,W=0,V=0,D=new I;for(let G=0;G<B;G++){let Z=G*P-F;for(let Q=0;Q<k;Q++){let K=Q*R-U;D[x]=K*v,D[m]=Z*T,D[p]=C,c.push(D.x,D.y,D.z),D[x]=0,D[m]=0,D[p]=M>0?1:-1,h.push(D.x,D.y,D.z),d.push(Q/b),d.push(1-G/S),W+=1}}for(let G=0;G<S;G++)for(let Z=0;Z<b;Z++){let Q=f+Z+k*G,K=f+Z+k*(G+1),z=f+(Z+1)+k*(G+1),ee=f+(Z+1)+k*G;l.push(Q,K,ee),l.push(K,z,ee),V+=6}o.addGroup(u,V,L),u+=V,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var zr=class i extends St{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,h=new Pe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let u=n+d/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var El=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ie("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Pe:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new Oe;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos($e(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos($e(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Cu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var op=new I,lp=new I,Fh=new Cu,Oh=new Cu,Uh=new Cu,Ba=class extends El{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(lp.subVectors(s[0],s[1]).add(s[0]),c=lp);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(op.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=op),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Fh.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,x,m),Oh.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,x,m),Uh.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Fh.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Oh.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Uh.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Fh.calc(l),Oh.calc(l),Uh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var En=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*f-a;for(let T=0;T<c;T++){let _=T*d-r;g.push(_,-v,0),x.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let T=v+c*p,_=v+c*(p+1),y=v+1+c*(p+1),M=v+1+c*p;u.push(T,_,M),u.push(_,y,M)}this.setIndex(u),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},za=class i extends St{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,f=(t-e)/s,u=new I,g=new Pe;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*a;u.x=d*Math.cos(p),u.y=d*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}d+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,T=v,_=v+n+1,y=v+n+2,M=v+1;o.push(T,_,M),o.push(_,y,M)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ha=class i extends St{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new I,f=new I,u=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],T=p/n,_=a+T*o,y=e*Math.cos(_),M=Math.sqrt(e*e-y*y),b=0;p===0&&a===0?b=.5/t:p===n&&l===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){let L=S/t,R=s+L*r;d.x=-M*Math.cos(R),d.y=y,d.z=M*Math.sin(R),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(L+b,1-T),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let T=h[p][v+1],_=h[p][v],y=h[p+1][v],M=h[p+1][v+1];(p!==0||a>0)&&u.push(T,_,M),(p!==n-1||l<Math.PI)&&u.push(_,y,M)}this.setIndex(u),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Qs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(cp(s))s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(cp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=Qs(i[t]);for(let s in n)e[s]=n[s]}return e}function cp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function a1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var rm={clone:Qs,merge:bn},o1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rt=class extends wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o1,this.fragmentShader=l1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=a1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new st().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Al=class extends rt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qs=class extends wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends qs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Rl=class extends wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cl=class extends wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ds(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Sa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function c1(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function hp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function h1(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pl=class extends gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gh,endingEnd:Gh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vh:r=e,o=2*t-n;break;case Wh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vh:a=e,l=2*n-t;break;case Wh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,T=(-1-u)*m+(1.5+u)*x+.5*g,_=u*m-u*x;for(let y=0;y!==o;++y)r[y]=p*a[h+y]+v*a[c+y]+T*a[l+y]+_*a[d+y];return r}},Il=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},Ll=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dl=class extends gi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),x=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*g;return r}let f=o*2,u=e-1;for(let g=0;g!==o;++g){let x=a[c+g],m=a[l+g],p=u*f+g*2,v=d[p],T=d[p+1],_=e*f+g*2,y=h[_],M=h[_+1],b=f1(n,t,v,y,s);r[g]=am(b,x,T,M,m)}return r}};function am(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function u1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function f1(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=am(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=u1(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ds(t,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ds(e.times,Array),values:ds(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Sa(e.settings)&&(n.settings={inTangents:ds(e.settings.inTangents,Array),outTangents:ds(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Dl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case zs:t=this.InterpolantFactoryMethodDiscrete;break;case Hs:t=this.InterpolantFactoryMethodLinear;break;case ul:t=this.InterpolantFactoryMethodSmooth;break;case Hh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ie("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return Hs;case this.InterpolantFactoryMethodSmooth:return ul;case this.InterpolantFactoryMethodBezier:return Hh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Sa(this.settings)&&(up(this.settings.inTangents,e),up(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Sa(this.settings)&&(fp(this.settings.inTangents,e),fp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Be("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Sg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Be("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ul,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[f+g]||x!==t[u+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let u=0;u!==n;++u)t[f+u]=t[d+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function up(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function fp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Hs;var Gi=class extends Ln{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=zs;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};Ga.prototype.ValueTypeName="color";var Vi=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};Vi.prototype.ValueTypeName="number";var Nl=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)vt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wi=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}};Wi.prototype.ValueTypeName="quaternion";Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Ln{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=zs;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};ys.prototype.ValueTypeName="vector";var Va=class{constructor(e="",t=-1,n=[],s=Wp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=yi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(p1(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Ln.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=c1(l);l=hp(l,1,h),c=hp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Vi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let d=h[1],f=s[d];f||(s[d]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function d1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vi;case"vector":case"vector2":case"vector3":case"vector4":return ys;case"color":return Ga;case"quaternion":return Wi;case"bool":case"boolean":return Gi;case"string":return qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function p1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=d1(i.type);if(i.times===void 0){let n=[],s=[];h1(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Sa(i.settings)&&(t.settings={inTangents:ds(i.settings.inTangents,Float32Array),outTangents:ds(i.settings.outTangents,Float32Array)}),t}var di={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(dp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!dp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function dp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Fl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},om=new Fl,xi=class{constructor(e){this.manager=e!==void 0?e:om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fi={},Xh=class extends Error{constructor(e,t){super(e),this.response=t}},Hr=class extends xi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=di.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Fi[e]!==void 0){Fi[e].push({onLoad:t,onProgress:n,onError:s});return}Fi[e]=[],Fi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Fi[e],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=f?parseInt(f):0,g=u!==0,x=0,m=new ReadableStream({start(p){v();function v(){d.read().then(({done:T,value:_})=>{if(T)p.close();else{x+=_.byteLength;let y=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:u});for(let M=0,b=h.length;M<b;M++){let S=h[M];S.onProgress&&S.onProgress(y)}p.enqueue(_),v()}},T=>{p.error(T)})}}});return new Response(m)}else throw new Xh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,u=new TextDecoder(f);return c.arrayBuffer().then(g=>u.decode(g))}}}).then(c=>{di.add(`file:${e}`,c);let h=Fi[e];delete Fi[e];for(let d=0,f=h.length;d<f;d++){let u=h[d];u.onLoad&&u.onLoad(c)}}).catch(c=>{let h=Fi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Fi[e];for(let d=0,f=h.length;d<f;d++){let u=h[d];u.onError&&u.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Tr=new WeakMap,Ol=class extends xi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=di.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Tr.get(a);d===void 0&&(d=[],Tr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Ir("img");function l(){h(),t&&t(this);let d=Tr.get(this)||[];for(let f=0;f<d.length;f++){let u=d[f];u.onLoad&&u.onLoad(this)}Tr.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),di.remove(`image:${e}`);let f=Tr.get(this)||[];for(let u=0;u<f.length;u++){let g=f[u];g.onError&&g.onError(d)}Tr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),di.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var _s=class extends xi{constructor(e){super(e)}load(e,t,n,s){let r=new jt,a=new Ol(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Gr=class extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var kh=new Oe,pp=new I,mp=new I,Vr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;pp.setFromMatrixPosition(e.matrixWorld),t.position.copy(pp),mp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){kh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(kh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Pr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cl=new I,hl=new vt,fi=new I,Wa=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cl,hl,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,hl,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(cl,hl,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,hl,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fs=new I,gp=new Pe,xp=new Pe,Xt=class extends Wa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,gp,xp),t.subVectors(xp,gp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ta*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jh=class extends Vr{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Gs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},qa=class extends Gr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new jh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Kh=class extends Vr{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0}},Xa=class extends Gr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Xs=class extends Wa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yh=class extends Vr{constructor(){super(new Xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ja=class extends Gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Yh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Xi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Bh=new WeakMap,Ka=class extends xi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=di.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Bh.has(a)===!0?(s&&s(Bh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return di.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Bh.set(l,c),di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});di.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var wr=-90,Er=1,Wr=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(wr,Er,e,t);s.layers=this.layers,this.add(s);let r=new Xt(wr,Er,e,t);r.layers=this.layers,this.add(r);let a=new Xt(wr,Er,e,t);a.layers=this.layers,this.add(a);let o=new Xt(wr,Er,e,t);o.layers=this.layers,this.add(o);let l=new Xt(wr,Er,e,t);l.layers=this.layers,this.add(l);let c=new Xt(wr,Er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ul=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Iu="\\[\\]\\.:\\/",m1=new RegExp("["+Iu+"]","g"),Lu="[^"+Iu+"]",g1="[^"+Iu.replace("\\.","")+"]",x1=/((?:WC+[\/:])*)/.source.replace("WC",Lu),b1=/(WCOD+)?/.source.replace("WCOD",g1),v1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),y1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),_1=new RegExp("^"+x1+b1+v1+y1+"$"),M1=["material","materials","bones","map"],Jh=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(m1,"")}static parseTrackName(e){let t=_1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);M1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Jh;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uM=new Float32Array(1);var bp=new Oe,Ya=class{constructor(e,t,n=0,s=1/0){this.ray=new xs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Be("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bp),this}intersectObject(e,t=!0,n=[]){return Zh(e,this,n,t),n.sort(vp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Zh(e[s],this,n,t);return n.sort(vp),n}};function vp(i,e){return i.distance-e.distance}function Zh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Zh(r[a],e,t,!0)}}var $h=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Du(i,e,t,n){let s=S1(n);switch(t){case xu:return i*e;case Wl:return i*e/s.components*s.byteLength;case ql:return i*e/s.components*s.byteLength;case Ms:return i*e*2/s.components*s.byteLength;case Xl:return i*e*2/s.components*s.byteLength;case bu:return i*e*3/s.components*s.byteLength;case $n:return i*e*4/s.components*s.byteLength;case jl:return i*e*4/s.components*s.byteLength;case Za:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qa:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:case Zl:return Math.max(i,16)*Math.max(e,8)/4;case Kl:case Jl:return Math.max(i,8)*Math.max(e,8)/2;case $l:case Ql:case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ec:case to:case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bc:case vc:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _c:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case no:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function S1(i){switch(i){case Dn:case du:return{byteLength:1,components:1};case Yr:case pu:case ai:return{byteLength:2,components:1};case Gl:case Vl:return{byteLength:2,components:4};case ri:case Hl:case kn:return{byteLength:4,components:1};case mu:case gu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Cm(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function w1(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){let g=d[f],x=d[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){let x=d[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var E1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,R1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,D1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,F1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,B1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,z1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,X1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,j1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,K1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Y1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,J1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Z1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tx="gl_FragColor = linearToOutputTexel( gl_FragColor );",nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ix=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ux=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,dx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,xx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Sx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Tx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ex=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ax=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Fx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Wx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,tb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ib=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ab=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ob=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,lb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ub=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,db=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,mb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,vb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,_b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Tb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ib=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Lb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Db=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Nb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ob=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ub=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Wb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Xb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Jb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$b=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ev=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Je={alphahash_fragment:E1,alphahash_pars_fragment:A1,alphamap_fragment:R1,alphamap_pars_fragment:C1,alphatest_fragment:P1,alphatest_pars_fragment:I1,aomap_fragment:L1,aomap_pars_fragment:D1,batching_pars_vertex:N1,batching_vertex:F1,begin_vertex:O1,beginnormal_vertex:U1,bsdfs:k1,iridescence_fragment:B1,bumpmap_pars_fragment:z1,clipping_planes_fragment:H1,clipping_planes_pars_fragment:G1,clipping_planes_pars_vertex:V1,clipping_planes_vertex:W1,color_fragment:q1,color_pars_fragment:X1,color_pars_vertex:j1,color_vertex:K1,common:Y1,defaultnormal_vertex:J1,displacementmap_pars_vertex:Z1,displacementmap_vertex:$1,emissivemap_fragment:Q1,emissivemap_pars_fragment:ex,colorspace_fragment:tx,colorspace_pars_fragment:nx,envmap_fragment:ix,envmap_common_pars_fragment:sx,envmap_pars_fragment:rx,envmap_pars_vertex:ax,envmap_physical_pars_fragment:xx,envmap_vertex:ox,fog_vertex:lx,fog_pars_vertex:cx,fog_fragment:hx,fog_pars_fragment:ux,gradientmap_pars_fragment:fx,lightmap_pars_fragment:dx,lights_lambert_fragment:px,lights_lambert_pars_fragment:mx,lights_pars_begin:gx,lights_toon_fragment:bx,lights_toon_pars_fragment:vx,lights_phong_fragment:yx,lights_phong_pars_fragment:_x,lights_physical_fragment:Mx,lights_physical_pars_fragment:Sx,lights_fragment_begin:Tx,lights_fragment_maps:wx,lights_fragment_end:Ex,lightprobes_pars_fragment:Ax,logdepthbuf_fragment:Rx,logdepthbuf_pars_fragment:Cx,logdepthbuf_pars_vertex:Px,logdepthbuf_vertex:Ix,map_fragment:Lx,map_pars_fragment:Dx,map_particle_fragment:Nx,map_particle_pars_fragment:Fx,metalnessmap_fragment:Ox,metalnessmap_pars_fragment:Ux,morphinstance_vertex:kx,morphcolor_vertex:Bx,morphnormal_vertex:zx,morphtarget_pars_vertex:Hx,morphtarget_vertex:Gx,normal_fragment_begin:Vx,normal_fragment_maps:Wx,normal_pars_fragment:qx,normal_pars_vertex:Xx,normal_vertex:jx,normalmap_pars_fragment:Kx,clearcoat_normal_fragment_begin:Yx,clearcoat_normal_fragment_maps:Jx,clearcoat_pars_fragment:Zx,iridescence_pars_fragment:$x,opaque_fragment:Qx,packing:eb,premultiplied_alpha_fragment:tb,project_vertex:nb,dithering_fragment:ib,dithering_pars_fragment:sb,roughnessmap_fragment:rb,roughnessmap_pars_fragment:ab,shadowmap_pars_fragment:ob,shadowmap_pars_vertex:lb,shadowmap_vertex:cb,shadowmask_pars_fragment:hb,skinbase_vertex:ub,skinning_pars_vertex:fb,skinning_vertex:db,skinnormal_vertex:pb,specularmap_fragment:mb,specularmap_pars_fragment:gb,tonemapping_fragment:xb,tonemapping_pars_fragment:bb,transmission_fragment:vb,transmission_pars_fragment:yb,uv_pars_fragment:_b,uv_pars_vertex:Mb,uv_vertex:Sb,worldpos_vertex:Tb,background_vert:wb,background_frag:Eb,backgroundCube_vert:Ab,backgroundCube_frag:Rb,cube_vert:Cb,cube_frag:Pb,depth_vert:Ib,depth_frag:Lb,distance_vert:Db,distance_frag:Nb,equirect_vert:Fb,equirect_frag:Ob,linedashed_vert:Ub,linedashed_frag:kb,meshbasic_vert:Bb,meshbasic_frag:zb,meshlambert_vert:Hb,meshlambert_frag:Gb,meshmatcap_vert:Vb,meshmatcap_frag:Wb,meshnormal_vert:qb,meshnormal_frag:Xb,meshphong_vert:jb,meshphong_frag:Kb,meshphysical_vert:Yb,meshphysical_frag:Jb,meshtoon_vert:Zb,meshtoon_frag:$b,points_vert:Qb,points_frag:ev,shadow_vert:tv,shadow_frag:nv,sprite_vert:iv,sprite_frag:sv},ye={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Mi={basic:{uniforms:bn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:bn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:bn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:bn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:bn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:bn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:bn([ye.points,ye.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:bn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:bn([ye.common,ye.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:bn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:bn([ye.sprite,ye.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:bn([ye.common,ye.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:bn([ye.lights,ye.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Mi.physical={uniforms:bn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Ec={r:0,b:0,g:0},rv=new Oe,Pm=new Ve;Pm.set(-1,0,0,0,1,0,0,0,1);function av(i,e,t,n,s,r){let a=new Ue(0),o=s===!0?0:1,l,c,h=null,d=0,f=null;function u(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let _=v.backgroundBlurriness>0;T=e.get(T,_)}return T}function g(v){let T=!1,_=u(v);_===null?m(a,o):_&&_.isColor&&(m(_,1),T=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,T){let _=u(T);_&&_.isCubeTexture?(c===void 0&&(c=new ut(new Br(1,1,1),new rt({name:"BackgroundCubeMaterial",uniforms:Qs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rv.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pm),c.material.toneMapped=Ze.getTransfer(_.colorSpace)!==mt,(h!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ut(new En(2,2),new rt({name:"BackgroundMaterial",uniforms:Qs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(_.colorSpace)!==mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,T){v.getRGB(Ec,Pu(i)),t.buffers.color.setClear(Ec.r,Ec.g,Ec.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,T=1){a.set(v),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:x,dispose:p}}function ov(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(P,U,F,C,k){let B=!1,W=d(P,C,F,U);r!==W&&(r=W,c(r.object)),B=u(P,C,F,k),B&&g(P,C,F,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(P,U,F,C),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function d(P,U,F,C){let k=C.wireframe===!0,B=n[U.id];B===void 0&&(B={},n[U.id]=B);let W=P.isInstancedMesh===!0?P.id:0,V=B[W];V===void 0&&(V={},B[W]=V);let D=V[F.id];D===void 0&&(D={},V[F.id]=D);let G=D[k];return G===void 0&&(G=f(l()),D[k]=G),G}function f(P){let U=[],F=[],C=[];for(let k=0;k<t;k++)U[k]=0,F[k]=0,C[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:F,attributeDivisors:C,object:P,attributes:{},index:null}}function u(P,U,F,C){let k=r.attributes,B=U.attributes,W=0,V=F.getAttributes();for(let D in V)if(V[D].location>=0){let Z=k[D],Q=B[D];if(Q===void 0&&(D==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),D==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),Z===void 0||Z.attribute!==Q||Q&&Z.data!==Q.data)return!0;W++}return r.attributesNum!==W||r.index!==C}function g(P,U,F,C){let k={},B=U.attributes,W=0,V=F.getAttributes();for(let D in V)if(V[D].location>=0){let Z=B[D];Z===void 0&&(D==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),D==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor));let Q={};Q.attribute=Z,Z&&Z.data&&(Q.data=Z.data),k[D]=Q,W++}r.attributes=k,r.attributesNum=W,r.index=C}function x(){let P=r.newAttributes;for(let U=0,F=P.length;U<F;U++)P[U]=0}function m(P){p(P,0)}function p(P,U){let F=r.newAttributes,C=r.enabledAttributes,k=r.attributeDivisors;F[P]=1,C[P]===0&&(i.enableVertexAttribArray(P),C[P]=1),k[P]!==U&&(i.vertexAttribDivisor(P,U),k[P]=U)}function v(){let P=r.newAttributes,U=r.enabledAttributes;for(let F=0,C=U.length;F<C;F++)U[F]!==P[F]&&(i.disableVertexAttribArray(F),U[F]=0)}function T(P,U,F,C,k,B,W){W===!0?i.vertexAttribIPointer(P,U,F,k,B):i.vertexAttribPointer(P,U,F,C,k,B)}function _(P,U,F,C){x();let k=C.attributes,B=F.getAttributes(),W=U.defaultAttributeValues;for(let V in B){let D=B[V];if(D.location>=0){let G=k[V];if(G===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(G=P.instanceColor)),G!==void 0){let Z=G.normalized,Q=G.itemSize,K=e.get(G);if(K===void 0)continue;let z=K.buffer,ee=K.type,oe=K.bytesPerElement,ce=ee===i.INT||ee===i.UNSIGNED_INT||G.gpuType===Hl;if(G.isInterleavedBufferAttribute){let se=G.data,Re=se.isInterleavedBuffer===!0?se.stride:se.itemSize,et=G.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let Me=0;Me<D.locationSize;Me++)p(D.location+Me,se.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Me=0;Me<D.locationSize;Me++)m(D.location+Me);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Me=0;Me<D.locationSize;Me++)T(D.location+Me,Q/D.locationSize,ee,Z,Re*oe,(et+Q/D.locationSize*Me)*oe,ce)}else{if(G.isInstancedBufferAttribute){for(let se=0;se<D.locationSize;se++)p(D.location+se,G.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let se=0;se<D.locationSize;se++)m(D.location+se);i.bindBuffer(i.ARRAY_BUFFER,z);for(let se=0;se<D.locationSize;se++)T(D.location+se,Q/D.locationSize,ee,Z,Q*oe,Q/D.locationSize*se*oe,ce)}}else if(W!==void 0){let Z=W[V];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(D.location,Z);break;case 3:i.vertexAttrib3fv(D.location,Z);break;case 4:i.vertexAttrib4fv(D.location,Z);break;default:i.vertexAttrib1fv(D.location,Z)}}}}v()}function y(){L();for(let P in n){let U=n[P];for(let F in U){let C=U[F];for(let k in C){let B=C[k];for(let W in B)h(B[W].object),delete B[W];delete C[k]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let F in U){let C=U[F];for(let k in C){let B=C[k];for(let W in B)h(B[W].object),delete B[W];delete C[k]}}delete n[P.id]}function b(P){for(let U in n){let F=n[U];for(let C in F){let k=F[C];if(k[P.id]===void 0)continue;let B=k[P.id];for(let W in B)h(B[W].object),delete B[W];delete k[P.id]}}}function S(P){for(let U in n){let F=n[U],C=P.isInstancedMesh===!0?P.id:0,k=F[C];if(k!==void 0){for(let B in k){let W=k[B];for(let V in W)h(W[V].object),delete W[V];delete k[B]}delete F[C],Object.keys(F).length===0&&delete n[U]}}}function L(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function lv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==$n&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let S=b===ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Dn&&b!==kn&&!S&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:_,maxSamples:y,samples:M}}function hv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Pn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,T=v*4,_=p.clippingState||null;l.value=_,_=h(g,f,T,u);for(let y=0;y!==T;++y)_[y]=t[y];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=u+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,_=u;T!==x;++T,_+=4)a.copy(d[T]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var ao=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Oa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Br(5,5,5),r=new rt({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:js});r.uniforms.tEquirect.value=t;let a=new ut(s,r),o=t.minFilter;return t.minFilter===Rn&&(t.minFilter=It),new Wr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},lm=256,uv=3,fv=20,Im=256,Lm=16,dv=3,pv=new I,mv=new Ue,Rc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wr(1,10,null),this._boxMesh=new ut(new Br(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=pv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(mv));let m=new Wr(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=um(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lm,Eu(e))}_fromTexture(e,t){e.mapping===Js||e.mapping===jr?this._setSize(e.image.length===0?lm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=cm(e,!1,!1),n=Math.log2(e)-uv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Js||e.mapping===jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=um()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gv(),this._integrationMaterial=xv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-dv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Im*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function cm(i,e,t){return new ao(i,{minFilter:Rn,generateMipmaps:e,type:ai,colorSpace:en,depthBuffer:t})}function oo(i,e,t){return new rt({name:i,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:cn,blending:js,depthTest:!1,depthWrite:!1})}function gv(){return oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Im}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function xv(){return oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function bv(){return oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function hm(){return oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function um(){return oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===kl||u===Bl)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new ao(g.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===kl||u===Bl,x=u===Js||u===jr;if(g||x){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Rc(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return g&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Rc(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,u){return u===kl?f.mapping=Js:u===Bl&&(f.mapping=jr),f}function l(f){let u=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&u++;return u===g}function c(f){let u=f.target;u.removeEventListener("dispose",c);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function yv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bs("WebGLRenderer: "+n+" extension not supported."),s}}}function _v(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function d(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,T=m.count>=65535?Pa:Ca,_=new T(Math.ceil(v/3)*6,1),y=_.array;if(x!==null){let b=x.array;p=x.version;for(let S=0,L=0;S<v;S+=3){let R=b[S+0],P=b[S+1],U=b[S+2];y[L++]=R,y[L++]=P,y[L++]=P,y[L++]=U,y[L++]=U,y[L++]=R}}else{p=m.version;for(let b=0,S=0;b<v;b+=3){let L=b+0,R=b+1,P=b+2;y[S++]=L,y[S++]=R,y[S++]=R,y[S++]=P,y[S++]=P,y[S++]=L}}_.version=p;let M=r.get(g);M&&e.remove(M),r.set(g,_)}function f(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return r.get(g)}function u(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function Mv(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*a,u),t.update(f,n,u))}function h(d,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let x=0;for(let m=0;m<u;m++)x+=f[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Sv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Tv(i,e,t){let n=new WeakMap,s=new st;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let L=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;u===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let _=o.attributes.position.count*T,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*y*4*d),b=new ps(M,_,y,d);b.type=kn,b.needsUpdate=!0;let S=T*4;for(let R=0;R<d;R++){let P=m[R],U=p[R],F=v[R],C=_*y*4*R;for(let k=0;k<P.count;k++){let B=k*S;u===!0&&(s.fromBufferAttribute(P,k),M[C+B+0]=s.x,M[C+B+1]=s.y,M[C+B+2]=s.z,M[C+B+3]=0),g===!0&&(s.fromBufferAttribute(U,k),M[C+B+4]=s.x,M[C+B+5]=s.y,M[C+B+6]=s.z,M[C+B+7]=0),x===!0&&(s.fromBufferAttribute(F,k),M[C+B+8]=s.x,M[C+B+9]=s.y,M[C+B+10]=s.z,M[C+B+11]=F.itemSize===4?s.w:1)}}f={count:d,texture:b,size:new Pe(_,y)},n.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function wv(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Ev={[ru]:"LINEAR_TONE_MAPPING",[au]:"REINHARD_TONE_MAPPING",[ou]:"CINEON_TONE_MAPPING",[lu]:"ACES_FILMIC_TONE_MAPPING",[hu]:"AGX_TONE_MAPPING",[uu]:"NEUTRAL_TONE_MAPPING",[cu]:"CUSTOM_TONE_MAPPING"};function Av(i,e,t,n,s,r){let a=new Tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new St;h.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ct([0,2,0,0,2,0],2));let d=new Al({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ut(h,d),u=new Xs(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,v=null,T=[],_=!1;this.setSize=function(y,M){a.setSize(y,M),o!==null&&o.setSize(y,M),l!==null&&l.setSize(y,M);for(let b=0;b<T.length;b++){let S=T[b];S.setSize&&S.setSize(y,M)}},this.setEffects=function(y){T=y,_=T.length>0&&T[0].isRenderPass===!0;let M=a.width,b=a.height;T.length>0&&o===null&&(o=new Tn(M,b,{type:ai,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(M,b,{type:ai,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&T.some(L=>L.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Hi(M,b),r===!0&&(c.format=ji,c.type=$s)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let L=0;L<T.length;L++){let R=T[L];R.setSize&&R.setSize(M,b),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(y,M){if(m||y.toneMapping===vi&&T.length===0)return!1;if(v=M,M!==null){let b=M.width,S=M.height;(a.width!==b||a.height!==S)&&this.setSize(b,S)}return _===!1&&y.setRenderTarget(a),p=y.toneMapping,y.toneMapping=vi,!0},this.hasRenderPass=function(){return _},this.end=function(y,M){y.toneMapping=p,m=!0;let b=a,S=o;for(let L=0;L<T.length;L++){let R=T[L];R.enabled!==!1&&(R.render(y,S,b,M),R.needsSwap!==!1&&(b=S,S=S===o?l:o))}if(g!==y.outputColorSpace||x!==y.toneMapping){g=y.outputColorSpace,x=y.toneMapping,d.defines={},Ze.getTransfer(g)===mt&&(d.defines.SRGB_TRANSFER="");let L=Ev[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,y.setRenderTarget(v),y.render(f,u),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Dm=new jt,Nm=new Hi(1,1),Fm=new Ua(1),Om=new ps,Um=new Ml,km=new Oa,fm=[],dm=[],pm=new Float32Array(16),mm=new Float32Array(9),gm=new Float32Array(4);function Qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=fm[s];if(r===void 0&&(r=new Float32Array(s),fm[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pc(i,e){let t=dm[e];t===void 0&&(t=new Int32Array(e),dm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function Lv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,n))return;gm.set(n),i.uniformMatrix2fv(this.addr,!1,gm),Yt(t,n)}}function Dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,n))return;mm.set(n),i.uniformMatrix3fv(this.addr,!1,mm),Yt(t,n)}}function Nv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Kt(t,n))return;pm.set(n),i.uniformMatrix4fv(this.addr,!1,pm),Yt(t,n)}}function Fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function Bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function Ic(i){return i.version===0&&(i.compareFunction=Mu,i.needsUpdate=!0),i}function Vv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ic(Nm):r=Dm,t.setTexture2D(e||r,s)}function Wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Um,s)}function qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ic(Fm):r=km,t.setTextureCube(e||r,s)}function Xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Om,s)}function jv(i){switch(i){case 5126:return Rv;case 35664:return Cv;case 35665:return Pv;case 35666:return Iv;case 35674:return Lv;case 35675:return Dv;case 35676:return Nv;case 5124:case 35670:return Fv;case 35667:case 35671:return Ov;case 35668:case 35672:return Uv;case 35669:case 35673:return kv;case 5125:return Bv;case 36294:return zv;case 36295:return Hv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Xv}}function Kv(i,e){i.uniform1fv(this.addr,e)}function Yv(i,e){let t=Qr(e,this.size,2);i.uniform2fv(this.addr,t)}function Jv(i,e){let t=Qr(e,this.size,3);i.uniform3fv(this.addr,t)}function Zv(i,e){let t=Qr(e,this.size,4);i.uniform4fv(this.addr,t)}function $v(i,e){let t=Qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qv(i,e){let t=Qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ey(i,e){let t=Qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ty(i,e){i.uniform1iv(this.addr,e)}function ny(i,e){i.uniform2iv(this.addr,e)}function iy(i,e){i.uniform3iv(this.addr,e)}function sy(i,e){i.uniform4iv(this.addr,e)}function ry(i,e){i.uniform1uiv(this.addr,e)}function ay(i,e){i.uniform2uiv(this.addr,e)}function oy(i,e){i.uniform3uiv(this.addr,e)}function ly(i,e){i.uniform4uiv(this.addr,e)}function cy(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ic(Nm):a=Dm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function hy(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Um,r[a])}function uy(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ic(Fm):a=km;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function fy(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Om,r[a])}function dy(i){switch(i){case 5126:return Kv;case 35664:return Yv;case 35665:return Jv;case 35666:return Zv;case 35674:return $v;case 35675:return Qv;case 35676:return ey;case 5124:case 35670:return ty;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return ay;case 36295:return oy;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return fy}}var Ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jv(t.type)}},Uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dy(t.type)}},ku=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Nu=/(\w+)(\])?(\[|\.)?/g;function xm(i,e){i.seq.push(e),i.map[e.id]=e}function py(i,e,t){let n=i.name,s=n.length;for(Nu.lastIndex=0;;){let r=Nu.exec(n),a=Nu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xm(t,c===void 0?new Ou(o,i,e):new Uu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new ku(o),xm(t,d)),t=d}}}var $r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);py(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function bm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var my=37297,gy=0;function xy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var vm=new Ve;function by(i){Ze._getMatrix(vm,Ze.workingColorSpace,i);let e=`mat3( ${vm.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case Ea:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ym(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+xy(i.getShaderSource(e),o)}else return r}function vy(i,e){let t=by(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yy={[ru]:"Linear",[au]:"Reinhard",[ou]:"Cineon",[lu]:"ACESFilmic",[hu]:"AgX",[uu]:"Neutral",[cu]:"Custom"};function _y(i,e){let t=yy[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ac=new I;function My(){Ze.getLuminanceCoefficients(Ac);let i=Ac.x.toFixed(4),e=Ac.y.toFixed(4),t=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Ty(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ro(i){return i!==""}function _m(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bu(i){return i.replace(Ey,Ay)}function Ay(i,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bu(t)}var Ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sm(i){return i.replace(Ry,Cy)}function Cy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tm(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Py={[Ja]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function Iy(i){return Py[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ly={[jr]:"ENVMAP_MODE_REFRACTION"};function Dy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ly[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ny={[su]:"ENVMAP_BLENDING_MULTIPLY",[Hp]:"ENVMAP_BLENDING_MIX",[Gp]:"ENVMAP_BLENDING_ADD"};function Fy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ny[i.combine]||"ENVMAP_BLENDING_NONE"}function Oy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Iy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Dy(t),d=Fy(t),f=Sy(t),u=Ty(r),g=s.createProgram(),x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ro).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ro).join(`
`),m.length>0&&(m+=`
`)):(x=[Tm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),m=[Tm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?Je.tonemapping_pars_fragment:"",t.toneMapping!==vi?_y("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,vy("linearToOutputTexel",t.outputColorSpace),My(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),a=Bu(a),a=_m(a,t),a=Mm(a,t),o=Bu(o),o=_m(o,t),o=Mm(o,t),a=Sm(a),o=Sm(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+x+a,T=p+m+o,_=bm(s,s.VERTEX_SHADER,v),y=bm(s,s.FRAGMENT_SHADER,T);s.attachShader(g,_),s.attachShader(g,y),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(_)||"",F=s.getShaderInfoLog(y)||"",C=P.trim(),k=U.trim(),B=F.trim(),W=!0,V=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,y);else{let D=ym(s,_,"vertex"),G=ym(s,y,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+D+`
`+G)}else C!==""?Ie("WebGLProgram: Program Info Log:",C):(k===""||B==="")&&(V=!1);V&&(R.diagnostics={runnable:W,programLog:C,vertexShader:{log:k,prefix:x},fragmentShader:{log:B,prefix:m}})}s.deleteShader(_),s.deleteShader(y),b=new $r(s,g),S=wy(s,g)}let b;this.getUniforms=function(){return b===void 0&&M(this),b};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,my)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gy++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=y,this}var Uy=0,zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hu(e),t.set(e,n)),n}},Hu=class{constructor(e){this.id=Uy++,this.code=e,this.usedTimes=0}};function ky(i){return i===Ms||i===to||i===no}function By(i,e,t,n,s,r){let a=new Nr,o=new zu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,S,L,R,P,U){let F=R.fog,C=P.geometry,k=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?R.environment:null,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,W=e.get(b.envMap||k,B),V=f[b.type],D=n.precision;b.precision!==null&&(D=n.getMaxPrecision(b.precision),D!==b.precision&&Ie("WebGLProgram.getParameters:",b.precision,"not supported, using",D,"instead."));let G=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Z=G!==void 0?G.length:0,Q=0;C.morphAttributes.position!==void 0&&(Q=1),C.morphAttributes.normal!==void 0&&(Q=2),C.morphAttributes.color!==void 0&&(Q=3);let K,z,ee,oe;if(V){let ve=Mi[V];K=ve.vertexShader,z=ve.fragmentShader}else{K=b.vertexShader,z=b.fragmentShader;let ve=o.getVertexShaderStage(b),bt=o.getFragmentShaderStage(b);o.update(b,ve,bt),ee=ve.id,oe=bt.id}let ce=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),Re=P.isInstancedMesh===!0,et=P.isBatchedMesh===!0,Me=!!b.map,He=!!b.matcap,Ke=!!W,Ge=Ke&&W.isPMREMTexture===!0,an=!!b.aoMap,Vt=!!b.lightMap,Cn=!!b.bumpMap&&b.wireframe===!1,At=!!b.normalMap,ui=!!b.displacementMap,Jt=!!b.emissiveMap,qn=!!b.metalnessMap,Xn=!!b.roughnessMap,jn=b.anisotropy>0,H=b.clearcoat>0,Kn=b.diffuseRoughness>0,Tt=b.dispersion>0,wt=b.retroreflectivity>0,be=b.iridescence>0,Wt=b.sheen>0,ke=b.transmission>0,qe=jn&&!!b.anisotropyMap,A=H&&!!b.clearcoatMap,w=H&&!!b.clearcoatNormalMap,X=H&&!!b.clearcoatRoughnessMap,re=Kn&&!!b.diffuseRoughnessMap,ie=be&&!!b.iridescenceMap,he=be&&!!b.iridescenceThicknessMap,me=Wt&&!!b.sheenColorMap,$=Wt&&!!b.sheenRoughnessMap,te=!!b.specularMap,fe=!!b.specularColorMap,N=!!b.specularIntensityMap,ne=ke&&!!b.transmissionMap,J=ke&&!!b.thicknessMap,de=!!b.gradientMap,le=!!b.alphaMap,ue=b.alphaTest>0,Le=!!b.alphaHash,Ye=!!b.extensions,ae=vi;b.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(ae=i.toneMapping);let Fe=Ge?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,je={shaderID:V,shaderType:b.type,shaderName:b.name,vertexShader:K,fragmentShader:z,defines:b.defines,customVertexShaderID:ee,customFragmentShaderID:oe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:D,batching:et,batchingColor:et&&P._colorsTexture!==null,instancing:Re,instancingColor:Re&&P.instanceColor!==null,instancingMorph:Re&&P.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Me,matcap:He,envMap:Ke,envMapMode:Ke&&W.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?Fe.length-1:null,envMapSize:Ge?Fe[0].width:null,aoMap:an,lightMap:Vt,bumpMap:Cn,normalMap:At,displacementMap:ui,emissiveMap:Jt,normalMapObjectSpace:At&&b.normalMapType===Xp,normalMapTangentSpace:At&&b.normalMapType===Tc,packedNormalMap:At&&b.normalMapType===Tc&&ky(b.normalMap.format),metalnessMap:qn,roughnessMap:Xn,anisotropy:jn,anisotropyMap:qe,clearcoat:H,clearcoatMap:A,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:Kn,diffuseRoughnessMap:re,dispersion:Tt,retroreflection:wt,iridescence:be,iridescenceMap:ie,iridescenceThicknessMap:he,sheen:Wt,sheenColorMap:me,sheenRoughnessMap:$,specularMap:te,specularColorMap:fe,specularIntensityMap:N,transmission:ke,transmissionMap:ne,thicknessMap:J,gradientMap:de,opaque:b.transparent===!1&&b.blending===Xr&&b.alphaToCoverage===!1,alphaMap:le,alphaTest:ue,alphaHash:Le,combine:b.combine,mapUv:Me&&u(b.map.channel),aoMapUv:an&&u(b.aoMap.channel),lightMapUv:Vt&&u(b.lightMap.channel),bumpMapUv:Cn&&u(b.bumpMap.channel),normalMapUv:At&&u(b.normalMap.channel),displacementMapUv:ui&&u(b.displacementMap.channel),emissiveMapUv:Jt&&u(b.emissiveMap.channel),metalnessMapUv:qn&&u(b.metalnessMap.channel),roughnessMapUv:Xn&&u(b.roughnessMap.channel),anisotropyMapUv:qe&&u(b.anisotropyMap.channel),clearcoatMapUv:A&&u(b.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&u(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&u(b.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&u(b.iridescenceMap.channel),iridescenceThicknessMapUv:he&&u(b.iridescenceThicknessMap.channel),sheenColorMapUv:me&&u(b.sheenColorMap.channel),sheenRoughnessMapUv:$&&u(b.sheenRoughnessMap.channel),specularMapUv:te&&u(b.specularMap.channel),specularColorMapUv:fe&&u(b.specularColorMap.channel),specularIntensityMapUv:N&&u(b.specularIntensityMap.channel),transmissionMapUv:ne&&u(b.transmissionMap.channel),thicknessMapUv:J&&u(b.thicknessMap.channel),alphaMapUv:le&&u(b.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(At||jn),vertexNormals:!!C.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!C.attributes.uv&&(Me||le),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||C.attributes.normal===void 0&&At===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:se,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:Q,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:Me&&b.map.isVideoTexture===!0&&Ze.getTransfer(b.map.colorSpace)===mt,decodeVideoTextureEmissive:Jt&&b.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(b.emissiveMap.colorSpace)===mt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===gt,flipSided:b.side===cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ye&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&b.extensions.multiDraw===!0||et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function x(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(m(S,b),p(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function m(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function p(b,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let S=f[b.type],L;if(S){let R=Mi[S];L=rm.clone(R.uniforms)}else L=b.uniforms;return L}function T(b,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new Oy(i,S,b,s),c.push(L),h.set(S,L)),L}function _(b){if(--b.usedTimes===0){let S=c.indexOf(b);c[S]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function y(b){o.remove(b)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:T,releaseProgram:_,releaseShaderCache:y,programs:c,dispose:M}}function zy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Hy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function wm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Em(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,g,x,m,p){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:u,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:p},i[e]=v):(v.id=f.id,v.object=f,v.geometry=u,v.material=g,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=m,v.group=p),e++,v}function l(f,u,g,x,m,p,v){v.reversedDepth===!0&&(m=-m);let T=o(f,u,g,x,m,p);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(f,u,g,x,m,p){let v=o(f,u,g,x,m,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,u){t.length>1&&t.sort(f||Hy),n.length>1&&n.sort(u||wm),s.length>1&&s.sort(u||wm)}function d(){for(let f=e,u=i.length;f<u;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Gy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Em,i.set(n,[a])):s>=r.length?(a=new Em,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Vy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ue};break;case"SpotLight":t={position:new I,direction:new I,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function Wy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var qy=0;function Xy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function jy(i){let e=new Vy,t=Wy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new Oe,a=new Oe;function o(c){let h=0,d=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,v=0,T=0,_=0,y=0,M=0,b=0,S=0,L=0,R=0;c.sort(Xy);for(let U=0,F=c.length;U<F;U++){let C=c[U],k=C.color,B=C.intensity,W=C.distance,V=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ms?V=C.shadow.map.texture:V=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=k.r*B,d+=k.g*B,f+=k.b*B;else if(C.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(C.sh.coefficients[D],B);R++}else if(C.isSunLight){let D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,Z=t.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[g]=Z,n.sunShadowMap[g]=V;let Q=G.getViewportCount();for(let K=0;K<Q;K++)n.sunShadowMatrix[x+K]=G.getMatrix(K),n.sunShadowCascade[x+K]=G._cascadeData[K];x+=Q,g++}n.sun[u]=D,u++}else if(C.isDirectionalLight){let D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,Z=t.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=C.shadow.matrix,y++}n.directional[m]=D,m++}else if(C.isSpotLight){let D=e.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(k).multiplyScalar(B),D.distance=W,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,n.spot[v]=D;let G=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,G.updateMatrices(C),C.castShadow&&L++),n.spotLightMatrix[v]=G.matrix,C.castShadow){let Z=t.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,n.spotShadow[v]=Z,n.spotShadowMap[v]=V,b++}v++}else if(C.isRectAreaLight){let D=e.get(C);D.color.copy(k).multiplyScalar(B),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),n.rectArea[T]=D,T++}else if(C.isPointLight){let D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){let G=C.shadow,Z=t.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,Z.shadowCameraNear=G.camera.near,Z.shadowCameraFar=G.camera.far,n.pointShadow[p]=Z,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=C.shadow.matrix,M++}n.point[p]=D,p++}else if(C.isHemisphereLight){let D=e.get(C);D.skyColor.copy(C.color).multiplyScalar(B),D.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[_]=D,_++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let P=n.hash;(P.sunLength!==u||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==T||P.hemiLength!==_||P.numSunShadows!==g||P.numDirectionalShadows!==y||P.numPointShadows!==M||P.numSpotShadows!==b||P.numSpotMaps!==S||P.numLightProbes!==R)&&(n.sun.length=u,n.directional.length=m,n.spot.length=v,n.rectArea.length=T,n.point.length=p,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=R,P.sunLength=u,P.directionalLength=m,P.pointLength=p,P.spotLength=v,P.rectAreaLength=T,P.hemiLength=_,P.numSunShadows=g,P.numDirectionalShadows=y,P.numPointShadows=M,P.numSpotShadows=b,P.numSpotMaps=S,P.numLightProbes=R,n.version=qy++)}function l(c,h){let d=0,f=0,u=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let _=c[v];if(_.isSunLight){let y=n.sun[d];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(p),d++}else if(_.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),f++}else if(_.isSpotLight){let y=n.spot[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),u++}else if(_.isHemisphereLight){let y=n.hemi[m];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Am(i){let e=new jy(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ky(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Am(i),e.set(s,[o])):r>=a.length?(o=new Am(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Zy=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],$y=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Rm=new Oe,so=new I,Fu=new I;function Qy(i,e,t){let n=new vs,s=new Pe,r=new Pe,a=new st,o=new Rl,l=new Cl,c={},h=t.maxTextureSize,d={[bi]:cn,[cn]:bi,[gt]:gt},f=new rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:Yy,fragmentShader:Jy}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new St;g.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ut(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ja;let p=this.type;this.render=function(M,b,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Mp&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ja);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(js),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let F=p!==this.type;F&&b.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(k=>k.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,k=M.length;C<k;C++){let B=M[C],W=B.shadow;if(W===void 0){Ie("WebGLShadowMap:",B,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let V=W.getFrameExtents();s.multiply(V),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,W.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=D,W.map===null||F===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===qr){if(B.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Tn(s.x,s.y,{format:Ms,type:ai,minFilter:It,magFilter:It,generateMipmaps:!1}),W.map.texture.name=B.name+".shadowMap",W.map.depthTexture=new Hi(s.x,s.y,kn),W.map.depthTexture.name=B.name+".shadowMapDepth",W.map.depthTexture.format=ki,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Dt,W.map.depthTexture.magFilter=Dt}else B.isPointLight?(W.map=new ao(s.x),W.map.depthTexture=new Ua(s.x,ri)):(W.map=new Tn(s.x,s.y),W.map.depthTexture=new Hi(s.x,s.y,ri)),W.map.depthTexture.name=B.name+".shadowMap",W.map.depthTexture.format=ki,this.type===Ja?(W.map.depthTexture.compareFunction=D?_u:yu,W.map.depthTexture.minFilter=It,W.map.depthTexture.magFilter=It):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Dt,W.map.depthTexture.magFilter=Dt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let G=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();B.isPointLight!==!0&&W.updateMatrices(B,S);let Z=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let Q=0;Q<G;Q++){let K=W.getCamera(Q);if(B.isPointLight){let z=W.camera,ee=W.matrix,oe=B.distance||z.far;oe!==z.far&&(z.far=oe,z.updateProjectionMatrix()),so.setFromMatrixPosition(B.matrixWorld),z.position.copy(so),Fu.copy(z.position),Fu.add(Zy[Q]),z.up.copy($y[Q]),z.lookAt(Fu),z.updateMatrixWorld(),ee.makeTranslation(-so.x,-so.y,-so.z),Rm.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Rm,z.coordinateSystem,z.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(W.map),i.clear());let z=W.getViewport(Q);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),U.viewport(a)}n=W.getFrustum(Q),_(b,S,K,B,Z,this.type)}W.isPointLightShadow!==!0&&this.type===qr&&v(W,S),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(L,R,P)};function v(M,b){let S=e.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new Tn(s.x,s.y,{format:Ms,type:ai}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(b,null,S,f,x,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(b,null,S,u,x,null)}function T(M,b,S,L){let R=null,P=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)R=P;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let U=R.uuid,F=b.uuid,C=c[U];C===void 0&&(C={},c[U]=C);let k=C[F];k===void 0&&(k=R.clone(),C[F]=k,b.addEventListener("dispose",y)),R=k}if(R.visible=b.visible,R.wireframe=b.wireframe,L===qr?R.side=b.shadowSide!==null?b.shadowSide:b.side:R.side=b.shadowSide!==null?b.shadowSide:d[b.side],R.alphaMap=b.alphaMap,R.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,R.map=b.map,R.clipShadows=b.clipShadows,R.clippingPlanes=b.clippingPlanes,R.clipIntersection=b.clipIntersection,R.displacementMap=b.displacementMap,R.displacementScale=b.displacementScale,R.displacementBias=b.displacementBias,R.wireframeLinewidth=b.wireframeLinewidth,R.linewidth=b.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=S}return R}function _(M,b,S,L,R,P){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===qr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let C=e.update(M),k=M.material;if(Array.isArray(k)){let B=C.groups;for(let W=0,V=B.length;W<V;W++){let D=B[W],G=k[D.materialIndex];if(G&&G.visible){let Z=T(M,G,L,P);M.onBeforeShadow(i,M,b,S,C,Z,D),i.renderBufferDirect(S,null,C,Z,M,D),M.onAfterShadow(i,M,b,S,C,Z,D)}}}else if(k.visible){let B=T(M,k,L,P);M.onBeforeShadow(i,M,b,S,C,B,null),i.renderBufferDirect(S,null,C,B,M,null),M.onAfterShadow(i,M,b,S,C,B,null)}}let F=M.children;for(let C=0,k=F.length;C<k;C++)_(F[C],b,S,L,R,P)}function y(M){M.target.removeEventListener("dispose",y);for(let S in c){let L=c[S],R=M.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function e_(i,e){function t(){let N=!1,ne=new st,J=null,de=new st(0,0,0,0);return{setMask:function(le){J!==le&&!N&&(i.colorMask(le,le,le,le),J=le)},setLocked:function(le){N=le},setClear:function(le,ue,Le,Ye,ae){ae===!0&&(le*=Ye,ue*=Ye,Le*=Ye),ne.set(le,ue,Le,Ye),de.equals(ne)===!1&&(i.clearColor(le,ue,Le,Ye),de.copy(ne))},reset:function(){N=!1,J=null,de.set(-1,0,0,0)}}}function n(){let N=!1,ne=!1,J=null,de=null,le=null;return{setReversed:function(ue){if(ne!==ue){let Le=e.get("EXT_clip_control");ue?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ne=ue;let Ye=le;le=null,this.setClear(Ye)}},getReversed:function(){return ne},setTest:function(ue){ue?se(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(ue){J!==ue&&!N&&(i.depthMask(ue),J=ue)},setFunc:function(ue){if(ne&&(ue=nm[ue]),de!==ue){switch(ue){case dl:i.depthFunc(i.NEVER);break;case pl:i.depthFunc(i.ALWAYS);break;case ml:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case gl:i.depthFunc(i.EQUAL);break;case xl:i.depthFunc(i.GEQUAL);break;case bl:i.depthFunc(i.GREATER);break;case vl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=ue}},setLocked:function(ue){N=ue},setClear:function(ue){le!==ue&&(le=ue,ne&&(ue=1-ue),i.clearDepth(ue))},reset:function(){N=!1,J=null,de=null,le=null,ne=!1}}}function s(){let N=!1,ne=null,J=null,de=null,le=null,ue=null,Le=null,Ye=null,ae=null;return{setTest:function(Fe){N||(Fe?se(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(Fe){ne!==Fe&&!N&&(i.stencilMask(Fe),ne=Fe)},setFunc:function(Fe,je,ve){(J!==Fe||de!==je||le!==ve)&&(i.stencilFunc(Fe,je,ve),J=Fe,de=je,le=ve)},setOp:function(Fe,je,ve){(ue!==Fe||Le!==je||Ye!==ve)&&(i.stencilOp(Fe,je,ve),ue=Fe,Le=je,Ye=ve)},setLocked:function(Fe){N=Fe},setClear:function(Fe){ae!==Fe&&(i.clearStencil(Fe),ae=Fe)},reset:function(){N=!1,ne=null,J=null,de=null,le=null,ue=null,Le=null,Ye=null,ae=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,g=[],x=null,m=!1,p=null,v=null,T=null,_=null,y=null,M=null,b=null,S=new Ue(0,0,0),L=0,R=!1,P=null,U=null,F=null,C=null,k=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,V=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(D)[1]),W=V>=1):D.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),W=V>=2);let G=null,Z={},Q=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),z=new st().fromArray(Q),ee=new st().fromArray(K);function oe(N,ne,J,de){let le=new Uint8Array(4),ue=i.createTexture();i.bindTexture(N,ue),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<J;Le++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(ne+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return ue}let ce={};ce[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(i.DEPTH_TEST),a.setFunc(Rr),Cn(!1),At(Qh),se(i.CULL_FACE),an(js);function se(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Re(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function et(N,ne){return f[N]!==ne?(i.bindFramebuffer(N,ne),f[N]=ne,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ne),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function Me(N,ne){let J=g,de=!1;if(N){J=u.get(ne),J===void 0&&(J=[],u.set(ne,J));let le=N.textures;if(J.length!==le.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Le=le.length;ue<Le;ue++)J[ue]=i.COLOR_ATTACHMENT0+ue;J.length=le.length,de=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,de=!0);de&&i.drawBuffers(J)}function He(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let Ke={[Ys]:i.FUNC_ADD,[Tp]:i.FUNC_SUBTRACT,[wp]:i.FUNC_REVERSE_SUBTRACT};Ke[Ep]=i.MIN,Ke[Ap]=i.MAX;let Ge={[Rp]:i.ZERO,[Cp]:i.ONE,[Pp]:i.SRC_COLOR,[nu]:i.SRC_ALPHA,[Op]:i.SRC_ALPHA_SATURATE,[Np]:i.DST_COLOR,[Lp]:i.DST_ALPHA,[Ip]:i.ONE_MINUS_SRC_COLOR,[iu]:i.ONE_MINUS_SRC_ALPHA,[Fp]:i.ONE_MINUS_DST_COLOR,[Dp]:i.ONE_MINUS_DST_ALPHA,[Up]:i.CONSTANT_COLOR,[kp]:i.ONE_MINUS_CONSTANT_COLOR,[Bp]:i.CONSTANT_ALPHA,[zp]:i.ONE_MINUS_CONSTANT_ALPHA};function an(N,ne,J,de,le,ue,Le,Ye,ae,Fe){if(N===js){m===!0&&(Re(i.BLEND),m=!1);return}if(m===!1&&(se(i.BLEND),m=!0),N!==Sp){if(N!==p||Fe!==R){if((v!==Ys||y!==Ys)&&(i.blendEquation(i.FUNC_ADD),v=Ys,y=Ys),Fe)switch(N){case Xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ks:i.blendFunc(i.ONE,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Be("WebGLState: Invalid blending: ",N);break}else switch(N){case Xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eu:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tu:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",N);break}T=null,_=null,M=null,b=null,S.set(0,0,0),L=0,p=N,R=Fe}return}le=le||ne,ue=ue||J,Le=Le||de,(ne!==v||le!==y)&&(i.blendEquationSeparate(Ke[ne],Ke[le]),v=ne,y=le),(J!==T||de!==_||ue!==M||Le!==b)&&(i.blendFuncSeparate(Ge[J],Ge[de],Ge[ue],Ge[Le]),T=J,_=de,M=ue,b=Le),(Ye.equals(S)===!1||ae!==L)&&(i.blendColor(Ye.r,Ye.g,Ye.b,ae),S.copy(Ye),L=ae),p=N,R=!1}function Vt(N,ne){N.side===gt?Re(i.CULL_FACE):se(i.CULL_FACE);let J=N.side===cn;ne&&(J=!J),Cn(J),N.blending===Xr&&N.transparent===!1?an(js):an(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let de=N.stencilWrite;o.setTest(de),de&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Jt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Cn(N){P!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),P=N)}function At(N){N!==yp?(se(i.CULL_FACE),N!==U&&(N===Qh?i.cullFace(i.BACK):N===_p?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),U=N}function ui(N){N!==F&&(W&&i.lineWidth(N),F=N)}function Jt(N,ne,J){N?(se(i.POLYGON_OFFSET_FILL),(C!==ne||k!==J)&&(C=ne,k=J,a.getReversed()&&(ne=-ne,J=-J),i.polygonOffset(ne,J))):Re(i.POLYGON_OFFSET_FILL)}function qn(N){N?se(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function Xn(N){N===void 0&&(N=i.TEXTURE0+B-1),G!==N&&(i.activeTexture(N),G=N)}function jn(N,ne,J){J===void 0&&(G===null?J=i.TEXTURE0+B-1:J=G);let de=Z[J];de===void 0&&(de={type:void 0,texture:void 0},Z[J]=de),(de.type!==N||de.texture!==ne)&&(G!==J&&(i.activeTexture(J),G=J),i.bindTexture(N,ne||ce[N]),de.type=N,de.texture=ne)}function H(){let N=Z[G];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Kn(){try{i.compressedTexImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function Tt(){try{i.compressedTexImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function wt(){try{i.texSubImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function be(){try{i.texSubImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function Wt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function qe(){try{i.texStorage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function A(){try{i.texStorage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function w(){try{i.texImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function X(){try{i.texImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function re(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function ie(N,ne){d[N]!==ne&&(i.pixelStorei(N,ne),d[N]=ne)}function he(N){z.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),z.copy(N))}function me(N){ee.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ee.copy(N))}function $(N,ne){let J=c.get(ne);J===void 0&&(J=new WeakMap,c.set(ne,J));let de=J.get(N);de===void 0&&(de=i.getUniformBlockIndex(ne,N.name),i.uniformBlockBinding(ne,de,de),J.set(N,de))}function te(N,ne,J){let le=c.get(ne).get(N);l[le]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,J),l[le]=J)}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},G=null,Z={},f={},l={},u=new WeakMap,g=[],x=null,m=!1,p=null,v=null,T=null,_=null,y=null,M=null,b=null,S=new Ue(0,0,0),L=0,R=!1,P=null,U=null,F=null,C=null,k=null,z.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:Re,bindFramebuffer:et,drawBuffers:Me,useProgram:He,setBlending:an,setMaterial:Vt,setFlipSided:Cn,setCullFace:At,setLineWidth:ui,setPolygonOffset:Jt,setScissorTest:qn,activeTexture:Xn,bindTexture:jn,unbindTexture:H,compressedTexImage2D:Kn,compressedTexImage3D:Tt,texImage2D:w,texImage3D:X,pixelStorei:ie,getParameter:re,updateUBOMapping:$,uniformBlockBinding:te,texStorage2D:qe,texStorage3D:A,texSubImage2D:wt,texSubImage3D:be,compressedTexSubImage2D:Wt,compressedTexSubImage3D:ke,scissor:he,viewport:me,reset:fe}}function t_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,h=new WeakMap,d=new Set,f,u=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,w){return m?new OffscreenCanvas(A,w):Ir("canvas")}function v(A,w,X){let re=1,ie=qe(A);if((ie.width>X||ie.height>X)&&(re=X/Math.max(ie.width,ie.height)),re<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let he=Math.floor(re*ie.width),me=Math.floor(re*ie.height);f===void 0&&(f=p(he,me));let $=w?p(he,me):f;return $.width=he,$.height=me,$.getContext("2d").drawImage(A,0,0,he,me),Ie("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+he+"x"+me+")."),$}else return"data"in A&&Ie("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function T(A){return A.generateMipmaps}function _(A){i.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,w,X,re,ie,he=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let me;re&&(me=e.get("EXT_texture_norm16"),me||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=w;if(w===i.RED&&(X===i.FLOAT&&($=i.R32F),X===i.HALF_FLOAT&&($=i.R16F),X===i.UNSIGNED_BYTE&&($=i.R8),X===i.UNSIGNED_SHORT&&me&&($=me.R16_EXT),X===i.SHORT&&me&&($=me.R16_SNORM_EXT)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&($=i.R8UI),X===i.UNSIGNED_SHORT&&($=i.R16UI),X===i.UNSIGNED_INT&&($=i.R32UI),X===i.BYTE&&($=i.R8I),X===i.SHORT&&($=i.R16I),X===i.INT&&($=i.R32I)),w===i.RG&&(X===i.FLOAT&&($=i.RG32F),X===i.HALF_FLOAT&&($=i.RG16F),X===i.UNSIGNED_BYTE&&($=i.RG8),X===i.UNSIGNED_SHORT&&me&&($=me.RG16_EXT),X===i.SHORT&&me&&($=me.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&($=i.RG8UI),X===i.UNSIGNED_SHORT&&($=i.RG16UI),X===i.UNSIGNED_INT&&($=i.RG32UI),X===i.BYTE&&($=i.RG8I),X===i.SHORT&&($=i.RG16I),X===i.INT&&($=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&($=i.RGB8UI),X===i.UNSIGNED_SHORT&&($=i.RGB16UI),X===i.UNSIGNED_INT&&($=i.RGB32UI),X===i.BYTE&&($=i.RGB8I),X===i.SHORT&&($=i.RGB16I),X===i.INT&&($=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&($=i.RGBA8UI),X===i.UNSIGNED_SHORT&&($=i.RGBA16UI),X===i.UNSIGNED_INT&&($=i.RGBA32UI),X===i.BYTE&&($=i.RGBA8I),X===i.SHORT&&($=i.RGBA16I),X===i.INT&&($=i.RGBA32I)),w===i.RGB&&(X===i.UNSIGNED_SHORT&&me&&($=me.RGB16_EXT),X===i.SHORT&&me&&($=me.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),w===i.RGBA){let te=he?Ea:Ze.getTransfer(ie);X===i.FLOAT&&($=i.RGBA32F),X===i.HALF_FLOAT&&($=i.RGBA16F),X===i.UNSIGNED_BYTE&&($=te===mt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&me&&($=me.RGBA16_EXT),X===i.SHORT&&me&&($=me.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function b(A,w){let X;return A?w===null||w===ri||w===$s?X=i.DEPTH24_STENCIL8:w===kn?X=i.DEPTH32F_STENCIL8:w===Yr&&(X=i.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ri||w===$s?X=i.DEPTH_COMPONENT24:w===kn?X=i.DEPTH_COMPONENT32F:w===Yr&&(X=i.DEPTH_COMPONENT16),X}function S(A,w){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==Dt&&A.minFilter!==It?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function L(A){let w=new WeakRef(A);n.get(A).__ref=w,g.add(w),x.register(A,w,w)}function R(A){let w=n.get(A).__ref;w!==void 0&&(g.delete(w),x.unregister(w))}function P(A){F(A.target)}function U(A){C(A.target)}function F(A){A.removeEventListener("dispose",P),R(A),B(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function C(A){A.removeEventListener("dispose",U),R(A),V(A)}function k(){for(let A of g){let w=A.deref();w!==void 0&&(w.isRenderTarget===!0?C(w):F(w))}g.clear(),d.clear()}function B(A){let w=n.get(A);if(w.__webglInit===void 0)return;let X=A.source,re=u.get(X);if(re){let ie=re[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&W(A),Object.keys(re).length===0&&u.delete(X)}n.remove(A)}function W(A){let w=n.get(A);i.deleteTexture(w.__webglTexture);let X=A.source,re=u.get(X);delete re[w.__cacheKey],a.memory.textures--}function V(A){let w=n.get(A);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=A.depthTexture;if(X&&X.renderTarget===A&&F(X),A.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let he=0;he<w.__webglFramebuffer[ie].length;he++)i.deleteFramebuffer(w.__webglFramebuffer[ie][he]);else i.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)i.deleteFramebuffer(w.__webglFramebuffer[ie]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let re=A.textures;for(let ie=0,he=re.length;ie<he;ie++){let me=n.get(re[ie]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(re[ie])}n.remove(A)}let D=0;function G(){D=0}function Z(){return D}function Q(A){D=A}function K(){let A=D;return A>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function z(A){let w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.mipmapsAutoUpdate),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function ee(A,w){let X=n.get(A);if(A.isVideoTexture&&Wt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&X.__version!==A.version){let re=A.image;if(re===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(X,A,w);return}}else A.isExternalTexture&&(X.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function oe(A,w){let X=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){Vt(X,A,w);return}else A.isExternalTexture&&(X.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function ce(A,w){let X=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){Vt(X,A,w);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function se(A,w){let X=n.get(A);if(A.version>0&&X.__version!==A.version){Cn(X,A,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}let Re={[Un]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[Cr]:i.MIRRORED_REPEAT},et={[Dt]:i.NEAREST,[zl]:i.NEAREST_MIPMAP_NEAREST,[Zs]:i.NEAREST_MIPMAP_LINEAR,[It]:i.LINEAR,[Kr]:i.LINEAR_MIPMAP_NEAREST,[Rn]:i.LINEAR_MIPMAP_LINEAR},Me={[Kp]:i.NEVER,[Mu]:i.ALWAYS,[Yp]:i.LESS,[yu]:i.LEQUAL,[Jp]:i.EQUAL,[_u]:i.GEQUAL,[Zp]:i.GREATER,[$p]:i.NOTEQUAL};function He(A,w){if(w.type===kn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===It||w.magFilter===Kr||w.magFilter===Zs||w.magFilter===Rn||w.minFilter===It||w.minFilter===Kr||w.minFilter===Zs||w.minFilter===Rn)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Re[w.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Re[w.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Re[w.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,et[w.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,et[w.minFilter]),w.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Me[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Dt||w.minFilter!==Zs&&w.minFilter!==Rn||w.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ke(A,w){let X=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",P),L(w));let re=w.source,ie=u.get(re);ie===void 0&&(ie={},u.set(re,ie));let he=z(w);if(he!==A.__cacheKey){ie[he]===void 0&&(ie[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ie[he].usedTimes++;let me=ie[A.__cacheKey];me!==void 0&&(ie[A.__cacheKey].usedTimes--,me.usedTimes===0&&W(w)),A.__cacheKey=he,A.__webglTexture=ie[he].texture}return X}function Ge(A,w,X){return Math.floor(Math.floor(A/X)/w)}function an(A,w,X,re){let he=A.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,X,re,w.data);else{he.sort((N,ne)=>N.start-ne.start);let me=0;for(let N=1;N<he.length;N++){let ne=he[me],J=he[N],de=ne.start+ne.count,le=Ge(J.start,w.width,4),ue=Ge(ne.start,w.width,4);J.start<=de+1&&le===ue&&Ge(J.start+J.count-1,w.width,4)===le?ne.count=Math.max(ne.count,J.start+J.count-ne.start):(++me,he[me]=J)}he.length=me+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let N=0,ne=he.length;N<ne;N++){let J=he[N],de=Math.floor(J.start/4),le=Math.ceil(J.count/4),ue=de%w.width,Le=Math.floor(de/w.width),Ye=le,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(i.TEXTURE_2D,0,ue,Le,Ye,ae,X,re,w.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function Vt(A,w,X){let re=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(re=i.TEXTURE_3D);let ie=Ke(A,w),he=w.source;t.bindTexture(re,A.__webglTexture,i.TEXTURE0+X);let me=n.get(he);if(he.version!==me.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ae=Ze.getPrimaries(Ze.workingColorSpace),Fe=w.colorSpace===Nt?null:Ze.getPrimaries(w.colorSpace),je=w.colorSpace===Nt||ae===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let te=v(w.image,!1,s.maxTextureSize);te=ke(w,te);let fe=r.convert(w.format,w.colorSpace),N=r.convert(w.type),ne=M(w.internalFormat,fe,N,w.normalized,w.colorSpace,w.isVideoTexture);He(re,w);let J,de=w.mipmaps,le=w.isVideoTexture!==!0,ue=me.__version===void 0||ie===!0,Le=he.dataReady,Ye=S(w,te);if(w.isDepthTexture)ne=b(w.format===ji,w.type),ue&&(le?t.texStorage2D(i.TEXTURE_2D,1,ne,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,ne,te.width,te.height,0,fe,N,null));else if(w.isDataTexture)if(de.length>0){le&&ue&&t.texStorage2D(i.TEXTURE_2D,Ye,ne,de[0].width,de[0].height);for(let ae=0,Fe=de.length;ae<Fe;ae++)J=de[ae],le?Le&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,J.width,J.height,fe,N,J.data):t.texImage2D(i.TEXTURE_2D,ae,ne,J.width,J.height,0,fe,N,J.data);w.generateMipmaps=!1}else le?(ue&&t.texStorage2D(i.TEXTURE_2D,Ye,ne,te.width,te.height),Le&&an(w,te,fe,N)):t.texImage2D(i.TEXTURE_2D,0,ne,te.width,te.height,0,fe,N,te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){le&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,ne,de[0].width,de[0].height,te.depth);for(let ae=0,Fe=de.length;ae<Fe;ae++)if(J=de[ae],w.format!==$n)if(fe!==null)if(le){if(Le)if(w.layerUpdates.size>0){let je=Du(J.width,J.height,w.format,w.type);for(let ve of w.layerUpdates){let bt=J.data.subarray(ve*je/J.data.BYTES_PER_ELEMENT,(ve+1)*je/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,ve,J.width,J.height,1,fe,bt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,J.width,J.height,te.depth,fe,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,ne,J.width,J.height,te.depth,0,J.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,J.width,J.height,te.depth,fe,N,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,ne,J.width,J.height,te.depth,0,fe,N,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{le&&ue&&t.texStorage2D(i.TEXTURE_2D,Ye,ne,de[0].width,de[0].height);for(let ae=0,Fe=de.length;ae<Fe;ae++)J=de[ae],w.format!==$n?fe!==null?le?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,J.width,J.height,fe,J.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,ne,J.width,J.height,0,J.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Le&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,J.width,J.height,fe,N,J.data):t.texImage2D(i.TEXTURE_2D,ae,ne,J.width,J.height,0,fe,N,J.data)}else if(w.isDataArrayTexture)if(le){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,ne,te.width,te.height,te.depth),Le)if(w.layerUpdates.size>0){let ae=Du(te.width,te.height,w.format,w.type);for(let Fe of w.layerUpdates){let je=te.data.subarray(Fe*ae/te.data.BYTES_PER_ELEMENT,(Fe+1)*ae/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,te.width,te.height,1,fe,N,je)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,N,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,te.width,te.height,te.depth,0,fe,N,te.data);else if(w.isData3DTexture)le?(ue&&t.texStorage3D(i.TEXTURE_3D,Ye,ne,te.width,te.height,te.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,N,te.data)):t.texImage3D(i.TEXTURE_3D,0,ne,te.width,te.height,te.depth,0,fe,N,te.data);else if(w.isFramebufferTexture){if(ue)if(le)t.texStorage2D(i.TEXTURE_2D,Ye,ne,te.width,te.height);else{let ae=te.width,Fe=te.height;for(let je=0;je<Ye;je++)t.texImage2D(i.TEXTURE_2D,je,ne,ae,Fe,0,fe,N,null),ae>>=1,Fe>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let ae=i.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),te.parentNode!==ae){ae.appendChild(te),d.add(w),ae.onpaint=Fe=>{let je=Fe.changedElements;for(let ve of d)je.includes(ve.image)&&(ve.needsUpdate=!0)},ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{let je=i.RGBA,ve=i.RGBA,bt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,je,ve,bt,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(le&&ue){let ae=qe(de[0]);t.texStorage2D(i.TEXTURE_2D,Ye,ne,ae.width,ae.height)}for(let ae=0,Fe=de.length;ae<Fe;ae++)J=de[ae],le?Le&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,fe,N,J):t.texImage2D(i.TEXTURE_2D,ae,ne,fe,N,J);w.generateMipmaps=!1}else if(le){if(ue){let ae=qe(te);t.texStorage2D(i.TEXTURE_2D,Ye,ne,ae.width,ae.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,N,te)}else t.texImage2D(i.TEXTURE_2D,0,ne,fe,N,te);T(w)&&w.mipmapsAutoUpdate===!0&&_(re),me.__version=he.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Cn(A,w,X){if(w.image.length!==6)return;let re=Ke(A,w),ie=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+X);let he=n.get(ie);if(ie.version!==he.__version||re===!0){t.activeTexture(i.TEXTURE0+X);let me=Ze.getPrimaries(Ze.workingColorSpace),$=w.colorSpace===Nt?null:Ze.getPrimaries(w.colorSpace),te=w.colorSpace===Nt||me===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let fe=w.isCompressedTexture||w.image[0].isCompressedTexture,N=w.image[0]&&w.image[0].isDataTexture,ne=[];for(let ve=0;ve<6;ve++)!fe&&!N?ne[ve]=v(w.image[ve],!0,s.maxCubemapSize):ne[ve]=N?w.image[ve].image:w.image[ve],ne[ve]=ke(w,ne[ve]);let J=ne[0],de=r.convert(w.format,w.colorSpace),le=r.convert(w.type),ue=M(w.internalFormat,de,le,w.normalized,w.colorSpace),Le=w.isVideoTexture!==!0,Ye=he.__version===void 0||re===!0,ae=ie.dataReady,Fe=S(w,J);He(i.TEXTURE_CUBE_MAP,w);let je;if(w.isDepthTexture){if(ue=b(w.format===ji,w.type),Ye)if(Le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,J.width,J.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ue,J.width,J.height,0,de,le,null)}else if(fe){Le&&Ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,ue,J.width,J.height);for(let ve=0;ve<6;ve++){je=ne[ve].mipmaps;for(let bt=0;bt<je.length;bt++){let Zt=je[bt];w.format!==$n?de!==null?Le?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,bt,0,0,Zt.width,Zt.height,de,Zt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,bt,ue,Zt.width,Zt.height,0,Zt.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,bt,0,0,Zt.width,Zt.height,de,le,Zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,bt,ue,Zt.width,Zt.height,0,de,le,Zt.data)}}}else{if(je=w.mipmaps,Le&&Ye){je.length>0&&Fe++;let ve=qe(ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,ue,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(N){Le?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ne[ve].width,ne[ve].height,de,le,ne[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ue,ne[ve].width,ne[ve].height,0,de,le,ne[ve].data);for(let bt=0;bt<je.length;bt++){let as=je[bt].image[ve].image;Le?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,bt+1,0,0,as.width,as.height,de,le,as.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,bt+1,ue,as.width,as.height,0,de,le,as.data)}}else{Le?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,de,le,ne[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ue,de,le,ne[ve]);for(let bt=0;bt<je.length;bt++){let Zt=je[bt];Le?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,bt+1,0,0,de,le,Zt.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,bt+1,ue,de,le,Zt.image[ve])}}}T(w)&&w.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),he.__version=ie.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function At(A,w,X,re,ie,he){let me=r.convert(X.format,X.colorSpace),$=r.convert(X.type),te=M(X.internalFormat,me,$,X.normalized,X.colorSpace),fe=n.get(w),N=n.get(X);if(N.__renderTarget=w,!fe.__hasExternalTextures){let ne=Math.max(1,w.width>>he),J=Math.max(1,w.height>>he);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,he,te,ne,J,w.depth,0,me,$,null):t.texImage2D(ie,he,te,ne,J,0,me,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),be(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ie,N.__webglTexture,0,wt(w)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ie,N.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ui(A,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,A),w.depthBuffer){let re=w.depthTexture,ie=re&&re.isDepthTexture?re.type:null,he=b(w.stencilBuffer,ie),me=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(w),he,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(w),he,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,he,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,A)}else{let re=w.textures;for(let ie=0;ie<re.length;ie++){let he=re[ie],me=r.convert(he.format,he.colorSpace),$=r.convert(he.type),te=M(he.internalFormat,me,$,he.normalized,he.colorSpace);be(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(w),te,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(w),te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,te,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Jt(A,w,X){let re=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(w.depthTexture);ie.__renderTarget=w;let he=re?w.depthTexture.image[0]:w.depthTexture.image;(!ie.__webglTexture||he.width!==w.width||he.height!==w.height)&&(he.width=w.width,he.height=w.height,w.depthTexture.needsUpdate=!0),re?se(w.depthTexture,0):ee(w.depthTexture,0);let me=ie.__webglTexture,$=wt(w),te=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,fe=w.depthTexture.format===ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ki)be(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,te,me,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,fe,te,me,0);else if(w.depthTexture.format===ji)be(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,te,me,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,fe,te,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qn(A){let w=n.get(A),X=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let re=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),re){let ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,re.removeEventListener("dispose",ie)};re.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=re}if(A.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let re=0;re<6;re++)Jt(w.__webglFramebuffer[re],A,re);else A.texture.mipmaps.length>0?Jt(w.__webglFramebuffer[0],A,0):Jt(w.__webglFramebuffer,A,0);else if(X){w.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[re]),w.__webglDepthbuffer[re]===void 0)w.__webglDepthbuffer[re]=i.createRenderbuffer(),ui(w.__webglDepthbuffer[re],A,!1);else{let ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=w.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,he)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ui(w.__webglDepthbuffer,A,!1);else{let ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xn(A,w,X){let re=n.get(A);w!==void 0&&At(re.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&qn(A)}function jn(A){let w=A.texture,X=n.get(A),re=n.get(w);A.addEventListener("dispose",U),L(A);let ie=A.textures,he=A.isWebGLCubeRenderTarget===!0,me=ie.length>1;if(me||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=w.version,a.memory.textures++),he){X.__webglFramebuffer=[];for(let $=0;$<6;$++)if(w.mipmaps.length>0){X.__webglFramebuffer[$]=[];for(let te=0;te<w.mipmaps.length;te++)X.__webglFramebuffer[$][te]=i.createFramebuffer()}else X.__webglFramebuffer[$]=i.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let $=0;$<w.mipmaps.length;$++)X.__webglFramebuffer[$]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(me)for(let $=0,te=ie.length;$<te;$++){let fe=n.get(ie[$]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&be(A)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let $=0;$<ie.length;$++){let te=ie[$];X.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[$]);let fe=r.convert(te.format,te.colorSpace),N=r.convert(te.type),ne=M(te.internalFormat,fe,N,te.normalized,te.colorSpace,A.isXRRenderTarget===!0),J=wt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,ne,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,X.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),ui(X.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),He(i.TEXTURE_CUBE_MAP,w);for(let $=0;$<6;$++)if(w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)At(X.__webglFramebuffer[$][te],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,te);else At(X.__webglFramebuffer[$],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);T(w)?_(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(me){for(let $=0,te=ie.length;$<te;$++){let fe=ie[$],N=n.get(fe),ne=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ne=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,N.__webglTexture),He(ne,fe),At(X.__webglFramebuffer,A,fe,i.COLOR_ATTACHMENT0+$,ne,0),T(fe)&&_(ne)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,re.__webglTexture),He($,w),w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)At(X.__webglFramebuffer[te],A,w,i.COLOR_ATTACHMENT0,$,te);else At(X.__webglFramebuffer,A,w,i.COLOR_ATTACHMENT0,$,0);T(w)?_($):w.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&qn(A)}function H(A){let w=A.textures;for(let X=0,re=w.length;X<re;X++){let ie=w[X];if(T(ie)&&ie.mipmapsAutoUpdate===!0){let he=y(A),me=n.get(ie).__webglTexture;t.bindTexture(he,me),_(he),t.unbindTexture()}}}let Kn=[];function Tt(A){if(A.samples>0){if(be(A)===!1){let w=A.textures,X=A.width,re=A.height,ie=i.COLOR_BUFFER_BIT,he=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(A),$=w.length>1;if($)for(let fe=0;fe<w.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let fe=0;fe<w.length;fe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let N=n.get(w[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,X,re,0,0,X,re,ie,i.NEAREST),l===!0&&(Kn.length=0,Kn.push(i.COLOR_ATTACHMENT0+fe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Kn.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let fe=0;fe<w.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let N=n.get(w[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let w=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function wt(A){return Math.min(s.maxSamples,A.samples)}function be(A){let w=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Wt(A){let w=a.render.frame;h.get(A)!==w&&(h.set(A,w),A.update())}function ke(A,w){let X=A.colorSpace,re=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||X!==en&&X!==Nt&&(Ze.getTransfer(X)===mt?(re!==$n||ie!==Dn)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",X)),w}function qe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=G,this.getTextureUnits=Z,this.setTextureUnits=Q,this.setTexture2D=ee,this.setTexture2DArray=oe,this.setTexture3D=ce,this.setTextureCube=se,this.rebindTextures=Xn,this.setupRenderTarget=jn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=qn,this.setupFrameBufferTexture=At,this.useMultisampledRTT=be,this.dispose=k}function n_(i,e){function t(n,s=Nt){let r,a=Ze.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===Gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===du)return i.BYTE;if(n===pu)return i.SHORT;if(n===Yr)return i.UNSIGNED_SHORT;if(n===Hl)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===ai)return i.HALF_FLOAT;if(n===xu)return i.ALPHA;if(n===bu)return i.RGB;if(n===$n)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===Wl)return i.RED;if(n===ql)return i.RED_INTEGER;if(n===Ms)return i.RG;if(n===Xl)return i.RG_INTEGER;if(n===jl)return i.RGBA_INTEGER;if(n===Za||n===$a||n===Qa||n===eo)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===Yl||n===Jl||n===Zl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$l||n===Ql||n===ec||n===tc||n===nc||n===to||n===ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$l||n===Ql)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ec)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tc)return r.COMPRESSED_R11_EAC;if(n===nc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===to)return r.COMPRESSED_RG11_EAC;if(n===ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xc)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bc||n===vc||n===yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bc)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===Mc||n===no||n===Sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var i_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ka(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rt({vertexShader:i_,fragmentShader:s_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends pi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new Gu,p={},v=t.getContextAttributes(),T=null,_=null,y=[],M=[],b=new Pe,S=null,L=null,R=new Xt;R.viewport=new st;let P=new Xt;P.viewport=new st;let U=[R,P],F=new Ul,C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let ee=y[z];return ee===void 0&&(ee=new Fr,y[z]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(z){let ee=y[z];return ee===void 0&&(ee=new Fr,y[z]=ee),ee.getGripSpace()},this.getHand=function(z){let ee=y[z];return ee===void 0&&(ee=new Fr,y[z]=ee),ee.getHandSpace()};function B(z){let ee=M.indexOf(z.inputSource);if(ee===-1)return;let oe=y[ee];oe!==void 0&&(oe.update(z.inputSource,z.frame,c||a),oe.dispatchEvent({type:z.type,data:z.inputSource}))}function W(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",V);for(let z=0;z<y.length;z++){let ee=M[z];ee!==null&&(M[z]=null,y[z].disconnect(ee))}C=null,k=null,m.reset();for(let z in p)delete p[z];if(e.setRenderTarget(T),u=null,f=null,d=null,s=null,_=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),L!==null){let z=L.camera;z.fov=L.fov,z.zoom=L.zoom,z.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",W),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,ce=null,se=null;v.depth&&(se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=v.stencil?ji:ki,ce=v.stencil?$s:ri);let Re={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Re),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Tn(f.textureWidth,f.textureHeight,{format:$n,type:Dn,depthTexture:new Hi(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Tn(u.framebufferWidth,u.framebufferHeight,{format:$n,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(z){for(let ee=0;ee<z.removed.length;ee++){let oe=z.removed[ee],ce=M.indexOf(oe);ce>=0&&(M[ce]=null,y[ce].disconnect(oe))}for(let ee=0;ee<z.added.length;ee++){let oe=z.added[ee],ce=M.indexOf(oe);if(ce===-1){for(let Re=0;Re<y.length;Re++)if(Re>=M.length){M.push(oe),ce=Re;break}else if(M[Re]===null){M[Re]=oe,ce=Re;break}if(ce===-1)break}let se=y[ce];se&&se.connect(oe)}}function D(z,ee){ee===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(ee.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let ee=z.near,oe=z.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(oe=m.depthFar)),F.near=P.near=R.near=ee,F.far=P.far=R.far=oe,(C!==F.near||k!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),C=F.near,k=F.far),F.layers.mask=z.layers.mask|6,R.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;let ce=z.parent,se=F.cameras;D(F,ce);for(let Re=0;Re<se.length;Re++)D(se[Re],ce);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&z.isPerspectiveCamera&&(L={camera:z,fov:z.fov,zoom:z.zoom}),G(z,F,ce)};function G(z,ee,oe){oe===null?z.matrix.copy(ee.matrixWorld):(z.matrix.copy(oe.matrixWorld),z.matrix.invert(),z.matrix.multiply(ee.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(ee.projectionMatrix),z.projectionMatrixInverse.copy(ee.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Gs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(z){return p[z]};let Z=null;function Q(z,ee){if(h=ee.getViewerPose(c||a),g=ee,h!==null){let oe=h.views;u!==null&&(e.setRenderTargetFramebuffer(_,u.framebuffer),e.setRenderTarget(_));let ce=!1;oe.length!==F.cameras.length&&(F.cameras.length=0,ce=!0);for(let Me=0;Me<oe.length;Me++){let He=oe[Me],Ke=null;if(u!==null)Ke=u.getViewport(He);else{let an=d.getViewSubImage(f,He);Ke=an.viewport,Me===0&&(e.setRenderTargetTextures(_,an.colorTexture,an.depthStencilTexture),e.setRenderTarget(_))}let Ge=U[Me];Ge===void 0&&(Ge=new Xt,Ge.layers.enable(Me),Ge.viewport=new st,U[Me]=Ge),Ge.matrix.fromArray(He.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(He.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Me===0&&(F.matrix.copy(Ge.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ce===!0&&F.cameras.push(Ge)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Me=d.getDepthInformation(oe[0]);Me&&Me.isValid&&Me.texture&&m.init(Me,s.renderState)}if(se&&se.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Me=0;Me<oe.length;Me++){let He=oe[Me].camera;if(He){let Ke=p[He];Ke||(Ke=new ka,p[He]=Ke);let Ge=d.getCameraImage(He);Ke.sourceTexture=Ge}}}}for(let oe=0;oe<y.length;oe++){let ce=M[oe],se=y[oe];ce!==null&&se!==void 0&&se.update(ce,ee,c||a)}Z&&Z(z,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let K=new Cm;K.setAnimationLoop(Q),this.setAnimationLoop=function(z){Z=z},this.dispose=function(){}}},r_=new Oe,Bm=new Ve;Bm.set(-1,0,0,0,1,0,0,0,1);function a_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Pu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,T,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),T=v.envMap,_=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(r_.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Bm),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function o_(i,e,t,n){let s={},r={};function a(v,T){let _=T.program;n.uniformBlockBinding(v,_,s[v.id])}function o(v,T){let _=s[v.id];_===void 0&&(g(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",m));let y=T.program;n.updateUBOMapping(v,y);let M=e.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let T=i.createBuffer(),_=v.__size,y=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,_,y),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],_=v.uniforms,y=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let M=0,b=_.length;M<b;M++){let S=_[M];if(Array.isArray(S))for(let L=0,R=S.length;L<R;L++)h(S[L],M,L,y);else h(S,M,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,T,_,y){if(f(v,T,_,y)===!0){let M=v.__offset,b=v.value;if(Array.isArray(b)){let S=0;for(let L=0;L<b.length;L++){let R=b[L],P=x(R,!0);d(R,v.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function d(v,T,_){typeof v=="number"||typeof v=="boolean"?T[_]=v:v.isMatrix3?(T[_]=v.elements[0],T[_+1]=v.elements[1],T[_+2]=v.elements[2],T[_+3]=0,T[_+4]=v.elements[3],T[_+5]=v.elements[4],T[_+6]=v.elements[5],T[_+7]=0,T[_+8]=v.elements[6],T[_+9]=v.elements[7],T[_+10]=v.elements[8],T[_+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-_),_):v.toArray(T,_)}function f(v,T,_,y){let M=v.value,b=T+"_"+_;if(Array.isArray(M)){y[b]===void 0&&(y[b]=[]);let S=y[b],L=!1;for(let R=0;R<M.length;R++)u(M[R],S,R)===!0&&(L=!0);return L}return u(M,y,b)}function u(v,T,_){if(T[_]===void 0)return typeof v=="number"||typeof v=="boolean"?T[_]=v:ArrayBuffer.isView(v)?T[_]=v.slice():T[_]=v.clone(),!0;{let y=T[_];if(typeof v=="number"||typeof v=="boolean"){if(y!==v)return T[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(y.equals(v)===!1)return y.copy(v),!0}}return!1}function g(v){let T=v.uniforms,_=0,y=16;for(let b=0,S=T.length;b<S;b++){let L=Array.isArray(T[b])?T[b]:[T[b]];for(let R=0,P=L.length;R<P;R++){let U=L[R],F=Array.isArray(U.value)?U.value:[U.value],C=Array.isArray(T[b])||Array.isArray(U.value),k=_;for(let W=0,V=F.length;W<V;W++){let D=F[W],G=x(D,C),Z=_%y,Q=Z%G.boundary,K=Z+Q;_+=Q,K!==0&&y-K<G.storage&&(_+=y-K),W===0&&(k=_),_+=G.storage}let B=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new B((_-k)/Float32Array.BYTES_PER_ELEMENT),U.__offset=k}}let M=_%y;return M>0&&(_+=y-M),v.__size=_,v.__cache={},this}function x(v,T){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let T=v.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var l_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function c_(){return _i===null&&(_i=new bs(l_,16,16,Ms,ai),_i.name="DFG_LUT",_i.minFilter=It,_i.magFilter=It,_i.wrapS=Jn,_i.wrapT=Jn,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var Cc=class{constructor(e={}){let{canvas:t=Qp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Dn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=u,m=new Set([jl,Xl,ql]),p=new Set([Dn,ri,Yr,$s,Gl,Vl]),v=new Uint32Array(4),T=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},y=null,M=null,b=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,U=null,F=null,C=null,k=null;this._outputColorSpace=qt;let B=0,W=0,V=null,D=-1,G=null,Z=new st,Q=new st,K=null,z=new Ue(0),ee=0,oe=t.width,ce=t.height,se=1,Re=null,et=null,Me=new st(0,0,oe,ce),He=new st(0,0,oe,ce),Ke=!1,Ge=new vs,an=new Sl,Vt=!1,Cn=!1,At=new Oe,ui=new I,Jt=new st,qn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xn=!1;function jn(){return V===null?se:1}let H=n;function Kn(E,O){return t.getContext(E,O)}let Tt,wt,be,Wt,ke,qe,A,w,X,re,ie,he,me,$,te,fe,N,ne,J,de,le,ue,Le;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",ve,!1),H===null){let O="webgl2";if(H=Kn(O,E),H===null)throw Kn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(E){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Be("WebGLRenderer: "+E.message),E}function Ye(){Tt=new yv(H),Tt.init(),le=new n_(H,Tt),wt=new cv(H,Tt,e,le),be=new e_(H,Tt),wt.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),F=H.createFramebuffer(),C=H.createFramebuffer(),k=H.createFramebuffer(),Wt=new Sv(H),ke=new zy,qe=new t_(H,Tt,be,ke,wt,le,Wt),A=new vv(R),w=new w1(H),ue=new ov(H,w),X=new _v(H,w,Wt,ue),re=new wv(H,X,w,ue,Wt),ne=new Tv(H,wt,qe),te=new hv(ke),ie=new By(R,A,Tt,wt,ue,te),he=new a_(R,ke),me=new Gy,$=new Ky(Tt),N=new av(R,A,be,re,g,l),fe=new Qy(R,re,wt),Le=new o_(H,Wt,wt,be),J=new lv(H,Tt,Wt),de=new Mv(H,Tt,Wt),Wt.programs=ie.programs,R.capabilities=wt,R.extensions=Tt,R.properties=ke,R.renderLists=me,R.shadowMap=fe,R.state=be,R.info=Wt}x!==Dn&&(L=new Av(x,t.width,t.height,o,s,r));let ae=new Vu(R,H);this.xr=ae,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=Tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(E){E!==void 0&&(se=E,this.setSize(oe,ce,!1))},this.getSize=function(E){return E.set(oe,ce)},this.setSize=function(E,O,Y=!0){if(ae.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=E,ce=O,t.width=Math.floor(E*se),t.height=Math.floor(O*se),Y===!0&&(t.style.width=E+"px",t.style.height=O+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(oe*se,ce*se).floor()},this.setDrawingBufferSize=function(E,O,Y){oe=E,ce=O,se=Y,t.width=Math.floor(E*Y),t.height=Math.floor(O*Y),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(x===Dn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Z)},this.getViewport=function(E){return E.copy(Me)},this.setViewport=function(E,O,Y,q){E.isVector4?Me.set(E.x,E.y,E.z,E.w):Me.set(E,O,Y,q),be.viewport(Z.copy(Me).multiplyScalar(jn()).round())},this.getScissor=function(E){return E.copy(He)},this.setScissor=function(E,O,Y,q){E.isVector4?He.set(E.x,E.y,E.z,E.w):He.set(E,O,Y,q),be.scissor(Q.copy(He).multiplyScalar(jn()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(E){be.setScissorTest(Ke=E)},this.setOpaqueSort=function(E){Re=E},this.setTransparentSort=function(E){et=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,Y=!0){let q=0;if(E){let j=!1;if(V!==null){let ge=V.texture.format;j=m.has(ge)}if(j){let ge=V.texture.type,Te=p.has(ge),pe=N.getClearColor(),Se=N.getClearAlpha(),Ce=pe.r,Xe=pe.g,nt=pe.b;Te?(v[0]=Ce,v[1]=Xe,v[2]=nt,v[3]=Se,H.clearBufferuiv(H.COLOR,0,v)):(T[0]=Ce,T[1]=Xe,T[2]=nt,T[3]=Se,H.clearBufferiv(H.COLOR,0,T))}else q|=H.COLOR_BUFFER_BIT}O&&(q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),N.dispose(),me.dispose(),$.dispose(),qe.dispose(),ke.dispose(),A.dispose(),re.dispose(),X.dispose(),ue.dispose(),Le.dispose(),ie.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",bd),ae.removeEventListener("sessionend",vd),Ls.stop()};function Fe(E){E.preventDefault(),Aa("WebGLRenderer: Context Lost."),P=!0}function je(){Aa("WebGLRenderer: Context Restored."),P=!1;let E=Wt.autoReset,O=fe.enabled,Y=fe.autoUpdate,q=fe.needsUpdate,j=fe.type;Ye(),Wt.autoReset=E,fe.enabled=O,fe.autoUpdate=Y,fe.needsUpdate=q,fe.type=j}function ve(E){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function bt(E){let O=E.target;O.removeEventListener("dispose",bt),Zt(O)}function Zt(E){as(E),ke.remove(E)}function as(E){let O=ke.get(E).programs;O!==void 0&&(O.forEach(function(Y){ie.releaseProgram(Y)}),E.isShaderMaterial&&ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,Y,q,j,ge){O===null&&(O=qn);let Te=j.isMesh&&j.matrixWorld.determinantAffine()<0,pe=vg(E,O,Y,q,j);be.setMaterial(q,Te);let Se=Y.index,Ce=1;if(q.wireframe===!0){if(Se=X.getWireframeAttribute(Y),Se===void 0)return;Ce=2}let Xe=Y.drawRange,nt=Y.attributes.position,we=Xe.start*Ce,it=(Xe.start+Xe.count)*Ce;ge!==null&&(we=Math.max(we,ge.start*Ce),it=Math.min(it,(ge.start+ge.count)*Ce)),Se!==null?(we=Math.max(we,0),it=Math.min(it,Se.count)):nt!=null&&(we=Math.max(we,0),it=Math.min(it,nt.count));let Bt=it-we;if(Bt<0||Bt===1/0)return;ue.setup(j,q,pe,Y,Se);let Mt,yt=J;if(Se!==null&&(Mt=w.get(Se),yt=de,yt.setIndex(Mt)),j.isMesh)q.wireframe===!0?(be.setLineWidth(q.wireframeLinewidth*jn()),yt.setMode(H.LINES)):yt.setMode(H.TRIANGLES);else if(j.isLine){let fn=q.linewidth;fn===void 0&&(fn=1),be.setLineWidth(fn*jn()),j.isLineSegments?yt.setMode(H.LINES):j.isLineLoop?yt.setMode(H.LINE_LOOP):yt.setMode(H.LINE_STRIP)}else j.isPoints?yt.setMode(H.POINTS):j.isSprite&&yt.setMode(H.TRIANGLES);if(j.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))yt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let fn=j._multiDrawStarts,Ee=j._multiDrawCounts,Mn=j._multiDrawCount,ft=Se?w.get(Se).bytesPerElement:1,Ds=ke.get(q).currentProgram.getUniforms();for(let dn=0;dn<Mn;dn++)Ds.setValue(H,"_gl_DrawID",dn),yt.render(fn[dn]/ft,Ee[dn])}else if(j.isInstancedMesh)yt.renderInstances(we,Bt,j.count);else if(Y.isInstancedBufferGeometry){let fn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ee=Math.min(Y.instanceCount,fn);yt.renderInstances(we,Bt,Ee)}else yt.render(we,Bt)};function xd(E,O,Y,q){U!==null&&E.isNodeMaterial&&U.setObject(q,E),Vt===!0&&te.setState(E,Y,!1),E.transparent===!0&&E.side===gt&&E.forceSinglePass===!1?(E.side=cn,E.needsUpdate=!0,ua(E,O,q),E.side=bi,E.needsUpdate=!0,ua(E,O,q),E.side=gt):ua(E,O,q)}this.compile=function(E,O,Y=null){Y===null&&(Y=E),U!==null&&U.renderStart(E,O,Y),M=$.get(Y),M.init(O),S.push(M),Y.traverseVisible(function(j){j.isLight&&j.layers.test(O.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),E!==Y&&E.traverseVisible(function(j){j.isLight&&j.layers.test(O.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),Cn=this.localClippingEnabled,Vt=te.init(this.clippingPlanes,Cn),Vt===!0&&te.setGlobalState(this.clippingPlanes,O),U!==null&&fe.render(M.state.shadowsArray,Y,O);let q=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let ge=j.material;if(ge)if(Array.isArray(ge))for(let Te=0;Te<ge.length;Te++){let pe=ge[Te];xd(pe,Y,O,j),q.add(pe)}else xd(ge,Y,O,j),q.add(ge)}),M=S.pop(),U!==null&&U.renderEnd(),q},this.compileAsync=function(E,O,Y=null){let q=this.compile(E,O,Y);return new Promise(j=>{function ge(){if(q.forEach(function(Te){let Se=ke.get(Te).currentProgram;(Se===void 0||Se.isReady())&&q.delete(Te)}),q.size===0){j(E);return}setTimeout(ge,10)}Tt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let hh=null;function xg(E){hh&&hh(E)}function bd(){Ls.stop()}function vd(){Ls.start()}let Ls=new Cm;Ls.setAnimationLoop(xg),typeof self<"u"&&Ls.setContext(self),this.setAnimationLoop=function(E){hh=E,ae.setAnimationLoop(E),E===null?Ls.stop():Ls.start()},ae.addEventListener("sessionstart",bd),ae.addEventListener("sessionend",vd),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(E,O);let Y=ae.enabled===!0&&ae.isPresenting===!0,q=L!==null&&(V===null||Y)&&L.begin(R,V);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,O,V),M=$.get(E,S.length),M.init(O),M.state.textureUnits=qe.getTextureUnits(),S.push(M),At.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?an.setFromArrayCamera(O):Ge.setFromProjectionMatrix(At,Zn,O.reversedDepth),Cn=this.localClippingEnabled,Vt=te.init(this.clippingPlanes,Cn),y=me.get(E,b.length),y.init(),b.push(y),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Te=R.xr.getDepthSensingMesh();Te!==null&&uh(Te,O,-1/0,R.sortObjects)}uh(E,O,0,R.sortObjects),y.finish(),U!==null&&U.updateLights(M.state.lightsArray),R.sortObjects===!0&&y.sort(Re,et),Xn=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Xn&&N.addToRenderList(y,E),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&te.beginShadows();let j=M.state.shadowsArray;if(fe.render(j,E,O),Vt===!0&&te.endShadows(),(q&&L.hasRenderPass())===!1){let Te=y.opaque,pe=y.transmissive;if(M.setupLights(),O.isArrayCamera){let Se=O.cameras;if(pe.length>0)for(let Ce=0,Xe=Se.length;Ce<Xe;Ce++){let nt=Se[Ce];_d(Te,pe,E,nt)}Xn&&N.render(E);for(let Ce=0,Xe=Se.length;Ce<Xe;Ce++){let nt=Se[Ce];yd(y,E,nt,nt.viewport)}}else pe.length>0&&_d(Te,pe,E,O),Xn&&N.render(E),yd(y,E,O)}V!==null&&W===0&&(qe.updateMultisampleRenderTarget(V),qe.updateRenderTargetMipmap(V)),q&&L.end(R),E.isScene===!0&&E.onAfterRender(R,E,O),ue.resetDefaultState(),D=-1,G=null,S.pop(),S.length>0?(M=S[S.length-1],qe.setTextureUnits(M.state.textureUnits),Vt===!0&&te.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?y=b[b.length-1]:y=null,U!==null&&U.renderEnd()};function uh(E,O,Y,q){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Te=O.isArrayCamera?an:Ge;if(!E.frustumCulled||E.intersectsFrustum(Te)){q&&Jt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(At);let pe=re.update(E),Se=E.material;Se.visible&&y.push(E,pe,Se,Y,Jt.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Te=O.isArrayCamera?an:Ge;if(!E.frustumCulled||E.intersectsFrustum(Te)){let pe=re.update(E),Se=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Jt.copy(E.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Jt.copy(pe.boundingSphere.center)),Jt.applyMatrix4(E.matrixWorld).applyMatrix4(At)),Array.isArray(Se)){let Ce=pe.groups;for(let Xe=0,nt=Ce.length;Xe<nt;Xe++){let we=Ce[Xe],it=Se[we.materialIndex];it&&it.visible&&y.push(E,pe,it,Y,Jt.z,we,O)}}else Se.visible&&y.push(E,pe,Se,Y,Jt.z,null,O)}}}let ge=E.children;for(let Te=0,pe=ge.length;Te<pe;Te++)uh(ge[Te],O,Y,q)}function yd(E,O,Y,q){let{opaque:j,transmissive:ge,transparent:Te}=E;M.setupLightsView(Y),Vt===!0&&te.setGlobalState(R.clippingPlanes,Y),q&&be.viewport(Z.copy(q)),j.length>0&&Fo(j,O,Y),ge.length>0&&Fo(ge,O,Y),Te.length>0&&Fo(Te,O,Y),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function _d(E,O,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){let we=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new Tn(1,1,{generateMipmaps:!0,type:we?ai:Dn,minFilter:Rn,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let ge=M.state.transmissionRenderTarget[q.id],Te=q.viewport||Z;ge.setSize(Te.z*R.transmissionResolutionScale,Te.w*R.transmissionResolutionScale);let pe=R.getRenderTarget(),Se=R.getActiveCubeFace(),Ce=R.getActiveMipmapLevel();R.setRenderTarget(ge),R.getClearColor(z),ee=R.getClearAlpha(),ee<1&&R.setClearColor(16777215,.5),R.clear(),Xn&&N.render(Y);let Xe=R.toneMapping;R.toneMapping=vi;let nt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),Vt===!0&&te.setGlobalState(R.clippingPlanes,q),Fo(E,Y,q),qe.updateMultisampleRenderTarget(ge),qe.updateRenderTargetMipmap(ge),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let it=0,Bt=O.length;it<Bt;it++){let Mt=O[it],{object:yt,geometry:fn,material:Ee,group:Mn}=Mt;if(Ee.side===gt&&yt.layers.test(q.layers)){let ft=Ee.side;Ee.side=cn,Ee.needsUpdate=!0,Md(yt,Y,q,fn,Ee,Mn),Ee.side=ft,Ee.needsUpdate=!0,we=!0}}we===!0&&(qe.updateMultisampleRenderTarget(ge),qe.updateRenderTargetMipmap(ge))}R.setRenderTarget(pe,Se,Ce),R.setClearColor(z,ee),nt!==void 0&&(q.viewport=nt),R.toneMapping=Xe}function Fo(E,O,Y){let q=O.isScene===!0?O.overrideMaterial:null;for(let j=0,ge=E.length;j<ge;j++){let Te=E[j],{object:pe,geometry:Se,group:Ce}=Te,Xe=Te.material;Xe.allowOverride===!0&&q!==null&&(Xe=q),pe.layers.test(Y.layers)&&Md(pe,O,Y,Se,Xe,Ce)}}function Md(E,O,Y,q,j,ge){U!==null&&j.isNodeMaterial&&U.setObject(E,j),E.onBeforeRender(R,O,Y,q,j,ge),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(R,O,Y,q,E,ge),j.transparent===!0&&j.side===gt&&j.forceSinglePass===!1?(j.side=cn,j.needsUpdate=!0,R.renderBufferDirect(Y,O,q,j,E,ge),j.side=bi,j.needsUpdate=!0,R.renderBufferDirect(Y,O,q,j,E,ge),j.side=gt):R.renderBufferDirect(Y,O,q,j,E,ge),E.onAfterRender(R,O,Y,q,j,ge)}function Sd(E){let O=0;for(let Y of E)Y.texture!==null&&O++;return O}function ua(E,O,Y){O.isScene!==!0&&(O=qn);let q=ke.get(E),j=M.state.lights,ge=M.state.shadowsArray,Te=j.state.version,pe=ie.getParameters(E,j.state,ge,O,Y,M.state.lightProbeGridArray),Se=ie.getProgramCacheKey(pe),Ce=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let Xe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=A.get(E.envMap||q.environment,Xe),q.envMapRotation=q.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ce===void 0&&(E.addEventListener("dispose",bt),Ce=new Map,q.programs=Ce,q.programVariants=new Map);let nt=Ce.get(Se);if(nt!==void 0){if(q.currentProgram===nt&&q.lightsStateVersion===Te)return wd(E,pe),nt}else pe.uniforms=ie.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,Y,pe),E.onBeforeCompile(pe,R),nt=ie.acquireProgram(pe,Se),Ce.set(Se,nt),q.uniforms=pe.uniforms;let we=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(we.clippingPlanes=te.uniform),wd(E,pe),q.needsLights=_g(E),q.lightsStateVersion=Te,q.needsLights&&(we.ambientLightColor.value=j.state.ambient,we.lightProbe.value=j.state.probe,we.sunLights.value=j.state.sun,we.sunLightShadows.value=j.state.sunShadow,we.directionalLights.value=j.state.directional,we.directionalLightShadows.value=j.state.directionalShadow,we.spotLights.value=j.state.spot,we.spotLightShadows.value=j.state.spotShadow,we.rectAreaLights.value=j.state.rectArea,we.ltc_1.value=j.state.rectAreaLTC1,we.ltc_2.value=j.state.rectAreaLTC2,we.pointLights.value=j.state.point,we.pointLightShadows.value=j.state.pointShadow,we.hemisphereLights.value=j.state.hemi,we.sunShadowMatrix.value=j.state.sunShadowMatrix,we.sunShadowCascade.value=j.state.sunShadowCascade,we.directionalShadowMatrix.value=j.state.directionalShadowMatrix,we.spotLightMatrix.value=j.state.spotLightMatrix,we.spotLightMap.value=j.state.spotLightMap,we.pointShadowMatrix.value=j.state.pointShadowMatrix),q.numLightProbeGrids=Sd(M.state.lightProbeGridArray),q.currentProgram=nt,q.uniformsList=null,nt}function bg(E,O,Y,q,j){let ge=ke.get(E),Te=ge.currentProgram.id+","+q+","+j,pe=ge.programVariants.get(Te);return pe===void 0?(pe=ua(E,O,Y),ge.programVariants.set(Te,pe)):(ge.currentProgram=pe,ge.uniformsList=null,ge.outputColorSpace=q,ge.toneMapping=j),pe}function Td(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=$r.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function wd(E,O){let Y=ke.get(E);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function vg(E,O,Y,q,j){O.isScene!==!0&&(O=qn),qe.resetTextureUnits();let ge=O.fog,Te=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,pe=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Ze.workingColorSpace,Se=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ce=A.get(q.envMap||Te,Se),Xe=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,nt=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),we=!!Y.morphAttributes.position,it=!!Y.morphAttributes.normal,Bt=!!Y.morphAttributes.color,Mt=vi;q.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Mt=R.toneMapping);let yt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,fn=yt!==void 0?yt.length:0,Ee=ke.get(q),Mn=M.state.lights;if(Vt===!0&&(Cn===!0||E!==G)){let Rt=E===G&&q.id===D;te.setState(q,E,Rt)}let ft=!1,Ds=!1;q.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==Mn.state.version||j.isBatchedMesh&&Ee.batching===!1||!j.isBatchedMesh&&Ee.batching===!0||j.isBatchedMesh&&Ee.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ee.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ee.instancing===!1||!j.isInstancedMesh&&Ee.instancing===!0||j.isSkinnedMesh&&Ee.skinning===!1||!j.isSkinnedMesh&&Ee.skinning===!0||j.isInstancedMesh&&Ee.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ee.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ee.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ee.instancingMorph===!1&&j.morphTexture!==null||Ee.envMap!==Ce||q.fog===!0&&Ee.fog!==ge||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==te.numPlanes||Ee.numIntersection!==te.numIntersection)||Ee.vertexAlphas!==Xe||Ee.vertexTangents!==nt||Ee.morphTargets!==we||Ee.morphNormals!==it||Ee.morphColors!==Bt||Ee.morphTargetsCount!==fn||Ee.numLightProbeGrids!==Sd(M.state.lightProbeGridArray)?ft=!0:(Ee.outputColorSpace!==pe||Ee.toneMapping!==Mt)&&(Ds=!0):(ft=!0,Ee.__version=q.version);let dn=Ee.currentProgram;(ft===!0||Ds===!0)&&(dn=Ds===!0?bg(q,O,j,pe,Mt):ua(q,O,j),U&&q.isNodeMaterial&&U.onUpdateProgram(q,dn,Ee));let Oo=!1,os=!1,Ns=!1,lt=dn.getUniforms(),on=Ee.uniforms;if(be.useProgram(dn.program)&&(Oo=!0,os=!0,Ns=!0),q.id!==D&&(D=q.id,os=!0),Oo||G!==E){be.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),lt.setValue(H,"projectionMatrix",E.projectionMatrix),lt.setValue(H,"viewMatrix",E.matrixWorldInverse);let $t=lt.map.cameraPosition;$t!==void 0&&$t.setValue(H,ui.setFromMatrixPosition(E.matrixWorld)),wt.logarithmicDepthBuffer&&lt.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&lt.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),G!==E&&(G=E,os=!0,Ns=!0)}if(Ee.needsLights&&(Mn.state.sunShadowMap.length>0&&lt.setValue(H,"sunShadowMap",Mn.state.sunShadowMap,qe),Mn.state.directionalShadowMap.length>0&&lt.setValue(H,"directionalShadowMap",Mn.state.directionalShadowMap,qe),Mn.state.spotShadowMap.length>0&&lt.setValue(H,"spotShadowMap",Mn.state.spotShadowMap,qe),Mn.state.pointShadowMap.length>0&&lt.setValue(H,"pointShadowMap",Mn.state.pointShadowMap,qe)),j.isSkinnedMesh){lt.setOptional(H,j,"bindMatrix"),lt.setOptional(H,j,"bindMatrixInverse");let Rt=j.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),lt.setValue(H,"boneTexture",Rt.boneTexture,qe))}j.isBatchedMesh&&(lt.setOptional(H,j,"batchingTexture"),lt.setValue(H,"batchingTexture",j._matricesTexture,qe),lt.setOptional(H,j,"batchingIdTexture"),lt.setValue(H,"batchingIdTexture",j._indirectTexture,qe),lt.setOptional(H,j,"batchingColorTexture"),j._colorsTexture!==null&&lt.setValue(H,"batchingColorTexture",j._colorsTexture,qe));let ti=Y.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&ne.update(j,Y,dn),(os||Ee.receiveShadow!==j.receiveShadow)&&(Ee.receiveShadow=j.receiveShadow,lt.setValue(H,"receiveShadow",j.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(on.envMapIntensity.value=O.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=c_()),os){if(lt.setValue(H,"toneMappingExposure",R.toneMappingExposure),Ee.needsLights&&yg(on,Ns),ge&&q.fog===!0&&he.refreshFogUniforms(on,ge),he.refreshMaterialUniforms(on,q,se,ce,M.state.transmissionRenderTarget[E.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let Rt=_,$t=0;for(let Ci of M.state.lightProbeGridArray)Ci.texture!==null&&(Rt.textures[$t]=Ci.texture,Rt.min[$t]=Ci.boundingBox.min,Rt.max[$t]=Ci.boundingBox.max,Rt.resolution[$t]=Ci.resolution,$t++);for(let Ci in Rt)Rt[Ci].length=$t;on.probesSH.value=Rt.textures,on.probesMin.value=Rt.min,on.probesMax.value=Rt.max,on.probesResolution.value=Rt.resolution}$r.upload(H,Td(Ee),on,qe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&($r.upload(H,Td(Ee),on,qe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&lt.setValue(H,"center",j.center),lt.setValue(H,"modelViewMatrix",j.modelViewMatrix),lt.setValue(H,"normalMatrix",j.normalMatrix),lt.setValue(H,"modelMatrix",j.matrixWorld),q.uniformsGroups!==void 0){let Rt=q.uniformsGroups;for(let $t=0,Ci=Rt.length;$t<Ci;$t++){let Ad=Rt[$t];Le.update(Ad,dn),Le.bind(Ad,dn)}}return dn}function yg(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function _g(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(E,O,Y){let q=ke.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ke.get(E.texture).__webglTexture=O,ke.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Y,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let Y=ke.get(E);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,Y=0){V=E,B=O,W=Y;let q=null,j=!1,ge=!1;if(E){let pe=ke.get(E);if(pe.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(H.FRAMEBUFFER,pe.__webglFramebuffer),Z.copy(E.viewport),Q.copy(E.scissor),K=E.scissorTest,be.viewport(Z),be.scissor(Q),be.setScissorTest(K),D=-1;return}else if(pe.__webglFramebuffer===void 0)qe.setupRenderTarget(E);else if(pe.__hasExternalTextures)qe.rebindTextures(E,ke.get(E.texture).__webglTexture,ke.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Xe=E.depthTexture;if(pe.__boundDepthTexture!==Xe){if(Xe!==null&&ke.has(Xe)&&(E.width!==Xe.image.width||E.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(E)}}let Se=E.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ge=!0);let Ce=ke.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ce[O])?q=Ce[O][Y]:q=Ce[O],j=!0):E.samples>0&&qe.useMultisampledRTT(E)===!1?q=ke.get(E).__webglMultisampledFramebuffer:Array.isArray(Ce)?q=Ce[Y]:q=Ce,Z.copy(E.viewport),Q.copy(E.scissor),K=E.scissorTest}else Z.copy(Me).multiplyScalar(se).floor(),Q.copy(He).multiplyScalar(se).floor(),K=Ke;if(Y!==0&&(q=F),be.bindFramebuffer(H.FRAMEBUFFER,q)&&be.drawBuffers(E,q),be.viewport(Z),be.scissor(Q),be.setScissorTest(K),j){let pe=ke.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+O,pe.__webglTexture,Y)}else if(ge){let pe=O;for(let Se=0;Se<E.textures.length;Se++){let Ce=ke.get(E.textures[Se]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Se,Ce.__webglTexture,Y,pe)}}else if(E!==null&&Y!==0){let pe=ke.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pe.__webglTexture,Y)}D=-1};function Ed(E){let O=ke.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=wt.textureFormatReadable(E.format),O.__typeReadable=wt.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,Y,q,j,ge,Te,pe=0){if(!(E&&E.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te],Array.isArray(Se)&&(Se=Se[0])),Se){be.bindFramebuffer(H.FRAMEBUFFER,Se);try{let Ce=E.textures[pe],Xe=Ce.format,nt=Ce.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+pe);let we=Ed(Ce);if(we.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-q&&Y>=0&&Y<=E.height-j&&H.readPixels(O,Y,q,j,le.convert(Xe),le.convert(nt),ge)}finally{let Ce=V!==null?ke.get(V).__webglFramebuffer:null;be.bindFramebuffer(H.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(E,O,Y,q,j,ge,Te,pe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te],Array.isArray(Se)&&(Se=Se[0])),Se)if(O>=0&&O<=E.width-q&&Y>=0&&Y<=E.height-j){be.bindFramebuffer(H.FRAMEBUFFER,Se);let Ce=E.textures[pe],Xe=Ce.format,nt=Ce.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+pe);let we=Ed(Ce);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,it),H.bufferData(H.PIXEL_PACK_BUFFER,ge.byteLength,H.STREAM_READ),H.readPixels(O,Y,q,j,le.convert(Xe),le.convert(nt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Bt=V!==null?ke.get(V).__webglFramebuffer:null;be.bindFramebuffer(H.FRAMEBUFFER,Bt);let Mt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await tm(H,Mt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,it),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,ge),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(it),H.deleteSync(Mt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,Y=0){let q=Math.pow(2,-Y),j=Math.floor(E.image.width*q),ge=Math.floor(E.image.height*q),Te=O!==null?O.x:0,pe=O!==null?O.y:0;qe.setTexture2D(E,0),H.copyTexSubImage2D(H.TEXTURE_2D,Y,0,0,Te,pe,j,ge),be.unbindTexture()},this.copyTextureToTexture=function(E,O,Y=null,q=null,j=0,ge=0){let Te,pe,Se,Ce,Xe,nt,we,it,Bt,Mt=E.isCompressedTexture?E.mipmaps[ge]:E.image;if(Y!==null)Te=Y.max.x-Y.min.x,pe=Y.max.y-Y.min.y,Se=Y.isBox3?Y.max.z-Y.min.z:1,Ce=Y.min.x,Xe=Y.min.y,nt=Y.isBox3?Y.min.z:0;else{let lt=Math.pow(2,-j);Te=Math.floor(Mt.width*lt),pe=Math.floor(Mt.height*lt),E.isDataArrayTexture?Se=Mt.depth:E.isData3DTexture?Se=Math.floor(Mt.depth*lt):Se=1,Ce=0,Xe=0,nt=0}q!==null?(we=q.x,it=q.y,Bt=q.z):(we=0,it=0,Bt=0);let yt=le.convert(O.format),fn=le.convert(O.type),Ee;O.isData3DTexture?(qe.setTexture3D(O,0),Ee=H.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(qe.setTexture2DArray(O,0),Ee=H.TEXTURE_2D_ARRAY):(qe.setTexture2D(O,0),Ee=H.TEXTURE_2D),be.activeTexture(H.TEXTURE0),be.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,O.flipY),be.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),be.pixelStorei(H.UNPACK_ALIGNMENT,O.unpackAlignment);let Mn=be.getParameter(H.UNPACK_ROW_LENGTH),ft=be.getParameter(H.UNPACK_IMAGE_HEIGHT),Ds=be.getParameter(H.UNPACK_SKIP_PIXELS),dn=be.getParameter(H.UNPACK_SKIP_ROWS),Oo=be.getParameter(H.UNPACK_SKIP_IMAGES);be.pixelStorei(H.UNPACK_ROW_LENGTH,Mt.width),be.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Mt.height),be.pixelStorei(H.UNPACK_SKIP_PIXELS,Ce),be.pixelStorei(H.UNPACK_SKIP_ROWS,Xe),be.pixelStorei(H.UNPACK_SKIP_IMAGES,nt);let os=E.isDataArrayTexture||E.isData3DTexture,Ns=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let lt=ke.get(E),on=ke.get(O),ti=ke.get(lt.__renderTarget),Rt=ke.get(on.__renderTarget);be.bindFramebuffer(H.READ_FRAMEBUFFER,ti.__webglFramebuffer),be.bindFramebuffer(H.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let $t=0;$t<Se;$t++)os&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ke.get(E).__webglTexture,j,nt+$t),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ke.get(O).__webglTexture,ge,Bt+$t)),H.blitFramebuffer(Ce,Xe,Ce+Te,Xe+pe,we,it,we+Te,it+pe,H.DEPTH_BUFFER_BIT,H.NEAREST);be.bindFramebuffer(H.READ_FRAMEBUFFER,null),be.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||ke.has(E)){let lt=ke.get(E),on=ke.get(O);be.bindFramebuffer(H.READ_FRAMEBUFFER,C),be.bindFramebuffer(H.DRAW_FRAMEBUFFER,k);for(let ti=0;ti<Se;ti++)os?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,lt.__webglTexture,j,nt+ti):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,lt.__webglTexture,j),Ns?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,on.__webglTexture,ge,Bt+ti):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,on.__webglTexture,ge),j!==0?H.blitFramebuffer(Ce,Xe,Ce+Te,Xe+pe,we,it,we+Te,it+pe,H.COLOR_BUFFER_BIT,H.NEAREST):Ns?H.copyTexSubImage3D(Ee,ge,we,it,Bt+ti,Ce,Xe,Te,pe):H.copyTexSubImage2D(Ee,ge,we,it,Ce,Xe,Te,pe);be.bindFramebuffer(H.READ_FRAMEBUFFER,null),be.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ns?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(Ee,ge,we,it,Bt,Te,pe,Se,yt,fn,Mt.data):O.isCompressedArrayTexture?H.compressedTexSubImage3D(Ee,ge,we,it,Bt,Te,pe,Se,yt,Mt.data):H.texSubImage3D(Ee,ge,we,it,Bt,Te,pe,Se,yt,fn,Mt):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,ge,we,it,Te,pe,yt,fn,Mt.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,ge,we,it,Mt.width,Mt.height,yt,Mt.data):H.texSubImage2D(H.TEXTURE_2D,ge,we,it,Te,pe,yt,fn,Mt);be.pixelStorei(H.UNPACK_ROW_LENGTH,Mn),be.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ft),be.pixelStorei(H.UNPACK_SKIP_PIXELS,Ds),be.pixelStorei(H.UNPACK_SKIP_ROWS,dn),be.pixelStorei(H.UNPACK_SKIP_IMAGES,Oo),ge===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&H.generateMipmap(Ee),be.unbindTexture()},this.initRenderTarget=function(E){ke.get(E).__webglFramebuffer===void 0&&qe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?qe.setTextureCube(E,0):E.isData3DTexture?qe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?qe.setTexture2DArray(E,0):qe.setTexture2D(E,0),be.unbindTexture()},this.resetState=function(){B=0,W=0,V=null,be.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};function Wu(i,e){if(e===vu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Jr||e===io){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Jr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function zm(i){let e=new Map,t=new Map,n=i.clone();return Hm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Hm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Hm(i.children[n],e.children[n],t)}var Lc=class extends xi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Zu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Dc(t,Qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Dc(t,Qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ff(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Xi.extractUrlBase(e);a=Xi.resolveURL(c,this.path)}else a=Xi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Hr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Xm){try{a[Qe.KHR_BINARY_GLTF]=new df(e)}catch(d){s&&s(d);return}r=JSON.parse(a[Qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new yf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(d){case Qe.KHR_MATERIALS_UNLIT:a[d]=new Yu;break;case Qe.KHR_DRACO_MESH_COMPRESSION:a[d]=new pf(r,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:a[d]=new mf;break;case Qe.KHR_MESH_QUANTIZATION:a[d]=new gf;break;default:f.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function h_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ct(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ku=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ue(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],en);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ja(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Xa(h),c.distance=d;break;case"spot":c=new qa(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Si(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Yu=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return gn}extendParams(e,t,n){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],en),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,qt))}return Promise.all(s)}},Ju=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Zu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Pe(r,r)}return Promise.all(s)}},$u=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Qu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},ef=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},tf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],en)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,qt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},nf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},sf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(r[0],r[1],r[2],en),Promise.all(s)}},rf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},af=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(r[0],r[1],r[2],en),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,qt)),Promise.all(s)}},of=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},lf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ct(this.parser,e,this.name)!==null?An:null}extendMaterialParams(e,t){let n=Ct(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},cf=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},hf=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},uf=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Dc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,d=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,f,s.mode,s.filter).then(function(u){return u.buffer}):a.ready.then(function(){let u=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(u),h,d,f,s.mode,s.filter),u})})}else return null}},ff=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Qn.TRIANGLES&&c.mode!==Qn.TRIANGLE_STRIP&&c.mode!==Qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],f=c[0].count,u=[];for(let g of d){let x=new Oe,m=new I,p=new vt,v=new I(1,1,1),T=new Da(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),T.setMatrixAt(y,x.compose(m,p,v));let _=null;for(let y in l)if(y==="_COLOR_0"){let M=l[y];T.instanceColor=new zi(M.array,M.itemSize,M.normalized)}else if(y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"){if(_===null){let b=T.geometry;_=new St,_.name=b.name;for(let S in b.attributes)_.setAttribute(S,b.attributes[S]);for(let S in b.morphAttributes)_.morphAttributes[S]=b.morphAttributes[S];b.index!==null&&_.setIndex(b.index),_.morphTargetsRelative=b.morphTargetsRelative;for(let S of b.groups)_.addGroup(S.start,S.count,S.materialIndex);b.boundingBox!==null&&(_.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(_.boundingSphere=b.boundingSphere.clone()),_.drawRange.start=b.drawRange.start,_.drawRange.count=b.drawRange.count,_.userData=Object.assign({},b.userData),T.geometry=_}let M=l[y];_.setAttribute(y,new zi(M.array,M.itemSize,M.normalized))}Et.prototype.copy.call(T,g),this.parser.assignFinalMaterial(T),u.push(T)}return h.isGroup?(h.clear(),h.add(...u),h):u[0]}))}},Xm="glTF",lo=12,Gm={JSON:1313821514,BIN:5130562},df=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,lo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-lo,r=new DataView(e,lo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Gm.JSON){let c=new Uint8Array(e,lo+a,o);this.content=n.decode(c)}else if(l===Gm.BIN){let c=lo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},pf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let d=bf[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=bf[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],u=ea[f.componentType];c[d]=u.name,l[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,f){s.decodeDracoFile(h,function(u){for(let g in u.attributes){let x=u.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}d(u)},o,c,en,f)})})}},mf=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},gf=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},Nc=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,d=(n-t)/h,f=d*d,u=f*d,g=e*c,x=g-c,m=-2*u+3*f,p=u-f,v=1-m,T=p-f+d;for(let _=0;_!==o;_++){let y=a[x+_+o],M=a[x+_+l]*h,b=a[g+_+o],S=a[g+_]*h;r[_]=v*y+T*M+m*b+p*S}return r}},u_=new vt,xf=class extends Nc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return u_.fromArray(r).normalize().toArray(r),r}},Qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ea={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vm={9728:Dt,9729:It,9984:zl,9985:Kr,9986:Zs,9987:Rn},Wm={33071:Jn,33648:Cr,10497:Un},qu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},bf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},f_={CUBICSPLINE:void 0,LINEAR:Hs,STEP:zs},Xu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function d_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new qs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bi})),i.DefaultMaterial}function er(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Si(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function p_(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let d=e[c];if(n){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(f)}if(s){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],d=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function m_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function g_(i){let e,t=i.extensions&&i.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ju(t.attributes):e=i.indices+":"+ju(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ju(i.targets[n]);return e}function ju(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function vf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function x_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var b_=new Oe,yf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new h_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new _s(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ka(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Hr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return er(r,o,s),Si(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Xi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=qu[s.type],o=ea[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Ht(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=qu[s.type],c=ea[s.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,f=s.byteOffset||0,u=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(u&&u!==d){let p=Math.floor(f/u),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,T=t.cache.get(v);T||(x=new c(o,p*u,s.count*u/h),T=new Vs(x,u/h),t.cache.add(v,T)),m=new ms(T,l,f%u/h,g)}else o===null?x=new c(s.count*l):x=new c(o,f,s.count*l),m=new Ht(x,l,g);if(s.sparse!==void 0){let p=qu.SCALAR,v=ea[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,y=new v(a[1],T,s.sparse.count*p),M=new c(a[2],_,s.sparse.count*l);o!==null&&(m=new Ht(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,S=y.length;b<S;b++){let L=y[b];if(m.setX(L,M[b*l]),l>=2&&m.setY(L,M[b*l+1]),l>=3&&m.setZ(L,M[b*l+2]),l>=4&&m.setW(L,M[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Vm[f.magFilter]||It,h.minFilter=Vm[f.minFilter]||Rn,h.wrapS=Wm[f.wrapS]||Un,h.wrapT=Wm[f.wrapT]||Un,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Dt&&h.minFilter!==It,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(u,g){t.parse(f,u,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let u=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(u,g){let x=u;t.isImageBitmapLoader===!0&&(x=function(m){let p=new jt(m);p.needsUpdate=!0,u(p)}),t.load(Xi.resolveURL(f,r.path),x,void 0,g)})})}let d=h.then(function(f){return c===!0&&o.revokeObjectURL(l),Si(f,a),f.userData.mimeType=a.mimeType||x_(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new kr,wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ur,wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return qs}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){let d=s[Qe.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new Ue(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],en),o.opacity=f[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,qt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=gt);let h=r.alphaMode||Xu.OPAQUE;if(h===Xu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Xu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==gn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Pe(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==gn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==gn){let d=r.emissiveFactor;o.emissive=new Ue().setRGB(d[0],d[1],d[2],en)}return r.emissiveTexture!==void 0&&a!==gn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,qt)),Promise.all(c).then(function(){let d=new a(o);return r.name&&(d.name=r.name),Si(d,r),t.associations.set(d,{materials:e}),r.extensions&&er(s,d,r),d})}createUniqueName(e){let t=_t.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return qm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=g_(c),d=s[h];if(d)a.push(d.promise);else{let f;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=qm(new St,c,t),c.mode===Qn.TRIANGLE_STRIP?f=f.then(u=>Wu(u,io)):c.mode===Qn.TRIANGLE_FAN&&(f=f.then(u=>Wu(u,Jr))),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?d_(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let u=0,g=h.length;u<g;u++){let x=h[u],m=a[u],p,v=c[u];if(m.mode===Qn.TRIANGLES||m.mode===Qn.TRIANGLE_STRIP||m.mode===Qn.TRIANGLE_FAN||m.mode===void 0){let T=r.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");T&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=T&&_?new Ia(x,v):new ut(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Qn.LINES)p=new Na(x,v);else if(m.mode===Qn.LINE_STRIP)p=new Ws(x,v);else if(m.mode===Qn.LINE_LOOP)p=new Fa(x,v);else if(m.mode===Qn.POINTS)p=new mi(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&m_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Si(p,r),m.extensions&&er(s,p,m),t.assignFinalMaterial(p),d.push(p)}for(let u=0,g=d.length;u<g;u++)t.associations.set(d[u],{meshes:e,primitives:u});if(d.length===1)return r.extensions&&er(s,d[0],r),d[0];let f=new Pt;r.extensions&&er(s,f,r),t.associations.set(f,{meshes:e});for(let u=0,g=d.length;u<g;u++)f.add(d[u]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(Zr.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Xs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Si(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let d=a[c];if(d){o.push(d);let f=new Oe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new La(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let d=0,f=s.channels.length;d<f;d++){let u=s.channels[d],g=s.samplers[u.sampler],x=u.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){let f=d[0],u=d[1],g=d[2],x=d[3],m=d[4],p=[];for(let T=0,_=f.length;T<_;T++){let y=f[T],M=u[T],b=g[T],S=x[T],L=m[T];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let R=n._createAnimationTracks(y,M,b,S,L);if(R)for(let P=0;P<R.length;P++)p.push(R[P])}let v=new Va(r,void 0,p);return Si(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],d=c[1],f=c[2];f!==null&&h.traverse(function(u){u.isSkinnedMesh&&u.bind(f,b_)});for(let u=0,g=d.length;u<g;u++)h.add(d[u]);if(h.userData.pivot!==void 0&&d.length>0){let u=h.userData.pivot,g=d[0];h.pivot=new I().fromArray(u),h.position.x-=u[0],h.position.y-=u[1],h.position.z-=u[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Or:c.length>1?h=new Pt:c.length===1?h=c[0]:h=new Et,h!==c[0])for(let d=0,f=c.length;d<f;d++)h.add(c[d]);if(r.name&&(h.userData.name=r.name,h.name=a),Si(h,r),r.extensions&&er(n,h,r),r.matrix!==void 0){let d=new Oe;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(h);s.associations.set(h,{...d})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Pt;n.name&&(r.name=s.createUniqueName(n.name)),Si(r,n),n.extensions&&er(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++){let f=l[h];f.parent!==null?r.add(zm(f)):r.add(f)}let c=h=>{let d=new Map;for(let[f,u]of s.associations)(f instanceof wn||f instanceof jt)&&d.set(f,u);return h.traverse(f=>{let u=s.associations.get(f);u!=null&&d.set(f,u)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}Ss[r.path]===Ss.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Ss[r.path]){case Ss.weights:h=Vi;break;case Ss.rotation:h=Wi;break;case Ss.translation:case Ss.scale:h=ys;break;default:n.itemSize===1?h=Vi:h=ys;break}let d=s.interpolation!==void 0?f_[s.interpolation]:Hs,f=this._getArrayFromAccessor(n);for(let u=0,g=l.length;u<g;u++){let x=new h(l[u]+"."+Ss[r.path],t.array,f,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=vf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Wi?xf:Nc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function v_(i,e,t){let n=e.attributes,s=new tn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){let h=vf(ea[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,l=new I;for(let c=0,h=r.length;c<h;c++){let d=r[c];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],u=f.min,g=f.max;if(u!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(u[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(u[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(u[2]),Math.abs(g[2]))),f.normalized){let x=vf(ea[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new In;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function qm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=bf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Ze.workingColorSpace!==en&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),Si(i,e),v_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?p_(i,e.targets,t):i})}var Bn=Uint8Array,ta=Uint16Array,y_=Int32Array,jm=new Bn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Km=new Bn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),__=new Bn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ym=function(i,e){for(var t=new ta(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new y_(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},Jm=Ym(jm,2),Zm=Jm.b,M_=Jm.r;Zm[28]=258,M_[258]=28;var $m=Ym(Km,0),S_=$m.b,vw=$m.r,Sf=new ta(32768);for(dt=0;dt<32768;++dt)Yi=(dt&43690)>>1|(dt&21845)<<1,Yi=(Yi&52428)>>2|(Yi&13107)<<2,Yi=(Yi&61680)>>4|(Yi&3855)<<4,Sf[dt]=((Yi&65280)>>8|(Yi&255)<<8)>>1;var Yi,dt,co=(function(i,e,t){for(var n=i.length,s=0,r=new ta(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new ta(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new ta(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=e-i[s],d=a[i[s]-1]++<<h,f=d|(1<<h)-1;d<=f;++d)o[Sf[d]>>l]=c}else for(o=new ta(n),s=0;s<n;++s)i[s]&&(o[s]=Sf[a[i[s]-1]++]>>15-i[s]);return o}),ho=new Bn(288);for(dt=0;dt<144;++dt)ho[dt]=8;var dt;for(dt=144;dt<256;++dt)ho[dt]=9;var dt;for(dt=256;dt<280;++dt)ho[dt]=7;var dt;for(dt=280;dt<288;++dt)ho[dt]=8;var dt,Qm=new Bn(32);for(dt=0;dt<32;++dt)Qm[dt]=5;var dt;var T_=co(ho,9,1);var w_=co(Qm,5,1),_f=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},oi=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Mf=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},E_=function(i){return(i+7)/8|0},A_=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Bn(i.subarray(e,t))};var R_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],li=function(i,e,t){var n=new Error(e||R_[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,li),!t)throw n;return n},C_=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new Bn(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Bn(s*3));var c=function(Me){var He=t.length;if(Me>He){var Ke=new Bn(Math.max(He*2,Me));Ke.set(t),t=Ke}},h=e.f||0,d=e.p||0,f=e.b||0,u=e.l,g=e.d,x=e.m,m=e.n,p=s*8;do{if(!u){h=oi(i,d,1);var v=oi(i,d+1,3);if(d+=3,v)if(v==1)u=T_,g=w_,x=9,m=5;else if(v==2){var M=oi(i,d,31)+257,b=oi(i,d+10,15)+4,S=M+oi(i,d+5,31)+1;d+=14;for(var L=new Bn(S),R=new Bn(19),P=0;P<b;++P)R[__[P]]=oi(i,d+P*3,7);d+=b*3;for(var U=_f(R),F=(1<<U)-1,C=co(R,U,1),P=0;P<S;){var k=C[oi(i,d,F)];d+=k&15;var T=k>>4;if(T<16)L[P++]=T;else{var B=0,W=0;for(T==16?(W=3+oi(i,d,3),d+=2,B=L[P-1]):T==17?(W=3+oi(i,d,7),d+=3):T==18&&(W=11+oi(i,d,127),d+=7);W--;)L[P++]=B}}var V=L.subarray(0,M),D=L.subarray(M);x=_f(V),m=_f(D),u=co(V,x,1),g=co(D,m,1)}else li(1);else{var T=E_(d)+4,_=i[T-4]|i[T-3]<<8,y=T+_;if(y>s){l&&li(0);break}o&&c(f+_),t.set(i.subarray(T,y),f),e.b=f+=_,e.p=d=y*8,e.f=h;continue}if(d>p){l&&li(0);break}}o&&c(f+131072);for(var G=(1<<x)-1,Z=(1<<m)-1,Q=d;;Q=d){var B=u[Mf(i,d)&G],K=B>>4;if(d+=B&15,d>p){l&&li(0);break}if(B||li(2),K<256)t[f++]=K;else if(K==256){Q=d,u=null;break}else{var z=K-254;if(K>264){var P=K-257,ee=jm[P];z=oi(i,d,(1<<ee)-1)+Zm[P],d+=ee}var oe=g[Mf(i,d)&Z],ce=oe>>4;oe||li(3),d+=oe&15;var D=S_[ce];if(ce>3){var ee=Km[ce];D+=Mf(i,d)&(1<<ee)-1,d+=ee}if(d>p){l&&li(0);break}o&&c(f+131072);var se=f+z;if(f<D){var Re=r-D,et=Math.min(D,se);for(Re+f<0&&li(3);f<et;++f)t[f]=n[Re+f]}for(;f<se;++f)t[f]=t[f-D]}}e.l=u,e.p=Q,e.b=f,e.f=h,u&&(h=1,e.m=x,e.d=g,e.n=m)}while(!h);return f!=t.length&&a?A_(t,0,f):t.subarray(0,f)};var P_=new Bn(0);var I_=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&li(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},L_=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function e0(i,e){var t=I_(i);return t+8>i.length&&li(6,"invalid gzip data"),C_(i.subarray(t,-8),{i:2},e&&e.out||new Bn(L_(i)),e&&e.dictionary)}var D_=typeof TextDecoder<"u"&&new TextDecoder,N_=0;try{D_.decode(P_,{stream:!0}),N_=1}catch{}var Tf=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),T=0;T<p.length;++T){var _=p.charCodeAt(T);v[T]=_>96?_-97:_>64?_-39:_+4}for(var y=0,T=0;T<p.length;++T)v[y++]=v[T]<60?n[v[T]]:(v[T]-60)*64+v[++T];return v.buffer.slice(0,y)}function l(p,v,T,_,y,M,b){var S=p.exports.sbrk,L=_+3&-4,R=S(L*y),P=S(M.length),U=new Uint8Array(p.exports.memory.buffer);U.set(M,P);var F=v(R,_,y,P,M.length);if(F==0&&b&&b(R,L,y),T.set(U.subarray(R,R+_*y)),S(R-S(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],f=0;function u(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(T){var _=T.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function g(p){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),T=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(T),y=d.length;y<p;++y)d[y]=u(_);for(var y=p;y<d.length;++y)d[y].object.postMessage({});d.length=p,URL.revokeObjectURL(_)}function x(p,v,T,_,y){for(var M=d[0],b=1;b<d.length;++b)d[b].pending<M.pending&&(M=d[b]);return new Promise(function(S,L){var R=new Uint8Array(T),P=++f;M.pending+=p,M.requests[P]={resolve:S,reject:L},M.object.postMessage({id:P,count:p,size:v,source:R,mode:_,filter:y},[R.buffer])})}function m(p){var v=p.data;self.ready.then(function(T){if(!v.id)return self.close();try{var _=new Uint8Array(v.count*v.size);l(T,T.exports[v.mode],_,v.count,v.size,v.source,T.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(y){self.postMessage({id:v.id,count:v.count,action:"reject",value:y})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,v,T,_,y){l(r,r.exports.meshopt_decodeVertexBuffer,p,v,T,_,r.exports[c[y]])},decodeIndexBuffer:function(p,v,T,_){l(r,r.exports.meshopt_decodeIndexBuffer,p,v,T,_)},decodeIndexSequence:function(p,v,T,_){l(r,r.exports.meshopt_decodeIndexSequence,p,v,T,_)},decodeGltfBuffer:function(p,v,T,_,y,M){l(r,r.exports[h[y]],p,v,T,_,r.exports[c[M]])},decodeGltfBufferAsync:function(p,v,T,_,y){return d.length>0?x(p,v,T,h[_],c[y]):a.then(function(){var M=new Uint8Array(p*v);return l(r,r.exports[h[_]],M,p,v,T,r.exports[c[y]]),M})}}})();var Hn={};Hn.supported=!0;Hn.ready=Promise.resolve();function zn(i){if(!i)throw new Error("Assertion failed")}function Fc(i){return i>>>1^-(i&1)}Hn.decodeVertexBuffer=(i,e,t,n,s)=>{zn(n[0]===160||n[0]===161);let r=n[0]&15,a=Math.min(8192/t&-16,256),o=new Uint8Array(a*t),l=r===0?t:t+t/4,c=n.length-l,h=n.slice(c,c+t),d=r===0?null:n.slice(c+t,c+l),f=1,u=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let x=0;x<e;x+=a){let m=Math.min(e-x,a),p=(m+15&-16)>>>4,v=(p+3&-4)>>>2,T=f;f+=r===0?0:t/4,o.fill(0);for(let _=0;_<t;_++){let y=_*m,M=r===0?0:n[T+(_>>>2)]>>>((_&3)<<1)&3;if(M===2)continue;if(M===3){o.set(n.subarray(f,f+m),y),f+=m;continue}let b=f;f+=v;for(let S=0;S<p;S++){let L=n[b+(S>>>2)]>>>((S&3)<<1)&3,R=u[r===0?0:M+1][L],P=y+(S<<4);if(R!==0)if(R===1){let U=f;f+=2;for(let F=0;F<16;F++){let C=F&7,k=n[U+(F>>>3)]>>>C&1;k===1&&(k=n[f++]),o[P+F]=k}}else if(R===2){let U=f;f+=4;for(let F=0;F<16;F++){let C=6-((F&3)<<1),k=n[U+(F>>>2)]>>>C&3;k===3&&(k=n[f++]),o[P+F]=k}}else if(R===4){let U=f;f+=8;for(let F=0;F<16;F++){let C=4-((F&1)<<2),k=n[U+(F>>>1)]>>>C&15;k===15&&(k=n[f++]),o[P+F]=k}}else o.set(n.subarray(f,f+16),P),f+=16}}for(let _=0;_<m;_++){let y=x+_;for(let M=0;M<t;M+=4){let b=r===0?0:d[M>>>2]&3;if(zn(b!==3),b===0)for(let S=M;S<M+4;S++){let L=Fc(o[S*m+_]),R=h[S]+L&255,P=y*t+S;i[P]=h[S]=R}else if(b===1)for(let S=M;S<M+4;S+=2){let L=Fc(o[S*m+_]+(o[(S+1)*m+_]<<8)),R=h[S]+(h[S+1]<<8);R=R+L&65535;let P=y*t+S;i[P]=h[S]=R&255,i[P+1]=h[S+1]=R>>>8}else if(b===2){let S=M,L=o[S*m+_]+(o[(S+1)*m+_]<<8)+(o[(S+2)*m+_]<<16)+(o[(S+3)*m+_]<<24),R=h[S]+(h[S+1]<<8)+(h[S+2]<<16)+(h[S+3]<<24),P=d[M>>>2]>>>4;R=R^(L>>>P|L<<32-P);let U=y*t+S;i[U]=h[S]=R&255,i[U+1]=h[S+1]=R>>>8&255,i[U+2]=h[S+2]=R>>>16&255,i[U+3]=h[S+3]=R>>>24}}}}let g=Math.max(l,r===0?32:24);if(zn(f==n.length-g),s==="OCTAHEDRAL"){zn(t===4||t===8);let x=new(t===4?Int8Array:Int16Array)(i.buffer,i.byteOffset,e*4),m=t===4?127:32767;for(let p=0;p<e*4;p+=4){let v=x[p+0],T=x[p+1],_=x[p+2];v/=_,T/=_;let y=1-Math.abs(v)-Math.abs(T),M=Math.max(-y,0);v-=v>=0?M:-M,T-=T>=0?M:-M;let b=m/Math.sqrt(v*v+T*T+y*y);x[p+0]=Math.round(v*b),x[p+1]=Math.round(T*b),x[p+2]=Math.round(y*b)}}else if(s==="QUATERNION"){zn(t===8);let x=new Int16Array(i.buffer,i.byteOffset,e*4);for(let m=0;m<e*4;m+=4){let p=x[m+3],v=p&3,T=Math.SQRT1_2/(p|3),_=x[m+0]*T,y=x[m+1]*T,M=x[m+2]*T,b=Math.sqrt(Math.max(0,1-_*_-y*y-M*M));x[m+(v+1)%4]=Math.round(_*32767),x[m+(v+2)%4]=Math.round(y*32767),x[m+(v+3)%4]=Math.round(M*32767),x[m+(v+0)%4]=Math.round(b*32767)}}else if(s==="EXPONENTIAL"){zn((t&3)===0);let x=new Uint32Array(1),m=new Float32Array(x.buffer),p=new Int32Array(i.buffer,i.byteOffset,e*(t/4)),v=new Float32Array(i.buffer,i.byteOffset,e*(t/4));for(let T=0;T<e*(t/4);T++){let _=p[T],y=_>>24,M=_<<8>>8;x[0]=y+127<<23,v[T]=m[0]*M}}else if(s==="COLOR"){zn(t===4||t===8);let x=(1<<t*2)-1,m=new(t===4?Uint8Array:Uint16Array)(i.buffer,i.byteOffset,e*4),p=new(t===4?Int8Array:Int16Array)(i.buffer,i.byteOffset,e*4);for(let v=0;v<e*4;v+=4){let T=m[v+0],_=p[v+1],y=p[v+2],M=m[v+3],S=(1<<31-Math.clz32(M)+1)-1,L=T+_-y,R=T+y,P=T-_-y,U=M&S>>1;U=U<<1|U&1;let F=x/S;m[v+0]=Math.round(L*F),m[v+1]=Math.round(R*F),m[v+2]=Math.round(P*F),m[v+3]=Math.round(U*F)}}};function tr(i,e){return i[i.offset-1-e&i.length-1]}function Gt(i,e){let t=i.offset;i[t]=e,i.offset=t+1&i.length-1}Hn.decodeIndexBuffer=(i,e,t,n)=>{zn(n[0]===225),zn(e%3===0),zn(t===2||t===4);let s;t===2?s=new Uint16Array(i.buffer):s=new Uint32Array(i.buffer);let r=e/3,a=1,o=a+r,l=n.length-16;function c(){let m=0;for(let p=0;;p+=7){let v=n[o++];if(m|=(v&127)<<p,v<128)return m}}let h=0,d=0,f=new Uint32Array(32),u=new Uint32Array(16);f.offset=0,u.offset=0;function g(m){return d+=Fc(m)}let x=0;for(let m=0;m<r;m++){let p=n[a++],v=p>>>4,T=p&15;if(v<15){let _=tr(f,(v<<1)+0),y=tr(f,(v<<1)+1),M=-1;if(T===0)M=h++,Gt(u,M);else if(T<13)M=tr(u,T);else if(T===13)M=--d,Gt(u,M);else if(T===14)M=++d,Gt(u,M);else if(T===15){let b=c();M=g(b),Gt(u,M)}Gt(f,y),Gt(f,M),Gt(f,M),Gt(f,_),s[x++]=_,s[x++]=y,s[x++]=M}else{let _=-1,y=-1,M=-1;if(T<14){let b=n[l+T],S=b>>>4,L=b&15;_=h++,S===0?y=h++:y=tr(u,S-1),L===0?M=h++:M=tr(u,L-1),Gt(u,_),S===0&&Gt(u,y),L===0&&Gt(u,M)}else{let b=n[o++];b===0&&(h=0);let S=b>>>4,L=b&15;T===14?_=h++:_=g(c()),S===0?y=h++:S===15?y=g(c()):y=tr(u,S-1),L===0?M=h++:L===15?M=g(c()):M=tr(u,L-1),Gt(u,_),(S===0||S===15)&&Gt(u,y),(L===0||L===15)&&Gt(u,M)}Gt(f,_),Gt(f,y),Gt(f,y),Gt(f,M),Gt(f,M),Gt(f,_),s[x++]=_,s[x++]=y,s[x++]=M}}};Hn.decodeIndexSequence=(i,e,t,n)=>{zn(n[0]===209),zn(t===2||t===4);let s;t===2?s=new Uint16Array(i.buffer):s=new Uint32Array(i.buffer);let r=1;function a(){let l=0;for(let c=0;;c+=7){let h=n[r++];if(l|=(h&127)<<c,h<128)return l}}let o=new Uint32Array(2);for(let l=0;l<e;l++){let c=a(),h=c&1,d=Fc(c>>>1);s[l]=o[h]+=d}};Hn.decodeGltfBuffer=(i,e,t,n,s,r)=>{let a={ATTRIBUTES:Hn.decodeVertexBuffer,TRIANGLES:Hn.decodeIndexBuffer,INDICES:Hn.decodeIndexSequence};zn(a[s]!==void 0),a[s](i,e,t,n,r)};Hn.decodeGltfBufferAsync=(i,e,t,n,s)=>{let r=new Uint8Array(i*e);return Hn.decodeGltfBuffer(r,i,e,t,n,s),Promise.resolve(r)};var t0=[{date:"2026-12-26",time:"18:00",name:"\u7C73\u6D25\u7384\u5E2B",lang:"ja",title:"KENSHI YONEZU 2026\u20132027 WORLD TOUR GHOST",city:"\u53F0\u5317",venue:"Taipei Dome"},{date:"2026-11-22",time:"18:30",name:"\u97F3\u7530\u96C5\u5247",lang:"ja",title:"\u97F3\u7530\u96C5\u5247 One Man Tour 2026",city:"\u53F0\u5317",venue:"SUB LIVE"},{date:"2026-11-01",time:"19:00",name:"Vaundy",title:"Vaundy ASIA ARENA TOUR 2026",city:"\u53F0\u5317",venue:"Taipei Arena"},{date:"2026-10-31",time:"20:00",name:"Fujii Kaze",title:"Fujii Kaze Prema World Tour \u2013 Kaohsiung",city:"\u9AD8\u96C4",venue:"\u9AD8\u96C4\u570B\u5BB6\u9AD4\u80B2\u5834"},{date:"2026-08-30",time:"18:00",name:"\u516B\u6728\u6D77\u8389",lang:"ja",title:"\u516B\u6728\u6D77\u8389 ONE-MAN LIVE 2026 in Taipei",city:"\u53F0\u5317",venue:"CLAPPER STUDIO"},{date:"2026-08-23",time:"18:00",name:"back number",title:"back number \u201CGrateful Yesterdays\u201D",city:"\u53F0\u5317",venue:"Taipei Arena"},{date:"2026-08-15",time:"18:00",name:"Eve",title:"Eve Zepp Tour 2026\u300C\u5EFB\u6B78\u300Din Taipei",city:"\u65B0\u5317",venue:"Zepp New Taipei"},{date:"2026-08-09",time:"16:00",name:"\u306A\u3068\u308A",lang:"ja",title:"natori ONE-MAN LIVE TOUR in Taipei",city:"\u53F0\u5317",venue:"\u53F0\u5317\u6D41\u884C\u97F3\u6A02\u4E2D\u5FC3"},{date:"2026-07-04",time:"18:00",name:"TK from \u51DB\u3068\u3057\u3066\u6642\u96E8",lang:"ja",title:"TK from Ling tosite sigure ASIA TOUR",city:"\u65B0\u5317",venue:"Zepp New Taipei"},{date:"2026-06-28",time:"15:00",name:"\u306A\u3068\u308A",lang:"ja",title:"\u306A\u3068\u308A ONE-MAN LIVE TOUR\u300C\u884C\u9032\u300D",city:"\u540D\u53E4\u5C4B",venue:"\u611B\u77E5\u770C\u82B8\u8853\u5287\u5834 \u5927\u30DB\u30FC\u30EB"},{date:"2026-06-27",time:"17:00",name:"\u306A\u3068\u308A",lang:"ja",title:"\u306A\u3068\u308A ONE-MAN LIVE TOUR\u300C\u884C\u9032\u300D",city:"\u540D\u53E4\u5C4B",venue:"\u611B\u77E5\u770C\u82B8\u8853\u5287\u5834 \u5927\u30DB\u30FC\u30EB"},{date:"2026-06-13",time:"17:00",name:"\u53CB\u6210\u7A7A",lang:"ja",title:"Here Comes SORA!! in Taipei",city:"\u53F0\u5317",venue:"MOONDOG"},{date:"2026-06-06",time:"18:00",name:"King Gnu",title:"King Gnu CEN+RAL Tour 2026 in Taipei",city:"\u53F0\u5317",venue:"Taipei Arena"},{date:"2026-05-30",time:"19:00",name:"\u9808\u7530\u666F\u51EA",lang:"ja",title:"SUDA KEINA TOUR 2026",city:"\u53F0\u5317",venue:"Legacy Taipei"},{date:"2026-04-26",time:"19:00",name:"ONE OK ROCK",title:"ONE OK ROCK DETOX Asia Tour 2026 in Taipei",city:"\u53F0\u5317",venue:"TAIPEI DOME"},{date:"2025-12-29",time:"11:00",name:"\u30AD\u30BF\u30CB\u30BF\u30C4\u30E4\u3001\u306A\u3068\u308A",lang:"ja",title:"FM802 ROCK FESTIVAL RADIO CRAZY 2025",city:"\u5927\u962A",venue:"\u30A4\u30F3\u30C6\u30C3\u30AF\u30B9\u5927\u962A"},{date:"2025-10-26",time:"18:00",name:"\u306A\u3068\u308A",lang:"ja",title:"natori ASIA TOUR in Taipei",city:"\u65B0\u5317",venue:"Zepp New Taipei"},{date:"2025-09-26",time:"19:30",name:"\u795E\u306F\u30B5\u30A4\u30B3\u30ED\u3092\u632F\u3089\u306A\u3044",lang:"ja",title:"\u795E\u306F\u30B5\u30A4\u30B3\u30ED\u3092\u632F\u3089\u306A\u3044 \xB7 \u53F0\u5317",city:"\u53F0\u5317",venue:"Taipei Legacy"},{date:"2025-08-30",time:"19:30",name:"\u661F\u91CE\u6E90",lang:"ja",title:"Gen Hoshino presents MAD HOPE",city:"\u53F0\u5317",venue:"TICC \u53F0\u5317\u570B\u969B\u6703\u8B70\u4E2D\u5FC3"}];var n0=[{from:"2026-09-01",to:"2026-09-05",place:"\u6C96\u7E04",en:"Okinawa",lang:"ja",art:"sea",solo:!0},{from:"2026-06-23",to:"2026-06-30",place:"\u6771\u4EAC-\u540D\u53E4\u5C4B",en:"Tokyo\u2013Nagoya",lang:"ja",art:"city",solo:!0},{from:"2025-12-22",to:"2025-12-31",place:"\u95A2\u897F",en:"Kansai",lang:"ja",art:"temple",solo:!0,star:!0}];var wf=[{id:"heart",zh:"\u9752\u6625\u8207\u5FC3\u52D5",en:"Youth and crushes",list:[{t:"\u51B0\u4E4B\u57CE\u7246",ja:"\u6C37\u306E\u57CE\u58C1",by:"\u963F\u8CC0\u6CA2\u7D05\u8336",en:"The Ramparts of Ice"},{t:"\u76F8\u53CD\u7684\u4F60\u548C\u6211",ja:"\u6B63\u53CD\u5BFE\u306A\u541B\u3068\u50D5",by:"\u963F\u8CC0\u6CA2\u7D05\u8336",en:"You and I Are Polar Opposites"},{t:"\u5800\u8207\u5BAE\u6751",ja:"\u30DB\u30EA\u30DF\u30E4",by:"HERO\u3001\u8429\u539F\u30C0\u30A4\u30B9\u30B1",en:"Horimiya"},{t:"\u548C\u5C71\u7530\u8AC7\u5834 Lv999 \u7684\u6200\u611B",ja:"\u5C71\u7530\u304F\u3093\u3068Lv999\u306E\u604B\u3092\u3059\u308B",by:"\u307E\u3057\u308D",en:"My Love Story with Yamada-kun at Lv999"},{t:"\u6AFB\u862D\u9AD8\u6821\u7537\u516C\u95DC\u90E8",ja:"\u685C\u862D\u9AD8\u6821\u30DB\u30B9\u30C8\u90E8",by:"\u8449\u9CE5\u30D3\u30B9\u30B3",en:"Ouran High School Host Club"},{t:"\u6708\u520A\u5C11\u5973\u91CE\u5D0E\u540C\u5B78",ja:"\u6708\u520A\u5C11\u5973\u91CE\u5D0E\u304F\u3093",by:"\u693F\u3044\u3065\u307F",en:"Monthly Girls\u2019 Nozaki-kun"},{t:"\u8E8D\u52D5\u9752\u6625",ja:"\u30B9\u30AD\u30C3\u30D7\u3068\u30ED\u30FC\u30D5\u30A1\u30FC",by:"\u9AD8\u677E\u7F8E\u54B2",en:"Skip and Loafer"},{t:"\u51B0\u5C6C\u6027\u7537\u5B50\u8207\u7121\u8868\u60C5\u5973\u5B50",ja:"\u6C37\u5C5E\u6027\u7537\u5B50\u3068\u30AF\u30FC\u30EB\u306A\u540C\u50DA\u5973\u5B50",by:"\u6BBF\u30F6\u8C37\u7F8E\u7531\u8A18",en:"The Ice Guy and His Cool Female Colleague"},{t:"\u87A2\u706B\u87F2\u7684\u51FA\u5AC1",ja:"\u30DB\u30BF\u30EB\u306E\u5AC1\u5165\u308A",by:"\u6A58\u30AA\u30EC\u30B3",en:"Firefly Wedding"},{t:"\u9B54\u6CD5\u6C34\u679C\u7C43",ja:"\u30D5\u30EB\u30FC\u30C4\u30D0\u30B9\u30B1\u30C3\u30C8",by:"\u9AD8\u5C4B\u5948\u6708",en:"Fruits Basket"},{t:"\u6211\u5167\u5FC3\u7684\u7CDF\u7CD5\u5FF5\u982D",ja:"\u50D5\u306E\u5FC3\u306E\u30E4\u30D0\u30A4\u3084\u3064",by:"\u685C\u4E95\u306E\u308A\u304A",en:"The Dangers in My Heart"},{t:"\u85B0\u9999\u82B1\u6735\u51DC\u7136\u7DBB\u653E",ja:"\u85AB\u308B\u82B1\u306F\u51DB\u3068\u54B2\u304F",by:"\u4E09\u9999\u898B\u30B5\u30AB",en:"The Fragrant Flower Blooms with Dignity"},{t:"\u53BB\u53C3\u52A0\u806F\u8ABC\uFF0C\u537B\u767C\u73FE\u5B8C\u5168\u6C92\u6709\u5973\u751F\u5728\u5834",ja:"\u5408\u30B3\u30F3\u306B\u884C\u3063\u305F\u3089\u5973\u304C\u3044\u306A\u304B\u3063\u305F\u8A71",by:"\u84BC\u5DDD\u306A\u306A",en:"How I Attended an All-Guy\u2019s Mixer"}]},{id:"battle",zh:"\u71B1\u8840\u8207\u6230\u9B25",en:"Battles",list:[{t:"\u5492\u8853\u8FF4\u6230",ja:"\u546A\u8853\u5EFB\u6226",by:"\u82A5\u898B\u4E0B\u3005",en:"Jujutsu Kaisen"},{t:"\u9B3C\u6EC5\u4E4B\u5203",ja:"\u9B3C\u6EC5\u306E\u5203",by:"\u543E\u5CE0\u547C\u4E16\u6674",en:"Demon Slayer: Kimetsu no Yaiba"},{t:"\u6211\u7684\u82F1\u96C4\u5B78\u9662",ja:"\u50D5\u306E\u30D2\u30FC\u30ED\u30FC\u30A2\u30AB\u30C7\u30DF\u30A2",by:"\u5800\u8D8A\u8015\u5E73",en:"My Hero Academia"},{t:"\u602A\u73788\u865F",ja:"\u602A\u7363\uFF18\u53F7",by:"\u677E\u672C\u76F4\u4E5F",en:"Kaiju No. 8"},{t:"\u9752\u4E4B\u9A45\u9B54\u5E2B",ja:"\u9752\u306E\u7953\u9B54\u5E2B",by:"\u52A0\u85E4\u548C\u6075",en:"Blue Exorcist"},{t:"\u4E0D\u6B7B\u4E0D\u904B",ja:"\u30A2\u30F3\u30C7\u30C3\u30C9\u30A2\u30F3\u30E9\u30C3\u30AF",by:"\u6238\u585A\u6176\u6587",en:"Undead Unluck"},{t:"\u5883\u754C\u89F8\u767C\u8005",ja:"\u30EF\u30FC\u30EB\u30C9\u30C8\u30EA\u30AC\u30FC",by:"\u8466\u539F\u5927\u4ECB",en:"World Trigger"},{t:"\u6771\u4EAC\u534D\u5FA9\u4EC7\u8005",ja:"\u6771\u4EAC\u30EA\u30D9\u30F3\u30B8\u30E3\u30FC\u30BA",by:"\u548C\u4E45\u4E95\u5065",en:"Tokyo Revengers"},{t:"WIND BREAKER \u9632\u98A8\u5C11\u5E74",ja:"WIND BREAKER",by:"\u306B\u3044\u3055\u3068\u308B",en:"Wind Breaker"},{t:"HUNTER\xD7HUNTER \u7375\u4EBA",ja:"HUNTER\xD7HUNTER",by:"\u51A8\u6A2B\u7FA9\u535A",en:"Hunter \xD7 Hunter"},{t:"GACHIAKUTA",ja:"\u30AC\u30C1\u30A2\u30AF\u30BF",by:"\u88CF\u90A3\u572D",en:"Gachiakuta"},{t:"\u6211\u7368\u81EA\u5347\u7D1A",ja:"\u4FFA\u3060\u3051\u30EC\u30D9\u30EB\u30A2\u30C3\u30D7\u306A\u4EF6",by:"Chugong\u3001DUBU\uFF08REDICE STUDIO\uFF09",en:"Solo Leveling"},{t:"\u81BD\u5927\u9EE8",ja:"\u30C0\u30F3\u30C0\u30C0\u30F3",by:"\u9F8D\u5E78\u4F38",en:"Dandadan"},{t:"SAKAMOTO DAYS \u5742\u672C\u65E5\u5E38",ja:"SAKAMOTO DAYS",by:"\u9234\u6728\u7950\u6597",en:"Sakamoto Days"}]},{id:"dark",zh:"\u9ED1\u6697\u8207\u751F\u5B58",en:"Dark and surviving",list:[{t:"\u6771\u4EAC\u55B0\u7A2E",ja:"\u6771\u4EAC\u55B0\u7A2E\u30C8\u30FC\u30AD\u30E7\u30FC\u30B0\u30FC\u30EB",by:"\u77F3\u7530\u30B9\u30A4",en:"Tokyo Ghoul"},{t:"\u9032\u64CA\u7684\u5DE8\u4EBA",ja:"\u9032\u6483\u306E\u5DE8\u4EBA",by:"\u8AEB\u5C71\u5275",en:"Attack on Titan"},{t:"\u93C8\u92F8\u4EBA",ja:"\u30C1\u30A7\u30F3\u30BD\u30FC\u30DE\u30F3",by:"\u85E4\u672C\u30BF\u30C4\u30AD",en:"Chainsaw Man"},{t:"\u5730\u7344\u6A02",ja:"\u5730\u7344\u697D",by:"\u8CC0\u6765\u3086\u3046\u3058",en:"Hell\u2019s Paradise"},{t:"\u7D04\u5B9A\u7684\u5922\u5E7B\u5CF6",ja:"\u7D04\u675F\u306E\u30CD\u30D0\u30FC\u30E9\u30F3\u30C9",by:"\u767D\u4E95\u30AB\u30A4\u30A6\u3001\u51FA\u6C34\u307D\u3059\u304B",en:"The Promised Neverland"},{t:"\u4F86\u81EA\u6DF1\u6DF5",ja:"\u30E1\u30A4\u30C9\u30A4\u30F3\u30A2\u30D3\u30B9",by:"\u3064\u304F\u3057\u3042\u304D\u3072\u3068",en:"Made in Abyss"},{t:"\u611A\u8005\u4E4B\u591C",ja:"\u30D5\u30FC\u30EB\u30CA\u30A4\u30C8",by:"\u5B89\u7530\u4F73\u6F84",en:"Fool Night"},{t:"\u5149\u901D\u53BB\u7684\u590F\u5929",ja:"\u5149\u304C\u6B7B\u3093\u3060\u590F",by:"\u30E2\u30AF\u30E2\u30AF\u308C\u3093",en:"The Summer Hikaru Died"},{t:"86-\u4E0D\u5B58\u5728\u7684\u6230\u5340-",ja:"86\u2015\u30A8\u30A4\u30C6\u30A3\u30B7\u30C3\u30AF\u30B9\u2015",by:"\u5B89\u91CC\u30A2\u30B5\u30C8",en:"86 Eighty-Six"},{t:"\u672B\u65E5\u6642\u5728\u505A\u4EC0\u9EBC\uFF1F\u6709\u6C92\u6709\u7A7A\uFF1F\u53EF\u4EE5\u4F86\u62EF\u6551\u55CE\uFF1F",ja:"\u7D42\u672B\u306A\u306B\u3057\u3066\u307E\u3059\u304B\uFF1F \u5FD9\u3057\u3044\u3067\u3059\u304B\uFF1F \u6551\u3063\u3066\u3082\u3089\u3063\u3066\u3044\u3044\u3067\u3059\u304B\uFF1F",by:"\u67AF\u91CE\u745B",en:"WorldEnd"}]},{id:"journey",zh:"\u5947\u5E7B\u8207\u65C5\u9014",en:"Fantasy and journeys",list:[{t:"\u846C\u9001\u7684\u8299\u8389\u84EE",ja:"\u846C\u9001\u306E\u30D5\u30EA\u30FC\u30EC\u30F3",by:"\u5C71\u7530\u9418\u4EBA\u3001\u30A2\u30D9\u30C4\u30AB\u30B5",en:"Frieren: Beyond Journey\u2019s End"},{t:"\u8FF7\u5BAE\u98EF",ja:"\u30C0\u30F3\u30B8\u30E7\u30F3\u98EF",by:"\u4E5D\u4E95\u8AD2\u5B50",en:"Delicious in Dungeon"},{t:"\u5947\u8AFE\u4E4B\u65C5",ja:"\u30AD\u30CE\u306E\u65C5",by:"\u6642\u96E8\u6CA2\u6075\u4E00",en:"Kino\u2019s Journey"},{t:"\u95DC\u65BC\u6211\u8F49\u751F\u8B8A\u6210\u53F2\u840A\u59C6\u9019\u6A94\u4E8B",ja:"\u8EE2\u751F\u3057\u305F\u3089\u30B9\u30E9\u30A4\u30E0\u3060\u3063\u305F\u4EF6",by:"\u4F0F\u702C",en:"That Time I Got Reincarnated as a Slime"}]},{id:"mystery",zh:"\u63A8\u7406\u8207\u7955\u5BC6",en:"Mysteries and secrets",list:[{t:"\u85E5\u5E2B\u5C11\u5973\u7684\u7368\u8A9E",ja:"\u85AC\u5C4B\u306E\u3072\u3068\u308A\u3054\u3068",by:"\u65E5\u5411\u590F",en:"The Apothecary Diaries"},{t:"\u6B7B\u4EA1\u7B46\u8A18\u672C",ja:"DEATH NOTE",by:"\u5927\u5834\u3064\u3050\u307F\u3001\u5C0F\u7551\u5065",en:"Death Note"},{t:"SHADOWS HOUSE-\u5F71\u5B85-",ja:"\u30B7\u30E3\u30C9\u30FC\u30CF\u30A6\u30B9",by:"\u30BD\u30A6\u30DE\u30C8\u30A6",en:"Shadows House"},{t:"ACCA13\u5340\u76E3\u5BDF\u8AB2",ja:"ACCA13\u533A\u76E3\u5BDF\u8AB2",by:"\u30AA\u30CE\u30FB\u30CA\u30C4\u30E1",en:"ACCA: 13-Territory Inspection Dept."},{t:"\u9D28\u4E43\u6A4B\u8AD6\u7684\u7981\u5FCC\u63A8\u7406",ja:"\u9D28\u4E43\u6A4B\u30ED\u30F3\u306E\u7981\u65AD\u63A8\u7406",by:"\u5929\u91CE\u660E",en:"Ron Kamonohashi\u2019s Forbidden Deductions"},{t:"\u3010\u6211\u63A8\u7684\u5B69\u5B50\u3011",ja:"\u3010\u63A8\u3057\u306E\u5B50\u3011",by:"\u8D64\u5742\u30A2\u30AB\u3001\u6A2A\u69CD\u30E1\u30F3\u30B4",en:"Oshi no Ko"}]},{id:"comedy",zh:"\u8D85\u80FD\u8207\u7206\u7B11",en:"Powers and laughs",list:[{t:"\u9F4A\u6728\u6960\u96C4\u7684\u707D\u96E3",ja:"\u6589\u6728\u6960\u96C4\u306E\u03A8\u96E3",by:"\u9EBB\u751F\u5468\u4E00",en:"The Disastrous Life of Saiki K."},{t:"\u8DEF\u4EBA\u8D85\u80FD100",ja:"\u30E2\u30D6\u30B5\u30A4\u30B3100",by:"ONE",en:"Mob Psycho 100"},{t:"\u4E00\u62F3\u8D85\u4EBA",ja:"\u30EF\u30F3\u30D1\u30F3\u30DE\u30F3",by:"ONE\u3001\u6751\u7530\u96C4\u4ECB",en:"One-Punch Man"},{t:"\u808C\u8089\u9B54\u6CD5\u4F7F-MASHLE-",ja:"\u30DE\u30C3\u30B7\u30E5\u30EB-MASHLE-",by:"\u7532\u672C\u4E00",en:"Mashle: Magic and Muscles"}]},{id:"passion",zh:"\u904B\u52D5\u3001\u97F3\u6A02\u8207\u65E5\u5E38",en:"Sports, music and everyday life",list:[{t:"\u6392\u7403\u5C11\u5E74!!",ja:"\u30CF\u30A4\u30AD\u30E5\u30FC!!",by:"\u53E4\u8218\u6625\u4E00",en:"Haikyu!!"},{t:"\u5F37\u98A8\u5439\u62C2",ja:"\u98A8\u304C\u5F37\u304F\u5439\u3044\u3066\u3044\u308B",by:"\u4E09\u6D66\u3057\u3092\u3093",en:"Run with the Wind"},{t:"\u5931\u61B6\u6295\u6355",ja:"\u5FD8\u5374\u30D0\u30C3\u30C6\u30EA\u30FC",by:"\u307F\u304B\u308F\u7D75\u5B50",en:"Oblivion Battery"},{t:"\u5B64\u7368\u6416\u6EFE\uFF01",ja:"\u307C\u3063\u3061\u30FB\u3056\u30FB\u308D\u3063\u304F\uFF01",by:"\u306F\u307E\u3058\u3042\u304D",en:"Bocchi the Rock!"},{t:"\u53BB\u5531\u5361\u62C9OK\u5427\uFF01",ja:"\u30AB\u30E9\u30AA\u30B1\u884C\u3053\uFF01",by:"\u548C\u5C71\u3084\u307E",en:"Let\u2019s Go Karaoke!"},{t:"\u67DA\u6728\u5BB6\u7684\u56DB\u5144\u5F1F",ja:"\u67DA\u6728\u3055\u3093\u3061\u306E\u56DB\u5144\u5F1F\u3002",by:"\u85E4\u6CA2\u5FD7\u6708",en:"The Yuzuki Family\u2019s Four Sons"}]}];var i0=new vt,O_=new I(0,1,0),s0=i=>i*i*(3-2*i),U_=i=>1-(1-i)**3;function a0(i,e,t){return new rt({side:gt,uniforms:{t:{value:i},env:e,gone:{value:-1},hot:{value:-1}},vertexShader:`attribute vec4 color;uniform float gone,hot;varying vec2 u;varying vec3 c,n,w;varying float g;
      void main(){float id=floor(color.a*255.+.5);u=uv;c=color.rgb;g=abs(id-hot)<.5?1.:0.;vec4 p=modelMatrix*vec4(position,1.);p.x-=g*.014;w=p.xyz;n=mat3(modelMatrix)*normal;
        gl_Position=abs(id-gone)<.5?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*p;}`,fragmentShader:`uniform sampler2D t;varying vec2 u;varying vec3 c,n,w;varying float g;${t}
      void main(){vec3 V=normalize(cameraPosition-w),N=normalize(n);if(dot(N,V)<0.)N=-N;vec3 q=c/(1.+1.2*max(0.,max(c.r,c.g)-.34)),a=pow(texture2D(t,u).rgb,vec3(2.2))*q*(2.5+g*.7);
        float f=pow(1.-clamp(dot(N,V),0.,1.),5.);a+=mirrorAt(w,reflect(-V,N),3.4)*(.035+.35*f)*smoothstep(.02,.30,max(c.r,c.b));gl_FragColor=vec4(pow(min(a,vec3(1.)),vec3(1./2.2)),1.);}`})}function uo(i,e,t,n){return new rt({side:gt,uniforms:{t:{value:i},env:e,lit:{value:0},base:{value:.4},gloss:{value:n}},vertexShader:"varying vec2 u;varying vec3 n,w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D t;uniform float lit,gloss,base;varying vec2 u;varying vec3 n,w;${t}
      void main(){vec3 V=normalize(cameraPosition-w),N=normalize(n);if(dot(N,V)<0.)N=-N;vec3 a=pow(texture2D(t,u).rgb,vec3(2.2));float nv=clamp(dot(N,V),0.,1.);
        vec3 l=mix(vec3(1.,.90,.78)*base,vec3(1.,.965,.92)*(.52+.46*nv),lit);a=a*l+mirrorAt(w,reflect(-V,N),2.6)*(gloss+.5*pow(1.-nv,5.))*(.4+.6*lit);gl_FragColor=vec4(pow(min(a,vec3(1.)),vec3(1./2.2)),1.);}`})}function Ts(i,e,t,n,s){let r=new St,a=[i,i.clone().add(e),i.clone().add(e).add(t),i.clone().add(t)];return r.setAttribute("position",new ct(a.flatMap(o=>[o.x,o.y,o.z]),3)),r.setAttribute("normal",new ct([0,0,0,0].flatMap(()=>s),3)),r.setAttribute("uv",new ct([n[0],0,n[1],0,n[1],1,n[0],1],2)),r.setIndex([0,1,2,0,2,3]),r}var k_=i=>{let e=new xn(i);return e.colorSpace=Nt,e.anisotropy=8,e},Oc=(i,e,t)=>{let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let s=new xn(n);return s.colorSpace=Nt,s.anisotropy=8,s},r0,B_,z_,H_;function Ef(i,e,t,n,s){let[r,,,a,o,l]=i,c=r==="m",h=new Pt,d=(M,b,S)=>new I(M,b,S),f=uo(e,t,n,c?.03:r==="cd"?.075:.028),u=r==="lp"?12:r==="cd"?52:102,g=r==="lp"?900:r==="cd"?660:690,x=g*2+u,m=g/x,p=(g+u)/x,v=c?[0,m]:[p,1],T=c?[p,1]:[0,m],_=[m,p],y=(M,b)=>{let S=new ut(M,b);return S.renderOrder=6,h.add(S),S};if(y(Ts(d(-a/2,-o/2,l/2),d(a,0,0),d(0,o,0),v,[0,0,1]),f),y(Ts(d(a/2,-o/2,-l/2),d(-a,0,0),d(0,o,0),s?[0,1]:T,[0,0,-1]),s?uo(k_(s),t,n,.028):f),y(c?Ts(d(a/2,-o/2,l/2),d(0,0,-l),d(0,o,0),_,[1,0,0]):Ts(d(-a/2,-o/2,-l/2),d(0,0,l),d(0,o,0),_,[-1,0,0]),f),c){r0??=Oc((L,R,P)=>{L.fillStyle="#f1e6d2",L.fillRect(0,0,R,P);for(let U=0;U<R;U+=2)L.fillStyle=`rgba(120,90,60,${.05+U*7%11/90})`,L.fillRect(U,0,1,P)},128,16);let M=uo(r0,t,n,0),b=.0018,S=l/2-5e-4;y(Ts(d(-a/2+b,-o/2+b,-S),d(0,0,2*S),d(0,o-2*b,0),[0,1],[-1,0,0]),M);for(let L of[1,-1]){let R=y(Ts(d(a/2,L*(o/2-b),L*S),d(0,0,-L*2*S),d(-a+b,0,0),[0,1],[0,L,0]),M);R.material=M}}else{let M=y(Ts(d(a/2,-o/2,l/2),d(0,0,-l),d(0,o,0),[_[0]+.001,_[0]+.002],[1,0,0]),f);for(let B of[1,-1])y(Ts(d(-a/2,B*o/2,B*l/2),d(a,0,0),d(0,0,-B*l),[_[0]+.001,_[0]+.002],[0,B,0]),f);M.renderOrder=6;let b=r==="lp",S=b?a*.479:.06,L=b?B_??=Oc((B,W)=>{let V=W/2;B.fillStyle="#0d0d11",B.fillRect(0,0,W,W);for(let D=88;D<V;D+=2.4)B.strokeStyle=`rgba(255,255,255,${.035+.045*(Math.sin(D*.33)>.2)+.05*(Math.sin(D*.061)>.93)})`,B.lineWidth=1.1,B.beginPath(),B.arc(V,V,D,0,7),B.stroke();for(let D of[.6,3.7]){let G=B.createConicGradient(D,V,V);G.addColorStop(0,"rgba(255,255,255,0)"),G.addColorStop(.05,"rgba(255,255,255,.20)"),G.addColorStop(.1,"rgba(255,255,255,0)"),G.addColorStop(1,"rgba(255,255,255,0)"),B.fillStyle=G,B.fillRect(0,0,W,W)}},1024,1024):z_??=Oc((B,W)=>{let V=W/2,D=B.createConicGradient(.3,V,V);["#dfe4ea","#f4d6e6","#cfe8f4","#e6f2cf","#f7f7f9","#c9cfd8","#dfe4ea","#d3e6f6","#f3e2c8","#e7d6f3","#f6f7f9","#cdd3dc","#dfe4ea"].forEach((G,Z)=>D.addColorStop(Z/12,G)),B.fillStyle=D,B.fillRect(0,0,W,W);for(let G=150;G<V;G+=5)B.strokeStyle="rgba(255,255,255,.10)",B.beginPath(),B.arc(V,V,G,0,7),B.stroke()},768,768),R=new Pt,P=new ut(new za(b?.0036:.0075,S,96,1),uo(L,t,n,b?.05:.16)),U=new zr(b?.05:.023,64),F=U.attributes.uv;P.renderOrder=6;for(let B=0;B<F.count;B++)F.setXY(B,v[0]+(v[1]-v[0])*(.22+.56*F.getX(B)),.22+.56*F.getY(B));let C=new ut(U,f);if(C.position.z=4e-4,C.renderOrder=6,R.add(P,C),!b){let B=new ut(new zr(.0076,40),uo(H_??=Oc((W,V,D)=>{W.fillStyle="#e9e4da",W.fillRect(0,0,V,D)},128,16),t,n,.1));B.position.z=7e-4,B.renderOrder=6,R.add(B)}let k=P.clone();k.rotation.y=Math.PI,k.position.z=-3e-4,R.add(k),h.add(R),h.userData.disc=R,h.userData.slide=b?.148:.066,h.userData.clip=a/2}return h.userData.mats=new Set,h.traverse(M=>{M.material&&h.userData.mats.add(M.material)}),h.userData.size=[a,o,l],h.userData.map=e,s&&h.traverse(M=>{M.material?.uniforms.t.value.image===s&&(h.userData.rear=M.material.uniforms.t.value)}),h}var o0=i=>{let e=t=>new I(i[t],i[t+1],i[t+2]);return{p:e(6),q:new vt().setFromRotationMatrix(new Oe().makeBasis(e(9),e(12),e(15)))}};function l0(i,e,t,n,s){let r=s0(Math.min(1,n/.34)),a=s0(Math.max(0,(n-.24)/.76)),o=e.p.clone();o.x-=i.userData.reach*r;let l=Math.sin(a*Math.PI)*.045;i.position.lerpVectors(o,t.p,a),i.position.y+=l,i0.setFromAxisAngle(O_,s),i.quaternion.slerpQuaternions(e.q,t.q.clone().multiply(i0),a);for(let c of i.userData.mats)c.uniforms.lit.value=a}function c0(i,e){let t=i.userData.disc;if(!t)return;let n=U_(e);t.position.x=i.userData.slide*n,t.rotation.z=-Math.PI*1.25*n,t.visible=e>.001}var Uc={LIFE:{moves:{"1":[1.26,3.37,.692],"2":[1.24951,3.35835,.81744],"3":[1.41,3.57,.825],"4":[1.40376,3.55826,.9314],"5":[.02,4.91,.925],"6":[.02197,4.9003,1.057],"7":[1.555,4.89,1.71824],"8":[.3,4.63,.82],"9":[.3,4.63,.7696],"10":[.3,4.63,.82],"11":[.3,4.63,.796],"12":[0,5,3.24],"13":[0,5,3.24],"14":[1.485,3.18854,1.8405],"15":[1.497,2.33453,1.8135]},flames:[[.35,2.71,.672,1],[-.49,4.93,1.1595,1],[-.27,4.93,1.1595,1],[-.38,4.93,1.1979,1],[-1.55,2.245,1.4798,.92],[-1.55,2.395,1.4798,.92]],lamp:[.05,3.15,3.76803]},STARS:[[12.83,88,11.63,.14],[-68.01,88,54.5,.2],[-12.13,88,37.66,.2],[9.04,88,45.15,.1],[12.24,88,42.86,.2],[-60.39,88,46.74,.1],[17.85,88,35.31,.28],[41.58,88,33.68,.28],[-48.03,88,50.33,.1],[11.16,88,36.84,.2],[34.42,88,24.26,.1],[-57.29,88,31.16,.2],[-52.2,88,34.92,.1],[69.3,88,13.11,.2],[-23.98,88,27.56,.28],[11.98,88,33.18,.1],[24.62,88,12.22,.2],[22.07,88,61.63,.28],[-32.31,88,29.45,.2],[-71.62,88,33.47,.14],[16.64,88,35.17,.14],[40.23,88,15.86,.14],[-15.32,88,57.59,.28],[-62.91,88,32.81,.2],[54.6,88,23.76,.28],[72.97,88,45.18,.28],[68.66,88,17,.14],[-52.31,88,43.9,.1],[-2.26,88,40.22,.2],[-32.71,88,16.72,.2],[16.47,88,25.89,.14],[28.57,88,36.32,.1],[67.78,88,45.07,.28],[-15.29,88,29.89,.28],[20.14,88,12.3,.1],[72.7,88,32.35,.1],[-23.99,88,11.79,.1],[10.02,88,37.44,.2],[17.06,88,12.73,.14],[17.11,88,16.87,.2],[-3.88,88,15.11,.28],[73.97,88,33.7,.28],[-28.22,88,16.64,.2],[36.05,88,34.37,.14],[2.45,88,19.88,.2],[-53.01,88,37.79,.1],[38.72,88,24.8,.1],[29.43,88,22.84,.2],[-41.58,88,37.7,.2],[20.47,88,41.5,.14],[45.91,88,52.37,.14],[-45.01,88,35.12,.1],[73.44,88,50.88,.28],[-36.12,88,45.7,.2],[-7.92,88,58.66,.2],[68.25,88,28.33,.14],[-24.34,88,34.58,.1],[-3.08,88,43.61,.1],[50.2,88,15.35,.28],[42.35,88,48.76,.28],[58.35,88,32,.2],[-61.99,88,59.15,.28],[-5.53,88,48.4,.1],[33.72,88,18.01,.14],[-5.2,88,43.76,.28],[23.59,88,27.57,.14],[-71.79,88,51.37,.1],[3.99,88,58.48,.28],[72.98,88,19.32,.14],[-70.8,88,20.28,.14],[39.55,88,26.28,.28],[50.13,88,12.23,.2],[47.26,88,36.39,.14],[4.77,88,36.75,.1],[55.92,88,50.15,.1],[41.41,88,16.94,.14],[-3.98,88,47.44,.1],[-26.1,88,36.47,.28],[42.64,88,14.62,.1],[-37.73,88,23.68,.1],[39,88,57.36,.28],[-26.16,88,60.59,.14],[28.91,88,32.97,.28],[1.16,88,22.13,.2],[63.42,88,56.32,.14],[51,88,16.27,.1],[-16.15,88,25.75,.14],[-10.75,88,20.27,.2],[-51.83,88,46.95,.2],[-53.55,88,55.79,.28],[-42.06,88,59.48,.28],[57.74,88,17.63,.14],[-50.78,88,31.87,.28],[-24.13,88,19.37,.2],[-61.17,88,28.4,.2],[8.11,88,32.34,.1],[-30.68,88,59.92,.1],[72.76,88,50.78,.1],[-62.39,88,23.41,.14],[-34.43,88,15.87,.28],[52.44,88,44.83,.2],[-14.11,88,37.44,.28],[30.06,88,13.74,.1],[44.94,88,18.72,.1],[-61.72,88,22.81,.14],[-65.01,88,54.73,.28],[-73.27,88,61.7,.28],[64,88,23.2,.14],[-68.52,88,46.61,.1],[70.38,88,22.88,.14],[-44.73,88,25.54,.2],[4.66,88,19.91,.28],[-22.95,88,9.96,.2],[-69.46,88,9.98,.14],[2.14,88,22.02,.28],[-59.06,88,52.4,.28],[23.48,88,37.93,.28],[70.55,88,25.31,.14],[72.37,88,27.16,.14],[-14.3,88,27.42,.1],[18.82,88,55.63,.28],[-50.51,88,13.48,.28],[55.58,88,44.54,.2],[14.82,88,45.71,.1],[-6.08,88,17.35,.28],[-74.46,88,28.3,.2],[70.89,88,37.99,.14],[-69.83,88,55.77,.14],[-17.76,88,34.16,.14],[-37.77,88,50.14,.1],[-35.37,88,13.76,.28],[13.02,88,29.88,.2],[-29.36,88,21.34,.14],[23.63,88,46.95,.28],[39.65,88,47.2,.28],[-52.58,88,47.38,.14],[58.79,88,42.25,.14],[61.48,88,48.9,.1],[48.96,88,39.96,.14],[-62.24,88,11.22,.2],[68.93,88,28.96,.28],[8.78,88,42.27,.14],[-1.61,88,9.18,.1],[37.24,88,35.66,.1],[35.52,88,22.37,.1],[51.92,88,21.44,.14],[-40.39,88,43.45,.28],[-.91,88,29.28,.28],[61.57,88,24.23,.1],[17.55,88,43.07,.1],[14.96,88,26.58,.2],[18.17,88,16.07,.28],[25.8,88,45.69,.28],[-31.37,88,36.38,.28],[-5.12,88,49.66,.14],[-28.25,88,13.55,.28],[-72.37,88,33.33,.28],[74.1,88,29.5,.14],[-63.81,88,13.79,.2],[67.91,88,16.03,.2],[-40.29,88,56.58,.28],[-15.89,88,17.43,.28],[27.24,88,30.49,.14],[-12.57,88,28.93,.1],[51.03,88,9.09,.2],[50.87,88,15.36,.14],[31.95,88,56.78,.2],[-37.02,88,12.44,.28],[-20.89,88,31.69,.2],[53.14,88,23.87,.1],[50.2,88,24.14,.14],[-37.6,88,23.08,.2],[-46.52,88,28.79,.28],[57.64,88,52.03,.28],[62.01,88,58.86,.14],[32.94,88,11.62,.28],[21.67,88,24.17,.1],[61.79,88,38.16,.14],[-4.17,88,27.21,.2],[-36.64,88,48.15,.2],[-14.07,88,21.65,.28],[8.6,88,29.9,.14],[21.48,88,12.98,.28],[7.56,88,33.01,.2],[-54.06,88,19.2,.1],[-48.8,88,38.46,.2],[-39.13,88,22.69,.14],[58.09,88,48.73,.28],[-17.57,88,48.53,.14],[-18.47,88,26.92,.1],[-.28,88,39.44,.2],[-56.12,88,35.68,.14],[-17.32,88,43.23,.28],[68.09,88,53.98,.1],[-55.91,88,31.54,.28],[70.24,88,34.96,.1],[-16.27,88,58.12,.28],[70.84,88,22.17,.1],[-41.43,88,17.06,.1],[66.22,88,47.25,.28],[-74.8,88,15.66,.1],[21.83,88,25.1,.14],[18.97,88,37,.28],[29.79,88,14.94,.1],[-29.95,88,59.01,.14],[-16.79,88,20.85,.1],[-73.43,88,24.98,.28],[-33.21,88,25.77,.14],[-37.94,88,59.91,.2],[-66.7,88,19.29,.28],[-62.84,88,21.08,.28],[63.77,88,21.02,.1],[29.37,88,47.07,.2],[27.39,88,19.5,.2],[35.87,88,35.76,.14],[-.65,88,19.62,.14],[39.07,88,24.63,.28],[16.51,88,56.51,.28],[-12.45,88,44.26,.14],[63.29,88,11.88,.1],[71.12,88,16.52,.1],[31.48,88,18.76,.28],[59.73,88,55.83,.1],[74.63,88,58.37,.2],[3.72,88,33.78,.2],[24.66,88,29.07,.2],[72.75,88,32.45,.1],[-74.57,88,23.83,.2],[-11.97,88,55.91,.14],[-17.98,88,49.74,.2],[48.3,88,31.92,.1]],ITEMS:[["\u6F14\u5531\u6703\u7968\u6839",-1.63,2.215,1.565,-1.51,3.145,2.175],["\u8774\u8776\u6A19\u672C",-1.63,3.14,1.75,-1.6,3.44,2.11],["\u661F\u661F\u756B",-1.63,3.36,1.95,-1.6,3.66,2.29],["\u82B1\u6735\u756B",-1.63,3.75,1.82,-1.6,4.09,2.22],["\u8449\u5B50\u756B",-1.63,2.585,1.245,-1.6,2.855,1.555],["\u5C0F\u9CE5\u6D77\u5831",-1.63,1.97,1.985,-1.6,2.19,2.275],["\u5531\u7247\u6D77\u5831",-1.63,3.57,1.95,-1.6,3.81,2.29],["\u6D77\u6D6A\u6D77\u5831",-1.63,4.085,1.955,-1.6,4.335,2.305],["\u6E56\u7684\u6D77\u5831",-1.63,4.27,1.365,-1.6,4.61,1.835],["\u661F\u5716",-1.63,2.84,1.3,-1.6,3,1.52],["\u8336\u82B1\u660E\u4FE1\u7247",-1.63,2.73,.97,-1.6,2.95,1.29],["\u591C\u665A\u660E\u4FE1\u7247",-1.63,2.995,.98,-1.6,3.165,1.22],["\u98A8\u666F\u660E\u4FE1\u7247",-1.63,3.2,1.045,-1.6,3.44,1.215],["\u5C0F\u9CE5\u660E\u4FE1\u7247",-1.63,3.47,.98,-1.6,3.65,1.24],["\u6708\u76F8\u660E\u4FE1\u7247",-1.63,3.705,1.01,-1.6,3.875,1.25],["\u9580\u908A\u661F\u5716",-1.63,1.14,1.79,-1.6,1.42,2.19],["\u9580\u908A\u8336\u82B1\u6D77\u5831",-1.63,1.02,1.23,-1.6,1.38,1.71],["\u9580\u908A\u5531\u7247\u6D77\u5831",-1.63,.75,1.75,-1.6,1.01,2.11],["\u9580\u908A\u591C\u666F\u6D77\u5831",-1.63,.64,1.26,-1.6,.92,1.64],["\u9580\u908A\u6E56\u666F\u756B",1.6,1.27,1.13,1.64,1.65,1.6],["\u9580\u908A\u8449\u5B50\u756B",1.6,.8,1.81,1.64,1.16,2.23],["\u9580\u908A\u82B1\u6735\u756B",1.6,.79,1.31,1.64,1.21,1.81],["\u9580\u908A\u8774\u8776\u756B",1.6,.4,1.62,1.64,.76,2.06],["\u4E7E\u71E5\u82B1",-1.63,3.37,1.68,-1.6,3.61,1.92],["\u58C1\u71C8",-1.63,2.22,1.28,-1.5,2.42,1.52],["\u5E8A",-1.61,2.93,.48,-.65,4.17,.6],["\u6795\u982D",-1.54,4.52,.56,-1.06,4.72,.84],["\u639B\u6BEF",-1.605,4.88,.88,-.605,4.98,2.36],["\u71ED\u53F0",-.51,4.9,.92,-.25,4.96,1.2],["\u671B\u9060\u93E1",-.42,4.4,1,-.12,4.85,1.42],["\u5C0F\u5154\u5B50",-.035,4.86,.925,.075,4.96,1.095],["\u73BB\u7483\u676F\u8207\u975E\u6D32\u83CA",-.195,4.855,.925,-.075,4.955,1.135],["\u73BB\u7483\u74F6",.17,4.89,.91,.27,4.97,1.09],["\u5F69\u8272\u73BB\u7483\u6AAF\u71C8",.28,4.66,.76,.58,4.86,1.16],["\u96FB\u8166",.81,4.73,.88,1.53,4.77,1.3],["\u6C99\u6F0F",.26,4.59,.756,.34,4.67,.884],["\u7CBE\u88DD\u66F8",.323,4.43,.759,.503,4.57,.811],["\u9375\u76E4",.91,4.46,.76,1.29,4.6,.8],["\u6905\u5B50",.66,4.05,.2,1.14,4.37,1.04],["\u73BB\u7483\u7F69\u6708\u4EAE",1.305,4.84,1.63,1.475,4.94,1.87],["\u6E3E\u5929\u5100",1.495,4.84,1.63,1.615,4.94,1.79],["\u6E56\u666F\u5C0F\u756B",1.33,4.96,1.99,1.59,5,2.35],["\u66F8\u67B6\u4E0A\u5C64",1.42,2.55,2.16,1.55,3.9,2.42],["\u66F8\u67B6\u4E2D\u5C64",1.42,2.5,1.8,1.55,4,2.05],["\u66F8\u67B6\u4E0B\u5C64",1.42,2.6,1.4,1.55,4.2,1.65],["\u5531\u7247\u6A5F",1.23,2.86,.71,1.59,3.34,.81],["\u99AC\u514B\u676F",.71,2.625,.595,.82,2.725,.695],["\u5C0F\u82B1\u675F",.475,2.675,.62,.665,2.835,.95],["\u881F\u71ED",.32,2.68,.59,.38,2.74,.73],["\u66F8\u5806",-.59,3,-.01,-.25,3.24,.21],["\u8568\u985E",-.72,2.1,.02,-.32,2.5,.42],["\u5782\u4E0B\u4F86\u7684\u76C6\u683D",1.39,2.36,1.45,1.63,2.6,2.42],["\u9E7F\u89D2\u8568",1.35,1.22,1.68,1.63,1.72,2.25],["\u5C0F\u9E7F\u89D2\u8568",1.45,2.74,1.04,1.63,3.06,1.36],["\u9738\u738B\u9CF3\u68A8",-1.07,2.405,.65,-.79,2.685,.83],["\u6F02\u6D41\u6728\u8207\u7A7A\u6C23\u9CF3\u68A8",1.49,2.26,1.06,1.63,2.72,1.28],["\u9285\u5708\u7A7A\u6C23\u9CF3\u68A8",1.41,3.84,1.09,1.59,4.02,1.27],["\u8C9D\u6BBC\u7A7A\u6C23\u9CF3\u68A8",.068,4.875,.92,.168,4.975,1.02],["\u65C5\u884C\u6A5F\u7968",-1.63,3.25,1.33,-1.58,4.25,1.68],["\u7FBD\u6BDB\u5C0F\u7AF9\u7C43",1.46,3.17,1.05,1.64,3.43,1.36],["\u7AF9\u7DE8\u5C0F\u63D0\u7C43",1.42,2.37,1.415,1.64,2.74,1.68],["\u9802\u91DD\u82B1\u74F6",1.443,3.46,1.41,1.493,3.53,1.47],["\u7DDA\u8EF8",1.445,3.681,1.81,1.505,3.781,1.87],["\u8FF7\u4F60\u8336\u5177",1.43,3.354,1.811,1.55,3.474,1.859],["\u5C0F\u9054\u6469",1.453,3.155,1.811,1.517,3.223,1.875],["\u706B\u67F4\u76D2\u62BD\u5C5C",1.452,2.3,1.412,1.504,2.36,1.468],["\u5C0F\u6728\u5076",1.47,2.311,1.81,1.51,2.391,1.89],["\u770B\u904E\u7684\u52D5\u756B",1.425,2.619,1.808,1.535,2.809,1.856],["\u5C0F\u4ED9\u4EBA\u638C",1.482,3.482,2.17,1.532,3.582,2.25],["\u5531\u7247\u6AC3\u65C1\u7684\u9ED1\u81A0",1.2,2.65,0,1.62,2.83,.33],["\u91D1\u5C6C\u6A39\u8207\u540A\u98FE",.525,4.545,.745,.905,4.765,1.165],["\u6F14\u5531\u6703\u6BDB\u5DFE",-1.63,.62,.03,-1.28,2.22,1.05],["\u96FB\u8166\u4E3B\u6A5F",1.255,4.53,0,1.47,4.95,.395],["\u7DA0\u8272\u96F6\u98DF\u5305",1.27,4.56,.395,1.42,4.665,.575],["\u6708\u76F8\u9418",-.21,4.95,3.03,.21,4.99,3.45],["\u99AC\u8CFD\u514B\u71C8",-.11,2.99,2.19,.21,3.31,2.67],["\u884C\u674E\u7BB1",-1.488,2.366,.014,-.752,2.754,.665],["\u5C0F\u9CE5",1.17,3.278,.679,1.572,3.732,1.153],["\u65E5\u8A18\u672C",.245,2.245,.601,.815,2.675,.646]],BOOKS:[["m",0,1,.115,.176,.015,1.53632,1.9019,-3.9975,-1,0,0,0,1,0,0,0,-1,[2,1958,66,2056],[2,1286,44,1616],[70,1958,134,2056]],["m",0,2,.115,.176,.017,1.53482,1.9019,-3.9808,-1,0,0,0,1,0,0,0,-1,[138,1958,202,2056],[48,1286,90,1616],[206,1958,270,2056]],["m",0,3,.115,.176,.0158,1.53604,1.9019,-3.9637,-1,0,0,0,1,0,0,0,-1,[274,1958,338,2056],[94,1286,136,1616],[342,1958,406,2056]],["m",0,4,.115,.176,.0177,1.53606,1.9019,-3.94625,-1,0,0,0,1,0,0,0,-1,[410,1958,474,2056],[140,1286,182,1616],[478,1958,542,2056]],["m",0,5,.115,.176,.0165,1.5346,1.9019,-3.92845,-1,0,0,0,1,0,0,0,-1,[546,1958,610,2056],[186,1286,228,1616],[614,1958,678,2056]],["m",0,6,.115,.176,.0153,1.53591,1.9019,-3.91185,-1,0,0,0,1,0,0,0,-1,[682,1958,746,2056],[232,1286,274,1616],[750,1958,814,2056]],["m",0,7,.115,.176,.0173,1.5346,1.9019,-3.89485,-1,0,0,0,1,0,0,0,-1,[818,1958,882,2056],[278,1286,320,1616],[886,1958,950,2056]],["m",0,8,.115,.176,.016,1.53649,1.9019,-3.8775,-1,0,0,0,1,0,0,0,-1,[954,1958,1018,2056],[324,1286,366,1616],[1022,1958,1086,2056]],["m",0,9,.115,.176,.018,1.53595,1.9019,-3.8598,-1,0,0,0,1,0,0,0,-1,[1090,1958,1154,2056],[370,1286,412,1616],[1158,1958,1222,2056]],["m",0,10,.115,.176,.0168,1.53665,1.9019,-3.8417,-1,0,0,0,1,0,0,0,-1,[1226,1958,1290,2056],[416,1286,458,1616],[1294,1958,1358,2056]],["m",0,11,.115,.176,.0156,1.53443,1.9019,-3.8248,-1,0,0,0,1,0,0,0,-1,[1362,1958,1426,2056],[462,1286,504,1616],[1430,1958,1494,2056]],["m",0,12,.115,.176,.0176,1.53506,1.9019,-3.8075,-1,0,0,0,1,0,0,0,-1,[1498,1958,1562,2056],[508,1286,550,1616],[1566,1958,1630,2056]],["m",0,13,.115,.176,.0163,1.53579,1.9019,-3.78985,-1,0,0,0,1,0,0,0,-1,[1634,1958,1698,2056],[554,1286,596,1616],[1702,1958,1766,2056]],["m",1,1,.115,.176,.0151,1.53521,2.2619,-3.85245,-1,0,0,0,1,0,0,0,-1,[1770,1958,1834,2056],[600,1286,642,1616],[1838,1958,1902,2056]],["m",1,2,.115,.176,.0171,1.53485,2.2619,-3.83565,-1,0,0,0,1,0,0,0,-1,[1906,1958,1970,2056],[646,1286,688,1616],[1974,1958,2038,2056]],["m",1,3,.115,.176,.0159,1.5347,2.2619,-3.81845,-1,0,0,0,1,0,0,0,-1,[2,2064,66,2162],[692,1286,734,1616],[70,2064,134,2162]],["m",1,4,.115,.176,.0178,1.53649,2.2619,-3.8009,-1,0,0,0,1,0,0,0,-1,[138,2064,202,2162],[738,1286,780,1616],[206,2064,270,2162]],["m",1,5,.115,.176,.0166,1.53569,2.2619,-3.783,-1,0,0,0,1,0,0,0,-1,[274,2064,338,2162],[784,1286,826,1616],[342,2064,406,2162]],["m",1,6,.115,.176,.0154,1.53596,2.2619,-3.7663,-1,0,0,0,1,0,0,0,-1,[410,2064,474,2162],[830,1286,872,1616],[478,2064,542,2162]],["m",1,7,.115,.176,.0174,1.53563,2.2619,-3.7492,-1,0,0,0,1,0,0,0,-1,[546,2064,610,2162],[876,1286,918,1616],[614,2064,678,2162]],["m",1,8,.115,.176,.0162,1.53522,2.2619,-3.7317,-1,0,0,0,1,0,0,0,-1,[682,2064,746,2162],[922,1286,964,1616],[750,2064,814,2162]],["m",1,9,.115,.176,.0181,1.53606,2.2619,-3.71385,-1,0,0,0,1,0,0,0,-1,[818,2064,882,2162],[968,1286,1010,1616],[886,2064,950,2162]],["m",1,10,.115,.176,.0169,1.53568,2.2619,-3.69565,-1,0,0,0,1,0,0,0,-1,[954,2064,1018,2162],[1014,1286,1056,1616],[1022,2064,1086,2162]],["m",1,11,.115,.176,.0157,1.53617,2.2619,-3.67865,-1,0,0,0,1,0,0,0,-1,[1090,2064,1154,2162],[1060,1286,1102,1616],[1158,2064,1222,2162]],["m",1,12,.115,.176,.0177,1.53589,2.2619,-3.66125,-1,0,0,0,1,0,0,0,-1,[1226,2064,1290,2162],[1106,1286,1148,1616],[1294,2064,1358,2162]],["m",1,13,.115,.176,.0164,1.53631,2.2619,-3.6435,-1,0,0,0,1,0,0,0,-1,[1362,2064,1426,2162],[1152,1286,1194,1616],[1430,2064,1494,2162]],["m",1,14,.115,.176,.0152,1.53535,2.26144,-3.61137,-1,0,0,0,.98384,-.17903,0,-.17903,-.98384,[1498,2064,1562,2162],[1198,1286,1240,1616],[1566,2064,1630,2162]],["m",2,1,.115,.176,.0172,1.53576,1.9019,-3.6644,-1,0,0,0,1,0,0,0,-1,[1634,2064,1698,2162],[1244,1286,1286,1616],[1702,2064,1766,2162]],["m",2,2,.115,.176,.016,1.53474,1.9019,-3.6471,-1,0,0,0,1,0,0,0,-1,[1770,2064,1834,2162],[1290,1286,1332,1616],[1838,2064,1902,2162]],["m",2,3,.115,.176,.018,1.53643,1.9019,-3.6294,-1,0,0,0,1,0,0,0,-1,[1906,2064,1970,2162],[1336,1286,1378,1616],[1974,2064,2038,2162]],["m",2,4,.115,.176,.0167,1.53633,1.9019,-3.61135,-1,0,0,0,1,0,0,0,-1,[2,2170,66,2268],[1382,1286,1424,1616],[70,2170,134,2268]],["m",2,5,.115,.176,.0155,1.53502,1.9019,-3.59455,-1,0,0,0,1,0,0,0,-1,[138,2170,202,2268],[1428,1286,1470,1616],[206,2170,270,2268]],["m",2,6,.115,.176,.0175,1.53465,1.9019,-3.57735,-1,0,0,0,1,0,0,0,-1,[274,2170,338,2268],[1474,1286,1516,1616],[342,2170,406,2268]],["m",2,7,.115,.176,.0163,1.5359,1.9019,-3.55975,-1,0,0,0,1,0,0,0,-1,[410,2170,474,2268],[1520,1286,1562,1616],[478,2170,542,2268]],["m",2,8,.115,.176,.015,1.53528,1.9019,-3.5434,-1,0,0,0,1,0,0,0,-1,[546,2170,610,2268],[1566,1286,1608,1616],[614,2170,678,2268]],["m",2,9,.115,.176,.017,1.53589,1.9019,-3.5267,-1,0,0,0,1,0,0,0,-1,[682,2170,746,2268],[1612,1286,1654,1616],[750,2170,814,2268]],["m",2,10,.115,.176,.0158,1.53548,1.90157,-3.49483,-1,0,0,0,.98558,-.16918,0,-.16918,-.98558,[818,2170,882,2268],[1658,1286,1700,1616],[886,2170,950,2268]],["m",3,1,.115,.176,.0178,1.53467,2.2619,-3.46724,-1,0,0,0,1,0,0,0,-1,[954,2170,1018,2268],[1704,1286,1746,1616],[1022,2170,1086,2268]],["m",3,2,.115,.176,.0165,1.53466,2.2619,-3.44939,-1,0,0,0,1,0,0,0,-1,[1090,2170,1154,2268],[1750,1286,1792,1616],[1158,2170,1222,2268]],["m",3,3,.115,.176,.0153,1.53604,2.2619,-3.43279,-1,0,0,0,1,0,0,0,-1,[1226,2170,1290,2268],[1796,1286,1838,1616],[1294,2170,1358,2268]],["m",3,4,.115,.176,.0173,1.57048,2.26175,-3.35644,0,0,1,.15932,.98723,0,-.98723,.15932,0,[2,822,302,1282],[1842,1286,1884,1616],[1362,2170,1426,2268]],["m",4,1,.115,.176,.0161,1.53587,1.9019,-3.13849,-1,0,0,0,1,0,0,0,-1,[1430,2170,1494,2268],[1888,1286,1930,1616],[1498,2170,1562,2268]],["m",4,2,.115,.176,.0181,1.53507,1.9019,-3.12069,-1,0,0,0,1,0,0,0,-1,[1566,2170,1630,2268],[1934,1286,1976,1616],[1634,2170,1698,2268]],["m",4,3,.115,.176,.0168,1.53463,1.9019,-3.10254,-1,0,0,0,1,0,0,0,-1,[1702,2170,1766,2268],[1980,1286,2022,1616],[1770,2170,1834,2268]],["m",4,4,.115,.176,.0156,1.53446,1.9019,-3.08564,-1,0,0,0,1,0,0,0,-1,[1838,2170,1902,2268],[2,1624,44,1954],[1906,2170,1970,2268]],["m",4,5,.115,.176,.0176,1.53439,1.9019,-3.06834,-1,0,0,0,1,0,0,0,-1,[1974,2170,2038,2268],[48,1624,90,1954],[2,2276,66,2374]],["m",4,6,.115,.176,.0164,1.57092,1.90168,-2.99484,0,0,1,.15932,.98723,0,-.98723,.15932,0,[306,822,606,1282],[94,1624,136,1954],[70,2276,134,2374]],["m",5,1,.115,.176,.0151,1.53637,1.9019,-2.91129,-1,0,0,0,1,0,0,0,-1,[138,2276,202,2374],[140,1624,182,1954],[206,2276,270,2374]],["m",5,2,.115,.176,.0171,1.5364,1.9019,-2.89449,-1,0,0,0,1,0,0,0,-1,[274,2276,338,2374],[186,1624,228,1954],[342,2276,406,2374]],["m",5,3,.115,.176,.0159,1.5361,1.9019,-2.87729,-1,0,0,0,1,0,0,0,-1,[410,2276,474,2374],[232,1624,274,1954],[478,2276,542,2374]],["m",5,4,.115,.176,.0179,1.53456,1.9018,-2.84578,-1,0,0,0,.98723,-.15932,0,-.15932,-.98723,[546,2276,610,2374],[278,1624,320,1954],[614,2276,678,2374]],["m",6,1,.115,.176,.0167,1.53589,1.9019,-2.60558,-1,0,0,0,1,0,0,0,-1,[682,2276,746,2374],[324,1624,366,1954],[750,2276,814,2374]],["m",6,2,.115,.176,.0154,1.53461,1.9019,-2.58883,-1,0,0,0,1,0,0,0,-1,[818,2276,882,2374],[370,1624,412,1954],[886,2276,950,2374]],["m",6,3,.115,.176,.0174,1.53643,1.9019,-2.57173,-1,0,0,0,1,0,0,0,-1,[954,2276,1018,2374],[416,1624,458,1954],[1022,2276,1086,2374]],["m",6,4,.115,.176,.0162,1.53587,1.9019,-2.55423,-1,0,0,0,1,0,0,0,-1,[1090,2276,1154,2374],[462,1624,504,1954],[1158,2276,1222,2374]],["m",6,5,.115,.176,.0182,1.5361,1.9019,-2.53633,-1,0,0,0,1,0,0,0,-1,[1226,2276,1290,2374],[508,1624,550,1954],[1294,2276,1358,2374]],["m",6,6,.115,.176,.0169,1.57068,1.90172,-2.46253,0,0,1,.15932,.98723,0,-.98723,.15932,0,[610,822,910,1282],[554,1624,596,1954],[1362,2276,1426,2374]],["lp",9,0,.312,.312,.0045,1.59077,1.56838,-4.03,0,0,1,.13459,.9909,0,-.9909,.13459,0,[2,2,406,406],[2,2492,6,2552],[2,2492,6,2552]],["lp",9,1,.312,.312,.0045,1.59077,1.56838,-3.34,0,0,1,.13459,.9909,0,-.9909,.13459,0,[410,2,814,406],[10,2492,14,2552],[10,2492,14,2552]],["lp",9,2,.312,.312,.0045,1.38603,.15488,-2.76169,.9992,0,.03999,.00716,.98384,-.17889,-.03934,.17903,.98306,[818,2,1222,406],[18,2492,22,2552],[18,2492,22,2552]],["lp",9,3,.312,.312,.0045,1.59477,1.56838,-3.685,0,0,1,.13459,.9909,0,-.9909,.13459,0,[1226,2,1630,406],[26,2492,30,2552],[26,2492,30,2552]],["lp",9,4,.312,.312,.0045,1.43379,.15404,-2.7403,.9992,0,-.03999,-.00834,.97803,-.20829,.03911,.20846,.97725,[1634,2,2038,406],[34,2492,38,2552],[34,2492,38,2552]],["lp",9,5,.312,.312,.0045,1.41437,.15558,-2.78308,.99955,0,-.03,-.00448,.98877,-.14937,.02966,.14944,.98833,[2,414,406,818],[42,2492,46,2552],[42,2492,46,2552]],["lp",9,6,.312,.312,.0045,1.59477,1.56838,-2.995,0,0,1,.13459,.9909,0,-.9909,.13459,0,[410,414,814,818],[50,2492,54,2552],[50,2492,54,2552]],["lp",9,7,.312,.312,.0045,1.39791,.15306,-2.71883,.9982,0,-.05996,-.01425,.97134,-.23727,.05825,.2377,.96959,[818,414,1222,818],[58,2492,62,2552],[58,2492,62,2552]],["cd",9,8,.142,.125,.0102,1.53275,1.8764,-3.34305,1,0,0,0,1,0,0,0,1,[2,2378,126,2488],[914,822,936,1122],[914,822,936,1122]],["cd",9,9,.142,.125,.0102,1.53185,1.8764,-3.33215,1,0,0,0,1,0,0,0,1,[130,2378,254,2488],[940,822,962,1122],[940,822,962,1122]],["cd",9,10,.142,.125,.0102,1.53212,1.8764,-3.32125,1,0,0,0,1,0,0,0,1,[258,2378,382,2488],[966,822,988,1122],[966,822,988,1122]],["cd",9,11,.142,.125,.0102,1.5329,1.8764,-3.31035,1,0,0,0,1,0,0,0,1,[386,2378,510,2488],[992,822,1014,1122],[992,822,1014,1122]],["cd",9,12,.142,.125,.0102,1.53355,1.8764,-3.29945,1,0,0,0,1,0,0,0,1,[514,2378,638,2488],[1018,822,1040,1122],[1018,822,1040,1122]],["cd",9,13,.142,.125,.0102,1.53282,1.8764,-3.28855,1,0,0,0,1,0,0,0,1,[642,2378,766,2488],[1044,822,1066,1122],[1044,822,1066,1122]],["cd",9,14,.142,.125,.0102,1.53359,1.8764,-3.27765,1,0,0,0,1,0,0,0,1,[770,2378,894,2488],[1070,822,1092,1122],[1070,822,1092,1122]],["cd",9,15,.142,.125,.0102,1.5331,1.8764,-3.26675,1,0,0,0,1,0,0,0,1,[898,2378,1022,2488],[1096,822,1118,1122],[1096,822,1118,1122]],["cd",9,16,.142,.125,.0102,1.53391,1.8759,-3.24474,1,0,0,0,.98384,-.17903,0,.17903,.98384,[1026,2378,1150,2488],[1122,822,1144,1122],[1122,822,1144,1122]],["cd",9,17,.142,.125,.0102,1.5322,2.2364,-3.25934,1,0,0,0,1,0,0,0,1,[1154,2378,1278,2488],[1148,822,1170,1122],[1148,822,1170,1122]],["cd",9,18,.142,.125,.0102,1.53337,2.2364,-3.24844,1,0,0,0,1,0,0,0,1,[1282,2378,1406,2488],[1174,822,1196,1122],[1174,822,1196,1122]],["cd",9,19,.142,.125,.0102,1.53329,2.2364,-3.23754,1,0,0,0,1,0,0,0,1,[1410,2378,1534,2488],[1200,822,1222,1122],[1200,822,1222,1122]],["cd",9,20,.142,.125,.0102,1.53194,2.2364,-3.22664,1,0,0,0,1,0,0,0,1,[1538,2378,1662,2488],[1226,822,1248,1122],[1226,822,1248,1122]],["cd",9,21,.142,.125,.0102,1.53368,2.2364,-3.21574,1,0,0,0,1,0,0,0,1,[1666,2378,1790,2488],[1252,822,1274,1122],[1252,822,1274,1122]],["cd",9,22,.142,.125,.0102,1.53188,2.2364,-3.20484,1,0,0,0,1,0,0,0,1,[1794,2378,1918,2488],[1278,822,1300,1122],[1278,822,1300,1122]],["cd",9,23,.142,.125,.0102,1.53388,2.23601,-3.18404,1,0,0,0,.98723,-.15932,0,.15932,.98723,[1922,2378,2046,2488],[1304,822,1326,1122],[1304,822,1326,1122]]]};var Af=["natori","VAUNDY","YONEZU KENSHI"],fo=[["2026-11-01","VAUNDY","ASIA ARENA TOUR 2026"],["2026-06-06","King Gnu","CEN+RAL Tour 2026"],["2026-12-26","KENSHI YONEZU","2026\u20132027 WORLD TOUR","GHOST"],["2025-08-30","\u661F\u91CE\u6E90","MAD HOPE"],["2026-08-09","\u306A\u3068\u308A","ONE-MAN LIVE TOUR","\u884C\u9032"],["2026-10-31","Fujii Kaze","Prema World Tour"],["2026-07-04","\u51DB\u3068\u3057\u3066\u6642\u96E8","TK from","ASIA TOUR 2026 in TAIPEI"],["2026-08-15","Eve","Zepp Tour 2026 in Taipei","\u5EFB\u6B78"],["2025-12-29","\u30AD\u30BF\u30CB\u30BF\u30C4\u30E4","RADIO CRAZY 2025","FM802 ROCK FESTIVAL"],["2026-04-26","ONE","OK","ROCK","DETOX"],["2026-05-30","\u9808\u7530\u666F\u51EA","SUDA KEINA TOUR 2026"],["2026-08-23","back number","Grateful Yesterdays"]],po=["\u7A69\u7A69","\u7389\u7C73\u8106\u679C","\u4ECA\u5929\u4E5F\u9806\u9806\u5229\u5229"],kc=["\u4F11\u307F\u306A\u3057","\u4ECA\u65E5\u3082\u660E\u65E5\u3082\u305A\u3063\u3068","\u304A\u4ED5\u4E8B\u3067\u3059!!","\u304E\u3087\u3046\u3056","\u4E0A\u6620\u4E2D","\u5FA1\u5B88"],h0={zh:{facts:(i,e,t)=>[[i,"\u5834"],[e,"\u7D44\u6F14\u51FA\u8005"],[t,"\u5EA7\u57CE\u5E02"]],tripFacts:(i,e)=>[[i,"\u8D9F"],[e,"\u5929"]],nth:i=>["\u7B2C",i,"\u6B21"],front:"\u770B\u5C01\u9762",rear:"\u770B\u7576\u5929\u7684\u6B4C\u55AE",when:(i,e)=>`${"\u65E5\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D"[i]} ${e}`,at:{lake:"\u56DE\u5230\u6E56\u908A",yard:"\u5230\u4E86\u5C0F\u5C4B\u9580\u53E3",room:"\u9032\u5230\u623F\u9593"},tidy:"\u6B63\u5728\u6574\u7406\u623F\u9593",links:"\u9019\u53F0\u96FB\u8166\u9023\u5230\u7DB2\u7AD9\u7684\u5176\u4ED6\u5730\u65B9\u3002",around:"\u62D6\u66F3\u53EF\u4EE5\u7E5E\u8457\u770B\uFF0C\u6EFE\u8F2A\u6216\u96D9\u6307\u53EF\u4EE5\u9760\u8FD1\u3002",scope:"\u62D6\u66F3\u770B\u770B\u6708\u4EAE\u548C\u661F\u661F\uFF0C\u6EFE\u8F2A\u6216\u96D9\u6307\u53EF\u4EE5\u62C9\u8FD1\u3002",clock:i=>`\u73FE\u5728\u662F ${String(i.getHours()).padStart(2,"0")}:${String(i.getMinutes()).padStart(2,"0")}`,flame:i=>i?"\u9EDE\u4EAE\u4E86":"\u5439\u7184\u4E86",desk:i=>i?"\u6AAF\u71C8\u4EAE\u4E86":"\u6AAF\u71C8\u95DC\u4E86",lampNow:i=>i?"\u623F\u9593\u6697\u4E0B\u4F86\uFF0C\u53EA\u5269\u5F69\u8272\u7684\u5149":"\u623F\u9593\u4EAE\u56DE\u4F86\u4E86",play:{bird:"\u9EDE\u4E00\u4E0B\uFF0C\u7260\u5011\u6703\u56DE\u61C9\u3002",rabbit:"\u9EDE\u4E00\u4E0B\uFF0C\u7260\u6703\u8DF3\u3002",daruma:"\u63A8\u4E00\u4E0B\uFF0C\u5B83\u6703\u81EA\u5DF1\u7AD9\u597D\u3002",kokeshi:"\u9EDE\u4E00\u4E0B\uFF0C\u5B83\u5011\u6703\u9EDE\u9EDE\u982D\u3002",ring:"\u9EDE\u4E00\u4E0B\uFF0C\u8B93\u5B83\u8F49\u8D77\u4F86\u3002",sand:"\u9EDE\u4E00\u4E0B\u7FFB\u904E\u4F86\uFF0C\u6C99\u6703\u91CD\u65B0\u6D41\u4E0B\u3002",tapestry:"\u9EDE\u4E00\u4E0B\uFF0C\u5B83\u6703\u8F15\u8F15\u98C4\u52D5\u3002",clock:"",flame:"\u9EDE\u4E00\u4E0B\uFF0C\u5439\u7184\u6216\u9EDE\u4EAE\u3002",desk:"\u9EDE\u4E00\u4E0B\uFF0C\u958B\u71C8\u6216\u95DC\u71C8\u3002",lamp:"\u9EDE\u4E00\u4E0B\uFF0C\u95DC\u6389\u623F\u9593\u7684\u71C8\uFF0C\u770B\u770B\u5B83\u7684\u5149\u3002",leaves:"\u9EDE\u4E00\u4E0B\uFF0C\u8449\u5B50\u6703\u6643\u3002"},tree:"\u9EDE\u4E00\u4E0B\u62DB\u724C\uFF0C\u71C8\u6703\u4EAE\u3002",lamp:i=>`\u300C${i}\u300D\u62DB\u724C\u7684\u71C8`,sign:(i,e)=>`\u300C${i}\u300D${e?"\u4EAE\u4E86":"\u95DC\u4E86"}`,choose:"\u9078\u4E00\u9996\u6B4C\uFF0C\u5531\u7247\u5C31\u6703\u958B\u59CB\u8F49\u3002",quiet:"\u5F71\u7247\u7531 YouTube \u64AD\u653E\uFF0C\u6309\u4E0B\u6B4C\u66F2\u624D\u6703\u9023\u7DDA\u3002",link:"\u6B63\u5728\u9023\u5230 YouTube\u2026",tap:"\u5982\u679C\u6C92\u6709\u81EA\u52D5\u958B\u59CB\uFF0C\u8ACB\u76F4\u63A5\u9EDE\u5F71\u7247\u64AD\u653E\u3002",gone:"\u9019\u90E8\u5F71\u7247\u76EE\u524D\u7121\u6CD5\u64AD\u653E",pause:"\u66AB\u505C",resume:"\u64AD\u653E",video:"YouTube \u5F71\u7247",flip:"\u6F14\u5531\u6703\u7576\u5929\u7684\u6B4C\u55AE\u5BEB\u5728\u80CC\u9762",towel:"\u9EDE\u4E00\u689D\u6BDB\u5DFE\uFF0C\u770B\u770B\u662F\u54EA\u4E00\u5834\u3002",days:i=>`${i} \u5929`,solo:"\u7368\u65C5",star:"\u6700\u559C\u6B61\u7684\u4E00\u6B21",rack:"\u66F8\u67B6\u4E0A\u7684\u6F2B\u756B\u8207\u5C08\u8F2F",tip:"\u9EDE\u4E00\u672C\u62BD\u51FA\u4F86\u770B",back:"\u653E\u56DE\u53BB",leave:"\u56DE\u5230\u623F\u9593",album:"\u5C08\u8F2F",films:i=>`${i} \u90E8`,rolled:"\u6372\u8EF8\u5C55\u958B\u4E86"},en:{facts:(i,e,t)=>[[i,"shows"],[e,"artists"],[t,"cities"]],tripFacts:(i,e)=>[[i,"trips"],[e,"days"]],nth:i=>["No.",i],front:"See the cover",rear:"See the setlist",when:(i,e)=>`${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][i]} ${e}`,at:{lake:"Back at the lake",yard:"At the cabin door",room:"Inside the room"},tidy:"Tidying the room",around:"Drag to look around it; scroll or pinch to move closer.",links:"This computer links to the rest of the site.",scope:"Drag to look at the moon and stars. Scroll or pinch to zoom.",clock:i=>`It is ${String(i.getHours()).padStart(2,"0")}:${String(i.getMinutes()).padStart(2,"0")}`,flame:i=>i?"Lit":"Blown out",desk:i=>i?"The desk lamp is on":"The desk lamp is off",lampNow:i=>i?"The room goes dark, and only the coloured light is left":"The room is bright again",play:{bird:"Tap and they answer.",rabbit:"Tap to make it hop.",daruma:"Give it a push. It always stands back up.",kokeshi:"Tap and they nod.",ring:"Tap to set it spinning.",sand:"Tap to turn it over and let the sand run again.",tapestry:"Tap and it sways.",clock:"",flame:"Tap to blow it out or light it again.",desk:"Tap to switch the lamp.",lamp:"Tap to turn off the room and see its light.",leaves:"Tap to rustle the leaves."},tree:"Tap a sign to light it up.",lamp:i=>`Light of the ${i} sign`,sign:(i,e)=>`${i} is ${e?"on":"off"}`,choose:"Pick a song and the record starts to spin.",quiet:"Videos play through YouTube. Nothing connects until you pick a song.",link:"Connecting to YouTube\u2026",tap:"If it does not start, tap the video to play.",gone:"This video cannot be played right now",pause:"Pause",resume:"Play",video:"YouTube video",flip:"The setlist from the night is on the back",towel:"Tap a towel to see which show it is from.",days:i=>`${i} days`,solo:"Solo trip",star:"Favourite trip",rack:"Manga and records on the shelves",tip:"Tap one to pull it out",back:"Put it back",leave:"Back to the room",album:"Record",films:i=>`${i} titles`,rolled:"The scroll is open"}},u0={\u53F0\u5317:"Taipei",\u65B0\u5317:"New Taipei",\u9AD8\u96C4:"Kaohsiung",\u540D\u53E4\u5C4B:"Nagoya",\u5927\u962A:"Osaka"},f0={\u9AD8\u96C4\u570B\u5BB6\u9AD4\u80B2\u5834:"Kaohsiung National Stadium",\u53F0\u5317\u6D41\u884C\u97F3\u6A02\u4E2D\u5FC3:"Taipei Music Center","\u611B\u77E5\u770C\u82B8\u8853\u5287\u5834 \u5927\u30DB\u30FC\u30EB":"Aichi Prefectural Art Theater, Main Hall",\u30A4\u30F3\u30C6\u30C3\u30AF\u30B9\u5927\u962A:"INTEX Osaka","TICC \u53F0\u5317\u570B\u969B\u6703\u8B70\u4E2D\u5FC3":"TICC"},d0={\u6F14\u5531\u6703\u7968\u6839:"Concert tickets",\u96FB\u8166\u4E3B\u6A5F:"Desktop computer",\u99AC\u8CFD\u514B\u71C8:"Mosaic lamp",\u6C99\u6F0F:"Hourglass",\u7CBE\u88DD\u66F8:"Hardback books",\u7DA0\u8272\u96F6\u98DF\u5305:"Green snack bag",\u8774\u8776\u6A19\u672C:"Butterfly",\u661F\u661F\u756B:"Star picture",\u82B1\u6735\u756B:"Flower picture",\u8449\u5B50\u756B:"Leaf picture",\u5C0F\u9CE5\u6D77\u5831:"Bird poster",\u5531\u7247\u6D77\u5831:"Record poster",\u6D77\u6D6A\u6D77\u5831:"Wave poster",\u6E56\u7684\u6D77\u5831:"Lake poster",\u661F\u5716:"Star chart",\u8336\u82B1\u660E\u4FE1\u7247:"Camellia postcard",\u591C\u665A\u660E\u4FE1\u7247:"Night postcard",\u98A8\u666F\u660E\u4FE1\u7247:"Landscape postcard",\u5C0F\u9CE5\u660E\u4FE1\u7247:"Bird postcard",\u6708\u76F8\u660E\u4FE1\u7247:"Moon postcard",\u9580\u908A\u661F\u5716:"Star chart by the door",\u9580\u908A\u8336\u82B1\u6D77\u5831:"Camellia poster by the door",\u9580\u908A\u5531\u7247\u6D77\u5831:"Record poster by the door",\u9580\u908A\u591C\u666F\u6D77\u5831:"Night poster by the door",\u9580\u908A\u6E56\u666F\u756B:"Lake picture by the door",\u9580\u908A\u8449\u5B50\u756B:"Leaf picture by the door",\u9580\u908A\u82B1\u6735\u756B:"Flower picture by the door",\u9580\u908A\u8774\u8776\u756B:"Butterfly picture by the door",\u4E7E\u71E5\u82B1:"Dried flowers",\u58C1\u71C8:"Wall lamp",\u5E8A:"Bed",\u6795\u982D:"Pillows",\u639B\u6BEF:"Tapestry",\u71ED\u53F0:"Candlestick",\u671B\u9060\u93E1:"Telescope",\u5C0F\u5154\u5B50:"Little rabbit",\u73BB\u7483\u676F\u8207\u975E\u6D32\u83CA:"White gerbera in a glass",\u73BB\u7483\u74F6:"Glass bottle",\u5F69\u8272\u73BB\u7483\u6AAF\u71C8:"Stained glass lamp",\u96FB\u8166:"Computer",\u9375\u76E4:"Keyboard",\u6905\u5B50:"Chair",\u73BB\u7483\u7F69\u6708\u4EAE:"Moon under glass",\u6E3E\u5929\u5100:"Armillary sphere",\u6E56\u666F\u5C0F\u756B:"Small lake picture",\u65C5\u884C\u6A5F\u7968:"Boarding passes",\u770B\u904E\u7684\u52D5\u756B:"Anime I have watched",\u5531\u7247\u6AC3\u65C1\u7684\u9ED1\u81A0:"Records by the cabinet",\u7FBD\u6BDB\u5C0F\u7AF9\u7C43:"Feather basket",\u7AF9\u7DE8\u5C0F\u63D0\u7C43:"Tiny woven baskets",\u9802\u91DD\u82B1\u74F6:"Thimble vases",\u7DDA\u8EF8:"Thread spools",\u8FF7\u4F60\u8336\u5177:"Tiny tea set",\u5C0F\u9054\u6469:"Little daruma",\u706B\u67F4\u76D2\u62BD\u5C5C:"Matchbox drawers",\u5C0F\u6728\u5076:"Kokeshi dolls",\u5C0F\u4ED9\u4EBA\u638C:"Tiny cacti",\u5531\u7247\u6A5F:"Record player",\u99AC\u514B\u676F:"Mug",\u5C0F\u82B1\u675F:"Flowers on the table",\u881F\u71ED:"Candle",\u66F8\u5806:"Stack of books",\u8568\u985E:"Fern",\u5782\u4E0B\u4F86\u7684\u76C6\u683D:"Trailing plants",\u9E7F\u89D2\u8568:"Staghorn fern",\u5C0F\u9E7F\u89D2\u8568:"Small staghorn fern",\u9738\u738B\u9CF3\u68A8:"Large air plant",\u6F02\u6D41\u6728\u8207\u7A7A\u6C23\u9CF3\u68A8:"Air plants on driftwood",\u9285\u5708\u7A7A\u6C23\u9CF3\u68A8:"Air plant in a brass ring",\u8C9D\u6BBC\u7A7A\u6C23\u9CF3\u68A8:"Air plant in a shell",\u6F14\u5531\u6703\u6BDB\u5DFE:"Concert towels",\u91D1\u5C6C\u6A39\u8207\u540A\u98FE:"Silver tree with charms",\u6708\u76F8\u9418:"Moon phase clock",\u540A\u71C8:"Ceiling lamp",\u7167\u7247:"Photos",\u884C\u674E\u7BB1:"Suitcases",\u5C0F\u9CE5:"Birds",\u5C0F\u82BD:"Little sprout",\u65E5\u8A18\u672C:"Diary"};var Bc=400,Ft=1067,Rf='"Shippori Mincho","Noto Serif TC",serif',ws='"DM Sans",sans-serif',Cf='"Cormorant Garamond",serif';function p0(){let i=document.createElement("canvas");i.width=2048,i.height=2500;let e=i.getContext("2d");e.lineJoin="round";let t=(...c)=>{let h=e.createLinearGradient(0,0,0,Ft);return c.forEach(([d,f])=>h.addColorStop(d,f)),h},n=(c,h,d,f)=>{e.font=`${d} ${c}px ${h}`,e.letterSpacing=f+"px"},s=(c,h,d,f,u,{face:g=Rf,weight:x=700,gap:m=0,long:p=900,bold:v=0}={})=>{for(e.save(),e.translate(h,d),e.rotate(Math.PI/2),e.textAlign="left",e.textBaseline="alphabetic",n(f,g,x,m);e.measureText(c).width>p&&f>12;)n(f-=2,g,x,m);e.fillStyle=e.strokeStyle=u,v&&(e.lineWidth=v,e.strokeText(c,0,0)),e.fillText(c,0,0),e.restore()},r=(c,h,d,f,u,g,x=0)=>{e.textAlign="center",e.textBaseline="middle",n(f,Rf,700,0),e.fillStyle=e.strokeStyle=g,e.lineWidth=x,[...c].forEach((m,p)=>{x&&e.strokeText(m,h,d+p*u),e.fillText(m,h,d+p*u)})},a=(c,h,d,f,u,{face:g=Rf,weight:x=700,gap:m=0,bold:p=0}={})=>{e.textAlign="center",e.textBaseline="middle",n(f,g,x,m),e.fillStyle=e.strokeStyle=u,p&&(e.lineWidth=p,e.strokeText(c,h,d)),e.fillText(c,h,d)},o=(c,h,d)=>{e.fillStyle=d,e.fillRect(0,c,Bc,h)};return[([c,h])=>{o(0,Ft,t([0,"#9c1d15"],[.35,"#c42d20"],[.8,"#c42d20"],[1,"#8a1711"]));let d=e.createLinearGradient(0,-240,0,0);return d.addColorStop(0,"#f6d767"),d.addColorStop(.6,"#f2d068"),d.addColorStop(1,"#8fd0e0"),s(c,158,78,236,d,{gap:8,long:640,bold:4}),s(h,58,84,48,"#fbe8bd",{gap:7}),["#f0cf62","#8a1711"]},([c,h])=>(o(0,Ft,"#efe8d9"),o(842,34,"#c9402c"),o(890,14,"#c9402c"),o(916,6,"#c9402c"),s(c,156,74,210,"#17161a",{long:610,bold:4}),s(h,48,80,46,"#c9402c",{face:ws,weight:600,gap:4}),["#17161a","#efe8d9"]),([c,h,d])=>{o(0,Ft,t([0,"#05060f"],[.5,"#0c1040"],[1,"#1b25b8"])),e.globalAlpha=.34;for(let f of[18,9])s(d,196-f,84+f*1.5,226,"#5a66ff",{gap:12,long:620});return e.globalAlpha=1,s(d,196,84,226,"#dfe3ff",{gap:12,long:620}),s(c,98,88,50,"#c3caff",{gap:6}),s(h,48,88,34,"#8992ff",{gap:4}),["#3340e0","#070914"]},([c,h])=>(o(0,Ft,"#e0a52c"),e.fillStyle="#1d5a5c",e.beginPath(),e.arc(200,1010,236,0,7),e.fill(),e.fillStyle="#e9b84a",e.beginPath(),e.arc(200,1010,176,0,7),e.fill(),r(c,226,168,196,212,"#174a4d",4),s(h,40,84,60,"#fff4d8",{face:ws,weight:600,gap:10}),["#1d5a5c","#fff4d8"]),([c,h,d])=>(o(0,Ft,t([0,"#2f8f60"],[.7,"#2f8f60"],[.701,"#25456c"],[1,"#1b3353"])),r(c,226,158,196,206,"#fbfdf4",4),s(h,42,84,46,"#e3f3df",{gap:3,long:620}),r(d,200,826,108,122,"#fbfdf4",2),["#f1f5ea","#1b3353"]),([c,h])=>(o(0,Ft,t([0,"#a58fc6"],[.42,"#d8a3bf"],[.78,"#f3b48f"],[1,"#f6cf8f"])),s(c,176,82,218,"#fffaf2",{face:Cf,weight:500,long:640,bold:3}),s(h,54,88,54,"#5a3a68",{face:Cf,weight:500,gap:5,bold:1.4}),["#fff3e2","#8a6aa8"]),([c,h,d])=>(o(0,Ft,t([0,"#35748f"],[.45,"#83bdd1"],[.8,"#d6eaec"],[1,"#e0764a"])),r(c,274,122,128,146,"#12233a",3),s(h,104,72,80,"#f3fbfc",{long:420}),s(d,46,74,38,"#1b3a52",{gap:4,long:860}),["#1b3a52","#e9f4f5"]),([c,h,d])=>(o(0,Ft,t([0,"#e05a2d"],[1,"#c4401b"])),a(c,200,158,158,"#fbeed6",{bold:4}),e.fillStyle="#fbeed6",e.fillRect(56,282,288,7),r(d,226,420,214,236,"#fbeed6",4),s(h,44,320,42,"#fbe0bf",{gap:3,long:660}),["#f7e8cc","#8c2a10"]),([c,h,d])=>{o(0,Ft,t([0,"#eef0f0"],[1,"#d5dce3"])),e.save(),e.beginPath(),e.rect(0,0,Bc,Ft),e.clip(),e.fillStyle="#1f55b5",e.beginPath(),e.arc(306,1012,74,0,7),e.fill(),e.strokeStyle="#1f55b5";for(let f=0;f<4;f++)e.lineWidth=19-f*3.4,e.beginPath(),e.arc(306,1012,108+f*37,0,7),e.stroke();return e.restore(),r(c,256,112,134,121,"#14213a",5),s(h,108,60,74,"#1f55b5",{face:ws,weight:600,gap:3,long:650,bold:2}),s(d,50,60,40,"#3a4a66",{face:ws,weight:600,gap:4,long:650}),["#14213a","#e3e8ec"]},([c,h,d,f])=>(o(0,Ft,"#26252b"),[c,h,d].forEach((u,g)=>a(u,200,150+g*176,[150,176,122][g],"#f3f1ec",{face:ws,weight:600,bold:9})),o(640,250,"#a8324a"),a(f,200,734,92,"#f7ece4",{face:ws,weight:600,gap:4,bold:3}),a("2026",200,832,64,"#f7ece4",{face:ws,weight:600,gap:14}),["#f3f1ec","#26252b"]),([c,h])=>{o(0,Ft,t([0,"#1d6f78"],[.5,"#2f9c98"],[1,"#a5dcc6"])),e.strokeStyle="rgba(232,250,243,.55)",e.lineWidth=5;for(let d=0;d<5;d++){e.beginPath();for(let f=-10;f<=410;f+=10)e.lineTo(f,940+d*26+9*Math.sin(f*.026+d*1.3));e.stroke()}return r(c,228,146,178,196,"#f3fbf5",3),s(h,42,80,48,"#0f3f48",{face:ws,weight:600,gap:4,long:800}),["#f3fbf5","#12474f"]},([c,h])=>{o(0,Ft,"#f0e6d2"),e.fillStyle="#22335c",e.fillRect(0,0,232,Ft);for(let d of[250,268])e.fillRect(d,0,7,Ft);return s(c,74,80,170,"#f3ead8",{long:860,bold:3}),s(h,306,84,66,"#22335c",{face:Cf,weight:500,gap:3,long:850,bold:1.6}),["#22335c","#f0e6d2"]}].forEach((c,h)=>{let d=h%2*1024,f=(h>>1)*400;e.save(),e.beginPath(),e.rect(d,f,1024,400),e.clip(),e.transform(0,-1,1024/Ft,0,d,f+Bc);let[u,g]=c(fo[h].slice(1));o(Ft-44,44,u),e.globalAlpha=.85,o(Ft-60,7,u),e.fillRect(0,0,8,Ft),e.fillRect(Bc-8,0,8,Ft),e.restore(),e.fillStyle=g,e.fillRect(h*2048/12,2400,2048/12+1,100)}),i}var m0=new I(1.475,.7918,-2.923),V_=new I(1.39,.772,-3.133),W_=new I(0,1,0),q_=new I(.309,0,-.951),g0=Math.PI/180,X_=33.3/60*Math.PI*2,j_='"Shippori Mincho","Noto Serif TC",serif';function b0(i,e,t,n){let s=document.createElement("canvas");s.width=s.height=512;let r=new xn(s);r.colorSpace=Nt,r.flipY=!1,r.anisotropy=8;let a=new rt({side:gt,uniforms:{t:{value:r},env:t,ang:{value:0},hub:{value:V_}},vertexShader:"attribute vec4 color;varying vec2 u;varying vec3 c,n,w;varying float g;void main(){u=uv;c=color.rgb;g=floor(color.a*255.+.5);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D t;uniform float ang;uniform vec3 hub;varying vec2 u;varying vec3 c,n,w;varying float g;${n}
      float glint(vec3 V,vec3 T,vec3 L,float k){vec3 H=normalize(normalize(L-w)+V);float x=dot(T,H);return pow(max(0.,1.-x*x),k);}
      void main(){vec3 V=normalize(cameraPosition-w),N=normalize(n);if(dot(N,V)<0.)N=-N;vec3 l=c*2.3,o;float nv=clamp(dot(N,V),0.,1.),f=pow(1.-nv,5.);
        if(g<1.5){vec2 p=(u-.5)*2.;float r=length(p),s=sin(ang),k=cos(ang);vec2 q=mat2(k,s,-s,k)*p;
          if(r<.338){o=pow(texture2D(t,q/.338*.5+.5).rgb,vec3(2.2))*l*(1.-.35*smoothstep(.322,.338,r))+mirrorAt(w,reflect(-V,N),3.6)*(.012+.12*f);}
          else{vec3 R=normalize(vec3(w.x-hub.x,0.,w.z-hub.z)),T=vec3(-R.z,0.,R.x);float a=atan(q.y,q.x),fw=fwidth(r)*420.,groove=mix(.5+.5*sin(r*420.*6.2832),.5,clamp(fw*1.4,0.,1.)),gap=0.;
            for(int i=0;i<6;i++){float d=abs(r-(.40+float(i)*.0985+.012*sin(float(i)*2.3)));gap=max(gap,1.-smoothstep(.002,.0045+fwidth(r),d));}
            float edge=smoothstep(.972,.985,r),run=1.-smoothstep(.375,.385,r),wob=.86+.14*sin(a*2.+r*9.)*sin(a*5.-1.3);
            float z=glint(V,T,vec3(.05,2.47,-3.15),340.)*.55+glint(V,T,vec3(-.35,2.1,-5.2),520.)*.34;z*=wob*(.62+.55*groove)*(1.-.55*gap)*(1.-.6*max(edge,run));
            o=vec3(.010,.010,.013)*(.6+l)+mix(vec3(1.,.86,.68),vec3(.70,.82,1.),.35)*z*(.10+.55*max(c.r,c.b)*2.)+mirrorAt(w,reflect(-V,N),2.6)*(.030+.45*f)+vec3(.018)*gap;}}
        else if(g<2.5){float h=1.-u.y,d=step(.5,fract((u.x+ang/6.2832)*(h<.42?96.:120.)))*step(.12,h)*step(h,.74)*(1.-step(.40,h)*step(h,.46));if(h>.9)d=0.;o=mix(vec3(.62,.64,.68),vec3(.05,.05,.06),d)*l*.9+mirrorAt(w,reflect(-V,N),1.4)*mix(.42,.05,d);}
        else o=vec3(.016)*l+mirrorAt(w,reflect(-V,N),2.)*(.05+.4*f);
        gl_FragColor=vec4(pow(min(o,vec3(1.)),vec3(1./2.2)),1.);}`});i.traverse(d=>{d.isMesh&&(d.material=a)});let o=new Pt;o.position.copy(m0),e.position.sub(m0),o.add(e);let l={mat:a,pivot:o,v:0,a:0,yaw:0,lift:0,on:!1,near:!1,part:0,last:0},c=new vt,h=new vt;return l.label=(d,f)=>{let u=s.getContext("2d"),[g,x,m]=d?.disc??["#8d3b4a","#fbeedd","#e6b45a"];u.fillStyle=g,u.fillRect(0,0,512,512),u.strokeStyle=m;for(let[v,T]of[[236,7],[222,2],[74,2]])u.lineWidth=T,u.beginPath(),u.arc(256,256,v,0,7),u.stroke();u.textAlign="center",u.textBaseline="middle";let p=(v,T,_,y,M)=>{u.fillStyle=M;do u.font=`700 ${_}px ${j_}`;while(u.measureText(v).width>y&&(_-=2)>14);u.fillText(v,256,T)};p(d?.name??"Seren",134,62,330,x),p(f??"33\u2153",380,40,320,x),u.fillStyle=m;for(let v of[118,394]){u.beginPath();for(let T=0;T<8;T++){let _=T*Math.PI/4,y=T%2?8:22;u.lineTo(v+y*Math.sin(_),256-y*Math.cos(_))}u.fill()}u.fillStyle="#0c0b0d",u.beginPath(),u.arc(256,256,17,0,7),u.fill(),r.needsUpdate=!0},l.step=(d,f)=>{let u=Math.min(.1,(d-l.last)/1e3);if(u<.03)return!1;l.last=d;let g=l.playing?-(13.7+21.2*l.part):0,x=Math.abs(g-l.yaw),m=l.playing&&x<.8&&l.on?0:1,p=!l.playing&&x<.3;l.v+=((l.on?X_:0)-l.v)*(1-Math.exp(-u*(l.on?2.2:1.3))),Math.abs(l.v)<.01&&(l.v=0),f||(l.a=(l.a+l.v*u)%(Math.PI*2));let v=l.lift,T=l.yaw;return l.lift+=x0((p?0:m)-l.lift,u*1.7),(l.lift>.92||x<.8)&&(l.yaw+=x0(g-l.yaw,u*(x<.8?2:17))),a.uniforms.ang.value=l.a,o.quaternion.copy(c.setFromAxisAngle(W_,l.yaw*g0)).multiply(h.setFromAxisAngle(q_,l.lift*2.6*g0)),l.v>0&&!f||Math.abs(l.lift-v)>1e-4||Math.abs(l.yaw-T)>.001},l.label(),l}var x0=(i,e)=>Math.max(-e,Math.min(e,i));var zc=(i,e,t)=>{let n=Math.sin(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)},Pf=(i,e,t)=>i+(e-i)*t,Ji=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function mo(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s,o=r*r*(3-2*r),l=a*a*(3-2*a);return Pf(Pf(zc(n,s,t),zc(n+1,s,t),o),Pf(zc(n,s+1,t),zc(n+1,s+1,t),o),l)}var nr=(i,e,t)=>mo(i,e,t)*.5+mo(i*2.1,e*2.1,t+3)*.25+mo(i*4.3,e*4.3,t+7)*.14+mo(i*8.9,e*8.9,t+11)*.11;function v0(i,e){let n=(a,o)=>{a.width=a.height=360;let l=a.getContext("2d"),c=l.createImageData(360,360);for(let h=0;h<360;h++)for(let d=0;d<360;d++){let f=(d+.5)/360*2-1,u=(h+.5)/360*2-1,g=Math.hypot(f,u),x=o(f,u,g,Math.atan2(u,f)),m=(h*360+d)*4;c.data[m]=x[0],c.data[m+1]=x[1],c.data[m+2]=x[2],c.data[m+3]=Math.max(0,Math.min(1,x[3]))*255}return l.putImageData(c,0,0),l};n(i,(a,o,l)=>{let c=.83+.34*(nr(a*1.6+4,o*1.6+9,1)-.5)+.13*(nr(a*5.5,o*5.5,2)-.5),h=l/c,d=1-Ji(.93,1.02,h),f=Math.exp(-(((h-.962)/.024)**2)),u=nr(a*2.4+1,o*2.4,5),g=1-Ji(.5,.9,l+.3*(nr(a*3.4+8,o*3.4+2,12)-.5)),x=d*(.12+.26*Ji(.35,.72,u)+.62*g)+f*(.14+.4*u),m=1-Ji(0,.03,Math.min(Math.hypot(a-.9,o+.66)-.03,Math.hypot(a+.88,o-.74)-.042,Math.hypot(a-.78,o-.86)-.018));return[30+14*(1-g),34+18*(1-g),48+26*(1-g),Math.max(x,m*.45)]});let s=n(e,(a,o,l,c)=>{let h=.585+.02*(nr(Math.cos(c)*5+3,Math.sin(c)*5,6)-.5)*2,d=1-Ji(h-.018,h+.012,l),f=nr(a*3+2,o*3+7,8),u=mo(l*82,Math.cos(c-.6)*1.6+4,9),g=Ji(.6,.9,u*(.62+.5*nr(Math.cos(c)*2.2+5,Math.sin(c)*2.2+l*3,10)))*Ji(.22,.27,l),x=.2*Ji(.8,1,Math.abs(Math.cos(c-.75)))*Ji(.23,.4,l),m=14+26*f+150*g*.55+150*x*(.5+u*.5);return[m,m+2,m+11,d*(.93+.07*f)]}),r=360/2;s.fillStyle="#f4efe4",s.beginPath();for(let a=0;a<=90;a++){let o=a/90*Math.PI*2,l=37+1.6*Math.sin(o*3+1)+1.1*Math.sin(o*7);s.lineTo(r+l*Math.cos(o),r+l*Math.sin(o))}s.fill(),s.lineCap="round";for(let a=0;a<22;a++){let o=a/22*Math.PI*2+.06*Math.sin(a*5),l=11,c=28+3.6*Math.sin(a*2.7);s.strokeStyle=`rgba(30,32,44,${.5+.3*(a%3)/2})`,s.lineWidth=2.1+a%2*.7,s.beginPath(),s.moveTo(r+l*Math.cos(o),r+l*Math.sin(o)),s.quadraticCurveTo(r+(l+c)/2*Math.cos(o+.1),r+(l+c)/2*Math.sin(o+.1),r+c*Math.cos(o),r+c*Math.sin(o)),s.stroke()}s.fillStyle="#1b1c26",s.beginPath(),s.arc(r,r,9,0,7),s.fill(),s.fillStyle="#f4efe4",s.beginPath(),s.arc(r,r,3,0,7),s.fill()}var y0=(i,e,t)=>new I(i,t,-e),If=.9254,_0=[[-.092,4.882,.35],[-.206,4.886,2.5],[-.062,4.902,4]],K_=[[-.098,4.888,1.07],[-.131,4.887,1.062],[-.084,4.889,1.092]];function Y_(){let s=[],r=[];for(let o=0;o<=14;o++)for(let l=0;l<=6;l++){let c=o/14,h=l/6*2-1,d=.0118/2*Math.pow(Math.sin(Math.PI*(.08+.86*c)),.62)*(c>.93?1-(c-.93)*3.2*(1-.5*Math.abs(Math.sin(h*4))):1);s.push((c-.5)*.041,.001+.0052*(c-.5)**2*4+.0016*h*h-4e-4*Math.cos(h*7),h*d)}for(let o=0;o<14;o++)for(let l=0;l<6;l++){let c=o*7+l;r.push(c,c+1,c+6+1,c+1,c+6+2,c+6+1)}let a=new St;return a.setAttribute("position",new ct(s,3)),a.setIndex(r),a.computeVertexNormals(),a}function M0(i,e){let t=Y_(),n=new rt({side:gt,vertexShader:"varying vec3 n,w;varying float s;void main(){s=position.x/.041+.5;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:"varying vec3 n,w;varying float s;void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);if(dot(N,V)<0.)N=-N;vec3 a=mix(vec3(.80,.78,.62),vec3(.93,.91,.85),smoothstep(0.,.22,s));float l=max(0.,dot(N,normalize(vec3(.55,.75,.45)))),b=max(0.,dot(N,normalize(vec3(-.1,.5,-1.))));vec3 c=pow(a,vec3(2.2))*(vec3(.40,.37,.36)+vec3(.52,.44,.33)*l+vec3(.12,.16,.26)*b);gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.);}"}),s=_0.map(()=>{let l=new ut(t,n),c=new ut(new En(1,1),new gn({map:e,color:1181702,transparent:!0,opacity:0,depthWrite:!1}));return c.rotation.x=-Math.PI/2,c.renderOrder=3,l.visible=c.visible=!1,i.add(l,c),{m:l,k:c}}),r=0,a=new ln(0,0,0,"YXZ"),o=(l,c,h)=>Math.min(h,Math.max(c,l));return l=>{let c=r++%3,{m:h,k:d}=s[c],[f,u,g]=_0[c],x=y0(...K_[c]),m=y0(f,u,If),p=c===1?-1:1;return h.visible=d.visible=!0,l(2700,v=>{let T=o((v-.1)/.8,0,1),_=v<.1?.015*(v/.1)**2:.015+.985*T**1.18,y=Math.sin(Math.PI*Math.min(1,T*1.02))**.8,M=T*Math.PI*3.3,b=T*T*(3-2*T),S=o((v-.86)/.14,0,1),L=(1-(1-S)**3)*.006;h.position.set(x.x+(m.x-x.x)*b+p*(.026*y*Math.sin(M)+L-.006),x.y+(m.y-x.y)*_+.0035*y*Math.abs(Math.cos(M)),x.z+(m.z-x.z)*b+.012*y*Math.sin(M*.7)),v>=1&&h.position.set(m.x,m.y,m.z);let R=1-b;a.set(.35*R+.75*y*Math.sin(M+1.1),g+(1-b)*p*1.5,p*(-1.05*R*(1-y)-.85*y*Math.cos(M))),h.quaternion.setFromEuler(a);let P=h.position.y-If,U=1-o(P/.07,0,1);d.position.set(h.position.x+P*.25,If+4e-4,h.position.z+P*.2),d.scale.set(.06+P*.5,.034+P*.5,1),d.rotation.z=g*U,d.material.opacity=.5*U*U})}}var Es=.152,xo=Math.acos(.1/Es),Lf=Math.acos(-.1445/Es),Zi=3072,go=1024,J_=7e-4;function S0(){let i=(M,b)=>{let S=document.createElement("canvas");return S.width=M,S.height=b,[S,S.getContext("2d")]},[e,t]=i(Zi,go),[n,s]=i(Zi/2,go/2),r=11,a=()=>(r=r*16807%2147483647)/2147483647,o=go/(Es*(Lf-xo)),l=(M,b)=>{let S=Math.sin(Math.round(M*4e3)*12.9898+Math.round(b*4e3)*78.233)*43758.5453;return S-Math.floor(S)-.5},c={sap:["#1c4fc4","#2a6ae0","#153a9a"],amb:["#ffb02e","#ffc95a","#f08a1c"],rub:["#d81e34","#ee3a48","#a81028"],eme:["#12a06a","#2cc084","#0a7a52"],tur:["#18b4c4","#46d2d6","#0f8ca4"],vio:["#7a3ad0","#9a5ae6"],mil:["#fff0cf","#ffe3ae","#fff8e6"],ros:["#ff7f9a","#ff9fb0"],sky:["#8fc8f0","#b4def6"]},h=M=>{let b=c[M][Math.floor(a()*c[M].length)],S=.86+.26*a();return`rgb(${[1,3,5].map(L=>Math.min(255,parseInt(b.slice(L,L+2),16)*S|0)).join()})`};t.fillStyle="#241710",t.fillRect(0,0,Zi,go),s.fillStyle="rgb(128,128,0)",s.fillRect(0,0,Zi/2,go/2);let d=new Set,f=(M,b)=>{let S=M.map(([D,G])=>[D+l(D,G)*.0011/(Es*Math.sin(G)),G+(d.has(Math.round(G*1e4))?0:l(G,D)*.0011/Es)]),L=S.reduce((D,G)=>D+G[1],0)/S.length,R=Zi/(2*Math.PI)/(Es*Math.max(.18,Math.sin(L))),P=S.map(([D,G])=>[D*Zi/(2*Math.PI)/R,(G-xo)*Es]),U=P.reduce((D,G,Z)=>{let Q=P[(Z+1)%P.length];return D+G[0]*Q[1]-Q[0]*G[1]},0),F=U<0?P.reverse():P,C=J_/2+45e-5,k=F.map((D,G)=>{let Z=F[(G+F.length-1)%F.length],Q=F[(G+1)%F.length],K=[D[0]-Z[0],D[1]-Z[1]],z=[Q[0]-D[0],Q[1]-D[1]],ee=Math.hypot(...K)||1,oe=Math.hypot(...z)||1,ce=[-K[1]/ee,K[0]/ee],se=[-z[1]/oe,z[0]/oe],Re=[ce[0]+se[0],ce[1]+se[1]],et=Math.max(.34,Re[0]*ce[0]+Re[1]*ce[1]);return[D[0]+Re[0]/et*C,D[1]+Re[1]/et*C]}),B=h(b),W=[128+(a()-.5)*150|0,128+(a()-.5)*150|0],V=r;for(let D of[0,-Zi,Zi]){r=V;let G=k.map(([Me,He])=>[Me*R+D,He*o]),Z=G.map(Me=>Me[0]),Q=G.map(Me=>Me[1]),K=Math.min(...Z),z=Math.max(...Z),ee=Math.min(...Q),oe=Math.max(...Q);if(z<-8||K>Zi+8)continue;let ce=(Me,He)=>{Me.beginPath(),G.forEach(([Ke,Ge])=>Me.lineTo(Ke*He,Ge*He)),Me.closePath()};s.fillStyle=s.strokeStyle=`rgb(${W},255)`,s.lineWidth=9e-4*o*.5,s.lineJoin="round",ce(s,.5),s.fill(),s.stroke(),t.save(),t.lineJoin="round",t.fillStyle=t.strokeStyle=B,t.lineWidth=9e-4*o,ce(t,1),t.fill(),t.stroke(),t.clip();let se=(K+z)/2+(a()-.5)*(z-K)*.3,Re=(ee+oe)/2+(a()-.5)*(oe-ee)*.3,et=t.createRadialGradient(se,Re,1,se,Re,Math.max(z-K,oe-ee)*.62);et.addColorStop(0,"rgba(255,248,222,.17)"),et.addColorStop(.55,"rgba(255,246,214,.03)"),et.addColorStop(1,"rgba(24,8,4,.24)"),t.fillStyle=et,t.fillRect(K,ee,z-K,oe-ee),t.lineWidth=1.1;for(let Me=0;Me<3;Me++){t.strokeStyle=Me?"rgba(255,250,232,.20)":"rgba(40,10,10,.16)";let He=K+a()*(z-K),Ke=ee+a()*(oe-ee);t.beginPath(),t.moveTo(He,Ke);for(let Ge=0;Ge<4;Ge++)t.lineTo(He+=(a()-.5)*30,Ke+=(a()-.5)*26);t.stroke()}t.lineWidth=2.6,t.strokeStyle="rgba(255,252,240,.20)",ce(t,1),t.stroke(),t.restore()}},u=2*Math.PI,g=(M,b)=>{d.add(Math.round(M*1e4)),d.add(Math.round(b*1e4))},x=(M,b,S,...L)=>{g(M,b);for(let R=0;R<S;R++){let P=R*u/S,U=(R+1)*u/S;f([[P,M],[U,M],[U,b],[P,b]],L[R%L.length])}},m=(M,b,S,L,R)=>{g(M,b);for(let P=0;P<S;P++){let U=P*u/S,F=(P+.5)*u/S,C=(P+1)*u/S;f([[U,M],[C,M],[F,b]],L[P%L.length]),f([[F,b],[C,M],[C+.5*u/S,b]],R[P%R.length])}},p=(M,b,S,L)=>{g(M,b);for(let R=0;R<S;R++){let P=Math.PI/S,U=(R+.5)*u/S;L((F,C)=>[U+F*P,(M+b)/2+C*(b-M)/2],R)}},v=Math.PI/2-.392,T=Math.PI/2+.392;p(v,T,8,(M,b)=>{let[S,L,R,P,U,F]=[["sap","tur","amb","mil","rub","amb"],["rub","ros","mil","amb","eme","tur"],["tur","sky","amb","mil","vio","sap"],["rub","amb","mil","amb","sap","sky"]][b%4],C=(K,z)=>[K*Math.cos(z),K*Math.sin(z)],k=Math.PI/4,B=K=>C(.13,(K+.5)*k),W=K=>C(.42,(K+.5)*k),V=K=>C(.82,K*k),D=K=>C(.93,(K+.5)*k),G=(K,...z)=>f(z.map(ee=>M(...ee)),K),Z=(K,z)=>[(K[0]+z[0])/2,(K[1]+z[1])/2],Q=(K,z,...ee)=>{let oe=ee.reduce((ce,se)=>[ce[0]+se[0]/4,ce[1]+se[1]/4],[0,0]);ee.forEach((ce,se)=>G(se%2?z:K,ce,Z(ce,ee[(se+1)%4]),oe,Z(ee[(se+3)%4],ce)))};G("amb",...Array.from({length:8},(K,z)=>B(z)));for(let K=0;K<8;K++)G(K%2?"mil":R,B(K-1),W(K-1),W(K),B(K)),G(K%2?L:S,W(K-1),V(K),W(K)),Q(U,F,W(K),V(K),D(K),V(K+1));for(let K=0;K<4;K++){let z=K*Math.PI/2,ee=([Ke,Ge])=>[Ke*Math.round(Math.cos(z))-Ge*Math.round(Math.sin(z)),Ke*Math.round(Math.sin(z))+Ge*Math.round(Math.cos(z))],oe=C(.82,0),ce=D(0),se=C(.93,-.5*k),Re=C(.82,k),et=D(1),Me=[.8,.8],He=(Ke,...Ge)=>G(Ke,...Ge.map(ee));He(P,oe,[1,0],[1,.44],ce),He(P,oe,se,[1,-.44],[1,0]),He("eme",Re,ce,[1,.44],Me),He("eme",Re,Me,[.44,1],et),He(K%2?"rub":"amb",Me,[1,.44],[1,1],[.44,1])}});let _=M=>M/Es,y=v;return x(y-_(.0088),y,64,"amb","sap"),y-=_(.0088),m(y-_(.0165),y,32,["rub"],["mil","sky"]),y-=_(.0165),x(y-_(.0088),y,56,"tur","amb"),y-=_(.0088),m(xo,y,24,["sap"],["eme","amb"]),y=T,x(y,y+_(.0088),64,"sap","amb"),y+=_(.0088),m(y,y+_(.0165),32,["mil","sky"],["rub"]),y+=_(.0165),x(y,y+_(.0088),56,"amb","tur"),y+=_(.0088),p(y,y+_(.043),12,(M,b)=>{let S=(P,...U)=>f(U.map(([F,C])=>M(F,C*2-1)),P),[L,R]=b%2?["rub","ros"]:["amb","rub"];S(R,[0,0],[.24,.3],[0,.64],[-.24,.3]);for(let P of[-1,1]){let U=(F,...C)=>S(F,...C.map(([k,B])=>[k*P,B]));U("mil",[0,0],[.56,0],[.24,.3]),U(L,[.56,0],[.64,.42],[0,.64],[.24,.3]),U("sky",[.56,0],[1,0],[1,.42],[.64,.42]),U("eme",[0,.64],[.64,.42],[.7,.74],[0,1]),U("sap",[.64,.42],[1,.42],[1,1],[.7,.74]),U("tur",[.7,.74],[1,1],[0,1])}}),y+=_(.043),x(y,y+_(.0082),44,"amb","vio"),y+=_(.0082),m(y,y+_(.021),20,["tur"],["rub","mil"]),y+=_(.021),x(y,Lf,20,"sap","amb"),[e,n]}var Nn={mos:{value:null},lampAtW:{value:new I(.05,2.405,-3.15)},spots:{value:0},dusk:{value:0},sway:{value:new Pe}},T0=`uniform sampler2D mos;uniform vec3 lampAtW;uniform float spots,dusk;uniform vec2 sway;vec3 mosaicOn(vec3 w,vec3 N){vec3 d=w-lampAtW;float r=length(d);d/=r;d=normalize(d+vec3(sway.x,0.,sway.y)*.35);float th=acos(clamp(d.y,-1.,1.)),v=(th-${xo.toFixed(5)})/${(Lf-xo).toFixed(5)};if(v<0.||v>1.)return vec3(0.);float u=atan(-d.z,d.x)*.1591549;vec3 p=textureLod(mos,vec2(fract(u),v),3.2).rgb;p*=p*(.42+.58*p);return p*max(0.,dot(N,-d))*mix(smoothstep(1.25,1.8,w.y),.25+.75*smoothstep(.9,1.6,w.y),dusk)*smoothstep(0.,.06,v)/(.35+r*r*.55);}`;function w0(i,e,t){return new rt({uniforms:{...Nn,env:i,t:Nn.mos,cut:{value:t}},vertexShader:"varying vec2 u;varying vec3 n,w,o;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D t,cut;uniform vec3 lampAtW;uniform float dusk;varying vec2 u;varying vec3 n,w;${e}
      void main(){vec3 V=normalize(cameraPosition-w),N=normalize(n);if(dot(N,V)<0.)N=-N;vec3 a=pow(texture2D(t,u).rgb,vec3(2.55)),q=texture2D(cut,u).rgb;float glass=smoothstep(.35,.85,q.b);vec3 c=lampAtW-w;float h=length(c-V*dot(c,V))/.152,hot=exp(-h*h*3.0);
        vec3 E=normalize(vec3(-N.z,1e-4,N.x)),U=cross(N,E),M=normalize(N+(E*(q.r-.5)+U*(q.g-.5))*.62*glass);float f=pow(1.-clamp(dot(M,V),0.,1.),4.);   // \u6BCF\u7247\u73BB\u7483\u7684\u89D2\u5EA6\u7565\u6709\u4E0D\u540C
        vec3 g=a*(1.12+1.50*hot+.35*dusk)+a*a*hot*1.3;g*=mix(1.,.62,smoothstep(.62,1.,h))*mix(.55,1.,glass);g+=mirrorAt(w,reflect(-V,M),.9)*(.085+.55*f)*glass;g=g/(1.+max(0.,max(g.r,max(g.g,g.b))-.85)*.75);gl_FragColor=vec4(pow(min(g,vec3(1.)),vec3(1./2.2)),1.);}`})}var Nf=()=>new Oe,Df=(i,e,t)=>new I(i,t,-e),Z_=(i,e,t)=>Math.min(t,Math.max(e,i)),$_=i=>i*i*(3-2*i),Gn={tm:{value:0},mv:{value:Array.from({length:16},Nf)},fl:{value:Array.from({length:6},()=>new I)},fs:{value:[1,1,1,1,1,1]},fc:{value:[[.35,2.71,.72,.42],[-.38,4.9,1.18,.55],[-1.52,2.32,1.5,.6],[.43,4.72,.98,.62]].map(([i,e,t,n])=>new st(i,t,-e,1/(n*n)))},fa:{value:[0,0,0,0]},puff:{value:new st(0,0,0,0)},shade:{value:1},wave:{value:.0025}},Ff=`uniform mat4 mv[16];uniform float tm;uniform vec4 puff;
// \u63D2\u5728\u74F6\u88E1\u7684\u82B1\uFF1A\u6574\u675F\u4EE5\u74F6\u53E3\u70BA\u652F\u9EDE\u4E00\u8D77\u8F15\u8F15\u5F4E\uFF0C\u8D8A\u9AD8\u52D5\u5F97\u8D8A\u591A\u3002\u56DE\u50B3 false \u8868\u793A\u9019\u500B\u9EDE\u4E0D\u5728\u82B1\u74F6\u9644\u8FD1
bool vase(inout vec3 w){vec2 p=vec2(w.x,-w.z);bool a=p.x>.42&&p.x<.72&&p.y>2.60&&p.y<2.90&&w.y>.62&&w.y<1.1,b=p.x>-.20&&p.x<-.06&&p.y>4.80&&p.y<4.945&&w.y>.925&&w.y<1.18;if(!a&&!b)return false;
float h=max(0.,w.y-(a?.731:.955));vec3 d=w-puff.xyz;float g=1.+puff.w*.45*exp(-dot(d,d)*9.),s=a?0.:2.1;w.xz+=vec2(sin(tm*.90+s)+.35*sin(tm*2.05+s),.7*sin(tm*.73+s+1.))*h*h*(a?.012:.016)*g;return true;}
vec4 moved(vec4 w,int g){return g>0?mv[g]*w:w;}vec3 breeze(vec3 w){vec3 d=w-puff.xyz;float g=1.+puff.w*exp(-dot(d,d)*9.);return vec3(sin(tm*1.15+w.x*3.1+w.y*2.3)+.5*sin(tm*2.7+w.z*7.),.35*sin(tm*1.6+w.z*4.),sin(tm*.95+w.z*2.7+w.y*1.9)+.5*cos(tm*2.3+w.x*6.))*.0016*g;}`,E0="uniform vec4 fc[4];uniform float fa[4];float fall(float q){float e=max(0.,1.-q*.25);e*=e;return e*e;}float near4(vec3 w,out float keep){float k=1.;keep=0.;for(int i=0;i<4;i++){vec3 d=w-fc[i].xyz;float q=dot(d,d)*fc[i].w;k*=1.+fa[i]*fall(q);keep=max(keep,fall(q*.55)*(1.+min(0.,fa[i])*1.4));}return k;}",A0=i=>new rt({side:gt,uniforms:{tm:Gn.tm,fl:Gn.fl,fs:Gn.fs,shade:Gn.shade},vertexShader:`attribute vec4 color;uniform vec3 fl[6];uniform float fs[6];uniform float tm,shade;varying vec3 c;void main(){vec4 w=modelMatrix*vec4(position,1.);float b=1.;
  for(int i=0;i<6;i++){vec3 d=w.xyz-fl[i];if(dot(d.xz,d.xz)<.00030&&d.y>-.004&&d.y<.060){float f=float(i)*2.4,h=clamp(d.y/.043,0.,1.),s=fs[i],a=sin(tm*7.3+f)+.6*sin(tm*12.7+f*1.7);w.xz=fl[i].xz+d.xz*mix(.25,1.,s)*(1.+.05*a);w.x+=h*h*(.0032*sin(tm*2.9+f)+.0012*a);w.z+=h*h*.0022*sin(tm*3.7+f*1.3);w.y=fl[i].y+d.y*s*(1.+.075*a+.05*sin(tm*3.1+f));b=s<.02?0.:.90+.06*a;}}
  vec3 q=w.xyz-vec3(.43,.99,-4.76);if(dot(q,q)<.040)b=mix(.13,1.,shade);c=color.rgb*b;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:"varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}"});function R0({data:i,scene:e,inside:t,halos:n,dot:s,lamp:r,calm:a,wake:o}){let l=Object.fromEntries(Object.entries(i.moves).map(([V,D])=>[V,Df(...D)])),c=Nf(),h=Nf(),d=new vt,f=new I(0,1,0),u=new I(1,0,0),g=new I(0,0,1),x=new I(1,1,1),m=new I,p=new I,v=new I;i.flames.forEach((V,D)=>Gn.fl.value[D].copy(Df(V[0],V[1],V[2])));let T=(V,D,G=m,Z=x)=>Gn.mv.value[V].compose(v.copy(l[V]).add(G),D,Z).multiply(c.makeTranslation(-l[V].x,-l[V].y,-l[V].z)),_=(V,D)=>d.setFromAxisAngle(V,D),y={t:0,slow:!1,birds:[{y:0,ty:0,n:0,hop:-9,r:-42},{y:0,ty:0,n:0,hop:-9,r:-28}],sand:0,flip:-9,ring:0,ringV:.16,wob:[-9,-9],hop:-9,puff:-9,wave:-9,swing:0,swingV:0,out:[0,0,0],shadeTo:1,night:0},M=90,b=new Float32Array(M*3),S=new Float32Array(M);for(let V=0;V<M;V++)b.set([-1.3+2.6*Math.random(),.25+2.1*Math.random(),-4.7+3.6*Math.random()],V*3),S[V]=Math.random()*40;let L=new St;L.setAttribute("position",new Ht(b,3)),L.setAttribute("sd",new Ht(S,1));let R=new mi(L,new rt({transparent:!0,depthWrite:!1,blending:Ks,uniforms:{tm:Gn.tm,k:{value:1}},vertexShader:"attribute float sd;uniform float tm,k;varying float a;void main(){vec3 p=position+vec3(sin(tm*.11+sd)*.16,sin(tm*.083+sd*2.)*.13,cos(tm*.097+sd*1.3)*.16);vec4 v=viewMatrix*vec4(p,1.);float d=-v.z;gl_PointSize=clamp(k*.0052/d,1.2,5.);float beam=exp(-pow(abs(p.x-.1-(p.z+4.8)*.10)*1.5,2.))*smoothstep(-1.4,-4.4,p.z);a=(.10+.34*beam)*(.55+.45*sin(tm*.7+sd*3.))*smoothstep(.25,.7,d);gl_Position=projectionMatrix*v;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.86,.92,1.,a*smoothstep(.5,.1,d));}"}));R.frustumCulled=!1,t.add(R);let P=new ut(new En(.075,.15,1,1),new rt({transparent:!0,depthWrite:!1,uniforms:{tm:Gn.tm},vertexShader:"varying vec2 u;void main(){u=uv;vec4 c=modelMatrix*vec4(0.,0.,0.,1.);vec3 r=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));vec3 p=c.xyz+r*position.x+vec3(0.,position.y,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"uniform float tm;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}void main(){float x=u.x-.5+(n(vec2(u.y*2.4-tm*.42,tm*.13))-.5)*.42*u.y,w=.05+.20*u.y,a=exp(-x*x/(w*w))*(.35+.65*n(vec2(u.x*5.,u.y*3.4-tm*.55)))*smoothstep(0.,.10,u.y)*smoothstep(1.,.35,u.y);gl_FragColor=vec4(.93,.94,1.,a*.23);}"}));P.position.copy(Df(.765,2.675,.775)),P.renderOrder=5,t.add(P);let U=[],F=V=>{for(let D=0;D<4;D++){let G=new gs(new Bi({map:s,color:12173520,transparent:!0,opacity:0,depthWrite:!1}));G.position.copy(V),G.renderOrder=7,e.add(G),U.push({m:G,t0:y.t+D*.14,v:V.clone(),a:D*1.7})}},C=null;function k(V){try{C??=new AudioContext,C.state==="suspended"&&C.resume();let D=C.currentTime+.02,G=2+Math.floor(Math.random()*2);for(let Z=0;Z<G;Z++){let Q=C.createOscillator(),K=C.createGain(),z=D+Z*.13,ee=(V?3900:3e3)*(1+.08*Math.random());Q.type="sine",Q.frequency.setValueAtTime(ee*.82,z),Q.frequency.exponentialRampToValueAtTime(ee*1.28,z+.045),Q.frequency.exponentialRampToValueAtTime(ee*.95,z+.095),K.gain.setValueAtTime(0,z),K.gain.linearRampToValueAtTime(.035,z+.015),K.gain.exponentialRampToValueAtTime(4e-4,z+.11),Q.connect(K).connect(C.destination),Q.start(z),Q.stop(z+.13)}}catch{}}let B=V=>(V.set(Math.sin(y.t*.31)*.004+y.swing,Math.sin(y.t*.23+1)*.003+y.swing*.4),V);y.act={bird(V=!0){y.birds.forEach((D,G)=>{D.hop=y.t+G*.28,D.ty=G?.3:-.25,D.n=y.t+2.2}),V&&k(!1)},rabbit(){y.hop=y.t},daruma(){y.wob[0]=y.t},kokeshi(){y.wob[1]=y.t},ring(){y.ringV=5.2},sand(){y.t-y.flip>1.1&&(y.flip=y.t)},leaves(V){Gn.puff.value.set(V.x,V.y,V.z,0),y.puff=y.t},tapestry(){y.wave=y.t},flame(V){return y.out[V]=y.out[V]?0:1,y.out[V]&&Gn.fl.value.slice(...[[0,1],[1,4],[4,6]][V]).forEach(D=>F(D.clone().add(new I(0,.012,0)))),!y.out[V]},desk(){return y.shadeTo=y.shadeTo?0:1,!!y.shadeTo},lamp(){return y.night=y.night?0:1,y.swingV+=.16,!!y.night}};let W=[[0,1],[1,4],[4,6]];return y.step=V=>{let D=y.t+=V,G=Gn;G.tm.value=D,y.birds.forEach((Q,K)=>{let z=K*2+1;D>Q.n&&(Q.n=D+1.2+Math.random()*3.2,Q.ty=(Math.random()-.5)*1.5),Q.y+=(Q.ty-Q.y)*(1-Math.exp(-V*11));let ee=(D-Q.hop)/.42,oe=ee>0&&ee<1?Math.sin(ee*Math.PI):0,ce=1+.01*Math.sin(D*3.1+K);T(z,_(f,oe*.15),v.clone().set(0,oe*(K?.012:.022),0),p.set(1/ce,ce-(ee>1&&ee<1.35?.05*Math.sin((ee-1)/.35*Math.PI):0),1/ce)),h.copy(G.mv.value[z]);let se=Math.sin(Z_((D-Q.hop)/.8,0,1)*Math.PI)*-.28;T(z+1,d.setFromEuler(new ln(se*.6+.03*Math.sin(D*1.3+K),Q.y,.05*Math.sin(D*.8+K*2)))),G.mv.value[z+1].premultiply(h)});{let Q=(D-y.hop)/.5,K=Q>0&&Q<2?Math.abs(Math.sin(Q*Math.PI))*(Q<1?1:.45):0;T(5,_(f,0),v.clone().set(0,K*.03,0),p.set(1+.05*(K?-K:0),1+.05*K,1-.05*K)),h.copy(G.mv.value[5]),T(6,_(u,-K*.28+.035*Math.sin(D*.9)+(D%7.3<.5?.16*Math.sin(D%7.3/.5*Math.PI*2):0))),G.mv.value[6].premultiply(h)}y.ringV+=(.16-y.ringV)*(1-Math.exp(-V*.55)),y.ring+=y.ringV*V,T(7,_(v.set(.55,.8,.22).normalize().clone(),y.ring));{let Q=(D-y.flip)/.95,K=Q>0&&Q<1?$_(Q)*Math.PI:0;Q>=1&&y.flip>0&&(y.sand=1-y.sand,y.flip=-9),!K&&y.sand>0&&(y.sand=Math.max(0,y.sand-V/26)),_(g,K);let z=d.clone(),ee=(se,Re)=>{let et=l[8],Me=G.mv.value[se];Me.compose(et,z,x).multiply(c.makeTranslation(-et.x,-et.y,-et.z)),Re&&Me.multiply(c.compose(l[se],new vt,Re).multiply(h.makeTranslation(-l[se].x,-l[se].y,-l[se].z)))},oe=Math.pow(1-y.sand,.4),ce=Math.pow(y.sand,.4);ee(8),ee(9,new I(1,Math.max(.001,oe),1)),ee(10,new I(Math.max(.001,ce),Math.max(.001,ce),Math.max(.001,ce))),ee(11,y.sand>.01&&!K?new I(1,1,1):new I(.001,.001,.001))}{let Q=new Date,K=Q.getMinutes()+Q.getSeconds()/60,z=Q.getHours()%12+K/60;T(12,_(g,-z/12*Math.PI*2)),T(13,_(g,-K/60*Math.PI*2))}[14,15].forEach((Q,K)=>{let z=D-y.wob[K],ee=z<5?(K?.2:.52)*Math.exp(-z*(K?1.5:.95))*Math.sin(z*(K?9:7.4)):0;T(Q,K?_(u,ee):d.setFromEuler(new ln(ee*.5,ee*.3,ee)))});{let Q=D-y.puff;G.puff.value.w=Q<4?5*Math.exp(-Q*1.25)*Math.min(1,Q*6):0;let K=D-y.wave;G.wave.value=.0025+(K<5?.017*Math.exp(-K*.85)*Math.min(1,K*3):0)}W.forEach(([Q,K],z)=>{let ee=y.out[z]?0:1;for(let se=Q;se<K;se++)G.fs.value[se]+=(ee-G.fs.value[se])*(1-Math.exp(-V*(ee?5:14)));let oe=G.fs.value[Q],ce=.55*Math.sin(D*7.3+z*2.4)+.45*Math.sin(D*12.7+z*4.1)+.5*Math.sin(D*2.1+z);G.fa.value[z]=-.62*(1-oe)+.055*ce*oe,n.flames[z].material.opacity=(.48+.05*ce)*oe}),G.shade.value+=(y.shadeTo-G.shade.value)*(1-Math.exp(-V*9)),G.fa.value[3]=-.7*(1-G.shade.value),n.desk.material.opacity=.5*G.shade.value,y.swingV+=(-y.swing*5.6-y.swingV*.42)*V,y.swing+=y.swingV*V;let Z=B(Nn.sway.value);r.rotation.set(Z.y*.8,0,Z.x),Nn.lampAtW.value.set(0,-1.363,0).applyEuler(r.rotation).add(r.position),n.lamp.position.copy(Nn.lampAtW.value),Nn.dusk.value+=(y.night-Nn.dusk.value)*(1-Math.exp(-V*2.6)),Nn.spots.value=.085+1.15*Nn.dusk.value;for(let Q=U.length-1;Q>=0;Q--){let K=U[Q],z=(D-K.t0)/1.9;if(!(z<0)){if(z>=1){e.remove(K.m),K.m.material.dispose(),U.splice(Q,1);continue}K.m.position.set(K.v.x+.014*Math.sin(z*5+K.a)*z,K.v.y+.11*z,K.v.z),K.m.scale.setScalar(.01+.045*z),K.m.material.opacity=.2*Math.sin(Math.PI*Math.min(1,z*1.1))}}},y.dust=R,y.step(0),y}function $i(i){return i.uniforms&&!i.uniforms.dusk&&(i.uniforms.dusk=Nn.dusk),i.fragmentShader=i.fragmentShader.replace(/\}\s*$/,"gl_FragColor.rgb*=mix(vec3(1.),vec3(.40,.46,.64),dusk);}").replace(/void main\(\)/,"uniform float dusk;void main()"),i.needsUpdate=!0,i}function C0(i,e){return new rt({uniforms:{t:{value:i},h:{value:e}},side:gt,vertexShader:"attribute vec4 color;varying vec2 u;varying vec3 c,n,w;void main(){u=uv;c=color.rgb*2.;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D t,h;varying vec2 u;varying vec3 c,n,w;
      const vec2 SIZE=vec2(1.56,1.2949);   // \u6574\u5F35\u5716\u5C0D\u61C9\u7684\u516C\u5C3A\u6578
      float fall(vec3 N,vec3 L){return max(0.,dot(N,normalize(L-w)));}
      float lit(vec3 N){return .30+.62*fall(N,vec3(.05,2.40,-3.15))+.60*fall(N,vec3(.24,1.95,-5.1));}
      void main(){vec3 V=normalize(cameraPosition-w),N=normalize(n);if(dot(N,V)<0.)N=-N;
        vec3 sx=dFdx(w),sy=dFdy(w);vec2 ux=dFdx(u)*SIZE,uy=dFdy(u)*SIZE;float d=ux.x*uy.y-ux.y*uy.x;d=abs(d)<1e-12?1e-12:d;vec3 T=normalize((sx*uy.y-sy*ux.y)/d),B=normalize((sy*ux.x-sx*uy.x)/d);
        vec2 e=max(vec2(1./1024.,1./850.),fwidth(u)*.75);vec2 s=vec2(texture2D(h,u+vec2(e.x,0.)).r-texture2D(h,u-vec2(e.x,0.)).r,texture2D(h,u+vec2(0.,e.y)).r-texture2D(h,u-vec2(0.,e.y)).r)*.0095/(2.*e*SIZE);
        vec3 M=normalize(N-(T*s.x+B*s.y)*1.7);float r=lit(M)/lit(N);
        vec3 a=pow(texture2D(t,u).rgb,vec3(2.2))*c*1.32*clamp(r*r*(.55+.45*r),.35,1.9);float f=1.-clamp(dot(M,V),0.,1.);a+=c*f*f*f*.035;   // \u68C9\u5E03\u908A\u7DE3\u7684\u4E00\u5C64\u7D68\u6BDB
        a=a/(1.+max(0.,max(a.r,max(a.g,a.b))-.72)*.55);gl_FragColor=vec4(pow(min(a,vec3(1.)),vec3(1./2.2)),1.);}`})}function P0(i){let e=matchMedia("(max-aspect-ratio:19/20)");for(let t of document.querySelectorAll(".sheet")){let n=t.querySelector("header"),s=t.querySelector(".grip"),r=0,a=0,o=!1,l=0;n.addEventListener("pointerdown",h=>{!e.matches||t.classList.contains("mini")||h.target.closest("button:not(.grip)")||(o=!0,l=0,r=h.clientY,a=t.offsetHeight,n.setPointerCapture(h.pointerId))}),n.addEventListener("pointermove",h=>{o&&(l=h.clientY-r,!(Math.abs(l)<6)&&(t.classList.add("pull"),t.style.height=`${Math.min(innerHeight*.92,Math.max(120,a-l))}px`))});let c=()=>{o&&(o=!1,t.classList.remove("pull"),t.style.height="",!(Math.abs(l)<6)&&(l<-40?t.classList.add("tall"):l>40&&(t.classList.contains("tall")&&l<a*.62?t.classList.remove("tall"):(t.classList.remove("tall"),i()))))};n.addEventListener("pointerup",c),n.addEventListener("pointercancel",c),s.onclick=()=>{Math.abs(l)<6&&t.classList.toggle("tall"),l=0}}}function Of(i,e,t){let n=[...e.querySelectorAll("h3")],s=n.map(a=>{let o=document.createElement("button");return o.textContent=a.textContent,o.onclick=()=>e.scrollTo({top:a.offsetTop-e.offsetTop,behavior:t?"auto":"smooth"}),o}),r=()=>{let a=e.scrollTop+60,o=0;n.forEach((l,c)=>{l.offsetTop-e.offsetTop<=a&&(o=c)}),e.scrollTop>0&&e.scrollTop+e.clientHeight>=e.scrollHeight-4&&(o=n.length-1),s.forEach((l,c)=>l.setAttribute("aria-current",c===o))};i.append(...s),e.addEventListener("scroll",r,{passive:!0}),new ResizeObserver(r).observe(e)}var Q_=`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+1.),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`,e2=`uniform float tm;uniform sampler2D mt;varying vec3 w;${Q_}
const vec2 MOON=vec2(-.078,.150);
vec3 stars(vec2 p,float n,float dens,float px){vec2 g=p*n,i=floor(g),f=fract(g)-.5;float r=h1(i+n);if(r<1.-dens)return vec3(0.);vec2 o=(vec2(h1(i+3.1),h1(i+7.7))-.5)*.7;float d=length(f-o)/n,s=mix(.00055,.0016,pow(h1(i+1.7),6.)),tw=.72+.28*sin(tm*(1.+3.*h1(i+5.))+r*40.);
  float v=max(exp(-d*d/(s*s+px*px*.35)),.0)*s*s/(s*s+px*px*.35)*2.2+exp(-d/(s*3.))*.045;v*=smoothstep(.5,.32,max(abs(f.x),abs(f.y)));vec3 c=mix(vec3(.72,.82,1.),vec3(1.,.88,.72),step(.72,h1(i+9.)));return c*v*tw*(.35+1.5*pow(h1(i+2.),3.));}
float ridge(float x,float f,float s){return fb(vec2(x*f+s,s*3.1))*.72+.28*ns(vec2(x*f*5.+s,s));}
// \u5BCC\u58EB\u5C71\u662F\u4E8B\u5148\u7B97\u597D\u7684\u5716\uFF08blender/fuji.c\uFF09\uFF1AFX \u662F\u5C71\u9802\u7684\u65B9\u4F4D\u89D2\uFF0C\u5716\u6DB5\u84CB\u5DE6\u53F3\u5404 .46\u3001\u9AD8 .140
const float FX=.052;vec4 fuji(vec2 p,float px){vec2 u=vec2((p.x-FX)/.92+.5,1.-p.y/.140);if(u.x<0.||u.x>1.||u.y<0.)return vec4(0.);return textureLod(mt,vec2(u.x,min(u.y,.985)),max(0.,log2(px*2048./.92)));}
// \u5929\u7A7A\u8207\u9060\u5C71\u3002p.x \u662F\u65B9\u4F4D\u89D2\uFF0Cp.y \u662F\u4EF0\u89D2\uFF08\u6B63\u5207\uFF09
vec3 air(vec2 p,float px,float mirror){float e=max(p.y,0.);vec3 c=mix(vec3(.048,.086,.232),vec3(.019,.042,.142),smoothstep(0.,.30,e));c=mix(c,vec3(.007,.015,.062),smoothstep(.22,.95,e));c+=vec3(.080,.064,.112)*exp(-e*13.)+vec3(.085,.050,.062)*exp(-e*38.);
  vec2 q=vec2(p.x,atan(p.y));float band=dot(q-vec2(.30,.42),normalize(vec2(.62,.78))),mw=exp(-band*band*26.)*smoothstep(.06,.35,e);if(mw>.02){float d=fb(q*7.5+3.),k=fb(q*17.+8.);c+=mw*(vec3(.105,.125,.245)*pow(d,1.6)*1.9+vec3(.14,.085,.15)*pow(k,3.)*1.5)*(1.-.7*smoothstep(.45,.75,fb(q*11.+20.))*exp(-band*band*180.));}
  float fade=smoothstep(.02,.11,e);c+=(stars(q,38.,.20,px)+stars(q+4.,85.,.24,px)*.60+stars(q+9.,210.,.12+.62*mw,px)*.46)*fade*mix(1.,.55,mirror)*smoothstep(.0163,.0180,length(p-MOON));
  vec2 m=(p-MOON);float d=length(m),R=.0165;c+=vec3(.55,.66,.95)*(exp(-d*17.)*.15+exp(-d*60.)*.26);
  if(d<R*1.08){float z=sqrt(max(0.,1.-d*d/(R*R)));vec3 n=vec3(m/R,z);float lit=smoothstep(-.02,.22,dot(n,normalize(vec3(-.63,-.20,-.75)))),mar=fb(m*140.+4.)*.6+fb(m*340.)*.4,cr=smoothstep(.55,.72,ns(m*490.));vec3 s=vec3(1.,.965,.88)*(.92-.40*smoothstep(.42,.66,mar)+.10*cr);c=mix(c,mix(c*1.03+vec3(.010,.013,.026)*(1.15-.6*mar),s*1.18,lit),smoothstep(R*1.02,R*.98,d));}
  float cl=fb(vec2(p.x*3.1+tm*.0065,p.y*17.-1.7)+fb(vec2(p.x*7.-tm*.004,p.y*22.))*.6),cm=smoothstep(.52,.86,cl)*smoothstep(.05,.12,e)*smoothstep(.62,.24,e);c=mix(c,vec3(.150,.185,.330)+vec3(.30,.33,.42)*exp(-d*7.),cm*.42);
  float t0=mod(tm,17.),id=floor(tm/17.);if(t0<1.25&&mirror<.5){vec2 a=vec2(mix(-.55,.45,h1(vec2(id,2.))),mix(.34,.60,h1(vec2(id,5.)))),v=normalize(vec2(mix(-1.,1.,step(.5,h1(vec2(id,9.)))),-.46)),b=p-a-v*t0*.34;float al=dot(b,v),ac=abs(dot(b,vec2(-v.y,v.x)));c+=vec3(.85,.92,1.)*exp(-ac*ac/(px*px*1.2+1.4e-6))*smoothstep(-.115,0.,al)*step(al,.002)*sin(t0/1.25*3.1416)*1.1;}
  // \u9060\u5230\u8FD1\uFF1A\u4E09\u5C64\u5C71\uFF0C\u4E2D\u9593\u662F\u7A4D\u96EA\u7684\u4E3B\u5CF0
  float r1=.038+.052*ridge(p.x,3.2,2.)*smoothstep(-.12,-.55,p.x)+.050*ridge(p.x,2.8,7.)*smoothstep(.30,.70,p.x);c=mix(c,vec3(.112,.165,.335)+vec3(.05,.05,.07)*(1.-e/.09),smoothstep(-px,px,r1-p.y)*.92);
  vec4 F=fuji(p,px);if(F.a>0.){vec3 f=pow(F.rgb,vec3(2.2))*vec3(1.02,1.04,1.12);f=mix(f,vec3(.120,.158,.318),exp(-p.y*30.)*.86+.05);c=mix(c,f,F.a);}
  float r2=.013+.040*ridge(p.x,4.6,11.)*smoothstep(-.02,-.42,p.x)+.044*ridge(p.x,5.2,15.)*smoothstep(.16,.55,p.x);c=mix(c,vec3(.058,.093,.215)+vec3(.045,.045,.07)*exp(-e*60.),smoothstep(-px,px,r2-p.y));
  // \u5C0D\u5CB8\u7684\u6A39\u5F71\u8207\u71C8\u706B
  float tx=p.x*150.,ti=floor(tx),tf=fract(tx)-.5,th=.0045+.0095*h1(vec2(ti,4.))*smoothstep(.25,.75,ns(vec2(p.x*9.,2.)));float tr=th*(1.-abs(tf)*1.7);c=mix(c,vec3(.022,.038,.098),smoothstep(-px,px,tr-p.y));
  if(e<.022){float lx=p.x*95.,li=floor(lx);float on=step(.60,h1(vec2(li,8.)))*smoothstep(.42,.60,ns(vec2(p.x*7.+3.,5.)));vec2 lp=vec2((fract(lx)-.5-(h1(vec2(li,1.))-.5)*.6)/95.,p.y-.0026-.0045*h1(vec2(li,3.)));float ld=length(lp),fl=.86+.14*sin(tm*(1.4+h1(vec2(li,6.))*3.)+li);c+=on*fl*mix(vec3(1.,.66,.30),vec3(1.,.82,.52),h1(vec2(li,2.)))*(exp(-ld*ld/(1.1e-6+px*px*.4))*1.25+exp(-ld*420.)*.30);}
  float ms=fb(vec2(p.x*4.+tm*.010,p.y*34.))*exp(-e*52.);return mix(c,vec3(.235,.275,.470),ms*.62);}
void main(){vec3 d=normalize(w-cameraPosition);float hz=length(d.xz);vec2 p=vec2(atan(d.x,-d.z),d.y/hz);float q=max(fwidth(p.y),1e-5);vec3 c;
  if(p.y>0.)c=air(p,q,0.);else{float e=-p.y,z=1.6/max(e,.0025);vec2 x=vec2(p.x*z,z);float a=fb(vec2(x.x*1.6+tm*.10,x.y*.42-tm*.18)),b=ns(vec2(x.x*5.2-tm*.22,x.y*1.5+tm*.35)),r=(a-.47)*1.15+(b-.5)*.42,amp=.0040+.105*e;vec2 m=vec2(p.x+r*amp*.35,max(.0006,e*(1.-.10*e)+r*amp));
    c=air(m,q*2.+amp*.05,1.);float fr=mix(.88,.42,smoothstep(0.,.55,e));c=mix(vec3(.014,.030,.090),c*vec3(.84,.92,1.02),fr);
    float s=abs(p.x-MOON.x),path=exp(-s*s/(.0010+.030*e*e+.0045*e)),gl=ns(vec2(x.x*13.+tm*.5,x.y*5.2-tm*1.1))*ns(vec2(x.x*7.-tm*.4,x.y*2.6+tm*.8));c+=vec3(.86,.92,1.)*path*(smoothstep(.36,.62,gl)*1.05+.055)*smoothstep(0.,.02,e);
    c+=vec3(.10,.13,.22)*smoothstep(.60,.78,a)*.10;float mst=fb(vec2(p.x*5.-tm*.012,e*30.))*exp(-e*44.);c=mix(c,vec3(.225,.265,.455),mst*.55);
    // \u5C0F\u8239\u8207\u8239\u982D\u7684\u71C8
    vec2 o=vec2(.040+.012*sin(tm*.021),-.0465+.0007*sin(tm*.9));vec2 k=(p-o)/.034;k=mat2(.9995,.03*sin(tm*.7),-.03*sin(tm*.7),.9995)*k;float hull=max(abs(k.x)-(.92+.34*k.y),max(k.y-(.05+.17*k.x*k.x),-k.y-.20+.05*k.x*k.x));float man=min(length((k-vec2(.18,.34))*vec2(1.15,.62))-.150,length(k-vec2(.18,.585))-.082),pole=max(abs(k.x+.72-.05*k.y)-.012,max(-k.y,k.y-.62));float sh=min(hull,min(man,pole));c=mix(c,vec3(.018,.024,.055),smoothstep(q/.034,-q/.034,sh));
    vec2 lt=k-vec2(-.69,.58);float ld=length(lt);c+=vec3(1.,.66,.30)*(exp(-ld*ld*160.)*1.5+exp(-ld*4.2)*.30);vec2 rf=p-o-vec2(-.0235,-.0285);rf.x+=r*.0035;c+=vec3(1.,.60,.25)*exp(-rf.x*rf.x*52000.)*smoothstep(-.050,.004,rf.y)*smoothstep(.016,-.002,rf.y)*(.35+.75*b);}
  // \u8FD1\u8655\u7A97\u4E0B\u7684\u96EA\u5CB8\u8207\u677E\u6A39
  vec2 nr=vec2(p.x+cameraPosition.x*.10,p.y);float sb=-.60+.035*sin(nr.x*3.1+1.)+.020*sin(nr.x*7.3);float sn=smoothstep(-q,q,sb-nr.y);if(sn>0.){float g=fb(nr*vec2(14.,30.));vec3 s=mix(vec3(.20,.27,.50),vec3(.52,.62,.86),smoothstep(.0,-.10,nr.y-sb)*.35+.42*g);s+=step(.985,h1(floor(nr*900.)))*.25*(.5+.5*sin(tm*2.+nr.x*400.));c=mix(c,s,sn);}
  for(int i=0;i<4;i++){float fi=float(i),cx=(i==0?-.62:i==1?-.88:i==2?.74:1.02),hh=(i==0?.50:i==1?.72:i==2?.56:.80),y0=-.62;float y=(nr.y-y0)/hh;if(y>-.05&&y<.965){float lay=fract(y*6.),W=(1.-y)*.175*hh*1.7*(.62+.55*(1.-lay))+.006*sin(y*70.+fi),dx=abs(nr.x-cx+.003*sin(tm*.7+fi+y*4.)*y);float in_=smoothstep(q,-q,dx-W);vec3 tc=mix(vec3(.020,.040,.095),vec3(.42,.52,.78),smoothstep(.62,.90,lay+.18*ns(vec2(nr.x*90.,y*40.)))*.80);c=mix(c,tc,in_);}}
  gl_FragColor=vec4(pow(clamp(c*vec3(.80,.86,.98),0.,1.),vec3(1./2.2))+(h1(gl_FragCoord.xy)-.5)/255.,1.);}`;function I0(i,e){let t=new ut(new En(9,7.5),new rt({uniforms:{tm:i,mt:{value:e}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:e2}));return t.position.set(.24,2,-5.62),t.renderOrder=1,t.frustumCulled=!1,t.visible=!1,t}var Uf=[-.078,.15];var ir=[{x:512,name:"\u304E\u3087\u3046\u3056",tint:[1,.9,.74],bloom:16769720,k:.85},{x:1024,name:"\u4E0A\u6620\u4E2D",tint:[1,.2,.13],bloom:16734788,k:1}],na={lampP:{value:[new I,new I]},lampC:{value:[new I,new I]},lampOn:{value:0}},kf="uniform vec3 lampP[2],lampC[2];uniform float lampOn;vec3 lampAt(vec3 w,vec3 N,int own){vec3 s=vec3(0.);for(int i=0;i<2;i++){if(i==own)continue;vec3 d=lampP[i]-w;float r=length(d);s+=lampC[i]*(.35+.65*max(0.,dot(N,d/max(r,1e-4))))/(1.+pow(r/.045,2.)*1.6);}return s;}",L0="int plate(vec2 u){vec2 p=u*vec2(2048.,2304.);if(p.y>512.)return -1;return p.x>512.&&p.x<778.?0:p.x>1024.&&p.x<1290.?1:-1;}float tubes(vec2 u,int i){float x=(u.x*2048.-(i==0?512.:1024.))/266.,y=u.y*2304./512.;return (.62+.62*(exp(-pow((x-.30)/.15,2.))+exp(-pow((x-.70)/.15,2.))))*smoothstep(-.05,.10,y)*smoothstep(1.05,.90,y);}";function D0(i,e,t,n,s,r){let a=[],o=[0,0],l=[!1,!1],c=[],h=new I;for(let x of ir){let m=new tn;i.traverse(p=>{if(!p.isMesh)return;let v=p.geometry.attributes.uv,T=p.geometry.attributes.position;for(let _=0;_<v.count;_++){let y=v.getX(_)*2048,M=v.getY(_)*2304;M>6&&M<506&&y>x.x+6&&y<x.x+260&&m.expandByPoint(h.fromBufferAttribute(T,_).applyMatrix4(p.matrixWorld))}}),a.push(m)}a.forEach((x,m)=>{let p=x.getCenter(new I);na.lampP.value[m].copy(p).z+=.01;let v=e(t,p.clone().add(new I(0,0,-.014)),.26,ir[m].bloom,0);v.renderOrder=8,v.visible=!1,c.push(v),x.expandByVector(new I(.007,.012,.014))});let d=(x,m)=>{o[x]=m,na.lampC.value[x].set(...ir[x].tint).multiplyScalar(m*ir[x].k),na.lampOn.value=Math.max(...o),c[x].material.opacity=[.58,.72][x]*m,c[x].visible=m>.001},f=[[0,0],[.1,.85],[.17,.12],[.3,.95],[.37,.45],[.52,1],[1,1]],u=x=>{let m=1;for(;f[m][0]<x;)m++;let[p,v]=f[m-1],[T,_]=f[m];return v+(_-v)*(x-p)/(T-p)};return{flip:x=>{l[x]=!l[x],r(s.sign(ir[x].name,l[x]));let m=o[x],p=l[x];n(p?760:220,v=>{l[x]===p&&d(x,p?u(v):m*(1-v))})},lit:l,at(x){let m=-1,p=9;return a.forEach((v,T)=>{let _=x.ray.intersectBox(v,h);_&&_.distanceTo(x.ray.origin)<p&&(p=_.distanceTo(x.ray.origin),m=T)}),m}}}var nn=[{id:"natori",name:"\u306A\u3068\u308A",en:"natori",disc:["#1f7f56","#f6f3e4","#1d3150"],songs:[["H08YWE4CIFQ","Overdose"],["VDdLF1YubI0","\u30D7\u30ED\u30DD\u30FC\u30BA"],["LFoyXEFaz2Q","\u7D76\u5BFE\u96F6\u5EA6"],["gNg2Qw5R-Q4","\u30BB\u30EC\u30CA\u30FC\u30C7"],["4Pls29qqg6Y","\u30D5\u30E9\u30A4\u30C7\u30FC\u30FB\u30CA\u30A4\u30C8"],["1pI242Hsi5U","\u91D1\u6728\u7280"],["d2IQpD8Wzo0","\u30A8\u30A6\u30EC\u30AB"],["49tyOkJ0uLs","IN_MY_HEAD"],["l0vUtRwObp4","Sleepwalk"],["GQrppVgwz5o","Cult."],["4d9RSxd7Soo","Puppet"],["gIQX7ibvWBs","\u30DD\u30EB\u30BF\u30FC\u30AC\u30A4\u30B9\u30C8"]]},{id:"kitani",name:"\u30AD\u30BF\u30CB\u30BF\u30C4\u30E4",en:"Tatsuya Kitani",disc:["#e4e2dc","#1f2a3c","#3f78a8"],songs:[["zuoVd2QNxJo","\u9752\u306E\u3059\u307F\u304B"],["pb_fwnVamdI","\u30B9\u30AB\u30FC"],["pdkXf2Ztunk","\u305A\u3046\u3063\u3068\u3044\u3063\u3057\u3087\uFF01"],["v7_Jo4SfICk","\u60AA\u9B54\u306E\u8E0A\u308A\u65B9"],["e9RVh2bXA8M","\u8056\u8005\u306E\u884C\u9032"],["iO4YnxDHnig","\u3044\u3089\u306A\u3044\u3082\u306E","\u306A\u3068\u308A"],["hA_9r-3jkSg","\u706B\u7A2E"],["O3ZYjfMqAsc","\u6B21\u56DE\u4E88\u544A"],["btNYJYj4Vdw","\u30CF\u30A4\u30C9\u30A2\u30F3\u30C9\u30B7\u30FC\u30AF"],["cBxQ6bmy_9I","\u4EBA\u9593\u307F\u305F\u3044\u306D"],["MQhd0ne_uYo","\u3042\u306A\u305F\u306E\u3053\u3068\u3092\u304A\u3057\u3048\u3066"],["fvrS1KjmG-g","\u307E\u306A\u3056\u3057\u306F\u5149"]]},{id:"yonezu",name:"\u7C73\u6D25\u7384\u5E2B",en:"Kenshi Yonezu",disc:["#1a2170","#e7eaff","#e0a24a"],songs:[["SX_ViT4Ra7k","Lemon"],["M2cckDmNLMI","KICK BACK"],["LmZD-TU96q4","IRIS OUT"],["UFQEttrn6CQ","\u611F\u96FB"],["Dx_fKPBPYUI","LOSER"],["zkNzxsaCunU","\u6625\u96F7"],["Uh6dkL1M9DM","Flamingo"],["1s84rIhPuhk","\u6D77\u306E\u5E7D\u970A"],["-wb2PAx6aEs","\u3055\u3088\u30FC\u306A\u3089\u307E\u305F\u3044\u3064\u304B\uFF01"],["sPLqsLsooJY","JANE DOE","\u5B87\u591A\u7530\u30D2\u30AB\u30EB"],["DdF-u3fe5pg","LADY"],["8nxaZ69ElEc","\u6B7B\u795E"],["9aJVr5tTTWk","\u30D4\u30FC\u30B9\u30B5\u30A4\u30F3"],["YjPMupS1Lg4","\u70CF"]]},{id:"vaundy",name:"Vaundy",en:"Vaundy",disc:["#c5301f","#fbe7b0","#f0c24e"],songs:[["UM9XNpgrqVk","\u602A\u7363\u306E\u82B1\u5504"],["7HgJIAUtICU","\u8E0A\u308A\u5B50"],["Gbz2C2gQREI","\u4E0D\u53EF\u5E78\u529B"],["SIuF37EWaLU","\u6771\u4EAC\u30D5\u30E9\u30C3\u30B7\u30E5"],["FT0GKCuSaW0","\u88F8\u306E\u52C7\u8005"],["ewhRE-BvJCg","\u30BF\u30A4\u30E0\u30D1\u30E9\u30C9\u30C3\u30AF\u30B9"],["onhBN0qkUcE","\u82B1\u5360\u3044"],["JwmGruvGt_I","\u3057\u308F\u3042\u308F\u305B"],["1FIhcdocT-k","\u604B\u98A8\u90AA\u306B\u306E\u305B\u3066"],["-_PKhPMXMDY","Tokimeki"],["yiU0I0tvt6s","\u98A8\u795E"],["WcaSSvtHFeM","\u518D\u4F1A"]]},{id:"kinggnu",name:"King Gnu",en:"King Gnu",disc:["#d8d2c4","#1b1b20","#a02a2e"],songs:[["ony539T074w","\u767D\u65E5"],["fhzKLBZJC3w","SPECIALZ"],["MSv7NbfbtU8","\u98DB\u884C\u8247"],["BOrdMrh4uKg","\u30AB\u30E1\u30EC\u30AA\u30F3"],["g4_nRpHotMo","\u5098"]]},{id:"kaze",name:"\u85E4\u4E95\u98A8",en:"Fujii Kaze",disc:["#7b5ea8","#fbf1dc","#f0b45a"],songs:[["dawrQnvwMTY","\u6B7B\u306C\u306E\u304C\u3044\u3044\u308F"],["TcLLpZBWsck","\u304D\u3089\u308A"],["NwOvu-j_WjY","\u307E\u3064\u308A"],["SfPkl7lol7g","\u82B1"],["88wHgiUAKoI","Workin\u2019 Hard"],["y4FYCJRjHBg","\u3082\u3046\u3048\u3048\u308F"]]},{id:"hoshino",name:"\u661F\u91CE\u6E90",en:"Gen Hoshino",disc:["#e0a52c","#1f3a36","#fdf0cf"],songs:[["jhOVibLEDhA","\u604B"],["RlUb2F-zLxw","\u30A2\u30A4\u30C7\u30A2"],["ilnLczvLGAY","\u4E0D\u601D\u8B70"],["D_Oyplmhhv0","\u559C\u5287"]]},{id:"eve",name:"Eve",en:"Eve",disc:["#d2502e","#f7ead2","#2b2b34"],songs:[["1tk1pqwrOys","\u5EFB\u5EFB\u5947\u8B5A"],["jJzw1h5CR-I","\u30C9\u30E9\u30DE\u30C4\u30EB\u30AE\u30FC"],["OskXF3s0UT8","\u30CA\u30F3\u30BB\u30F3\u30B9\u6587\u5B66"],["8T_1lis5pFo","\u3042\u3073\u3059\u3044\u3093\u3056\u308F\u30FC\u308B\u3069"],["JhoK7chbpZ0","sister"]]},{id:"backnumber",name:"back number",en:"back number",disc:["#24407a","#eef2f6","#8fb6d8"],songs:[["iqEr3P78fz8","\u6C34\u5E73\u7DDA"],["SII-S-zCg-c","\u9AD8\u5DBA\u306E\u82B1\u5B50\u3055\u3093"],["hzWDXge2ANM","\u30CF\u30C3\u30D4\u30FC\u30A8\u30F3\u30C9"],["meZPD28Y7xE","\u82B1\u675F"],["euBPUj8CkbA","\u65B0\u3057\u3044\u604B\u4EBA\u9054\u306B"]]},{id:"oneokrock",name:"ONE OK ROCK",en:"ONE OK ROCK",disc:["#1d1d22","#f4f1ea","#c42a55"],songs:[["IGInsosP0Ac","Stand Out Fit In"],["0cTdHe9UyMU","+Matter"],["TmwCl9wUrC8","Delusion:All"],["OPzgl2C7cZY","Be the light"]]},{id:"tk",name:"TK from \u51DB\u3068\u3057\u3066\u6642\u96E8",en:"TK from Ling tosite sigure",disc:["#5f7f94","#f3f6f7","#e08a6a"],songs:[["Fve_lHIPa-I","unravel"],["FKq_vltq-Vs","first death"],["f4D0lY6A3nU","katharsis"]]},{id:"suda",name:"\u9808\u7530\u666F\u51EA",en:"Keina Suda",disc:["#2f9a98","#f4f7ee","#1d3b46"],songs:[["gwAuvX9i8yQ","\u30C0\u30FC\u30EA\u30F3"],["n7VZxg9pxkg","veil"],["NS7S8h6PhQY","\u30B7\u30E3\u30EB\u30EB"],["FNn6E_fkxFg","\u30EC\u30C9"]]}];var Bf="https://www.youtube-nocookie.com",vn=i=>document.querySelector(i);function N0({en:i,say:e,changed:t}){let n=vn("#player"),s=vn("#screen"),r=vn("#now"),a=vn("#singers"),o=vn("#songs"),l=vn("#keys"),c=vn("#hint"),h=vn("#seek"),d=F=>`${Math.floor(F/60)}:${String(Math.floor(F%60)).padStart(2,"0")}`,f=!1,u={who:0,at:null,on:!1,t:0,d:0},g=null,x=0,m=0,p=0,v=new Set,T=F=>i?F.en:F.name,_=F=>g?.contentWindow?.postMessage(JSON.stringify(F),Bf),y=(F,C=[])=>_({event:"command",func:F,args:C}),M=(F,C,k)=>{let B=document.createElement(F);return C&&(B.textContent=C),k&&(B.lang=k),B};function b(){[...a.children].forEach((k,B)=>{k.setAttribute("aria-selected",B===u.who),k.tabIndex=B===u.who?0:-1,k.toggleAttribute("data-now",u.at?.[0]===B)});let F=nn[u.who],C=M("ol");o.setAttribute("aria-labelledby","who"+u.who),F.songs.forEach(([k,B,W],V)=>{let D=M("li"),G=M("button"),Z=M("div"),Q=M("i",String(V+1)),K=u.at?.[0]===u.who&&u.at[1]===V;Z.append(M("b",B,"ja")),W&&Z.append(M("span",`\xD7 ${W}`,"ja")),v.has(k)&&(G.disabled=!0,Z.append(M("span",e.gone))),K&&(G.setAttribute("aria-current","true"),Q.textContent="",Q.className="eq",Q.append(M("u"),M("u"),M("u"))),G.append(Q,Z),G.onclick=()=>K?y(u.on?"pauseVideo":"playVideo"):R(u.who,V),D.append(G),C.append(D)}),o.replaceChildren(C)}function S(){let[F,C]=u.at??[];u.at?r.replaceChildren(M("b",nn[F].songs[C][1],"ja"),document.createTextNode(T(nn[F]))):r.textContent=e.choose,l.hidden=!u.at;let k=vn("#toggle");k.setAttribute("aria-label",u.on?e.pause:e.resume),k.dataset.on=n.dataset.on=u.on,L(),t(u)}function L(){if(f)return;let F=u.d>0?Math.min(1,u.t/u.d):0;h.value=Math.round(F*1e3),h.style.setProperty("--at",`${F*100}%`),vn("#t0").textContent=d(u.t),vn("#t1").textContent=d(u.d),h.setAttribute("aria-valuetext",`${d(u.t)} / ${d(u.d)}`)}h.oninput=()=>{f=!0;let F=h.value/1e3;h.style.setProperty("--at",`${F*100}%`),vn("#t0").textContent=d(F*u.d)},h.onchange=()=>{f=!1,u.d>0&&(u.t=h.value/1e3*u.d,y("seekTo",[u.t,!0])),L()};function R(F,C){let k=nn[F].songs[C][0],B=F!==u.who;u.who=F,u.at=[F,C],u.t=u.d=0,u.on=!1,c.textContent=e.link,clearTimeout(m),m=setTimeout(()=>{!u.on&&u.at&&(c.textContent=e.tap)},5e3),g?y("loadVideoById",[k]):(g=document.createElement("iframe"),g.title=e.video,g.allow="autoplay; encrypted-media; picture-in-picture",g.referrerPolicy="strict-origin-when-cross-origin",g.setAttribute("sandbox","allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation"),g.allowFullscreen=!0,g.src=`${Bf}/embed/${k}?enablejsapi=1&autoplay=1&playsinline=1&rel=0&hl=${i?"en":"zh-TW"}&origin=${encodeURIComponent(location.origin)}`,s.prepend(g),n.classList.add("live"),x=setInterval(()=>_({event:"listening",id:"cabin",channel:"widget"}),400)),b(),S(),B&&(o.scrollTop=0),requestAnimationFrame(()=>{let V=a.children[F],D=V.offsetTop-a.offsetTop;(D<a.scrollTop||D+V.offsetHeight>a.scrollTop+a.clientHeight)&&(a.scrollTop=D-(a.clientHeight-V.offsetHeight)/2)});let W=o.querySelector("[aria-current]");if(W){let V=W.offsetTop-o.offsetTop;(V<o.scrollTop||V+W.offsetHeight>o.scrollTop+o.clientHeight)&&(o.scrollTop=V-8)}}function P(F){if(!u.at)return;let[C,k]=u.at,B=nn[C].songs.length;for(let W=1;W<=B;W++){let V=(k+F*W+B*W)%B;if(!v.has(nn[C].songs[V][0]))return R(C,V)}U()}function U(){clearInterval(x),clearTimeout(m),g?.remove(),g=null,u.at=null,u.on=!1,u.t=u.d=0,n.classList.remove("live"),c.textContent=e.quiet,n.classList.contains("mini")&&(n.classList.remove("mini"),n.hidden=!0),b(),S()}return addEventListener("message",F=>{if(!g||F.origin!==Bf||F.source!==g.contentWindow||typeof F.data!="string")return;let C;try{C=JSON.parse(F.data)}catch{return}if(clearInterval(x),C.event==="onError"){let B=u.at&&nn[u.at[0]].songs[u.at[1]][0];B&&[2,5,100,101,150].includes(C.info)&&(v.add(B),++p<4?P(1):U());return}let k=C.info;if(!(!k||typeof k!="object")&&(Number.isFinite(k.currentTime)&&(u.t=k.currentTime),Number.isFinite(k.duration)&&(u.d=k.duration),L(),Number.isInteger(k.playerState))){let B=u.on;k.playerState===1?(u.on=!0,p=0,clearTimeout(m),c.textContent=""):k.playerState!==3&&(u.on=!1),B!==u.on&&S(),k.playerState===0&&u.at&&u.d>0&&u.t>u.d-3&&P(1)}}),nn.forEach((F,C)=>{let k=M("button","",i?"":"ja"),B=M("i");B.className="disc",["--a","--b","--c"].forEach((W,V)=>B.style.setProperty(W,F.disc[V])),k.append(B,M("span",T(F))),k.id="who"+C,k.setAttribute("role","tab"),k.setAttribute("aria-controls","songs"),k.onclick=()=>{u.who=C,b(),o.scrollTop=0},a.append(k)}),a.onkeydown=F=>{let C={ArrowUp:-1,ArrowLeft:-1,ArrowDown:1,ArrowRight:1}[F.key];C&&(F.preventDefault(),u.who=(u.who+C+nn.length)%nn.length,b(),a.children[u.who].focus())},vn("#toggle").onclick=()=>y(u.on?"pauseVideo":"playVideo"),vn("#back1").onclick=()=>P(-1),vn("#skip").onclick=()=>P(1),vn("#hush").onclick=U,c.textContent=e.quiet,b(),S(),{s:u,play:R,stop:U,SINGERS:nn,enter(){n.classList.remove("mini"),n.hidden=!1,a.children[u.who].focus({preventScroll:!0})},shrink(){n.classList.add("mini"),n.hidden=!1},leave(){n.hidden||(u.at?n.classList.add("mini"):n.hidden=!0)}}}var zf=[{lp:0,date:"2026-06-28",name:"\u306A\u3068\u308A",title:"ONE-MAN LIVE TOUR\u300C\u884C\u9032\u300D",place:"\u611B\u77E5\u770C\u82B8\u8853\u5287\u5834 \u5927\u30DB\u30FC\u30EB",look:["#16243f","#f7e9cf","#e39a5c"],songs:["EAT","\u30BB\u30EC\u30CA\u30FC\u30C7","\u30A8\u30A6\u30EC\u30AB","Catherine","\u91D1\u6728\u7280","Cult.","\u30D7\u30ED\u30DD\u30FC\u30BA","\u604B\u3059\u308B\u5B63\u7BC0","\u5E30\u308A\u306E\u4F1A","\u30D0\u30FC\u30B9\u30C7\u30A4\u30FB\u30BD\u30F3\u30B0","Puppet","\u30EA\u30D3\u30F3\u30B0\u30C7\u30C3\u30C9","Sleepwalk","\u975E\u5E38\u53E3 \u9003\u3052\u3066\u307F\u305F","Overdose","IN_MY_HEAD","\u30DD\u30EB\u30BF\u30FC\u30AC\u30A4\u30B9\u30C8","\u30D8\u30EB\u30D7\u30DF\u30FC\u30C6\u30A4\u30AF\u30DF\u30FC","\u7D76\u5BFE\u96F6\u5EA6"]},{lp:3,date:"2026-06-06",name:"King Gnu",title:"CEN+RAL Tour 2026 in Taipei",place:"Taipei Arena",look:["#1c1a5e","#fbeedd","#f0672c"],songs:["AIZO","Flash!!!","\u3069\u308D\u3093","Teenager Forever","Vinyl","TWILIGHT!!!","\u306D\u3063\u3053","Prayer X","Tokyo Rendez-Vous","Slumberland","NIGHT POOL","\u767D\u65E5","\u7834\u88C2","\u30AB\u30E1\u30EC\u30AA\u30F3","The hole","\u4E00\u9014 (ALBUM ver.)","):\u963F\u4FEE\u7F85:(","SPECIALZ","SO BAD","MASCARA","\u9006\u5922","SUNNY SIDE UP","\u96E8\u71E6\u3005","\u98DB\u884C\u8247"]},{lp:1,date:"2026-07-04",name:"TK from \u51DB\u3068\u3057\u3066\u6642\u96E8",title:"ASIA TOUR",place:"Zepp New Taipei",look:["#0c3d49","#eaf5f2","#8fd0cf"],songs:["katharsis","kalei de scope","Fantastic Magic","phase to phrase","Dramatic Slow Motion","Crazy Tampern","white silence","Signal","melt","\u30AF\u30B8\u30E3\u30AF\u30B8\u30E3\u30CE\u30DE\u30A2\u30E0\u30A2\u30A4\u30A2","film A moment","UN-APEX","P.S. RED I","unravel","first death"]},{lp:6,date:"2026-12-26",name:"KENSHI YONEZU",title:"2026\u20132027 WORLD TOUR GHOST",place:"TAIPEI DOME",look:["#1d1430","#f4e9f1","#e58fae"],songs:["YELLOW GHOST","\u6625\u96F7","\u611F\u96FB","Flamingo","LADY","\u3086\u3081\u3046\u3064\u3064","\u30AF\u30E9\u30F3\u30D9\u30EA\u30FC\u3068\u30D1\u30F3\u30B1\u30FC\u30AD","\u6B7B\u795E","\u3055\u3088\u30FC\u306A\u3089\u307E\u305F\u3044\u3064\u304B\uFF01","\u30E1\u30E9\u30F3\u30B3\u30EA\u30FC\u30AD\u30C3\u30C1\u30F3","1991","Lemon","JANE DOE","\u6D77\u306E\u5E7D\u970A","LOSER","\u591C\u9DF9","\u30B4\u30FC\u30B4\u30FC\u5E7D\u970A\u8239","\u30D4\u30FC\u30B9\u30B5\u30A4\u30F3","KICK BACK","IRIS OUT","\u6625\u304C\u706F\u308A","\u3053\u3093\u306B\u3061\u306F\u3054\u304D\u3052\u3093\u3088\u3046\uFF01","\u70CF","\u8FF7\u3048\u308B\u7F8A"]}];function F0(i){let t=document.createElement("canvas");t.width=t.height=1400;let n=t.getContext("2d"),[s,r,a]=i.look,o='"Shippori Mincho","Noto Serif TC",serif',l=(u,g,x)=>{do n.font=`700 ${g}px ${o}`;while(n.measureText(u).width>x&&(g-=1)>20)};n.fillStyle=s,n.fillRect(0,0,1400,1400),n.save(),n.globalAlpha=.1,n.strokeStyle=a,n.lineWidth=3;for(let u=180;u<1100;u+=26)n.beginPath(),n.arc(1340,1440,u,0,7),n.stroke();n.restore(),n.textBaseline="alphabetic",n.fillStyle=r,l(i.name,84,1240),n.fillText(i.name,76,142),l(i.title,50,1240),n.fillText(i.title,78,212),n.fillStyle=a,l(`${i.date.replaceAll("-",".")}\u3000${i.place}`,40,1240),n.fillText(`${i.date.replaceAll("-",".")}\u3000${i.place}`,78,274),n.fillRect(78,312,1244,4);let c=i.songs.length>16,h=c?Math.ceil(i.songs.length/2):i.songs.length,d=Math.min(c?88:76,1008/h),f=392;return i.songs.forEach((u,g)=>{let x=78+(c?Math.floor(g/h)*640:0),m=f+g%h*d;n.fillStyle=a,n.textAlign="right",n.font=`700 34px ${o}`,n.fillText(g+1,x+44,m),n.textAlign="left",n.fillStyle=r,l(u,50,c?532:1100),n.fillText(u,x+70,m)}),t}var{STARS:t2,ITEMS:n2,BOOKS:_n}=Uc,Wn=document.documentElement.lang==="en",at=h0[Wn?"en":"zh"],Ps=self.cabinFiles,_e=i=>document.querySelector(i),Eo=_e("#stage"),ei=matchMedia("(prefers-reduced-motion:reduce)").matches,Ne=(i,e,t)=>new I(i,t,-e),ht=(i,e,t)=>Math.min(t,Math.max(e,i)),ci=i=>i*i*i*(i*(6*i-15)+10),Qc=i=>new Ue().setHex(i,en),eh=-.55,Lt=new Cc({antialias:!0,powerPreference:"high-performance"});Lt.outputColorSpace=en;Lt.setClearColor(859194);Lt.localClippingEnabled=!0;var i2=[new Pn(new I(0,1,0),-eh+.01)],s2=[new Pn(new I(0,-1,0),eh+.01)];Eo.prepend(Lt.domElement);var sn=new Ra,We=new Xt(40,1,.04,400),vo=new Pt,Rs=new Pt,ia=new Pt,Lo=new Pt;Lo.position.copy(Ne(-.51,.06,0));sn.add(vo,Rs,ia,Lo);var J0=new ut(new Ha(200,32,24),new rt({side:cn,depthWrite:!1,vertexShader:"varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float h;float r(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){float t=smoothstep(0.,.55,abs(h));vec3 c=mix(vec3(.118,.255,.455),vec3(.025,.075,.175),t);gl_FragColor=vec4(c+(r(gl_FragCoord.xy)-.5)/255.,1.);}"}));J0.renderOrder=-5;sn.add(J0);var th=new ut(new En(400,400),new rt({transparent:!0,depthWrite:!1,vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w;float r(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(r(i),r(i+vec2(1,0)),f.x),mix(r(i+vec2(0,1)),r(i+vec2(1,1)),f.x),f.y);}
    void main(){float d=distance(w,cameraPosition);float s=n(vec2(w.x*.35,w.z*2.6))*.6+n(vec2(w.x*.9+7.,w.z*6.))*.4;float f=1.-exp(-d*.045);
      vec3 c=mix(vec3(.03,.085,.19),vec3(.075,.17,.34),f);c+=smoothstep(.62,.86,s)*.055*(1.-f*.4);gl_FragColor=vec4(c,mix(.62,.40,f)+smoothstep(.55,.8,s)*.12);}`}));th.rotation.x=-Math.PI/2;th.position.y=eh;th.renderOrder=2;sn.add(th);Rs.scale.y=-1;Rs.position.y=2*eh;var sd=(()=>{let e=new Uint8Array(65536).fill(255),t=[[0,1],[.18,.55],[.5,.14],[1,0]];for(let s=0;s<16384;s++){let r=Math.min(1,Math.hypot(s%128-63.5,(s/128|0)-63.5)/63.5),a=t.findIndex(d=>d[0]>=r)||1,[o,l]=t[a-1],[c,h]=t[a];e[s*4+3]=Math.round(255*(l+(h-l)*(r-o)/(c-o)))}let n=new bs(e,128,128);return n.magFilter=n.minFilter=It,n.needsUpdate=!0,n})(),r2=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");e.fillStyle="#fff4d2",e.translate(32,32),e.beginPath();for(let t=0;t<8;t++){let n=t%2?7:31,s=t*Math.PI/4;e.lineTo(Math.sin(s)*n,Math.cos(s)*n)}return e.fill(),new xn(i)})();function ts(i,e,t,n,s){let r=new gs(new Bi({map:sd,color:Qc(n),opacity:s,blending:Ks,depthWrite:!1,transparent:!0}));return r.position.copy(e),r.scale.setScalar(t),r.renderOrder=4,i.add(r),r}var Z0=()=>new gn({vertexColors:!0,side:gt,toneMapped:!1}),a2=await Tf.ready.then(()=>Tf,async()=>{let i=Hn;return i.supported=!0,i}),o2=new Lc().setMeshoptDecoder(a2),Ae={};async function l2(i){try{return await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch{return e0(new Uint8Array(i)).buffer}}var rr=()=>new Promise(i=>setTimeout(i));async function $0(i){let e=await o2.parseAsync(await l2(await Ps.get(i+".glb.gz")),"");Ps.free(i+".glb.gz"),e.scene.updateMatrixWorld(!0);for(let t of e.scene.children.slice()){let n=t.isMesh?t:t.children[0]??t;n.name=t.name||n.name;let s=t.name;Ae[s]=t,t.traverse(r=>{r.isMesh&&(r.material=Z0())})}return Ae}var O0=[[.3,.8,.03,5,0,0,8e-4],[.46,1,.045,4,0,0,5e-4],[.85,1.15,.04,4.4,0,0,7e-4],[.115,1.15,0,6,0,.3,0],[.22,1.3,0,6,0,.95,0],[.32,1.2,.015,6,0,0,0],[.16,1.2,.05,4.2,0,0,.001],[.22,.9,.9,2.2,1,0,2e-4],[.25,1,.8,2.4,1,0,2e-4],[.3,1,.055,1,0,0,0],[1,1.25,.04,4.6,0,.25,0],[1,1,0,6,0,.35,0],[.92,1,0,6,0,0,0],[.1,1.5,0,6,0,.45,0],[.8,1.1,0,6,0,0,0],[.3,1,1.7,.6,1,0,0]],nh=new ps(new Uint8Array(64).fill(128),1,1,16);nh.needsUpdate=!0;var Ot={...na,...Gn,...Nn,det:{value:nh},env:{value:null},wall:{value:null},A:{value:O0.map(i=>new st(...i.slice(0,4)))},B:{value:O0.map(i=>new st(...i.slice(4),0))}},ns=`uniform sampler2D env;
  vec3 mirrorAt(vec3 w,vec3 R,float lod){vec3 a=(vec3(1.65,3.2,0.)-w)/R,b=(vec3(-1.65,0.,-5.)-w)/R,m=max(a,b);vec3 d=normalize(w+R*max(.02,min(min(m.x,m.y),m.z))-vec3(0.,1.35,-2.5));
    return pow(textureLod(env,vec2(.5+atan(d.x,-d.z)*.1591549,.5+asin(clamp(d.y,-1.,1.))*.3183099),lod).rgb,vec3(2.2));}`,c2=new rt({side:gt,uniforms:Ot,vertexShader:`attribute vec4 color;attribute vec4 _lp;varying vec3 vC,vN,vW,vL;flat varying int k;${Ff}
    void main(){vC=color.rgb;int a=int(color.a*255.+.5),g=a>>4;k=a&15;vL=_lp.xyz*4.;vec4 w=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;if(g>0){w=mv[g]*w;vN=mat3(mv[g])*vN;}else if(w.z<.02&&!vase(w.xyz)&&(k==10||k==11))w.xyz+=breeze(w.xyz);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`precision highp sampler2DArray;uniform sampler2DArray det;uniform sampler2D wall;uniform vec4 A[16],B[16];varying vec3 vC,vN,vW,vL;flat varying int k;${ns}${kf}${E0}${T0}
    float r1(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
    void main(){
      vec4 a=A[k],b=B[k];vec3 q0=clamp(vC,0.,1.),sx=dFdx(vW),sy=dFdy(vW),g0=pow(q0,vec3(2.2)),c=g0,t;
      if(k==12){vec3 g=abs(cross(sx,sy));bool s=g.x>g.z;vec2 u=(s?vec2(vW.z,vW.y):vec2(vW.x,vW.y))/a.x;t=textureGrad(wall,u,(s?sx.zy:sx.xy)/a.x,(s?sy.zy:sy.xy)/a.x).rgb/vec3(.482,.616,.565);}
      else{vec3 dx=dFdx(vL),dy=dFdy(vL),g=abs(cross(dx,dy));vec2 u=vL.xy,ux=dx.xy,uy=dy.xy;
        if(k!=10&&k!=11&&g.z<max(g.x,g.y)){if(g.y>=g.x){u=vL.xz;ux=dx.xz;uy=dy.xz;}else{u=vL.yz;ux=dx.yz;uy=dy.yz;}}
        t=max(vec3(0.),1.+(textureGrad(det,vec3(u/a.x,float(k)),ux/a.x,uy/a.x).rgb*2.-1.)*a.y);}
      c*=t*t*(.8+.2*t);
      vec3 N=normalize(gl_FrontFacing?vN:-vN),V=normalize(cameraPosition-vW);
      if(b.z>0.){float h=t.g*b.z;vec3 p=cross(sy,N),q=cross(N,sx);float d=dot(sx,p);N=normalize(abs(d)*N-sign(d)*(dFdx(h)*p+dFdy(h)*q)+1e-9);}
      float nv=clamp(dot(N,V),0.,1.),nx=1.-nv,n2=nx*nx,f=n2*n2*nx,lum=max(q0.r,max(q0.g,q0.b));
      c+=c*b.y*n2*sqrt(nx);
      if(a.z>0.&&vW.z<.02){vec3 R=reflect(-V,N),e=mirrorAt(vW,R,a.w);float o=smoothstep(.02,.42,lum);
        vec3 m=c/vec3(1.,.84,.66);m/=max(max(m.r,max(m.g,m.b)),1e-4);vec3 tint=mix(vec3(1.),m,b.x);c=mix(c,c*.55,b.x)+e*tint*o*(a.z+(1.-a.z)*f*(b.x>.5?.6:.45*(1.-a.w/7.)));}
      if(lampOn>0.&&vW.z<-4.2&&vW.x>.3){c+=g0/(max(g0.r,max(g0.g,g0.b))+.09)*lampAt(vW,N,-1)*.42;}   // \u5C0F\u71C8\u7BB1\u4EAE\u8457\u6642\u7167\u5230\u7684\u5730\u65B9
      if(vW.z<.02&&abs(vW.x)<1.72&&vW.z>-5.06){float kp;float fk=near4(vW,kp);c*=fk*mix(vec3(1.),mix(vec3(.105,.135,.265),vec3(1.),clamp(kp,0.,1.)),dusk);if(dusk>.004||vW.y>1.25)c+=g0/(max(g0.r,max(g0.g,g0.b))+.10)*mosaicOn(vW,N)*spots;}
      gl_FragColor=vec4(pow(min(c,vec3(1.)),vec3(1./2.2))+(r1(gl_FragCoord.xy)-.5)/255.,1.);
    }`}),rd=i=>e=>(e.colorSpace=Nt,e.generateMipmaps=!0,e.minFilter=Rn,i?.(e),e),h2=(i,e)=>new _s().loadAsync(Ps.url(i)).then(rd(e));async function As(i,e){let t=URL.createObjectURL(new Blob([await Ps.get(i)],{type:"image/webp"}));try{return rd(e)(await new _s().loadAsync(t))}finally{URL.revokeObjectURL(t),Ps.free(i)}}async function u2(){let i=e=>{e.wrapS=e.wrapT=Un};[Ot.env.value,Ot.wall.value]=await Promise.all([As("env.webp",e=>{e.wrapS=Un}),As("wallpaper.webp",e=>{i(e),e.anisotropy=8})])}async function f2(){let i=await As("detail.webp"),e=512,t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d",{willReadFrequently:!0}),s=new Uint8Array(e*e*4*16);for(let a=0;a<16;a++)n.drawImage(i.image,a%4*e,(a>>2)*e,e,e,0,0,e,e),s.set(n.getImageData(0,0,e,e).data,a*e*e*4),a%4===3&&await rr();let r=new ps(s,e,e,16);r.wrapS=r.wrapT=Un,r.magFilter=It,r.minFilter=Rn,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,i.dispose(),Ot.det.value=r,nh.dispose(),pt()}var yo=i=>i.traverse(e=>{e.isMesh&&(e.material=c2)}),U0=i=>{let e=i.clone();return e.traverse(t=>{t.isMesh&&(t.material=Z0(),t.material.color.copy(Qc(10335452)),t.material.clippingPlanes=s2)}),e};async function d2(){await Promise.all([$0("outside"),u2()]),yo(Ae.shell),yo(Ae.door),vo.add(Ae.shell,Ae.land,Ae.glow,Ae.sky,Ae.moonA,Ae.moonB),Ae.land.traverse(s=>{s.isMesh&&(s.material.clippingPlanes=i2)}),Lo.attach(Ae.door);for(let s of["shell","land","glow","sky","moonA","moonB"])Rs.add(Ae["m_"+s]=U0(Ae[s]));Rs.add(Ae.m_door=U0(Ae.door));let i=[],e=[];for(let[s,r,a,o]of t2){let l=Ne(s,r,a);i.push(l.x,l.y,l.z),e.push(o)}let t=new St;t.setAttribute("position",new ct(i,3)),t.setAttribute("s",new ct(e,1));let n=new rt({transparent:!0,depthWrite:!1,uniforms:{k:{value:1}},vertexShader:"attribute float s;uniform float k;varying float a;void main(){vec4 p=modelViewMatrix*vec4(position,1.);float d=s*k/-p.z;a=min(1.,d/1.6);gl_PointSize=max(d,1.6);gl_Position=projectionMatrix*p;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.9,.94,1.,a*smoothstep(.5,.3,d));}"});Ae.stars=new mi(t,n),vo.add(Ae.stars),Ae.m_stars=new mi(t,n),Rs.add(Ae.m_stars);for(let s of[vo,Rs])ts(s,Ne(.76,-.24,2.14),2,16758629,.4),ts(s,Ne(0,-.16,2.8),2,16760944,.4),ts(s,Ne(-1.1,-.2,1.45),1.5,16756832,.38),ts(s,Ne(1.1,-.2,1.45),1.5,16756832,.38),ts(s,Ne(26.3,81,26.9),12,12374271,.2),Ae.lit??=ts(vo,Ne(0,-.5,1.2),7.5,16757854,.2)}var Vn=null,qc=null,Ut=null,_o=null;async function p2(){let[i,e,t,n,s]=await Promise.all([As("tapestry.webp",p=>{p.flipY=!1,p.anisotropy=8}),As("fuji.webp",p=>{p.flipY=!1}),As("quilt.webp",p=>{p.flipY=!1,p.anisotropy=8}),As("quilth.webp",p=>{p.flipY=!1}),As("shelf.webp",p=>{p.flipY=!1,p.anisotropy=8}),$0("inside"),A2(),Ot.det.value===nh&&f2()]);yo(Ae.inside),Ae.glass.traverse(p=>{p.isMesh&&(p.material=new rt({transparent:!0,depthWrite:!1,side:gt,uniforms:{env:Ot.env,mv:Ot.mv,tm:Ot.tm,puff:Ot.puff},vertexShader:`attribute vec4 color;varying vec3 n,w;varying float q;${Ff}void main(){q=step(color.r,.85);int g=int(color.a*255.+.5)>>4;vec4 p=moved(modelMatrix*vec4(position,1.),g);w=p.xyz;n=mat3(modelMatrix)*normal;if(g>0)n=mat3(mv[g])*n;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec3 n,w;varying float q;${ns}
    void main(){vec3 V=normalize(cameraPosition-w),N=normalize(n);if(dot(N,V)<0.)N=-N;float f=pow(1.-abs(dot(N,V)),3.);vec3 e=mirrorAt(w,reflect(-V,N),1.);gl_FragColor=vec4(mix(pow(e+vec3(.02,.025,.03),vec3(1./2.2)),vec3(.62,.80,.90)+e*.5,q*.72),mix(.10+.62*f,.24+.46*f+.30*smoothstep(.6,.95,abs(n.y)),q));}`}))}),Ae.glass.traverse(p=>{p.isMesh&&!p.geometry.attributes.normal&&p.geometry.computeVertexNormals()});let r=(p,v,T=0,_=2)=>new rt({side:gt,uniforms:{t:{value:p},det:Ot.det,k:{value:new st(...v)},s:{value:T},l:{value:_}},vertexShader:"attribute vec4 color;varying vec2 u;varying vec3 c;void main(){u=uv;c=color.rgb;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp sampler2DArray;uniform sampler2DArray det;uniform sampler2D t;uniform vec4 k;uniform float s,l;varying vec2 u;varying vec3 c;void main(){vec3 d=1.+(texture(det,vec3(u*k.xy,k.z)).rgb*2.-1.)*k.w;vec3 q=c/(1.+s*max(0.,max(c.r,c.g)-.30));vec3 a=pow(max(texture2D(t,u).rgb*d,vec3(0.)),vec3(2.2))*q*l;gl_FragColor=vec4(pow(min(a,vec3(1.)),vec3(1./2.2)),1.);}"}),a=$i(r(i,[9,16,3,.55],0,2.7));Object.assign(a.uniforms,{tm:Ot.tm,wave:Ot.wave}),a.vertexShader=a.vertexShader.replace("attribute vec4 color;","attribute vec4 color;uniform float tm,wave;").replace("void main(){u=uv;c=color.rgb;","void main(){u=uv;float ph=uv.x*6.+uv.y*4.5-tm*2.1,am=uv.y*uv.y*wave*smoothstep(0.,.10,uv.x)*smoothstep(1.,.90,uv.x);c=color.rgb*(1.+cos(ph)*am*15.);").replace("vec4(position,1.)","vec4(position+vec3(0.,0.,sin(ph)*am),1.)"),Ae.tap.traverse(p=>{p.isMesh&&(p.material=a)});let o=$i(C0(t,n));Ae.qlt.traverse(p=>{p.isMesh&&(p.material=o)}),await rr();let l=R2();Ae.tix.traverse(p=>{p.isMesh&&(p.material=$i(r(l,[9,16,5,1.1],2.4)))}),await rr();let c=z2(),h=$i(r(c,[14,17.7,13,1.7]));Ae.twl.traverse(p=>{p.isMesh&&(p.material=h)}),await rr();let d=new rt({side:gt,uniforms:{t:{value:I2()},env:Ot.env,...na},vertexShader:"attribute vec4 color;varying vec2 u;varying vec3 c,n,w;varying float g;void main(){u=uv;c=color.rgb;g=color.a*255.;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D t;varying vec2 u;varying vec3 c,n,w;varying float g;${ns}${kf}${L0}
      void main(){vec3 V=normalize(cameraPosition-w),N=normalize(n);if(dot(N,V)<0.)N=-N;vec3 b=pow(texture2D(t,u).rgb,vec3(2.2)),a=b*c*2.3;if(lampOn>0.){int i=plate(u);a+=b*lampAt(w,N,i)*.75;if(i>=0){float v=max(lampC[i].r,lampC[i].g);a=mix(a,pow(b,vec3(i==0?1.7:1.05))*(i==0?vec3(1.36,1.24,1.02):vec3(2.2,1.7,1.5))*tubes(u,i)+vec3(.10,.03,.015)*tubes(u,i)*float(i),clamp(v*1.18,0.,1.));}}float f=pow(1.-clamp(dot(N,V),0.,1.),5.);
        a+=mirrorAt(w,reflect(-V,N),g>1.5?1.2:3.6)*(g>1.5?.10+.75*f:.012+.10*f)*smoothstep(.01,.20,max(c.r,c.b));gl_FragColor=vec4(pow(min(a,vec3(1.)),vec3(1./2.2)),1.);}`});Ae.chm.traverse(p=>{p.isMesh&&(p.material=d)}),$i(d),await rr(),tt.mat=$i(a0(s,Ot.env,ns)),Ae.bks.traverse(p=>{p.isMesh&&(p.material=tt.mat,tt.mesh=p)}),Ae.ribs.traverse(p=>{p.isMesh&&(p.material=$i(G2()))}),yo(Ae.arm),Vn=b0(Ae.dsc,Ae.arm,Ot.env,ns),Ae.tone=Vn.pivot,$i(Vn.mat),await rr();let[f,u]=S0().map(p=>rd(v=>{v.flipY=!1,v.wrapS=Un,v.anisotropy=8})(new xn(p)));Nn.mos.value=f,Ae.lmp.traverse(p=>{p.isMesh&&(p.material=w0(Ot.env,ns,u))}),yo(Ae.lmb);let g=new Pt;g.position.copy(Ne(...Uc.LIFE.lamp));for(let p of[Ae.lmp,Ae.lmb])p.position.sub(g.position),g.add(p);Ae.lamp=g,Ae.glowin.traverse(p=>{p.isMesh&&(p.material=A0(Ot.env))});let x=["inside","qlt","tap","tix","ribs","twl","chm","bks","dsc","tone","lamp","glass","glowin"].map(p=>Ae[p]).filter(Boolean);await m2(x),ia.add(...x);let m=[[.05,3.15,2.405,1.05,16758888,.3],[.43,4.72,1,.8,16758888,.5],[1.17,4.7,1.1,1.3,7314431,.22],[.35,2.71,.71,.5,16757850,.5],[-.38,4.9,1.18,.55,16757850,.5],[-1.53,2.32,1.5,.8,16757850,.45],[1.39,4.87,1.76,.4,16769960,.4]].map(([p,v,T,_,y,M])=>ts(ia,Ne(p,v,T),_,y,M));{let p=new ut(new En(3.3,5),new gn({color:Qc(722436)}));p.rotation.x=-Math.PI/2,p.position.set(0,-.012,-2.5),ia.add(p)}sn.add(_o=I0(Ot.tm,e)),await ih(_o,sn),Ut=R0({data:Uc.LIFE,scene:sn,inside:ia,dot:sd,lamp:Ae.lamp,calm:ei,wake:pt,halos:{lamp:m[0],desk:m[1],flames:[m[3],m[4],m[5]]}}),qc=D0(Ae.chm,ts,sn,Ri,at,p=>{_e("#say").textContent=p}),J2(),V2(),k2(),sM(),oM()}var ih=(i,e)=>Lt.extensions.has("KHR_parallel_shader_compile")?Lt.compileAsync(i,We,e):Lt.compile(i,We,e);async function m2(i){let e=new Tn(4,4);for(let t of i){await ih(t,sn);let n=[];t.traverse(s=>{s.isMesh&&(n.push(s),s.frustumCulled=!1)}),Lt.setRenderTarget(e),Lt.render(t,We),Lt.setRenderTarget(null),n.forEach(s=>{s.frustumCulled=!0}),await rr()}e.dispose(),pt()}var hn=()=>innerWidth/innerHeight<.95,ad=(i,e)=>new vt().setFromRotationMatrix(new Oe().lookAt(i,e,new I(0,1,0)));function Q0(){let e=hn()?[[[2.6,-31,3.4],[2.5,10,8.6],53],[[1.2,-20,1.6],[.3,0,3.6],50],[[0,-12.4,1.75],[0,5,2.3],62],[[0,-5.6,1.5],[0,5,1.9],66],[[0,-.7,1.5],[0,5,1.6],74],[[.03,.15,1.72],[.02,5,1.4],80],[[.1,.5,1.95],[.02,5,1.2],84]]:[[[8,-34,3.7],[4.3,10,4.9],32],[[3.4,-21,1.5],[.9,0,2.9],36],[[0,-9.6,1.75],[0,5,2.15],40],[[0,-4.6,1.5],[0,5,1.8],44],[[0,-.7,1.5],[0,5,1.5],50],[[.03,.15,1.72],[.02,5,1.25],55],[[.02,.4,1.95],[-.09,5,1.12],57.5]],t=e.map(n=>Ne(...n[0]));return{curve:new Ba(t,!1,"centripetal"),q:e.map((n,s)=>ad(t[s],Ne(...n[1]))),f:e.map(n=>n[2]),n:e.length-1}}var Qi=Q0(),g2={lake:0,yard:2,room:6},ot={u:0,at:"lake"},ar={p:new I,q:new vt,f:40};function od(i,e){let t=Math.min(Qi.n-1,Math.floor(i)),n=i-t;return Qi.curve.getPoint(i/Qi.n,e.p),e.q.slerpQuaternions(Qi.q[t],Qi.q[t+1],n),e.f=Qi.f[t]+(Qi.f[t+1]-Qi.f[t])*n,e}var De={x:0,y:0,tx:0,ty:0,z:0,tz:0},bo={lake:[.1,.05],yard:[.22,.12],room:[.85,.45],item:[.8,.42],scope:[.62,.3],rack:[.1,.07]},rn={x:0,y:0,tx:0,ty:0},kt={x:0,y:0,tx:0,ty:0},x2=[[De,"x","tx"],[De,"y","ty"],[De,"z","tz"],[rn,"x","tx"],[rn,"y","ty"],[kt,"x","tx"],[kt,"y","ty"]],tt={mat:null,mesh:null,held:null},ss=new Map,xe=null,Is=0,ze=!1,es=2,hi={on:!1},eg=new I(0,1,0),b2=new I(1,0,0),tg=new I,Hf=new I,v2=new I,Xc=new vt,ng=new vt,y2=()=>hn()?Ne(-.1,2.7,1.58):Ne(-.14,2.95,1.52),pt=()=>{es=3},_2=new ln(0,0,0,"YXZ"),k0=new vt,Hc=new I;function Ri(i,e){return new Promise(t=>{if(ei)return e(1),pt(),t();let n=performance.now(),s=r=>{let a=ht((r-n)/i,0,1);e(a),pt(),a<1?Ao.add(s):t()};Ao.add(s)})}var Ao=new Set,B0=0,ig=0,Gf=0,jf=1,M2=()=>6e4,S2=()=>{ig=performance.now()};for(let i of["pointerdown","pointermove","wheel","keydown","touchstart"])addEventListener(i,S2,{passive:!0,capture:!0});var Ti={at:0,n:0,sum:0};function z0(i){let e=i-Ti.at;if(Ti.at=i,!i||e>180||e<4||T2()===!1){i||(Ti.n=Ti.sum=0);return}if(Ti.sum+=e,++Ti.n<30)return;let t=Ti.sum/Ti.n;Ti.n=Ti.sum=0,t>27&&jf>.5?(jf*=.84,lh()):t>44&&Ut&&(Ut.slow=!0)}var T2=()=>ze||Ao.size>0||ss.size>0,Gc=new I;function w2(){return xe?.t.name===sa||ze?!0:(Gc.set(1.39,.77,-3.13).project(We),Gc.z<1&&Math.abs(Gc.x)<1.15&&Math.abs(Gc.y)<1.15)}function Vf(i,e,t){Xc.setFromAxisAngle(eg,-De.x*e*t).multiply(ng.setFromAxisAngle(tg,-De.y*e*t)),Hf.copy(i).sub(xe.a);let n=Hf.length(),s=We.position;return s.copy(xe.a).add(Hf.applyQuaternion(Xc).multiplyScalar(Math.max(Math.max(.15,xe.near??0)/n,1-De.z*1.05*e))),Math.abs(s.x)<1.46&&s.y>.16&&s.y<3&&s.z>-4.82&&s.z<-.24}function sg(i){if(requestAnimationFrame(sg),document.hidden||!ch)return;let e=[...Ao];Ao.clear(),e.forEach(f=>f(i));let t=1-Math.exp(-Math.min(.12,(i-B0)/1e3)*9);B0=i;let n=0;for(let[f,u,g]of x2){let x=f[g]-f[u];Math.abs(x)>4e-4&&(f[u]+=x*t,n=1)}if(n&&(es=2),Ut&&ot.u>4.4&&!ei&&i-ig<M2()&&i-Gf>(Ut.slow?78:30)&&(Ut.step(Math.min(.1,(i-Gf)/1e3)),Gf=i,es=Math.max(es,1)),Vn&&ot.u>2.6&&Vn.step(i,ei)&&w2()&&(es=Math.max(es,1)),es<=0){z0(0);return}es--,z0(i),od(ot.u,ar);let s=ar.p,r=ar.q,a=ar.f;es>=0&&ot.at==="room"&&s.lerp(y2(),ci(ht(De.z/.5,0,1)));let o=Is,l=1-(xe?o:0);if(xe){let f=xe.from??{p:s,q:r,f:a};Hc.lerpVectors(f.p,xe.p,o),xe.from&&Hc.addScaledVector(v2.set(0,1.55,-2.7).sub(Hc),Math.sin(o*Math.PI)*.16),s=Hc,k0.slerpQuaternions(f.q,xe.q,o),r=k0,a=f.f+(xe.f-f.f)*o}if(We.position.copy(s),xe?.rack&&(We.position.z+=rn.x*Is,We.position.y+=rn.y*Is),We.quaternion.copy(r),xe?.a){tg.set(1,0,0).applyQuaternion(We.quaternion);let f=0,u=1;if(!Vf(s,o,1)){for(let g=0;g<7;g++){let x=(f+u)/2;Vf(s,o,x)?f=x:u=x}Vf(s,o,f)}We.quaternion.premultiply(Xc)}else{let f=xe&&!xe.rack?l:1;We.quaternion.premultiply(Xc.setFromAxisAngle(eg,De.x*f)).multiply(ng.setFromAxisAngle(b2,De.y*f))}if(We.fov=ht(a*(xe?.a||ot.at==="room"?1-Math.min(0,De.z)*l:1-De.z),18,95),hi.on&&(We.position.set(.24,1.9,-5.24),We.quaternion.setFromEuler(_2.set(Math.atan(Uf[1])+De.y,-Uf[0]+De.x,0)),We.fov=9.5*2**(-De.z*2.6)),!hi.on&&(xe?.side||xe?.from?.side)){let f=xe.from?.side??[0,0],u=xe.side??[0,0];We.setViewOffset(innerWidth,innerHeight,f[0]+(u[0]-f[0])*o,f[1]+(u[1]-f[1])*o,innerWidth,innerHeight)}else We.view?.enabled&&We.clearViewOffset();We.updateProjectionMatrix();let c=ot.u>4.4,h=ot.u>2.6,d=ot.u>4.9&&!!_o;_o&&(_o.visible=d),Rs.visible=!d;for(let f of["sky","stars"])Ae[f]&&(Ae[f].visible=!d);for(let f of["shell","land","glow","door"])Ae["m_"+f]&&(Ae["m_"+f].visible=!h);Ae.lit&&(Ae.lit.material.opacity=.2*ht(1-ot.u/2,0,1)),Ae.moonA&&(Ae.moonA.visible=Ae.m_moonA.visible=ot.u<3.4,Ae.moonB.visible=Ae.m_moonB.visible=ot.u>=2.6&&!d),ia.visible=ot.u>1.2,Ae.land&&(Ae.land.visible=ot.u<4.9),Lo.visible=ot.u<5.2,cM(),Lt.render(sn,We),E2()}var rg=_e("#walk"),ag=_e("#door"),Wf=new I;function H0(i,e,t,n,s){Wf.copy(Ne(t,n,s)).project(We),i.hidden=!e,e&&(i.style.transform=`translate(-50%,-50%) translate(${((Wf.x+1)/2*innerWidth).toFixed(1)}px,${((1-Wf.y)/2*innerHeight).toFixed(1)}px)`)}function E2(){let i=!ze&&ch;H0(rg,i&&ot.at==="lake",0,-1.4,-.1),H0(ag,i&&ot.at==="yard",0,-.6,.1)}var Vc="\u6F14\u5531\u6703\u7968\u6839",Wc="\u65C5\u884C\u6A5F\u7968",ld="\u770B\u904E\u7684\u52D5\u756B",Kf="\u6F14\u5531\u6703\u6BDB\u5DFE",sa="\u5531\u7247\u6A5F",G0="\u73BB\u7483\u676F\u8207\u975E\u6D32\u83CA",Yf="\u91D1\u5C6C\u6A39\u8207\u540A\u98FE",Jf=5,is=t0.map(i=>({...i,where:Wn?[f0[i.venue]??i.venue,u0[i.city]??i.city].join(", "):`${i.city}\uFF0C${i.venue}`,day:new Date(i.date+"T00:00Z").getUTCDay()})).sort((i,e)=>(e.date+e.time).localeCompare(i.date+i.time)),Ei='"Shippori Mincho","Noto Serif TC","Songti TC","PMingLiU",serif',Mo='"DM Sans","Noto Sans TC",sans-serif',Zf=[["#c9402f","#fff1dc","#f6b24a"],["#f3e9d6","#26304a","#c9402f"],["#1c2748","#f4e6c4","#e6b45a"],["#e07b39","#2a1c18","#fff1dc"],["#2f6a62","#f7eed8","#f0a35a"],["#e9c9c4","#5a2438","#a83a4a"],["#6a4a86","#f7e8f2","#f2b84b"]],A2=()=>Promise.race([Promise.all([document.fonts.load('500 60px "Cormorant Garamond"',"2026"),document.fonts.load('600 60px "DM Sans"',"BOARDING"),document.fonts.load('400 60px "Mochiy Pop One"',kc.join("")),document.fonts.load('700 60px "Shippori Mincho","Noto Serif TC"',Af.join("")+po.join("")+nn.flatMap(i=>[i.name,...i.songs.map(e=>e[1])]).join("")+zf.flatMap(i=>[i.name,i.title,i.place,...i.songs]).join("")+fo.flat().join("")+kc.join("")+"\u7C73\u6D25\u7384\u5E2B"+ra.map(i=>i.place+(i.en??"")).join("")+is.map(i=>i.name+i.title+i.where).join(""))]),new Promise(i=>setTimeout(i,4e3))]).catch(()=>{});function R2(){let i=document.createElement("canvas");i.width=2048,i.height=256*Jf;let e=i.getContext("2d");e.fillStyle="#26262c",e.fillRect(0,0,2048,i.height),e.textBaseline="alphabetic";let t=(s,r,a,o,l,c=Ei)=>{do e.font=`700 ${o}px ${c}`,o--;while(e.measureText(s).width>l&&o>9);e.fillText(s,r,a)};for(let s=0;s<4*Jf;s++){let r=is[s],[a,o,l]=Zf[s*3%7],c=s%6;if(e.save(),e.translate(s%4*512,(s>>2)*256),e.beginPath(),e.rect(0,0,512,256),e.clip(),e.fillStyle=r?a:"#e9dfcc",e.fillRect(0,0,512,256),!r){e.restore();continue}let h=r.date.replaceAll("-","."),d=o;if(c===4||c===5){let u=c===4;if(u)e.fillStyle="#fbf7f1",e.fillRect(0,0,512,256),e.fillStyle="#e48db6",e.fillRect(0,0,512,56);else{let x=e.createLinearGradient(0,0,512,256);x.addColorStop(0,"#eef0b0"),x.addColorStop(.6,"#d3e8bf"),x.addColorStop(1,"#b4dccb"),e.fillStyle=x,e.fillRect(0,0,512,256)}d="#2d2a33",e.fillStyle=u?"#5c1f3d":d,t("LIVE TICKET",24,40,30,300,Mo),e.fillStyle=d;let g=Wn?["Artist","Show","Venue","Date"]:["\u6F14\u51FA","\u7BC0\u76EE","\u5730\u9EDE","\u65E5\u671F"];[[r.name,100,38],[r.title,138,22],[r.where,174,22],[`${h}  ${r.time}`,216,30]].forEach(([x,m,p],v)=>{e.fillStyle="#7a7480",t(g[v],24,m,16,50,Mo),e.fillStyle=d,t(x,78,m,p,296)})}else{if(e.fillStyle=l,e.strokeStyle=l,c===0){for(let u=0;u<9;u++)e.globalAlpha=.9-u*.09,e.fillRect(0,214+u*5,384,2.5);e.globalAlpha=1,e.beginPath(),e.arc(348,34,19,0,7),e.fill()}if(c===1&&(e.fillRect(0,0,384,24),e.fillRect(0,232,384,24)),c===2){e.lineWidth=2.5;for(let u=0;u<7;u++)e.globalAlpha=.75-u*.08,e.beginPath(),e.arc(384,256,40+u*22,Math.PI,1.5*Math.PI),e.stroke();e.globalAlpha=1}if(c===3)for(let u=0;u<24;u++){let g=8+30*Math.abs(Math.sin(u*1.7+s)*Math.cos(u*.53));e.fillRect(24+u*14,246-g,7,g)}e.fillStyle=o,t(r.name,24,88,50,338),t(r.title,25,120,20,338),t(r.where,25,148,20,338),e.font='500 40px "Cormorant Garamond",serif',e.fillText(h,24,196)}e.strokeStyle=e.fillStyle=d,e.globalAlpha=.55,e.lineWidth=2.5,e.setLineDash([7,7]),e.beginPath(),e.moveTo(388,0),e.lineTo(388,256),e.stroke(),e.setLineDash([]),e.globalAlpha=1;let f=26;for(let u=0;f<230;u++){let g=2+(u*7+s*5)%4*1.7;e.fillRect(452,f,38,g),f+=g+2.5+(u*5+s)%3*1.6}e.save(),e.translate(428,232),e.rotate(-Math.PI/2),e.font=`500 22px ${Mo}`,e.fillText("ADMIT ONE",0,0),e.restore(),e.fillStyle="rgba(38,38,44,1)";for(let u of[0,256])e.beginPath(),e.arc(388,u,11,0,7),e.fill();e.restore()}let n=new xn(i);return n.colorSpace=Nt,n.flipY=!1,n.anisotropy=8,n}var C2=[["#1b2036",184,8],["#fffaf0",164,20],["#f6f9ff",142,12]];function P2(){let i=document.createElement("canvas");i.width=4096,i.height=876;let e=i.getContext("2d");e.textBaseline="alphabetic",e.textAlign="center",Af.forEach((n,s)=>{let[r,a,o]=C2[s];e.fillStyle=e.strokeStyle=r,e.lineWidth=2.5,e.font=`700 ${a}px ${Ei}`,e.letterSpacing=o+"px";let l=Math.max(1,Math.floor(4096/(e.measureText(n).width*1.36)));for(let c=0;c<l;c++){let h=(c+.5)*4096/l,d=s*292+146+a*(n===n.toUpperCase()?.36:.28);e.fillText(n,h,d),e.strokeText(n,h,d)}});let t=new xn(i);return t.colorSpace=Nt,t.flipY=!1,t.anisotropy=8,t.premultiplyAlpha=!0,t}var qf='"Mochiy Pop One","Hiragino Maru Gothic ProN","Noto Sans TC",sans-serif';function I2(){let i=document.createElement("canvas");i.width=2048,i.height=2304;let e=i.getContext("2d"),[t,n,s,r,a,o]=kc;e.textAlign="center",e.textBaseline="middle",e.lineJoin="round";let l=(f,u,g,x,m)=>{e.save(),e.translate(f,u),e.beginPath(),e.rect(0,0,g,x),e.clip(),m(g,x,e),e.restore()},c=(f,u,g,x,m,p,v,T=qf)=>{e.font=`${T===qf?400:700} ${x}px ${T}`,p&&(e.strokeStyle=p,e.lineWidth=v,e.strokeText(f,u,g)),e.fillStyle=m,e.fillText(f,u,g)},h=(f,u,g,x,m,p,v)=>[...f].forEach((T,_)=>c(T,u,g+_*x,m,p,null,0,v));l(0,0,512,342,(f,u)=>{e.fillStyle="#9b2a78",e.fillRect(0,0,f,u),e.fillStyle="#fbf7f2",e.beginPath(),e.ellipse(f/2,u/2,f*.455,u*.435,0,0,7),e.fill(),e.save(),e.clip(),e.fillStyle="#9b2a78",e.fillRect(0,u*.56,f,u),e.restore(),c(t,f/2,u*.42,104,"#ef8a2c","#7a2f10",13),c(n,f/2,u*.665,29,"#fbe9f3"),c(s,f/2,u*.785,29,"#fbe9f3")}),l(512,0,266,512,(f,u)=>{e.fillStyle="#fbf8f3",e.fillRect(0,0,f,u),e.strokeStyle="#c42a2a",e.lineWidth=6;for(let g of[10,f-46])for(let x=12;x<u-30;x+=40)e.beginPath(),e.moveTo(g,x+32),e.lineTo(g,x),e.lineTo(g+34,x),e.lineTo(g+34,x+25),e.lineTo(g+13,x+25),e.lineTo(g+13,x+13),e.lineTo(g+23,x+13),e.stroke();h(r,f/2,76,118,104,"#c42a2a",Ei)}),l(1024,0,266,512,(f,u)=>{e.fillStyle="#cf2a26",e.fillRect(0,0,f,u),e.strokeStyle="#f3b9a9",e.lineWidth=5,e.strokeRect(12,12,f-24,u-24),h(a,f/2,112,146,132,"#fdeee4",qf)}),l(778,0,246,512,(f,u)=>{let g=e.createLinearGradient(0,0,f,0);g.addColorStop(0,"#1f7a38"),g.addColorStop(.5,"#2f9a4a"),g.addColorStop(1,"#1f7a38"),e.fillStyle=g,e.fillRect(0,0,f,u)}),l(1290,0,246,512,()=>{e.scale(246/300,512/403);let f=e.createRadialGradient(150,172,20,150,200,250);f.addColorStop(0,"#63c25f"),f.addColorStop(.55,"#2f9f4b"),f.addColorStop(1,"#1b7a3a"),e.fillStyle=f,e.fillRect(0,0,300,403),e.fillStyle="rgba(255,250,214,.17)";for(let u=0;u<18;u+=2)e.beginPath(),e.moveTo(150,168),e.arc(150,168,330,u*Math.PI/9,(u+1)*Math.PI/9),e.fill();e.fillStyle="#fbf3dc",e.beginPath();for(let u=0;u<=96;u++){let g=u/96*Math.PI*2,x=1+.035*Math.cos(g*12);e.lineTo(150+118*x*Math.cos(g),160+84*x*Math.sin(g))}e.fill(),e.strokeStyle="#e4b93f",e.lineWidth=5,e.stroke(),c(po[0],150,152,98,"#1a6a34","#1a6a34",1.5,Ei),e.fillStyle="#d2482f",e.beginPath(),e.roundRect(72,214,156,38,19),e.fill(),c(po[1],150,234,27,"#fff6e2",null,0,Ei);for(let[u,g,x]of[[58,310,.4],[104,326,2.2],[156,308,1.1],[212,328,-.5],[250,304,2.7],[88,284,3.4],[200,282,.2]])for(let[m,p,v]of[[27,"#b9761f",1.5],[22,"#f0b83f",0],[8,"#fbe08a",-4]])e.strokeStyle=p,e.lineWidth=m,e.lineCap="round",e.beginPath(),e.arc(u,g+v,17,x,x+2.5),e.stroke();c(po[2],150,366,21,"#fdf6dd",null,0,Ei);for(let u of[0,383]){e.fillStyle="#166430",e.fillRect(0,u,300,20),e.strokeStyle="rgba(255,255,255,.26)",e.lineWidth=2;for(let g=4;g<300;g+=7)e.beginPath(),e.moveTo(g,u),e.lineTo(g,u+20),e.stroke()}}),l(1536,0,512,512,(f,u)=>{e.fillStyle="#fdfdfb",e.fillRect(0,0,f,u),e.strokeStyle="#2b2a30",e.fillStyle="#2b2a30",e.lineWidth=11,e.lineCap="round",e.beginPath();for(let g=0;g<=90;g++){let x=g/90*Math.PI*2,m=(.86+.13*Math.abs(Math.cos(x*2.5-.3)))*.88;e.lineTo(f/2+m*f/2*Math.cos(x),u/2+m*u/2*Math.sin(x))}e.stroke();for(let g of[-58,58])e.beginPath(),e.ellipse(f/2+g,u*.45,13,19,0,0,7),e.fill();e.beginPath(),e.arc(f/2,u*.47,58,.35,Math.PI-.35),e.stroke(),e.fillStyle="#f4b6bd";for(let g of[-112,112])e.beginPath(),e.ellipse(f/2+g,u*.55,30,19,0,0,7),e.fill()}),l(0,512,512,512,(f,u)=>{let g=e.createLinearGradient(0,0,0,u);g.addColorStop(0,"#f3c14b"),g.addColorStop(.55,"#dd5a35"),g.addColorStop(1,"#7d1f2e"),e.fillStyle=g,e.fillRect(0,0,f,u),e.fillStyle="#fbe7b4",e.beginPath(),e.arc(340,170,74,0,7),e.fill(),e.fillStyle="#3a1830",[[0,120,210],[96,86,280],[170,70,190],[232,110,320],[330,74,240],[396,120,170]].forEach(([x,m,p])=>e.fillRect(x,u-p,m,p)),e.fillStyle="#f6c85a";for(let x=0;x<34;x++)e.fillRect(16+x*53%470,u-30-x*37%200,12,17);e.fillStyle="rgba(255,255,255,.16)",e.beginPath(),e.moveTo(0,0),e.lineTo(200,0),e.lineTo(0,260),e.fill()}),l(512,512,512,512,(f,u)=>{let g=e.createLinearGradient(0,0,0,u);g.addColorStop(0,"#a9d3e6"),g.addColorStop(.5,"#4c8fbf"),g.addColorStop(1,"#123a6b"),e.fillStyle=g,e.fillRect(0,0,f,u),e.strokeStyle="rgba(235,247,252,.65)",e.lineWidth=7;for(let x=0;x<6;x++){e.beginPath();for(let m=-20;m<f+20;m+=12)e.lineTo(m,300+x*36+9*Math.sin(m*.03+x*1.7));e.stroke()}e.fillStyle="#fdfaf0",e.beginPath(),e.moveTo(120,190),e.lineTo(390,96),e.lineTo(262,262),e.lineTo(226,206),e.fill(),e.fillStyle="#cfd9df",e.beginPath(),e.moveTo(226,206),e.lineTo(390,96),e.lineTo(240,250),e.fill(),e.fillStyle="rgba(255,255,255,.14)",e.beginPath(),e.moveTo(0,0),e.lineTo(200,0),e.lineTo(0,260),e.fill()}),l(1024,512,338,512,(f,u)=>{e.fillStyle="#d2ad66",e.fillRect(0,0,f,u),e.strokeStyle="#eed9a4",e.lineWidth=4;for(let g=0;g<9;g++)for(let x=0;x<6;x++)for(let m of[30,19,8])e.beginPath(),e.arc(x*66+g%2*33,g*62+30,m,Math.PI,0),e.stroke();e.fillStyle="#fbf3df",e.fillRect(f/2-56,120,112,300),e.strokeStyle="#a8323a",e.lineWidth=6,e.strokeRect(f/2-47,129,94,282),h(o,f/2,205,128,92,"#a8323a",Ei)}),l(0,1024,2048,128,(f,u)=>{e.fillStyle="#17171d",e.fillRect(0,0,f,u);let g=e.createLinearGradient(800,0,870,0);g.addColorStop(0,"#17171d"),g.addColorStop(1,"#2b2f9c"),e.fillStyle=g,e.fillRect(800,0,f,u),e.globalAlpha=.12,e.fillStyle="#fff";for(let m=0;m<f;m+=8)e.fillRect(m,0,2.5,u);e.globalAlpha=1,e.textAlign="left";let x=(m,p,v,T,_=6)=>{e.letterSpacing=_+"px",e.font=`700 ${T}px ${Ei}`,e.fillStyle="#e9ebf5",e.fillText(m,p,v)};x("WORLD TOUR / GHOST",110,66,58),x("2026 DEC.26\u201327",1330,42,36,2),x("TAIPEI DOME",1330,90,36,2),x("DAY 1",1760,66,64),e.letterSpacing="0px",e.textAlign="center",[..."\u7C73\u6D25\u7384\u5E2B"].forEach((m,p)=>{e.save(),e.translate(950+p*96,64),e.rotate(-Math.PI/2),e.font=`700 78px ${Ei}`,e.fillText(m,0,0),e.restore()})}),L2(l),O2(l,c,h),D2(l);let d=new xn(i);return d.colorSpace=Nt,d.flipY=!1,d.anisotropy=8,d}function L2(i){let e=7,t=()=>(e=e*16807%2147483647)/2147483647;i(0,1152,1400,384,(n,s,r)=>{r.fillStyle="#0d1536",r.fillRect(0,0,n,s);let a=20,o=1392/a;for(let c=0;c<a;c++){let h=4+c*o,d=r.createLinearGradient(h,0,h+o,0),f=.85+.3*t();d.addColorStop(0,"#050918"),d.addColorStop(.18,"#101b45"),d.addColorStop(.5,`rgb(${32*f|0},${47*f|0},${98*f|0})`),d.addColorStop(.82,"#101b45"),d.addColorStop(1,"#050918"),r.fillStyle=d,r.fillRect(h,0,o+1,s);for(let u=34;u<s;u+=5)for(let g of[-1,1]){if(t()<.2)continue;let x=o*(.12+.24*t()),m=u+t()*5;r.strokeStyle=`rgba(${150+40*t()|0},${168+40*t()|0},${214+30*t()|0},${.1+.26*t()})`,r.lineWidth=.8+1.1*t(),r.beginPath(),r.moveTo(h+o/2+g*t()*3,m),r.quadraticCurveTo(h+o/2+g*x*.6,m-3,h+o/2+g*x,m-9-7*t()),r.stroke()}}for(let c=0;c<n;c+=3){let h=15+9*t()+7*Math.sin(c*.021)+(t()<.08?22*t():0),d=r.createLinearGradient(0,0,0,h+16);d.addColorStop(0,"#b87d42"),d.addColorStop(.45,"#8a5128"),d.addColorStop(.75,"rgba(66,36,26,.8)"),d.addColorStop(1,"rgba(20,20,50,0)"),r.fillStyle=d,r.fillRect(c,0,3.6,h+16)}let l=r.createLinearGradient(0,s-40,0,s);l.addColorStop(0,"rgba(4,6,18,0)"),l.addColorStop(1,"rgba(4,6,18,.75)"),r.fillStyle=l,r.fillRect(0,s-40,n,40)}),i(1400,1152,648,384,(n,s,r)=>{r.fillStyle="#efe9dc",r.fillRect(0,0,n,s);for(let a=0;a<620;a++){let o=40+t()**1.5*260;r.strokeStyle=t()<.7?`rgba(120,130,150,${.16+.4*t()})`:`rgba(168,110,58,${.14+.3*t()})`,r.lineWidth=.8+1.6*t(),r.beginPath();let l=t()*n;r.moveTo(l,o),r.lineTo(l+t()-.5,o+8+34*t()),r.stroke()}for(let a=0;a<n;a+=2){let o=22+30*t()+9*Math.sin(a*.04),l=r.createLinearGradient(0,0,0,o+20);l.addColorStop(0,"#a8682f"),l.addColorStop(.5,"rgba(166,98,44,.85)"),l.addColorStop(1,"rgba(214,170,116,0)"),r.fillStyle=l,r.fillRect(a,0,2.6,o+20)}})}function D2(i){let e=11,t=()=>(e=e*16807%2147483647)/2147483647,n="rgba(44,58,104,.80)",s=(r,a,o,l)=>{for(r.strokeStyle=n,r.lineCap=r.lineJoin="round";l>10;){let c=Math.min(l,14+34*t());r.lineWidth=1.5+.7*t(),r.beginPath(),r.moveTo(a,o);for(let h=0;h<c;h+=4.4){let d=t()<.16?10:t()<.1?-5:4.6;r.quadraticCurveTo(a+h+1,o-d*(.7+.5*t()),a+h+4.4,o-t()*1.2)}r.stroke(),a+=c+8,l-=c+8}};for(let r of[0,1])i(1365+r*343,512,341,512,(a,o,l)=>{l.fillStyle="#f2e8d4",l.fillRect(0,0,a,o);let c=l.createLinearGradient(r?0:a,0,r?90:a-90,0);c.addColorStop(0,"rgba(120,86,50,.38)"),c.addColorStop(1,"rgba(120,86,50,0)"),l.fillStyle=c,l.fillRect(0,0,a,o),l.strokeStyle="rgba(120,140,170,.22)",l.lineWidth=1;for(let h=66;h<o-20;h+=27)l.beginPath(),l.moveTo(20,h),l.lineTo(a-20,h),l.stroke();if(r){l.save(),l.translate(40,40),l.strokeStyle="rgba(60,52,60,.75)",l.lineWidth=2,l.lineJoin="round",l.strokeRect(0,0,262,170),l.fillStyle="rgba(120,160,190,.30)",l.fillRect(1,104,260,65),l.fillStyle="rgba(214,170,90,.55)",l.beginPath(),l.arc(206,40,15,0,7),l.fill(),l.beginPath(),l.moveTo(1,104),l.lineTo(58,52),l.lineTo(98,86),l.lineTo(150,44),l.lineTo(261,104),l.stroke(),l.fillStyle="#f2e8d4",l.beginPath(),l.moveTo(96,112),l.lineTo(96,84),l.lineTo(122,62),l.lineTo(148,84),l.lineTo(148,112),l.closePath(),l.fill(),l.stroke(),l.fillStyle="rgba(224,160,70,.8)",l.fillRect(115,88,14,24),l.strokeRect(115,88,14,24);for(let h=0;h<7;h++)l.beginPath(),l.moveTo(20+34*h,126+h%3*12),l.lineTo(44+34*h,126+h%3*12),l.stroke();l.restore(),l.fillStyle="rgba(214,140,140,.62)",l.save(),l.translate(44,40),l.rotate(-.7),l.fillRect(-28,-9,56,17),l.restore(),l.save(),l.translate(300,40),l.rotate(.7),l.fillRect(-28,-9,56,17),l.restore();for(let h=255,d=0;h<o-60;h+=27,d++)s(l,34,h,d%4===3?100:240+34*t())}else{s(l,30,50,90);for(let h=92,d=0;h<o-40;h+=27,d++)d!==6&&d!==12&&s(l,30,h,d%5===4?120:250+30*t())}})}var ra=[...n0].sort((i,e)=>e.from.localeCompare(i.from)),og=(()=>{let i=ra.slice(0,5).reverse(),e=5-i.length;return[...Array(e>>1).fill(null),...i,...Array(e-(e>>1)).fill(null)]})(),jc={temple:["#a8322c","#f3e3c3","#d9a441"],city:["#1d2f5c","#dfe8f0","#e98a5a"],sea:["#0f7f8c","#dff1ec","#f0785a"],hill:["#3f6a4a","#ece7d2","#e0a03a"]},V0=i=>Math.round((Date.parse(i.to)-Date.parse(i.from))/864e5)+1,$f=i=>i.slice(5).replace("-",".");function N2(i,e,t,n,s){i.fillStyle=s,i.beginPath(),i.arc(e,t-9*n,5*n,0,7),i.fill(),i.beginPath(),i.moveTo(e-8.5*n,t+13*n),i.lineTo(e-8.5*n,t+5*n),i.quadraticCurveTo(e-8.5*n,t-2*n,e,t-2*n),i.quadraticCurveTo(e+8.5*n,t-2*n,e+8.5*n,t+5*n),i.lineTo(e+8.5*n,t+13*n),i.fill()}function F2(i,e,t,n){let s=n*.12;i.beginPath(),i.moveTo(e,t-n),i.quadraticCurveTo(e+s,t-s,e+n,t),i.quadraticCurveTo(e+s,t+s,e,t+n),i.quadraticCurveTo(e-s,t+s,e-n,t),i.quadraticCurveTo(e-s,t-s,e,t-n),i.closePath();let r=i.createLinearGradient(e-n,t-n,e+n,t+n);r.addColorStop(0,"#ffffff"),r.addColorStop(.4,"#aeb7c4"),r.addColorStop(.6,"#eef2f6"),r.addColorStop(1,"#8d97a6"),i.fillStyle=r,i.fill(),i.strokeStyle="#7d8796",i.lineWidth=n*.05,i.stroke()}function O2(i,e){og.forEach((t,n)=>i(n*409,1536,408,768,(s,r,a)=>{let[o,l,c]=jc[t?.art]??(t?jc.hill:[["#6a7fa8","#eef0ea","#d9b46a"],["#8a5a6a","#f4ebe4","#d9b46a"]][n?1:0]),h=t?t.art??"hill":"plane";a.fillStyle=l,a.fillRect(0,0,s,r),a.fillStyle=o,a.fillRect(0,0,s,118),a.textAlign="left",a.fillStyle="#fffaf0",a.font=`600 31px ${Mo}`,a.letterSpacing="3px",a.fillText("BOARDING PASS",24,94),a.letterSpacing="0px",a.save(),a.translate(s-40,84),a.rotate(-.6),a.beginPath(),a.moveTo(22,0),a.quadraticCurveTo(18,-5,8,-5),a.lineTo(-4,-22),a.lineTo(-10,-22),a.lineTo(-4,-5),a.lineTo(-15,-4),a.lineTo(-20,-11),a.lineTo(-24,-11),a.lineTo(-21,0),a.lineTo(-24,11),a.lineTo(-20,11),a.lineTo(-15,4),a.lineTo(-4,5),a.lineTo(-10,22),a.lineTo(-4,22),a.lineTo(8,5),a.quadraticCurveTo(18,5,22,0),a.fill(),a.restore(),a.save(),a.beginPath(),a.rect(24,142,s-48,210),a.clip();let d=a.createLinearGradient(0,142,0,352);if(d.addColorStop(0,o),d.addColorStop(1,c),a.globalAlpha=.9,a.fillStyle=d,a.fillRect(0,116,s,236),a.globalAlpha=1,a.fillStyle="#fff3d2",a.beginPath(),a.arc(h==="sea"?284:118,208,36,0,7),a.fill(),a.fillStyle="rgba(20,18,40,.80)",h==="temple"){for(let u=0;u<4;u++){let g=78-u*13,x=330-u*46;a.fillRect(262-g*.5,x-26,g,40),a.beginPath(),a.moveTo(262-g,x-20),a.quadraticCurveTo(262-g*.5,x-30,262-g*.4,x-46),a.lineTo(262+g*.4,x-46),a.quadraticCurveTo(262+g*.5,x-30,262+g,x-20),a.fill()}a.fillRect(262-2.5,116,5,40),a.beginPath(),a.moveTo(0,352),a.quadraticCurveTo(90,300,220,336),a.lineTo(s,326),a.lineTo(s,352),a.fill()}if(h==="city"&&[[24,62,88],[84,44,132],[126,60,70],[184,34,168],[216,58,104],[272,46,146],[316,70,86]].forEach(([f,u,g],x)=>{a.fillStyle=x%2?"rgba(20,18,40,.86)":"rgba(20,18,40,.66)",a.fillRect(f,352-g,u,g),a.fillStyle="#ffd98a";for(let m=352-g+12;m<344;m+=17)for(let p=f+8;p<f+u-8;p+=14)(p*7+m*3+x)%5<2&&a.fillRect(p,m,6,8)}),h==="sea")for(let f=0;f<6;f++){a.fillStyle=f%2?"#f4fbf6":o,a.beginPath(),a.moveTo(0,262+f*17);for(let u=0;u<=s+40;u+=40)a.quadraticCurveTo(u+10+f%2*12,250+f*17,u+40,262+f*17);a.lineTo(s,360),a.lineTo(0,360),a.fill()}if((h==="hill"||h==="plane")&&(a.beginPath(),a.moveTo(0,340),a.lineTo(120,262),a.lineTo(196,316),a.lineTo(292,238),a.lineTo(s,330),a.lineTo(s,360),a.lineTo(0,360),a.fill(),a.strokeStyle="#fffaf0",a.lineWidth=4,a.setLineDash([10,10]),a.beginPath(),a.moveTo(40,316),a.quadraticCurveTo(180,120,372,168),a.stroke(),a.setLineDash([])),a.restore(),a.textAlign="center",t){let f=Wn?t.en??t.place:t.place,u=88;do a.font=`700 ${u}px ${Ei}`,u-=3;while(a.measureText(f).width>s-50);a.fillStyle=o,a.fillText(f,s/2,418),a.font='600 46px "Cormorant Garamond",serif',a.fillText(t.from.slice(0,4),s/2,486),a.font=`600 37px ${Mo}`,a.fillText(`${$f(t.from)} \u2013 ${$f(t.to)}`,s/2,536)}else{a.fillStyle=o,a.font='italic 500 54px "Cormorant Garamond",serif',a.fillText("bon voyage",s/2,430),a.fillStyle=c;for(let f=0;f<3;f++)a.fillRect(70,486+f*26,s-140-f*60,5)}a.strokeStyle=o,a.globalAlpha=.55,a.lineWidth=3.5,a.setLineDash([9,9]),a.beginPath(),a.moveTo(0,590),a.lineTo(s,590),a.stroke(),a.setLineDash([]),a.globalAlpha=1,a.fillStyle="#4a4238";for(let f of[0,s])a.beginPath(),a.arc(f,590,13,0,7),a.fill();a.fillStyle=o;for(let f=32,u=0;f<236;u++){let g=2+(u*7+n*5)%4*2;a.fillRect(f,634,g,86),f+=g+3+(u*5+n)%3*2}t?.solo&&N2(a,s-58,688,1.9,o),t?.star&&F2(a,s-118,682,36)}))}var W0=(i,e)=>{let t="http://www.w3.org/2000/svg",n=document.createElementNS(t,"svg"),s=(a,o)=>{let l=document.createElementNS(t,a);for(let c in o)l.setAttribute(c,o[c]);return n.append(l),l};n.setAttribute("viewBox","0 0 20 20"),n.setAttribute("role","img"),n.setAttribute("aria-label",e),n.classList.add(i);let r=document.createElementNS(t,"title");if(r.textContent=e,n.append(r),i==="solo")s("circle",{cx:10,cy:5.6,r:3.1}),s("path",{d:"M4.4 17.5v-3.2a5.6 5.2 0 0 1 11.2 0v3.2z"});else{let a=s("linearGradient",{id:"silver",x1:0,y1:0,x2:1,y2:1});for(let[o,l]of[[0,"#f8fafc"],[.42,"#a3adbb"],[.6,"#e6ebf0"],[1,"#7f8a99"]]){let c=document.createElementNS(t,"stop");c.setAttribute("offset",o),c.setAttribute("stop-color",l),a.append(c)}s("path",{d:"M10 0Q11.1 8.9 20 10Q11.1 11.1 10 20Q8.9 11.1 0 10Q8.9 8.9 10 0Z",fill:"url(#silver)",stroke:"#7f8a99","stroke-width":.5})}return n},xt=(i,e,t,n)=>{let s=document.createElement(i);return e&&(s.textContent=e),t&&(s.lang=t),n&&(s.className=n),s},q0=(i,e="0 0 24 24",t)=>{let n="http://www.w3.org/2000/svg",s=document.createElementNS(n,"svg"),r=document.createElementNS(n,"path");return s.setAttribute("viewBox",e),s.setAttribute("aria-hidden","true"),t&&s.classList.add(t),r.setAttribute("d",i),s.append(r),s},lg=(i,e)=>i.replaceChildren(...e.map(([t,n])=>{let s=xt("span");return s.append(xt("b",String(t)),n),s})),U2="M21 12.2c0-.8-.7-1.3-1.6-1.3h-4.7L10.2 4H8.3l2 6.900H5.600L4 8.800H2.600l.9 3.400-.9 3.400H4l1.6-2.100h4.7l-2 6.900h1.900l4.500-6.900h4.7c.9 0 1.6-.5 1.6-1.3z",X0={temple:"M6 44h80M14 44V34h20v10M10 34h28l-4-6H14zM16 28v-6h16v6M12 22h24l-4-6H16zM20 16v-5h8v5M17 11h14l-7-7zM52 44c4-10 10-14 14-14s10 5 18 14",city:"M4 44h84M10 44V24h10v20M20 44V12h12v32M38 44V20h9v24M56 44 62 6l6 38M58.5 30h7M59.5 20h5M74 44V26h10v18",sea:"M4 40q7-6 14 0t14 0 14 0 14 0 14 0 14 0M4 32q7-6 14 0t14 0 14 0 14 0 14 0 14 0M62 24a9 9 0 1 0-.01 0M28 26V10M28 10q-8-3-12 3M28 10q8-4 13 2M28 10q-2-6-9-6M28 10q3-6 9-5",hill:"M4 44 30 14l14 16 10-10 34 24zM24 21l6 5 6-4M70 12a6 6 0 1 0-.01 0"};function k2(){let i=_e("#triplist");lg(_e("#tripsum"),at.tripFacts(ra.length,ra.reduce((n,s)=>n+V0(s),0)));let e="",t;ra.forEach((n,s)=>{let r=n.from.slice(0,4);r!==e&&(e=r,i.append(xt("h3",r),t=xt("ol")));let a=xt("li","","","pass"),o=xt("div","","","top"),l=xt("div","","","leg"),c=xt("p","","","tags"),[h,d]=jc[n.art]??jc.hill,f=q0(X0[n.art]??X0.hill,"0 0 92 46","view"),u=x=>{let m=xt("time",$f(x));return m.dateTime=x,m},g=xt("i");a.id="trip"+s,a.tabIndex=-1,a.style.setProperty("--ink",h),a.style.setProperty("--on",d);for(let[x,m]of[["fill","none"],["stroke","currentColor"],["stroke-width","1.6"],["stroke-linecap","round"],["stroke-linejoin","round"]])f.setAttribute(x,m);if(o.append(xt("b",Wn?n.en??n.place:n.place,Wn?"":n.lang),f),g.append(q0(U2)),l.append(u(n.from),g,u(n.to)),c.append(xt("span",at.days(V0(n)))),n.solo){let x=xt("span");x.append(W0("solo",at.solo),at.solo),c.append(x)}if(n.star){let x=xt("span");x.append(W0("star",at.star),at.star),c.append(x)}a.append(o,l,c),n.note&&a.append(xt("p",n.note,"","note")),t.append(a)}),Of(_e("#triplistyears"),i,ei)}function B2(i,e){un.setFromCamera(new Pe(i/innerWidth*2-1,1-e/innerHeight*2),We);let t=un.intersectObject(Ae.chm,!0)[0];return t?.uv&&t.uv.y>1536/2304?ra.indexOf(og[Math.min(4,Math.floor(t.uv.x*2048/409))]):-1}function z2(){let i=new xn(p0());return i.colorSpace=Nt,i.flipY=!1,i.anisotropy=8,i}function H2(i,e){un.setFromCamera(new Pe(i/innerWidth*2-1,1-e/innerHeight*2),We);let t=un.intersectObject(Ae.twl,!0)[0];if(!t?.uv)return-1;let n=t.uv.y*2500;return n<2400?Math.floor(n/400)*2+Math.floor(t.uv.x*2):Math.min(11,Math.floor(t.uv.x*12))}var G2=()=>new rt({side:gt,uniforms:{env:Ot.env,t:{value:P2()}},vertexShader:"attribute vec4 color;varying vec2 u;varying vec3 c,n,w;void main(){u=uv;c=color.rgb;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D t;varying vec2 u;varying vec3 c,n,w;${ns}
    void main(){vec3 V=normalize(cameraPosition-w),N=normalize(n);if(dot(N,V)<0.)N=-N;float r=floor(clamp(u.y,0.,.999)*3.),e=smoothstep(.0,.016,min(fract(u.y*3.),1.-fract(u.y*3.)));
      vec3 b=r<.5?vec3(.86,.89,.95):r<1.5?vec3(1.,.36,.06):vec3(.07,.26,.95),l=clamp(c,0.,1.)*2.,m=mirrorAt(w,reflect(-V,N),.8);float s=dot(m,vec3(.3,.55,.15));
      vec3 f=b*(l*.34+mix(vec3(s),m,.35)*2.7)+pow(max(s,0.),1.5)*.35*b;vec4 k=texture2D(t,u);
      f=mix(f,vec3(0.),k.a)+pow(max(k.rgb,vec3(0.)),vec3(2.2))*(max(l,vec3(.42))*.95+s*.4);gl_FragColor=vec4(pow(min(f*(.75+.25*e),vec3(1.)),vec3(1./2.2)),1.);}`}),Ro=new Map;[...is].sort((i,e)=>i.date<e.date?-1:1).forEach(i=>{for(let e of i.name.split("\u3001"))Ro.set(e,[...Ro.get(e)??[],i])});function cg(i,e="li"){let t=is.indexOf(i),n=xt(e,"","","stub"),s=xt("time"),r=xt("div"),a=i.name.split("\u3001").filter(o=>Ro.get(o).length>1)[0];if(n.style.setProperty("--ink",Zf[t*3%7][0]),n.style.setProperty("--on",Zf[t*3%7][1]),s.dateTime=`${i.date}T${i.time}+08:00`,s.append(xt("b",i.date.slice(5).replace("-",".")),xt("small",at.when(i.day,i.time))),e!=="li"&&s.append(xt("small",i.date.slice(0,4))),a){let o=xt("i","","","nth"),[l,c,h]=at.nth(Ro.get(a).indexOf(i)+1);o.append(xt("span",l),xt("span",`${c}${h?` ${h}`:""}`)),r.append(o)}return r.append(xt("b",i.name,i.lang),xt("span",i.title),xt("span",i.where,"","at")),i.note&&r.append(xt("p",i.note)),n.append(s,r),n}function V2(){let i=_e("#showlist"),e=new Map;for(let t of is){let n=t.date.slice(0,4);e.set(n,[...e.get(n)??[],t])}lg(_e("#showsum"),at.facts(is.length,Ro.size,new Set(is.map(t=>t.city)).size));for(let[t,n]of e){let s=xt("ol");for(let r of n){let a=cg(r);a.id="show"+is.indexOf(r),a.tabIndex=-1,s.append(a)}i.append(xt("h3",t),s)}Of(_e("#showlistyears"),i,ei)}var Co=N0({en:Wn,say:at,changed(i){if(!Vn)return;let[e,t]=i.at??[],n=i.at?e+"/"+t:"";Vn.key!==n&&(Vn.key=n,Vn.label(nn[e],nn[e]?.songs[t][1])),Vn.playing=!!i.at,Vn.on=i.on,pt()}}),Xf=null;async function W2(){let i=_e("#tune");Xf||(Xf=M0(sn,sd),v0(_e("#wash"),_e("#inked"))),ze=!0;let e=Xf(Ri);await(ei?e:new Promise(t=>setTimeout(t,2050))),ze=!1,i.hidden=!1,_e("#listen").focus({preventScroll:!0})}_e("#listen").onclick=()=>{let i=nn.findIndex(e=>e.id==="yonezu");Co.play(i,nn[i].songs.findIndex(e=>e[1]==="JANE DOE")),Co.shrink()};setInterval(()=>{let i=Co.s;Vn&&i.d>0&&(Vn.part=ht(i.t/i.d,0,1))},1e3);var Do=_e("#card p"),q2=Do.textContent,X2=0;function j2(i,e){un.setFromCamera(new Pe(i/innerWidth*2-1,1-e/innerHeight*2),We);let t=qc.at(un);return t<0?!1:(qc.flip(t),!0)}function K2(i){if(i<0)return!1;let e=is.find(t=>t.date===fo[i][0]);return e?(Do.replaceChildren(cg(e,"span")),!0):!1}function j0(i,e){document.querySelector(`#${i}list .on`)?.classList.remove("on");let t=document.getElementById(i+e);return t?(t.classList.add("on"),t.scrollIntoView({block:"center",behavior:ei?"auto":"smooth"}),!0):!1}function Y2(i,e){un.setFromCamera(new Pe(i/innerWidth*2-1,1-e/innerHeight*2),We);let t=un.intersectObject(Ae.tix,!0)[0];return t?.uv?Math.floor(t.uv.y*Jf)*4+Math.floor(t.uv.x*4):-1}var ha=[],un=new Ya,So=ts(sn,Ne(0,0,0),1,16768924,0);So.material.depthTest=!1;So.renderOrder=9;function J2(){for(let[i,e,t,n,s,r,a]of n2){let l=new tn().setFromPoints([Ne(e-.012,t-.012,n-.012),Ne(s+.012,r+.012,a+.012)]),c=l.getCenter(new I),h=l.getSize(new I),d=s<-1.45?[1,0]:e>1.38?[-1,0]:null,f=Math.max(h.x,h.y,h.z),u={name:i,box:l,c,size:f,wall:d,vol:h.x*h.y*h.z,rack:i.startsWith("\u66F8\u67B6")||i==="\u5531\u7247\u6AC3\u65C1\u7684\u9ED1\u81A0"};if(ha.push(u),i.startsWith("\u66F8\u67B6"))continue;let g=document.createElement("button");g.textContent=Wn?d0[i]??i:i,g.onfocus=()=>{ot.at==="room"&&!xe&&aa(u)},g.onclick=()=>sh(u),_e("#list").append(g)}}function cd(i,e){un.setFromCamera(new Pe(i/innerWidth*2-1,1-e/innerHeight*2),We);let t=null,n=1/0,s=new I,r=[];for(let a of ha)un.ray.intersectBox(a.box,s)&&r.push([s.distanceTo(un.ray.origin),a]);if(r.sort((a,o)=>a[0]-o[0]),!r.length)return null;for(let[a,o]of r)a<r[0][0]+.32&&(!t||o.vol<t.vol)&&(t=o);return t}var K0=null;function aa(i){i!==K0&&(K0=i,i&&(So.position.copy(i.c),So.scale.setScalar(i.size*1.6+.1)),So.material.opacity=i&&!i.rack?.13:0,Lt.domElement.style.cursor=i?"pointer":ot.at==="room"?"grab":"",pt())}var hg=null,wi=(i,e)=>(hg=e,ad(i,e));async function sh(i,e){if(ze||ot.at!=="room"||xe&&!e)return;if(i.name===ld)return dd();if(i.rack)return rh(oa[0]);ze=!0,aa(null),la(-1),od(ot.u,ar),_e("#guide").hidden=!0;let t=e?{p:We.position.clone(),q:We.quaternion.clone(),f:We.fov,side:xe.side}:null;e&&(fg(),De.x=De.y=De.z=0,Is=0),_e("#tour").hidden=!0;let n=ht(i.size*1.62+.3,.46,1.9)*(hn()?1.18:1),s=i.wall?new I(i.wall[0],.08,.34):ar.p.clone().sub(i.c);i.wall||(s.y=Math.max(.18,s.y*.55)),s.normalize();let r=i.c.clone().addScaledVector(s,n);r.x=ht(r.x,-1.38,1.3),r.y=ht(r.y,.7,2.25),r.z=ht(r.z,-4.35,-.3);let a=i.c.clone();if(a.y-=n*.1,xe={p:r,q:wi(r,a),f:hn()?62:46,t:i},i.name===Vc){let h=hn(),d=h?1.78:1.22;r.set(i.box.max.x+d,i.c.y+.03,i.c.z+.03),xe={p:r,q:wi(r,new I(i.box.max.x,i.c.y,i.c.z)),f:h?62:46,t:i,side:h?[0,innerHeight*.25]:[Math.min(230,innerWidth*.17),0]}}if(i.name===G0){let h=hn(),d=Ne(.03,h?4.3:4.37,1.115);xe={p:d,q:wi(d,Ne(-.122,4.91,h?1.02:1.03)),f:h?52:40,t:i,side:[0,innerHeight*(h?.11:.165)]}}if(i.name==="\u5C0F\u82B1\u675F"){let h=hn(),d=Ne(.5,h?2.06:2.17,1);xe={p:d,q:wi(d,Ne(.57,2.755,.8)),f:h?54:42,t:i,side:[0,innerHeight*.08]}}if(i.name===Wc){let h=hn(),d=i.box.max.x,f=new I(d,i.c.y,i.c.z),u=new I(d+(h?1.62:1.3),i.c.y+.06,i.c.z);xe={p:u,q:wi(u,f),f:h?58:46,t:i,side:h?[0,innerHeight*.25]:[Math.min(230,innerWidth*.17),0]}}if(De.tx=De.ty=De.tz=0,i.name===sa){let h=hn(),d=h?Ne(.86,2.88,1.36):Ne(.9,2.94,1.2);xe={p:d,q:wi(d,Ne(1.38,3.1,h?.73:.75)),f:h?54:44,t:i,side:h?[0,innerHeight*.29]:[Math.min(230,innerWidth*.17),0]}}if(i.name===Kf){let h=hn(),d=Ne(h?1.1:.52,1.42,h?1.02:.98);xe={p:d,q:wi(d,Ne(-1.4,1.42,h?.5:.53)),f:h?64:47,t:i,side:[0,innerHeight*(h?.06:.07)]}}if(i.name==="\u96FB\u8166\u4E3B\u6A5F"||i.name==="\u7DA0\u8272\u96F6\u98DF\u5305"){let h=hn(),d=i.name==="\u96FB\u8166\u4E3B\u6A5F",f=d?Ne(1.25,h?3.8:3.83,.62):Ne(1.24,h?3.9:3.98,.66);xe={p:f,q:wi(f,Ne(1.355,4.62,d?.29:.465)),f:h?66:d?54:44,t:i,side:[0,innerHeight*(h?.09:.06)]}}if(i.name===Yf){let h=hn(),d=h?Ne(.6,3.86,1.24):Ne(.655,4.05,1.13);xe={p:d,q:wi(d,Ne(.715,4.655,h?.93:.945)),f:h?56:44,t:i,side:[0,innerHeight*(h?.1:.05)]}}let o=Z2[i.name];if(o){let h=hn(),[d,f,u]=o(h);xe={p:d,q:wi(d,f),f:u,t:i,side:[0,innerHeight*(h?.09:.06)]}}xe.a=hg,xe.from=t,xe.near=Math.min(.75,i.size*.42),await Ri(e?1050:1150,h=>{Is=ci(h)}),xe.from=null,ze=!1,_e("#tour").hidden=!1,_e("#tour").classList.toggle("side",[Vc,Wc,sa].includes(i.name)),_e("#tour").classList.toggle("high",i.name===sa);for(let h of document.querySelectorAll(".sheet"))h.classList.remove("tall");if(i.name===sa)return Co.enter();if(i.name===G0)return W2();if(i.name==="\u671B\u9060\u93E1")return eM();let l=_e(i.name===Vc?"#shows":i.name===Wc?"#trips":"#card"),c=hd[i.name];_e("#links").hidden=i.name!=="\u96FB\u8166",Do.textContent=i.name===Kf?at.towel:i.name===Yf?at.tree:i.name==="\u96FB\u8166"?at.links:c?at.play[c[0]]:i.name==="\u65E5\u8A18\u672C"?q2:X2++<2?at.around:"",c?.[1]&&ug(i),l.hidden=!1,(l.querySelector(".shut")??_e("#back")).focus({preventScroll:!0})}var Z2={\u5E8A:i=>[Ne(i?.12:.06,i?2.28:2.52,i?1.86:1.66),Ne(-1.12,3.52,.58),i?62:46],\u6905\u5B50:i=>[Ne(i?.1:.16,i?2.95:3.12,1.16),Ne(.88,4.2,.56),i?60:44],\u7CBE\u88DD\u66F8:i=>[Ne(.16,i?3.98:4.04,1.12),Ne(.4,4.52,.79),i?54:40],\u6C99\u6F0F:i=>[Ne(.14,i?4.06:4.12,1),Ne(.31,4.63,.83),i?50:38],\u71ED\u53F0:i=>[Ne(i?.02:.06,i?4.3:4.38,1.03),Ne(-.35,4.93,i?1.05:1.03),i?52:40],\u6E3E\u5929\u5100:i=>[Ne(1.26,i?4.24:4.32,1.76),Ne(1.545,4.89,1.715),i?44:34],\u73BB\u7483\u7F69\u6708\u4EAE:i=>[Ne(1.05,i?4.1:4.2,1.78),Ne(1.39,4.89,1.745),i?48:36],\u99AC\u514B\u676F:i=>[Ne(i?.5:.44,i?2.14:2.22,.96),Ne(.755,2.68,.655),i?50:36],\u881F\u71ED:i=>[Ne(i?.62:.66,i?2.18:2.26,.92),Ne(.345,2.71,.67),i?48:34],\u65E5\u8A18\u672C:i=>[Ne(.46,i?1.72:1.84,i?1.48:1.34),Ne(.53,2.45,.62),i?60:44],\u5C0F\u9CE5:i=>[Ne(i?.72:.66,i?2.86:2.84,1.16),Ne(1.38,3.5,i?.88:.84),i?54:40]},hd={\u5C0F\u9CE5:["bird",1,()=>Ut.act.bird()],\u5C0F\u5154\u5B50:["rabbit",1,()=>Ut.act.rabbit()],\u5C0F\u9054\u6469:["daruma",1,()=>Ut.act.daruma()],\u5C0F\u6728\u5076:["kokeshi",1,()=>Ut.act.kokeshi()],\u6E3E\u5929\u5100:["ring",1,()=>Ut.act.ring()],\u6C99\u6F0F:["sand",1,()=>Ut.act.sand()],\u639B\u6BEF:["tapestry",1,()=>Ut.act.tapestry()],\u6708\u76F8\u9418:["clock",1,()=>at.clock(new Date)],\u881F\u71ED:["flame",0,()=>at.flame(Ut.act.flame(0))],\u71ED\u53F0:["flame",0,()=>at.flame(Ut.act.flame(1))],\u58C1\u71C8:["flame",0,()=>at.flame(Ut.act.flame(2))],\u5F69\u8272\u73BB\u7483\u6AAF\u71C8:["desk",0,()=>at.desk(Ut.act.desk())],\u99AC\u8CFD\u514B\u71C8:["lamp",0,()=>at.lampNow(Ut.act.lamp())],...Object.fromEntries(["\u8568\u985E","\u5782\u4E0B\u4F86\u7684\u76C6\u683D","\u9E7F\u89D2\u8568","\u5C0F\u9E7F\u89D2\u8568","\u9738\u738B\u9CF3\u68A8","\u6F02\u6D41\u6728\u8207\u7A7A\u6C23\u9CF3\u68A8","\u9285\u5708\u7A7A\u6C23\u9CF3\u68A8","\u8C9D\u6BBC\u7A7A\u6C23\u9CF3\u68A8","\u5C0F\u82B1\u675F","\u4E7E\u71E5\u82B1"].map(i=>[i,["leaves",1,e=>Ut.act.leaves(e.c)]]))};function ug(i){let e=Ut&&hd[i.name]?.[2](i);if(typeof e=="string"&&(Do.textContent=e,_e("#say").textContent=e),ei)for(let t=0;t<90;t++)Ut.step(.06);pt()}function $2(i,e){let t=xe.t;return!hd[t.name]||(un.setFromCamera(new Pe(i/innerWidth*2-1,1-e/innerHeight*2),We),!un.ray.intersectsBox(Q2.copy(t.box).expandByScalar(.03)))?!1:(ug(t),!0)}var Q2=new tn,fg=()=>{Co.leave(),_e("#tune").hidden=_e("#card").hidden=_e("#shows").hidden=_e("#trips").hidden=_e("#bar").hidden=_e("#tour").hidden=!0};function ud(i){if(ze||!xe||xe.rack||hi.on)return;let e=ha.filter(n=>!n.rack&&n.name!==ld).map(n=>[Math.atan2(n.c.x,-n.c.z-2.6),n]).sort((n,s)=>n[0]-s[0]).map(n=>n[1]),t=e.indexOf(xe.t);sh(e[(t+i+e.length)%e.length],!0)}_e("#back2").onclick=()=>ud(-1);_e("#fwd").onclick=()=>ud(1);var Kc=async i=>{_e("#scope").dataset.k=i,await new Promise(e=>setTimeout(e,ei?0:520))};async function eM(){ze=!0;let i=_e("#scope");_e("#tour").hidden=!0,i.dataset.k="wide",i.hidden=!1,i.offsetHeight,await Kc("shut"),hi.on=!0,De.x=De.y=De.z=De.tx=De.ty=De.tz=0,pt(),await Kc("open"),ze=!1,Do.textContent=at.scope,_e("#links").hidden=!0,_e("#card").hidden=!1,_e("#back").focus({preventScroll:!0})}async function tM(){!hi.on||ze||(ze=!0,_e("#card").hidden=!0,await Kc("shut"),hi.on=!1,De.x=De.y=De.z=De.tx=De.ty=De.tz=0,pt(),await Kc("wide"),_e("#scope").hidden=!0,ze=!1)}async function lr(){!xe||ze||(hi.on&&await tM(),ze=!0,fg(),De.tx=De.ty=0,await Ri(950,i=>{Is=1-ci(i)}),xe=null,Is=0,ze=!1,pt())}for(let i of document.querySelectorAll("#back,.shut"))i.onclick=lr;P0(lr);var oa=_n.map((i,e)=>e).filter(i=>_n[i][7]<1).sort((i,e)=>_n[e][8]-_n[i][8]),nM=[..._n.map((i,e)=>e).filter(i=>_n[i][7]>=1).sort((i,e)=>Math.round(_n[e][7]/.36)-Math.round(_n[i][7]/.36)||_n[i][8]-_n[e][8]),...oa],Po=_e("#bar"),or=new ut(new En(12,12),new gn({color:Qc(461592),transparent:!0,opacity:0,depthWrite:!1}));or.renderOrder=12;or.visible=!1;sn.add(or);var iM=_n.findIndex(i=>i[0]==="lp"),To=new Map(zf.map(i=>[iM+i.lp,i])),sr=new Map,Qf=[];function Yc(i){if(!sr.has(i)){if(sr.size>7){let e=[...sr.keys()].find(t=>t!==tt.held?.i);sr.get(e).then(t=>t?.dispose()),sr.delete(e)}sr.set(i,h2(`${String(i).padStart(2,"0")}.webp`,e=>{e.anisotropy=8}).catch(()=>null))}return sr.get(i)}function dg(i){let[e]=_n[i],[t,n,s]=_n[i].slice(18),r=tt.mat.uniforms.t.value.image,a=e==="lp"?900:e==="cd"?660:690,o=e==="lp"?12:e==="cd"?52:102,l=document.createElement("canvas");l.width=a+o/2,l.height=(e==="m"?1056:a)/2;let c=l.getContext("2d"),h=e==="m",d=([u,g,x,m],p,v)=>c.drawImage(r,u,g,x-u,m-g,p,0,v,l.height);d(h?t:s,0,a/2),d(n,a/2,o/2),d(h?s:t,(a+o)/2,a/2);let f=new xn(l);return f.colorSpace=Nt,f}function sM(){let i=tt.mesh.geometry.attributes.color;for(let t=0;t<i.count;t++){let n=Math.round(i.getW(t)*255),s=(i.getX(t)+i.getY(t)+i.getZ(t))/3;Qf[n]>s||(Qf[n]=s)}let e=document.createElement("button");e.textContent=at.rack,e.onclick=()=>rh(-1),_e("#list").prepend(e),ir.forEach((t,n)=>{let s=document.createElement("button");s.textContent=at.lamp(t.name),s.onclick=()=>qc.flip(n),_e("#list").append(s)})}function Jc(i,e){if(!tt.mesh)return-1;un.setFromCamera(new Pe(i/innerWidth*2-1,1-e/innerHeight*2),We);let t=un.intersectObject(Ae.bks,!0).find(n=>Math.round(tt.mesh.geometry.attributes.color.getW(n.face.a)*255)!==tt.mat.uniforms.gone.value);return t?Math.round(tt.mesh.geometry.attributes.color.getW(t.face.a)*255):-1}function la(i){!tt.mat||tt.mat.uniforms.hot.value===i||(tt.mat.uniforms.hot.value=i,i>=0?(Yc(i),Lt.domElement.style.cursor="pointer"):xe?.rack&&(Lt.domElement.style.cursor="grab"),pt())}var fd=()=>hn()?{x:[-4.02,-2.42],y:[1.58,2.28]}:{x:[-3.72,-2.72],y:[1.66,2.2]};function Zc(i,e){let t=fd();!xe?.rack||xe.fixed||(rn.tx=ht(rn.tx+i,t.x[0]-xe.p.z,t.x[1]-xe.p.z),rn.ty=ht(rn.ty+e,t.y[0]-xe.p.y,t.y[1]-xe.p.y),pt())}function rM(i,e){if(tt.held)return kt.tx=yn.sx+i*.0085,kt.ty=ht(yn.sy+e*.0055,-.7,.7),pt();if(xe.fixed)return;let t=2*1.02*Math.tan(We.fov*Math.PI/360)/innerHeight;rn.tx=yn.px,rn.ty=yn.py,Zc(-i*t,e*t),Lt.domElement.style.cursor="grabbing"}function aM(i,e){if(!ze){if(!tt.held){if(cd(i,e)?.name===ld)return dd();let t=Jc(i,e);t>=0&&oh(t);return}un.setFromCamera(new Pe(i/innerWidth*2-1,1-e/innerHeight*2),We),un.intersectObject(tt.held.g,!0).length?(kt.tx=Math.round(kt.tx/Math.PI)*Math.PI+Math.PI,kt.ty=0,pt()):pd()}}async function rh(i,e=1.88,t=-3.22){if(ze||ot.at!=="room"||xe)return;ze=!0,aa(null),la(-1),od(ot.u,ar);let n=hn(),s=fd(),r=i>=0&&oa.includes(i),a=_n[i],o=new I(n?.43:.36,ht(a?a[7]:e,...s.y),ht(a?a[8]:t,...s.x));r&&o.set(a[6]-.06,a[7]+.34,a[8]+(n?1.15:.95)),De.tx=De.ty=De.tz=rn.x=rn.y=rn.tx=rn.ty=0,i>=0&&Yc(i),xe={p:o,q:ad(o,r?new I(a[6],a[7]+.02,a[8]):o.clone().add(new I(1,0,0))),f:n?62:46,t:ha.find(l=>l.rack),rack:!0,fixed:r},await Ri(1050,l=>{Is=ci(l)}),ze=!1,No(),Lt.domElement.style.cursor="grab",i>=0?oh(i):Ai.classList.contains("open")||Po.querySelector("#leave").focus({preventScroll:!0})}var wo=wf.flatMap(i=>i.list),Ai=_e("#scroll"),Cs=(i,e,t)=>{let n=document.createElement(i);return n.textContent=e,t&&(n.lang=t),n};function No(){Po.hidden=!1;let i=tt.held,e=i&&wo[i.i];Po.dataset.held=!!i,_e("#prev").hidden=_e("#next").hidden=!i,_e("#leave").textContent=i?at.back:at.leave;let t=i&&To.has(i.i);_e("#flip").hidden=!t,_e("#films").hidden=!!t,t&&(_e("#flip").textContent=i.back>.5?at.front:at.rear);let n=_e("#tip");if(n.replaceChildren(),!i)n.textContent=at.tip;else if(e)n.append(Cs("b",Wn?e.en:e.t),Cs("span",`${e.ja}\u3000${e.by}`,"ja"));else if(To.has(i.i)){let s=To.get(i.i);i.back>.5?_e("#say").textContent=`${s.name} ${s.title}\uFF1A${s.songs.join("\u3001")}`:n.append(Cs("b",`${s.name} ${s.title}`,"ja"),Cs("span",at.flip))}}function oM(){let i=_e("#titles");_e("#count").textContent=at.films(wo.length);let e=0;for(let t of wf){let n=document.createElement("ul");for(let a of t.list){let o=e++,l=document.createElement("li"),c=document.createElement("button");c.append(...[["b",Wn?a.en:a.t],["span",a.ja,"ja"],["small",a.by,"ja"]].map(([h,d,f])=>Cs(h,d.replaceAll("\xD7","\xD7\u200B"),f))),c.onclick=async()=>{if(await ah(),tt.held){if(tt.held.i===o)return;ze=!0,await Io(420),ze=!1}oh(o)},l.append(c),n.append(l)}let s=Cs("h3",Wn?t.en:t.zh),r=Cs("button",Wn?t.en:t.zh);r.append(Cs("small",String(t.list.length))),r.onclick=()=>s.scrollIntoView({block:"start",behavior:ei?"auto":"smooth"}),_e("#kinds").append(r),i.append(s,n)}}async function dd(){Ai.classList.contains("open")||!xe&&(await rh(-1,1.86,-2.95),!xe?.rack)||(Ai.hidden=!1,Po.hidden=!0,Ai.offsetHeight,Ai.classList.add("open"),_e("#titles").scrollTop=0,_e("#say").textContent=at.rolled,_e("#titles").focus({preventScroll:!0}))}async function ah(){Ai.classList.contains("open")&&(Ai.classList.remove("open"),await new Promise(i=>setTimeout(i,ei?0:720)),Ai.hidden=!0,xe?.rack&&(No(),_e("#films").focus({preventScroll:!0})))}_e("#films").onclick=dd;_e("#furl").onclick=ah;function lM(i){let[e,t]=i.g.userData.size,n=i.g.userData.disc?i.g.userData.slide*i.out*(1-i.back):0,s=Math.tan(We.fov*Math.PI/360)*2,r=(hn()?.6:.66)+.1*i.back,a=Math.max(t/(s*r),(e+n)/(s*We.aspect*(.86+.09*i.back))),o=new I(0,0,-1).applyQuaternion(We.quaternion),l=new I(0,1,0).applyQuaternion(We.quaternion),c=new I(1,0,0).applyQuaternion(We.quaternion);return{D:a,p:We.position.clone().addScaledVector(o,a).addScaledVector(l,s*a*.035).addScaledVector(c,-n/2),q:We.quaternion.clone().multiply(new vt().setFromEuler(new ln(kt.y,0,0)))}}function cM(){let i=0;for(let e of[tt.held,...ed]){if(!e)continue;if(e.g.userData.rear){let n=e.back;e.back=e===tt.held?ci(ht(.5-Math.cos(kt.x)*.72,0,1)):e.back*ht(e.k*1.2,0,1),e===tt.held&&n>.5!=e.back>.5&&No()}let t=lM(e);l0(e.g,e.from,t,e.k,e===tt.held?kt.x:e.face),c0(e.g,e.out*(1-e.back)),e===tt.held&&(or.position.copy(We.position).addScaledVector(new I(0,0,-1).applyQuaternion(We.quaternion),t.D+(e.g.userData.disc?.05:.1)),or.quaternion.copy(We.quaternion)),i=Math.max(i,e.k)}or.material.opacity=.52*i,or.visible=i>0}var ed=new Set;async function oh(i){if(ze)return;ze=!0,la(-1),Yc(i);let e=_n[i],t=Ef(e,dg(i),Ot.env,ns,To.has(i)?F0(To.get(i)):null),n={i,g:t,k:0,out:0,back:0,from:o0(e),face:0};t.userData.reach=(e[0]==="m"?.115:e[0]==="cd"?.142:.1)+.02,oa.includes(i)&&(t.userData.reach=-1e-4);let s=ht((Qf[i]??.2)*2.4,.18,.9);for(let r of t.userData.mats)r.uniforms.base.value=s;if(kt.x=kt.tx=kt.y=kt.ty=0,tt.held=n,sn.add(t),tt.mat.uniforms.gone.value=i,Yc(i).then(r=>{if(!(!r||!n.g.parent)){for(let a of t.userData.mats)a.uniforms.t.value===t.userData.map&&(a.uniforms.t.value=r);t.userData.map.dispose(),t.userData.map=r,pt()}}),!xe.fixed){let r=fd(),a=e[8]-(xe.p.z+rn.tx);Math.abs(a)>.42&&Zc(a,0);let o=e[7]-(xe.p.y+rn.ty);Math.abs(o)>.26&&Zc(0,o)}_e("#say").textContent=wo[i]?Wn?wo[i].en:wo[i].t:at.album,await Ri(1250,r=>{n.k=ci(r),n.out=ht((r-.72)/.28,0,1)*.35}),ze=!1,No(),!n.gone&&document.activeElement===document.body&&_e("#leave").focus({preventScroll:!0}),t.userData.disc&&Ri(900,r=>{n.gone||(n.out=.35+.65*(1-(1-r)**3))})}async function Io(i=900){let e=tt.held;if(!e)return;e.gone=!0,e.face=Math.atan2(Math.sin(kt.x),Math.cos(kt.x)),ed.add(e),tt.held=null;let t=e.out;await Ri(i,n=>{e.out=t*(1-ht(n/.35,0,1)),e.k=1-ci(ht((n-.12)/.88,0,1))}),ed.delete(e),sn.remove(e.g),e.g.traverse(n=>n.geometry?.dispose()),e.g.userData.rear?.dispose(),tt.mat.uniforms.gone.value===e.i&&(tt.mat.uniforms.gone.value=-1),pt()}async function pd(){if(!ze){if(!tt.held)return lr();if(xe.fixed)return ze=!0,Po.hidden=!0,await Io(),ze=!1,lr();ze=!0,await Io(),ze=!1,No()}}async function md(i){if(ze||!tt.held)return;let e=xe.fixed?oa:nM.filter(n=>!oa.includes(n)),t=e[(e.indexOf(tt.held.i)+i+e.length)%e.length];ze=!0,await Io(420),ze=!1,oh(t)}_e("#reopen").onclick=async()=>{if(!(ze||ot.at!=="room")){for(Ai.classList.contains("open")&&await ah();xe;)tt.held&&(ze=!0,await Io(420),ze=!1),await lr();sh(ha.find(i=>i.name===sa))}};_e("#prev").onclick=()=>md(-1);_e("#next").onclick=()=>md(1);_e("#flip").onclick=()=>{ze||!tt.held||(kt.tx=Math.round(kt.tx/Math.PI)*Math.PI+Math.PI,kt.ty=0,pt())};_e("#leave").onclick=pd;async function ca(i){if(ze)return;if(i==="room"&&!$c&&(ze=!0,pt(),Ps.show(Ps.ROOM,at.tidy),await(id??gg()),Ps.hide(),ze=!1,pt(),!$c))return hM();ze=!0;let e=ot.u,t=g2[i];De.tx=De.ty=De.tz=0,Eo.dataset.at="move",pt();let n=t<e;if(await Ri(i==="yard"?4200:i==="room"?4600:2600,r=>{let a=ci(r);ot.u=e+(t-e)*a,Lo.rotation.y=Zr.degToRad(118)*(i==="room"?ci(ht(r/.42,0,1)):n?1-ci(ht((r-.5)/.4,0,1)):0)}),ot.at=i,Eo.dataset.at=i,ze=!1,Lt.domElement.style.cursor=i==="room"?"grab":"",pt(),_e("#say").textContent=at.at[i],i==="room"){if(td(),!ca.told){ca.told=!0;let r=_e("#guide");r.hidden=!1,setTimeout(()=>{r.hidden=!0},7e3)}}else _e("#guide").hidden=!0}rg.onclick=()=>ca("yard");ag.onclick=()=>ca("room");_e("#out").onclick=()=>ca("lake");function td(){if(td.done)return;td.done=!0;let i=ha.filter((e,t)=>t%2===0).map((e,t)=>{let n=new gs(new Bi({map:r2,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0}));return n.position.copy(e.c),n.renderOrder=10,n.userData.d=t*37%23/23*.55,sn.add(n),n});Ri(2600,e=>{for(let t of i){let n=ht((e-t.userData.d)/.45,0,1),s=Math.sin(n*Math.PI);t.material.opacity=s,t.scale.setScalar(.03+.055*s)}}).then(()=>i.forEach(e=>sn.remove(e)))}var gd=()=>hi.on?bo.scope:xe?bo.item:ot.at==="room"?[bo.room[0]+1*ci(ht(De.tz/.5,0,1)),bo.room[1]]:bo[ot.at],rs=Lt.domElement,yn=null,nd=0,pg=()=>{let[i,e]=[...ss.values()];return Math.hypot(i.x-e.x,i.y-e.y)};rs.addEventListener("pointerdown",i=>{ss.set(i.pointerId,{x:i.clientX,y:i.clientY}),rs.setPointerCapture(i.pointerId),ss.size===1&&(yn={x:i.clientX,y:i.clientY,tx:De.tx,ty:De.ty,px:rn.tx,py:rn.ty,sx:kt.tx,sy:kt.ty,far:0}),ss.size===2&&(nd=pg(),yn=null)});rs.addEventListener("pointermove",i=>{if(!ss.has(i.pointerId)){if(ot.at==="room"&&!ze&&!xe&&i.pointerType==="mouse"){let a=cd(i.clientX,i.clientY);aa(a),la(a&&!a.rack?-1:Jc(i.clientX,i.clientY))}else xe?.rack&&!ze&&!tt.held&&i.pointerType==="mouse"&&la(Jc(i.clientX,i.clientY));return}if(ss.set(i.pointerId,{x:i.clientX,y:i.clientY}),ss.size===2){let a=pg();De.tz=ht(De.tz+(a-nd)/420,-.12,.5),nd=a,pt();return}if(!yn||ze)return;let e=i.clientX-yn.x,t=i.clientY-yn.y;if(yn.far=Math.max(yn.far,Math.hypot(e,t)),yn.far<6)return;aa(null);let[n,s]=gd(),r=We.fov/57*(xe?.a&&!hi.on?.005:.0032);if(xe?.rack)return rM(e,t);De.tx=ht(yn.tx+e*r,-n,n),De.ty=ht(yn.ty+t*r,-s,s),ot.at==="room"&&(rs.style.cursor="grabbing"),pt()});var mg=i=>{if(!ss.delete(i.pointerId))return;let e=yn;if(yn=null,ot.at==="room"&&!xe&&(rs.style.cursor="grab"),e&&e.far<6&&i.type==="pointerup")if(xe?.rack)aM(i.clientX,i.clientY);else if(xe)!(xe.t.name===Vc&&j0("show",Y2(i.clientX,i.clientY)))&&!(xe.t.name===Wc&&j0("trip",B2(i.clientX,i.clientY)))&&!(xe.t.name===Kf&&K2(H2(i.clientX,i.clientY)))&&!(xe.t.name===Yf&&j2(i.clientX,i.clientY))&&!hi.on&&!$2(i.clientX,i.clientY)&&lr();else if(ot.at==="room"){let t=cd(i.clientX,i.clientY),n=!t||t.rack?Jc(i.clientX,i.clientY):-1;n>=0?rh(n):t&&sh(t)}else!ze&&ch&&ca(ot.at==="lake"?"yard":"room")};rs.addEventListener("pointerup",mg);rs.addEventListener("pointercancel",mg);rs.addEventListener("pointerleave",()=>{aa(null),la(-1)});rs.addEventListener("wheel",i=>{if(i.preventDefault(),ze)return;De.tz=ht(De.tz-ht(i.deltaY*(i.deltaMode?24:1),-160,160)/1500,hi.on?-.35:-.12,.5);let[e]=gd();De.tx=ht(De.tx,-e,e),pt()},{passive:!1});addEventListener("keydown",i=>{if(Ai.classList.contains("open")){i.key==="Escape"&&ah();return}if(i.key==="Escape"&&(xe?.rack?pd():lr()),i.target.closest?.(".sheet"))return;if(xe&&!xe.rack&&(i.key===","||i.key==="."))return ud(i.key==="."?1:-1);if(ot.at==="room"&&!xe&&(i.key==="+"||i.key==="-")&&(De.tz=ht(De.tz+(i.key==="+"?.1:-.1),-.12,.5),pt()),xe?.rack){let t={ArrowLeft:-1,ArrowRight:1}[i.key];t&&(i.preventDefault(),tt.held?md(t):Zc(t*.22,0));return}let e={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[i.key];if(e&&!ze){let[t,n]=gd();De.tx=ht(De.tx+e[0],-t,t),De.ty=ht(De.ty+e[1],-n,n),pt()}});function lh(){Qi=Q0(),Lt.setPixelRatio(Math.max(.75,Math.min(devicePixelRatio,hn()?1.75:2)*jf)),Lt.setSize(innerWidth,innerHeight),We.aspect=innerWidth/innerHeight,Ae.stars&&(Ae.stars.material.uniforms.k.value=innerHeight*Lt.getPixelRatio()*1.6),pt()}addEventListener("resize",lh);document.addEventListener("visibilitychange",pt);var ch=!1,$c=!1;lh();requestAnimationFrame(sg);var id=null,Y0=0;function gg(){return id=p2().then(()=>{$c=!0,pt(),dispatchEvent(new Event("cabin:room"))},i=>{console.error(i),id=null})}function hM(){let i=_e("#sorry");i.hidden=!1,clearTimeout(Y0),Y0=setTimeout(()=>{i.hidden=!0},6e3)}await d2();await ih(sn);ch=!0;lh();Eo.classList.add("live");Eo.dataset.at="lake";dispatchEvent(new Event("cabin:ready"));gg().then(async()=>{if(!$c)return;let i=Ef(_n[0],dg(0),Ot.env,ns);await ih(i,sn)});Lt.domElement.addEventListener("webglcontextrestored",pt);
