var gp=0,Qh=1,xp=2;var Ya=1,bp=2,Hr=3,gi=0,ln=1,xt=2,Gs=0,Gr=1,Vs=2,eu=3,tu=4,vp=5;var Ws=100,_p=101,yp=102,Mp=103,Sp=104,Tp=200,wp=201,Ep=202,Ap=203,nu=204,iu=205,Rp=206,Cp=207,Pp=208,Ip=209,Lp=210,Dp=211,Np=212,Fp=213,Op=214,ul=0,fl=1,dl=2,Tr=3,pl=4,ml=5,gl=6,xl=7,su=0,Up=1,kp=2,xi=0,ru=1,au=2,ou=3,lu=4,cu=5,hu=6,uu=7,zh="attached",Bp="detached",fu=300,qs=301,Vr=302,Ol=303,Ul=304,Fn=1e3,jn=1001,wr=1002,Lt=1003,kl=1004;var Xs=1005;var Pt=1006,Wr=1007;var En=1008;var In=1009,du=1010,pu=1011,qr=1012,Bl=1013,ii=1014,On=1015,si=1016,zl=1017,Hl=1018,js=1020,mu=35902,gu=35899,xu=1021,bu=1022,Yn=1023,Ui=1026,Xi=1027,Gl=1028,Vl=1029,bs=1030,Wl=1031;var ql=1033,Ja=33776,Za=33777,$a=33778,Qa=33779,Xl=35840,jl=35841,Kl=35842,Yl=35843,Jl=36196,Zl=37492,$l=37496,Ql=37488,ec=37489,eo=37490,tc=37491,nc=37808,ic=37809,sc=37810,rc=37811,ac=37812,oc=37813,lc=37814,cc=37815,hc=37816,uc=37817,fc=37818,dc=37819,pc=37820,mc=37821,gc=36492,xc=36494,bc=36495,vc=36283,_c=36284,to=36285,yc=36286;var Fs=2300,Os=2301,cl=2302,Hh=2303,Gh=2400,Vh=2401,Wh=2402,zp=2500;var vu=0,no=1,Xr=2,Hp=3200;var Mc=0,Gp=1,Dt="",Vt="srgb",$t="srgb-linear",wa="linear",dt="srgb";var hl=7680;var Vp=519,Wp=512,qp=513,Xp=514,_u=515,jp=516,Kp=517,yu=518,Mu=519,Su=35044;var Tu="300 es",Kn=2e3,Er=2001;function fg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function dg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yp(){let i=Ar("canvas");return i.style.display="block",i}var Td={},Rr=null;function Ea(...i){let e="THREE."+i.shift();Rr?Rr("log",e,...i):console.log(e,...i)}function Jp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ce(...i){i=Jp(i);let e="THREE."+i.shift();if(Rr)Rr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Be(...i){i=Jp(i);let e="THREE."+i.shift();if(Rr)Rr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ns(...i){let e=i.join(" ");e in Td||(Td[e]=!0,Ce(...i))}function Zp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var $p={[ul]:ul,[dl]:gl,[pl]:pl,[Tr]:ml,[fl]:fl,[gl]:dl,[xl]:xl,[ml]:Tr},fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wd=1234567,Sa=Math.PI/180,Us=180/Math.PI;function bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function wu(i,e){return(i%e+e)%e}function pg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function mg(i,e,t){return i!==e?(t-i)/(e-i):0}function Ta(i,e,t){return(1-t)*i+t*e}function gg(i,e,t,n){return Ta(i,e,1-Math.exp(-t*n))}function xg(i,e=1){return e-Math.abs(wu(i,e*2)-e)}function bg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function vg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _g(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yg(i,e){return i+Math.random()*(e-i)}function Mg(i){return i*(.5-Math.random())}function Sg(i){i!==void 0&&(wd=i);let e=wd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tg(i){return i*Sa}function wg(i){return i*Us}function Eg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ag(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Eu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Au(i,e){if(e.constructor===Float32Array)return i;let t=Sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ru(i,e){if(e.constructor===Float32Array)return i;let t=Sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var jr={DEG2RAD:Sa,RAD2DEG:Us,generateUUID:bi,clamp:Ye,euclideanModulo:wu,mapLinear:pg,inverseLerp:mg,lerp:Ta,damp:gg,pingpong:xg,smoothstep:bg,smootherstep:vg,randInt:_g,randFloat:yg,randFloatSpread:Mg,seededRandom:Sg,degToRad:Tg,radToDeg:wg,isPowerOfTwo:Eg,ceilPowerOfTwo:Ag,floorPowerOfTwo:Eu,setQuaternionFromProperEuler:Rg,normalize:Ru,denormalize:Au},Re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==g){let p=l*f+c*d+h*g+u*x;p<0&&(f=-f,d=-d,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),M=Math.sin(v);m=Math.sin(m*v)/M,o=Math.sin(o*v)/M,l=l*m+f*o,c=c*m+d*o,h=h*m+g*o,u=u*m+x*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+g*o,u=u*m+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ed.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fh.copy(this).projectOnVector(e),this.sub(fh)}reflect(e){return this.sub(fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fh=new I,Ed=new gt,He=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],v=s[1],M=s[4],y=s[7],_=s[2],S=s[5],b=s[8];return r[0]=a*x+o*v+l*_,r[3]=a*p+o*M+l*S,r[6]=a*m+o*y+l*b,r[1]=c*x+h*v+u*_,r[4]=c*p+h*M+u*S,r[7]=c*m+h*y+u*b,r[2]=f*x+d*v+g*_,r[5]=f*p+d*M+g*S,r[8]=f*m+d*y+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ns("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dh.makeScale(e,t)),this}rotate(e){return Ns("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dh.makeRotation(-e)),this}translate(e,t){return Ns("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dh=new He,Ad=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rd=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cg(){let i={enabled:!0,workingColorSpace:$t,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dt?wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$t]:{primaries:e,whitePoint:n,transfer:wa,toXYZ:Ad,fromXYZ:Rd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Ad,fromXYZ:Rd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}var Ke=Cg();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rr,bl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=Ar("canvas")),rr.width=e.width,rr.height=e.height;let s=rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pg=0,Cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ph(s[a].image)):r.push(ph(s[a]))}else r=ph(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var Ig=0,mh=new I,qt=class i extends fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,s=jn,r=Pt,a=En,o=Yn,l=In,c=i.DEFAULT_ANISOTROPY,h=Dt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=bi(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mh).x}get height(){return this.source.getSize(mh).y}get depth(){return this.source.getSize(mh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fn:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fn:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=fu;qt.DEFAULT_ANISOTROPY=1;var et=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(d+1)/2,_=(m+1)/2,S=(h+f)/4,b=(u+x)/4,T=(g+p)/4;return M>y&&M>_?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=b/n):y>_?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=T/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=b/r,s=T/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vl=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Cr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends vl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hs=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _l=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Fe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,x,p)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ar.setFromMatrixColumn(e,0).length(),r=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f+x*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f-x*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lg,e,Dg)}lookAt(e,t,n){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ss.crossVectors(n,Dn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ss.crossVectors(n,Dn)),ss.normalize(),Fo.crossVectors(Dn,ss),s[0]=ss.x,s[4]=Fo.x,s[8]=Dn.x,s[1]=ss.y,s[5]=Fo.y,s[9]=Dn.y,s[2]=ss.z,s[6]=Fo.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],M=n[7],y=n[11],_=n[15],S=s[0],b=s[4],T=s[8],P=s[12],R=s[1],C=s[5],N=s[9],B=s[13],L=s[2],W=s[6],k=s[10],H=s[14],G=s[3],O=s[7],z=s[11],Q=s[15];return r[0]=a*S+o*R+l*L+c*G,r[4]=a*b+o*C+l*W+c*O,r[8]=a*T+o*N+l*k+c*z,r[12]=a*P+o*B+l*H+c*Q,r[1]=h*S+u*R+f*L+d*G,r[5]=h*b+u*C+f*W+d*O,r[9]=h*T+u*N+f*k+d*z,r[13]=h*P+u*B+f*H+d*Q,r[2]=g*S+x*R+p*L+m*G,r[6]=g*b+x*C+p*W+m*O,r[10]=g*T+x*N+p*k+m*z,r[14]=g*P+x*B+p*H+m*Q,r[3]=v*S+M*R+y*L+_*G,r[7]=v*b+M*C+y*W+_*O,r[11]=v*T+M*N+y*k+_*z,r[15]=v*P+M*B+y*H+_*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],p=e[11],m=e[15],v=l*d-c*f,M=o*d-c*u,y=o*f-l*u,_=a*d-c*h,S=a*f-l*h,b=a*u-o*h;return t*(x*v-p*M+m*y)-n*(g*v-p*_+m*S)+s*(g*M-x*_+m*b)-r*(g*y-x*S+p*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],p=e[14],m=e[15],v=t*o-n*a,M=t*l-s*a,y=t*c-r*a,_=n*l-s*o,S=n*c-r*o,b=s*c-r*l,T=h*x-u*g,P=h*p-f*g,R=h*m-d*g,C=u*p-f*x,N=u*m-d*x,B=f*m-d*p,L=v*B-M*N+y*C+_*R-S*P+b*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/L;return e[0]=(o*B-l*N+c*C)*W,e[1]=(s*N-n*B-r*C)*W,e[2]=(x*b-p*S+m*_)*W,e[3]=(f*S-u*b-d*_)*W,e[4]=(l*R-a*B-c*P)*W,e[5]=(t*B-s*R+r*P)*W,e[6]=(p*y-g*b-m*M)*W,e[7]=(h*b-f*y+d*M)*W,e[8]=(a*N-o*R+c*T)*W,e[9]=(n*R-t*N-r*T)*W,e[10]=(g*S-x*y+m*v)*W,e[11]=(u*y-h*S-d*v)*W,e[12]=(o*P-a*C-l*T)*W,e[13]=(t*C-n*P+s*T)*W,e[14]=(x*M-g*_-p*v)*W,e[15]=(h*_-u*M+f*v)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,x=a*h,p=a*u,m=o*u,v=l*c,M=l*h,y=l*u,_=n.x,S=n.y,b=n.z;return s[0]=(1-(x+m))*_,s[1]=(d+y)*_,s[2]=(g-M)*_,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+m))*S,s[6]=(p+v)*S,s[7]=0,s[8]=(g+M)*b,s[9]=(p-v)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ar.set(s[0],s[1],s[2]).length(),o=ar.set(s[4],s[5],s[6]).length(),l=ar.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ei.copy(this);let c=1/a,h=1/o,u=1/l;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Kn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Kn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Er)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Kn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Kn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Er)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ar=new I,ei=new Fe,Lg=new I(0,0,0),Dg=new I(1,1,1),ss=new I,Fo=new I,Dn=new I,Cd=new Fe,Pd=new gt,on=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pd.setFromEuler(this),this.setFromQuaternion(Pd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ng=0,Id=new I,or=new gt,Ci=new Fe,Oo=new I,ua=new I,Fg=new I,Og=new gt,Ld=new I(1,0,0),Dd=new I(0,1,0),Nd=new I(0,0,1),Fd={type:"added"},Ug={type:"removed"},lr={type:"childadded",child:null},gh={type:"childremoved",child:null},wt=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new on,n=new gt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new He}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(Ld,e)}rotateY(e){return this.rotateOnAxis(Dd,e)}rotateZ(e){return this.rotateOnAxis(Nd,e)}translateOnAxis(e,t){return Id.copy(e).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ld,e)}translateY(e){return this.translateOnAxis(Dd,e)}translateZ(e){return this.translateOnAxis(Nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Oo.copy(e):Oo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(ua,Oo,this.up):Ci.lookAt(Oo,ua,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Ci),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fd),lr.child=e,this.dispatchEvent(lr),lr.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ug),gh.child=e,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fd),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,e,Fg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,Og,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};wt.DEFAULT_UP=new I(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ct=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},kg={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function xh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=wu(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=xh(a,r,e+1/3),this.g=xh(a,r,e),this.b=xh(a,r,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Qp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Ke.workingToColorSpace(pn.copy(this),e),Math.round(Ye(pn.r*255,0,255))*65536+Math.round(Ye(pn.g*255,0,255))*256+Math.round(Ye(pn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Vt){Ke.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(Uo);let n=Ta(rs.h,Uo.h,t),s=Ta(rs.s,Uo.s,t),r=Ta(rs.l,Uo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Oe;Oe.NAMES=Qp;var Aa=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ti=new I,Pi=new I,bh=new I,Ii=new I,cr=new I,hr=new I,Od=new I,vh=new I,_h=new I,yh=new I,Mh=new et,Sh=new et,Th=new et,Fi=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ti.subVectors(s,t),Pi.subVectors(n,t),bh.subVectors(e,t);let a=ti.dot(ti),o=ti.dot(Pi),l=ti.dot(bh),c=Pi.dot(Pi),h=Pi.dot(bh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Mh.setScalar(0),Sh.setScalar(0),Th.setScalar(0),Mh.fromBufferAttribute(e,t),Sh.fromBufferAttribute(e,n),Th.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Mh,r.x),a.addScaledVector(Sh,r.y),a.addScaledVector(Th,r.z),a}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),Pi.subVectors(e,t),ti.cross(Pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ti.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;cr.subVectors(s,n),hr.subVectors(r,n),vh.subVectors(e,n);let l=cr.dot(vh),c=hr.dot(vh);if(l<=0&&c<=0)return t.copy(n);_h.subVectors(e,s);let h=cr.dot(_h),u=hr.dot(_h);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(cr,a);yh.subVectors(e,r);let d=cr.dot(yh),g=hr.dot(yh);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(hr,o);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Od.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Od,o);let m=1/(p+x+f);return a=x*m,o=f*m,t.copy(n).addScaledVector(cr,a).addScaledVector(hr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qt=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ko.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ko.copy(n.boundingBox)),ko.applyMatrix4(e.matrixWorld),this.union(ko)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fa),Bo.subVectors(this.max,fa),ur.subVectors(e.a,fa),fr.subVectors(e.b,fa),dr.subVectors(e.c,fa),as.subVectors(fr,ur),os.subVectors(dr,fr),Ps.subVectors(ur,dr);let t=[0,-as.z,as.y,0,-os.z,os.y,0,-Ps.z,Ps.y,as.z,0,-as.x,os.z,0,-os.x,Ps.z,0,-Ps.x,-as.y,as.x,0,-os.y,os.x,0,-Ps.y,Ps.x,0];return!wh(t,ur,fr,dr,Bo)||(t=[1,0,0,0,1,0,0,0,1],!wh(t,ur,fr,dr,Bo))?!1:(zo.crossVectors(as,os),t=[zo.x,zo.y,zo.z],wh(t,ur,fr,dr,Bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new I,new I,new I,new I,new I,new I,new I,new I],ni=new I,ko=new Qt,ur=new I,fr=new I,dr=new I,as=new I,os=new I,Ps=new I,fa=new I,Bo=new I,zo=new I,Is=new I;function wh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Is.fromArray(i,r);let o=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=e.dot(Is),c=t.dot(Is),h=n.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var kt=new I,Ho=new Re,Bg=0,Bt=class extends fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Su,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=e!==void 0?Sc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ho.fromBufferAttribute(this,t),Ho.applyMatrix3(e),this.setXY(t,Ho.x,Ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Au(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ru(e,this.array)}};var Ra=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ca=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},zg=new Qt,da=new I,Eh=new I,Cn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;da.subVectors(e,this.center);let t=da.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(da,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(da.copy(e.center).add(Eh)),this.expandByPoint(da.copy(e.center).sub(Eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hg=0,Xn=new Fe,Ah=new wt,pr=new I,Nn=new Qt,pa=new Qt,Zt=new I,Mt=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fg(e)?Ca:Ra)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Ah.lookAt(e),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];pa.setFromBufferAttribute(o),this.morphTargetsRelative?(Zt.addVectors(Nn.min,pa.min),Nn.expandByPoint(Zt),Zt.addVectors(Nn.max,pa.max),Nn.expandByPoint(Zt)):(Nn.expandByPoint(pa.min),Nn.expandByPoint(pa.max))}Nn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Zt.fromBufferAttribute(o,c),l&&(pr.fromBufferAttribute(e,c),Zt.add(pr)),s=Math.max(s,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new I,l[P]=new I;let h=new I,u=new I,f=new I,d=new Re,g=new Re,x=new Re,p=new I,m=new I;function v(P,R,C){c[P]=c[R]=c[C]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,P),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,C),u.sub(h),f.sub(h),g.sub(d),x.sub(d);let N=1/(g.x*x.y-x.x*g.y);isFinite(N)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(N),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(N),o[P].add(p),o[R].add(p),o[C].add(p),l[P].add(m),l[R].add(m),l[C].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,R=M.length;P<R;++P){let C=M[P],N=C.start,B=C.count;for(let L=N,W=N+B;L<W;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new I,_=new I,S=new I,b=new I;function T(P){S.fromBufferAttribute(s,P),b.copy(S);let R=o[P];y.copy(R),y.sub(S.multiplyScalar(S.dot(R))).normalize(),_.crossVectors(b,R);let N=_.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,N)}for(let P=0,R=n.count;P<R;++P)c[P]&&T(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new Bt(f,h,u)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ks=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Su,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ud(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ud(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ud(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=bi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var yn=new I,us=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Sc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Au(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ru(e,this.data.array)}},Rh=new I,Gg=new I,Vg=new He,Rn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Rh.subVectors(n,t).cross(Gg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vg.getNormalMatrix(e),s=this.coplanarPoint(Rh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wg=0,Sn=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=Gr,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nu,this.blendDst=iu,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hl,this.stencilZFail=hl,this.stencilZPass=hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ki=class extends Sn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mr,ma=new I,gr=new I,xr=new I,br=new Re,ga=new Re,em=new Fe,Go=new I,xa=new I,Vo=new I,kd=new Re,Ch=new Re,Bd=new Re,fs=class extends wt{constructor(e=new ki){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ks(t,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new us(n,3,0,!1)),mr.setAttribute("uv",new us(n,2,3,!1))}this.geometry=mr,this.material=e,this.center=new Re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Be('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),em.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-xr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Wo(Go.set(-.5,-.5,0),xr,a,gr,s,r),Wo(xa.set(.5,-.5,0),xr,a,gr,s,r),Wo(Vo.set(.5,.5,0),xr,a,gr,s,r),kd.set(0,0),Ch.set(1,0),Bd.set(1,1);let o=e.ray.intersectTriangle(Go,xa,Vo,!1,ma);if(o===null&&(Wo(xa.set(-.5,.5,0),xr,a,gr,s,r),Ch.set(0,1),o=e.ray.intersectTriangle(Go,Vo,xa,!1,ma),o===null))return;let l=e.ray.origin.distanceTo(ma);l<e.near||l>e.far||t.push({distance:l,point:ma.clone(),uv:Fi.getInterpolation(ma,Go,xa,Vo,kd,Ch,Bd,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Wo(i,e,t,n,s,r){br.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ga.x=r*br.x-s*br.y,ga.y=s*br.x+r*br.y):ga.copy(br),i.copy(e),i.x+=ga.x,i.y+=ga.y,i.applyMatrix4(em)}var Di=new I,Ph=new I,qo=new I,Xo=new I,ds=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ph.copy(e).add(t).multiplyScalar(.5),qo.copy(t).sub(e).normalize(),Xo.copy(this.origin).sub(Ph);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qo),o=Xo.dot(this.direction),l=-Xo.dot(qo),c=Xo.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ph).addScaledVector(qo,f),d}intersectSphere(e,t){if(e.radius<0)return null;Di.subVectors(e.center,this.origin);let n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,x=t.y-a.y,p=t.z-a.z,m=n.x-a.x,v=n.y-a.y,M=n.z-a.z,y=Math.abs(l),_=Math.abs(c),S=Math.abs(h),b,T,P,R,C,N,B,L,W,k,H,G;if(y>=_&&y>=S?(P=l,N=u,W=g,G=m,l>=0?(b=c,T=h,R=f,C=d,B=x,L=p,k=v,H=M):(b=h,T=c,R=d,C=f,B=p,L=x,k=M,H=v)):_>=S?(P=c,N=f,W=x,G=v,c>=0?(b=h,T=l,R=d,C=u,B=p,L=g,k=M,H=m):(b=l,T=h,R=u,C=d,B=g,L=p,k=m,H=M)):(P=h,N=d,W=p,G=M,h>=0?(b=l,T=c,R=u,C=f,B=g,L=x,k=m,H=v):(b=c,T=l,R=f,C=u,B=x,L=g,k=v,H=m)),P===0)return null;let O=b/P,z=T/P,Q=1/P,te=R-O*N,ne=C-z*N,V=B-O*W,ie=L-z*W,xe=k-O*G,ye=H-z*G,ae=xe*ie-ye*V,ke=te*ye-ne*xe,bt=V*ne-ie*te;if(s){if(ae<0||ke<0||bt<0)return null}else if((ae<0||ke<0||bt<0)&&(ae>0||ke>0||bt>0))return null;let Le=ae+ke+bt;if(Le===0)return null;let ot=Q*(ae*N+ke*W+bt*G);return(Le>0?ot<0:ot>0)?null:this.at(ot/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mn=class extends Sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zd=new Fe,Ls=new ds,jo=new Cn,Hd=new I,Ko=new I,Yo=new I,Jo=new I,Ih=new I,Zo=new I,Gd=new I,$o=new I,lt=class extends wt{constructor(e=new Mt,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ih.fromBufferAttribute(u,e),a?Zo.addScaledVector(Ih,h):Zo.addScaledVector(Ih.sub(t),h))}t.add(Zo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(jo.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(jo,Hd)===null||Ls.origin.distanceToSquared(Hd)>(e.far-e.near)**2))&&(zd.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(zd),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=a[p.materialIndex],v=Math.max(p.start,d.start),M=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,_=M;y<_;y+=3){let S=o.getX(y),b=o.getX(y+1),T=o.getX(y+2);s=Qo(this,m,e,n,c,h,u,S,b,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let v=o.getX(p),M=o.getX(p+1),y=o.getX(p+2);s=Qo(this,a,e,n,c,h,u,v,M,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=a[p.materialIndex],v=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,_=M;y<_;y+=3){let S=y,b=y+1,T=y+2;s=Qo(this,m,e,n,c,h,u,S,b,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let v=p,M=p+1,y=p+2;s=Qo(this,a,e,n,c,h,u,v,M,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function qg(i,e,t,n,s,r,a,o){let l;if(e.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===gi,o),l===null)return null;$o.copy(o),$o.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo($o);return c<t.near||c>t.far?null:{distance:c,point:$o.clone(),object:i}}function Qo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ko),i.getVertexPosition(l,Yo),i.getVertexPosition(c,Jo);let h=qg(i,e,t,n,Ko,Yo,Jo,Gd);if(h){let u=new I;Fi.getBarycoord(Gd,Ko,Yo,Jo,u),s&&(h.uv=Fi.getInterpolatedAttribute(s,o,l,c,u,new Re)),r&&(h.uv1=Fi.getInterpolatedAttribute(r,o,l,c,u,new Re)),a&&(h.normal=Fi.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new I,materialIndex:0};Fi.getNormal(Ko,Yo,Jo,f.normal),h.face=f,h.barycoord=u}return h}var ba=new et,Vd=new et,Wd=new et,Xg=new et,qd=new Fe,el=new I,Lh=new Cn,Xd=new Fe,Dh=new ds,Pa=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zh,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,el),this.boundingBox.expandByPoint(el)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,el),this.boundingSphere.expandByPoint(el)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lh.copy(this.boundingSphere),Lh.applyMatrix4(s),e.ray.intersectsSphere(Lh)!==!1&&(Xd.copy(s).invert(),Dh.copy(e.ray).applyMatrix4(Xd),!(this.boundingBox!==null&&Dh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Dh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new et,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ce("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Vd.fromBufferAttribute(s.attributes.skinIndex,e),Wd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ba.copy(t),t.set(0,0,0,0)):(ba.set(t.x,t.y,t.z,1),t.set(0,0,0)),ba.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Wd.getComponent(r);if(a!==0){let o=Vd.getComponent(r);qd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Xg.copy(ba).applyMatrix4(qd),a)}}return t.isVector4&&(t.w=ba.w),t.applyMatrix4(this.bindMatrixInverse)}},Lr=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ps=class extends qt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Lt,h=Lt,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jd=new Fe,jg=new Fe,Ia=class i{constructor(e=[],t=[]){this.uuid=bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ce("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:jg;jd.multiplyMatrices(o,t[r]),jd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ps(t,e,e,Yn,On);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ce("Skeleton: No bone found with UUID:",r),a=new Lr),this.bones.push(a),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Bi=class extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},vr=new Fe,Kd=new Fe,tl=[],Yd=new Qt,Kg=new Fe,va=new lt,_a=new Cn,La=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vr),Yd.copy(e.boundingBox).applyMatrix4(vr),this.boundingBox.union(Yd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vr),_a.copy(e.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(_a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(n),e.ray.intersectsSphere(_a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),Kd.multiplyMatrices(n,vr),va.matrixWorld=Kd,va.raycast(e,tl);for(let a=0,o=tl.length;a<o;a++){let l=tl[a];l.instanceId=r,l.object=this,t.push(l)}tl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ps(new Float32Array(s*this.count),s,this.count,Gl,On));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ds=new Cn,Yg=new Re(.5,.5),nl=new I,ms=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],M=r[13],y=r[14],_=r[15];if(s[0].setComponents(c-a,d-h,m-g,_-v).normalize(),s[1].setComponents(c+a,d+h,m+g,_+v).normalize(),s[2].setComponents(c+o,d+u,m+x,_+M).normalize(),s[3].setComponents(c-o,d-u,m-x,_-M).normalize(),n)s[4].setComponents(l,f,p,y).normalize(),s[5].setComponents(c-l,d-f,m-p,_-y).normalize();else if(s[4].setComponents(c-l,d-f,m-p,_-y).normalize(),t===Kn)s[5].setComponents(c+l,d+f,m+p,_+y).normalize();else if(t===Er)s[5].setComponents(l,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);let t=Yg.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(nl.x=s.normal.x>0?e.max.x:e.min.x,nl.y=s.normal.y>0?e.max.y:e.min.y,nl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jd=new Fe,yl=class i{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Jd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ms),n[s].setFromProjectionMatrix(Jd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ms),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Dr=class extends Sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ml=new I,Sl=new I,Zd=new Fe,ya=new ds,il=new Cn,Nh=new I,$d=new I,Bs=class extends wt{constructor(e=new Mt,t=new Dr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ml.fromBufferAttribute(t,s-1),Sl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ml.distanceTo(Sl);e.setAttribute("lineDistance",new rt(n,1))}else Ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(s),il.radius+=r,e.ray.intersectsSphere(il)===!1)return;Zd.copy(s).invert(),ya.copy(e.ray).applyMatrix4(Zd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=d,p=g-1;x<p;x+=c){let m=h.getX(x),v=h.getX(x+1),M=sl(this,e,ya,l,m,v,x);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(d),m=sl(this,e,ya,l,x,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=d,p=g-1;x<p;x+=c){let m=sl(this,e,ya,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=sl(this,e,ya,l,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function sl(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ml.fromBufferAttribute(o,s),Sl.fromBufferAttribute(o,r),t.distanceSqToSegment(Ml,Sl,Nh,$d)>n)return;Nh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Nh);if(!(c<e.near||c>e.far))return{distance:c,point:$d.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Qd=new I,ep=new I,Da=class extends Bs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Qd.fromBufferAttribute(t,s),ep.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qd.distanceTo(ep);e.setAttribute("lineDistance",new rt(n,1))}else Ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Na=class extends Bs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Nr=class extends Sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tp=new Fe,qh=new ds,rl=new Cn,al=new I,di=class extends wt{constructor(e=new Mt,t=new Nr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(s),rl.radius+=r,e.ray.intersectsSphere(rl)===!1)return;tp.copy(s).invert(),qh.copy(e.ray).applyMatrix4(tp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,x=d;g<x;g++){let p=c.getX(g);al.fromBufferAttribute(u,p),np(al,p,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,x=d;g<x;g++)al.fromBufferAttribute(u,g),np(al,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function np(i,e,t,n,s,r,a){let o=qh.distanceSqToPoint(i);if(o<t){let l=new I;qh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Fa=class extends qt{constructor(e=[],t=qs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gn=class extends qt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends qt{constructor(e,t,n=ii,s,r,a,o=Lt,l=Lt,c,h=Ui,u=1){if(h!==Ui&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Oa=class extends zi{constructor(e,t=ii,n=qs,s,r,a=Lt,o=Lt,l,c=Ui){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ua=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fr=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function g(x,p,m,v,M,y,_,S,b,T,P){let R=y/b,C=_/T,N=y/2,B=_/2,L=S/2,W=b+1,k=T+1,H=0,G=0,O=new I;for(let z=0;z<k;z++){let Q=z*C-B;for(let te=0;te<W;te++){let ne=te*R-N;O[x]=ne*v,O[p]=Q*M,O[m]=L,c.push(O.x,O.y,O.z),O[x]=0,O[p]=0,O[m]=S>0?1:-1,h.push(O.x,O.y,O.z),u.push(te/b),u.push(1-z/T),H+=1}}for(let z=0;z<T;z++)for(let Q=0;Q<b;Q++){let te=f+Q+W*z,ne=f+Q+W*(z+1),V=f+(Q+1)+W*(z+1),ie=f+(Q+1)+W*z;l.push(te,ne,ie),l.push(ne,V,ie),G+=6}o.addGroup(d,G,P),d+=G,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Or=class i extends Mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,h=new Re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(o,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Tl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ce("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Re:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new Fe;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ye(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ye(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Cu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ip=new I,sp=new I,Fh=new Cu,Oh=new Cu,Uh=new Cu,ka=class extends Tl{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(sp.subVectors(s[0],s[1]).add(s[0]),c=sp);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ip.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ip),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Fh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,p),Oh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,p),Uh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Fh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Oh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Uh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Fh.calc(l),Oh.calc(l),Uh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Tn=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let v=m*f-a;for(let M=0;M<c;M++){let y=M*u-r;g.push(y,-v,0),x.push(0,0,1),p.push(M/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let M=v+c*m,y=v+c*(m+1),_=v+1+c*(m+1),S=v+1+c*m;d.push(M,y,S),d.push(y,_,S)}this.setIndex(d),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ba=class i extends Mt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new I,g=new Re;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let m=r+p/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let m=0;m<n;m++){let v=m+p,M=v,y=v+n+1,_=v+n+2,S=v+1;o.push(M,y,S),o.push(y,_,S)}}this.setIndex(o),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var za=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,f=new I,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let v=[],M=m/n,y=a+M*o,_=e*Math.cos(y),S=Math.sqrt(e*e-_*_),b=0;m===0&&a===0?b=.5/t:m===n&&l===Math.PI&&(b=-.5/t);for(let T=0;T<=t;T++){let P=T/t,R=s+P*r;u.x=-S*Math.cos(R),u.y=_,u.z=S*Math.sin(R),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(P+b,1-M),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let M=h[m][v+1],y=h[m][v],_=h[m+1][v],S=h[m+1][v+1];(m!==0||a>0)&&d.push(M,y,S),(m!==n-1||l<Math.PI)&&d.push(y,_,S)}this.setIndex(d),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ks(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(rp(s))s.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(rp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function xn(i){let e={};for(let t=0;t<i.length;t++){let n=Ks(i[t]);for(let s in n)e[s]=n[s]}return e}function rp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var tm={clone:Ks,merge:xn},Zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nt=class extends Sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zg,this.fragmentShader=$g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=Jg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new et().fromArray(s.value);break;case"m3":this.uniforms[n].value=new He().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wl=class extends nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zs=class extends Sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wn=class extends zs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var El=class extends Sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Al=class extends Sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ma(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Qg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ap(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function e1(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var pi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rl=class extends pi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gh,endingEnd:Gh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vh:r=e,o=2*t-n;break;case Wh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vh:a=e,l=2*n-t;break;case Wh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,v=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-d)*p+(1.5+d)*x+.5*g,y=d*p-d*x;for(let _=0;_!==o;++_)r[_]=m*a[h+_]+v*a[c+_]+M*a[l+_]+y*a[u+_];return r}},Cl=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Pl=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Il=class extends pi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),x=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*g;return r}let f=o*2,d=e-1;for(let g=0;g!==o;++g){let x=a[c+g],p=a[l+g],m=d*f+g*2,v=u[m],M=u[m+1],y=e*f+g*2,_=h[y],S=h[y+1],b=n1(n,t,v,_,s);r[g]=nm(b,x,M,S,p)}return r}};function nm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function t1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function n1(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=nm(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=t1(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cs(t,this.TimeBufferType),this.values=cs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cs(e.times,Array),values:cs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ma(e.settings)&&(n.settings={inTangents:cs(e.settings.inTangents,Array),outTangents:cs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Il(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fs:t=this.InterpolantFactoryMethodDiscrete;break;case Os:t=this.InterpolantFactoryMethodLinear;break;case cl:t=this.InterpolantFactoryMethodSmooth;break;case Hh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return Os;case this.InterpolantFactoryMethodSmooth:return cl;case this.InterpolantFactoryMethodBezier:return Hh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ma(this.settings)&&(op(this.settings.inTangents,e),op(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ma(this.settings)&&(lp(this.settings.inTangents,e),lp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Be("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&dg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Be("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function op(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function lp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Os;var Hi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Fs;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="color";var Gi=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Gi.prototype.ValueTypeName="number";var Ll=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)gt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vi=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}};Vi.prototype.ValueTypeName="quaternion";Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Fs;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};gs.prototype.ValueTypeName="vector";var Ga=class{constructor(e="",t=-1,n=[],s=zp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=bi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(s1(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Pn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Qg(l);l=ap(l,1,h),c=ap(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Gi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function i1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gi;case"vector":case"vector2":case"vector3":case"vector4":return gs;case"color":return Ha;case"quaternion":return Vi;case"bool":case"boolean":return Hi;case"string":return Wi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function s1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=i1(i.type);if(i.times===void 0){let n=[],s=[];e1(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ma(i.settings)&&(t.settings={inTangents:cs(i.settings.inTangents,Float32Array),outTangents:cs(i.settings.outTangents,Float32Array)}),t}var ui={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(cp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!cp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function cp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Dl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},im=new Dl,mi=class{constructor(e){this.manager=e!==void 0?e:im,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ni={},Xh=class extends Error{constructor(e,t){super(e),this.response=t}},Ur=class extends mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ui.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ni[e]!==void 0){Ni[e].push({onLoad:t,onProgress:n,onError:s});return}Ni[e]=[],Ni[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ce("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ni[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,p=new ReadableStream({start(m){v();function v(){u.read().then(({done:M,value:y})=>{if(M)m.close();else{x+=y.byteLength;let _=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let S=0,b=h.length;S<b;S++){let T=h[S];T.onProgress&&T.onProgress(_)}m.enqueue(y),v()}},M=>{m.error(M)})}}});return new Response(p)}else throw new Xh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{ui.add(`file:${e}`,c);let h=Ni[e];delete Ni[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Ni[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ni[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _r=new WeakMap,Nl=class extends mi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ui.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=_r.get(a);u===void 0&&(u=[],_r.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Ar("img");function l(){h(),t&&t(this);let u=_r.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}_r.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),ui.remove(`image:${e}`);let f=_r.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}_r.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ui.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var xs=class extends mi{constructor(e){super(e)}load(e,t,n,s){let r=new qt,a=new Nl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},kr=class extends wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var kh=new Fe,hp=new I,up=new I,Br=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hp.setFromMatrixPosition(e.matrixWorld),t.position.copy(hp),up.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(up),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){kh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(kh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Er||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ol=new I,ll=new gt,hi=new I,Va=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ol,ll,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,ll,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ol,ll,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,ll,hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ls=new I,fp=new Re,dp=new Re,Wt=class extends Va{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,fp,dp),t.subVectors(dp,fp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jh=class extends Br{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Us*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Wa=class extends kr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new jh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Kh=class extends Br{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0}},qa=class extends kr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Hs=class extends Va{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yh=class extends Br{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xa=class extends kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Yh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var qi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Bh=new WeakMap,ja=class extends mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ce("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ce("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ui.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Bh.has(a)===!0?(s&&s(Bh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ui.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Bh.set(l,c),ui.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ui.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var yr=-90,Mr=1,zr=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(yr,Mr,e,t);s.layers=this.layers,this.add(s);let r=new Wt(yr,Mr,e,t);r.layers=this.layers,this.add(r);let a=new Wt(yr,Mr,e,t);a.layers=this.layers,this.add(a);let o=new Wt(yr,Mr,e,t);o.layers=this.layers,this.add(o);let l=new Wt(yr,Mr,e,t);l.layers=this.layers,this.add(l);let c=new Wt(yr,Mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fl=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Iu="\\[\\]\\.:\\/",r1=new RegExp("["+Iu+"]","g"),Lu="[^"+Iu+"]",a1="[^"+Iu.replace("\\.","")+"]",o1=/((?:WC+[\/:])*)/.source.replace("WC",Lu),l1=/(WCOD+)?/.source.replace("WCOD",a1),c1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),h1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),u1=new RegExp("^"+o1+l1+c1+h1+"$"),f1=["material","materials","bones","map"],Jh=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(r1,"")}static parseTrackName(e){let t=u1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);f1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Jh;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eM=new Float32Array(1);var pp=new Fe,Ka=class{constructor(e,t,n=0,s=1/0){this.ray=new ds(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Be("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return pp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pp),this}intersectObject(e,t=!0,n=[]){return Zh(e,this,n,t),n.sort(mp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Zh(e[s],this,n,t);return n.sort(mp),n}};function mp(i,e){return i.distance-e.distance}function Zh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Zh(r[a],e,t,!0)}}var $h=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Du(i,e,t,n){let s=d1(n);switch(t){case xu:return i*e;case Gl:return i*e/s.components*s.byteLength;case Vl:return i*e/s.components*s.byteLength;case bs:return i*e*2/s.components*s.byteLength;case Wl:return i*e*2/s.components*s.byteLength;case bu:return i*e*3/s.components*s.byteLength;case Yn:return i*e*4/s.components*s.byteLength;case ql:return i*e*4/s.components*s.byteLength;case Ja:case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $a:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jl:case Yl:return Math.max(i,16)*Math.max(e,8)/4;case Xl:case Kl:return Math.max(i,8)*Math.max(e,8)/2;case Jl:case Zl:case Ql:case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $l:case eo:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case gc:case xc:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vc:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*8;case to:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function d1(i){switch(i){case In:case du:return{byteLength:1,components:1};case qr:case pu:case si:return{byteLength:2,components:1};case zl:case Hl:return{byteLength:2,components:4};case ii:case Bl:case On:return{byteLength:4,components:1};case mu:case gu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function wm(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function m1(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var g1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x1=`#ifdef USE_ALPHAHASH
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
#endif`,b1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M1=`#ifdef USE_AOMAP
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
#endif`,S1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T1=`#ifdef USE_BATCHING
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
#endif`,w1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C1=`#ifdef USE_IRIDESCENCE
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
#endif`,P1=`#ifdef USE_BUMPMAP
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
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,k1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,B1=`#define PI 3.141592653589793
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
} // validated`,z1=`vec3 transformedNormal = objectNormal;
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
#endif`,H1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q1="gl_FragColor = linearToOutputTexel( gl_FragColor );",X1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y1=`#ifdef USE_ENVMAP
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
#endif`,J1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z1=`#ifdef USE_ENVMAP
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
#endif`,$1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nx=`#ifdef USE_GRADIENTMAP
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
}`,ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ax=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ox=`#ifdef USE_ENVMAP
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
#endif`,lx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fx=`PhysicalMaterial material;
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
#endif`,dx=`uniform sampler2D dfgLUT;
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
}`,px=`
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
#endif`,mx=`#if defined( RE_IndirectDiffuse )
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
#endif`,gx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wx=`#if defined( USE_POINTS_UV )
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
#endif`,Ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ix=`#ifdef USE_MORPHTARGETS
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
#endif`,Lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ux=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kx=`#ifdef USE_NORMALMAP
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
#endif`,Bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eb=`float getShadowMask() {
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
}`,tb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nb=`#ifdef USE_SKINNING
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
#endif`,ib=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sb=`#ifdef USE_SKINNING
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
#endif`,rb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ab=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ob=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cb=`#ifdef USE_TRANSMISSION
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
#endif`,hb=`#ifdef USE_TRANSMISSION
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
#endif`,ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gb=`uniform sampler2D t2D;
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
}`,xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bb=`uniform float backgroundBlurriness;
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
}`,vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_b=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yb=`#include <common>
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
}`,Mb=`#if DEPTH_PACKING == 3200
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
}`,Sb=`#define DISTANCE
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
}`,Tb=`#define DISTANCE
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
}`,wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ab=`uniform float scale;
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
}`,Rb=`uniform vec3 diffuse;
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
}`,Cb=`#include <common>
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
}`,Pb=`uniform vec3 diffuse;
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
}`,Ib=`#define LAMBERT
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
}`,Lb=`#define LAMBERT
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
}`,Db=`#define MATCAP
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
}`,Nb=`#define MATCAP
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
}`,Fb=`#define NORMAL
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
}`,Ob=`#define NORMAL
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
}`,Ub=`#define PHONG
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
}`,kb=`#define PHONG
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
}`,Bb=`#define STANDARD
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
}`,zb=`#define STANDARD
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
}`,Hb=`#define TOON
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
}`,Gb=`#define TOON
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
}`,Vb=`uniform float size;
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
}`,Wb=`uniform vec3 diffuse;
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
}`,qb=`#include <common>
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
}`,Xb=`uniform vec3 color;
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
}`,jb=`uniform float rotation;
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
}`,Kb=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:g1,alphahash_pars_fragment:x1,alphamap_fragment:b1,alphamap_pars_fragment:v1,alphatest_fragment:_1,alphatest_pars_fragment:y1,aomap_fragment:M1,aomap_pars_fragment:S1,batching_pars_vertex:T1,batching_vertex:w1,begin_vertex:E1,beginnormal_vertex:A1,bsdfs:R1,iridescence_fragment:C1,bumpmap_pars_fragment:P1,clipping_planes_fragment:I1,clipping_planes_pars_fragment:L1,clipping_planes_pars_vertex:D1,clipping_planes_vertex:N1,color_fragment:F1,color_pars_fragment:O1,color_pars_vertex:U1,color_vertex:k1,common:B1,defaultnormal_vertex:z1,displacementmap_pars_vertex:H1,displacementmap_vertex:G1,emissivemap_fragment:V1,emissivemap_pars_fragment:W1,colorspace_fragment:q1,colorspace_pars_fragment:X1,envmap_fragment:j1,envmap_common_pars_fragment:K1,envmap_pars_fragment:Y1,envmap_pars_vertex:J1,envmap_physical_pars_fragment:ox,envmap_vertex:Z1,fog_vertex:$1,fog_pars_vertex:Q1,fog_fragment:ex,fog_pars_fragment:tx,gradientmap_pars_fragment:nx,lightmap_pars_fragment:ix,lights_lambert_fragment:sx,lights_lambert_pars_fragment:rx,lights_pars_begin:ax,lights_toon_fragment:lx,lights_toon_pars_fragment:cx,lights_phong_fragment:hx,lights_phong_pars_fragment:ux,lights_physical_fragment:fx,lights_physical_pars_fragment:dx,lights_fragment_begin:px,lights_fragment_maps:mx,lights_fragment_end:gx,lightprobes_pars_fragment:xx,logdepthbuf_fragment:bx,logdepthbuf_pars_fragment:vx,logdepthbuf_pars_vertex:_x,logdepthbuf_vertex:yx,map_fragment:Mx,map_pars_fragment:Sx,map_particle_fragment:Tx,map_particle_pars_fragment:wx,metalnessmap_fragment:Ex,metalnessmap_pars_fragment:Ax,morphinstance_vertex:Rx,morphcolor_vertex:Cx,morphnormal_vertex:Px,morphtarget_pars_vertex:Ix,morphtarget_vertex:Lx,normal_fragment_begin:Dx,normal_fragment_maps:Nx,normal_pars_fragment:Fx,normal_pars_vertex:Ox,normal_vertex:Ux,normalmap_pars_fragment:kx,clearcoat_normal_fragment_begin:Bx,clearcoat_normal_fragment_maps:zx,clearcoat_pars_fragment:Hx,iridescence_pars_fragment:Gx,opaque_fragment:Vx,packing:Wx,premultiplied_alpha_fragment:qx,project_vertex:Xx,dithering_fragment:jx,dithering_pars_fragment:Kx,roughnessmap_fragment:Yx,roughnessmap_pars_fragment:Jx,shadowmap_pars_fragment:Zx,shadowmap_pars_vertex:$x,shadowmap_vertex:Qx,shadowmask_pars_fragment:eb,skinbase_vertex:tb,skinning_pars_vertex:nb,skinning_vertex:ib,skinnormal_vertex:sb,specularmap_fragment:rb,specularmap_pars_fragment:ab,tonemapping_fragment:ob,tonemapping_pars_fragment:lb,transmission_fragment:cb,transmission_pars_fragment:hb,uv_pars_fragment:ub,uv_pars_vertex:fb,uv_vertex:db,worldpos_vertex:pb,background_vert:mb,background_frag:gb,backgroundCube_vert:xb,backgroundCube_frag:bb,cube_vert:vb,cube_frag:_b,depth_vert:yb,depth_frag:Mb,distance_vert:Sb,distance_frag:Tb,equirect_vert:wb,equirect_frag:Eb,linedashed_vert:Ab,linedashed_frag:Rb,meshbasic_vert:Cb,meshbasic_frag:Pb,meshlambert_vert:Ib,meshlambert_frag:Lb,meshmatcap_vert:Db,meshmatcap_frag:Nb,meshnormal_vert:Fb,meshnormal_frag:Ob,meshphong_vert:Ub,meshphong_frag:kb,meshphysical_vert:Bb,meshphysical_frag:zb,meshtoon_vert:Hb,meshtoon_frag:Gb,points_vert:Vb,points_frag:Wb,shadow_vert:qb,shadow_frag:Xb,sprite_vert:jb,sprite_frag:Kb},ve={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},_i={basic:{uniforms:xn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:xn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:xn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:xn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:xn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Oe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:xn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:xn([ve.points,ve.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:xn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:xn([ve.common,ve.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:xn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:xn([ve.sprite,ve.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:xn([ve.common,ve.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:xn([ve.lights,ve.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};_i.physical={uniforms:xn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Tc={r:0,b:0,g:0},Yb=new Fe,Em=new He;Em.set(-1,0,0,0,1,0,0,0,1);function Jb(i,e,t,n,s,r){let a=new Oe(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let y=v.backgroundBlurriness>0;M=e.get(M,y)}return M}function g(v){let M=!1,y=d(v);y===null?p(a,o):y&&y.isColor&&(p(y,1),M=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,M){let y=d(M);y&&y.isCubeTexture?(c===void 0&&(c=new lt(new Fr(1,1,1),new nt({name:"BackgroundCubeMaterial",uniforms:Ks(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yb.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Em),c.material.toneMapped=Ke.getTransfer(y.colorSpace)!==dt,(h!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new lt(new Tn(2,2),new nt({name:"BackgroundMaterial",uniforms:Ks(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(y.colorSpace)!==dt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,M){v.getRGB(Tc,Pu(i)),t.buffers.color.setClear(Tc.r,Tc.g,Tc.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:g,addToRenderList:x,dispose:m}}function Zb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(C,N,B,L,W){let k=!1,H=u(C,L,B,N);r!==H&&(r=H,c(r.object)),k=d(C,L,B,W),k&&g(C,L,B,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(C,N,B,L),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,N,B,L){let W=L.wireframe===!0,k=n[N.id];k===void 0&&(k={},n[N.id]=k);let H=C.isInstancedMesh===!0?C.id:0,G=k[H];G===void 0&&(G={},k[H]=G);let O=G[B.id];O===void 0&&(O={},G[B.id]=O);let z=O[W];return z===void 0&&(z=f(l()),O[W]=z),z}function f(C){let N=[],B=[],L=[];for(let W=0;W<t;W++)N[W]=0,B[W]=0,L[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:L,object:C,attributes:{},index:null}}function d(C,N,B,L){let W=r.attributes,k=N.attributes,H=0,G=B.getAttributes();for(let O in G)if(G[O].location>=0){let Q=W[O],te=k[O];if(te===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(te=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(te=C.instanceColor)),Q===void 0||Q.attribute!==te||te&&Q.data!==te.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function g(C,N,B,L){let W={},k=N.attributes,H=0,G=B.getAttributes();for(let O in G)if(G[O].location>=0){let Q=k[O];Q===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor));let te={};te.attribute=Q,Q&&Q.data&&(te.data=Q.data),W[O]=te,H++}r.attributes=W,r.attributesNum=H,r.index=L}function x(){let C=r.newAttributes;for(let N=0,B=C.length;N<B;N++)C[N]=0}function p(C){m(C,0)}function m(C,N){let B=r.newAttributes,L=r.enabledAttributes,W=r.attributeDivisors;B[C]=1,L[C]===0&&(i.enableVertexAttribArray(C),L[C]=1),W[C]!==N&&(i.vertexAttribDivisor(C,N),W[C]=N)}function v(){let C=r.newAttributes,N=r.enabledAttributes;for(let B=0,L=N.length;B<L;B++)N[B]!==C[B]&&(i.disableVertexAttribArray(B),N[B]=0)}function M(C,N,B,L,W,k,H){H===!0?i.vertexAttribIPointer(C,N,B,W,k):i.vertexAttribPointer(C,N,B,L,W,k)}function y(C,N,B,L){x();let W=L.attributes,k=B.getAttributes(),H=N.defaultAttributeValues;for(let G in k){let O=k[G];if(O.location>=0){let z=W[G];if(z===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(z=C.instanceColor)),z!==void 0){let Q=z.normalized,te=z.itemSize,ne=e.get(z);if(ne===void 0)continue;let V=ne.buffer,ie=ne.type,xe=ne.bytesPerElement,ye=ie===i.INT||ie===i.UNSIGNED_INT||z.gpuType===Bl;if(z.isInterleavedBufferAttribute){let ae=z.data,ke=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,bt=z.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Le=0;Le<O.locationSize;Le++)m(O.location+Le,ae.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Le=0;Le<O.locationSize;Le++)p(O.location+Le);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Le=0;Le<O.locationSize;Le++)M(O.location+Le,te/O.locationSize,ie,Q,ke*xe,(bt+te/O.locationSize*Le)*xe,ye)}else{if(z.isInstancedBufferAttribute){for(let ae=0;ae<O.locationSize;ae++)m(O.location+ae,z.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ae=0;ae<O.locationSize;ae++)p(O.location+ae);i.bindBuffer(i.ARRAY_BUFFER,V);for(let ae=0;ae<O.locationSize;ae++)M(O.location+ae,te/O.locationSize,ie,Q,te*xe,te/O.locationSize*ae*xe,ye)}}else if(H!==void 0){let Q=H[G];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(O.location,Q);break;case 3:i.vertexAttrib3fv(O.location,Q);break;case 4:i.vertexAttrib4fv(O.location,Q);break;default:i.vertexAttrib1fv(O.location,Q)}}}}v()}function _(){P();for(let C in n){let N=n[C];for(let B in N){let L=N[B];for(let W in L){let k=L[W];for(let H in k)h(k[H].object),delete k[H];delete L[W]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let N=n[C.id];for(let B in N){let L=N[B];for(let W in L){let k=L[W];for(let H in k)h(k[H].object),delete k[H];delete L[W]}}delete n[C.id]}function b(C){for(let N in n){let B=n[N];for(let L in B){let W=B[L];if(W[C.id]===void 0)continue;let k=W[C.id];for(let H in k)h(k[H].object),delete k[H];delete W[C.id]}}}function T(C){for(let N in n){let B=n[N],L=C.isInstancedMesh===!0?C.id:0,W=B[L];if(W!==void 0){for(let k in W){let H=W[k];for(let G in H)h(H[G].object),delete H[G];delete W[k]}delete B[L],Object.keys(B).length===0&&delete n[N]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:_,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function $b(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Yn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let T=b===si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==In&&b!==On&&!T&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:_,samples:S}}function ev(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Rn,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,M=v*4,y=m.clippingState||null;l.value=y,y=h(g,f,M,d);for(let _=0;_!==M;++_)y[_]=t[_];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,y=d;M!==x;++M,y+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var ro=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fr(5,5,5),r=new nt({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Gs});r.uniforms.tEquirect.value=t;let a=new lt(s,r),o=t.minFilter;return t.minFilter===En&&(t.minFilter=Pt),new zr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},sm=256,tv=3,nv=20,Am=256,Rm=16,iv=3,sv=new I,rv=new Oe,Ec=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zr(1,10,null),this._boxMesh=new lt(new Fr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=sv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(rv));let p=new zr(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=om(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=am(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sm,Eu(e))}_fromTexture(e,t){e.mapping===qs||e.mapping===Vr?this._setSize(e.image.length===0?sm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rm(e,!1,!1),n=Math.log2(e)-tv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===qs||e.mapping===Vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=om()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=am()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=av(),this._integrationMaterial=ov());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Rm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-iv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Am*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function rm(i,e,t){return new ro(i,{minFilter:En,generateMipmaps:e,type:si,colorSpace:$t,depthBuffer:t})}function ao(i,e,t){return new nt({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:ln,blending:Gs,depthTest:!1,depthWrite:!1})}function av(){return ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Am}u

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
	`)}function ov(){return ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rm}},`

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
	`)}function lv(){return ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nv}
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
	`)}function am(){return ao("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function om(){return ao("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ol||d===Ul)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new ro(g.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Ol||d===Ul,x=d===qs||d===Vr;if(g||x){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Ec(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return g&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Ec(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===Ol?f.mapping=qs:d===Ul&&(f.mapping=Vr),f}function l(f){let d=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function hv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ns("WebGLRenderer: "+n+" extension not supported."),s}}}function uv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function u(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=x!==null?x.array.length:p.array.length/3-1,M=p.count>=65535?Ca:Ra,y=new M(Math.ceil(v/3)*6,1),_=y.array;if(x!==null){let b=x.array;m=x.version;for(let T=0,P=0;T<v;T+=3){let R=b[T+0],C=b[T+1],N=b[T+2];_[P++]=R,_[P++]=C,_[P++]=C,_[P++]=N,_[P++]=N,_[P++]=R}}else{m=p.version;for(let b=0,T=0;b<v;b+=3){let P=b+0,R=b+1,C=b+2;_[T++]=P,_[T++]=R,_[T++]=R,_[T++]=C,_[T++]=C,_[T++]=P}}y.version=m;let S=r.get(g);S&&e.remove(S),r.set(g,y)}function f(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function fv(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function dv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function pv(i,e,t){let n=new WeakMap,s=new et;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let P=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,_=1;y>e.maxTextureSize&&(_=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*_*4*u),b=new hs(S,y,_,u);b.type=On,b.needsUpdate=!0;let T=M*4;for(let R=0;R<u;R++){let C=p[R],N=m[R],B=v[R],L=y*_*4*R;for(let W=0;W<C.count;W++){let k=W*T;d===!0&&(s.fromBufferAttribute(C,W),S[L+k+0]=s.x,S[L+k+1]=s.y,S[L+k+2]=s.z,S[L+k+3]=0),g===!0&&(s.fromBufferAttribute(N,W),S[L+k+4]=s.x,S[L+k+5]=s.y,S[L+k+6]=s.z,S[L+k+7]=0),x===!0&&(s.fromBufferAttribute(B,W),S[L+k+8]=s.x,S[L+k+9]=s.y,S[L+k+10]=s.z,S[L+k+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:b,size:new Re(y,_)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function mv(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var gv={[ru]:"LINEAR_TONE_MAPPING",[au]:"REINHARD_TONE_MAPPING",[ou]:"CINEON_TONE_MAPPING",[lu]:"ACES_FILMIC_TONE_MAPPING",[hu]:"AGX_TONE_MAPPING",[uu]:"NEUTRAL_TONE_MAPPING",[cu]:"CUSTOM_TONE_MAPPING"};function xv(i,e,t,n,s,r){let a=new Mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Mt;h.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rt([0,2,0,0,2,0],2));let u=new wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new lt(h,u),d=new Hs(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,v=null,M=[],y=!1;this.setSize=function(_,S){a.setSize(_,S),o!==null&&o.setSize(_,S),l!==null&&l.setSize(_,S);for(let b=0;b<M.length;b++){let T=M[b];T.setSize&&T.setSize(_,S)}},this.setEffects=function(_){M=_,y=M.length>0&&M[0].isRenderPass===!0;let S=a.width,b=a.height;M.length>0&&o===null&&(o=new Mn(S,b,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(S,b,{type:si,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&M.some(P=>P.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new zi(S,b),r===!0&&(c.format=Xi,c.type=js)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let P=0;P<M.length;P++){let R=M[P];R.setSize&&R.setSize(S,b),T&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(_,S){if(p||_.toneMapping===xi&&M.length===0)return!1;if(v=S,S!==null){let b=S.width,T=S.height;(a.width!==b||a.height!==T)&&this.setSize(b,T)}return y===!1&&_.setRenderTarget(a),m=_.toneMapping,_.toneMapping=xi,!0},this.hasRenderPass=function(){return y},this.end=function(_,S){_.toneMapping=m,p=!0;let b=a,T=o;for(let P=0;P<M.length;P++){let R=M[P];R.enabled!==!1&&(R.render(_,T,b,S),R.needsSwap!==!1&&(b=T,T=T===o?l:o))}if(g!==_.outputColorSpace||x!==_.toneMapping){g=_.outputColorSpace,x=_.toneMapping,u.defines={},Ke.getTransfer(g)===dt&&(u.defines.SRGB_TRANSFER="");let P=gv[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,_.setRenderTarget(v),_.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Cm=new qt,Pm=new zi(1,1),Im=new Oa(1),Lm=new hs,Dm=new _l,Nm=new Fa,lm=[],cm=[],hm=new Float32Array(16),um=new Float32Array(9),fm=new Float32Array(4);function Yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=lm[s];if(r===void 0&&(r=new Float32Array(s),lm[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Rc(i,e){let t=cm[e];t===void 0&&(t=new Int32Array(e),cm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function Mv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Xt(t,n))return;fm.set(n),i.uniformMatrix2fv(this.addr,!1,fm),jt(t,n)}}function Sv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Xt(t,n))return;um.set(n),i.uniformMatrix3fv(this.addr,!1,um),jt(t,n)}}function Tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Xt(t,n))return;hm.set(n),i.uniformMatrix4fv(this.addr,!1,hm),jt(t,n)}}function wv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function Cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function Cc(i){return i.version===0&&(i.compareFunction=Mu,i.needsUpdate=!0),i}function Dv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Cc(Pm):r=Cm,t.setTexture2D(e||r,s)}function Nv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Dm,s)}function Fv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Cc(Im):r=Nm,t.setTextureCube(e||r,s)}function Ov(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Lm,s)}function Uv(i){switch(i){case 5126:return bv;case 35664:return vv;case 35665:return _v;case 35666:return yv;case 35674:return Mv;case 35675:return Sv;case 35676:return Tv;case 5124:case 35670:return wv;case 35667:case 35671:return Ev;case 35668:case 35672:return Av;case 35669:case 35673:return Rv;case 5125:return Cv;case 36294:return Pv;case 36295:return Iv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Ov}}function kv(i,e){i.uniform1fv(this.addr,e)}function Bv(i,e){let t=Yr(e,this.size,2);i.uniform2fv(this.addr,t)}function zv(i,e){let t=Yr(e,this.size,3);i.uniform3fv(this.addr,t)}function Hv(i,e){let t=Yr(e,this.size,4);i.uniform4fv(this.addr,t)}function Gv(i,e){let t=Yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vv(i,e){let t=Yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wv(i,e){let t=Yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qv(i,e){i.uniform1iv(this.addr,e)}function Xv(i,e){i.uniform2iv(this.addr,e)}function jv(i,e){i.uniform3iv(this.addr,e)}function Kv(i,e){i.uniform4iv(this.addr,e)}function Yv(i,e){i.uniform1uiv(this.addr,e)}function Jv(i,e){i.uniform2uiv(this.addr,e)}function Zv(i,e){i.uniform3uiv(this.addr,e)}function $v(i,e){i.uniform4uiv(this.addr,e)}function Qv(i,e,t){let n=this.cache,s=e.length,r=Rc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Cc(Pm):a=Cm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function e_(i,e,t){let n=this.cache,s=e.length,r=Rc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Dm,r[a])}function t_(i,e,t){let n=this.cache,s=e.length,r=Rc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Cc(Im):a=Nm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function n_(i,e,t){let n=this.cache,s=e.length,r=Rc(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Lm,r[a])}function i_(i){switch(i){case 5126:return kv;case 35664:return Bv;case 35665:return zv;case 35666:return Hv;case 35674:return Gv;case 35675:return Vv;case 35676:return Wv;case 5124:case 35670:return qv;case 35667:case 35671:return Xv;case 35668:case 35672:return jv;case 35669:case 35673:return Kv;case 5125:return Yv;case 36294:return Jv;case 36295:return Zv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return n_}}var Ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Uv(t.type)}},Uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i_(t.type)}},ku=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Nu=/(\w+)(\])?(\[|\.)?/g;function dm(i,e){i.seq.push(e),i.map[e.id]=e}function s_(i,e,t){let n=i.name,s=n.length;for(Nu.lastIndex=0;;){let r=Nu.exec(n),a=Nu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){dm(t,c===void 0?new Ou(o,i,e):new Uu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new ku(o),dm(t,u)),t=u}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);s_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function pm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var r_=37297,a_=0;function o_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var mm=new He;function l_(i){Ke._getMatrix(mm,Ke.workingColorSpace,i);let e=`mat3( ${mm.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case wa:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+o_(i.getShaderSource(e),o)}else return r}function c_(i,e){let t=l_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var h_={[ru]:"Linear",[au]:"Reinhard",[ou]:"Cineon",[lu]:"ACESFilmic",[hu]:"AgX",[uu]:"Neutral",[cu]:"Custom"};function u_(i,e){let t=h_[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wc=new I;function f_(){Ke.getLuminanceCoefficients(wc);let i=wc.x.toFixed(4),e=wc.y.toFixed(4),t=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function p_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function m_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function so(i){return i!==""}function xm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var g_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bu(i){return i.replace(g_,x_)}function x_(i,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bu(t)}var b_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vm(i){return i.replace(b_,v_)}function v_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _m(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var __={[Ya]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function y_(i){return __[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var M_={[Vr]:"ENVMAP_MODE_REFRACTION"};function S_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":M_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var T_={[su]:"ENVMAP_BLENDING_MULTIPLY",[Up]:"ENVMAP_BLENDING_MIX",[kp]:"ENVMAP_BLENDING_ADD"};function w_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":T_[i.combine]||"ENVMAP_BLENDING_NONE"}function E_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=y_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=S_(t),u=w_(t),f=d_(t),d=p_(r),g=s.createProgram(),x,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(so).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(so).join(`
`),p.length>0&&(p+=`
`)):(x=[_m(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),p=[_m(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?je.tonemapping_pars_fragment:"",t.toneMapping!==xi?u_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,c_("linearToOutputTexel",t.outputColorSpace),f_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(so).join(`
`)),a=Bu(a),a=xm(a,t),a=bm(a,t),o=Bu(o),o=xm(o,t),o=bm(o,t),a=vm(a),o=vm(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+x+a,M=m+p+o,y=pm(s,s.VERTEX_SHADER,v),_=pm(s,s.FRAGMENT_SHADER,M);s.attachShader(g,y),s.attachShader(g,_),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(R){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(y)||"",B=s.getShaderInfoLog(_)||"",L=C.trim(),W=N.trim(),k=B.trim(),H=!0,G=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,_);else{let O=gm(s,y,"vertex"),z=gm(s,_,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+O+`
`+z)}else L!==""?Ce("WebGLProgram: Program Info Log:",L):(W===""||k==="")&&(G=!1);G&&(R.diagnostics={runnable:H,programLog:L,vertexShader:{log:W,prefix:x},fragmentShader:{log:k,prefix:p}})}s.deleteShader(y),s.deleteShader(_),b=new Kr(s,g),T=m_(s,g)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,r_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=_,this}var A_=0,zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hu(e),t.set(e,n)),n}},Hu=class{constructor(e){this.id=A_++,this.code=e,this.usedTimes=0}};function R_(i){return i===bs||i===eo||i===to}function C_(i,e,t,n,s,r){let a=new Pr,o=new zu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,T,P,R,C,N){let B=R.fog,L=C.geometry,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?R.environment:null,k=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,H=e.get(b.envMap||W,k),G=f[b.type],O=n.precision;b.precision!==null&&(O=n.getMaxPrecision(b.precision),O!==b.precision&&Ce("WebGLProgram.getParameters:",b.precision,"not supported, using",O,"instead."));let z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Q=z!==void 0?z.length:0,te=0;L.morphAttributes.position!==void 0&&(te=1),L.morphAttributes.normal!==void 0&&(te=2),L.morphAttributes.color!==void 0&&(te=3);let ne,V,ie,xe;if(G){let be=_i[G];ne=be.vertexShader,V=be.fragmentShader}else{ne=b.vertexShader,V=b.fragmentShader;let be=o.getVertexShaderStage(b),mt=o.getFragmentShaderStage(b);o.update(b,be,mt),ie=be.id,xe=mt.id}let ye=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),ke=C.isInstancedMesh===!0,bt=C.isBatchedMesh===!0,Le=!!b.map,ot=!!b.matcap,ft=!!H,Ze=ft&&H.isPMREMTexture===!0,rn=!!b.aoMap,Ht=!!b.lightMap,An=!!b.bumpMap&&b.wireframe===!1,Et=!!b.normalMap,ci=!!b.displacementMap,Kt=!!b.emissiveMap,Gn=!!b.metalnessMap,Vn=!!b.roughnessMap,Wn=b.anisotropy>0,U=b.clearcoat>0,qn=b.diffuseRoughness>0,St=b.dispersion>0,Tt=b.retroreflectivity>0,me=b.iridescence>0,Gt=b.sheen>0,Ue=b.transmission>0,Ve=Wn&&!!b.anisotropyMap,A=U&&!!b.clearcoatMap,w=U&&!!b.clearcoatNormalMap,X=U&&!!b.clearcoatRoughnessMap,se=qn&&!!b.diffuseRoughnessMap,ee=me&&!!b.iridescenceMap,le=me&&!!b.iridescenceThicknessMap,de=Gt&&!!b.sheenColorMap,J=Gt&&!!b.sheenRoughnessMap,Z=!!b.specularMap,he=!!b.specularColorMap,D=!!b.specularIntensityMap,$=Ue&&!!b.transmissionMap,Y=Ue&&!!b.thicknessMap,ue=!!b.gradientMap,oe=!!b.alphaMap,ce=b.alphaTest>0,Pe=!!b.alphaHash,Xe=!!b.extensions,re=xi;b.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(re=i.toneMapping);let De=Ze?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,qe={shaderID:G,shaderType:b.type,shaderName:b.name,vertexShader:ne,fragmentShader:V,defines:b.defines,customVertexShaderID:ie,customFragmentShaderID:xe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:O,batching:bt,batchingColor:bt&&C._colorsTexture!==null,instancing:ke,instancingColor:ke&&C.instanceColor!==null,instancingMorph:ke&&C.morphTexture!==null,outputColorSpace:ye===null?i.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Le,matcap:ot,envMap:ft,envMapMode:ft&&H.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?De.length-1:null,envMapSize:Ze?De[0].width:null,aoMap:rn,lightMap:Ht,bumpMap:An,normalMap:Et,displacementMap:ci,emissiveMap:Kt,normalMapObjectSpace:Et&&b.normalMapType===Gp,normalMapTangentSpace:Et&&b.normalMapType===Mc,packedNormalMap:Et&&b.normalMapType===Mc&&R_(b.normalMap.format),metalnessMap:Gn,roughnessMap:Vn,anisotropy:Wn,anisotropyMap:Ve,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:qn,diffuseRoughnessMap:se,dispersion:St,retroreflection:Tt,iridescence:me,iridescenceMap:ee,iridescenceThicknessMap:le,sheen:Gt,sheenColorMap:de,sheenRoughnessMap:J,specularMap:Z,specularColorMap:he,specularIntensityMap:D,transmission:Ue,transmissionMap:$,thicknessMap:Y,gradientMap:ue,opaque:b.transparent===!1&&b.blending===Gr&&b.alphaToCoverage===!1,alphaMap:oe,alphaTest:ce,alphaHash:Pe,combine:b.combine,mapUv:Le&&d(b.map.channel),aoMapUv:rn&&d(b.aoMap.channel),lightMapUv:Ht&&d(b.lightMap.channel),bumpMapUv:An&&d(b.bumpMap.channel),normalMapUv:Et&&d(b.normalMap.channel),displacementMapUv:ci&&d(b.displacementMap.channel),emissiveMapUv:Kt&&d(b.emissiveMap.channel),metalnessMapUv:Gn&&d(b.metalnessMap.channel),roughnessMapUv:Vn&&d(b.roughnessMap.channel),anisotropyMapUv:Ve&&d(b.anisotropyMap.channel),clearcoatMapUv:A&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:le&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:de&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(b.sheenRoughnessMap.channel),specularMapUv:Z&&d(b.specularMap.channel),specularColorMapUv:he&&d(b.specularColorMap.channel),specularIntensityMapUv:D&&d(b.specularIntensityMap.channel),transmissionMapUv:$&&d(b.transmissionMap.channel),thicknessMapUv:Y&&d(b.thicknessMap.channel),alphaMapUv:oe&&d(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Et||Wn),vertexNormals:!!L.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(Le||oe),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||L.attributes.normal===void 0&&Et===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:te,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:N.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Le&&b.map.isVideoTexture===!0&&Ke.getTransfer(b.map.colorSpace)===dt,decodeVideoTextureEmissive:Kt&&b.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(b.emissiveMap.colorSpace)===dt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===xt,flipSided:b.side===ln,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Xe&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&b.extensions.multiDraw===!0||bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function x(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)T.push(P),T.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(p(T,b),m(T,b),T.push(i.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function p(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapPMREM),b.push(T.envMapMaxLod),b.push(T.envMapSize),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.diffuseRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.numSunLights),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numSunLightShadows),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.numLightProbeGrids),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function m(b,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let T=f[b.type],P;if(T){let R=_i[T];P=tm.clone(R.uniforms)}else P=b.uniforms;return P}function M(b,T){let P=h.get(T);return P!==void 0?++P.usedTimes:(P=new E_(i,T,b,s),c.push(P),h.set(T,P)),P}function y(b){if(--b.usedTimes===0){let T=c.indexOf(b);c[T]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function _(b){o.remove(b)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:_,programs:c,dispose:S}}function P_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function I_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ym(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,x,p,m){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:m},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=g,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=p,v.group=m),e++,v}function l(f,d,g,x,p,m,v){v.reversedDepth===!0&&(p=-p);let M=o(f,d,g,x,p,m);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):t.push(M)}function c(f,d,g,x,p,m){let v=o(f,d,g,x,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||I_),n.length>1&&n.sort(d||ym),s.length>1&&s.sort(d||ym)}function u(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function L_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Mm,i.set(n,[a])):s>=r.length?(a=new Mm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function D_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Oe};break;case"SpotLight":t={position:new I,direction:new I,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function N_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var F_=0;function O_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function U_(i){let e=new D_,t=N_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new Fe,a=new Fe;function o(c){let h=0,u=0,f=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,v=0,M=0,y=0,_=0,S=0,b=0,T=0,P=0,R=0;c.sort(O_);for(let N=0,B=c.length;N<B;N++){let L=c[N],W=L.color,k=L.intensity,H=L.distance,G=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===bs?G=L.shadow.map.texture:G=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=W.r*k,u+=W.g*k,f+=W.b*k;else if(L.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(L.sh.coefficients[O],k);R++}else if(L.isSunLight){let O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,Q=t.get(L);Q.shadowIntensity=z.intensity,Q.shadowBias=z.bias,Q.shadowNormalBias=z.normalBias,Q.shadowRadius=z.radius,Q.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=G;let te=z.getViewportCount();for(let ne=0;ne<te;ne++)n.sunShadowMatrix[x+ne]=z.getMatrix(ne),n.sunShadowCascade[x+ne]=z._cascadeData[ne];x+=te,g++}n.sun[d]=O,d++}else if(L.isDirectionalLight){let O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,Q=t.get(L);Q.shadowIntensity=z.intensity,Q.shadowBias=z.bias,Q.shadowNormalBias=z.normalBias,Q.shadowRadius=z.radius,Q.shadowMapSize=z.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=L.shadow.matrix,_++}n.directional[p]=O,p++}else if(L.isSpotLight){let O=e.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(W).multiplyScalar(k),O.distance=H,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,n.spot[v]=O;let z=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,z.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[v]=z.matrix,L.castShadow){let Q=t.get(L);Q.shadowIntensity=z.intensity,Q.shadowBias=z.bias,Q.shadowNormalBias=z.normalBias,Q.shadowRadius=z.radius,Q.shadowMapSize=z.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=G,b++}v++}else if(L.isRectAreaLight){let O=e.get(L);O.color.copy(W).multiplyScalar(k),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=O,M++}else if(L.isPointLight){let O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),O.distance=L.distance,O.decay=L.decay,L.castShadow){let z=L.shadow,Q=t.get(L);Q.shadowIntensity=z.intensity,Q.shadowBias=z.bias,Q.shadowNormalBias=z.normalBias,Q.shadowRadius=z.radius,Q.shadowMapSize=z.mapSize,Q.shadowCameraNear=z.camera.near,Q.shadowCameraFar=z.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=L.shadow.matrix,S++}n.point[m]=O,m++}else if(L.isHemisphereLight){let O=e.get(L);O.skyColor.copy(L.color).multiplyScalar(k),O.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[y]=O,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==p||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==M||C.hemiLength!==y||C.numSunShadows!==g||C.numDirectionalShadows!==_||C.numPointShadows!==S||C.numSpotShadows!==b||C.numSpotMaps!==T||C.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=M,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+T-P,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,C.sunLength=d,C.directionalLength=p,C.pointLength=m,C.spotLength=v,C.rectAreaLength=M,C.hemiLength=y,C.numSunShadows=g,C.numDirectionalShadows=_,C.numPointShadows=S,C.numSpotShadows=b,C.numSpotMaps=T,C.numLightProbes=R,n.version=F_++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let _=n.sun[u];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isSpotLight){let _=n.spot[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let _=n.hemi[p];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Sm(i){let e=new U_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function k_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Sm(i),e.set(s,[o])):r>=a.length?(o=new Sm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var B_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z_=`uniform sampler2D shadow_pass;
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
}`,H_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],G_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Tm=new Fe,io=new I,Fu=new I;function V_(i,e,t){let n=new ms,s=new Re,r=new Re,a=new et,o=new El,l=new Al,c={},h=t.maxTextureSize,u={[gi]:ln,[ln]:gi,[xt]:xt},f=new nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:B_,fragmentShader:z_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new lt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ya;let m=this.type;this.render=function(S,b,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===bp&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ya);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Gs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=m!==this.type;B&&b.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(W=>W.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,W=S.length;L<W;L++){let k=S[L],H=k.shadow;if(H===void 0){Ce("WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let G=H.getFrameExtents();s.multiply(G),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,H.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=O,H.map===null||B===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Hr){if(k.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Mn(s.x,s.y,{format:bs,type:si,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),H.map.texture.name=k.name+".shadowMap",H.map.depthTexture=new zi(s.x,s.y,On),H.map.depthTexture.name=k.name+".shadowMapDepth",H.map.depthTexture.format=Ui,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Lt,H.map.depthTexture.magFilter=Lt}else k.isPointLight?(H.map=new ro(s.x),H.map.depthTexture=new Oa(s.x,ii)):(H.map=new Mn(s.x,s.y),H.map.depthTexture=new zi(s.x,s.y,ii)),H.map.depthTexture.name=k.name+".shadowMap",H.map.depthTexture.format=Ui,this.type===Ya?(H.map.depthTexture.compareFunction=O?yu:_u,H.map.depthTexture.minFilter=Pt,H.map.depthTexture.magFilter=Pt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Lt,H.map.depthTexture.magFilter=Lt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let z=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();k.isPointLight!==!0&&H.updateMatrices(k,T);let Q=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:T.layers;for(let te=0;te<z;te++){let ne=H.getCamera(te);if(k.isPointLight){let V=H.camera,ie=H.matrix,xe=k.distance||V.far;xe!==V.far&&(V.far=xe,V.updateProjectionMatrix()),io.setFromMatrixPosition(k.matrixWorld),V.position.copy(io),Fu.copy(V.position),Fu.add(H_[te]),V.up.copy(G_[te]),V.lookAt(Fu),V.updateMatrixWorld(),ie.makeTranslation(-io.x,-io.y,-io.z),Tm.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Tm,V.coordinateSystem,V.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,te),i.clear();else{te===0&&(i.setRenderTarget(H.map),i.clear());let V=H.getViewport(te);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),N.viewport(a)}n=H.getFrustum(te),y(b,T,ne,k,Q,this.type)}H.isPointLightShadow!==!0&&this.type===Hr&&v(H,T),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(P,R,C)};function v(S,b){let T=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Mn(s.x,s.y,{format:bs,type:si}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(b,null,T,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(b,null,T,d,x,null)}function M(S,b,T,P){let R=null,C=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)R=C;else if(R=T.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let N=R.uuid,B=b.uuid,L=c[N];L===void 0&&(L={},c[N]=L);let W=L[B];W===void 0&&(W=R.clone(),L[B]=W,b.addEventListener("dispose",_)),R=W}if(R.visible=b.visible,R.wireframe=b.wireframe,P===Hr?R.side=b.shadowSide!==null?b.shadowSide:b.side:R.side=b.shadowSide!==null?b.shadowSide:u[b.side],R.alphaMap=b.alphaMap,R.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,R.map=b.map,R.clipShadows=b.clipShadows,R.clippingPlanes=b.clippingPlanes,R.clipIntersection=b.clipIntersection,R.displacementMap=b.displacementMap,R.displacementScale=b.displacementScale,R.displacementBias=b.displacementBias,R.wireframeLinewidth=b.wireframeLinewidth,R.linewidth=b.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=T}return R}function y(S,b,T,P,R,C){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Hr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let L=e.update(S),W=S.material;if(Array.isArray(W)){let k=L.groups;for(let H=0,G=k.length;H<G;H++){let O=k[H],z=W[O.materialIndex];if(z&&z.visible){let Q=M(S,z,P,C);S.onBeforeShadow(i,S,b,T,L,Q,O),i.renderBufferDirect(T,null,L,Q,S,O),S.onAfterShadow(i,S,b,T,L,Q,O)}}}else if(W.visible){let k=M(S,W,P,C);S.onBeforeShadow(i,S,b,T,L,k,null),i.renderBufferDirect(T,null,L,k,S,null),S.onAfterShadow(i,S,b,T,L,k,null)}}let B=S.children;for(let L=0,W=B.length;L<W;L++)y(B[L],b,T,P,R,C)}function _(S){S.target.removeEventListener("dispose",_);for(let T in c){let P=c[T],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function W_(i,e){function t(){let D=!1,$=new et,Y=null,ue=new et(0,0,0,0);return{setMask:function(oe){Y!==oe&&!D&&(i.colorMask(oe,oe,oe,oe),Y=oe)},setLocked:function(oe){D=oe},setClear:function(oe,ce,Pe,Xe,re){re===!0&&(oe*=Xe,ce*=Xe,Pe*=Xe),$.set(oe,ce,Pe,Xe),ue.equals($)===!1&&(i.clearColor(oe,ce,Pe,Xe),ue.copy($))},reset:function(){D=!1,Y=null,ue.set(-1,0,0,0)}}}function n(){let D=!1,$=!1,Y=null,ue=null,oe=null;return{setReversed:function(ce){if($!==ce){let Pe=e.get("EXT_clip_control");ce?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),$=ce;let Xe=oe;oe=null,this.setClear(Xe)}},getReversed:function(){return $},setTest:function(ce){ce?ae(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(ce){Y!==ce&&!D&&(i.depthMask(ce),Y=ce)},setFunc:function(ce){if($&&(ce=$p[ce]),ue!==ce){switch(ce){case ul:i.depthFunc(i.NEVER);break;case fl:i.depthFunc(i.ALWAYS);break;case dl:i.depthFunc(i.LESS);break;case Tr:i.depthFunc(i.LEQUAL);break;case pl:i.depthFunc(i.EQUAL);break;case ml:i.depthFunc(i.GEQUAL);break;case gl:i.depthFunc(i.GREATER);break;case xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=ce}},setLocked:function(ce){D=ce},setClear:function(ce){oe!==ce&&(oe=ce,$&&(ce=1-ce),i.clearDepth(ce))},reset:function(){D=!1,Y=null,ue=null,oe=null,$=!1}}}function s(){let D=!1,$=null,Y=null,ue=null,oe=null,ce=null,Pe=null,Xe=null,re=null;return{setTest:function(De){D||(De?ae(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(De){$!==De&&!D&&(i.stencilMask(De),$=De)},setFunc:function(De,qe,be){(Y!==De||ue!==qe||oe!==be)&&(i.stencilFunc(De,qe,be),Y=De,ue=qe,oe=be)},setOp:function(De,qe,be){(ce!==De||Pe!==qe||Xe!==be)&&(i.stencilOp(De,qe,be),ce=De,Pe=qe,Xe=be)},setLocked:function(De){D=De},setClear:function(De){re!==De&&(i.clearStencil(De),re=De)},reset:function(){D=!1,$=null,Y=null,ue=null,oe=null,ce=null,Pe=null,Xe=null,re=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],x=null,p=!1,m=null,v=null,M=null,y=null,_=null,S=null,b=null,T=new Oe(0,0,0),P=0,R=!1,C=null,N=null,B=null,L=null,W=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,G=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(O)[1]),H=G>=1):O.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),H=G>=2);let z=null,Q={},te=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),V=new et().fromArray(te),ie=new et().fromArray(ne);function xe(D,$,Y,ue){let oe=new Uint8Array(4),ce=i.createTexture();i.bindTexture(D,ce),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<Y;Pe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D($+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return ce}let ye={};ye[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(Tr),An(!1),Et(Qh),ae(i.CULL_FACE),rn(Gs);function ae(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function ke(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function bt(D,$){return f[D]!==$?(i.bindFramebuffer(D,$),f[D]=$,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=$),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Le(D,$){let Y=g,ue=!1;if(D){Y=d.get($),Y===void 0&&(Y=[],d.set($,Y));let oe=D.textures;if(Y.length!==oe.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Pe=oe.length;ce<Pe;ce++)Y[ce]=i.COLOR_ATTACHMENT0+ce;Y.length=oe.length,ue=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ue=!0);ue&&i.drawBuffers(Y)}function ot(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let ft={[Ws]:i.FUNC_ADD,[_p]:i.FUNC_SUBTRACT,[yp]:i.FUNC_REVERSE_SUBTRACT};ft[Mp]=i.MIN,ft[Sp]=i.MAX;let Ze={[Tp]:i.ZERO,[wp]:i.ONE,[Ep]:i.SRC_COLOR,[nu]:i.SRC_ALPHA,[Lp]:i.SRC_ALPHA_SATURATE,[Pp]:i.DST_COLOR,[Rp]:i.DST_ALPHA,[Ap]:i.ONE_MINUS_SRC_COLOR,[iu]:i.ONE_MINUS_SRC_ALPHA,[Ip]:i.ONE_MINUS_DST_COLOR,[Cp]:i.ONE_MINUS_DST_ALPHA,[Dp]:i.CONSTANT_COLOR,[Np]:i.ONE_MINUS_CONSTANT_COLOR,[Fp]:i.CONSTANT_ALPHA,[Op]:i.ONE_MINUS_CONSTANT_ALPHA};function rn(D,$,Y,ue,oe,ce,Pe,Xe,re,De){if(D===Gs){p===!0&&(ke(i.BLEND),p=!1);return}if(p===!1&&(ae(i.BLEND),p=!0),D!==vp){if(D!==m||De!==R){if((v!==Ws||_!==Ws)&&(i.blendEquation(i.FUNC_ADD),v=Ws,_=Ws),De)switch(D){case Gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vs:i.blendFunc(i.ONE,i.ONE);break;case eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Be("WebGLState: Invalid blending: ",D);break}else switch(D){case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eu:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tu:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",D);break}M=null,y=null,S=null,b=null,T.set(0,0,0),P=0,m=D,R=De}return}oe=oe||$,ce=ce||Y,Pe=Pe||ue,($!==v||oe!==_)&&(i.blendEquationSeparate(ft[$],ft[oe]),v=$,_=oe),(Y!==M||ue!==y||ce!==S||Pe!==b)&&(i.blendFuncSeparate(Ze[Y],Ze[ue],Ze[ce],Ze[Pe]),M=Y,y=ue,S=ce,b=Pe),(Xe.equals(T)===!1||re!==P)&&(i.blendColor(Xe.r,Xe.g,Xe.b,re),T.copy(Xe),P=re),m=D,R=!1}function Ht(D,$){D.side===xt?ke(i.CULL_FACE):ae(i.CULL_FACE);let Y=D.side===ln;$&&(Y=!Y),An(Y),D.blending===Gr&&D.transparent===!1?rn(Gs):rn(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ue=D.stencilWrite;o.setTest(ue),ue&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Kt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function An(D){C!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),C=D)}function Et(D){D!==gp?(ae(i.CULL_FACE),D!==N&&(D===Qh?i.cullFace(i.BACK):D===xp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),N=D}function ci(D){D!==B&&(H&&i.lineWidth(D),B=D)}function Kt(D,$,Y){D?(ae(i.POLYGON_OFFSET_FILL),(L!==$||W!==Y)&&(L=$,W=Y,a.getReversed()&&($=-$,Y=-Y),i.polygonOffset($,Y))):ke(i.POLYGON_OFFSET_FILL)}function Gn(D){D?ae(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function Vn(D){D===void 0&&(D=i.TEXTURE0+k-1),z!==D&&(i.activeTexture(D),z=D)}function Wn(D,$,Y){Y===void 0&&(z===null?Y=i.TEXTURE0+k-1:Y=z);let ue=Q[Y];ue===void 0&&(ue={type:void 0,texture:void 0},Q[Y]=ue),(ue.type!==D||ue.texture!==$)&&(z!==Y&&(i.activeTexture(Y),z=Y),i.bindTexture(D,$||ye[D]),ue.type=D,ue.texture=$)}function U(){let D=Q[z];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function qn(){try{i.compressedTexImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function St(){try{i.compressedTexImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function me(){try{i.texSubImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function Gt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function Ve(){try{i.texStorage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function A(){try{i.texStorage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function w(){try{i.texImage2D(...arguments)}catch(D){Be("WebGLState:",D)}}function X(){try{i.texImage3D(...arguments)}catch(D){Be("WebGLState:",D)}}function se(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function ee(D,$){u[D]!==$&&(i.pixelStorei(D,$),u[D]=$)}function le(D){V.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),V.copy(D))}function de(D){ie.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ie.copy(D))}function J(D,$){let Y=c.get($);Y===void 0&&(Y=new WeakMap,c.set($,Y));let ue=Y.get(D);ue===void 0&&(ue=i.getUniformBlockIndex($,D.name),i.uniformBlockBinding($,ue,ue),Y.set(D,ue))}function Z(D,$,Y){let oe=c.get($).get(D);l[oe]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,oe,Y),l[oe]=Y)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},z=null,Q={},f={},l={},d=new WeakMap,g=[],x=null,p=!1,m=null,v=null,M=null,y=null,_=null,S=null,b=null,T=new Oe(0,0,0),P=0,R=!1,C=null,N=null,B=null,L=null,W=null,V.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:ke,bindFramebuffer:bt,drawBuffers:Le,useProgram:ot,setBlending:rn,setMaterial:Ht,setFlipSided:An,setCullFace:Et,setLineWidth:ci,setPolygonOffset:Kt,setScissorTest:Gn,activeTexture:Vn,bindTexture:Wn,unbindTexture:U,compressedTexImage2D:qn,compressedTexImage3D:St,texImage2D:w,texImage3D:X,pixelStorei:ee,getParameter:se,updateUBOMapping:J,uniformBlockBinding:Z,texStorage2D:Ve,texStorage3D:A,texSubImage2D:Tt,texSubImage3D:me,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Ue,scissor:le,viewport:de,reset:he}}function q_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,w){return p?new OffscreenCanvas(A,w):Ar("canvas")}function v(A,w,X){let se=1,ee=Ve(A);if((ee.width>X||ee.height>X)&&(se=X/Math.max(ee.width,ee.height)),se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let le=Math.floor(se*ee.width),de=Math.floor(se*ee.height);f===void 0&&(f=m(le,de));let J=w?m(le,de):f;return J.width=le,J.height=de,J.getContext("2d").drawImage(A,0,0,le,de),Ce("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+le+"x"+de+")."),J}else return"data"in A&&Ce("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function M(A){return A.generateMipmaps}function y(A){i.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,w,X,se,ee,le=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let de;se&&(de=e.get("EXT_texture_norm16"),de||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=w;if(w===i.RED&&(X===i.FLOAT&&(J=i.R32F),X===i.HALF_FLOAT&&(J=i.R16F),X===i.UNSIGNED_BYTE&&(J=i.R8),X===i.UNSIGNED_SHORT&&de&&(J=de.R16_EXT),X===i.SHORT&&de&&(J=de.R16_SNORM_EXT)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.R8UI),X===i.UNSIGNED_SHORT&&(J=i.R16UI),X===i.UNSIGNED_INT&&(J=i.R32UI),X===i.BYTE&&(J=i.R8I),X===i.SHORT&&(J=i.R16I),X===i.INT&&(J=i.R32I)),w===i.RG&&(X===i.FLOAT&&(J=i.RG32F),X===i.HALF_FLOAT&&(J=i.RG16F),X===i.UNSIGNED_BYTE&&(J=i.RG8),X===i.UNSIGNED_SHORT&&de&&(J=de.RG16_EXT),X===i.SHORT&&de&&(J=de.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RG8UI),X===i.UNSIGNED_SHORT&&(J=i.RG16UI),X===i.UNSIGNED_INT&&(J=i.RG32UI),X===i.BYTE&&(J=i.RG8I),X===i.SHORT&&(J=i.RG16I),X===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RGB8UI),X===i.UNSIGNED_SHORT&&(J=i.RGB16UI),X===i.UNSIGNED_INT&&(J=i.RGB32UI),X===i.BYTE&&(J=i.RGB8I),X===i.SHORT&&(J=i.RGB16I),X===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),X===i.UNSIGNED_INT&&(J=i.RGBA32UI),X===i.BYTE&&(J=i.RGBA8I),X===i.SHORT&&(J=i.RGBA16I),X===i.INT&&(J=i.RGBA32I)),w===i.RGB&&(X===i.UNSIGNED_SHORT&&de&&(J=de.RGB16_EXT),X===i.SHORT&&de&&(J=de.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),w===i.RGBA){let Z=le?wa:Ke.getTransfer(ee);X===i.FLOAT&&(J=i.RGBA32F),X===i.HALF_FLOAT&&(J=i.RGBA16F),X===i.UNSIGNED_BYTE&&(J=Z===dt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&de&&(J=de.RGBA16_EXT),X===i.SHORT&&de&&(J=de.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function b(A,w){let X;return A?w===null||w===ii||w===js?X=i.DEPTH24_STENCIL8:w===On?X=i.DEPTH32F_STENCIL8:w===qr&&(X=i.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ii||w===js?X=i.DEPTH_COMPONENT24:w===On?X=i.DEPTH_COMPONENT32F:w===qr&&(X=i.DEPTH_COMPONENT16),X}function T(A,w){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==Lt&&A.minFilter!==Pt?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function P(A){let w=new WeakRef(A);n.get(A).__ref=w,g.add(w),x.register(A,w,w)}function R(A){let w=n.get(A).__ref;w!==void 0&&(g.delete(w),x.unregister(w))}function C(A){B(A.target)}function N(A){L(A.target)}function B(A){A.removeEventListener("dispose",C),R(A),k(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function L(A){A.removeEventListener("dispose",N),R(A),G(A)}function W(){for(let A of g){let w=A.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):B(w))}g.clear(),u.clear()}function k(A){let w=n.get(A);if(w.__webglInit===void 0)return;let X=A.source,se=d.get(X);if(se){let ee=se[w.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&H(A),Object.keys(se).length===0&&d.delete(X)}n.remove(A)}function H(A){let w=n.get(A);i.deleteTexture(w.__webglTexture);let X=A.source,se=d.get(X);delete se[w.__cacheKey],a.memory.textures--}function G(A){let w=n.get(A);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=A.depthTexture;if(X&&X.renderTarget===A&&B(X),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(w.__webglFramebuffer[ee]))for(let le=0;le<w.__webglFramebuffer[ee].length;le++)i.deleteFramebuffer(w.__webglFramebuffer[ee][le]);else i.deleteFramebuffer(w.__webglFramebuffer[ee]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let ee=0;ee<w.__webglFramebuffer.length;ee++)i.deleteFramebuffer(w.__webglFramebuffer[ee]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ee=0;ee<w.__webglColorRenderbuffer.length;ee++)w.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ee]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let se=A.textures;for(let ee=0,le=se.length;ee<le;ee++){let de=n.get(se[ee]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),a.memory.textures--),n.remove(se[ee])}n.remove(A)}let O=0;function z(){O=0}function Q(){return O}function te(A){O=A}function ne(){let A=O;return A>=s.maxTextures&&Ce("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,A}function V(A){let w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.mipmapsAutoUpdate),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function ie(A,w){let X=n.get(A);if(A.isVideoTexture&&Gt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&X.__version!==A.version){let se=A.image;if(se===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(X,A,w);return}}else A.isExternalTexture&&(X.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function xe(A,w){let X=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){Ht(X,A,w);return}else A.isExternalTexture&&(X.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function ye(A,w){let X=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){Ht(X,A,w);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function ae(A,w){let X=n.get(A);if(A.version>0&&X.__version!==A.version){An(X,A,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}let ke={[Fn]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[wr]:i.MIRRORED_REPEAT},bt={[Lt]:i.NEAREST,[kl]:i.NEAREST_MIPMAP_NEAREST,[Xs]:i.NEAREST_MIPMAP_LINEAR,[Pt]:i.LINEAR,[Wr]:i.LINEAR_MIPMAP_NEAREST,[En]:i.LINEAR_MIPMAP_LINEAR},Le={[Wp]:i.NEVER,[Mu]:i.ALWAYS,[qp]:i.LESS,[_u]:i.LEQUAL,[Xp]:i.EQUAL,[yu]:i.GEQUAL,[jp]:i.GREATER,[Kp]:i.NOTEQUAL};function ot(A,w){if(w.type===On&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Pt||w.magFilter===Wr||w.magFilter===Xs||w.magFilter===En||w.minFilter===Pt||w.minFilter===Wr||w.minFilter===Xs||w.minFilter===En)&&Ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ke[w.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ke[w.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ke[w.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,bt[w.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,bt[w.minFilter]),w.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Le[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Lt||w.minFilter!==Xs&&w.minFilter!==En||w.type===On&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ft(A,w){let X=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",C),P(w));let se=w.source,ee=d.get(se);ee===void 0&&(ee={},d.set(se,ee));let le=V(w);if(le!==A.__cacheKey){ee[le]===void 0&&(ee[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ee[le].usedTimes++;let de=ee[A.__cacheKey];de!==void 0&&(ee[A.__cacheKey].usedTimes--,de.usedTimes===0&&H(w)),A.__cacheKey=le,A.__webglTexture=ee[le].texture}return X}function Ze(A,w,X){return Math.floor(Math.floor(A/X)/w)}function rn(A,w,X,se){let le=A.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,X,se,w.data);else{le.sort((D,$)=>D.start-$.start);let de=0;for(let D=1;D<le.length;D++){let $=le[de],Y=le[D],ue=$.start+$.count,oe=Ze(Y.start,w.width,4),ce=Ze($.start,w.width,4);Y.start<=ue+1&&oe===ce&&Ze(Y.start+Y.count-1,w.width,4)===oe?$.count=Math.max($.count,Y.start+Y.count-$.start):(++de,le[de]=Y)}le.length=de+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let D=0,$=le.length;D<$;D++){let Y=le[D],ue=Math.floor(Y.start/4),oe=Math.ceil(Y.count/4),ce=ue%w.width,Pe=Math.floor(ue/w.width),Xe=oe,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,ce,Pe,Xe,re,X,se,w.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function Ht(A,w,X){let se=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(se=i.TEXTURE_3D);let ee=ft(A,w),le=w.source;t.bindTexture(se,A.__webglTexture,i.TEXTURE0+X);let de=n.get(le);if(le.version!==de.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let re=Ke.getPrimaries(Ke.workingColorSpace),De=w.colorSpace===Dt?null:Ke.getPrimaries(w.colorSpace),qe=w.colorSpace===Dt||re===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let Z=v(w.image,!1,s.maxTextureSize);Z=Ue(w,Z);let he=r.convert(w.format,w.colorSpace),D=r.convert(w.type),$=S(w.internalFormat,he,D,w.normalized,w.colorSpace,w.isVideoTexture);ot(se,w);let Y,ue=w.mipmaps,oe=w.isVideoTexture!==!0,ce=de.__version===void 0||ee===!0,Pe=le.dataReady,Xe=T(w,Z);if(w.isDepthTexture)$=b(w.format===Xi,w.type),ce&&(oe?t.texStorage2D(i.TEXTURE_2D,1,$,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,$,Z.width,Z.height,0,he,D,null));else if(w.isDataTexture)if(ue.length>0){oe&&ce&&t.texStorage2D(i.TEXTURE_2D,Xe,$,ue[0].width,ue[0].height);for(let re=0,De=ue.length;re<De;re++)Y=ue[re],oe?Pe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Y.width,Y.height,he,D,Y.data):t.texImage2D(i.TEXTURE_2D,re,$,Y.width,Y.height,0,he,D,Y.data);w.generateMipmaps=!1}else oe?(ce&&t.texStorage2D(i.TEXTURE_2D,Xe,$,Z.width,Z.height),Pe&&rn(w,Z,he,D)):t.texImage2D(i.TEXTURE_2D,0,$,Z.width,Z.height,0,he,D,Z.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){oe&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,$,ue[0].width,ue[0].height,Z.depth);for(let re=0,De=ue.length;re<De;re++)if(Y=ue[re],w.format!==Yn)if(he!==null)if(oe){if(Pe)if(w.layerUpdates.size>0){let qe=Du(Y.width,Y.height,w.format,w.type);for(let be of w.layerUpdates){let mt=Y.data.subarray(be*qe/Y.data.BYTES_PER_ELEMENT,(be+1)*qe/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,be,Y.width,Y.height,1,he,mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Y.width,Y.height,Z.depth,he,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,$,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Y.width,Y.height,Z.depth,he,D,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,$,Y.width,Y.height,Z.depth,0,he,D,Y.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{oe&&ce&&t.texStorage2D(i.TEXTURE_2D,Xe,$,ue[0].width,ue[0].height);for(let re=0,De=ue.length;re<De;re++)Y=ue[re],w.format!==Yn?he!==null?oe?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,Y.width,Y.height,he,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,re,$,Y.width,Y.height,0,Y.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Pe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Y.width,Y.height,he,D,Y.data):t.texImage2D(i.TEXTURE_2D,re,$,Y.width,Y.height,0,he,D,Y.data)}else if(w.isDataArrayTexture)if(oe){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,$,Z.width,Z.height,Z.depth),Pe)if(w.layerUpdates.size>0){let re=Du(Z.width,Z.height,w.format,w.type);for(let De of w.layerUpdates){let qe=Z.data.subarray(De*re/Z.data.BYTES_PER_ELEMENT,(De+1)*re/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,De,Z.width,Z.height,1,he,D,qe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,he,D,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,Z.width,Z.height,Z.depth,0,he,D,Z.data);else if(w.isData3DTexture)oe?(ce&&t.texStorage3D(i.TEXTURE_3D,Xe,$,Z.width,Z.height,Z.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,he,D,Z.data)):t.texImage3D(i.TEXTURE_3D,0,$,Z.width,Z.height,Z.depth,0,he,D,Z.data);else if(w.isFramebufferTexture){if(ce)if(oe)t.texStorage2D(i.TEXTURE_2D,Xe,$,Z.width,Z.height);else{let re=Z.width,De=Z.height;for(let qe=0;qe<Xe;qe++)t.texImage2D(i.TEXTURE_2D,qe,$,re,De,0,he,D,null),re>>=1,De>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let re=i.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),Z.parentNode!==re){re.appendChild(Z),u.add(w),re.onpaint=De=>{let qe=De.changedElements;for(let be of u)qe.includes(be.image)&&(be.needsUpdate=!0)},re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{let qe=i.RGBA,be=i.RGBA,mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qe,be,mt,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(oe&&ce){let re=Ve(ue[0]);t.texStorage2D(i.TEXTURE_2D,Xe,$,re.width,re.height)}for(let re=0,De=ue.length;re<De;re++)Y=ue[re],oe?Pe&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,he,D,Y):t.texImage2D(i.TEXTURE_2D,re,$,he,D,Y);w.generateMipmaps=!1}else if(oe){if(ce){let re=Ve(Z);t.texStorage2D(i.TEXTURE_2D,Xe,$,re.width,re.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,D,Z)}else t.texImage2D(i.TEXTURE_2D,0,$,he,D,Z);M(w)&&w.mipmapsAutoUpdate===!0&&y(se),de.__version=le.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function An(A,w,X){if(w.image.length!==6)return;let se=ft(A,w),ee=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+X);let le=n.get(ee);if(ee.version!==le.__version||se===!0){t.activeTexture(i.TEXTURE0+X);let de=Ke.getPrimaries(Ke.workingColorSpace),J=w.colorSpace===Dt?null:Ke.getPrimaries(w.colorSpace),Z=w.colorSpace===Dt||de===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let he=w.isCompressedTexture||w.image[0].isCompressedTexture,D=w.image[0]&&w.image[0].isDataTexture,$=[];for(let be=0;be<6;be++)!he&&!D?$[be]=v(w.image[be],!0,s.maxCubemapSize):$[be]=D?w.image[be].image:w.image[be],$[be]=Ue(w,$[be]);let Y=$[0],ue=r.convert(w.format,w.colorSpace),oe=r.convert(w.type),ce=S(w.internalFormat,ue,oe,w.normalized,w.colorSpace),Pe=w.isVideoTexture!==!0,Xe=le.__version===void 0||se===!0,re=ee.dataReady,De=T(w,Y);ot(i.TEXTURE_CUBE_MAP,w);let qe;if(w.isDepthTexture){if(ce=b(w.format===Xi,w.type),Xe)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ce,Y.width,Y.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ce,Y.width,Y.height,0,ue,oe,null)}else if(he){Pe&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,ce,Y.width,Y.height);for(let be=0;be<6;be++){qe=$[be].mipmaps;for(let mt=0;mt<qe.length;mt++){let Yt=qe[mt];w.format!==Yn?ue!==null?Pe?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,mt,0,0,Yt.width,Yt.height,ue,Yt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,mt,ce,Yt.width,Yt.height,0,Yt.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,mt,0,0,Yt.width,Yt.height,ue,oe,Yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,mt,ce,Yt.width,Yt.height,0,ue,oe,Yt.data)}}}else{if(qe=w.mipmaps,Pe&&Xe){qe.length>0&&De++;let be=Ve($[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,ce,be.width,be.height)}for(let be=0;be<6;be++)if(D){Pe?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,$[be].width,$[be].height,ue,oe,$[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ce,$[be].width,$[be].height,0,ue,oe,$[be].data);for(let mt=0;mt<qe.length;mt++){let ns=qe[mt].image[be].image;Pe?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,mt+1,0,0,ns.width,ns.height,ue,oe,ns.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,mt+1,ce,ns.width,ns.height,0,ue,oe,ns.data)}}else{Pe?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ue,oe,$[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ce,ue,oe,$[be]);for(let mt=0;mt<qe.length;mt++){let Yt=qe[mt];Pe?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,mt+1,0,0,ue,oe,Yt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,mt+1,ce,ue,oe,Yt.image[be])}}}M(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),le.__version=ee.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Et(A,w,X,se,ee,le){let de=r.convert(X.format,X.colorSpace),J=r.convert(X.type),Z=S(X.internalFormat,de,J,X.normalized,X.colorSpace),he=n.get(w),D=n.get(X);if(D.__renderTarget=w,!he.__hasExternalTextures){let $=Math.max(1,w.width>>le),Y=Math.max(1,w.height>>le);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,le,Z,$,Y,w.depth,0,de,J,null):t.texImage2D(ee,le,Z,$,Y,0,de,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),me(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ee,D.__webglTexture,0,Tt(w)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,ee,D.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ci(A,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,A),w.depthBuffer){let se=w.depthTexture,ee=se&&se.isDepthTexture?se.type:null,le=b(w.stencilBuffer,ee),de=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(w),le,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(w),le,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,le,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,A)}else{let se=w.textures;for(let ee=0;ee<se.length;ee++){let le=se[ee],de=r.convert(le.format,le.colorSpace),J=r.convert(le.type),Z=S(le.internalFormat,de,J,le.normalized,le.colorSpace);me(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(w),Z,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(w),Z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Z,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Kt(A,w,X){let se=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(w.depthTexture);ee.__renderTarget=w;let le=se?w.depthTexture.image[0]:w.depthTexture.image;(!ee.__webglTexture||le.width!==w.width||le.height!==w.height)&&(le.width=w.width,le.height=w.height,w.depthTexture.needsUpdate=!0),se?ae(w.depthTexture,0):ie(w.depthTexture,0);let de=ee.__webglTexture,J=Tt(w),Z=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,he=w.depthTexture.format===Xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ui)me(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,Z,de,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,he,Z,de,0);else if(w.depthTexture.format===Xi)me(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,Z,de,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,he,Z,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gn(A){let w=n.get(A),X=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let se=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),se){let ee=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),w.__depthDisposeCallback=ee}w.__boundDepthTexture=se}if(A.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let se=0;se<6;se++)Kt(w.__webglFramebuffer[se],A,se);else A.texture.mipmaps.length>0?Kt(w.__webglFramebuffer[0],A,0):Kt(w.__webglFramebuffer,A,0);else if(X){w.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[se]),w.__webglDepthbuffer[se]===void 0)w.__webglDepthbuffer[se]=i.createRenderbuffer(),ci(w.__webglDepthbuffer[se],A,!1);else{let ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=w.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,le)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ci(w.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Vn(A,w,X){let se=n.get(A);w!==void 0&&Et(se.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Gn(A)}function Wn(A){let w=A.texture,X=n.get(A),se=n.get(w);A.addEventListener("dispose",N),P(A);let ee=A.textures,le=A.isWebGLCubeRenderTarget===!0,de=ee.length>1;if(de||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=w.version,a.memory.textures++),le){X.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps.length>0){X.__webglFramebuffer[J]=[];for(let Z=0;Z<w.mipmaps.length;Z++)X.__webglFramebuffer[J][Z]=i.createFramebuffer()}else X.__webglFramebuffer[J]=i.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)X.__webglFramebuffer[J]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(de)for(let J=0,Z=ee.length;J<Z;J++){let he=n.get(ee[J]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&me(A)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let Z=ee[J];X.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[J]);let he=r.convert(Z.format,Z.colorSpace),D=r.convert(Z.type),$=S(Z.internalFormat,he,D,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),Y=Tt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,$,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,X.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),ci(X.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),ot(i.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)Et(X.__webglFramebuffer[J][Z],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else Et(X.__webglFramebuffer[J],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(de){for(let J=0,Z=ee.length;J<Z;J++){let he=ee[J],D=n.get(he),$=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,D.__webglTexture),ot($,he),Et(X.__webglFramebuffer,A,he,i.COLOR_ATTACHMENT0+J,$,0),M(he)&&y($)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,se.__webglTexture),ot(J,w),w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)Et(X.__webglFramebuffer[Z],A,w,i.COLOR_ATTACHMENT0,J,Z);else Et(X.__webglFramebuffer,A,w,i.COLOR_ATTACHMENT0,J,0);M(w)?y(J):w.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Gn(A)}function U(A){let w=A.textures;for(let X=0,se=w.length;X<se;X++){let ee=w[X];if(M(ee)&&ee.mipmapsAutoUpdate===!0){let le=_(A),de=n.get(ee).__webglTexture;t.bindTexture(le,de),y(le),t.unbindTexture()}}}let qn=[];function St(A){if(A.samples>0){if(me(A)===!1){let w=A.textures,X=A.width,se=A.height,ee=i.COLOR_BUFFER_BIT,le=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(A),J=w.length>1;if(J)for(let he=0;he<w.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let he=0;he<w.length;he++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[he]);let D=n.get(w[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,X,se,0,0,X,se,ee,i.NEAREST),l===!0&&(qn.length=0,qn.push(i.COLOR_ATTACHMENT0+he),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&qn.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let he=0;he<w.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,de.__webglColorRenderbuffer[he]);let D=n.get(w[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let w=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Tt(A){return Math.min(s.maxSamples,A.samples)}function me(A){let w=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Gt(A){let w=a.render.frame;h.get(A)!==w&&(h.set(A,w),A.update())}function Ue(A,w){let X=A.colorSpace,se=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||X!==$t&&X!==Dt&&(Ke.getTransfer(X)===dt?(se!==Yn||ee!==In)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",X)),w}function Ve(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=z,this.getTextureUnits=Q,this.setTextureUnits=te,this.setTexture2D=ie,this.setTexture2DArray=xe,this.setTexture3D=ye,this.setTextureCube=ae,this.rebindTextures=Vn,this.setupRenderTarget=Wn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Gn,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=me,this.dispose=W}function X_(i,e){function t(n,s=Dt){let r,a=Ke.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===du)return i.BYTE;if(n===pu)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===Bl)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===xu)return i.ALPHA;if(n===bu)return i.RGB;if(n===Yn)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===Gl)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===bs)return i.RG;if(n===Wl)return i.RG_INTEGER;if(n===ql)return i.RGBA_INTEGER;if(n===Ja||n===Za||n===$a||n===Qa)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===jl||n===Kl||n===Yl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jl||n===Zl||n===$l||n===Ql||n===ec||n===eo||n===tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jl||n===Zl)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$l)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ql)return r.COMPRESSED_R11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===eo)return r.COMPRESSED_RG11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ic)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ac)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gc||n===xc||n===bc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===gc)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===_c||n===to||n===yc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var j_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K_=`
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

}`,Gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nt({vertexShader:j_,fragmentShader:K_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends fi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new Gu,m={},v=t.getContextAttributes(),M=null,y=null,_=[],S=[],b=new Re,T=null,P=null,R=new Wt;R.viewport=new et;let C=new Wt;C.viewport=new et;let N=[R,C],B=new Fl,L=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ie=_[V];return ie===void 0&&(ie=new Ir,_[V]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(V){let ie=_[V];return ie===void 0&&(ie=new Ir,_[V]=ie),ie.getGripSpace()},this.getHand=function(V){let ie=_[V];return ie===void 0&&(ie=new Ir,_[V]=ie),ie.getHandSpace()};function k(V){let ie=S.indexOf(V.inputSource);if(ie===-1)return;let xe=_[ie];xe!==void 0&&(xe.update(V.inputSource,V.frame,c||a),xe.dispatchEvent({type:V.type,data:V.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",G);for(let V=0;V<_.length;V++){let ie=S[V];ie!==null&&(S[V]=null,_[V].disconnect(ie))}L=null,W=null,p.reset();for(let V in m)delete m[V];if(e.setRenderTarget(M),d=null,f=null,u=null,s=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(b.width,b.height,!1),P!==null){let V=P.camera;V.fov=P.fov,V.zoom=P.zoom,V.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,ye=null,ae=null;v.depth&&(ae=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=v.stencil?Xi:Ui,ye=v.stencil?js:ii);let ke={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ke),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Mn(f.textureWidth,f.textureHeight,{format:Yn,type:In,depthTexture:new zi(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let xe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Mn(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:In,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(V){for(let ie=0;ie<V.removed.length;ie++){let xe=V.removed[ie],ye=S.indexOf(xe);ye>=0&&(S[ye]=null,_[ye].disconnect(xe))}for(let ie=0;ie<V.added.length;ie++){let xe=V.added[ie],ye=S.indexOf(xe);if(ye===-1){for(let ke=0;ke<_.length;ke++)if(ke>=S.length){S.push(xe),ye=ke;break}else if(S[ke]===null){S[ke]=xe,ye=ke;break}if(ye===-1)break}let ae=_[ye];ae&&ae.connect(xe)}}function O(V,ie){ie===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ie.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ie=V.near,xe=V.far;p.texture!==null&&(p.depthNear>0&&(ie=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),B.near=C.near=R.near=ie,B.far=C.far=R.far=xe,(L!==B.near||W!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,W=B.far),B.layers.mask=V.layers.mask|6,R.layers.mask=B.layers.mask&-5,C.layers.mask=B.layers.mask&-3;let ye=V.parent,ae=B.cameras;O(B,ye);for(let ke=0;ke<ae.length;ke++)O(ae[ke],ye);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&V.isPerspectiveCamera&&(P={camera:V,fov:V.fov,zoom:V.zoom}),z(V,B,ye)};function z(V,ie,xe){xe===null?V.matrix.copy(ie.matrixWorld):(V.matrix.copy(xe.matrixWorld),V.matrix.invert(),V.matrix.multiply(ie.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ie.projectionMatrix),V.projectionMatrixInverse.copy(ie.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Us*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(V){return m[V]};let Q=null;function te(V,ie){if(h=ie.getViewerPose(c||a),g=ie,h!==null){let xe=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ye=!1;xe.length!==B.cameras.length&&(B.cameras.length=0,ye=!0);for(let Le=0;Le<xe.length;Le++){let ot=xe[Le],ft=null;if(d!==null)ft=d.getViewport(ot);else{let rn=u.getViewSubImage(f,ot);ft=rn.viewport,Le===0&&(e.setRenderTargetTextures(y,rn.colorTexture,rn.depthStencilTexture),e.setRenderTarget(y))}let Ze=N[Le];Ze===void 0&&(Ze=new Wt,Ze.layers.enable(Le),Ze.viewport=new et,N[Le]=Ze),Ze.matrix.fromArray(ot.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(ot.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(ft.x,ft.y,ft.width,ft.height),Le===0&&(B.matrix.copy(Ze.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ye===!0&&B.cameras.push(Ze)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Le=u.getDepthInformation(xe[0]);Le&&Le.isValid&&Le.texture&&p.init(Le,s.renderState)}if(ae&&ae.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Le=0;Le<xe.length;Le++){let ot=xe[Le].camera;if(ot){let ft=m[ot];ft||(ft=new Ua,m[ot]=ft);let Ze=u.getCameraImage(ot);ft.sourceTexture=Ze}}}}for(let xe=0;xe<_.length;xe++){let ye=S[xe],ae=_[xe];ye!==null&&ae!==void 0&&ae.update(ye,ie,c||a)}Q&&Q(V,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let ne=new wm;ne.setAnimationLoop(te),this.setAnimationLoop=function(V){Q=V},this.dispose=function(){}}},Y_=new Fe,Fm=new He;Fm.set(-1,0,0,0,1,0,0,0,1);function J_(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Pu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,M,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ln&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ln&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),M=v.envMap,y=v.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Fm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z_(i,e,t,n){let s={},r={};function a(v,M){let y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function o(v,M){let y=s[v.id];y===void 0&&(g(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",p));let _=M.program;n.updateUBOMapping(v,_);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let M=i.createBuffer(),y=v.__size,_=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,_),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],y=v.uniforms,_=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,b=y.length;S<b;S++){let T=y[S];if(Array.isArray(T))for(let P=0,R=T.length;P<R;P++)h(T[P],S,P,_);else h(T,S,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,y,_){if(f(v,M,y,_)===!0){let S=v.__offset,b=v.value;if(Array.isArray(b)){let T=0;for(let P=0;P<b.length;P++){let R=b[P],C=x(R,!0);u(R,v.__data,T),T+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function f(v,M,y,_){let S=v.value,b=M+"_"+y;if(Array.isArray(S)){_[b]===void 0&&(_[b]=[]);let T=_[b],P=!1;for(let R=0;R<S.length;R++)d(S[R],T,R)===!0&&(P=!0);return P}return d(S,_,b)}function d(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let _=M[y];if(typeof v=="number"||typeof v=="boolean"){if(_!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(_.equals(v)===!1)return _.copy(v),!0}}return!1}function g(v){let M=v.uniforms,y=0,_=16;for(let b=0,T=M.length;b<T;b++){let P=Array.isArray(M[b])?M[b]:[M[b]];for(let R=0,C=P.length;R<C;R++){let N=P[R],B=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(M[b])||Array.isArray(N.value),W=y;for(let H=0,G=B.length;H<G;H++){let O=B[H],z=x(O,L),Q=y%_,te=Q%z.boundary,ne=Q+te;y+=te,ne!==0&&_-ne<z.storage&&(y+=_-ne),H===0&&(W=y),y+=z.storage}let k=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new k((y-W)/Float32Array.BYTES_PER_ELEMENT),N.__offset=W}}let S=y%_;return S>0&&(y+=_-S),v.__size=y,v.__cache={},this}function x(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let M=v.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var $_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function Q_(){return vi===null&&(vi=new ps($_,16,16,bs,si),vi.name="DFG_LUT",vi.minFilter=Pt,vi.magFilter=Pt,vi.wrapS=jn,vi.wrapT=jn,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var Ac=class{constructor(e={}){let{canvas:t=Yp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=In}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=d,p=new Set([ql,Wl,Vl]),m=new Set([In,ii,qr,js,zl,Hl]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},_=null,S=null,b=[],T=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,N=null,B=null,L=null,W=null;this._outputColorSpace=Vt;let k=0,H=0,G=null,O=-1,z=null,Q=new et,te=new et,ne=null,V=new Oe(0),ie=0,xe=t.width,ye=t.height,ae=1,ke=null,bt=null,Le=new et(0,0,xe,ye),ot=new et(0,0,xe,ye),ft=!1,Ze=new ms,rn=new yl,Ht=!1,An=!1,Et=new Fe,ci=new I,Kt=new et,Gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vn=!1;function Wn(){return G===null?ae:1}let U=n;function qn(E,F){return t.getContext(E,F)}let St,Tt,me,Gt,Ue,Ve,A,w,X,se,ee,le,de,J,Z,he,D,$,Y,ue,oe,ce,Pe;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",be,!1),U===null){let F="webgl2";if(U=qn(F,E),U===null)throw qn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(E){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Be("WebGLRenderer: "+E.message),E}function Xe(){St=new hv(U),St.init(),oe=new X_(U,St),Tt=new Qb(U,St,e,oe),me=new W_(U,St),Tt.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),B=U.createFramebuffer(),L=U.createFramebuffer(),W=U.createFramebuffer(),Gt=new dv(U),Ue=new P_,Ve=new q_(U,St,me,Ue,Tt,oe,Gt),A=new cv(R),w=new m1(U),ce=new Zb(U,w),X=new uv(U,w,Gt,ce),se=new mv(U,X,w,ce,Gt),$=new pv(U,Tt,Ve),Z=new ev(Ue),ee=new C_(R,A,St,Tt,ce,Z),le=new J_(R,Ue),de=new L_,J=new k_(St),D=new Jb(R,A,me,se,g,l),he=new V_(R,se,Tt),Pe=new Z_(U,Gt,Tt,me),Y=new $b(U,St,Gt),ue=new fv(U,St,Gt),Gt.programs=ee.programs,R.capabilities=Tt,R.extensions=St,R.properties=Ue,R.renderLists=de,R.shadowMap=he,R.state=me,R.info=Gt}x!==In&&(P=new xv(x,t.width,t.height,o,s,r));let re=new Vu(R,U);this.xr=re,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=St.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=St.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(E){E!==void 0&&(ae=E,this.setSize(xe,ye,!1))},this.getSize=function(E){return E.set(xe,ye)},this.setSize=function(E,F,K=!0){if(re.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=E,ye=F,t.width=Math.floor(E*ae),t.height=Math.floor(F*ae),K===!0&&(t.style.width=E+"px",t.style.height=F+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(xe*ae,ye*ae).floor()},this.setDrawingBufferSize=function(E,F,K){xe=E,ye=F,ae=K,t.width=Math.floor(E*K),t.height=Math.floor(F*K),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(x===In){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Q)},this.getViewport=function(E){return E.copy(Le)},this.setViewport=function(E,F,K,q){E.isVector4?Le.set(E.x,E.y,E.z,E.w):Le.set(E,F,K,q),me.viewport(Q.copy(Le).multiplyScalar(Wn()).round())},this.getScissor=function(E){return E.copy(ot)},this.setScissor=function(E,F,K,q){E.isVector4?ot.set(E.x,E.y,E.z,E.w):ot.set(E,F,K,q),me.scissor(te.copy(ot).multiplyScalar(Wn()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(E){me.setScissorTest(ft=E)},this.setOpaqueSort=function(E){ke=E},this.setTransparentSort=function(E){bt=E},this.getClearColor=function(E){return E.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,K=!0){let q=0;if(E){let j=!1;if(G!==null){let pe=G.texture.format;j=p.has(pe)}if(j){let pe=G.texture.type,Se=m.has(pe),fe=D.getClearColor(),_e=D.getClearAlpha(),Ae=fe.r,We=fe.g,$e=fe.b;Se?(v[0]=Ae,v[1]=We,v[2]=$e,v[3]=_e,U.clearBufferuiv(U.COLOR,0,v)):(M[0]=Ae,M[1]=We,M[2]=$e,M[3]=_e,U.clearBufferiv(U.COLOR,0,M))}else q|=U.COLOR_BUFFER_BIT}F&&(q|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),D.dispose(),de.dispose(),J.dispose(),Ve.dispose(),Ue.dispose(),A.dispose(),se.dispose(),X.dispose(),ce.dispose(),Pe.dispose(),ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",pd),re.removeEventListener("sessionend",md),As.stop()};function De(E){E.preventDefault(),Ea("WebGLRenderer: Context Lost."),C=!0}function qe(){Ea("WebGLRenderer: Context Restored."),C=!1;let E=Gt.autoReset,F=he.enabled,K=he.autoUpdate,q=he.needsUpdate,j=he.type;Xe(),Gt.autoReset=E,he.enabled=F,he.autoUpdate=K,he.needsUpdate=q,he.type=j}function be(E){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function mt(E){let F=E.target;F.removeEventListener("dispose",mt),Yt(F)}function Yt(E){ns(E),Ue.remove(E)}function ns(E){let F=Ue.get(E).programs;F!==void 0&&(F.forEach(function(K){ee.releaseProgram(K)}),E.isShaderMaterial&&ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,K,q,j,pe){F===null&&(F=Gn);let Se=j.isMesh&&j.matrixWorld.determinantAffine()<0,fe=cg(E,F,K,q,j);me.setMaterial(q,Se);let _e=K.index,Ae=1;if(q.wireframe===!0){if(_e=X.getWireframeAttribute(K),_e===void 0)return;Ae=2}let We=K.drawRange,$e=K.attributes.position,Te=We.start*Ae,Qe=(We.start+We.count)*Ae;pe!==null&&(Te=Math.max(Te,pe.start*Ae),Qe=Math.min(Qe,(pe.start+pe.count)*Ae)),_e!==null?(Te=Math.max(Te,0),Qe=Math.min(Qe,_e.count)):$e!=null&&(Te=Math.max(Te,0),Qe=Math.min(Qe,$e.count));let Ut=Qe-Te;if(Ut<0||Ut===1/0)return;ce.setup(j,q,fe,K,_e);let yt,vt=Y;if(_e!==null&&(yt=w.get(_e),vt=ue,vt.setIndex(yt)),j.isMesh)q.wireframe===!0?(me.setLineWidth(q.wireframeLinewidth*Wn()),vt.setMode(U.LINES)):vt.setMode(U.TRIANGLES);else if(j.isLine){let un=q.linewidth;un===void 0&&(un=1),me.setLineWidth(un*Wn()),j.isLineSegments?vt.setMode(U.LINES):j.isLineLoop?vt.setMode(U.LINE_LOOP):vt.setMode(U.LINE_STRIP)}else j.isPoints?vt.setMode(U.POINTS):j.isSprite&&vt.setMode(U.TRIANGLES);if(j.isBatchedMesh)if(St.get("WEBGL_multi_draw"))vt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let un=j._multiDrawStarts,we=j._multiDrawCounts,_n=j._multiDrawCount,ct=_e?w.get(_e).bytesPerElement:1,Rs=Ue.get(q).currentProgram.getUniforms();for(let fn=0;fn<_n;fn++)Rs.setValue(U,"_gl_DrawID",fn),vt.render(un[fn]/ct,we[fn])}else if(j.isInstancedMesh)vt.renderInstances(Te,Ut,j.count);else if(K.isInstancedBufferGeometry){let un=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,we=Math.min(K.instanceCount,un);vt.renderInstances(Te,Ut,we)}else vt.render(Te,Ut)};function dd(E,F,K,q){N!==null&&E.isNodeMaterial&&N.setObject(q,E),Ht===!0&&Z.setState(E,K,!1),E.transparent===!0&&E.side===xt&&E.forceSinglePass===!1?(E.side=ln,E.needsUpdate=!0,ha(E,F,q),E.side=gi,E.needsUpdate=!0,ha(E,F,q),E.side=xt):ha(E,F,q)}this.compile=function(E,F,K=null){K===null&&(K=E),N!==null&&N.renderStart(E,F,K),S=J.get(K),S.init(F),T.push(S),K.traverseVisible(function(j){j.isLight&&j.layers.test(F.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),E!==K&&E.traverseVisible(function(j){j.isLight&&j.layers.test(F.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),An=this.localClippingEnabled,Ht=Z.init(this.clippingPlanes,An),Ht===!0&&Z.setGlobalState(this.clippingPlanes,F),N!==null&&he.render(S.state.shadowsArray,K,F);let q=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let pe=j.material;if(pe)if(Array.isArray(pe))for(let Se=0;Se<pe.length;Se++){let fe=pe[Se];dd(fe,K,F,j),q.add(fe)}else dd(pe,K,F,j),q.add(pe)}),S=T.pop(),N!==null&&N.renderEnd(),q},this.compileAsync=function(E,F,K=null){let q=this.compile(E,F,K);return new Promise(j=>{function pe(){if(q.forEach(function(Se){let _e=Ue.get(Se).currentProgram;(_e===void 0||_e.isReady())&&q.delete(Se)}),q.size===0){j(E);return}setTimeout(pe,10)}St.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let hh=null;function og(E){hh&&hh(E)}function pd(){As.stop()}function md(){As.start()}let As=new wm;As.setAnimationLoop(og),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(E){hh=E,re.setAnimationLoop(E),E===null?As.stop():As.start()},re.addEventListener("sessionstart",pd),re.addEventListener("sessionend",md),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(E,F);let K=re.enabled===!0&&re.isPresenting===!0,q=P!==null&&(G===null||K)&&P.begin(R,G);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(F),F=re.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,F,G),S=J.get(E,T.length),S.init(F),S.state.textureUnits=Ve.getTextureUnits(),T.push(S),Et.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?rn.setFromArrayCamera(F):Ze.setFromProjectionMatrix(Et,Kn,F.reversedDepth),An=this.localClippingEnabled,Ht=Z.init(this.clippingPlanes,An),_=de.get(E,b.length),_.init(),b.push(_),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Se=R.xr.getDepthSensingMesh();Se!==null&&uh(Se,F,-1/0,R.sortObjects)}uh(E,F,0,R.sortObjects),_.finish(),N!==null&&N.updateLights(S.state.lightsArray),R.sortObjects===!0&&_.sort(ke,bt),Vn=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Vn&&D.addToRenderList(_,E),this.info.autoReset===!0&&this.info.reset(),Ht===!0&&Z.beginShadows();let j=S.state.shadowsArray;if(he.render(j,E,F),Ht===!0&&Z.endShadows(),(q&&P.hasRenderPass())===!1){let Se=_.opaque,fe=_.transmissive;if(S.setupLights(),F.isArrayCamera){let _e=F.cameras;if(fe.length>0)for(let Ae=0,We=_e.length;Ae<We;Ae++){let $e=_e[Ae];xd(Se,fe,E,$e)}Vn&&D.render(E);for(let Ae=0,We=_e.length;Ae<We;Ae++){let $e=_e[Ae];gd(_,E,$e,$e.viewport)}}else fe.length>0&&xd(Se,fe,E,F),Vn&&D.render(E),gd(_,E,F)}G!==null&&H===0&&(Ve.updateMultisampleRenderTarget(G),Ve.updateRenderTargetMipmap(G)),q&&P.end(R),E.isScene===!0&&E.onAfterRender(R,E,F),ce.resetDefaultState(),O=-1,z=null,T.pop(),T.length>0?(S=T[T.length-1],Ve.setTextureUnits(S.state.textureUnits),Ht===!0&&Z.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,b.pop(),b.length>0?_=b[b.length-1]:_=null,N!==null&&N.renderEnd()};function uh(E,F,K,q){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Se=F.isArrayCamera?rn:Ze;if(!E.frustumCulled||E.intersectsFrustum(Se)){q&&Kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Et);let fe=se.update(E),_e=E.material;_e.visible&&_.push(E,fe,_e,K,Kt.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let Se=F.isArrayCamera?rn:Ze;if(!E.frustumCulled||E.intersectsFrustum(Se)){let fe=se.update(E),_e=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Kt.copy(E.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Kt.copy(fe.boundingSphere.center)),Kt.applyMatrix4(E.matrixWorld).applyMatrix4(Et)),Array.isArray(_e)){let Ae=fe.groups;for(let We=0,$e=Ae.length;We<$e;We++){let Te=Ae[We],Qe=_e[Te.materialIndex];Qe&&Qe.visible&&_.push(E,fe,Qe,K,Kt.z,Te,F)}}else _e.visible&&_.push(E,fe,_e,K,Kt.z,null,F)}}}let pe=E.children;for(let Se=0,fe=pe.length;Se<fe;Se++)uh(pe[Se],F,K,q)}function gd(E,F,K,q){let{opaque:j,transmissive:pe,transparent:Se}=E;S.setupLightsView(K),Ht===!0&&Z.setGlobalState(R.clippingPlanes,K),q&&me.viewport(Q.copy(q)),j.length>0&&Do(j,F,K),pe.length>0&&Do(pe,F,K),Se.length>0&&Do(Se,F,K),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function xd(E,F,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let Te=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new Mn(1,1,{generateMipmaps:!0,type:Te?si:In,minFilter:En,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let pe=S.state.transmissionRenderTarget[q.id],Se=q.viewport||Q;pe.setSize(Se.z*R.transmissionResolutionScale,Se.w*R.transmissionResolutionScale);let fe=R.getRenderTarget(),_e=R.getActiveCubeFace(),Ae=R.getActiveMipmapLevel();R.setRenderTarget(pe),R.getClearColor(V),ie=R.getClearAlpha(),ie<1&&R.setClearColor(16777215,.5),R.clear(),Vn&&D.render(K);let We=R.toneMapping;R.toneMapping=xi;let $e=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),Ht===!0&&Z.setGlobalState(R.clippingPlanes,q),Do(E,K,q),Ve.updateMultisampleRenderTarget(pe),Ve.updateRenderTargetMipmap(pe),St.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Qe=0,Ut=F.length;Qe<Ut;Qe++){let yt=F[Qe],{object:vt,geometry:un,material:we,group:_n}=yt;if(we.side===xt&&vt.layers.test(q.layers)){let ct=we.side;we.side=ln,we.needsUpdate=!0,bd(vt,K,q,un,we,_n),we.side=ct,we.needsUpdate=!0,Te=!0}}Te===!0&&(Ve.updateMultisampleRenderTarget(pe),Ve.updateRenderTargetMipmap(pe))}R.setRenderTarget(fe,_e,Ae),R.setClearColor(V,ie),$e!==void 0&&(q.viewport=$e),R.toneMapping=We}function Do(E,F,K){let q=F.isScene===!0?F.overrideMaterial:null;for(let j=0,pe=E.length;j<pe;j++){let Se=E[j],{object:fe,geometry:_e,group:Ae}=Se,We=Se.material;We.allowOverride===!0&&q!==null&&(We=q),fe.layers.test(K.layers)&&bd(fe,F,K,_e,We,Ae)}}function bd(E,F,K,q,j,pe){N!==null&&j.isNodeMaterial&&N.setObject(E,j),E.onBeforeRender(R,F,K,q,j,pe),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(R,F,K,q,E,pe),j.transparent===!0&&j.side===xt&&j.forceSinglePass===!1?(j.side=ln,j.needsUpdate=!0,R.renderBufferDirect(K,F,q,j,E,pe),j.side=gi,j.needsUpdate=!0,R.renderBufferDirect(K,F,q,j,E,pe),j.side=xt):R.renderBufferDirect(K,F,q,j,E,pe),E.onAfterRender(R,F,K,q,j,pe)}function vd(E){let F=0;for(let K of E)K.texture!==null&&F++;return F}function ha(E,F,K){F.isScene!==!0&&(F=Gn);let q=Ue.get(E),j=S.state.lights,pe=S.state.shadowsArray,Se=j.state.version,fe=ee.getParameters(E,j.state,pe,F,K,S.state.lightProbeGridArray),_e=ee.getProgramCacheKey(fe),Ae=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,q.fog=F.fog;let We=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=A.get(E.envMap||q.environment,We),q.envMapRotation=q.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ae===void 0&&(E.addEventListener("dispose",mt),Ae=new Map,q.programs=Ae,q.programVariants=new Map);let $e=Ae.get(_e);if($e!==void 0){if(q.currentProgram===$e&&q.lightsStateVersion===Se)return yd(E,fe),$e}else fe.uniforms=ee.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,K,fe),E.onBeforeCompile(fe,R),$e=ee.acquireProgram(fe,_e),Ae.set(_e,$e),q.uniforms=fe.uniforms;let Te=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Te.clippingPlanes=Z.uniform),yd(E,fe),q.needsLights=ug(E),q.lightsStateVersion=Se,q.needsLights&&(Te.ambientLightColor.value=j.state.ambient,Te.lightProbe.value=j.state.probe,Te.sunLights.value=j.state.sun,Te.sunLightShadows.value=j.state.sunShadow,Te.directionalLights.value=j.state.directional,Te.directionalLightShadows.value=j.state.directionalShadow,Te.spotLights.value=j.state.spot,Te.spotLightShadows.value=j.state.spotShadow,Te.rectAreaLights.value=j.state.rectArea,Te.ltc_1.value=j.state.rectAreaLTC1,Te.ltc_2.value=j.state.rectAreaLTC2,Te.pointLights.value=j.state.point,Te.pointLightShadows.value=j.state.pointShadow,Te.hemisphereLights.value=j.state.hemi,Te.sunShadowMatrix.value=j.state.sunShadowMatrix,Te.sunShadowCascade.value=j.state.sunShadowCascade,Te.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Te.spotLightMatrix.value=j.state.spotLightMatrix,Te.spotLightMap.value=j.state.spotLightMap,Te.pointShadowMatrix.value=j.state.pointShadowMatrix),q.numLightProbeGrids=vd(S.state.lightProbeGridArray),q.currentProgram=$e,q.uniformsList=null,$e}function lg(E,F,K,q,j){let pe=Ue.get(E),Se=pe.currentProgram.id+","+q+","+j,fe=pe.programVariants.get(Se);return fe===void 0?(fe=ha(E,F,K),pe.programVariants.set(Se,fe)):(pe.currentProgram=fe,pe.uniformsList=null,pe.outputColorSpace=q,pe.toneMapping=j),fe}function _d(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Kr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function yd(E,F){let K=Ue.get(E);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function cg(E,F,K,q,j){F.isScene!==!0&&(F=Gn),Ve.resetTextureUnits();let pe=F.fog,Se=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?F.environment:null,fe=G===null?R.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Ke.workingColorSpace,_e=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ae=A.get(q.envMap||Se,_e),We=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,$e=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Te=!!K.morphAttributes.position,Qe=!!K.morphAttributes.normal,Ut=!!K.morphAttributes.color,yt=xi;q.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(yt=R.toneMapping);let vt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,un=vt!==void 0?vt.length:0,we=Ue.get(q),_n=S.state.lights;if(Ht===!0&&(An===!0||E!==z)){let At=E===z&&q.id===O;Z.setState(q,E,At)}let ct=!1,Rs=!1;q.version===we.__version?we.needsLights&&we.lightsStateVersion!==_n.state.version||j.isBatchedMesh&&we.batching===!1||!j.isBatchedMesh&&we.batching===!0||j.isBatchedMesh&&we.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&we.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&we.instancing===!1||!j.isInstancedMesh&&we.instancing===!0||j.isSkinnedMesh&&we.skinning===!1||!j.isSkinnedMesh&&we.skinning===!0||j.isInstancedMesh&&we.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&we.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&we.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&we.instancingMorph===!1&&j.morphTexture!==null||we.envMap!==Ae||q.fog===!0&&we.fog!==pe||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==Z.numPlanes||we.numIntersection!==Z.numIntersection)||we.vertexAlphas!==We||we.vertexTangents!==$e||we.morphTargets!==Te||we.morphNormals!==Qe||we.morphColors!==Ut||we.morphTargetsCount!==un||we.numLightProbeGrids!==vd(S.state.lightProbeGridArray)?ct=!0:(we.outputColorSpace!==fe||we.toneMapping!==yt)&&(Rs=!0):(ct=!0,we.__version=q.version);let fn=we.currentProgram;(ct===!0||Rs===!0)&&(fn=Rs===!0?lg(q,F,j,fe,yt):ha(q,F,j),N&&q.isNodeMaterial&&N.onUpdateProgram(q,fn,we));let No=!1,is=!1,Cs=!1,st=fn.getUniforms(),an=we.uniforms;if(me.useProgram(fn.program)&&(No=!0,is=!0,Cs=!0),q.id!==O&&(O=q.id,is=!0),No||z!==E){me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),st.setValue(U,"projectionMatrix",E.projectionMatrix),st.setValue(U,"viewMatrix",E.matrixWorldInverse);let Jt=st.map.cameraPosition;Jt!==void 0&&Jt.setValue(U,ci.setFromMatrixPosition(E.matrixWorld)),Tt.logarithmicDepthBuffer&&st.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&st.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),z!==E&&(z=E,is=!0,Cs=!0)}if(we.needsLights&&(_n.state.sunShadowMap.length>0&&st.setValue(U,"sunShadowMap",_n.state.sunShadowMap,Ve),_n.state.directionalShadowMap.length>0&&st.setValue(U,"directionalShadowMap",_n.state.directionalShadowMap,Ve),_n.state.spotShadowMap.length>0&&st.setValue(U,"spotShadowMap",_n.state.spotShadowMap,Ve),_n.state.pointShadowMap.length>0&&st.setValue(U,"pointShadowMap",_n.state.pointShadowMap,Ve)),j.isSkinnedMesh){st.setOptional(U,j,"bindMatrix"),st.setOptional(U,j,"bindMatrixInverse");let At=j.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),st.setValue(U,"boneTexture",At.boneTexture,Ve))}j.isBatchedMesh&&(st.setOptional(U,j,"batchingTexture"),st.setValue(U,"batchingTexture",j._matricesTexture,Ve),st.setOptional(U,j,"batchingIdTexture"),st.setValue(U,"batchingIdTexture",j._indirectTexture,Ve),st.setOptional(U,j,"batchingColorTexture"),j._colorsTexture!==null&&st.setValue(U,"batchingColorTexture",j._colorsTexture,Ve));let Qn=K.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&$.update(j,K,fn),(is||we.receiveShadow!==j.receiveShadow)&&(we.receiveShadow=j.receiveShadow,st.setValue(U,"receiveShadow",j.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&F.environment!==null&&(an.envMapIntensity.value=F.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=Q_()),is){if(st.setValue(U,"toneMappingExposure",R.toneMappingExposure),we.needsLights&&hg(an,Cs),pe&&q.fog===!0&&le.refreshFogUniforms(an,pe),le.refreshMaterialUniforms(an,q,ae,ye,S.state.transmissionRenderTarget[E.id]),we.needsLights&&we.numLightProbeGrids>0){let At=y,Jt=0;for(let Ri of S.state.lightProbeGridArray)Ri.texture!==null&&(At.textures[Jt]=Ri.texture,At.min[Jt]=Ri.boundingBox.min,At.max[Jt]=Ri.boundingBox.max,At.resolution[Jt]=Ri.resolution,Jt++);for(let Ri in At)At[Ri].length=Jt;an.probesSH.value=At.textures,an.probesMin.value=At.min,an.probesMax.value=At.max,an.probesResolution.value=At.resolution}Kr.upload(U,_d(we),an,Ve)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Kr.upload(U,_d(we),an,Ve),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&st.setValue(U,"center",j.center),st.setValue(U,"modelViewMatrix",j.modelViewMatrix),st.setValue(U,"normalMatrix",j.normalMatrix),st.setValue(U,"modelMatrix",j.matrixWorld),q.uniformsGroups!==void 0){let At=q.uniformsGroups;for(let Jt=0,Ri=At.length;Jt<Ri;Jt++){let Sd=At[Jt];Pe.update(Sd,fn),Pe.bind(Sd,fn)}}return fn}function hg(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function ug(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(E,F,K){let q=Ue.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ue.get(E.texture).__webglTexture=F,Ue.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let K=Ue.get(E);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,K=0){G=E,k=F,H=K;let q=null,j=!1,pe=!1;if(E){let fe=Ue.get(E);if(fe.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(U.FRAMEBUFFER,fe.__webglFramebuffer),Q.copy(E.viewport),te.copy(E.scissor),ne=E.scissorTest,me.viewport(Q),me.scissor(te),me.setScissorTest(ne),O=-1;return}else if(fe.__webglFramebuffer===void 0)Ve.setupRenderTarget(E);else if(fe.__hasExternalTextures)Ve.rebindTextures(E,Ue.get(E.texture).__webglTexture,Ue.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let We=E.depthTexture;if(fe.__boundDepthTexture!==We){if(We!==null&&Ue.has(We)&&(E.width!==We.image.width||E.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(E)}}let _e=E.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(pe=!0);let Ae=Ue.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ae[F])?q=Ae[F][K]:q=Ae[F],j=!0):E.samples>0&&Ve.useMultisampledRTT(E)===!1?q=Ue.get(E).__webglMultisampledFramebuffer:Array.isArray(Ae)?q=Ae[K]:q=Ae,Q.copy(E.viewport),te.copy(E.scissor),ne=E.scissorTest}else Q.copy(Le).multiplyScalar(ae).floor(),te.copy(ot).multiplyScalar(ae).floor(),ne=ft;if(K!==0&&(q=B),me.bindFramebuffer(U.FRAMEBUFFER,q)&&me.drawBuffers(E,q),me.viewport(Q),me.scissor(te),me.setScissorTest(ne),j){let fe=Ue.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,fe.__webglTexture,K)}else if(pe){let fe=F;for(let _e=0;_e<E.textures.length;_e++){let Ae=Ue.get(E.textures[_e]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+_e,Ae.__webglTexture,K,fe)}}else if(E!==null&&K!==0){let fe=Ue.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fe.__webglTexture,K)}O=-1};function Md(E){let F=Ue.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=Tt.textureFormatReadable(E.format),F.__typeReadable=Tt.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,K,q,j,pe,Se,fe=0){if(!(E&&E.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se],Array.isArray(_e)&&(_e=_e[0])),_e){me.bindFramebuffer(U.FRAMEBUFFER,_e);try{let Ae=E.textures[fe],We=Ae.format,$e=Ae.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+fe);let Te=Md(Ae);if(Te.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-q&&K>=0&&K<=E.height-j&&U.readPixels(F,K,q,j,oe.convert(We),oe.convert($e),pe)}finally{let Ae=G!==null?Ue.get(G).__webglFramebuffer:null;me.bindFramebuffer(U.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(E,F,K,q,j,pe,Se,fe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se],Array.isArray(_e)&&(_e=_e[0])),_e)if(F>=0&&F<=E.width-q&&K>=0&&K<=E.height-j){me.bindFramebuffer(U.FRAMEBUFFER,_e);let Ae=E.textures[fe],We=Ae.format,$e=Ae.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+fe);let Te=Md(Ae);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Qe),U.bufferData(U.PIXEL_PACK_BUFFER,pe.byteLength,U.STREAM_READ),U.readPixels(F,K,q,j,oe.convert(We),oe.convert($e),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Ut=G!==null?Ue.get(G).__webglFramebuffer:null;me.bindFramebuffer(U.FRAMEBUFFER,Ut);let yt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Zp(U,yt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Qe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Qe),U.deleteSync(yt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,K=0){let q=Math.pow(2,-K),j=Math.floor(E.image.width*q),pe=Math.floor(E.image.height*q),Se=F!==null?F.x:0,fe=F!==null?F.y:0;Ve.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,Se,fe,j,pe),me.unbindTexture()},this.copyTextureToTexture=function(E,F,K=null,q=null,j=0,pe=0){let Se,fe,_e,Ae,We,$e,Te,Qe,Ut,yt=E.isCompressedTexture?E.mipmaps[pe]:E.image;if(K!==null)Se=K.max.x-K.min.x,fe=K.max.y-K.min.y,_e=K.isBox3?K.max.z-K.min.z:1,Ae=K.min.x,We=K.min.y,$e=K.isBox3?K.min.z:0;else{let st=Math.pow(2,-j);Se=Math.floor(yt.width*st),fe=Math.floor(yt.height*st),E.isDataArrayTexture?_e=yt.depth:E.isData3DTexture?_e=Math.floor(yt.depth*st):_e=1,Ae=0,We=0,$e=0}q!==null?(Te=q.x,Qe=q.y,Ut=q.z):(Te=0,Qe=0,Ut=0);let vt=oe.convert(F.format),un=oe.convert(F.type),we;F.isData3DTexture?(Ve.setTexture3D(F,0),we=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ve.setTexture2DArray(F,0),we=U.TEXTURE_2D_ARRAY):(Ve.setTexture2D(F,0),we=U.TEXTURE_2D),me.activeTexture(U.TEXTURE0),me.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),me.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),me.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let _n=me.getParameter(U.UNPACK_ROW_LENGTH),ct=me.getParameter(U.UNPACK_IMAGE_HEIGHT),Rs=me.getParameter(U.UNPACK_SKIP_PIXELS),fn=me.getParameter(U.UNPACK_SKIP_ROWS),No=me.getParameter(U.UNPACK_SKIP_IMAGES);me.pixelStorei(U.UNPACK_ROW_LENGTH,yt.width),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt.height),me.pixelStorei(U.UNPACK_SKIP_PIXELS,Ae),me.pixelStorei(U.UNPACK_SKIP_ROWS,We),me.pixelStorei(U.UNPACK_SKIP_IMAGES,$e);let is=E.isDataArrayTexture||E.isData3DTexture,Cs=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let st=Ue.get(E),an=Ue.get(F),Qn=Ue.get(st.__renderTarget),At=Ue.get(an.__renderTarget);me.bindFramebuffer(U.READ_FRAMEBUFFER,Qn.__webglFramebuffer),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Jt=0;Jt<_e;Jt++)is&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(E).__webglTexture,j,$e+Jt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.get(F).__webglTexture,pe,Ut+Jt)),U.blitFramebuffer(Ae,We,Ae+Se,We+fe,Te,Qe,Te+Se,Qe+fe,U.DEPTH_BUFFER_BIT,U.NEAREST);me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||Ue.has(E)){let st=Ue.get(E),an=Ue.get(F);me.bindFramebuffer(U.READ_FRAMEBUFFER,L),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let Qn=0;Qn<_e;Qn++)is?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,st.__webglTexture,j,$e+Qn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,st.__webglTexture,j),Cs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,an.__webglTexture,pe,Ut+Qn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,an.__webglTexture,pe),j!==0?U.blitFramebuffer(Ae,We,Ae+Se,We+fe,Te,Qe,Te+Se,Qe+fe,U.COLOR_BUFFER_BIT,U.NEAREST):Cs?U.copyTexSubImage3D(we,pe,Te,Qe,Ut+Qn,Ae,We,Se,fe):U.copyTexSubImage2D(we,pe,Te,Qe,Ae,We,Se,fe);me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Cs?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(we,pe,Te,Qe,Ut,Se,fe,_e,vt,un,yt.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(we,pe,Te,Qe,Ut,Se,fe,_e,vt,yt.data):U.texSubImage3D(we,pe,Te,Qe,Ut,Se,fe,_e,vt,un,yt):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pe,Te,Qe,Se,fe,vt,un,yt.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pe,Te,Qe,yt.width,yt.height,vt,yt.data):U.texSubImage2D(U.TEXTURE_2D,pe,Te,Qe,Se,fe,vt,un,yt);me.pixelStorei(U.UNPACK_ROW_LENGTH,_n),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ct),me.pixelStorei(U.UNPACK_SKIP_PIXELS,Rs),me.pixelStorei(U.UNPACK_SKIP_ROWS,fn),me.pixelStorei(U.UNPACK_SKIP_IMAGES,No),pe===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(we),me.unbindTexture()},this.initRenderTarget=function(E){Ue.get(E).__webglFramebuffer===void 0&&Ve.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ve.setTextureCube(E,0):E.isData3DTexture?Ve.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ve.setTexture2DArray(E,0):Ve.setTexture2D(E,0),me.unbindTexture()},this.resetState=function(){k=0,H=0,G=null,me.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};function Wu(i,e){if(e===vu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Xr||e===no){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Xr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Om(i){let e=new Map,t=new Map,n=i.clone();return Um(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Um(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Um(i.children[n],e.children[n],t)}var Pc=class extends mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Zu(t)}),this.register(function(t){return new $u(t)}),this.register(function(t){return new Qu(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Ic(t,Je.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ic(t,Je.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ff(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=qi.extractUrlBase(e);a=qi.resolveURL(c,this.path)}else a=qi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ur(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Gm){try{a[Je.KHR_BINARY_GLTF]=new df(e)}catch(u){s&&s(u);return}r=JSON.parse(a[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new _f(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Je.KHR_MATERIALS_UNLIT:a[u]=new Yu;break;case Je.KHR_DRACO_MESH_COMPRESSION:a[u]=new pf(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:a[u]=new mf;break;case Je.KHR_MESH_QUANTIZATION:a[u]=new gf;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function ey(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Rt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ku=class{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Oe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],$t);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Xa(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new qa(h),c.distance=u;break;case"spot":c=new Wa(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),yi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Yu=class{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return mn}extendParams(e,t,n){let s=[];e.color=new Oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],$t),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Vt))}return Promise.all(s)}},Ju=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Zu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Re(r,r)}return Promise.all(s)}},$u=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Qu=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},ef=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},tf=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],$t)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Vt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},nf=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},sf=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(r[0],r[1],r[2],$t),Promise.all(s)}},rf=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},af=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(r[0],r[1],r[2],$t),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Vt)),Promise.all(s)}},of=class{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},lf=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?wn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},cf=class{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},hf=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},uf=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Ic=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},ff=class{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Jn.TRIANGLES&&c.mode!==Jn.TRIANGLE_STRIP&&c.mode!==Jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let x=new Fe,p=new I,m=new gt,v=new I(1,1,1),M=new La(g.geometry,g.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,_),l.SCALE&&v.fromBufferAttribute(l.SCALE,_),M.setMatrixAt(_,x.compose(p,m,v));let y=null;for(let _ in l)if(_==="_COLOR_0"){let S=l[_];M.instanceColor=new Bi(S.array,S.itemSize,S.normalized)}else if(_!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"){if(y===null){let b=M.geometry;y=new Mt,y.name=b.name;for(let T in b.attributes)y.setAttribute(T,b.attributes[T]);for(let T in b.morphAttributes)y.morphAttributes[T]=b.morphAttributes[T];b.index!==null&&y.setIndex(b.index),y.morphTargetsRelative=b.morphTargetsRelative;for(let T of b.groups)y.addGroup(T.start,T.count,T.materialIndex);b.boundingBox!==null&&(y.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(y.boundingSphere=b.boundingSphere.clone()),y.drawRange.start=b.drawRange.start,y.drawRange.count=b.drawRange.count,y.userData=Object.assign({},b.userData),M.geometry=y}let S=l[_];y.setAttribute(_,new Bi(S.array,S.itemSize,S.normalized))}wt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Gm="glTF",oo=12,km={JSON:1313821514,BIN:5130562},df=class{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,oo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Gm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-oo,r=new DataView(e,oo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===km.JSON){let c=new Uint8Array(e,oo+a,o);this.content=n.decode(c)}else if(l===km.BIN){let c=oo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},pf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=bf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=bf[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Jr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}u(d)},o,c,$t,f)})})}},mf=class{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},gf=class{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}},Lc=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,x=g-c,p=-2*d+3*f,m=d-f,v=1-p,M=m-f+u;for(let y=0;y!==o;y++){let _=a[x+y+o],S=a[x+y+l]*h,b=a[g+y+o],T=a[g+y]*h;r[y]=v*_+M*S+p*b+m*T}return r}},ty=new gt,xf=class extends Lc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return ty.fromArray(r).normalize().toArray(r),r}},Jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Jr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bm={9728:Lt,9729:Pt,9984:kl,9985:Wr,9986:Xs,9987:En},zm={33071:jn,33648:wr,10497:Fn},qu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},bf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ny={CUBICSPLINE:void 0,LINEAR:Os,STEP:Fs},Xu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function iy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new zs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gi})),i.DefaultMaterial}function Ys(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function yi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function sy(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function ry(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ay(i){let e,t=i.extensions&&i.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ju(t.attributes):e=i.indices+":"+ju(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ju(i.targets[n]);return e}function ju(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function vf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function oy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ly=new Fe,_f=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ey,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new xs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ja(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ur(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ys(r,o,s),yi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(qi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=qu[s.type],o=Jr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Bt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=qu[s.type],c=Jr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,p;if(d&&d!==u){let m=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,M=t.cache.get(v);M||(x=new c(o,m*d,s.count*d/h),M=new ks(x,d/h),t.cache.add(v,M)),p=new us(M,l,f%d/h,g)}else o===null?x=new c(s.count*l):x=new c(o,f,s.count*l),p=new Bt(x,l,g);if(s.sparse!==void 0){let m=qu.SCALAR,v=Jr[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,_=new v(a[1],M,s.sparse.count*m),S=new c(a[2],y,s.sparse.count*l);o!==null&&(p=new Bt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let b=0,T=_.length;b<T;b++){let P=_[b];if(p.setX(P,S[b*l]),l>=2&&p.setY(P,S[b*l+1]),l>=3&&p.setZ(P,S[b*l+2]),l>=4&&p.setW(P,S[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Bm[f.magFilter]||Pt,h.minFilter=Bm[f.minFilter]||En,h.wrapS=zm[f.wrapS]||Fn,h.wrapT=zm[f.wrapT]||Fn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Lt&&h.minFilter!==Pt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,g){t.parse(f,d,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,g){let x=d;t.isImageBitmapLoader===!0&&(x=function(p){let m=new qt(p);m.needsUpdate=!0,d(m)}),t.load(qi.resolveURL(f,r.path),x,void 0,g)})})}let u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),yi(f,a),f.userData.mimeType=a.mimeType||oy(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Nr,Sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Dr,Sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return zs}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Je.KHR_MATERIALS_UNLIT]){let u=s[Je.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Oe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],$t),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Vt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=xt);let h=r.alphaMode||Xu.OPAQUE;if(h===Xu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Xu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==mn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Re(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==mn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==mn){let u=r.emissiveFactor;o.emissive=new Oe().setRGB(u[0],u[1],u[2],$t)}return r.emissiveTexture!==void 0&&a!==mn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Vt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),yi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ys(s,u,r),u})}createUniqueName(e){let t=_t.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Hm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=ay(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Hm(new Mt,c,t),c.mode===Jn.TRIANGLE_STRIP?f=f.then(d=>Wu(d,no)):c.mode===Jn.TRIANGLE_FAN&&(f=f.then(d=>Wu(d,Xr))),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?iy(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],p=a[d],m,v=c[d];if(p.mode===Jn.TRIANGLES||p.mode===Jn.TRIANGLE_STRIP||p.mode===Jn.TRIANGLE_FAN||p.mode===void 0){let M=r.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=M&&y?new Pa(x,v):new lt(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===Jn.LINES)m=new Da(x,v);else if(p.mode===Jn.LINE_STRIP)m=new Bs(x,v);else if(p.mode===Jn.LINE_LOOP)m=new Na(x,v);else if(p.mode===Jn.POINTS)m=new di(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&ry(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),yi(m,r),p.extensions&&Ys(s,m,p),t.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ys(s,u[0],r),u[0];let f=new Ct;r.extensions&&Ys(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Wt(jr.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Hs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new Fe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ia(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,p=x.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],p=u[4],m=[];for(let M=0,y=f.length;M<y;M++){let _=f[M],S=d[M],b=g[M],T=x[M],P=p[M];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let R=n._createAnimationTracks(_,S,b,T,P);if(R)for(let C=0;C<R.length;C++)m.push(R[C])}let v=new Ga(r,void 0,m);return yi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,ly)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,g=u[0];h.pivot=new I().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Lr:c.length>1?h=new Ct:c.length===1?h=c[0]:h=new wt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),yi(h,r),r.extensions&&Ys(n,h,r),r.matrix!==void 0){let u=new Fe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ct;n.name&&(r.name=s.createUniqueName(n.name)),yi(r,n),n.extensions&&Ys(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(Om(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Sn||f instanceof qt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}_s[r.path]===_s.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(_s[r.path]){case _s.weights:h=Gi;break;case _s.rotation:h=Vi;break;case _s.translation:case _s.scale:h=gs;break;default:n.itemSize===1?h=Gi:h=gs;break}let u=s.interpolation!==void 0?ny[s.interpolation]:Os,f=this._getArrayFromAccessor(n);for(let d=0,g=l.length;d<g;d++){let x=new h(l[d]+"."+_s[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=vf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Vi?xf:Lc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function cy(i,e,t){let n=e.attributes,s=new Qt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){let h=vf(Jr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,l=new I;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=vf(Jr[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Cn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Hm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=bf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Ke.workingColorSpace!==$t&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),yi(i,e),cy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?sy(i,e.targets,t):i})}var Un=Uint8Array,Zr=Uint16Array,hy=Int32Array,Vm=new Un([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Wm=new Un([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),uy=new Un([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),qm=function(i,e){for(var t=new Zr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new hy(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},Xm=qm(Vm,2),jm=Xm.b,fy=Xm.r;jm[28]=258,fy[258]=28;var Km=qm(Wm,0),dy=Km.b,lw=Km.r,Sf=new Zr(32768);for(ht=0;ht<32768;++ht)ji=(ht&43690)>>1|(ht&21845)<<1,ji=(ji&52428)>>2|(ji&13107)<<2,ji=(ji&61680)>>4|(ji&3855)<<4,Sf[ht]=((ji&65280)>>8|(ji&255)<<8)>>1;var ji,ht,lo=(function(i,e,t){for(var n=i.length,s=0,r=new Zr(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new Zr(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Zr(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=e-i[s],u=a[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[Sf[u]>>l]=c}else for(o=new Zr(n),s=0;s<n;++s)i[s]&&(o[s]=Sf[a[i[s]-1]++]>>15-i[s]);return o}),co=new Un(288);for(ht=0;ht<144;++ht)co[ht]=8;var ht;for(ht=144;ht<256;++ht)co[ht]=9;var ht;for(ht=256;ht<280;++ht)co[ht]=7;var ht;for(ht=280;ht<288;++ht)co[ht]=8;var ht,Ym=new Un(32);for(ht=0;ht<32;++ht)Ym[ht]=5;var ht;var py=lo(co,9,1);var my=lo(Ym,5,1),yf=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},ri=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Mf=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},gy=function(i){return(i+7)/8|0},xy=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Un(i.subarray(e,t))};var by=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ai=function(i,e,t){var n=new Error(e||by[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ai),!t)throw n;return n},vy=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new Un(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Un(s*3));var c=function(Le){var ot=t.length;if(Le>ot){var ft=new Un(Math.max(ot*2,Le));ft.set(t),t=ft}},h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,g=e.d,x=e.m,p=e.n,m=s*8;do{if(!d){h=ri(i,u,1);var v=ri(i,u+1,3);if(u+=3,v)if(v==1)d=py,g=my,x=9,p=5;else if(v==2){var S=ri(i,u,31)+257,b=ri(i,u+10,15)+4,T=S+ri(i,u+5,31)+1;u+=14;for(var P=new Un(T),R=new Un(19),C=0;C<b;++C)R[uy[C]]=ri(i,u+C*3,7);u+=b*3;for(var N=yf(R),B=(1<<N)-1,L=lo(R,N,1),C=0;C<T;){var W=L[ri(i,u,B)];u+=W&15;var M=W>>4;if(M<16)P[C++]=M;else{var k=0,H=0;for(M==16?(H=3+ri(i,u,3),u+=2,k=P[C-1]):M==17?(H=3+ri(i,u,7),u+=3):M==18&&(H=11+ri(i,u,127),u+=7);H--;)P[C++]=k}}var G=P.subarray(0,S),O=P.subarray(S);x=yf(G),p=yf(O),d=lo(G,x,1),g=lo(O,p,1)}else ai(1);else{var M=gy(u)+4,y=i[M-4]|i[M-3]<<8,_=M+y;if(_>s){l&&ai(0);break}o&&c(f+y),t.set(i.subarray(M,_),f),e.b=f+=y,e.p=u=_*8,e.f=h;continue}if(u>m){l&&ai(0);break}}o&&c(f+131072);for(var z=(1<<x)-1,Q=(1<<p)-1,te=u;;te=u){var k=d[Mf(i,u)&z],ne=k>>4;if(u+=k&15,u>m){l&&ai(0);break}if(k||ai(2),ne<256)t[f++]=ne;else if(ne==256){te=u,d=null;break}else{var V=ne-254;if(ne>264){var C=ne-257,ie=Vm[C];V=ri(i,u,(1<<ie)-1)+jm[C],u+=ie}var xe=g[Mf(i,u)&Q],ye=xe>>4;xe||ai(3),u+=xe&15;var O=dy[ye];if(ye>3){var ie=Wm[ye];O+=Mf(i,u)&(1<<ie)-1,u+=ie}if(u>m){l&&ai(0);break}o&&c(f+131072);var ae=f+V;if(f<O){var ke=r-O,bt=Math.min(O,ae);for(ke+f<0&&ai(3);f<bt;++f)t[f]=n[ke+f]}for(;f<ae;++f)t[f]=t[f-O]}}e.l=d,e.p=te,e.b=f,e.f=h,d&&(h=1,e.m=x,e.d=g,e.n=p)}while(!h);return f!=t.length&&a?xy(t,0,f):t.subarray(0,f)};var _y=new Un(0);var yy=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&ai(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},My=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Jm(i,e){var t=yy(i);return t+8>i.length&&ai(6,"invalid gzip data"),vy(i.subarray(t,-8),{i:2},e&&e.out||new Un(My(i)),e&&e.dictionary)}var Sy=typeof TextDecoder<"u"&&new TextDecoder,Ty=0;try{Sy.decode(_y,{stream:!0}),Ty=1}catch{}var Tf=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),M=0;M<m.length;++M){var y=m.charCodeAt(M);v[M]=y>96?y-97:y>64?y-39:y+4}for(var _=0,M=0;M<m.length;++M)v[_++]=v[M]<60?n[v[M]]:(v[M]-60)*64+v[++M];return v.buffer.slice(0,_)}function l(m,v,M,y,_,S,b){var T=m.exports.sbrk,P=y+3&-4,R=T(P*_),C=T(S.length),N=new Uint8Array(m.exports.memory.buffer);N.set(S,C);var B=v(R,y,_,C,S.length);if(B==0&&b&&b(R,P,_),M.set(N.subarray(R,R+y*_)),T(R-T(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(M){var y=M.data;v.pending-=y.count,v.requests[y.id][y.action](y.value),delete v.requests[y.id]},v}function g(m){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+p.name+";"+l.toString()+p.toString(),M=new Blob([v],{type:"text/javascript"}),y=URL.createObjectURL(M),_=u.length;_<m;++_)u[_]=d(y);for(var _=m;_<u.length;++_)u[_].object.postMessage({});u.length=m,URL.revokeObjectURL(y)}function x(m,v,M,y,_){for(var S=u[0],b=1;b<u.length;++b)u[b].pending<S.pending&&(S=u[b]);return new Promise(function(T,P){var R=new Uint8Array(M),C=++f;S.pending+=m,S.requests[C]={resolve:T,reject:P},S.object.postMessage({id:C,count:m,size:v,source:R,mode:y,filter:_},[R.buffer])})}function p(m){var v=m.data;self.ready.then(function(M){if(!v.id)return self.close();try{var y=new Uint8Array(v.count*v.size);l(M,M.exports[v.mode],y,v.count,v.size,v.source,M.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:y},[y.buffer])}catch(_){self.postMessage({id:v.id,count:v.count,action:"reject",value:_})}})}return{ready:a,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,v,M,y,_){l(r,r.exports.meshopt_decodeVertexBuffer,m,v,M,y,r.exports[c[_]])},decodeIndexBuffer:function(m,v,M,y){l(r,r.exports.meshopt_decodeIndexBuffer,m,v,M,y)},decodeIndexSequence:function(m,v,M,y){l(r,r.exports.meshopt_decodeIndexSequence,m,v,M,y)},decodeGltfBuffer:function(m,v,M,y,_,S){l(r,r.exports[h[_]],m,v,M,y,r.exports[c[S]])},decodeGltfBufferAsync:function(m,v,M,y,_){return u.length>0?x(m,v,M,h[y],c[_]):a.then(function(){var S=new Uint8Array(m*v);return l(r,r.exports[h[y]],S,m,v,M,r.exports[c[_]]),S})}}})();var Bn={};Bn.supported=!0;Bn.ready=Promise.resolve();function kn(i){if(!i)throw new Error("Assertion failed")}function Dc(i){return i>>>1^-(i&1)}Bn.decodeVertexBuffer=(i,e,t,n,s)=>{kn(n[0]===160||n[0]===161);let r=n[0]&15,a=Math.min(8192/t&-16,256),o=new Uint8Array(a*t),l=r===0?t:t+t/4,c=n.length-l,h=n.slice(c,c+t),u=r===0?null:n.slice(c+t,c+l),f=1,d=[[0,2,4,8],[0,1,2,4],[1,2,4,8]];for(let x=0;x<e;x+=a){let p=Math.min(e-x,a),m=(p+15&-16)>>>4,v=(m+3&-4)>>>2,M=f;f+=r===0?0:t/4,o.fill(0);for(let y=0;y<t;y++){let _=y*p,S=r===0?0:n[M+(y>>>2)]>>>((y&3)<<1)&3;if(S===2)continue;if(S===3){o.set(n.subarray(f,f+p),_),f+=p;continue}let b=f;f+=v;for(let T=0;T<m;T++){let P=n[b+(T>>>2)]>>>((T&3)<<1)&3,R=d[r===0?0:S+1][P],C=_+(T<<4);if(R!==0)if(R===1){let N=f;f+=2;for(let B=0;B<16;B++){let L=B&7,W=n[N+(B>>>3)]>>>L&1;W===1&&(W=n[f++]),o[C+B]=W}}else if(R===2){let N=f;f+=4;for(let B=0;B<16;B++){let L=6-((B&3)<<1),W=n[N+(B>>>2)]>>>L&3;W===3&&(W=n[f++]),o[C+B]=W}}else if(R===4){let N=f;f+=8;for(let B=0;B<16;B++){let L=4-((B&1)<<2),W=n[N+(B>>>1)]>>>L&15;W===15&&(W=n[f++]),o[C+B]=W}}else o.set(n.subarray(f,f+16),C),f+=16}}for(let y=0;y<p;y++){let _=x+y;for(let S=0;S<t;S+=4){let b=r===0?0:u[S>>>2]&3;if(kn(b!==3),b===0)for(let T=S;T<S+4;T++){let P=Dc(o[T*p+y]),R=h[T]+P&255,C=_*t+T;i[C]=h[T]=R}else if(b===1)for(let T=S;T<S+4;T+=2){let P=Dc(o[T*p+y]+(o[(T+1)*p+y]<<8)),R=h[T]+(h[T+1]<<8);R=R+P&65535;let C=_*t+T;i[C]=h[T]=R&255,i[C+1]=h[T+1]=R>>>8}else if(b===2){let T=S,P=o[T*p+y]+(o[(T+1)*p+y]<<8)+(o[(T+2)*p+y]<<16)+(o[(T+3)*p+y]<<24),R=h[T]+(h[T+1]<<8)+(h[T+2]<<16)+(h[T+3]<<24),C=u[S>>>2]>>>4;R=R^(P>>>C|P<<32-C);let N=_*t+T;i[N]=h[T]=R&255,i[N+1]=h[T+1]=R>>>8&255,i[N+2]=h[T+2]=R>>>16&255,i[N+3]=h[T+3]=R>>>24}}}}let g=Math.max(l,r===0?32:24);if(kn(f==n.length-g),s==="OCTAHEDRAL"){kn(t===4||t===8);let x=new(t===4?Int8Array:Int16Array)(i.buffer,i.byteOffset,e*4),p=t===4?127:32767;for(let m=0;m<e*4;m+=4){let v=x[m+0],M=x[m+1],y=x[m+2];v/=y,M/=y;let _=1-Math.abs(v)-Math.abs(M),S=Math.max(-_,0);v-=v>=0?S:-S,M-=M>=0?S:-S;let b=p/Math.sqrt(v*v+M*M+_*_);x[m+0]=Math.round(v*b),x[m+1]=Math.round(M*b),x[m+2]=Math.round(_*b)}}else if(s==="QUATERNION"){kn(t===8);let x=new Int16Array(i.buffer,i.byteOffset,e*4);for(let p=0;p<e*4;p+=4){let m=x[p+3],v=m&3,M=Math.SQRT1_2/(m|3),y=x[p+0]*M,_=x[p+1]*M,S=x[p+2]*M,b=Math.sqrt(Math.max(0,1-y*y-_*_-S*S));x[p+(v+1)%4]=Math.round(y*32767),x[p+(v+2)%4]=Math.round(_*32767),x[p+(v+3)%4]=Math.round(S*32767),x[p+(v+0)%4]=Math.round(b*32767)}}else if(s==="EXPONENTIAL"){kn((t&3)===0);let x=new Uint32Array(1),p=new Float32Array(x.buffer),m=new Int32Array(i.buffer,i.byteOffset,e*(t/4)),v=new Float32Array(i.buffer,i.byteOffset,e*(t/4));for(let M=0;M<e*(t/4);M++){let y=m[M],_=y>>24,S=y<<8>>8;x[0]=_+127<<23,v[M]=p[0]*S}}else if(s==="COLOR"){kn(t===4||t===8);let x=(1<<t*2)-1,p=new(t===4?Uint8Array:Uint16Array)(i.buffer,i.byteOffset,e*4),m=new(t===4?Int8Array:Int16Array)(i.buffer,i.byteOffset,e*4);for(let v=0;v<e*4;v+=4){let M=p[v+0],y=m[v+1],_=m[v+2],S=p[v+3],T=(1<<31-Math.clz32(S)+1)-1,P=M+y-_,R=M+_,C=M-y-_,N=S&T>>1;N=N<<1|N&1;let B=x/T;p[v+0]=Math.round(P*B),p[v+1]=Math.round(R*B),p[v+2]=Math.round(C*B),p[v+3]=Math.round(N*B)}}};function Js(i,e){return i[i.offset-1-e&i.length-1]}function zt(i,e){let t=i.offset;i[t]=e,i.offset=t+1&i.length-1}Bn.decodeIndexBuffer=(i,e,t,n)=>{kn(n[0]===225),kn(e%3===0),kn(t===2||t===4);let s;t===2?s=new Uint16Array(i.buffer):s=new Uint32Array(i.buffer);let r=e/3,a=1,o=a+r,l=n.length-16;function c(){let p=0;for(let m=0;;m+=7){let v=n[o++];if(p|=(v&127)<<m,v<128)return p}}let h=0,u=0,f=new Uint32Array(32),d=new Uint32Array(16);f.offset=0,d.offset=0;function g(p){return u+=Dc(p)}let x=0;for(let p=0;p<r;p++){let m=n[a++],v=m>>>4,M=m&15;if(v<15){let y=Js(f,(v<<1)+0),_=Js(f,(v<<1)+1),S=-1;if(M===0)S=h++,zt(d,S);else if(M<13)S=Js(d,M);else if(M===13)S=--u,zt(d,S);else if(M===14)S=++u,zt(d,S);else if(M===15){let b=c();S=g(b),zt(d,S)}zt(f,_),zt(f,S),zt(f,S),zt(f,y),s[x++]=y,s[x++]=_,s[x++]=S}else{let y=-1,_=-1,S=-1;if(M<14){let b=n[l+M],T=b>>>4,P=b&15;y=h++,T===0?_=h++:_=Js(d,T-1),P===0?S=h++:S=Js(d,P-1),zt(d,y),T===0&&zt(d,_),P===0&&zt(d,S)}else{let b=n[o++];b===0&&(h=0);let T=b>>>4,P=b&15;M===14?y=h++:y=g(c()),T===0?_=h++:T===15?_=g(c()):_=Js(d,T-1),P===0?S=h++:P===15?S=g(c()):S=Js(d,P-1),zt(d,y),(T===0||T===15)&&zt(d,_),(P===0||P===15)&&zt(d,S)}zt(f,y),zt(f,_),zt(f,_),zt(f,S),zt(f,S),zt(f,y),s[x++]=y,s[x++]=_,s[x++]=S}}};Bn.decodeIndexSequence=(i,e,t,n)=>{kn(n[0]===209),kn(t===2||t===4);let s;t===2?s=new Uint16Array(i.buffer):s=new Uint32Array(i.buffer);let r=1;function a(){let l=0;for(let c=0;;c+=7){let h=n[r++];if(l|=(h&127)<<c,h<128)return l}}let o=new Uint32Array(2);for(let l=0;l<e;l++){let c=a(),h=c&1,u=Dc(c>>>1);s[l]=o[h]+=u}};Bn.decodeGltfBuffer=(i,e,t,n,s,r)=>{let a={ATTRIBUTES:Bn.decodeVertexBuffer,TRIANGLES:Bn.decodeIndexBuffer,INDICES:Bn.decodeIndexSequence};kn(a[s]!==void 0),a[s](i,e,t,n,r)};Bn.decodeGltfBufferAsync=(i,e,t,n,s)=>{let r=new Uint8Array(i*e);return Bn.decodeGltfBuffer(r,i,e,t,n,s),Promise.resolve(r)};var Zm=[{date:"2026-12-26",time:"18:00",name:"\u7C73\u6D25\u7384\u5E2B",lang:"ja",title:"KENSHI YONEZU 2026\u20132027 WORLD TOUR GHOST",city:"\u53F0\u5317",venue:"Taipei Dome"},{date:"2026-11-22",time:"18:30",name:"\u97F3\u7530\u96C5\u5247",lang:"ja",title:"\u97F3\u7530\u96C5\u5247 One Man Tour 2026",city:"\u53F0\u5317",venue:"SUB LIVE"},{date:"2026-11-01",time:"19:00",name:"Vaundy",title:"Vaundy ASIA ARENA TOUR 2026",city:"\u53F0\u5317",venue:"Taipei Arena"},{date:"2026-10-31",time:"20:00",name:"Fujii Kaze",title:"Fujii Kaze Prema World Tour \u2013 Kaohsiung",city:"\u9AD8\u96C4",venue:"\u9AD8\u96C4\u570B\u5BB6\u9AD4\u80B2\u5834"},{date:"2026-08-30",time:"18:00",name:"\u516B\u6728\u6D77\u8389",lang:"ja",title:"\u516B\u6728\u6D77\u8389 ONE-MAN LIVE 2026 in Taipei",city:"\u53F0\u5317",venue:"CLAPPER STUDIO"},{date:"2026-08-23",time:"18:00",name:"back number",title:"back number \u201CGrateful Yesterdays\u201D",city:"\u53F0\u5317",venue:"Taipei Arena"},{date:"2026-08-15",time:"18:00",name:"Eve",title:"Eve Zepp Tour 2026\u300C\u5EFB\u6B78\u300Din Taipei",city:"\u65B0\u5317",venue:"Zepp New Taipei"},{date:"2026-08-09",time:"16:00",name:"\u306A\u3068\u308A",lang:"ja",title:"natori ONE-MAN LIVE TOUR in Taipei",city:"\u53F0\u5317",venue:"\u53F0\u5317\u6D41\u884C\u97F3\u6A02\u4E2D\u5FC3"},{date:"2026-07-04",time:"18:00",name:"TK from \u51DB\u3068\u3057\u3066\u6642\u96E8",lang:"ja",title:"TK from Ling tosite sigure ASIA TOUR",city:"\u65B0\u5317",venue:"Zepp New Taipei"},{date:"2026-06-28",time:"15:00",name:"\u306A\u3068\u308A",lang:"ja",title:"\u306A\u3068\u308A ONE-MAN LIVE TOUR\u300C\u884C\u9032\u300D",city:"\u540D\u53E4\u5C4B",venue:"\u611B\u77E5\u770C\u82B8\u8853\u5287\u5834 \u5927\u30DB\u30FC\u30EB"},{date:"2026-06-27",time:"17:00",name:"\u306A\u3068\u308A",lang:"ja",title:"\u306A\u3068\u308A ONE-MAN LIVE TOUR\u300C\u884C\u9032\u300D",city:"\u540D\u53E4\u5C4B",venue:"\u611B\u77E5\u770C\u82B8\u8853\u5287\u5834 \u5927\u30DB\u30FC\u30EB"},{date:"2026-06-13",time:"17:00",name:"\u53CB\u6210\u7A7A",lang:"ja",title:"Here Comes SORA!! in Taipei",city:"\u53F0\u5317",venue:"MOONDOG"},{date:"2026-06-06",time:"18:00",name:"King Gnu",title:"King Gnu CEN+RAL Tour 2026 in Taipei",city:"\u53F0\u5317",venue:"Taipei Arena"},{date:"2026-05-30",time:"19:00",name:"\u9808\u7530\u666F\u51EA",lang:"ja",title:"SUDA KEINA TOUR 2026",city:"\u53F0\u5317",venue:"Legacy Taipei"},{date:"2026-04-26",time:"19:00",name:"ONE OK ROCK",title:"ONE OK ROCK DETOX Asia Tour 2026 in Taipei",city:"\u53F0\u5317",venue:"TAIPEI DOME"},{date:"2025-12-29",time:"11:00",name:"\u30AD\u30BF\u30CB\u30BF\u30C4\u30E4\u3001\u306A\u3068\u308A",lang:"ja",title:"FM802 ROCK FESTIVAL RADIO CRAZY 2025",city:"\u5927\u962A",venue:"\u30A4\u30F3\u30C6\u30C3\u30AF\u30B9\u5927\u962A"},{date:"2025-10-26",time:"18:00",name:"\u306A\u3068\u308A",lang:"ja",title:"natori ASIA TOUR in Taipei",city:"\u65B0\u5317",venue:"Zepp New Taipei"},{date:"2025-09-26",time:"19:30",name:"\u795E\u306F\u30B5\u30A4\u30B3\u30ED\u3092\u632F\u3089\u306A\u3044",lang:"ja",title:"\u795E\u306F\u30B5\u30A4\u30B3\u30ED\u3092\u632F\u3089\u306A\u3044 \xB7 \u53F0\u5317",city:"\u53F0\u5317",venue:"Taipei Legacy"},{date:"2025-08-30",time:"19:30",name:"\u661F\u91CE\u6E90",lang:"ja",title:"Gen Hoshino presents MAD HOPE",city:"\u53F0\u5317",venue:"TICC \u53F0\u5317\u570B\u969B\u6703\u8B70\u4E2D\u5FC3"}];var $m=[{from:"2026-09-01",to:"2026-09-05",place:"\u6C96\u7E04",en:"Okinawa",lang:"ja",art:"sea",solo:!0},{from:"2026-06-23",to:"2026-06-30",place:"\u6771\u4EAC-\u540D\u53E4\u5C4B",en:"Tokyo\u2013Nagoya",lang:"ja",art:"city",solo:!0},{from:"2025-12-22",to:"2025-12-31",place:"\u95A2\u897F",en:"Kansai",lang:"ja",art:"temple",solo:!0,star:!0}];var wf=[{id:"heart",zh:"\u9752\u6625\u8207\u5FC3\u52D5",en:"Youth and crushes",list:[{t:"\u51B0\u4E4B\u57CE\u7246",ja:"\u6C37\u306E\u57CE\u58C1",by:"\u963F\u8CC0\u6CA2\u7D05\u8336",en:"The Ramparts of Ice"},{t:"\u76F8\u53CD\u7684\u4F60\u548C\u6211",ja:"\u6B63\u53CD\u5BFE\u306A\u541B\u3068\u50D5",by:"\u963F\u8CC0\u6CA2\u7D05\u8336",en:"You and I Are Polar Opposites"},{t:"\u5800\u8207\u5BAE\u6751",ja:"\u30DB\u30EA\u30DF\u30E4",by:"HERO\u3001\u8429\u539F\u30C0\u30A4\u30B9\u30B1",en:"Horimiya"},{t:"\u548C\u5C71\u7530\u8AC7\u5834 Lv999 \u7684\u6200\u611B",ja:"\u5C71\u7530\u304F\u3093\u3068Lv999\u306E\u604B\u3092\u3059\u308B",by:"\u307E\u3057\u308D",en:"My Love Story with Yamada-kun at Lv999"},{t:"\u6AFB\u862D\u9AD8\u6821\u7537\u516C\u95DC\u90E8",ja:"\u685C\u862D\u9AD8\u6821\u30DB\u30B9\u30C8\u90E8",by:"\u8449\u9CE5\u30D3\u30B9\u30B3",en:"Ouran High School Host Club"},{t:"\u6708\u520A\u5C11\u5973\u91CE\u5D0E\u540C\u5B78",ja:"\u6708\u520A\u5C11\u5973\u91CE\u5D0E\u304F\u3093",by:"\u693F\u3044\u3065\u307F",en:"Monthly Girls\u2019 Nozaki-kun"},{t:"\u8E8D\u52D5\u9752\u6625",ja:"\u30B9\u30AD\u30C3\u30D7\u3068\u30ED\u30FC\u30D5\u30A1\u30FC",by:"\u9AD8\u677E\u7F8E\u54B2",en:"Skip and Loafer"},{t:"\u51B0\u5C6C\u6027\u7537\u5B50\u8207\u7121\u8868\u60C5\u5973\u5B50",ja:"\u6C37\u5C5E\u6027\u7537\u5B50\u3068\u30AF\u30FC\u30EB\u306A\u540C\u50DA\u5973\u5B50",by:"\u6BBF\u30F6\u8C37\u7F8E\u7531\u8A18",en:"The Ice Guy and His Cool Female Colleague"},{t:"\u87A2\u706B\u87F2\u7684\u51FA\u5AC1",ja:"\u30DB\u30BF\u30EB\u306E\u5AC1\u5165\u308A",by:"\u6A58\u30AA\u30EC\u30B3",en:"Firefly Wedding"},{t:"\u9B54\u6CD5\u6C34\u679C\u7C43",ja:"\u30D5\u30EB\u30FC\u30C4\u30D0\u30B9\u30B1\u30C3\u30C8",by:"\u9AD8\u5C4B\u5948\u6708",en:"Fruits Basket"},{t:"\u6211\u5167\u5FC3\u7684\u7CDF\u7CD5\u5FF5\u982D",ja:"\u50D5\u306E\u5FC3\u306E\u30E4\u30D0\u30A4\u3084\u3064",by:"\u685C\u4E95\u306E\u308A\u304A",en:"The Dangers in My Heart"},{t:"\u85B0\u9999\u82B1\u6735\u51DC\u7136\u7DBB\u653E",ja:"\u85AB\u308B\u82B1\u306F\u51DB\u3068\u54B2\u304F",by:"\u4E09\u9999\u898B\u30B5\u30AB",en:"The Fragrant Flower Blooms with Dignity"},{t:"\u53BB\u53C3\u52A0\u806F\u8ABC\uFF0C\u537B\u767C\u73FE\u5B8C\u5168\u6C92\u6709\u5973\u751F\u5728\u5834",ja:"\u5408\u30B3\u30F3\u306B\u884C\u3063\u305F\u3089\u5973\u304C\u3044\u306A\u304B\u3063\u305F\u8A71",by:"\u84BC\u5DDD\u306A\u306A",en:"How I Attended an All-Guy\u2019s Mixer"}]},{id:"battle",zh:"\u71B1\u8840\u8207\u6230\u9B25",en:"Battles",list:[{t:"\u5492\u8853\u8FF4\u6230",ja:"\u546A\u8853\u5EFB\u6226",by:"\u82A5\u898B\u4E0B\u3005",en:"Jujutsu Kaisen"},{t:"\u9B3C\u6EC5\u4E4B\u5203",ja:"\u9B3C\u6EC5\u306E\u5203",by:"\u543E\u5CE0\u547C\u4E16\u6674",en:"Demon Slayer: Kimetsu no Yaiba"},{t:"\u6211\u7684\u82F1\u96C4\u5B78\u9662",ja:"\u50D5\u306E\u30D2\u30FC\u30ED\u30FC\u30A2\u30AB\u30C7\u30DF\u30A2",by:"\u5800\u8D8A\u8015\u5E73",en:"My Hero Academia"},{t:"\u602A\u73788\u865F",ja:"\u602A\u7363\uFF18\u53F7",by:"\u677E\u672C\u76F4\u4E5F",en:"Kaiju No. 8"},{t:"\u9752\u4E4B\u9A45\u9B54\u5E2B",ja:"\u9752\u306E\u7953\u9B54\u5E2B",by:"\u52A0\u85E4\u548C\u6075",en:"Blue Exorcist"},{t:"\u4E0D\u6B7B\u4E0D\u904B",ja:"\u30A2\u30F3\u30C7\u30C3\u30C9\u30A2\u30F3\u30E9\u30C3\u30AF",by:"\u6238\u585A\u6176\u6587",en:"Undead Unluck"},{t:"\u5883\u754C\u89F8\u767C\u8005",ja:"\u30EF\u30FC\u30EB\u30C9\u30C8\u30EA\u30AC\u30FC",by:"\u8466\u539F\u5927\u4ECB",en:"World Trigger"},{t:"\u6771\u4EAC\u534D\u5FA9\u4EC7\u8005",ja:"\u6771\u4EAC\u30EA\u30D9\u30F3\u30B8\u30E3\u30FC\u30BA",by:"\u548C\u4E45\u4E95\u5065",en:"Tokyo Revengers"},{t:"WIND BREAKER \u9632\u98A8\u5C11\u5E74",ja:"WIND BREAKER",by:"\u306B\u3044\u3055\u3068\u308B",en:"Wind Breaker"},{t:"HUNTER\xD7HUNTER \u7375\u4EBA",ja:"HUNTER\xD7HUNTER",by:"\u51A8\u6A2B\u7FA9\u535A",en:"Hunter \xD7 Hunter"},{t:"GACHIAKUTA",ja:"\u30AC\u30C1\u30A2\u30AF\u30BF",by:"\u88CF\u90A3\u572D",en:"Gachiakuta"},{t:"\u6211\u7368\u81EA\u5347\u7D1A",ja:"\u4FFA\u3060\u3051\u30EC\u30D9\u30EB\u30A2\u30C3\u30D7\u306A\u4EF6",by:"Chugong\u3001DUBU\uFF08REDICE STUDIO\uFF09",en:"Solo Leveling"},{t:"\u81BD\u5927\u9EE8",ja:"\u30C0\u30F3\u30C0\u30C0\u30F3",by:"\u9F8D\u5E78\u4F38",en:"Dandadan"},{t:"SAKAMOTO DAYS \u5742\u672C\u65E5\u5E38",ja:"SAKAMOTO DAYS",by:"\u9234\u6728\u7950\u6597",en:"Sakamoto Days"}]},{id:"dark",zh:"\u9ED1\u6697\u8207\u751F\u5B58",en:"Dark and surviving",list:[{t:"\u6771\u4EAC\u55B0\u7A2E",ja:"\u6771\u4EAC\u55B0\u7A2E\u30C8\u30FC\u30AD\u30E7\u30FC\u30B0\u30FC\u30EB",by:"\u77F3\u7530\u30B9\u30A4",en:"Tokyo Ghoul"},{t:"\u9032\u64CA\u7684\u5DE8\u4EBA",ja:"\u9032\u6483\u306E\u5DE8\u4EBA",by:"\u8AEB\u5C71\u5275",en:"Attack on Titan"},{t:"\u93C8\u92F8\u4EBA",ja:"\u30C1\u30A7\u30F3\u30BD\u30FC\u30DE\u30F3",by:"\u85E4\u672C\u30BF\u30C4\u30AD",en:"Chainsaw Man"},{t:"\u5730\u7344\u6A02",ja:"\u5730\u7344\u697D",by:"\u8CC0\u6765\u3086\u3046\u3058",en:"Hell\u2019s Paradise"},{t:"\u7D04\u5B9A\u7684\u5922\u5E7B\u5CF6",ja:"\u7D04\u675F\u306E\u30CD\u30D0\u30FC\u30E9\u30F3\u30C9",by:"\u767D\u4E95\u30AB\u30A4\u30A6\u3001\u51FA\u6C34\u307D\u3059\u304B",en:"The Promised Neverland"},{t:"\u4F86\u81EA\u6DF1\u6DF5",ja:"\u30E1\u30A4\u30C9\u30A4\u30F3\u30A2\u30D3\u30B9",by:"\u3064\u304F\u3057\u3042\u304D\u3072\u3068",en:"Made in Abyss"},{t:"\u611A\u8005\u4E4B\u591C",ja:"\u30D5\u30FC\u30EB\u30CA\u30A4\u30C8",by:"\u5B89\u7530\u4F73\u6F84",en:"Fool Night"},{t:"\u5149\u901D\u53BB\u7684\u590F\u5929",ja:"\u5149\u304C\u6B7B\u3093\u3060\u590F",by:"\u30E2\u30AF\u30E2\u30AF\u308C\u3093",en:"The Summer Hikaru Died"},{t:"86-\u4E0D\u5B58\u5728\u7684\u6230\u5340-",ja:"86\u2015\u30A8\u30A4\u30C6\u30A3\u30B7\u30C3\u30AF\u30B9\u2015",by:"\u5B89\u91CC\u30A2\u30B5\u30C8",en:"86 Eighty-Six"},{t:"\u672B\u65E5\u6642\u5728\u505A\u4EC0\u9EBC\uFF1F\u6709\u6C92\u6709\u7A7A\uFF1F\u53EF\u4EE5\u4F86\u62EF\u6551\u55CE\uFF1F",ja:"\u7D42\u672B\u306A\u306B\u3057\u3066\u307E\u3059\u304B\uFF1F \u5FD9\u3057\u3044\u3067\u3059\u304B\uFF1F \u6551\u3063\u3066\u3082\u3089\u3063\u3066\u3044\u3044\u3067\u3059\u304B\uFF1F",by:"\u67AF\u91CE\u745B",en:"WorldEnd"}]},{id:"journey",zh:"\u5947\u5E7B\u8207\u65C5\u9014",en:"Fantasy and journeys",list:[{t:"\u846C\u9001\u7684\u8299\u8389\u84EE",ja:"\u846C\u9001\u306E\u30D5\u30EA\u30FC\u30EC\u30F3",by:"\u5C71\u7530\u9418\u4EBA\u3001\u30A2\u30D9\u30C4\u30AB\u30B5",en:"Frieren: Beyond Journey\u2019s End"},{t:"\u8FF7\u5BAE\u98EF",ja:"\u30C0\u30F3\u30B8\u30E7\u30F3\u98EF",by:"\u4E5D\u4E95\u8AD2\u5B50",en:"Delicious in Dungeon"},{t:"\u5947\u8AFE\u4E4B\u65C5",ja:"\u30AD\u30CE\u306E\u65C5",by:"\u6642\u96E8\u6CA2\u6075\u4E00",en:"Kino\u2019s Journey"},{t:"\u95DC\u65BC\u6211\u8F49\u751F\u8B8A\u6210\u53F2\u840A\u59C6\u9019\u6A94\u4E8B",ja:"\u8EE2\u751F\u3057\u305F\u3089\u30B9\u30E9\u30A4\u30E0\u3060\u3063\u305F\u4EF6",by:"\u4F0F\u702C",en:"That Time I Got Reincarnated as a Slime"}]},{id:"mystery",zh:"\u63A8\u7406\u8207\u7955\u5BC6",en:"Mysteries and secrets",list:[{t:"\u85E5\u5E2B\u5C11\u5973\u7684\u7368\u8A9E",ja:"\u85AC\u5C4B\u306E\u3072\u3068\u308A\u3054\u3068",by:"\u65E5\u5411\u590F",en:"The Apothecary Diaries"},{t:"\u6B7B\u4EA1\u7B46\u8A18\u672C",ja:"DEATH NOTE",by:"\u5927\u5834\u3064\u3050\u307F\u3001\u5C0F\u7551\u5065",en:"Death Note"},{t:"SHADOWS HOUSE-\u5F71\u5B85-",ja:"\u30B7\u30E3\u30C9\u30FC\u30CF\u30A6\u30B9",by:"\u30BD\u30A6\u30DE\u30C8\u30A6",en:"Shadows House"},{t:"ACCA13\u5340\u76E3\u5BDF\u8AB2",ja:"ACCA13\u533A\u76E3\u5BDF\u8AB2",by:"\u30AA\u30CE\u30FB\u30CA\u30C4\u30E1",en:"ACCA: 13-Territory Inspection Dept."},{t:"\u9D28\u4E43\u6A4B\u8AD6\u7684\u7981\u5FCC\u63A8\u7406",ja:"\u9D28\u4E43\u6A4B\u30ED\u30F3\u306E\u7981\u65AD\u63A8\u7406",by:"\u5929\u91CE\u660E",en:"Ron Kamonohashi\u2019s Forbidden Deductions"},{t:"\u3010\u6211\u63A8\u7684\u5B69\u5B50\u3011",ja:"\u3010\u63A8\u3057\u306E\u5B50\u3011",by:"\u8D64\u5742\u30A2\u30AB\u3001\u6A2A\u69CD\u30E1\u30F3\u30B4",en:"Oshi no Ko"}]},{id:"comedy",zh:"\u8D85\u80FD\u8207\u7206\u7B11",en:"Powers and laughs",list:[{t:"\u9F4A\u6728\u6960\u96C4\u7684\u707D\u96E3",ja:"\u6589\u6728\u6960\u96C4\u306E\u03A8\u96E3",by:"\u9EBB\u751F\u5468\u4E00",en:"The Disastrous Life of Saiki K."},{t:"\u8DEF\u4EBA\u8D85\u80FD100",ja:"\u30E2\u30D6\u30B5\u30A4\u30B3100",by:"ONE",en:"Mob Psycho 100"},{t:"\u4E00\u62F3\u8D85\u4EBA",ja:"\u30EF\u30F3\u30D1\u30F3\u30DE\u30F3",by:"ONE\u3001\u6751\u7530\u96C4\u4ECB",en:"One-Punch Man"},{t:"\u808C\u8089\u9B54\u6CD5\u4F7F-MASHLE-",ja:"\u30DE\u30C3\u30B7\u30E5\u30EB-MASHLE-",by:"\u7532\u672C\u4E00",en:"Mashle: Magic and Muscles"}]},{id:"passion",zh:"\u904B\u52D5\u3001\u97F3\u6A02\u8207\u65E5\u5E38",en:"Sports, music and everyday life",list:[{t:"\u6392\u7403\u5C11\u5E74!!",ja:"\u30CF\u30A4\u30AD\u30E5\u30FC!!",by:"\u53E4\u8218\u6625\u4E00",en:"Haikyu!!"},{t:"\u5F37\u98A8\u5439\u62C2",ja:"\u98A8\u304C\u5F37\u304F\u5439\u3044\u3066\u3044\u308B",by:"\u4E09\u6D66\u3057\u3092\u3093",en:"Run with the Wind"},{t:"\u5931\u61B6\u6295\u6355",ja:"\u5FD8\u5374\u30D0\u30C3\u30C6\u30EA\u30FC",by:"\u307F\u304B\u308F\u7D75\u5B50",en:"Oblivion Battery"},{t:"\u5B64\u7368\u6416\u6EFE\uFF01",ja:"\u307C\u3063\u3061\u30FB\u3056\u30FB\u308D\u3063\u304F\uFF01",by:"\u306F\u307E\u3058\u3042\u304D",en:"Bocchi the Rock!"},{t:"\u53BB\u5531\u5361\u62C9OK\u5427\uFF01",ja:"\u30AB\u30E9\u30AA\u30B1\u884C\u3053\uFF01",by:"\u548C\u5C71\u3084\u307E",en:"Let\u2019s Go Karaoke!"},{t:"\u67DA\u6728\u5BB6\u7684\u56DB\u5144\u5F1F",ja:"\u67DA\u6728\u3055\u3093\u3061\u306E\u56DB\u5144\u5F1F\u3002",by:"\u85E4\u6CA2\u5FD7\u6708",en:"The Yuzuki Family\u2019s Four Sons"}]}];var Qm=new gt,Ey=new I(0,1,0),e0=i=>i*i*(3-2*i),Ay=i=>1-(1-i)**3;function n0(i,e,t){return new nt({side:xt,uniforms:{t:{value:i},env:e,gone:{value:-1},hot:{value:-1}},vertexShader:`attribute vec4 color;uniform float gone,hot;varying vec2 u;varying vec3 c,n,w;varying float g;
      void main(){float id=floor(color.a*255.+.5);u=uv;c=color.rgb;g=abs(id-hot)<.5?1.:0.;vec4 p=modelMatrix*vec4(position,1.);p.x-=g*.014;w=p.xyz;n=mat3(modelMatrix)*normal;
        gl_Position=abs(id-gone)<.5?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*p;}`,fragmentShader:`uniform sampler2D t;varying vec2 u;varying vec3 c,n,w;varying float g;${t}
      void main(){vec3 V=normalize(cameraPosition-w),N=normalize(n);if(dot(N,V)<0.)N=-N;vec3 q=c/(1.+1.2*max(0.,max(c.r,c.g)-.34)),a=pow(texture2D(t,u).rgb,vec3(2.2))*q*(2.5+g*.7);
        float f=pow(1.-clamp(dot(N,V),0.,1.),5.);a+=mirrorAt(w,reflect(-V,N),3.4)*(.035+.35*f)*smoothstep(.02,.30,max(c.r,c.b));gl_FragColor=vec4(pow(min(a,vec3(1.)),vec3(1./2.2)),1.);}`})}function ho(i,e,t,n){return new nt({side:xt,uniforms:{t:{value:i},env:e,lit:{value:0},base:{value:.4},gloss:{value:n}},vertexShader:"varying vec2 u;varying vec3 n,w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D t;uniform float lit,gloss,base;varying vec2 u;varying vec3 n,w;${t}
      void main(){vec3 V=normalize(cameraPosition-w),N=normalize(n);if(dot(N,V)<0.)N=-N;vec3 a=pow(texture2D(t,u).rgb,vec3(2.2));float nv=clamp(dot(N,V),0.,1.);
        vec3 l=mix(vec3(1.,.90,.78)*base,vec3(1.,.965,.92)*(.52+.46*nv),lit);a=a*l+mirrorAt(w,reflect(-V,N),2.6)*(gloss+.5*pow(1.-nv,5.))*(.4+.6*lit);gl_FragColor=vec4(pow(min(a,vec3(1.)),vec3(1./2.2)),1.);}`})}function ys(i,e,t,n,s){let r=new Mt,a=[i,i.clone().add(e),i.clone().add(e).add(t),i.clone().add(t)];return r.setAttribute("position",new rt(a.flatMap(o=>[o.x,o.y,o.z]),3)),r.setAttribute("normal",new rt([0,0,0,0].flatMap(()=>s),3)),r.setAttribute("uv",new rt([n[0],0,n[1],0,n[1],1,n[0],1],2)),r.setIndex([0,1,2,0,2,3]),r}var Ry=i=>{let e=new gn(i);return e.colorSpace=Dt,e.anisotropy=8,e},Nc=(i,e,t)=>{let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let s=new gn(n);return s.colorSpace=Dt,s.anisotropy=8,s},t0,Cy,Py,Iy;function Ef(i,e,t,n,s){let[r,,,a,o,l]=i,c=r==="m",h=new Ct,u=(S,b,T)=>new I(S,b,T),f=ho(e,t,n,c?.03:r==="cd"?.075:.028),d=r==="lp"?12:r==="cd"?52:102,g=r==="lp"?900:r==="cd"?660:690,x=g*2+d,p=g/x,m=(g+d)/x,v=c?[0,p]:[m,1],M=c?[m,1]:[0,p],y=[p,m],_=(S,b)=>{let T=new lt(S,b);return T.renderOrder=6,h.add(T),T};if(_(ys(u(-a/2,-o/2,l/2),u(a,0,0),u(0,o,0),v,[0,0,1]),f),_(ys(u(a/2,-o/2,-l/2),u(-a,0,0),u(0,o,0),s?[0,1]:M,[0,0,-1]),s?ho(Ry(s),t,n,.028):f),_(c?ys(u(a/2,-o/2,l/2),u(0,0,-l),u(0,o,0),y,[1,0,0]):ys(u(-a/2,-o/2,-l/2),u(0,0,l),u(0,o,0),y,[-1,0,0]),f),c){t0??=Nc((P,R,C)=>{P.fillStyle="#f1e6d2",P.fillRect(0,0,R,C);for(let N=0;N<R;N+=2)P.fillStyle=`rgba(120,90,60,${.05+N*7%11/90})`,P.fillRect(N,0,1,C)},128,16);let S=ho(t0,t,n,0),b=.0018,T=l/2-5e-4;_(ys(u(-a/2+b,-o/2+b,-T),u(0,0,2*T),u(0,o-2*b,0),[0,1],[-1,0,0]),S);for(let P of[1,-1]){let R=_(ys(u(a/2,P*(o/2-b),P*T),u(0,0,-P*2*T),u(-a+b,0,0),[0,1],[0,P,0]),S);R.material=S}}else{let S=_(ys(u(a/2,-o/2,l/2),u(0,0,-l),u(0,o,0),[y[0]+.001,y[0]+.002],[1,0,0]),f);for(let k of[1,-1])_(ys(u(-a/2,k*o/2,k*l/2),u(a,0,0),u(0,0,-k*l),[y[0]+.001,y[0]+.002],[0,k,0]),f);S.renderOrder=6;let b=r==="lp",T=b?a*.479:.06,P=b?Cy??=Nc((k,H)=>{let G=H/2;k.fillStyle="#0d0d11",k.fillRect(0,0,H,H);for(let O=88;O<G;O+=2.4)k.strokeStyle=`rgba(255,255,255,${.035+.045*(Math.sin(O*.33)>.2)+.05*(Math.sin(O*.061)>.93)})`,k.lineWidth=1.1,k.beginPath(),k.arc(G,G,O,0,7),k.stroke();for(let O of[.6,3.7]){let z=k.createConicGradient(O,G,G);z.addColorStop(0,"rgba(255,255,255,0)"),z.addColorStop(.05,"rgba(255,255,255,.20)"),z.addColorStop(.1,"rgba(255,255,255,0)"),z.addColorStop(1,"rgba(255,255,255,0)"),k.fillStyle=z,k.fillRect(0,0,H,H)}},1024,1024):Py??=Nc((k,H)=>{let G=H/2,O=k.createConicGradient(.3,G,G);["#dfe4ea","#f4d6e6","#cfe8f4","#e6f2cf","#f7f7f9","#c9cfd8","#dfe4ea","#d3e6f6","#f3e2c8","#e7d6f3","#f6f7f9","#cdd3dc","#dfe4ea"].forEach((z,Q)=>O.addColorStop(Q/12,z)),k.fillStyle=O,k.fillRect(0,0,H,H);for(let z=150;z<G;z+=5)k.strokeStyle="rgba(255,255,255,.10)",k.beginPath(),k.arc(G,G,z,0,7),k.stroke()},768,768),R=new Ct,C=new lt(new Ba(b?.0036:.0075,T,96,1),ho(P,t,n,b?.05:.16)),N=new Or(b?.05:.023,64),B=N.attributes.uv;C.renderOrder=6;for(let k=0;k<B.count;k++)B.setXY(k,v[0]+(v[1]-v[0])*(.22+.56*B.getX(k)),.22+.56*B.getY(k));let L=new lt(N,f);if(L.position.z=4e-4,L.renderOrder=6,R.add(C,L),!b){let k=new lt(new Or(.0076,40),ho(Iy??=Nc((H,G,O)=>{H.fillStyle="#e9e4da",H.fillRect(0,0,G,O)},128,16),t,n,.1));k.position.z=7e-4,k.renderOrder=6,R.add(k)}let W=C.clone();W.rotation.y=Math.PI,W.position.z=-3e-4,R.add(W),h.add(R),h.userData.disc=R,h.userData.slide=b?.148:.066,h.userData.clip=a/2}return h.userData.mats=new Set,h.traverse(S=>{S.material&&h.userData.mats.add(S.material)}),h.userData.size=[a,o,l],h.userData.map=e,s&&h.traverse(S=>{S.material?.uniforms.t.value.image===s&&(h.userData.rear=S.material.uniforms.t.value)}),h}var i0=i=>{let e=t=>new I(i[t],i[t+1],i[t+2]);return{p:e(6),q:new gt().setFromRotationMatrix(new Fe().makeBasis(e(9),e(12),e(15)))}};function s0(i,e,t,n,s){let r=e0(Math.min(1,n/.34)),a=e0(Math.max(0,(n-.24)/.76)),o=e.p.clone();o.x-=i.userData.reach*r;let l=Math.sin(a*Math.PI)*.045;i.position.lerpVectors(o,t.p,a),i.position.y+=l,Qm.setFromAxisAngle(Ey,s),i.quaternion.slerpQuaternions(e.q,t.q.clone().multiply(Qm),a);for(let c of i.userData.mats)c.uniforms.lit.value=a}function r0(i,e){let t=i.userData.disc;if(!t)return;let n=Ay(e);t.position.x=i.userData.slide*n,t.rotation.z=-Math.PI*1.25*n,t.visible=e>.001}var Fc={LIFE:{moves:{"1":[1.26,3.37,.692],"2":[1.24951,3.35835,.81744],"3":[1.41,3.57,.825],"4":[1.40376,3.55826,.9314],"5":[.02,4.91,.925],"6":[.02197,4.9003,1.057],"7":[1.555,4.89,1.71824],"8":[.3,4.63,.82],"9":[.3,4.63,.7696],"10":[.3,4.63,.82],"11":[.3,4.63,.796],"12":[0,5,3.24],"13":[0,5,3.24],"14":[1.485,3.18854,1.8405],"15":[1.497,2.33453,1.8135]},flames:[[.35,2.71,.672,1],[-.49,4.93,1.1595,1],[-.27,4.93,1.1595,1],[-.38,4.93,1.1979,1],[-1.55,2.245,1.4798,.92],[-1.55,2.395,1.4798,.92]],lamp:[.05,3.15,3.76803]},STARS:[[12.83,88,11.63,.14],[-68.01,88,54.5,.2],[-12.13,88,37.66,.2],[9.04,88,45.15,.1],[12.24,88,42.86,.2],[-60.39,88,46.74,.1],[17.85,88,35.31,.28],[41.58,88,33.68,.28],[-48.03,88,50.33,.1],[11.16,88,36.84,.2],[34.42,88,24.26,.1],[-57.29,88,31.16,.2],[-52.2,88,34.92,.1],[69.3,88,13.11,.2],[-23.98,88,27.56,.28],[11.98,88,33.18,.1],[24.62,88,12.22,.2],[22.07,88,61.63,.28],[-32.31,88,29.45,.2],[-71.62,88,33.47,.14],[16.64,88,35.17,.14],[40.23,88,15.86,.14],[-15.32,88,57.59,.28],[-62.91,88,32.81,.2],[54.6,88,23.76,.28],[72.97,88,45.18,.28],[68.66,88,17,.14],[-52.31,88,43.9,.1],[-2.26,88,40.22,.2],[-32.71,88,16.72,.2],[16.47,88,25.89,.14],[28.57,88,36.32,.1],[67.78,88,45.07,.28],[-15.29,88,29.89,.28],[20.14,88,12.3,.1],[72.7,88,32.35,.1],[-23.99,88,11.79,.1],[10.02,88,37.44,.2],[17.06,88,12.73,.14],[17.11,88,16.87,.2],[-3.88,88,15.11,.28],[73.97,88,33.7,.28],[-28.22,88,16.64,.2],[36.05,88,34.37,.14],[2.45,88,19.88,.2],[-53.01,88,37.79,.1],[38.72,88,24.8,.1],[29.43,88,22.84,.2],[-41.58,88,37.7,.2],[20.47,88,41.5,.14],[45.91,88,52.37,.14],[-45.01,88,35.12,.1],[73.44,88,50.88,.28],[-36.12,88,45.7,.2],[-7.92,88,58.66,.2],[68.25,88,28.33,.14],[-24.34,88,34.58,.1],[-3.08,88,43.61,.1],[50.2,88,15.35,.28],[42.35,88,48.76,.28],[58.35,88,32,.2],[-61.99,88,59.15,.28],[-5.53,88,48.4,.1],[33.72,88,18.01,.14],[-5.2,88,43.76,.28],[23.59,88,27.57,.14],[-71.79,88,51.37,.1],[3.99,88,58.48,.28],[72.98,88,19.32,.14],[-70.8,88,20.28,.14],[39.55,88,26.28,.28],[50.13,88,12.23,.2],[47.26,88,36.39,.14],[4.77,88,36.75,.1],[55.92,88,50.15,.1],[41.41,88,16.94,.14],[-3.98,88,47.44,.1],[-26.1,88,36.47,.28],[42.64,88,14.62,.1],[-37.73,88,23.68,.1],[39,88,57.36,.28],[-26.16,88,60.59,.14],[28.91,88,32.97,.28],[1.16,88,22.13,.2],[63.42,88,56.32,.14],[51,88,16.27,.1],[-16.15,88,25.75,.14],[-10.75,88,20.27,.2],[-51.83,88,46.95,.2],[-53.55,88,55.79,.28],[-42.06,88,59.48,.28],[57.74,88,17.63,.14],[-50.78,88,31.87,.28],[-24.13,88,19.37,.2],[-61.17,88,28.4,.2],[8.11,88,32.34,.1],[-30.68,88,59.92,.1],[72.76,88,50.78,.1],[-62.39,88,23.41,.14],[-34.43,88,15.87,.28],[52.44,88,44.83,.2],[-14.11,88,37.44,.28],[30.06,88,13.74,.1],[44.94,88,18.72,.1],[-61.72,88,22.81,.14],[-65.01,88,54.73,.28],[-73.27,88,61.7,.28],[64,88,23.2,.14],[-68.52,88,46.61,.1],[70.38,88,22.88,.14],[-44.73,88,25.54,.2],[4.66,88,19.91,.28],[-22.95,88,9.96,.2],[-69.46,88,9.98,.14],[2.14,88,22.02,.28],[-59.06,88,52.4,.28],[23.48,88,37.93,.28],[70.55,88,25.31,.14],[72.37,88,27.16,.14],[-14.3,88,27.42,.1],[18.82,88,55.63,.28],[-50.51,88,13.48,.28],[55.58,88,44.54,.2],[14.82,88,45.71,.1],[-6.08,88,17.35,.28],[-74.46,88,28.3,.2],[70.89,88,37.99,.14],[-69.83,88,55.77,.14],[-17.76,88,34.16,.14],[-37.77,88,50.14,.1],[-35.37,88,13.76,.28],[13.02,88,29.88,.2],[-29.36,88,21.34,.14],[23.63,88,46.95,.28],[39.65,88,47.2,.28],[-52.58,88,47.38,.14],[58.79,88,42.25,.14],[61.48,88,48.9,.1],[48.96,88,39.96,.14],[-62.24,88,11.22,.2],[68.93,88,28.96,.28],[8.78,88,42.27,.14],[-1.61,88,9.18,.1],[37.24,88,35.66,.1],[35.52,88,22.37,.1],[51.92,88,21.44,.14],[-40.39,88,43.45,.28],[-.91,88,29.28,.28],[61.57,88,24.23,.1],[17.55,88,43.07,.1],[14.96,88,26.58,.2],[18.17,88,16.07,.28],[25.8,88,45.69,.28],[-31.37,88,36.38,.28],[-5.12,88,49.66,.14],[-28.25,88,13.55,.28],[-72.37,88,33.33,.28],[74.1,88,29.5,.14],[-63.81,88,13.79,.2],[67.91,88,16.03,.2],[-40.29,88,56.58,.28],[-15.89,88,17.43,.28],[27.24,88,30.49,.14],[-12.57,88,28.93,.1],[51.03,88,9.09,.2],[50.87,88,15.36,.14],[31.95,88,56.78,.2],[-37.02,88,12.44,.28],[-20.89,88,31.69,.2],[53.14,88,23.87,.1],[50.2,88,24.14,.14],[-37.6,88,23.08,.2],[-46.52,88,28.79,.28],[57.64,88,52.03,.28],[62.01,88,58.86,.14],[32.94,88,11.62,.28],[21.67,88,24.17,.1],[61.79,88,38.16,.14],[-4.17,88,27.21,.2],[-36.64,88,48.15,.2],[-14.07,88,21.65,.28],[8.6,88,29.9,.14],[21.48,88,12.98,.28],[7.56,88,33.01,.2],[-54.06,88,19.2,.1],[-48.8,88,38.46,.2],[-39.13,88,22.69,.14],[58.09,88,48.73,.28],[-17.57,88,48.53,.14],[-18.47,88,26.92,.1],[-.28,88,39.44,.2],[-56.12,88,35.68,.14],[-17.32,88,43.23,.28],[68.09,88,53.98,.1],[-55.91,88,31.54,.28],[70.24,88,34.96,.1],[-16.27,88,58.12,.28],[70.84,88,22.17,.1],[-41.43,88,17.06,.1],[66.22,88,47.25,.28],[-74.8,88,15.66,.1],[21.83,88,25.1,.14],[18.97,88,37,.28],[29.79,88,14.94,.1],[-29.95,88,59.01,.14],[-16.79,88,20.85,.1],[-73.43,88,24.98,.28],[-33.21,88,25.77,.14],[-37.94,88,59.91,.2],[-66.7,88,19.29,.28],[-62.84,88,21.08,.28],[63.77,88,21.02,.1],[29.37,88,47.07,.2],[27.39,88,19.5,.2],[35.87,88,35.76,.14],[-.65,88,19.62,.14],[39.07,88,24.63,.28],[16.51,88,56.51,.28],[-12.45,88,44.26,.14],[63.29,88,11.88,.1],[71.12,88,16.52,.1],[31.48,88,18.76,.28],[59.73,88,55.83,.1],[74.63,88,58.37,.2],[3.72,88,33.78,.2],[24.66,88,29.07,.2],[72.75,88,32.45,.1],[-74.57,88,23.83,.2],[-11.97,88,55.91,.14],[-17.98,88,49.74,.2],[48.3,88,31.92,.1]],ITEMS:[["\u6F14\u5531\u6703\u7968\u6839",-1.63,2.215,1.565,-1.51,3.145,2.175],["\u8774\u8776\u6A19\u672C",-1.63,3.14,1.75,-1.6,3.44,2.11],["\u661F\u661F\u756B",-1.63,3.36,1.95,-1.6,3.66,2.29],["\u82B1\u6735\u756B",-1.63,3.75,1.82,-1.6,4.09,2.22],["\u8449\u5B50\u756B",-1.63,2.585,1.245,-1.6,2.855,1.555],["\u5C0F\u9CE5\u6D77\u5831",-1.63,1.97,1.985,-1.6,2.19,2.275],["\u5531\u7247\u6D77\u5831",-1.63,3.57,1.95,-1.6,3.81,2.29],["\u6D77\u6D6A\u6D77\u5831",-1.63,4.085,1.955,-1.6,4.335,2.305],["\u6E56\u7684\u6D77\u5831",-1.63,4.27,1.365,-1.6,4.61,1.835],["\u661F\u5716",-1.63,2.84,1.3,-1.6,3,1.52],["\u8336\u82B1\u660E\u4FE1\u7247",-1.63,2.73,.97,-1.6,2.95,1.29],["\u591C\u665A\u660E\u4FE1\u7247",-1.63,2.995,.98,-1.6,3.165,1.22],["\u98A8\u666F\u660E\u4FE1\u7247",-1.63,3.2,1.045,-1.6,3.44,1.215],["\u5C0F\u9CE5\u660E\u4FE1\u7247",-1.63,3.47,.98,-1.6,3.65,1.24],["\u6708\u76F8\u660E\u4FE1\u7247",-1.63,3.705,1.01,-1.6,3.875,1.25],["\u9580\u908A\u661F\u5716",-1.63,1.14,1.79,-1.6,1.42,2.19],["\u9580\u908A\u8336\u82B1\u6D77\u5831",-1.63,1.02,1.23,-1.6,1.38,1.71],["\u9580\u908A\u5531\u7247\u6D77\u5831",-1.63,.75,1.75,-1.6,1.01,2.11],["\u9580\u908A\u591C\u666F\u6D77\u5831",-1.63,.64,1.26,-1.6,.92,1.64],["\u9580\u908A\u6E56\u666F\u756B",1.6,1.27,1.13,1.64,1.65,1.6],["\u9580\u908A\u8449\u5B50\u756B",1.6,.8,1.81,1.64,1.16,2.23],["\u9580\u908A\u82B1\u6735\u756B",1.6,.79,1.31,1.64,1.21,1.81],["\u9580\u908A\u8774\u8776\u756B",1.6,.4,1.62,1.64,.76,2.06],["\u4E7E\u71E5\u82B1",-1.63,3.37,1.68,-1.6,3.61,1.92],["\u58C1\u71C8",-1.63,2.22,1.28,-1.5,2.42,1.52],["\u5E8A",-1.61,2.93,.48,-.65,4.17,.6],["\u6795\u982D",-1.54,4.52,.56,-1.06,4.72,.84],["\u639B\u6BEF",-1.605,4.88,.88,-.605,4.98,2.36],["\u71ED\u53F0",-.51,4.9,.92,-.25,4.96,1.2],["\u671B\u9060\u93E1",-.42,4.4,1,-.12,4.85,1.42],["\u5C0F\u5154\u5B50",-.035,4.86,.925,.075,4.96,1.095],["\u73BB\u7483\u676F\u8207\u975E\u6D32\u83CA",-.195,4.855,.925,-.075,4.955,1.135],["\u73BB\u7483\u74F6",.17,4.89,.91,.27,4.97,1.09],["\u5F69\u8272\u73BB\u7483\u6AAF\u71C8",.28,4.66,.76,.58,4.86,1.16],["\u96FB\u8166",.81,4.73,.88,1.53,4.77,1.3],["\u6C99\u6F0F",.26,4.59,.756,.34,4.67,.884],["\u7CBE\u88DD\u66F8",.323,4.43,.759,.503,4.57,.811],["\u9375\u76E4",.91,4.46,.76,1.29,4.6,.8],["\u6905\u5B50",.38,4,.2,.86,4.2,1.04],["\u73BB\u7483\u7F69\u6708\u4EAE",1.305,4.84,1.63,1.475,4.94,1.87],["\u6E3E\u5929\u5100",1.495,4.84,1.63,1.615,4.94,1.79],["\u6E56\u666F\u5C0F\u756B",1.33,4.96,1.99,1.59,5,2.35],["\u66F8\u67B6\u4E0A\u5C64",1.42,2.55,2.16,1.55,3.9,2.42],["\u66F8\u67B6\u4E2D\u5C64",1.42,2.5,1.8,1.55,4,2.05],["\u66F8\u67B6\u4E0B\u5C64",1.42,2.6,1.4,1.55,4.2,1.65],["\u5531\u7247\u6A5F",1.23,2.86,.71,1.59,3.34,.81],["\u99AC\u514B\u676F",.71,2.625,.595,.82,2.725,.695],["\u5C0F\u82B1\u675F",.475,2.675,.62,.665,2.835,.95],["\u881F\u71ED",.32,2.68,.59,.38,2.74,.73],["\u66F8\u5806",-.59,3,-.01,-.25,3.24,.21],["\u8568\u985E",-.72,2.1,.02,-.32,2.5,.42],["\u5782\u4E0B\u4F86\u7684\u76C6\u683D",1.39,2.36,1.45,1.63,2.6,2.42],["\u9E7F\u89D2\u8568",1.35,1.22,1.68,1.63,1.72,2.25],["\u5C0F\u9E7F\u89D2\u8568",1.45,2.74,1.04,1.63,3.06,1.36],["\u9738\u738B\u9CF3\u68A8",-1.07,2.405,.65,-.79,2.685,.83],["\u6F02\u6D41\u6728\u8207\u7A7A\u6C23\u9CF3\u68A8",1.49,2.26,1.06,1.63,2.72,1.28],["\u9285\u5708\u7A7A\u6C23\u9CF3\u68A8",1.41,3.84,1.09,1.59,4.02,1.27],["\u8C9D\u6BBC\u7A7A\u6C23\u9CF3\u68A8",.068,4.875,.92,.168,4.975,1.02],["\u65C5\u884C\u6A5F\u7968",-1.63,3.25,1.33,-1.58,4.25,1.68],["\u7FBD\u6BDB\u5C0F\u7AF9\u7C43",1.46,3.17,1.05,1.64,3.43,1.36],["\u7AF9\u7DE8\u5C0F\u63D0\u7C43",1.42,2.37,1.415,1.64,2.74,1.68],["\u9802\u91DD\u82B1\u74F6",1.443,3.46,1.41,1.493,3.53,1.47],["\u7DDA\u8EF8",1.445,3.681,1.81,1.505,3.781,1.87],["\u8FF7\u4F60\u8336\u5177",1.43,3.354,1.811,1.55,3.474,1.859],["\u5C0F\u9054\u6469",1.453,3.155,1.811,1.517,3.223,1.875],["\u706B\u67F4\u76D2\u62BD\u5C5C",1.452,2.3,1.412,1.504,2.36,1.468],["\u5C0F\u6728\u5076",1.47,2.311,1.81,1.51,2.391,1.89],["\u770B\u904E\u7684\u52D5\u756B",1.425,2.619,1.808,1.535,2.809,1.856],["\u5C0F\u4ED9\u4EBA\u638C",1.482,3.482,2.17,1.532,3.582,2.25],["\u5531\u7247\u6AC3\u65C1\u7684\u9ED1\u81A0",1.2,2.65,0,1.62,2.83,.33],["\u91D1\u5C6C\u6A39\u8207\u540A\u98FE",.525,4.545,.745,.905,4.765,1.165],["\u6F14\u5531\u6703\u6BDB\u5DFE",-1.63,.62,.03,-1.28,2.22,1.05],["\u96FB\u8166\u4E3B\u6A5F",1.06,4.515,0,1.31,4.955,.395],["\u7DA0\u8272\u96F6\u98DF\u5305",1.09,4.555,.395,1.24,4.655,.575],["\u6708\u76F8\u9418",-.21,4.95,3.03,.21,4.99,3.45],["\u99AC\u8CFD\u514B\u71C8",-.11,2.99,2.19,.21,3.31,2.67],["\u884C\u674E\u7BB1",-1.488,2.366,.014,-.752,2.754,.665],["\u5C0F\u9CE5",1.17,3.278,.679,1.572,3.732,1.153],["\u65E5\u8A18\u672C",.245,2.245,.601,.815,2.675,.646]],BOOKS:[["m",0,1,.115,.176,.015,1.53632,1.9019,-3.9975,-1,0,0,0,1,0,0,0,-1,[2,1958,66,2056],[2,1286,44,1616],[70,1958,134,2056]],["m",0,2,.115,.176,.017,1.53482,1.9019,-3.9808,-1,0,0,0,1,0,0,0,-1,[138,1958,202,2056],[48,1286,90,1616],[206,1958,270,2056]],["m",0,3,.115,.176,.0158,1.53604,1.9019,-3.9637,-1,0,0,0,1,0,0,0,-1,[274,1958,338,2056],[94,1286,136,1616],[342,1958,406,2056]],["m",0,4,.115,.176,.0177,1.53606,1.9019,-3.94625,-1,0,0,0,1,0,0,0,-1,[410,1958,474,2056],[140,1286,182,1616],[478,1958,542,2056]],["m",0,5,.115,.176,.0165,1.5346,1.9019,-3.92845,-1,0,0,0,1,0,0,0,-1,[546,1958,610,2056],[186,1286,228,1616],[614,1958,678,2056]],["m",0,6,.115,.176,.0153,1.53591,1.9019,-3.91185,-1,0,0,0,1,0,0,0,-1,[682,1958,746,2056],[232,1286,274,1616],[750,1958,814,2056]],["m",0,7,.115,.176,.0173,1.5346,1.9019,-3.89485,-1,0,0,0,1,0,0,0,-1,[818,1958,882,2056],[278,1286,320,1616],[886,1958,950,2056]],["m",0,8,.115,.176,.016,1.53649,1.9019,-3.8775,-1,0,0,0,1,0,0,0,-1,[954,1958,1018,2056],[324,1286,366,1616],[1022,1958,1086,2056]],["m",0,9,.115,.176,.018,1.53595,1.9019,-3.8598,-1,0,0,0,1,0,0,0,-1,[1090,1958,1154,2056],[370,1286,412,1616],[1158,1958,1222,2056]],["m",0,10,.115,.176,.0168,1.53665,1.9019,-3.8417,-1,0,0,0,1,0,0,0,-1,[1226,1958,1290,2056],[416,1286,458,1616],[1294,1958,1358,2056]],["m",0,11,.115,.176,.0156,1.53443,1.9019,-3.8248,-1,0,0,0,1,0,0,0,-1,[1362,1958,1426,2056],[462,1286,504,1616],[1430,1958,1494,2056]],["m",0,12,.115,.176,.0176,1.53506,1.9019,-3.8075,-1,0,0,0,1,0,0,0,-1,[1498,1958,1562,2056],[508,1286,550,1616],[1566,1958,1630,2056]],["m",0,13,.115,.176,.0163,1.53579,1.9019,-3.78985,-1,0,0,0,1,0,0,0,-1,[1634,1958,1698,2056],[554,1286,596,1616],[1702,1958,1766,2056]],["m",1,1,.115,.176,.0151,1.53521,2.2619,-3.85245,-1,0,0,0,1,0,0,0,-1,[1770,1958,1834,2056],[600,1286,642,1616],[1838,1958,1902,2056]],["m",1,2,.115,.176,.0171,1.53485,2.2619,-3.83565,-1,0,0,0,1,0,0,0,-1,[1906,1958,1970,2056],[646,1286,688,1616],[1974,1958,2038,2056]],["m",1,3,.115,.176,.0159,1.5347,2.2619,-3.81845,-1,0,0,0,1,0,0,0,-1,[2,2064,66,2162],[692,1286,734,1616],[70,2064,134,2162]],["m",1,4,.115,.176,.0178,1.53649,2.2619,-3.8009,-1,0,0,0,1,0,0,0,-1,[138,2064,202,2162],[738,1286,780,1616],[206,2064,270,2162]],["m",1,5,.115,.176,.0166,1.53569,2.2619,-3.783,-1,0,0,0,1,0,0,0,-1,[274,2064,338,2162],[784,1286,826,1616],[342,2064,406,2162]],["m",1,6,.115,.176,.0154,1.53596,2.2619,-3.7663,-1,0,0,0,1,0,0,0,-1,[410,2064,474,2162],[830,1286,872,1616],[478,2064,542,2162]],["m",1,7,.115,.176,.0174,1.53563,2.2619,-3.7492,-1,0,0,0,1,0,0,0,-1,[546,2064,610,2162],[876,1286,918,1616],[614,2064,678,2162]],["m",1,8,.115,.176,.0162,1.53522,2.2619,-3.7317,-1,0,0,0,1,0,0,0,-1,[682,2064,746,2162],[922,1286,964,1616],[750,2064,814,2162]],["m",1,9,.115,.176,.0181,1.53606,2.2619,-3.71385,-1,0,0,0,1,0,0,0,-1,[818,2064,882,2162],[968,1286,1010,1616],[886,2064,950,2162]],["m",1,10,.115,.176,.0169,1.53568,2.2619,-3.69565,-1,0,0,0,1,0,0,0,-1,[954,2064,1018,2162],[1014,1286,1056,1616],[1022,2064,1086,2162]],["m",1,11,.115,.176,.0157,1.53617,2.2619,-3.67865,-1,0,0,0,1,0,0,0,-1,[1090,2064,1154,2162],[1060,1286,1102,1616],[1158,2064,1222,2162]],["m",1,12,.115,.176,.0177,1.53589,2.2619,-3.66125,-1,0,0,0,1,0,0,0,-1,[1226,2064,1290,2162],[1106,1286,1148,1616],[1294,2064,1358,2162]],["m",1,13,.115,.176,.0164,1.53631,2.2619,-3.6435,-1,0,0,0,1,0,0,0,-1,[1362,2064,1426,2162],[1152,1286,1194,1616],[1430,2064,1494,2162]],["m",1,14,.115,.176,.0152,1.53535,2.26144,-3.61137,-1,0,0,0,.98384,-.17903,0,-.17903,-.98384,[1498,2064,1562,2162],[1198,1286,1240,1616],[1566,2064,1630,2162]],["m",2,1,.115,.176,.0172,1.53576,1.9019,-3.6644,-1,0,0,0,1,0,0,0,-1,[1634,2064,1698,2162],[1244,1286,1286,1616],[1702,2064,1766,2162]],["m",2,2,.115,.176,.016,1.53474,1.9019,-3.6471,-1,0,0,0,1,0,0,0,-1,[1770,2064,1834,2162],[1290,1286,1332,1616],[1838,2064,1902,2162]],["m",2,3,.115,.176,.018,1.53643,1.9019,-3.6294,-1,0,0,0,1,0,0,0,-1,[1906,2064,1970,2162],[1336,1286,1378,1616],[1974,2064,2038,2162]],["m",2,4,.115,.176,.0167,1.53633,1.9019,-3.61135,-1,0,0,0,1,0,0,0,-1,[2,2170,66,2268],[1382,1286,1424,1616],[70,2170,134,2268]],["m",2,5,.115,.176,.0155,1.53502,1.9019,-3.59455,-1,0,0,0,1,0,0,0,-1,[138,2170,202,2268],[1428,1286,1470,1616],[206,2170,270,2268]],["m",2,6,.115,.176,.0175,1.53465,1.9019,-3.57735,-1,0,0,0,1,0,0,0,-1,[274,2170,338,2268],[1474,1286,1516,1616],[342,2170,406,2268]],["m",2,7,.115,.176,.0163,1.5359,1.9019,-3.55975,-1,0,0,0,1,0,0,0,-1,[410,2170,474,2268],[1520,1286,1562,1616],[478,2170,542,2268]],["m",2,8,.115,.176,.015,1.53528,1.9019,-3.5434,-1,0,0,0,1,0,0,0,-1,[546,2170,610,2268],[1566,1286,1608,1616],[614,2170,678,2268]],["m",2,9,.115,.176,.017,1.53589,1.9019,-3.5267,-1,0,0,0,1,0,0,0,-1,[682,2170,746,2268],[1612,1286,1654,1616],[750,2170,814,2268]],["m",2,10,.115,.176,.0158,1.53548,1.90157,-3.49483,-1,0,0,0,.98558,-.16918,0,-.16918,-.98558,[818,2170,882,2268],[1658,1286,1700,1616],[886,2170,950,2268]],["m",3,1,.115,.176,.0178,1.53467,2.2619,-3.46724,-1,0,0,0,1,0,0,0,-1,[954,2170,1018,2268],[1704,1286,1746,1616],[1022,2170,1086,2268]],["m",3,2,.115,.176,.0165,1.53466,2.2619,-3.44939,-1,0,0,0,1,0,0,0,-1,[1090,2170,1154,2268],[1750,1286,1792,1616],[1158,2170,1222,2268]],["m",3,3,.115,.176,.0153,1.53604,2.2619,-3.43279,-1,0,0,0,1,0,0,0,-1,[1226,2170,1290,2268],[1796,1286,1838,1616],[1294,2170,1358,2268]],["m",3,4,.115,.176,.0173,1.57048,2.26175,-3.35644,0,0,1,.15932,.98723,0,-.98723,.15932,0,[2,822,302,1282],[1842,1286,1884,1616],[1362,2170,1426,2268]],["m",4,1,.115,.176,.0161,1.53587,1.9019,-3.13849,-1,0,0,0,1,0,0,0,-1,[1430,2170,1494,2268],[1888,1286,1930,1616],[1498,2170,1562,2268]],["m",4,2,.115,.176,.0181,1.53507,1.9019,-3.12069,-1,0,0,0,1,0,0,0,-1,[1566,2170,1630,2268],[1934,1286,1976,1616],[1634,2170,1698,2268]],["m",4,3,.115,.176,.0168,1.53463,1.9019,-3.10254,-1,0,0,0,1,0,0,0,-1,[1702,2170,1766,2268],[1980,1286,2022,1616],[1770,2170,1834,2268]],["m",4,4,.115,.176,.0156,1.53446,1.9019,-3.08564,-1,0,0,0,1,0,0,0,-1,[1838,2170,1902,2268],[2,1624,44,1954],[1906,2170,1970,2268]],["m",4,5,.115,.176,.0176,1.53439,1.9019,-3.06834,-1,0,0,0,1,0,0,0,-1,[1974,2170,2038,2268],[48,1624,90,1954],[2,2276,66,2374]],["m",4,6,.115,.176,.0164,1.57092,1.90168,-2.99484,0,0,1,.15932,.98723,0,-.98723,.15932,0,[306,822,606,1282],[94,1624,136,1954],[70,2276,134,2374]],["m",5,1,.115,.176,.0151,1.53637,1.9019,-2.91129,-1,0,0,0,1,0,0,0,-1,[138,2276,202,2374],[140,1624,182,1954],[206,2276,270,2374]],["m",5,2,.115,.176,.0171,1.5364,1.9019,-2.89449,-1,0,0,0,1,0,0,0,-1,[274,2276,338,2374],[186,1624,228,1954],[342,2276,406,2374]],["m",5,3,.115,.176,.0159,1.5361,1.9019,-2.87729,-1,0,0,0,1,0,0,0,-1,[410,2276,474,2374],[232,1624,274,1954],[478,2276,542,2374]],["m",5,4,.115,.176,.0179,1.53456,1.9018,-2.84578,-1,0,0,0,.98723,-.15932,0,-.15932,-.98723,[546,2276,610,2374],[278,1624,320,1954],[614,2276,678,2374]],["m",6,1,.115,.176,.0167,1.53589,1.9019,-2.60558,-1,0,0,0,1,0,0,0,-1,[682,2276,746,2374],[324,1624,366,1954],[750,2276,814,2374]],["m",6,2,.115,.176,.0154,1.53461,1.9019,-2.58883,-1,0,0,0,1,0,0,0,-1,[818,2276,882,2374],[370,1624,412,1954],[886,2276,950,2374]],["m",6,3,.115,.176,.0174,1.53643,1.9019,-2.57173,-1,0,0,0,1,0,0,0,-1,[954,2276,1018,2374],[416,1624,458,1954],[1022,2276,1086,2374]],["m",6,4,.115,.176,.0162,1.53587,1.9019,-2.55423,-1,0,0,0,1,0,0,0,-1,[1090,2276,1154,2374],[462,1624,504,1954],[1158,2276,1222,2374]],["m",6,5,.115,.176,.0182,1.5361,1.9019,-2.53633,-1,0,0,0,1,0,0,0,-1,[1226,2276,1290,2374],[508,1624,550,1954],[1294,2276,1358,2374]],["m",6,6,.115,.176,.0169,1.57068,1.90172,-2.46253,0,0,1,.15932,.98723,0,-.98723,.15932,0,[610,822,910,1282],[554,1624,596,1954],[1362,2276,1426,2374]],["lp",9,0,.312,.312,.0045,1.59077,1.56838,-4.03,0,0,1,.13459,.9909,0,-.9909,.13459,0,[2,2,406,406],[2,2492,6,2552],[2,2492,6,2552]],["lp",9,1,.312,.312,.0045,1.59077,1.56838,-3.34,0,0,1,.13459,.9909,0,-.9909,.13459,0,[410,2,814,406],[10,2492,14,2552],[10,2492,14,2552]],["lp",9,2,.312,.312,.0045,1.38603,.15488,-2.76169,.9992,0,.03999,.00716,.98384,-.17889,-.03934,.17903,.98306,[818,2,1222,406],[18,2492,22,2552],[18,2492,22,2552]],["lp",9,3,.312,.312,.0045,1.59477,1.56838,-3.685,0,0,1,.13459,.9909,0,-.9909,.13459,0,[1226,2,1630,406],[26,2492,30,2552],[26,2492,30,2552]],["lp",9,4,.312,.312,.0045,1.43379,.15404,-2.7403,.9992,0,-.03999,-.00834,.97803,-.20829,.03911,.20846,.97725,[1634,2,2038,406],[34,2492,38,2552],[34,2492,38,2552]],["lp",9,5,.312,.312,.0045,1.41437,.15558,-2.78308,.99955,0,-.03,-.00448,.98877,-.14937,.02966,.14944,.98833,[2,414,406,818],[42,2492,46,2552],[42,2492,46,2552]],["lp",9,6,.312,.312,.0045,1.59477,1.56838,-2.995,0,0,1,.13459,.9909,0,-.9909,.13459,0,[410,414,814,818],[50,2492,54,2552],[50,2492,54,2552]],["lp",9,7,.312,.312,.0045,1.39791,.15306,-2.71883,.9982,0,-.05996,-.01425,.97134,-.23727,.05825,.2377,.96959,[818,414,1222,818],[58,2492,62,2552],[58,2492,62,2552]],["cd",9,8,.142,.125,.0102,1.53275,1.8764,-3.34305,1,0,0,0,1,0,0,0,1,[2,2378,126,2488],[914,822,936,1122],[914,822,936,1122]],["cd",9,9,.142,.125,.0102,1.53185,1.8764,-3.33215,1,0,0,0,1,0,0,0,1,[130,2378,254,2488],[940,822,962,1122],[940,822,962,1122]],["cd",9,10,.142,.125,.0102,1.53212,1.8764,-3.32125,1,0,0,0,1,0,0,0,1,[258,2378,382,2488],[966,822,988,1122],[966,822,988,1122]],["cd",9,11,.142,.125,.0102,1.5329,1.8764,-3.31035,1,0,0,0,1,0,0,0,1,[386,2378,510,2488],[992,822,1014,1122],[992,822,1014,1122]],["cd",9,12,.142,.125,.0102,1.53355,1.8764,-3.29945,1,0,0,0,1,0,0,0,1,[514,2378,638,2488],[1018,822,1040,1122],[1018,822,1040,1122]],["cd",9,13,.142,.125,.0102,1.53282,1.8764,-3.28855,1,0,0,0,1,0,0,0,1,[642,2378,766,2488],[1044,822,1066,1122],[1044,822,1066,1122]],["cd",9,14,.142,.125,.0102,1.53359,1.8764,-3.27765,1,0,0,0,1,0,0,0,1,[770,2378,894,2488],[1070,822,1092,1122],[1070,822,1092,1122]],["cd",9,15,.142,.125,.0102,1.5331,1.8764,-3.26675,1,0,0,0,1,0,0,0,1,[898,2378,1022,2488],[1096,822,1118,1122],[1096,822,1118,1122]],["cd",9,16,.142,.125,.0102,1.53391,1.8759,-3.24474,1,0,0,0,.98384,-.17903,0,.17903,.98384,[1026,2378,1150,2488],[1122,822,1144,1122],[1122,822,1144,1122]],["cd",9,17,.142,.125,.0102,1.5322,2.2364,-3.25934,1,0,0,0,1,0,0,0,1,[1154,2378,1278,2488],[1148,822,1170,1122],[1148,822,1170,1122]],["cd",9,18,.142,.125,.0102,1.53337,2.2364,-3.24844,1,0,0,0,1,0,0,0,1,[1282,2378,1406,2488],[1174,822,1196,1122],[1174,822,1196,1122]],["cd",9,19,.142,.125,.0102,1.53329,2.2364,-3.23754,1,0,0,0,1,0,0,0,1,[1410,2378,1534,2488],[1200,822,1222,1122],[1200,822,1222,1122]],["cd",9,20,.142,.125,.0102,1.53194,2.2364,-3.22664,1,0,0,0,1,0,0,0,1,[1538,2378,1662,2488],[1226,822,1248,1122],[1226,822,1248,1122]],["cd",9,21,.142,.125,.0102,1.53368,2.2364,-3.21574,1,0,0,0,1,0,0,0,1,[1666,2378,1790,2488],[1252,822,1274,1122],[1252,822,1274,1122]],["cd",9,22,.142,.125,.0102,1.53188,2.2364,-3.20484,1,0,0,0,1,0,0,0,1,[1794,2378,1918,2488],[1278,822,1300,1122],[1278,822,1300,1122]],["cd",9,23,.142,.125,.0102,1.53388,2.23601,-3.18404,1,0,0,0,.98723,-.15932,0,.15932,.98723,[1922,2378,2046,2488],[1304,822,1326,1122],[1304,822,1326,1122]]]};var Af=["natori","VAUNDY","YONEZU KENSHI"],uo=[["2026-11-01","VAUNDY","ASIA ARENA TOUR 2026"],["2026-06-06","King Gnu","CEN+RAL Tour 2026"],["2026-12-26","KENSHI YONEZU","2026\u20132027 WORLD TOUR","GHOST"],["2025-08-30","\u661F\u91CE\u6E90","MAD HOPE"],["2026-08-09","\u306A\u3068\u308A","ONE-MAN LIVE TOUR","\u884C\u9032"],["2026-10-31","Fujii Kaze","Prema World Tour"],["2026-07-04","\u51DB\u3068\u3057\u3066\u6642\u96E8","TK from","ASIA TOUR 2026 in TAIPEI"],["2026-08-15","Eve","Zepp Tour 2026 in Taipei","\u5EFB\u6B78"],["2025-12-29","\u30AD\u30BF\u30CB\u30BF\u30C4\u30E4","RADIO CRAZY 2025","FM802 ROCK FESTIVAL"],["2026-04-26","ONE","OK","ROCK","DETOX"],["2026-05-30","\u9808\u7530\u666F\u51EA","SUDA KEINA TOUR 2026"],["2026-08-23","back number","Grateful Yesterdays"]],fo=["\u7A69\u7A69","\u7389\u7C73\u8106\u679C","\u4ECA\u5929\u4E5F\u9806\u9806\u5229\u5229"],Oc=["\u4F11\u307F\u306A\u3057","\u4ECA\u65E5\u3082\u660E\u65E5\u3082\u305A\u3063\u3068","\u304A\u4ED5\u4E8B\u3067\u3059!!","\u304E\u3087\u3046\u3056","\u4E0A\u6620\u4E2D","\u5FA1\u5B88"],a0={zh:{sum:i=>`${i} \u5834\u6F14\u51FA`,when:(i,e)=>`${"\u65E5\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D"[i]} ${e}`,at:{lake:"\u56DE\u5230\u6E56\u908A",yard:"\u5230\u4E86\u5C0F\u5C4B\u9580\u53E3",room:"\u9032\u5230\u623F\u9593"},tidy:"\u6B63\u5728\u6574\u7406\u623F\u9593",links:"\u9019\u53F0\u96FB\u8166\u9023\u5230\u7DB2\u7AD9\u7684\u5176\u4ED6\u5730\u65B9\u3002",around:"\u62D6\u66F3\u53EF\u4EE5\u7E5E\u8457\u770B\uFF0C\u6EFE\u8F2A\u6216\u96D9\u6307\u53EF\u4EE5\u9760\u8FD1\u3002",scope:"\u62D6\u66F3\u770B\u770B\u6708\u4EAE\u548C\u661F\u661F\uFF0C\u6EFE\u8F2A\u6216\u96D9\u6307\u53EF\u4EE5\u62C9\u8FD1\u3002",clock:i=>`\u73FE\u5728\u662F ${String(i.getHours()).padStart(2,"0")}:${String(i.getMinutes()).padStart(2,"0")}`,flame:i=>i?"\u9EDE\u4EAE\u4E86":"\u5439\u7184\u4E86",desk:i=>i?"\u6AAF\u71C8\u4EAE\u4E86":"\u6AAF\u71C8\u95DC\u4E86",lampNow:i=>i?"\u623F\u9593\u6697\u4E0B\u4F86\uFF0C\u53EA\u5269\u5F69\u8272\u7684\u5149":"\u623F\u9593\u4EAE\u56DE\u4F86\u4E86",play:{bird:"\u9EDE\u4E00\u4E0B\uFF0C\u7260\u5011\u6703\u56DE\u61C9\u3002",rabbit:"\u9EDE\u4E00\u4E0B\uFF0C\u7260\u6703\u8DF3\u3002",daruma:"\u63A8\u4E00\u4E0B\uFF0C\u5B83\u6703\u81EA\u5DF1\u7AD9\u597D\u3002",kokeshi:"\u9EDE\u4E00\u4E0B\uFF0C\u5B83\u5011\u6703\u9EDE\u9EDE\u982D\u3002",ring:"\u9EDE\u4E00\u4E0B\uFF0C\u8B93\u5B83\u8F49\u8D77\u4F86\u3002",sand:"\u9EDE\u4E00\u4E0B\u7FFB\u904E\u4F86\uFF0C\u6C99\u6703\u91CD\u65B0\u6D41\u4E0B\u3002",tapestry:"\u9EDE\u4E00\u4E0B\uFF0C\u5B83\u6703\u8F15\u8F15\u98C4\u52D5\u3002",clock:"",flame:"\u9EDE\u4E00\u4E0B\uFF0C\u5439\u7184\u6216\u9EDE\u4EAE\u3002",desk:"\u9EDE\u4E00\u4E0B\uFF0C\u958B\u71C8\u6216\u95DC\u71C8\u3002",lamp:"\u9EDE\u4E00\u4E0B\uFF0C\u95DC\u6389\u623F\u9593\u7684\u71C8\uFF0C\u770B\u770B\u5B83\u7684\u5149\u3002",leaves:"\u9EDE\u4E00\u4E0B\uFF0C\u8449\u5B50\u6703\u6643\u3002"},tree:"\u9EDE\u4E00\u4E0B\u62DB\u724C\uFF0C\u71C8\u6703\u4EAE\u3002",lamp:i=>`\u300C${i}\u300D\u62DB\u724C\u7684\u71C8`,sign:(i,e)=>`\u300C${i}\u300D${e?"\u4EAE\u4E86":"\u95DC\u4E86"}`,choose:"\u9078\u4E00\u9996\u6B4C\uFF0C\u5531\u7247\u5C31\u6703\u958B\u59CB\u8F49\u3002",quiet:"\u5F71\u7247\u7531 YouTube \u64AD\u653E\uFF0C\u6309\u4E0B\u6B4C\u66F2\u624D\u6703\u9023\u7DDA\u3002",link:"\u6B63\u5728\u9023\u5230 YouTube\u2026",tap:"\u5982\u679C\u6C92\u6709\u81EA\u52D5\u958B\u59CB\uFF0C\u8ACB\u76F4\u63A5\u9EDE\u5F71\u7247\u64AD\u653E\u3002",gone:"\u9019\u90E8\u5F71\u7247\u76EE\u524D\u7121\u6CD5\u64AD\u653E",pause:"\u66AB\u505C",resume:"\u64AD\u653E",video:"YouTube \u5F71\u7247",flip:"\u9EDE\u4E00\u4E0B\u7FFB\u5230\u80CC\u9762\uFF0C\u770B\u7576\u5929\u7684\u6B4C\u55AE",towel:"\u9EDE\u4E00\u689D\u6BDB\u5DFE\uFF0C\u770B\u770B\u662F\u54EA\u4E00\u5834\u3002",trips:i=>`${i} \u8D9F\u65C5\u884C`,days:i=>`${i} \u5929`,solo:"\u7368\u65C5",star:"\u6700\u559C\u6B61\u7684\u4E00\u6B21",rack:"\u66F8\u67B6\u4E0A\u7684\u6F2B\u756B\u8207\u5C08\u8F2F",tip:"\u9EDE\u4E00\u672C\u62BD\u51FA\u4F86\u770B",back:"\u653E\u56DE\u53BB",leave:"\u56DE\u5230\u623F\u9593",album:"\u5C08\u8F2F",films:i=>`${i} \u90E8`,rolled:"\u6372\u8EF8\u5C55\u958B\u4E86"},en:{sum:i=>`${i} shows`,when:(i,e)=>`${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][i]} ${e}`,at:{lake:"Back at the lake",yard:"At the cabin door",room:"Inside the room"},tidy:"Tidying the room",around:"Drag to look around it; scroll or pinch to move closer.",links:"This computer links to the rest of the site.",scope:"Drag to look at the moon and stars. Scroll or pinch to zoom.",clock:i=>`It is ${String(i.getHours()).padStart(2,"0")}:${String(i.getMinutes()).padStart(2,"0")}`,flame:i=>i?"Lit":"Blown out",desk:i=>i?"The desk lamp is on":"The desk lamp is off",lampNow:i=>i?"The room goes dark, and only the coloured light is left":"The room is bright again",play:{bird:"Tap and they answer.",rabbit:"Tap to make it hop.",daruma:"Give it a push. It always stands back up.",kokeshi:"Tap and they nod.",ring:"Tap to set it spinning.",sand:"Tap to turn it over and let the sand run again.",tapestry:"Tap and it sways.",clock:"",flame:"Tap to blow it out or light it again.",desk:"Tap to switch the lamp.",lamp:"Tap to turn off the room and see its light.",leaves:"Tap to rustle the leaves."},tree:"Tap a sign to light it up.",lamp:i=>`Light of the ${i} sign`,sign:(i,e)=>`${i} is ${e?"on":"off"}`,choose:"Pick a song and the record starts to spin.",quiet:"Videos play through YouTube. Nothing connects until you pick a song.",link:"Connecting to YouTube\u2026",tap:"If it does not start, tap the video to play.",gone:"This video cannot be played right now",pause:"Pause",resume:"Play",video:"YouTube video",flip:"Tap to turn it over and see the setlist",towel:"Tap a towel to see which show it is from.",trips:i=>`${i} trips`,days:i=>`${i} days`,solo:"Solo trip",star:"Favourite trip",rack:"Manga and records on the shelves",tip:"Tap one to pull it out",back:"Put it back",leave:"Back to the room",album:"Record",films:i=>`${i} titles`,rolled:"The scroll is open"}},o0={\u53F0\u5317:"Taipei",\u65B0\u5317:"New Taipei",\u9AD8\u96C4:"Kaohsiung",\u540D\u53E4\u5C4B:"Nagoya",\u5927\u962A:"Osaka"},l0={\u9AD8\u96C4\u570B\u5BB6\u9AD4\u80B2\u5834:"Kaohsiung National Stadium",\u53F0\u5317\u6D41\u884C\u97F3\u6A02\u4E2D\u5FC3:"Taipei Music Center","\u611B\u77E5\u770C\u82B8\u8853\u5287\u5834 \u5927\u30DB\u30FC\u30EB":"Aichi Prefectural Art Theater, Main Hall",\u30A4\u30F3\u30C6\u30C3\u30AF\u30B9\u5927\u962A:"INTEX Osaka","TICC \u53F0\u5317\u570B\u969B\u6703\u8B70\u4E2D\u5FC3":"TICC"},c0={\u6F14\u5531\u6703\u7968\u6839:"Concert tickets",\u96FB\u8166\u4E3B\u6A5F:"Desktop computer",\u99AC\u8CFD\u514B\u71C8:"Mosaic lamp",\u6C99\u6F0F:"Hourglass",\u7CBE\u88DD\u66F8:"Hardback books",\u7DA0\u8272\u96F6\u98DF\u5305:"Green snack bag",\u8774\u8776\u6A19\u672C:"Butterfly",\u661F\u661F\u756B:"Star picture",\u82B1\u6735\u756B:"Flower picture",\u8449\u5B50\u756B:"Leaf picture",\u5C0F\u9CE5\u6D77\u5831:"Bird poster",\u5531\u7247\u6D77\u5831:"Record poster",\u6D77\u6D6A\u6D77\u5831:"Wave poster",\u6E56\u7684\u6D77\u5831:"Lake poster",\u661F\u5716:"Star chart",\u8336\u82B1\u660E\u4FE1\u7247:"Camellia postcard",\u591C\u665A\u660E\u4FE1\u7247:"Night postcard",\u98A8\u666F\u660E\u4FE1\u7247:"Landscape postcard",\u5C0F\u9CE5\u660E\u4FE1\u7247:"Bird postcard",\u6708\u76F8\u660E\u4FE1\u7247:"Moon postcard",\u9580\u908A\u661F\u5716:"Star chart by the door",\u9580\u908A\u8336\u82B1\u6D77\u5831:"Camellia poster by the door",\u9580\u908A\u5531\u7247\u6D77\u5831:"Record poster by the door",\u9580\u908A\u591C\u666F\u6D77\u5831:"Night poster by the door",\u9580\u908A\u6E56\u666F\u756B:"Lake picture by the door",\u9580\u908A\u8449\u5B50\u756B:"Leaf picture by the door",\u9580\u908A\u82B1\u6735\u756B:"Flower picture by the door",\u9580\u908A\u8774\u8776\u756B:"Butterfly picture by the door",\u4E7E\u71E5\u82B1:"Dried flowers",\u58C1\u71C8:"Wall lamp",\u5E8A:"Bed",\u6795\u982D:"Pillows",\u639B\u6BEF:"Tapestry",\u71ED\u53F0:"Candlestick",\u671B\u9060\u93E1:"Telescope",\u5C0F\u5154\u5B50:"Little rabbit",\u73BB\u7483\u676F\u8207\u975E\u6D32\u83CA:"White gerbera in a glass",\u73BB\u7483\u74F6:"Glass bottle",\u5F69\u8272\u73BB\u7483\u6AAF\u71C8:"Stained glass lamp",\u96FB\u8166:"Computer",\u9375\u76E4:"Keyboard",\u6905\u5B50:"Chair",\u73BB\u7483\u7F69\u6708\u4EAE:"Moon under glass",\u6E3E\u5929\u5100:"Armillary sphere",\u6E56\u666F\u5C0F\u756B:"Small lake picture",\u65C5\u884C\u6A5F\u7968:"Boarding passes",\u770B\u904E\u7684\u52D5\u756B:"Anime I have watched",\u5531\u7247\u6AC3\u65C1\u7684\u9ED1\u81A0:"Records by the cabinet",\u7FBD\u6BDB\u5C0F\u7AF9\u7C43:"Feather basket",\u7AF9\u7DE8\u5C0F\u63D0\u7C43:"Tiny woven baskets",\u9802\u91DD\u82B1\u74F6:"Thimble vases",\u7DDA\u8EF8:"Thread spools",\u8FF7\u4F60\u8336\u5177:"Tiny tea set",\u5C0F\u9054\u6469:"Little daruma",\u706B\u67F4\u76D2\u62BD\u5C5C:"Matchbox drawers",\u5C0F\u6728\u5076:"Kokeshi dolls",\u5C0F\u4ED9\u4EBA\u638C:"Tiny cacti",\u5531\u7247\u6A5F:"Record player",\u99AC\u514B\u676F:"Mug",\u5C0F\u82B1\u675F:"Flowers on the table",\u881F\u71ED:"Candle",\u66F8\u5806:"Stack of books",\u8568\u985E:"Fern",\u5782\u4E0B\u4F86\u7684\u76C6\u683D:"Trailing plants",\u9E7F\u89D2\u8568:"Staghorn fern",\u5C0F\u9E7F\u89D2\u8568:"Small staghorn fern",\u9738\u738B\u9CF3\u68A8:"Large air plant",\u6F02\u6D41\u6728\u8207\u7A7A\u6C23\u9CF3\u68A8:"Air plants on driftwood",\u9285\u5708\u7A7A\u6C23\u9CF3\u68A8:"Air plant in a brass ring",\u8C9D\u6BBC\u7A7A\u6C23\u9CF3\u68A8:"Air plant in a shell",\u6F14\u5531\u6703\u6BDB\u5DFE:"Concert towels",\u91D1\u5C6C\u6A39\u8207\u540A\u98FE:"Silver tree with charms",\u6708\u76F8\u9418:"Moon phase clock",\u540A\u71C8:"Ceiling lamp",\u7167\u7247:"Photos",\u884C\u674E\u7BB1:"Suitcases",\u5C0F\u9CE5:"Birds",\u5C0F\u82BD:"Little sprout",\u65E5\u8A18\u672C:"Diary"};var Uc=400,Nt=1067,Rf='"Shippori Mincho","Noto Serif TC",serif',Ms='"DM Sans",sans-serif',Cf='"Cormorant Garamond",serif';function h0(){let i=document.createElement("canvas");i.width=2048,i.height=2500;let e=i.getContext("2d");e.lineJoin="round";let t=(...c)=>{let h=e.createLinearGradient(0,0,0,Nt);return c.forEach(([u,f])=>h.addColorStop(u,f)),h},n=(c,h,u,f)=>{e.font=`${u} ${c}px ${h}`,e.letterSpacing=f+"px"},s=(c,h,u,f,d,{face:g=Rf,weight:x=700,gap:p=0,long:m=900,bold:v=0}={})=>{for(e.save(),e.translate(h,u),e.rotate(Math.PI/2),e.textAlign="left",e.textBaseline="alphabetic",n(f,g,x,p);e.measureText(c).width>m&&f>12;)n(f-=2,g,x,p);e.fillStyle=e.strokeStyle=d,v&&(e.lineWidth=v,e.strokeText(c,0,0)),e.fillText(c,0,0),e.restore()},r=(c,h,u,f,d,g,x=0)=>{e.textAlign="center",e.textBaseline="middle",n(f,Rf,700,0),e.fillStyle=e.strokeStyle=g,e.lineWidth=x,[...c].forEach((p,m)=>{x&&e.strokeText(p,h,u+m*d),e.fillText(p,h,u+m*d)})},a=(c,h,u,f,d,{face:g=Rf,weight:x=700,gap:p=0,bold:m=0}={})=>{e.textAlign="center",e.textBaseline="middle",n(f,g,x,p),e.fillStyle=e.strokeStyle=d,m&&(e.lineWidth=m,e.strokeText(c,h,u)),e.fillText(c,h,u)},o=(c,h,u)=>{e.fillStyle=u,e.fillRect(0,c,Uc,h)};return[([c,h])=>{o(0,Nt,t([0,"#9c1d15"],[.35,"#c42d20"],[.8,"#c42d20"],[1,"#8a1711"]));let u=e.createLinearGradient(0,-240,0,0);return u.addColorStop(0,"#f6d767"),u.addColorStop(.6,"#f2d068"),u.addColorStop(1,"#8fd0e0"),s(c,158,78,236,u,{gap:8,long:640,bold:4}),s(h,58,84,48,"#fbe8bd",{gap:7}),["#f0cf62","#8a1711"]},([c,h])=>(o(0,Nt,"#efe8d9"),o(842,34,"#c9402c"),o(890,14,"#c9402c"),o(916,6,"#c9402c"),s(c,156,74,210,"#17161a",{long:610,bold:4}),s(h,48,80,46,"#c9402c",{face:Ms,weight:600,gap:4}),["#17161a","#efe8d9"]),([c,h,u])=>{o(0,Nt,t([0,"#05060f"],[.5,"#0c1040"],[1,"#1b25b8"])),e.globalAlpha=.34;for(let f of[18,9])s(u,196-f,84+f*1.5,226,"#5a66ff",{gap:12,long:620});return e.globalAlpha=1,s(u,196,84,226,"#dfe3ff",{gap:12,long:620}),s(c,98,88,50,"#c3caff",{gap:6}),s(h,48,88,34,"#8992ff",{gap:4}),["#3340e0","#070914"]},([c,h])=>(o(0,Nt,"#e0a52c"),e.fillStyle="#1d5a5c",e.beginPath(),e.arc(200,1010,236,0,7),e.fill(),e.fillStyle="#e9b84a",e.beginPath(),e.arc(200,1010,176,0,7),e.fill(),r(c,226,168,196,212,"#174a4d",4),s(h,40,84,60,"#fff4d8",{face:Ms,weight:600,gap:10}),["#1d5a5c","#fff4d8"]),([c,h,u])=>(o(0,Nt,t([0,"#2f8f60"],[.7,"#2f8f60"],[.701,"#25456c"],[1,"#1b3353"])),r(c,226,158,196,206,"#fbfdf4",4),s(h,42,84,46,"#e3f3df",{gap:3,long:620}),r(u,200,826,108,122,"#fbfdf4",2),["#f1f5ea","#1b3353"]),([c,h])=>(o(0,Nt,t([0,"#a58fc6"],[.42,"#d8a3bf"],[.78,"#f3b48f"],[1,"#f6cf8f"])),s(c,176,82,218,"#fffaf2",{face:Cf,weight:500,long:640,bold:3}),s(h,54,88,54,"#5a3a68",{face:Cf,weight:500,gap:5,bold:1.4}),["#fff3e2","#8a6aa8"]),([c,h,u])=>(o(0,Nt,t([0,"#35748f"],[.45,"#83bdd1"],[.8,"#d6eaec"],[1,"#e0764a"])),r(c,274,122,128,146,"#12233a",3),s(h,104,72,80,"#f3fbfc",{long:420}),s(u,46,74,38,"#1b3a52",{gap:4,long:860}),["#1b3a52","#e9f4f5"]),([c,h,u])=>(o(0,Nt,t([0,"#e05a2d"],[1,"#c4401b"])),a(c,200,158,158,"#fbeed6",{bold:4}),e.fillStyle="#fbeed6",e.fillRect(56,282,288,7),r(u,226,420,214,236,"#fbeed6",4),s(h,44,320,42,"#fbe0bf",{gap:3,long:660}),["#f7e8cc","#8c2a10"]),([c,h,u])=>{o(0,Nt,t([0,"#eef0f0"],[1,"#d5dce3"])),e.save(),e.beginPath(),e.rect(0,0,Uc,Nt),e.clip(),e.fillStyle="#1f55b5",e.beginPath(),e.arc(306,1012,74,0,7),e.fill(),e.strokeStyle="#1f55b5";for(let f=0;f<4;f++)e.lineWidth=19-f*3.4,e.beginPath(),e.arc(306,1012,108+f*37,0,7),e.stroke();return e.restore(),r(c,256,112,134,121,"#14213a",5),s(h,108,60,74,"#1f55b5",{face:Ms,weight:600,gap:3,long:650,bold:2}),s(u,50,60,40,"#3a4a66",{face:Ms,weight:600,gap:4,long:650}),["#14213a","#e3e8ec"]},([c,h,u,f])=>(o(0,Nt,"#26252b"),[c,h,u].forEach((d,g)=>a(d,200,150+g*176,[150,176,122][g],"#f3f1ec",{face:Ms,weight:600,bold:9})),o(640,250,"#a8324a"),a(f,200,734,92,"#f7ece4",{face:Ms,weight:600,gap:4,bold:3}),a("2026",200,832,64,"#f7ece4",{face:Ms,weight:600,gap:14}),["#f3f1ec","#26252b"]),([c,h])=>{o(0,Nt,t([0,"#1d6f78"],[.5,"#2f9c98"],[1,"#a5dcc6"])),e.strokeStyle="rgba(232,250,243,.55)",e.lineWidth=5;for(let u=0;u<5;u++){e.beginPath();for(let f=-10;f<=410;f+=10)e.lineTo(f,940+u*26+9*Math.sin(f*.026+u*1.3));e.stroke()}return r(c,228,146,178,196,"#f3fbf5",3),s(h,42,80,48,"#0f3f48",{face:Ms,weight:600,gap:4,long:800}),["#f3fbf5","#12474f"]},([c,h])=>{o(0,Nt,"#f0e6d2"),e.fillStyle="#22335c",e.fillRect(0,0,232,Nt);for(let u of[250,268])e.fillRect(u,0,7,Nt);return s(c,74,80,170,"#f3ead8",{long:860,bold:3}),s(h,306,84,66,"#22335c",{face:Cf,weight:500,gap:3,long:850,bold:1.6}),["#22335c","#f0e6d2"]}].forEach((c,h)=>{let u=h%2*1024,f=(h>>1)*400;e.save(),e.beginPath(),e.rect(u,f,1024,400),e.clip(),e.transform(0,-1,1024/Nt,0,u,f+Uc);let[d,g]=c(uo[h].slice(1));o(Nt-44,44,d),e.globalAlpha=.85,o(Nt-60,7,d),e.fillRect(0,0,8,Nt),e.fillRect(Uc-8,0,8,Nt),e.restore(),e.fillStyle=g,e.fillRect(h*2048/12,2400,2048/12+1,100)}),i}var u0=new I(1.475,.7918,-2.923),Dy=new I(1.39,.772,-3.133),Ny=new I(0,1,0),Fy=new I(.309,0,-.951),f0=Math.PI/180,Oy=33.3/60*Math.PI*2,Uy='"Shippori Mincho","Noto Serif TC",serif';function p0(i,e,t,n){let s=document.createElement("canvas");s.width=s.height=512;let r=new gn(s);r.colorSpace=Dt,r.flipY=!1,r.anisotropy=8;let a=new nt({side:xt,uniforms:{t:{value:r},env:t,ang:{value:0},hub:{value:Dy}},vertexShader:"attribute vec4 color;varying vec2 u;varying vec3 c,n,w;varying float g;void main(){u=uv;c=color.rgb;g=floor(color.a*255.+.5);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D t;uniform float ang;uniform vec3 hub;varying vec2 u;varying vec3 c,n,w;varying float g;${n}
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
        gl_FragColor=vec4(pow(min(o,vec3(1.)),vec3(1./2.2)),1.);}`});i.traverse(u=>{u.isMesh&&(u.material=a)});let o=new Ct;o.position.copy(u0),e.position.sub(u0),o.add(e);let l={mat:a,pivot:o,v:0,a:0,yaw:0,lift:0,on:!1,near:!1,part:0,last:0},c=new gt,h=new gt;return l.label=(u,f)=>{let d=s.getContext("2d"),[g,x,p]=u?.disc??["#8d3b4a","#fbeedd","#e6b45a"];d.fillStyle=g,d.fillRect(0,0,512,512),d.strokeStyle=p;for(let[v,M]of[[236,7],[222,2],[74,2]])d.lineWidth=M,d.beginPath(),d.arc(256,256,v,0,7),d.stroke();d.textAlign="center",d.textBaseline="middle";let m=(v,M,y,_,S)=>{d.fillStyle=S;do d.font=`700 ${y}px ${Uy}`;while(d.measureText(v).width>_&&(y-=2)>14);d.fillText(v,256,M)};m(u?.name??"Seren",134,62,330,x),m(f??"33\u2153",380,40,320,x),d.fillStyle=p;for(let v of[118,394]){d.beginPath();for(let M=0;M<8;M++){let y=M*Math.PI/4,_=M%2?8:22;d.lineTo(v+_*Math.sin(y),256-_*Math.cos(y))}d.fill()}d.fillStyle="#0c0b0d",d.beginPath(),d.arc(256,256,17,0,7),d.fill(),r.needsUpdate=!0},l.step=(u,f)=>{let d=Math.min(.1,(u-l.last)/1e3);if(d<.03)return!1;l.last=u;let g=l.playing?-(13.7+21.2*l.part):0,x=Math.abs(g-l.yaw),p=l.playing&&x<.8&&l.on?0:1,m=!l.playing&&x<.3;l.v+=((l.on?Oy:0)-l.v)*(1-Math.exp(-d*(l.on?2.2:1.3))),Math.abs(l.v)<.01&&(l.v=0),f||(l.a=(l.a+l.v*d)%(Math.PI*2));let v=l.lift,M=l.yaw;return l.lift+=d0((m?0:p)-l.lift,d*1.7),(l.lift>.92||x<.8)&&(l.yaw+=d0(g-l.yaw,d*(x<.8?2:17))),a.uniforms.ang.value=l.a,o.quaternion.copy(c.setFromAxisAngle(Ny,l.yaw*f0)).multiply(h.setFromAxisAngle(Fy,l.lift*2.6*f0)),l.v>0&&!f||Math.abs(l.lift-v)>1e-4||Math.abs(l.yaw-M)>.001},l.label(),l}var d0=(i,e)=>Math.max(-e,Math.min(e,i));var kc=(i,e,t)=>{let n=Math.sin(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)},Pf=(i,e,t)=>i+(e-i)*t,Ki=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function po(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s,o=r*r*(3-2*r),l=a*a*(3-2*a);return Pf(Pf(kc(n,s,t),kc(n+1,s,t),o),Pf(kc(n,s+1,t),kc(n+1,s+1,t),o),l)}var Zs=(i,e,t)=>po(i,e,t)*.5+po(i*2.1,e*2.1,t+3)*.25+po(i*4.3,e*4.3,t+7)*.14+po(i*8.9,e*8.9,t+11)*.11;function m0(i,e){let n=(a,o)=>{a.width=a.height=360;let l=a.getContext("2d"),c=l.createImageData(360,360);for(let h=0;h<360;h++)for(let u=0;u<360;u++){let f=(u+.5)/360*2-1,d=(h+.5)/360*2-1,g=Math.hypot(f,d),x=o(f,d,g,Math.atan2(d,f)),p=(h*360+u)*4;c.data[p]=x[0],c.data[p+1]=x[1],c.data[p+2]=x[2],c.data[p+3]=Math.max(0,Math.min(1,x[3]))*255}return l.putImageData(c,0,0),l};n(i,(a,o,l)=>{let c=.83+.34*(Zs(a*1.6+4,o*1.6+9,1)-.5)+.13*(Zs(a*5.5,o*5.5,2)-.5),h=l/c,u=1-Ki(.93,1.02,h),f=Math.exp(-(((h-.962)/.024)**2)),d=Zs(a*2.4+1,o*2.4,5),g=1-Ki(.5,.9,l+.3*(Zs(a*3.4+8,o*3.4+2,12)-.5)),x=u*(.12+.26*Ki(.35,.72,d)+.62*g)+f*(.14+.4*d),p=1-Ki(0,.03,Math.min(Math.hypot(a-.9,o+.66)-.03,Math.hypot(a+.88,o-.74)-.042,Math.hypot(a-.78,o-.86)-.018));return[30+14*(1-g),34+18*(1-g),48+26*(1-g),Math.max(x,p*.45)]});let s=n(e,(a,o,l,c)=>{let h=.585+.02*(Zs(Math.cos(c)*5+3,Math.sin(c)*5,6)-.5)*2,u=1-Ki(h-.018,h+.012,l),f=Zs(a*3+2,o*3+7,8),d=po(l*82,Math.cos(c-.6)*1.6+4,9),g=Ki(.6,.9,d*(.62+.5*Zs(Math.cos(c)*2.2+5,Math.sin(c)*2.2+l*3,10)))*Ki(.22,.27,l),x=.2*Ki(.8,1,Math.abs(Math.cos(c-.75)))*Ki(.23,.4,l),p=14+26*f+150*g*.55+150*x*(.5+d*.5);return[p,p+2,p+11,u*(.93+.07*f)]}),r=360/2;s.fillStyle="#f4efe4",s.beginPath();for(let a=0;a<=90;a++){let o=a/90*Math.PI*2,l=37+1.6*Math.sin(o*3+1)+1.1*Math.sin(o*7);s.lineTo(r+l*Math.cos(o),r+l*Math.sin(o))}s.fill(),s.lineCap="round";for(let a=0;a<22;a++){let o=a/22*Math.PI*2+.06*Math.sin(a*5),l=11,c=28+3.6*Math.sin(a*2.7);s.strokeStyle=`rgba(30,32,44,${.5+.3*(a%3)/2})`,s.lineWidth=2.1+a%2*.7,s.beginPath(),s.moveTo(r+l*Math.cos(o),r+l*Math.sin(o)),s.quadraticCurveTo(r+(l+c)/2*Math.cos(o+.1),r+(l+c)/2*Math.sin(o+.1),r+c*Math.cos(o),r+c*Math.sin(o)),s.stroke()}s.fillStyle="#1b1c26",s.beginPath(),s.arc(r,r,9,0,7),s.fill(),s.fillStyle="#f4efe4",s.beginPath(),s.arc(r,r,3,0,7),s.fill()}var g0=(i,e,t)=>new I(i,t,-e),If=.9254,x0=[[-.092,4.882,.35],[-.206,4.886,2.5],[-.062,4.902,4]],ky=[[-.098,4.888,1.07],[-.131,4.887,1.062],[-.084,4.889,1.092]];function By(){let s=[],r=[];for(let o=0;o<=14;o++)for(let l=0;l<=6;l++){let c=o/14,h=l/6*2-1,u=.0118/2*Math.pow(Math.sin(Math.PI*(.08+.86*c)),.62)*(c>.93?1-(c-.93)*3.2*(1-.5*Math.abs(Math.sin(h*4))):1);s.push((c-.5)*.041,.001+.0052*(c-.5)**2*4+.0016*h*h-4e-4*Math.cos(h*7),h*u)}for(let o=0;o<14;o++)for(let l=0;l<6;l++){let c=o*7+l;r.push(c,c+1,c+6+1,c+1,c+6+2,c+6+1)}let a=new Mt;return a.setAttribute("position",new rt(s,3)),a.setIndex(r),a.computeVertexNormals(),a}function b0(i,e){let t=By(),n=new nt({side:xt,vertexShader:"varying vec3 n,w;varying float s;void main(){s=position.x/.041+.5;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:"varying vec3 n,w;varying float s;void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);if(dot(N,V)<0.)N=-N;vec3 a=mix(vec3(.80,.78,.62),vec3(.93,.91,.85),smoothstep(0.,.22,s));float l=max(0.,dot(N,normalize(vec3(.55,.75,.45)))),b=max(0.,dot(N,normalize(vec3(-.1,.5,-1.))));vec3 c=pow(a,vec3(2.2))*(vec3(.40,.37,.36)+vec3(.52,.44,.33)*l+vec3(.12,.16,.26)*b);gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.);}"}),s=x0.map(()=>{let l=new lt(t,n),c=new lt(new Tn(1,1),new mn({map:e,color:1181702,transparent:!0,opacity:0,depthWrite:!1}));return c.rotation.x=-Math.PI/2,c.renderOrder=3,l.visible=c.visible=!1,i.add(l,c),{m:l,k:c}}),r=0,a=new on(0,0,0,"YXZ"),o=(l,c,h)=>Math.min(h,Math.max(c,l));return l=>{let c=r++%3,{m:h,k:u}=s[c],[f,d,g]=x0[c],x=g0(...ky[c]),p=g0(f,d,If),m=c===1?-1:1;return h.visible=u.visible=!0,l(2700,v=>{let M=o((v-.1)/.8,0,1),y=v<.1?.015*(v/.1)**2:.015+.985*M**1.18,_=Math.sin(Math.PI*Math.min(1,M*1.02))**.8,S=M*Math.PI*3.3,b=M*M*(3-2*M),T=o((v-.86)/.14,0,1),P=(1-(1-T)**3)*.006;h.position.set(x.x+(p.x-x.x)*b+m*(.026*_*Math.sin(S)+P-.006),x.y+(p.y-x.y)*y+.0035*_*Math.abs(Math.cos(S)),x.z+(p.z-x.z)*b+.012*_*Math.sin(S*.7)),v>=1&&h.position.set(p.x,p.y,p.z);let R=1-b;a.set(.35*R+.75*_*Math.sin(S+1.1),g+(1-b)*m*1.5,m*(-1.05*R*(1-_)-.85*_*Math.cos(S))),h.quaternion.setFromEuler(a);let C=h.position.y-If,N=1-o(C/.07,0,1);u.position.set(h.position.x+C*.25,If+4e-4,h.position.z+C*.2),u.scale.set(.06+C*.5,.034+C*.5,1),u.rotation.z=g*N,u.material.opacity=.5*N*N})}}var $s=.152,Qs=Math.acos(.1/$s),Qr=Math.acos(-.1445/$s),Mi=2048,$r=1024;function v0(){let i=document.createElement("canvas");i.width=Mi,i.height=$r;let e=i.getContext("2d"),t=11,n=()=>(t=t*16807%2147483647)/2147483647,s=$r/($s*(Qr-Qs)),r={sap:["#1c4fc4","#2a6ae0","#153a9a"],amb:["#ffb02e","#ffc95a","#f08a1c"],rub:["#d81e34","#ee3a48","#a81028"],eme:["#12a06a","#2cc084","#0a7a52"],tur:["#18b4c4","#46d2d6","#0f8ca4"],vio:["#7a3ad0","#9a5ae6"],mil:["#fff0cf","#ffe3ae","#fff8e6"],ros:["#ff7f9a","#ff9fb0"]},a=p=>{let m=r[p][Math.floor(n()*r[p].length)],v=.84+.3*n();return`rgb(${[1,3,5].map(M=>Math.min(255,parseInt(m.slice(M,M+2),16)*v|0)).join()})`};e.fillStyle="#2a1c14",e.fillRect(0,0,Mi,$r);let o=["#e8b45a","#f3dca4","#3f9aa6","#c8843a","#b04a3c","#f6ecd4"];for(let p=3;p<$r;p+=6.2){let m=Qs+(Qr-Qs)*p/$r,v=6.2/Math.sin(m)*(Mi/(2*Math.PI*$s))/s;for(let M=p/6.2%2*v/2;M<Mi;M+=v)e.globalAlpha=.42+.4*n(),e.fillStyle=o[Math.floor(n()*o.length)],e.beginPath(),e.ellipse(M+n()-.5,p+n()-.5,2.2/Math.sin(m)*(Mi/(2*Math.PI*$s))/s,2.2,0,0,7),e.fill()}e.globalAlpha=1;let l=(p,m,v,M,y,_=9e-4)=>{let S=M.reduce((C,N)=>C+N[0],0)/M.length,b=M.reduce((C,N)=>C+N[1],0)/M.length,T=M.map(([C,N])=>{let B=Math.hypot(C-S,N-b)||1,L=Math.max(.3,1-_/B)*(1+(n()-.5)*.05);return[S+(C-S)*L,b+(N-b)*L]}),P=Math.cos(v),R=Math.sin(v);for(let C of[0,-Mi,Mi]){let N=T.map(([z,Q])=>{let te=z*P-Q*R,ne=z*R+Q*P,V=m+ne/$s;return[p/(2*Math.PI)*Mi+C+te/($s*Math.max(.18,Math.sin(V)))/(2*Math.PI)*Mi,(V-Qs)/(Qr-Qs)*$r]});if(N.every(z=>z[0]<-40)||N.every(z=>z[0]>Mi+40))continue;let B=N.map(z=>z[0]),L=N.map(z=>z[1]),W=Math.min(...B),k=Math.max(...B),H=Math.min(...L),G=Math.max(...L);e.save(),e.beginPath(),N.forEach(z=>e.lineTo(...z)),e.closePath(),e.shadowColor="rgba(0,0,0,.5)",e.shadowBlur=3,e.fillStyle=a(y),e.fill(),e.shadowBlur=0,e.clip();let O=e.createRadialGradient((W+k)/2,(H+G)/2,1,(W+k)/2,(H+G)/2,Math.max(k-W,G-H)*.62);O.addColorStop(0,"rgba(255,246,214,.40)"),O.addColorStop(.6,"rgba(255,246,214,.06)"),O.addColorStop(1,"rgba(20,6,2,.34)"),e.fillStyle=O,e.fillRect(W,H,k-W,G-H),e.strokeStyle="rgba(255,250,232,.30)",e.lineWidth=1;for(let z=0;z<3;z++){let Q=W+n()*(k-W),te=H+n()*(G-H);e.beginPath(),e.moveTo(Q,te);for(let ne=0;ne<4;ne++)e.lineTo(Q+=(n()-.5)*26,te+=(n()-.5)*22);e.stroke()}e.restore()}},c=(p,m,v=0)=>[[0,-v],[m/2,-v-p*.46],[0,-v-p],[-m/2,-v-p*.46]],h=(p,m=14,v=0,M=0)=>Array.from({length:m},(y,_)=>[v+p*Math.cos(_/m*2*Math.PI),M+p*Math.sin(_/m*2*Math.PI)]),u=(p,m,v)=>Array.from({length:13},(M,y)=>{let _=y/12*2*Math.PI,S=(1-Math.cos(_))/2;return[m/2*Math.sin(_)*Math.pow(1-S,.45)*1.5*(S>.02?1:0),-v-p*S]}),f=8,d=Math.PI/2+.02,g=2*Math.PI/f;for(let p=0;p<f;p++){let m=(p+.5)*g,[v,M,y]=[["sap","amb","tur"],["rub","amb","eme"],["tur","mil","sap"],["rub","mil","vio"]][p%4];l(m,d,0,h(.0086),"amb");for(let _=0;_<8;_++){let S=_*Math.PI/4;l(m,d,S,c(.0315,.0192,.0092),_%2?M:v,7e-4),l(m,d,S+Math.PI/8,[[0,-.0212],[.0088,-.0345],[.007,-.0415],[-.007,-.0415],[-.0088,-.0345]],y,7e-4),l(m,d,S,h(.004,10,0,-.0455),_%2?"mil":y,4e-4)}for(let _ of[-1,1]){let S=p*g,b=d+_*.07,T=_>0?Math.PI:0;l(S,b,T,u(.034,.0135,-.004),p%2?"rub":"ros");for(let P of[-1,1])l(S,b,T,[[P*.0052,.003],[P*.013,-.006],[P*.0155,-.027],[P*.0082,-.0165]],p%2?"ros":"rub"),l(S,b,T,[[P*.002,.008],[P*.0165,.002],[P*.02,-.012],[P*.0215,.006],[P*.01,.0145]],"eme");l(S,b,T,c(.012,.007,-.0205),"amb")}for(let _ of[-1,1])for(let S of[-1,1])l((p+.5)*g+S*.235,d+_*.305,S*_*-.12,[[-.0125,_*.0052],[.0125,_*.0052],[.0085,_*-.0058],[-.0085,_*-.0058]],S*_>0?"amb":"tur",6e-4),l((p+.5)*g,d+_*.322,0,[[-.0085,.0038],[.0085,.0038],[.0085,-.0038],[-.0085,-.0038]],"sap",6e-4);l(p*g,d,0,c(.02,.0115,-.01),"amb");for(let _ of[-1,1])l(p*g,d,0,[[_*.0072,0],[_*.0118,-.0075],[_*.0118,.0075]],"tur")}let x=(p,m,v,M=0)=>{for(let y=0;y<m;y++)v((y+M)/m*2*Math.PI,p,y)};for(let p of[-1,1])x(d+p*.435,48,(m,v,M)=>l(m,v,M%2?Math.PI:0,[[-.017,.0076],[.017,.0076],[0,-.008]],M%2?"amb":"sap")),x(d+p*.375,64,(m,v)=>l(m,v,0,h(.003,9),"mil",3e-4)),x(d+p*.495,56,(m,v)=>l(m,v,0,h(.003,9),"tur",3e-4)),x(d+p*.585,24,(m,v,M)=>{l(m,v,0,c(.029,.0225,-.0145),M%2?"rub":"eme")}),x(d+p*.585,24,(m,v)=>l(m,v,0,c(.0155,.0098,-.00775),"amb",5e-4),.5),x(d+p*.69,40,(m,v)=>l(m,v,0,h(.003,9),"mil",3e-4)),x(d+p*.8,16,(m,v,M)=>l(m,v,p>0?Math.PI:0,u(.04,.0205,-.016),M%2?"sap":"amb")),x(d+p*.845,16,(m,v)=>l(m,v,0,c(.019,.0112,-.0095),"tur",5e-4),.5);return x(Qr-.15,14,(p,m,v)=>l(p,m,0,c(.0215,.019,-.0108),v%2?"vio":"rub")),x(Qr-.06,20,(p,m)=>l(p,m,0,h(.0032,9),"amb",3e-4)),i}var Ln={mos:{value:null},lampAtW:{value:new I(.05,2.405,-3.15)},spots:{value:0},dusk:{value:0},sway:{value:new Re}},_0=`uniform sampler2D mos;uniform vec3 lampAtW;uniform float spots,dusk;uniform vec2 sway;vec3 mosaicOn(vec3 w,vec3 N){vec3 d=w-lampAtW;float r=length(d);d/=r;d=normalize(d+vec3(sway.x,0.,sway.y)*.35);float th=acos(clamp(d.y,-1.,1.)),v=(th-${Qs.toFixed(5)})/${(Qr-Qs).toFixed(5)};if(v<0.||v>1.)return vec3(0.);float u=atan(-d.z,d.x)*.1591549;vec3 p=textureLod(mos,vec2(fract(u),v),3.2).rgb;p*=p*(.42+.58*p);return p*max(0.,dot(N,-d))*mix(smoothstep(1.25,1.8,w.y),.25+.75*smoothstep(.9,1.6,w.y),dusk)*smoothstep(0.,.06,v)/(.35+r*r*.55);}`;function y0(i,e){return new nt({uniforms:{...Ln,env:i,t:Ln.mos},vertexShader:"varying vec2 u;varying vec3 n,w,o;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D t;uniform vec3 lampAtW;uniform float dusk;varying vec2 u;varying vec3 n,w;${e}
      void main(){vec3 V=normalize(cameraPosition-w),N=normalize(n);if(dot(N,V)<0.)N=-N;vec3 a=pow(texture2D(t,u).rgb,vec3(2.2));vec3 c=lampAtW-w;float h=length(c-V*dot(c,V))/.152,f=pow(1.-clamp(dot(N,V),0.,1.),4.),hot=exp(-h*h*3.2);
        vec3 g=a*(1.15+1.55*hot+.35*dusk)+a*a*hot*1.3;g*=mix(1.,.62,smoothstep(.62,1.,h));g+=mirrorAt(w,reflect(-V,N),1.6)*(.05+.45*f);g=g/(1.+max(0.,max(g.r,max(g.g,g.b))-.85)*.75);gl_FragColor=vec4(pow(min(g,vec3(1.)),vec3(1./2.2)),1.);}`})}var Df=()=>new Fe,Lf=(i,e,t)=>new I(i,t,-e),zy=(i,e,t)=>Math.min(t,Math.max(e,i)),Hy=i=>i*i*(3-2*i),zn={tm:{value:0},mv:{value:Array.from({length:16},Df)},fl:{value:Array.from({length:6},()=>new I)},fs:{value:[1,1,1,1,1,1]},fc:{value:[[.35,2.71,.72,.42],[-.38,4.9,1.18,.55],[-1.52,2.32,1.5,.6],[.43,4.72,.98,.62]].map(([i,e,t,n])=>new et(i,t,-e,1/(n*n)))},fa:{value:[0,0,0,0]},puff:{value:new et(0,0,0,0)},shade:{value:1},wave:{value:.0025}},Nf="uniform mat4 mv[16];uniform float tm;uniform vec4 puff;vec4 moved(vec4 w,int g){return g>0?mv[g]*w:w;}vec3 breeze(vec3 w){vec3 d=w-puff.xyz;float g=1.+puff.w*exp(-dot(d,d)*9.);return vec3(sin(tm*1.15+w.x*3.1+w.y*2.3)+.5*sin(tm*2.7+w.z*7.),.35*sin(tm*1.6+w.z*4.),sin(tm*.95+w.z*2.7+w.y*1.9)+.5*cos(tm*2.3+w.x*6.))*.0016*g;}",M0="uniform vec4 fc[4];uniform float fa[4];float fall(float q){float e=max(0.,1.-q*.25);e*=e;return e*e;}float near4(vec3 w,out float keep){float k=1.;keep=0.;for(int i=0;i<4;i++){vec3 d=w-fc[i].xyz;float q=dot(d,d)*fc[i].w;k*=1.+fa[i]*fall(q);keep=max(keep,fall(q*.55)*(1.+min(0.,fa[i])*1.4));}return k;}",S0=i=>new nt({side:xt,uniforms:{tm:zn.tm,fl:zn.fl,fs:zn.fs,shade:zn.shade},vertexShader:`attribute vec4 color;uniform vec3 fl[6];uniform float fs[6];uniform float tm,shade;varying vec3 c;void main(){vec4 w=modelMatrix*vec4(position,1.);float b=1.;
  for(int i=0;i<6;i++){vec3 d=w.xyz-fl[i];if(dot(d.xz,d.xz)<.00030&&d.y>-.004&&d.y<.060){float f=float(i)*2.4,h=clamp(d.y/.043,0.,1.),s=fs[i],a=sin(tm*7.3+f)+.6*sin(tm*12.7+f*1.7);w.xz=fl[i].xz+d.xz*mix(.25,1.,s)*(1.+.05*a);w.x+=h*h*(.0032*sin(tm*2.9+f)+.0012*a);w.z+=h*h*.0022*sin(tm*3.7+f*1.3);w.y=fl[i].y+d.y*s*(1.+.075*a+.05*sin(tm*3.1+f));b=s<.02?0.:.90+.06*a;}}
  vec3 q=w.xyz-vec3(.43,.99,-4.76);if(dot(q,q)<.040)b=mix(.13,1.,shade);c=color.rgb*b;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:"varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}"});function T0({data:i,scene:e,inside:t,halos:n,dot:s,lamp:r,calm:a,wake:o}){let l=Object.fromEntries(Object.entries(i.moves).map(([G,O])=>[G,Lf(...O)])),c=Df(),h=Df(),u=new gt,f=new I(0,1,0),d=new I(1,0,0),g=new I(0,0,1),x=new I(1,1,1),p=new I,m=new I,v=new I;i.flames.forEach((G,O)=>zn.fl.value[O].copy(Lf(G[0],G[1],G[2])));let M=(G,O,z=p,Q=x)=>zn.mv.value[G].compose(v.copy(l[G]).add(z),O,Q).multiply(c.makeTranslation(-l[G].x,-l[G].y,-l[G].z)),y=(G,O)=>u.setFromAxisAngle(G,O),_={t:0,slow:!1,birds:[{y:0,ty:0,n:0,hop:-9,r:-42},{y:0,ty:0,n:0,hop:-9,r:-28}],sand:0,flip:-9,ring:0,ringV:.16,wob:[-9,-9],hop:-9,puff:-9,wave:-9,swing:0,swingV:0,out:[0,0,0],shadeTo:1,night:0},S=90,b=new Float32Array(S*3),T=new Float32Array(S);for(let G=0;G<S;G++)b.set([-1.3+2.6*Math.random(),.25+2.1*Math.random(),-4.7+3.6*Math.random()],G*3),T[G]=Math.random()*40;let P=new Mt;P.setAttribute("position",new Bt(b,3)),P.setAttribute("sd",new Bt(T,1));let R=new di(P,new nt({transparent:!0,depthWrite:!1,blending:Vs,uniforms:{tm:zn.tm,k:{value:1}},vertexShader:"attribute float sd;uniform float tm,k;varying float a;void main(){vec3 p=position+vec3(sin(tm*.11+sd)*.16,sin(tm*.083+sd*2.)*.13,cos(tm*.097+sd*1.3)*.16);vec4 v=viewMatrix*vec4(p,1.);float d=-v.z;gl_PointSize=clamp(k*.0052/d,1.2,5.);float beam=exp(-pow(abs(p.x-.1-(p.z+4.8)*.10)*1.5,2.))*smoothstep(-1.4,-4.4,p.z);a=(.10+.34*beam)*(.55+.45*sin(tm*.7+sd*3.))*smoothstep(.25,.7,d);gl_Position=projectionMatrix*v;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.86,.92,1.,a*smoothstep(.5,.1,d));}"}));R.frustumCulled=!1,t.add(R);let C=new lt(new Tn(.075,.15,1,1),new nt({transparent:!0,depthWrite:!1,uniforms:{tm:zn.tm},vertexShader:"varying vec2 u;void main(){u=uv;vec4 c=modelMatrix*vec4(0.,0.,0.,1.);vec3 r=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));vec3 p=c.xyz+r*position.x+vec3(0.,position.y,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"uniform float tm;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}void main(){float x=u.x-.5+(n(vec2(u.y*2.4-tm*.42,tm*.13))-.5)*.42*u.y,w=.05+.20*u.y,a=exp(-x*x/(w*w))*(.35+.65*n(vec2(u.x*5.,u.y*3.4-tm*.55)))*smoothstep(0.,.10,u.y)*smoothstep(1.,.35,u.y);gl_FragColor=vec4(.93,.94,1.,a*.23);}"}));C.position.copy(Lf(.765,2.675,.775)),C.renderOrder=5,t.add(C);let N=[],B=G=>{for(let O=0;O<4;O++){let z=new fs(new ki({map:s,color:12173520,transparent:!0,opacity:0,depthWrite:!1}));z.position.copy(G),z.renderOrder=7,e.add(z),N.push({m:z,t0:_.t+O*.14,v:G.clone(),a:O*1.7})}},L=null;function W(G){try{L??=new AudioContext,L.state==="suspended"&&L.resume();let O=L.currentTime+.02,z=2+Math.floor(Math.random()*2);for(let Q=0;Q<z;Q++){let te=L.createOscillator(),ne=L.createGain(),V=O+Q*.13,ie=(G?3900:3e3)*(1+.08*Math.random());te.type="sine",te.frequency.setValueAtTime(ie*.82,V),te.frequency.exponentialRampToValueAtTime(ie*1.28,V+.045),te.frequency.exponentialRampToValueAtTime(ie*.95,V+.095),ne.gain.setValueAtTime(0,V),ne.gain.linearRampToValueAtTime(.035,V+.015),ne.gain.exponentialRampToValueAtTime(4e-4,V+.11),te.connect(ne).connect(L.destination),te.start(V),te.stop(V+.13)}}catch{}}let k=G=>(G.set(Math.sin(_.t*.31)*.004+_.swing,Math.sin(_.t*.23+1)*.003+_.swing*.4),G);_.act={bird(G=!0){_.birds.forEach((O,z)=>{O.hop=_.t+z*.28,O.ty=z?.3:-.25,O.n=_.t+2.2}),G&&W(!1)},rabbit(){_.hop=_.t},daruma(){_.wob[0]=_.t},kokeshi(){_.wob[1]=_.t},ring(){_.ringV=5.2},sand(){_.t-_.flip>1.1&&(_.flip=_.t)},leaves(G){zn.puff.value.set(G.x,G.y,G.z,0),_.puff=_.t},tapestry(){_.wave=_.t},flame(G){return _.out[G]=_.out[G]?0:1,_.out[G]&&zn.fl.value.slice(...[[0,1],[1,4],[4,6]][G]).forEach(O=>B(O.clone().add(new I(0,.012,0)))),!_.out[G]},desk(){return _.shadeTo=_.shadeTo?0:1,!!_.shadeTo},lamp(){return _.night=_.night?0:1,_.swingV+=.16,!!_.night}};let H=[[0,1],[1,4],[4,6]];return _.step=G=>{let O=_.t+=G,z=zn;z.tm.value=O,_.birds.forEach((te,ne)=>{let V=ne*2+1;O>te.n&&(te.n=O+1.2+Math.random()*3.2,te.ty=(Math.random()-.5)*1.5),te.y+=(te.ty-te.y)*(1-Math.exp(-G*11));let ie=(O-te.hop)/.42,xe=ie>0&&ie<1?Math.sin(ie*Math.PI):0,ye=1+.01*Math.sin(O*3.1+ne);M(V,y(f,xe*.15),v.clone().set(0,xe*(ne?.012:.022),0),m.set(1/ye,ye-(ie>1&&ie<1.35?.05*Math.sin((ie-1)/.35*Math.PI):0),1/ye)),h.copy(z.mv.value[V]);let ae=Math.sin(zy((O-te.hop)/.8,0,1)*Math.PI)*-.28;M(V+1,u.setFromEuler(new on(ae*.6+.03*Math.sin(O*1.3+ne),te.y,.05*Math.sin(O*.8+ne*2)))),z.mv.value[V+1].premultiply(h)});{let te=(O-_.hop)/.5,ne=te>0&&te<2?Math.abs(Math.sin(te*Math.PI))*(te<1?1:.45):0;M(5,y(f,0),v.clone().set(0,ne*.03,0),m.set(1+.05*(ne?-ne:0),1+.05*ne,1-.05*ne)),h.copy(z.mv.value[5]),M(6,y(d,-ne*.28+.035*Math.sin(O*.9)+(O%7.3<.5?.16*Math.sin(O%7.3/.5*Math.PI*2):0))),z.mv.value[6].premultiply(h)}_.ringV+=(.16-_.ringV)*(1-Math.exp(-G*.55)),_.ring+=_.ringV*G,M(7,y(v.set(.55,.8,.22).normalize().clone(),_.ring));{let te=(O-_.flip)/.95,ne=te>0&&te<1?Hy(te)*Math.PI:0;te>=1&&_.flip>0&&(_.sand=1-_.sand,_.flip=-9),!ne&&_.sand>0&&(_.sand=Math.max(0,_.sand-G/26)),y(g,ne);let V=u.clone(),ie=(ae,ke)=>{let bt=l[8],Le=z.mv.value[ae];Le.compose(bt,V,x).multiply(c.makeTranslation(-bt.x,-bt.y,-bt.z)),ke&&Le.multiply(c.compose(l[ae],new gt,ke).multiply(h.makeTranslation(-l[ae].x,-l[ae].y,-l[ae].z)))},xe=Math.pow(1-_.sand,.4),ye=Math.pow(_.sand,.4);ie(8),ie(9,new I(1,Math.max(.001,xe),1)),ie(10,new I(Math.max(.001,ye),Math.max(.001,ye),Math.max(.001,ye))),ie(11,_.sand>.01&&!ne?new I(1,1,1):new I(.001,.001,.001))}{let te=new Date,ne=te.getMinutes()+te.getSeconds()/60,V=te.getHours()%12+ne/60;M(12,y(g,-V/12*Math.PI*2)),M(13,y(g,-ne/60*Math.PI*2))}[14,15].forEach((te,ne)=>{let V=O-_.wob[ne],ie=V<5?(ne?.2:.52)*Math.exp(-V*(ne?1.5:.95))*Math.sin(V*(ne?9:7.4)):0;M(te,ne?y(d,ie):u.setFromEuler(new on(ie*.5,ie*.3,ie)))});{let te=O-_.puff;z.puff.value.w=te<4?13*Math.exp(-te*1.25)*Math.min(1,te*6):0;let ne=O-_.wave;z.wave.value=.0025+(ne<5?.017*Math.exp(-ne*.85)*Math.min(1,ne*3):0)}H.forEach(([te,ne],V)=>{let ie=_.out[V]?0:1;for(let ae=te;ae<ne;ae++)z.fs.value[ae]+=(ie-z.fs.value[ae])*(1-Math.exp(-G*(ie?5:14)));let xe=z.fs.value[te],ye=.55*Math.sin(O*7.3+V*2.4)+.45*Math.sin(O*12.7+V*4.1)+.5*Math.sin(O*2.1+V);z.fa.value[V]=-.62*(1-xe)+.055*ye*xe,n.flames[V].material.opacity=(.48+.05*ye)*xe}),z.shade.value+=(_.shadeTo-z.shade.value)*(1-Math.exp(-G*9)),z.fa.value[3]=-.7*(1-z.shade.value),n.desk.material.opacity=.5*z.shade.value,_.swingV+=(-_.swing*5.6-_.swingV*.42)*G,_.swing+=_.swingV*G;let Q=k(Ln.sway.value);r.rotation.set(Q.y*.8,0,Q.x),Ln.lampAtW.value.set(0,-1.363,0).applyEuler(r.rotation).add(r.position),n.lamp.position.copy(Ln.lampAtW.value),Ln.dusk.value+=(_.night-Ln.dusk.value)*(1-Math.exp(-G*2.6)),Ln.spots.value=.085+1.15*Ln.dusk.value;for(let te=N.length-1;te>=0;te--){let ne=N[te],V=(O-ne.t0)/1.9;if(!(V<0)){if(V>=1){e.remove(ne.m),ne.m.material.dispose(),N.splice(te,1);continue}ne.m.position.set(ne.v.x+.014*Math.sin(V*5+ne.a)*V,ne.v.y+.11*V,ne.v.z),ne.m.scale.setScalar(.01+.045*V),ne.m.material.opacity=.2*Math.sin(Math.PI*Math.min(1,V*1.1))}}},_.dust=R,_.step(0),_}function Ss(i){return i.uniforms&&!i.uniforms.dusk&&(i.uniforms.dusk=Ln.dusk),i.fragmentShader=i.fragmentShader.replace(/\}\s*$/,"gl_FragColor.rgb*=mix(vec3(1.),vec3(.40,.46,.64),dusk);}").replace(/void main\(\)/,"uniform float dusk;void main()"),i.needsUpdate=!0,i}var Gy=`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+1.),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}`,Vy=`uniform float tm,px;varying vec3 w;${Gy}
const vec2 MOON=vec2(-.056,.074);
vec3 stars(vec2 p,float n,float dens,float px){vec2 g=p*n,i=floor(g),f=fract(g)-.5;float r=h1(i+n);if(r<1.-dens)return vec3(0.);vec2 o=(vec2(h1(i+3.1),h1(i+7.7))-.5)*.7;float d=length(f-o)/n,s=mix(.00055,.0016,pow(h1(i+1.7),6.)),tw=.72+.28*sin(tm*(1.+3.*h1(i+5.))+r*40.);
  float v=max(exp(-d*d/(s*s+px*px*.35)),.0)*s*s/(s*s+px*px*.35)*2.2+exp(-d/(s*3.))*.045;v*=smoothstep(.5,.32,max(abs(f.x),abs(f.y)));vec3 c=mix(vec3(.72,.82,1.),vec3(1.,.88,.72),step(.72,h1(i+9.)));return c*v*tw*(.35+1.5*pow(h1(i+2.),3.));}
float ridge(float x,float f,float s){return fb(vec2(x*f+s,s*3.1))*.72+.28*ns(vec2(x*f*5.+s,s));}
float fuji(float x){float a=abs(x-.118)*(x<.118?1.:.94);float h=.171*pow(clamp(1.-a/.36,0.,1.),1.66);float top=.1435+.0022*sin(x*210.)+.0015*sin(x*470.+1.);return min(h,top);}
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
  float F=fuji(p.x);if(p.y<F+px*2.){float s=p.x-.118,u=s/max(.012,.36*(1.-pow(max(p.y,.0005)/.171,.60))),g=fb(vec2(u*9.,p.y*15.))*.62+fb(vec2(u*24.+4.,p.y*36.))*.38,sn=.092+.030*(fb(vec2(u*13.+2.,1.))-.5)*2.+.016*sin(u*31.),snow=smoothstep(sn-.010,sn+.012,p.y+(g-.5)*.050);float side=smoothstep(.35,-.75,u+(g-.5)*1.5);vec3 rock=mix(vec3(.098,.143,.295),vec3(.150,.205,.385),side*.8+g*.25),ice=mix(vec3(.330,.425,.690),vec3(.86,.92,1.),side)*(.80+.42*g);vec3 f=mix(rock,ice,snow);f=mix(f,vec3(.165,.205,.375),exp(-p.y*24.)*.72);c=mix(c,f,smoothstep(-px,px,F-p.y));}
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
  gl_FragColor=vec4(pow(clamp(c*vec3(.80,.86,.98),0.,1.),vec3(1./2.2))+(h1(gl_FragCoord.xy)-.5)/255.,1.);}`;function w0(i){let e=new lt(new Tn(9,7.5),new nt({uniforms:{tm:i},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:Vy.replace("uniform float tm,px;","uniform float tm;")}));return e.position.set(.24,2,-5.62),e.renderOrder=1,e.frustumCulled=!1,e.visible=!1,e}var Ff=[-.056,.074];var er=[{x:512,name:"\u304E\u3087\u3046\u3056",tint:[1,.9,.74],bloom:16769720,k:.85},{x:1024,name:"\u4E0A\u6620\u4E2D",tint:[1,.2,.13],bloom:16734788,k:1}],ea={lampP:{value:[new I,new I]},lampC:{value:[new I,new I]},lampOn:{value:0}},Of="uniform vec3 lampP[2],lampC[2];uniform float lampOn;vec3 lampAt(vec3 w,vec3 N,int own){vec3 s=vec3(0.);for(int i=0;i<2;i++){if(i==own)continue;vec3 d=lampP[i]-w;float r=length(d);s+=lampC[i]*(.35+.65*max(0.,dot(N,d/max(r,1e-4))))/(1.+pow(r/.045,2.)*1.6);}return s;}",E0="int plate(vec2 u){vec2 p=u*vec2(2048.,2304.);if(p.y>512.)return -1;return p.x>512.&&p.x<778.?0:p.x>1024.&&p.x<1290.?1:-1;}float tubes(vec2 u,int i){float x=(u.x*2048.-(i==0?512.:1024.))/266.,y=u.y*2304./512.;return (.62+.62*(exp(-pow((x-.30)/.15,2.))+exp(-pow((x-.70)/.15,2.))))*smoothstep(-.05,.10,y)*smoothstep(1.05,.90,y);}";function A0(i,e,t,n,s,r){let a=[],o=[0,0],l=[!1,!1],c=[],h=new I;for(let x of er){let p=new Qt;i.traverse(m=>{if(!m.isMesh)return;let v=m.geometry.attributes.uv,M=m.geometry.attributes.position;for(let y=0;y<v.count;y++){let _=v.getX(y)*2048,S=v.getY(y)*2304;S>6&&S<506&&_>x.x+6&&_<x.x+260&&p.expandByPoint(h.fromBufferAttribute(M,y).applyMatrix4(m.matrixWorld))}}),a.push(p)}a.forEach((x,p)=>{let m=x.getCenter(new I);ea.lampP.value[p].copy(m).z+=.01;let v=e(t,m.clone().add(new I(0,0,-.014)),.26,er[p].bloom,0);v.renderOrder=8,v.visible=!1,c.push(v),x.expandByVector(new I(.007,.012,.014))});let u=(x,p)=>{o[x]=p,ea.lampC.value[x].set(...er[x].tint).multiplyScalar(p*er[x].k),ea.lampOn.value=Math.max(...o),c[x].material.opacity=[.58,.72][x]*p,c[x].visible=p>.001},f=[[0,0],[.1,.85],[.17,.12],[.3,.95],[.37,.45],[.52,1],[1,1]],d=x=>{let p=1;for(;f[p][0]<x;)p++;let[m,v]=f[p-1],[M,y]=f[p];return v+(y-v)*(x-m)/(M-m)};return{flip:x=>{l[x]=!l[x],r(s.sign(er[x].name,l[x]));let p=o[x],m=l[x];n(m?760:220,v=>{l[x]===m&&u(x,m?d(v):p*(1-v))})},lit:l,at(x){let p=-1,m=9;return a.forEach((v,M)=>{let y=x.ray.intersectBox(v,h);y&&y.distanceTo(x.ray.origin)<m&&(m=y.distanceTo(x.ray.origin),p=M)}),p}}}var en=[{id:"natori",name:"\u306A\u3068\u308A",en:"natori",disc:["#1f7f56","#f6f3e4","#1d3150"],songs:[["H08YWE4CIFQ","Overdose"],["VDdLF1YubI0","\u30D7\u30ED\u30DD\u30FC\u30BA"],["LFoyXEFaz2Q","\u7D76\u5BFE\u96F6\u5EA6"],["gNg2Qw5R-Q4","\u30BB\u30EC\u30CA\u30FC\u30C7"],["4Pls29qqg6Y","\u30D5\u30E9\u30A4\u30C7\u30FC\u30FB\u30CA\u30A4\u30C8"],["1pI242Hsi5U","\u91D1\u6728\u7280"],["d2IQpD8Wzo0","\u30A8\u30A6\u30EC\u30AB"],["49tyOkJ0uLs","IN_MY_HEAD"],["l0vUtRwObp4","Sleepwalk"],["GQrppVgwz5o","Cult."],["4d9RSxd7Soo","Puppet"],["gIQX7ibvWBs","\u30DD\u30EB\u30BF\u30FC\u30AC\u30A4\u30B9\u30C8"]]},{id:"kitani",name:"\u30AD\u30BF\u30CB\u30BF\u30C4\u30E4",en:"Tatsuya Kitani",disc:["#e4e2dc","#1f2a3c","#3f78a8"],songs:[["zuoVd2QNxJo","\u9752\u306E\u3059\u307F\u304B"],["pb_fwnVamdI","\u30B9\u30AB\u30FC"],["pdkXf2Ztunk","\u305A\u3046\u3063\u3068\u3044\u3063\u3057\u3087\uFF01"],["v7_Jo4SfICk","\u60AA\u9B54\u306E\u8E0A\u308A\u65B9"],["e9RVh2bXA8M","\u8056\u8005\u306E\u884C\u9032"],["iO4YnxDHnig","\u3044\u3089\u306A\u3044\u3082\u306E","\u306A\u3068\u308A"],["hA_9r-3jkSg","\u706B\u7A2E"],["O3ZYjfMqAsc","\u6B21\u56DE\u4E88\u544A"],["btNYJYj4Vdw","\u30CF\u30A4\u30C9\u30A2\u30F3\u30C9\u30B7\u30FC\u30AF"],["cBxQ6bmy_9I","\u4EBA\u9593\u307F\u305F\u3044\u306D"],["MQhd0ne_uYo","\u3042\u306A\u305F\u306E\u3053\u3068\u3092\u304A\u3057\u3048\u3066"],["fvrS1KjmG-g","\u307E\u306A\u3056\u3057\u306F\u5149"]]},{id:"yonezu",name:"\u7C73\u6D25\u7384\u5E2B",en:"Kenshi Yonezu",disc:["#1a2170","#e7eaff","#e0a24a"],songs:[["SX_ViT4Ra7k","Lemon"],["M2cckDmNLMI","KICK BACK"],["LmZD-TU96q4","IRIS OUT"],["UFQEttrn6CQ","\u611F\u96FB"],["Dx_fKPBPYUI","LOSER"],["zkNzxsaCunU","\u6625\u96F7"],["Uh6dkL1M9DM","Flamingo"],["1s84rIhPuhk","\u6D77\u306E\u5E7D\u970A"],["-wb2PAx6aEs","\u3055\u3088\u30FC\u306A\u3089\u307E\u305F\u3044\u3064\u304B\uFF01"],["sPLqsLsooJY","JANE DOE","\u5B87\u591A\u7530\u30D2\u30AB\u30EB"],["DdF-u3fe5pg","LADY"],["8nxaZ69ElEc","\u6B7B\u795E"],["9aJVr5tTTWk","\u30D4\u30FC\u30B9\u30B5\u30A4\u30F3"],["YjPMupS1Lg4","\u70CF"]]},{id:"vaundy",name:"Vaundy",en:"Vaundy",disc:["#c5301f","#fbe7b0","#f0c24e"],songs:[["UM9XNpgrqVk","\u602A\u7363\u306E\u82B1\u5504"],["7HgJIAUtICU","\u8E0A\u308A\u5B50"],["Gbz2C2gQREI","\u4E0D\u53EF\u5E78\u529B"],["SIuF37EWaLU","\u6771\u4EAC\u30D5\u30E9\u30C3\u30B7\u30E5"],["FT0GKCuSaW0","\u88F8\u306E\u52C7\u8005"],["ewhRE-BvJCg","\u30BF\u30A4\u30E0\u30D1\u30E9\u30C9\u30C3\u30AF\u30B9"],["onhBN0qkUcE","\u82B1\u5360\u3044"],["JwmGruvGt_I","\u3057\u308F\u3042\u308F\u305B"],["1FIhcdocT-k","\u604B\u98A8\u90AA\u306B\u306E\u305B\u3066"],["-_PKhPMXMDY","Tokimeki"],["yiU0I0tvt6s","\u98A8\u795E"],["WcaSSvtHFeM","\u518D\u4F1A"]]}];var Uf="https://www.youtube-nocookie.com",Zn=i=>document.querySelector(i);function R0({en:i,say:e,changed:t}){let n=Zn("#player"),s=Zn("#screen"),r=Zn("#now"),a=Zn("#singers"),o=Zn("#songs"),l=Zn("#keys"),c=Zn("#hint"),h={who:0,at:null,on:!1,t:0,d:0},u=null,f=0,d=0,g=0,x=new Set,p=P=>i?P.en:P.name,m=P=>u?.contentWindow?.postMessage(JSON.stringify(P),Uf),v=(P,R=[])=>m({event:"command",func:P,args:R}),M=(P,R,C)=>{let N=document.createElement(P);return R&&(N.textContent=R),C&&(N.lang=C),N};function y(){[...a.children].forEach((C,N)=>{C.setAttribute("aria-selected",N===h.who),C.tabIndex=N===h.who?0:-1});let P=en[h.who],R=M("ol");o.setAttribute("aria-labelledby","who"+h.who),P.songs.forEach(([C,N,B],L)=>{let W=M("li"),k=M("button"),H=h.at?.[0]===h.who&&h.at[1]===L;k.append(M("b",N,"ja")),B&&k.append(M("span",`\xD7 ${B}`,"ja")),x.has(C)&&(k.disabled=!0,k.append(M("span",e.gone))),H&&k.setAttribute("aria-current","true"),k.onclick=()=>S(h.who,L),W.append(k),R.append(W)}),o.replaceChildren(R)}function _(){let[P,R]=h.at??[];r.textContent=h.at?`${en[P].songs[R][1]}\u3000${p(en[P])}`:e.choose,l.hidden=!h.at;let C=Zn("#toggle");C.setAttribute("aria-label",h.on?e.pause:e.resume),C.dataset.on=h.on,t(h)}function S(P,R){let C=en[P].songs[R][0],N=P!==h.who;h.who=P,h.at=[P,R],h.t=h.d=0,h.on=!1,c.textContent=e.link,clearTimeout(d),d=setTimeout(()=>{!h.on&&h.at&&(c.textContent=e.tap)},5e3),u?v("loadVideoById",[C]):(u=document.createElement("iframe"),u.title=e.video,u.allow="autoplay; encrypted-media; picture-in-picture",u.referrerPolicy="strict-origin-when-cross-origin",u.setAttribute("sandbox","allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation"),u.allowFullscreen=!0,u.src=`${Uf}/embed/${C}?enablejsapi=1&autoplay=1&playsinline=1&rel=0&hl=${i?"en":"zh-TW"}&origin=${encodeURIComponent(location.origin)}`,s.prepend(u),n.classList.add("live"),f=setInterval(()=>m({event:"listening",id:"cabin",channel:"widget"}),400)),y(),_(),N&&(o.scrollTop=0),o.querySelector("[aria-current]")?.scrollIntoView({block:"nearest"})}function b(P){if(!h.at)return;let[R,C]=h.at,N=en[R].songs.length;for(let B=1;B<=N;B++){let L=(C+P*B+N*B)%N;if(!x.has(en[R].songs[L][0]))return S(R,L)}T()}function T(){clearInterval(f),clearTimeout(d),u?.remove(),u=null,h.at=null,h.on=!1,h.t=h.d=0,n.classList.remove("live"),c.textContent=e.quiet,n.classList.contains("mini")&&(n.classList.remove("mini"),n.hidden=!0),y(),_()}return addEventListener("message",P=>{if(!u||P.origin!==Uf||P.source!==u.contentWindow||typeof P.data!="string")return;let R;try{R=JSON.parse(P.data)}catch{return}if(clearInterval(f),R.event==="onError"){let N=h.at&&en[h.at[0]].songs[h.at[1]][0];N&&[2,5,100,101,150].includes(R.info)&&(x.add(N),++g<4?b(1):T());return}let C=R.info;if(!(!C||typeof C!="object")&&(Number.isFinite(C.currentTime)&&(h.t=C.currentTime),Number.isFinite(C.duration)&&(h.d=C.duration),Number.isInteger(C.playerState))){let N=h.on;C.playerState===1?(h.on=!0,g=0,clearTimeout(d),c.textContent=""):C.playerState!==3&&(h.on=!1),N!==h.on&&_(),C.playerState===0&&h.at&&h.d>0&&h.t>h.d-3&&b(1)}}),en.forEach((P,R)=>{let C=M("button",p(P),i?"":"ja");C.id="who"+R,C.setAttribute("role","tab"),C.setAttribute("aria-controls","songs"),C.onclick=()=>{h.who=R,y(),o.scrollTop=0},a.append(C)}),a.onkeydown=P=>{let R={ArrowLeft:-1,ArrowRight:1}[P.key];R&&(P.preventDefault(),h.who=(h.who+R+en.length)%en.length,y(),a.children[h.who].focus())},Zn("#toggle").onclick=()=>v(h.on?"pauseVideo":"playVideo"),Zn("#back1").onclick=()=>b(-1),Zn("#skip").onclick=()=>b(1),Zn("#hush").onclick=T,c.textContent=e.quiet,y(),_(),{s:h,play:S,stop:T,SINGERS:en,enter(){n.classList.remove("mini"),n.hidden=!1,a.children[h.who].focus({preventScroll:!0})},shrink(){n.classList.add("mini"),n.hidden=!1},leave(){n.hidden||(h.at?n.classList.add("mini"):n.hidden=!0)}}}var kf=[{lp:0,date:"2026-06-28",name:"\u306A\u3068\u308A",title:"ONE-MAN LIVE TOUR\u300C\u884C\u9032\u300D",place:"\u611B\u77E5\u770C\u82B8\u8853\u5287\u5834 \u5927\u30DB\u30FC\u30EB",look:["#16243f","#f7e9cf","#e39a5c"],songs:["EAT","\u30BB\u30EC\u30CA\u30FC\u30C7","\u30A8\u30A6\u30EC\u30AB","Catherine","\u91D1\u6728\u7280","Cult.","\u30D7\u30ED\u30DD\u30FC\u30BA","\u604B\u3059\u308B\u5B63\u7BC0","\u5E30\u308A\u306E\u4F1A","\u30D0\u30FC\u30B9\u30C7\u30A4\u30FB\u30BD\u30F3\u30B0","Puppet","\u30EA\u30D3\u30F3\u30B0\u30C7\u30C3\u30C9","Sleepwalk","\u975E\u5E38\u53E3 \u9003\u3052\u3066\u307F\u305F","Overdose","IN_MY_HEAD","\u30DD\u30EB\u30BF\u30FC\u30AC\u30A4\u30B9\u30C8","\u30D8\u30EB\u30D7\u30DF\u30FC\u30C6\u30A4\u30AF\u30DF\u30FC","\u7D76\u5BFE\u96F6\u5EA6"]},{lp:3,date:"2026-06-06",name:"King Gnu",title:"CEN+RAL Tour 2026 in Taipei",place:"Taipei Arena",look:["#1c1a5e","#fbeedd","#f0672c"],songs:["AIZO","Flash!!!","\u3069\u308D\u3093","Teenager Forever","Vinyl","TWILIGHT!!!","\u306D\u3063\u3053","Prayer X","Tokyo Rendez-Vous","Slumberland","NIGHT POOL","\u767D\u65E5","\u7834\u88C2","\u30AB\u30E1\u30EC\u30AA\u30F3","The hole","\u4E00\u9014 (ALBUM ver.)","):\u963F\u4FEE\u7F85:(","SPECIALZ","SO BAD","MASCARA","\u9006\u5922","SUNNY SIDE UP","\u96E8\u71E6\u3005","\u98DB\u884C\u8247"]},{lp:1,date:"2026-07-04",name:"TK from \u51DB\u3068\u3057\u3066\u6642\u96E8",title:"ASIA TOUR",place:"Zepp New Taipei",look:["#0c3d49","#eaf5f2","#8fd0cf"],songs:["katharsis","kalei de scope","Fantastic Magic","phase to phrase","Dramatic Slow Motion","Crazy Tampern","white silence","Signal","melt","\u30AF\u30B8\u30E3\u30AF\u30B8\u30E3\u30CE\u30DE\u30A2\u30E0\u30A2\u30A4\u30A2","film A moment","UN-APEX","P.S. RED I","unravel","first death"]},{lp:6,date:"2026-12-26",name:"KENSHI YONEZU",title:"2026\u20132027 WORLD TOUR GHOST",place:"TAIPEI DOME",look:["#1d1430","#f4e9f1","#e58fae"],songs:["YELLOW GHOST","\u6625\u96F7","\u611F\u96FB","Flamingo","LADY","\u3086\u3081\u3046\u3064\u3064","\u30AF\u30E9\u30F3\u30D9\u30EA\u30FC\u3068\u30D1\u30F3\u30B1\u30FC\u30AD","\u6B7B\u795E","\u3055\u3088\u30FC\u306A\u3089\u307E\u305F\u3044\u3064\u304B\uFF01","\u30E1\u30E9\u30F3\u30B3\u30EA\u30FC\u30AD\u30C3\u30C1\u30F3","1991","Lemon","JANE DOE","\u6D77\u306E\u5E7D\u970A","LOSER","\u591C\u9DF9","\u30B4\u30FC\u30B4\u30FC\u5E7D\u970A\u8239","\u30D4\u30FC\u30B9\u30B5\u30A4\u30F3","KICK BACK","IRIS OUT","\u6625\u304C\u706F\u308A","\u3053\u3093\u306B\u3061\u306F\u3054\u304D\u3052\u3093\u3088\u3046\uFF01","\u70CF","\u8FF7\u3048\u308B\u7F8A"]}];function C0(i){let t=document.createElement("canvas");t.width=t.height=1400;let n=t.getContext("2d"),[s,r,a]=i.look,o='"Shippori Mincho","Noto Serif TC",serif',l=(d,g,x)=>{do n.font=`700 ${g}px ${o}`;while(n.measureText(d).width>x&&(g-=1)>20)};n.fillStyle=s,n.fillRect(0,0,1400,1400),n.save(),n.globalAlpha=.1,n.strokeStyle=a,n.lineWidth=3;for(let d=180;d<1100;d+=26)n.beginPath(),n.arc(1340,1440,d,0,7),n.stroke();n.restore(),n.textBaseline="alphabetic",n.fillStyle=r,l(i.name,84,1240),n.fillText(i.name,76,142),l(i.title,50,1240),n.fillText(i.title,78,212),n.fillStyle=a,l(`${i.date.replaceAll("-",".")}\u3000${i.place}`,40,1240),n.fillText(`${i.date.replaceAll("-",".")}\u3000${i.place}`,78,274),n.fillRect(78,312,1244,4);let c=i.songs.length>16,h=c?Math.ceil(i.songs.length/2):i.songs.length,u=Math.min(c?88:76,1008/h),f=392;return i.songs.forEach((d,g)=>{let x=78+(c?Math.floor(g/h)*640:0),p=f+g%h*u;n.fillStyle=a,n.textAlign="right",n.font=`700 34px ${o}`,n.fillText(g+1,x+44,p),n.textAlign="left",n.fillStyle=r,l(d,50,c?532:1100),n.fillText(d,x+70,p)}),t}var{STARS:Wy,ITEMS:qy,BOOKS:vn}=Fc,$n=document.documentElement.lang==="en",ut=a0[$n?"en":"zh"],ws=self.cabinFiles,Me=i=>document.querySelector(i),So=Me("#stage"),es=matchMedia("(prefers-reduced-motion:reduce)").matches,Ne=(i,e,t)=>new I(i,t,-e),at=(i,e,t)=>Math.min(t,Math.max(e,i)),oi=i=>i*i*i*(i*(6*i-15)+10),Qc=i=>new Oe().setHex(i,$t),eh=-.55,It=new Ac({antialias:!0,powerPreference:"high-performance"});It.outputColorSpace=$t;It.setClearColor(859194);It.localClippingEnabled=!0;var Xy=[new Rn(new I(0,1,0),-eh+.01)],jy=[new Rn(new I(0,-1,0),eh+.01)];So.prepend(It.domElement);var tn=new Aa,Ge=new Wt(40,1,.04,400),go=new Ct,Ts=new Ct,ta=new Ct,Po=new Ct;Po.position.copy(Ne(-.51,.06,0));tn.add(go,Ts,ta,Po);var H0=new lt(new za(200,32,24),new nt({side:ln,depthWrite:!1,vertexShader:"varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float h;float r(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){float t=smoothstep(0.,.55,abs(h));vec3 c=mix(vec3(.118,.255,.455),vec3(.025,.075,.175),t);gl_FragColor=vec4(c+(r(gl_FragCoord.xy)-.5)/255.,1.);}"}));H0.renderOrder=-5;tn.add(H0);var th=new lt(new Tn(400,400),new nt({transparent:!0,depthWrite:!1,vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w;float r(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(r(i),r(i+vec2(1,0)),f.x),mix(r(i+vec2(0,1)),r(i+vec2(1,1)),f.x),f.y);}
    void main(){float d=distance(w,cameraPosition);float s=n(vec2(w.x*.35,w.z*2.6))*.6+n(vec2(w.x*.9+7.,w.z*6.))*.4;float f=1.-exp(-d*.045);
      vec3 c=mix(vec3(.03,.085,.19),vec3(.075,.17,.34),f);c+=smoothstep(.62,.86,s)*.055*(1.-f*.4);gl_FragColor=vec4(c,mix(.62,.40,f)+smoothstep(.55,.8,s)*.12);}`}));th.rotation.x=-Math.PI/2;th.position.y=eh;th.renderOrder=2;tn.add(th);Ts.scale.y=-1;Ts.position.y=2*eh;var ed=(()=>{let e=new Uint8Array(65536).fill(255),t=[[0,1],[.18,.55],[.5,.14],[1,0]];for(let s=0;s<16384;s++){let r=Math.min(1,Math.hypot(s%128-63.5,(s/128|0)-63.5)/63.5),a=t.findIndex(u=>u[0]>=r)||1,[o,l]=t[a-1],[c,h]=t[a];e[s*4+3]=Math.round(255*(l+(h-l)*(r-o)/(c-o)))}let n=new ps(e,128,128);return n.magFilter=n.minFilter=Pt,n.needsUpdate=!0,n})(),Ky=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");e.fillStyle="#fff4d2",e.translate(32,32),e.beginPath();for(let t=0;t<8;t++){let n=t%2?7:31,s=t*Math.PI/4;e.lineTo(Math.sin(s)*n,Math.cos(s)*n)}return e.fill(),new gn(i)})();function Zi(i,e,t,n,s){let r=new fs(new ki({map:ed,color:Qc(n),opacity:s,blending:Vs,depthWrite:!1,transparent:!0}));return r.position.copy(e),r.scale.setScalar(t),r.renderOrder=4,i.add(r),r}var G0=()=>new mn({vertexColors:!0,side:xt,toneMapped:!1}),Yy=await Tf.ready.then(()=>Tf,async()=>{let i=Bn;return i.supported=!0,i}),Jy=new Pc().setMeshoptDecoder(Yy),Ee={};async function Zy(i){try{return await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch{return Jm(new Uint8Array(i)).buffer}}var nr=()=>new Promise(i=>setTimeout(i));async function V0(i){let e=await Jy.parseAsync(await Zy(await ws.get(i+".glb.gz")),"");ws.free(i+".glb.gz"),e.scene.updateMatrixWorld(!0);for(let t of e.scene.children.slice()){let n=t.isMesh?t:t.children[0]??t;n.name=t.name||n.name;let s=t.name;Ee[s]=t,t.traverse(r=>{r.isMesh&&(r.material=G0())})}return Ee}var P0=[[.3,.8,.03,5,0,0,8e-4],[.46,1,.045,4,0,0,5e-4],[.85,1.15,.04,4.4,0,0,7e-4],[.115,1.15,0,6,0,.3,0],[.22,1.3,0,6,0,.95,0],[.32,1.2,.015,6,0,0,0],[.16,1.2,.05,4.2,0,0,.001],[.22,.9,.9,2.2,1,0,2e-4],[.25,1,.8,2.4,1,0,2e-4],[.3,1,.055,1,0,0,0],[1,1.25,.04,4.6,0,.25,0],[1,1,0,6,0,.35,0],[.92,1,0,6,0,0,0],[.1,1.5,0,6,0,.45,0],[.8,1.1,0,6,0,0,0],[.3,1,1.7,.6,1,0,0]],nh=new hs(new Uint8Array(64).fill(128),1,1,16);nh.needsUpdate=!0;var Ft={...ea,...zn,...Ln,det:{value:nh},env:{value:null},wall:{value:null},A:{value:P0.map(i=>new et(...i.slice(0,4)))},B:{value:P0.map(i=>new et(...i.slice(4),0))}},$i=`uniform sampler2D env;
  vec3 mirrorAt(vec3 w,vec3 R,float lod){vec3 a=(vec3(1.65,3.2,0.)-w)/R,b=(vec3(-1.65,0.,-5.)-w)/R,m=max(a,b);vec3 d=normalize(w+R*max(.02,min(min(m.x,m.y),m.z))-vec3(0.,1.35,-2.5));
    return pow(textureLod(env,vec2(.5+atan(d.x,-d.z)*.1591549,.5+asin(clamp(d.y,-1.,1.))*.3183099),lod).rgb,vec3(2.2));}`,$y=new nt({side:xt,uniforms:Ft,vertexShader:`attribute vec4 color;attribute vec4 _lp;varying vec3 vC,vN,vW,vL;flat varying int k;${Nf}
    void main(){vC=color.rgb;int a=int(color.a*255.+.5),g=a>>4;k=a&15;vL=_lp.xyz*4.;vec4 w=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;if(g>0){w=mv[g]*w;vN=mat3(mv[g])*vN;}else if((k==10||k==11)&&w.z<.02)w.xyz+=breeze(w.xyz);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`precision highp sampler2DArray;uniform sampler2DArray det;uniform sampler2D wall;uniform vec4 A[16],B[16];varying vec3 vC,vN,vW,vL;flat varying int k;${$i}${Of}${M0}${_0}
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
    }`}),td=i=>e=>(e.colorSpace=Dt,e.generateMipmaps=!0,e.minFilter=En,i?.(e),e),Qy=(i,e)=>new xs().loadAsync(ws.url(i)).then(td(e));async function To(i,e){let t=URL.createObjectURL(new Blob([await ws.get(i)],{type:"image/webp"}));try{return td(e)(await new xs().loadAsync(t))}finally{URL.revokeObjectURL(t),ws.free(i)}}async function e2(){let i=e=>{e.wrapS=e.wrapT=Fn};[Ft.env.value,Ft.wall.value]=await Promise.all([To("env.webp",e=>{e.wrapS=Fn}),To("wallpaper.webp",e=>{i(e),e.anisotropy=8})])}async function t2(){let i=await To("detail.webp"),e=512,t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d",{willReadFrequently:!0}),s=new Uint8Array(e*e*4*16);for(let a=0;a<16;a++)n.drawImage(i.image,a%4*e,(a>>2)*e,e,e,0,0,e,e),s.set(n.getImageData(0,0,e,e).data,a*e*e*4),a%4===3&&await nr();let r=new hs(s,e,e,16);r.wrapS=r.wrapT=Fn,r.magFilter=Pt,r.minFilter=En,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,i.dispose(),Ft.det.value=r,nh.dispose(),pt()}var xo=i=>i.traverse(e=>{e.isMesh&&(e.material=$y)}),I0=i=>{let e=i.clone();return e.traverse(t=>{t.isMesh&&(t.material=G0(),t.material.color.copy(Qc(10335452)),t.material.clippingPlanes=jy)}),e};async function n2(){await Promise.all([V0("outside"),e2()]),xo(Ee.shell),xo(Ee.door),go.add(Ee.shell,Ee.land,Ee.glow,Ee.sky,Ee.moonA,Ee.moonB),Ee.land.traverse(s=>{s.isMesh&&(s.material.clippingPlanes=Xy)}),Po.attach(Ee.door);for(let s of["shell","land","glow","sky","moonA","moonB"])Ts.add(Ee["m_"+s]=I0(Ee[s]));Ts.add(Ee.m_door=I0(Ee.door));let i=[],e=[];for(let[s,r,a,o]of Wy){let l=Ne(s,r,a);i.push(l.x,l.y,l.z),e.push(o)}let t=new Mt;t.setAttribute("position",new rt(i,3)),t.setAttribute("s",new rt(e,1));let n=new nt({transparent:!0,depthWrite:!1,uniforms:{k:{value:1}},vertexShader:"attribute float s;uniform float k;varying float a;void main(){vec4 p=modelViewMatrix*vec4(position,1.);float d=s*k/-p.z;a=min(1.,d/1.6);gl_PointSize=max(d,1.6);gl_Position=projectionMatrix*p;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.9,.94,1.,a*smoothstep(.5,.3,d));}"});Ee.stars=new di(t,n),go.add(Ee.stars),Ee.m_stars=new di(t,n),Ts.add(Ee.m_stars);for(let s of[go,Ts])Zi(s,Ne(.76,-.24,2.14),2,16758629,.4),Zi(s,Ne(0,-.16,2.8),2,16760944,.4),Zi(s,Ne(-1.1,-.2,1.45),1.5,16756832,.38),Zi(s,Ne(1.1,-.2,1.45),1.5,16756832,.38),Zi(s,Ne(26.3,81,26.9),12,12374271,.2),Ee.lit??=Zi(go,Ne(0,-.5,1.2),7.5,16757854,.2)}var Hn=null,Vc=null,Ot=null,bo=null;async function i2(){let[i,e]=await Promise.all([To("tapestry.webp",u=>{u.flipY=!1,u.anisotropy=8}),To("shelf.webp",u=>{u.flipY=!1,u.anisotropy=8}),V0("inside"),g2(),Ft.det.value===nh&&t2()]);xo(Ee.inside),Ee.glass.traverse(u=>{u.isMesh&&(u.material=new nt({transparent:!0,depthWrite:!1,side:xt,uniforms:{env:Ft.env,mv:Ft.mv,tm:Ft.tm,puff:Ft.puff},vertexShader:`attribute vec4 color;varying vec3 n,w;varying float q;${Nf}void main(){q=step(color.r,.85);int g=int(color.a*255.+.5)>>4;vec4 p=moved(modelMatrix*vec4(position,1.),g);w=p.xyz;n=mat3(modelMatrix)*normal;if(g>0)n=mat3(mv[g])*n;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec3 n,w;varying float q;${$i}
    void main(){vec3 V=normalize(cameraPosition-w),N=normalize(n);if(dot(N,V)<0.)N=-N;float f=pow(1.-abs(dot(N,V)),3.);vec3 e=mirrorAt(w,reflect(-V,N),1.);gl_FragColor=vec4(mix(pow(e+vec3(.02,.025,.03),vec3(1./2.2)),vec3(.62,.80,.90)+e*.5,q*.72),mix(.10+.62*f,.24+.46*f+.30*smoothstep(.6,.95,abs(n.y)),q));}`}))}),Ee.glass.traverse(u=>{u.isMesh&&!u.geometry.attributes.normal&&u.geometry.computeVertexNormals()});let t=(u,f,d=0,g=2)=>new nt({side:xt,uniforms:{t:{value:u},det:Ft.det,k:{value:new et(...f)},s:{value:d},l:{value:g}},vertexShader:"attribute vec4 color;varying vec2 u;varying vec3 c;void main(){u=uv;c=color.rgb;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp sampler2DArray;uniform sampler2DArray det;uniform sampler2D t;uniform vec4 k;uniform float s,l;varying vec2 u;varying vec3 c;void main(){vec3 d=1.+(texture(det,vec3(u*k.xy,k.z)).rgb*2.-1.)*k.w;vec3 q=c/(1.+s*max(0.,max(c.r,c.g)-.30));vec3 a=pow(max(texture2D(t,u).rgb*d,vec3(0.)),vec3(2.2))*q*l;gl_FragColor=vec4(pow(min(a,vec3(1.)),vec3(1./2.2)),1.);}"}),n=Ss(t(i,[9,16,3,.55],0,2.7));Object.assign(n.uniforms,{tm:Ft.tm,wave:Ft.wave}),n.vertexShader=n.vertexShader.replace("attribute vec4 color;","attribute vec4 color;uniform float tm,wave;").replace("void main(){u=uv;c=color.rgb;","void main(){u=uv;float ph=uv.x*6.+uv.y*4.5-tm*2.1,am=uv.y*uv.y*wave*smoothstep(0.,.10,uv.x)*smoothstep(1.,.90,uv.x);c=color.rgb*(1.+cos(ph)*am*15.);").replace("vec4(position,1.)","vec4(position+vec3(0.,0.,sin(ph)*am),1.)"),Ee.tap.traverse(u=>{u.isMesh&&(u.material=n)}),await nr();let s=x2();Ee.tix.traverse(u=>{u.isMesh&&(u.material=Ss(t(s,[9,16,5,1.1],2.4)))}),await nr();let r=C2(),a=Ss(t(r,[14,17.7,13,1.7]));Ee.twl.traverse(u=>{u.isMesh&&(u.material=a)}),await nr();let o=new nt({side:xt,uniforms:{t:{value:_2()},env:Ft.env,...ea},vertexShader:"attribute vec4 color;varying vec2 u;varying vec3 c,n,w;varying float g;void main(){u=uv;c=color.rgb;g=color.a*255.;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D t;varying vec2 u;varying vec3 c,n,w;varying float g;${$i}${Of}${E0}
      void main(){vec3 V=normalize(cameraPosition-w),N=normalize(n);if(dot(N,V)<0.)N=-N;vec3 b=pow(texture2D(t,u).rgb,vec3(2.2)),a=b*c*2.3;if(lampOn>0.){int i=plate(u);a+=b*lampAt(w,N,i)*.75;if(i>=0){float v=max(lampC[i].r,lampC[i].g);a=mix(a,pow(b,vec3(i==0?1.7:1.05))*(i==0?vec3(1.36,1.24,1.02):vec3(2.2,1.7,1.5))*tubes(u,i)+vec3(.10,.03,.015)*tubes(u,i)*float(i),clamp(v*1.18,0.,1.));}}float f=pow(1.-clamp(dot(N,V),0.,1.),5.);
        a+=mirrorAt(w,reflect(-V,N),g>1.5?1.2:3.6)*(g>1.5?.10+.75*f:.012+.10*f)*smoothstep(.01,.20,max(c.r,c.b));gl_FragColor=vec4(pow(min(a,vec3(1.)),vec3(1./2.2)),1.);}`});Ee.chm.traverse(u=>{u.isMesh&&(u.material=o)}),Ss(o),await nr(),tt.mat=Ss(n0(e,Ft.env,$i)),Ee.bks.traverse(u=>{u.isMesh&&(u.material=tt.mat,tt.mesh=u)}),Ee.ribs.traverse(u=>{u.isMesh&&(u.material=Ss(I2()))}),xo(Ee.arm),Hn=p0(Ee.dsc,Ee.arm,Ft.env,$i),Ee.tone=Hn.pivot,Ss(Hn.mat),await nr(),Ln.mos.value=td(u=>{u.flipY=!1,u.wrapS=Fn,u.anisotropy=8})(new gn(v0())),Ee.lmp.traverse(u=>{u.isMesh&&(u.material=y0(Ft.env,$i))}),xo(Ee.lmb);let l=new Ct;l.position.copy(Ne(...Fc.LIFE.lamp));for(let u of[Ee.lmp,Ee.lmb])u.position.sub(l.position),l.add(u);Ee.lamp=l,Ee.glowin.traverse(u=>{u.isMesh&&(u.material=S0(Ft.env))});let c=["inside","tap","tix","ribs","twl","chm","bks","dsc","tone","lamp","glass","glowin"].map(u=>Ee[u]).filter(Boolean);await s2(c),ta.add(...c);let h=[[.05,3.15,2.405,1.05,16758888,.3],[.43,4.72,1,.8,16758888,.5],[1.17,4.7,1.1,1.3,7314431,.22],[.35,2.71,.71,.5,16757850,.5],[-.38,4.9,1.18,.55,16757850,.5],[-1.53,2.32,1.5,.8,16757850,.45],[1.39,4.87,1.76,.4,16769960,.4]].map(([u,f,d,g,x,p])=>Zi(ta,Ne(u,f,d),g,x,p));{let u=new lt(new Tn(3.3,5),new mn({color:Qc(722436)}));u.rotation.x=-Math.PI/2,u.position.set(0,-.012,-2.5),ta.add(u)}tn.add(bo=w0(Ft.tm)),await ih(bo,tn),Ot=T0({data:Fc.LIFE,scene:tn,inside:ta,dot:ed,lamp:Ee.lamp,calm:es,wake:pt,halos:{lamp:h[0],desk:h[1],flames:[h[3],h[4],h[5]]}}),Vc=A0(Ee.chm,Zi,tn,Ai,ut,u=>{Me("#say").textContent=u}),B2(),L2(),A2(),j2(),J2()}var ih=(i,e)=>It.extensions.has("KHR_parallel_shader_compile")?It.compileAsync(i,Ge,e):It.compile(i,Ge,e);async function s2(i){let e=new Mn(4,4);for(let t of i){await ih(t,tn);let n=[];t.traverse(s=>{s.isMesh&&(n.push(s),s.frustumCulled=!1)}),It.setRenderTarget(e),It.render(t,Ge),It.setRenderTarget(null),n.forEach(s=>{s.frustumCulled=!0}),await nr()}e.dispose(),pt()}var cn=()=>innerWidth/innerHeight<.95,nd=(i,e)=>new gt().setFromRotationMatrix(new Fe().lookAt(i,e,new I(0,1,0)));function W0(){let e=cn()?[[[2.6,-31,3.4],[2.5,10,8.6],53],[[1.2,-20,1.6],[.3,0,3.6],50],[[0,-12.4,1.75],[0,5,2.3],62],[[0,-5.6,1.5],[0,5,1.9],66],[[0,-.7,1.5],[0,5,1.6],74],[[.03,.15,1.72],[.02,5,1.4],80],[[.1,.5,1.95],[.02,5,1.2],84]]:[[[8,-34,3.7],[4.3,10,4.9],32],[[3.4,-21,1.5],[.9,0,2.9],36],[[0,-9.6,1.75],[0,5,2.15],40],[[0,-4.6,1.5],[0,5,1.8],44],[[0,-.7,1.5],[0,5,1.5],50],[[.03,.15,1.72],[.02,5,1.25],55],[[.02,.4,1.95],[-.09,5,1.12],57.5]],t=e.map(n=>Ne(...n[0]));return{curve:new ka(t,!1,"centripetal"),q:e.map((n,s)=>nd(t[s],Ne(...n[1]))),f:e.map(n=>n[2]),n:e.length-1}}var Yi=W0(),r2={lake:0,yard:2,room:6},it={u:0,at:"lake"},ir={p:new I,q:new gt,f:40};function id(i,e){let t=Math.min(Yi.n-1,Math.floor(i)),n=i-t;return Yi.curve.getPoint(i/Yi.n,e.p),e.q.slerpQuaternions(Yi.q[t],Yi.q[t+1],n),e.f=Yi.f[t]+(Yi.f[t+1]-Yi.f[t])*n,e}var Ie={x:0,y:0,tx:0,ty:0,z:0,tz:0},mo={lake:[.1,.05],yard:[.22,.12],room:[.85,.45],item:[.8,.42],scope:[.62,.3],rack:[.1,.07]},nn={x:0,y:0,tx:0,ty:0},sn={x:0,y:0,tx:0,ty:0},a2=[[Ie,"x","tx"],[Ie,"y","ty"],[Ie,"z","tz"],[nn,"x","tx"],[nn,"y","ty"],[sn,"x","tx"],[sn,"y","ty"]],tt={mat:null,mesh:null,held:null},Qi=new Map,ge=null,Es=0,ze=!1,Ji=2,li={on:!1},q0=new I(0,1,0),o2=new I(1,0,0),X0=new I,Bf=new I,l2=new I,Wc=new gt,j0=new gt,c2=()=>cn()?Ne(-.1,2.7,1.58):Ne(-.14,2.95,1.52),pt=()=>{Ji=3},h2=new on(0,0,0,"YXZ"),L0=new gt,Bc=new I;function Ai(i,e){return new Promise(t=>{if(es)return e(1),pt(),t();let n=performance.now(),s=r=>{let a=at((r-n)/i,0,1);e(a),pt(),a<1?wo.add(s):t()};wo.add(s)})}var wo=new Set,D0=0,K0=0,zf=0,qf=1,u2=()=>6e4,f2=()=>{K0=performance.now()};for(let i of["pointerdown","pointermove","wheel","keydown","touchstart"])addEventListener(i,f2,{passive:!0,capture:!0});var Si={at:0,n:0,sum:0};function N0(i){let e=i-Si.at;if(Si.at=i,!i||e>180||e<4||d2()===!1){i||(Si.n=Si.sum=0);return}if(Si.sum+=e,++Si.n<30)return;let t=Si.sum/Si.n;Si.n=Si.sum=0,t>27&&qf>.5?(qf*=.84,lh()):t>44&&Ot&&(Ot.slow=!0)}var d2=()=>ze||wo.size>0||Qi.size>0,zc=new I;function p2(){return ge?.t.name===vo||ze?!0:(zc.set(1.39,.77,-3.13).project(Ge),zc.z<1&&Math.abs(zc.x)<1.15&&Math.abs(zc.y)<1.15)}function Hf(i,e,t){Wc.setFromAxisAngle(q0,-Ie.x*e*t).multiply(j0.setFromAxisAngle(X0,-Ie.y*e*t)),Bf.copy(i).sub(ge.a);let n=Bf.length(),s=Ge.position;return s.copy(ge.a).add(Bf.applyQuaternion(Wc).multiplyScalar(Math.max(.15/n,1-Ie.z*1.05*e))),Math.abs(s.x)<1.46&&s.y>.16&&s.y<3&&s.z>-4.82&&s.z<-.24}function Y0(i){if(requestAnimationFrame(Y0),document.hidden||!ch)return;let e=[...wo];wo.clear(),e.forEach(f=>f(i));let t=1-Math.exp(-Math.min(.12,(i-D0)/1e3)*9);D0=i;let n=0;for(let[f,d,g]of a2){let x=f[g]-f[d];Math.abs(x)>4e-4&&(f[d]+=x*t,n=1)}if(n&&(Ji=2),Ot&&it.u>4.4&&!es&&i-K0<u2()&&i-zf>(Ot.slow?78:30)&&(Ot.step(Math.min(.1,(i-zf)/1e3)),zf=i,Ji=Math.max(Ji,1)),Hn&&it.u>2.6&&Hn.step(i,es)&&p2()&&(Ji=Math.max(Ji,1)),Ji<=0){N0(0);return}Ji--,N0(i),id(it.u,ir);let s=ir.p,r=ir.q,a=ir.f;Ji>=0&&it.at==="room"&&s.lerp(c2(),oi(at(Ie.z/.5,0,1)));let o=Es,l=1-(ge?o:0);if(ge){let f=ge.from??{p:s,q:r,f:a};Bc.lerpVectors(f.p,ge.p,o),ge.from&&Bc.addScaledVector(l2.set(0,1.55,-2.7).sub(Bc),Math.sin(o*Math.PI)*.16),s=Bc,L0.slerpQuaternions(f.q,ge.q,o),r=L0,a=f.f+(ge.f-f.f)*o}if(Ge.position.copy(s),ge?.rack&&(Ge.position.z+=nn.x*Es,Ge.position.y+=nn.y*Es),Ge.quaternion.copy(r),ge?.a){X0.set(1,0,0).applyQuaternion(Ge.quaternion);let f=0,d=1;if(!Hf(s,o,1)){for(let g=0;g<7;g++){let x=(f+d)/2;Hf(s,o,x)?f=x:d=x}Hf(s,o,f)}Ge.quaternion.premultiply(Wc)}else{let f=ge&&!ge.rack?l:1;Ge.quaternion.premultiply(Wc.setFromAxisAngle(q0,Ie.x*f)).multiply(j0.setFromAxisAngle(o2,Ie.y*f))}if(Ge.fov=at(a*(ge?.a||it.at==="room"?1-Math.min(0,Ie.z)*l:1-Ie.z),18,95),li.on&&(Ge.position.set(.24,1.9,-5.24),Ge.quaternion.setFromEuler(h2.set(Math.atan(Ff[1])+Ie.y,-Ff[0]+Ie.x,0)),Ge.fov=9.5*2**(-Ie.z*2.6)),!li.on&&(ge?.side||ge?.from?.side)){let f=ge.from?.side??[0,0],d=ge.side??[0,0];Ge.setViewOffset(innerWidth,innerHeight,f[0]+(d[0]-f[0])*o,f[1]+(d[1]-f[1])*o,innerWidth,innerHeight)}else Ge.view?.enabled&&Ge.clearViewOffset();Ge.updateProjectionMatrix();let c=it.u>4.4,h=it.u>2.6,u=it.u>4.9&&!!bo;bo&&(bo.visible=u),Ts.visible=!u;for(let f of["sky","stars"])Ee[f]&&(Ee[f].visible=!u);for(let f of["shell","land","glow","door"])Ee["m_"+f]&&(Ee["m_"+f].visible=!h);Ee.lit&&(Ee.lit.material.opacity=.2*at(1-it.u/2,0,1)),Ee.moonA&&(Ee.moonA.visible=Ee.m_moonA.visible=it.u<3.4,Ee.moonB.visible=Ee.m_moonB.visible=it.u>=2.6&&!u),ta.visible=it.u>1.2,Ee.land&&(Ee.land.visible=it.u<4.9),Po.visible=it.u<5.2,$2(),It.render(tn,Ge),m2()}var J0=Me("#walk"),Z0=Me("#door"),Gf=new I;function F0(i,e,t,n,s){Gf.copy(Ne(t,n,s)).project(Ge),i.hidden=!e,e&&(i.style.transform=`translate(-50%,-50%) translate(${((Gf.x+1)/2*innerWidth).toFixed(1)}px,${((1-Gf.y)/2*innerHeight).toFixed(1)}px)`)}function m2(){let i=!ze&&ch;F0(J0,i&&it.at==="lake",0,-1.4,-.1),F0(Z0,i&&it.at==="yard",0,-.6,.1)}var Hc="\u6F14\u5531\u6703\u7968\u6839",Gc="\u65C5\u884C\u6A5F\u7968",sd="\u770B\u904E\u7684\u52D5\u756B",Xf="\u6F14\u5531\u6703\u6BDB\u5DFE",vo="\u5531\u7247\u6A5F",O0="\u73BB\u7483\u676F\u8207\u975E\u6D32\u83CA",jf="\u91D1\u5C6C\u6A39\u8207\u540A\u98FE",Kf=5,ia=Zm.map(i=>({...i,where:$n?[l0[i.venue]??i.venue,o0[i.city]??i.city].join(", "):`${i.city}\uFF0C${i.venue}`,day:new Date(i.date+"T00:00Z").getUTCDay()})).sort((i,e)=>(e.date+e.time).localeCompare(i.date+i.time)),wi='"Shippori Mincho","Noto Serif TC","Songti TC","PMingLiU",serif',_o='"DM Sans","Noto Sans TC",sans-serif',$0=[["#c9402f","#fff1dc","#f6b24a"],["#f3e9d6","#26304a","#c9402f"],["#1c2748","#f4e6c4","#e6b45a"],["#e07b39","#2a1c18","#fff1dc"],["#2f6a62","#f7eed8","#f0a35a"],["#e9c9c4","#5a2438","#a83a4a"],["#6a4a86","#f7e8f2","#f2b84b"]],g2=()=>Promise.race([Promise.all([document.fonts.load('500 60px "Cormorant Garamond"',"2026"),document.fonts.load('600 60px "DM Sans"',"BOARDING"),document.fonts.load('400 60px "Mochiy Pop One"',Oc.join("")),document.fonts.load('700 60px "Shippori Mincho","Noto Serif TC"',Af.join("")+fo.join("")+en.flatMap(i=>[i.name,...i.songs.map(e=>e[1])]).join("")+kf.flatMap(i=>[i.name,i.title,i.place,...i.songs]).join("")+uo.flat().join("")+Oc.join("")+"\u7C73\u6D25\u7384\u5E2B"+Eo.map(i=>i.place+(i.en??"")).join("")+ia.map(i=>i.name+i.title+i.where).join(""))]),new Promise(i=>setTimeout(i,4e3))]).catch(()=>{});function x2(){let i=document.createElement("canvas");i.width=2048,i.height=256*Kf;let e=i.getContext("2d");e.fillStyle="#26262c",e.fillRect(0,0,2048,i.height),e.textBaseline="alphabetic";let t=(s,r,a,o,l,c=wi)=>{do e.font=`700 ${o}px ${c}`,o--;while(e.measureText(s).width>l&&o>9);e.fillText(s,r,a)};for(let s=0;s<4*Kf;s++){let r=ia[s],[a,o,l]=$0[s*3%7],c=s%6;if(e.save(),e.translate(s%4*512,(s>>2)*256),e.beginPath(),e.rect(0,0,512,256),e.clip(),e.fillStyle=r?a:"#e9dfcc",e.fillRect(0,0,512,256),!r){e.restore();continue}let h=r.date.replaceAll("-","."),u=o;if(c===4||c===5){let d=c===4;if(d)e.fillStyle="#fbf7f1",e.fillRect(0,0,512,256),e.fillStyle="#e48db6",e.fillRect(0,0,512,56);else{let x=e.createLinearGradient(0,0,512,256);x.addColorStop(0,"#eef0b0"),x.addColorStop(.6,"#d3e8bf"),x.addColorStop(1,"#b4dccb"),e.fillStyle=x,e.fillRect(0,0,512,256)}u="#2d2a33",e.fillStyle=d?"#5c1f3d":u,t("LIVE TICKET",24,40,30,300,_o),e.fillStyle=u;let g=$n?["Artist","Show","Venue","Date"]:["\u6F14\u51FA","\u7BC0\u76EE","\u5730\u9EDE","\u65E5\u671F"];[[r.name,100,38],[r.title,138,22],[r.where,174,22],[`${h}  ${r.time}`,216,30]].forEach(([x,p,m],v)=>{e.fillStyle="#7a7480",t(g[v],24,p,16,50,_o),e.fillStyle=u,t(x,78,p,m,296)})}else{if(e.fillStyle=l,e.strokeStyle=l,c===0){for(let d=0;d<9;d++)e.globalAlpha=.9-d*.09,e.fillRect(0,214+d*5,384,2.5);e.globalAlpha=1,e.beginPath(),e.arc(348,34,19,0,7),e.fill()}if(c===1&&(e.fillRect(0,0,384,24),e.fillRect(0,232,384,24)),c===2){e.lineWidth=2.5;for(let d=0;d<7;d++)e.globalAlpha=.75-d*.08,e.beginPath(),e.arc(384,256,40+d*22,Math.PI,1.5*Math.PI),e.stroke();e.globalAlpha=1}if(c===3)for(let d=0;d<24;d++){let g=8+30*Math.abs(Math.sin(d*1.7+s)*Math.cos(d*.53));e.fillRect(24+d*14,246-g,7,g)}e.fillStyle=o,t(r.name,24,88,50,338),t(r.title,25,120,20,338),t(r.where,25,148,20,338),e.font='500 40px "Cormorant Garamond",serif',e.fillText(h,24,196)}e.strokeStyle=e.fillStyle=u,e.globalAlpha=.55,e.lineWidth=2.5,e.setLineDash([7,7]),e.beginPath(),e.moveTo(388,0),e.lineTo(388,256),e.stroke(),e.setLineDash([]),e.globalAlpha=1;let f=26;for(let d=0;f<230;d++){let g=2+(d*7+s*5)%4*1.7;e.fillRect(452,f,38,g),f+=g+2.5+(d*5+s)%3*1.6}e.save(),e.translate(428,232),e.rotate(-Math.PI/2),e.font=`500 22px ${_o}`,e.fillText("ADMIT ONE",0,0),e.restore(),e.fillStyle="rgba(38,38,44,1)";for(let d of[0,256])e.beginPath(),e.arc(388,d,11,0,7),e.fill();e.restore()}let n=new gn(i);return n.colorSpace=Dt,n.flipY=!1,n.anisotropy=8,n}var b2=[["#1b2036",184,8],["#fffaf0",164,20],["#f6f9ff",142,12]];function v2(){let i=document.createElement("canvas");i.width=4096,i.height=876;let e=i.getContext("2d");e.textBaseline="alphabetic",e.textAlign="center",Af.forEach((n,s)=>{let[r,a,o]=b2[s];e.fillStyle=e.strokeStyle=r,e.lineWidth=2.5,e.font=`700 ${a}px ${wi}`,e.letterSpacing=o+"px";let l=Math.max(1,Math.floor(4096/(e.measureText(n).width*1.36)));for(let c=0;c<l;c++){let h=(c+.5)*4096/l,u=s*292+146+a*(n===n.toUpperCase()?.36:.28);e.fillText(n,h,u),e.strokeText(n,h,u)}});let t=new gn(i);return t.colorSpace=Dt,t.flipY=!1,t.anisotropy=8,t.premultiplyAlpha=!0,t}var Vf='"Mochiy Pop One","Hiragino Maru Gothic ProN","Noto Sans TC",sans-serif';function _2(){let i=document.createElement("canvas");i.width=2048,i.height=2304;let e=i.getContext("2d"),[t,n,s,r,a,o]=Oc;e.textAlign="center",e.textBaseline="middle",e.lineJoin="round";let l=(f,d,g,x,p)=>{e.save(),e.translate(f,d),e.beginPath(),e.rect(0,0,g,x),e.clip(),p(g,x,e),e.restore()},c=(f,d,g,x,p,m,v,M=Vf)=>{e.font=`${M===Vf?400:700} ${x}px ${M}`,m&&(e.strokeStyle=m,e.lineWidth=v,e.strokeText(f,d,g)),e.fillStyle=p,e.fillText(f,d,g)},h=(f,d,g,x,p,m,v)=>[...f].forEach((M,y)=>c(M,d,g+y*x,p,m,null,0,v));l(0,0,512,342,(f,d)=>{e.fillStyle="#9b2a78",e.fillRect(0,0,f,d),e.fillStyle="#fbf7f2",e.beginPath(),e.ellipse(f/2,d/2,f*.455,d*.435,0,0,7),e.fill(),e.save(),e.clip(),e.fillStyle="#9b2a78",e.fillRect(0,d*.56,f,d),e.restore(),c(t,f/2,d*.42,104,"#ef8a2c","#7a2f10",13),c(n,f/2,d*.665,29,"#fbe9f3"),c(s,f/2,d*.785,29,"#fbe9f3")}),l(512,0,266,512,(f,d)=>{e.fillStyle="#fbf8f3",e.fillRect(0,0,f,d),e.strokeStyle="#c42a2a",e.lineWidth=6;for(let g of[10,f-46])for(let x=12;x<d-30;x+=40)e.beginPath(),e.moveTo(g,x+32),e.lineTo(g,x),e.lineTo(g+34,x),e.lineTo(g+34,x+25),e.lineTo(g+13,x+25),e.lineTo(g+13,x+13),e.lineTo(g+23,x+13),e.stroke();h(r,f/2,76,118,104,"#c42a2a",wi)}),l(1024,0,266,512,(f,d)=>{e.fillStyle="#cf2a26",e.fillRect(0,0,f,d),e.strokeStyle="#f3b9a9",e.lineWidth=5,e.strokeRect(12,12,f-24,d-24),h(a,f/2,112,146,132,"#fdeee4",Vf)}),l(778,0,246,512,(f,d)=>{let g=e.createLinearGradient(0,0,f,0);g.addColorStop(0,"#1f7a38"),g.addColorStop(.5,"#2f9a4a"),g.addColorStop(1,"#1f7a38"),e.fillStyle=g,e.fillRect(0,0,f,d)}),l(1290,0,246,512,()=>{e.scale(246/300,512/403);let f=e.createRadialGradient(150,172,20,150,200,250);f.addColorStop(0,"#63c25f"),f.addColorStop(.55,"#2f9f4b"),f.addColorStop(1,"#1b7a3a"),e.fillStyle=f,e.fillRect(0,0,300,403),e.fillStyle="rgba(255,250,214,.17)";for(let d=0;d<18;d+=2)e.beginPath(),e.moveTo(150,168),e.arc(150,168,330,d*Math.PI/9,(d+1)*Math.PI/9),e.fill();e.fillStyle="#fbf3dc",e.beginPath();for(let d=0;d<=96;d++){let g=d/96*Math.PI*2,x=1+.035*Math.cos(g*12);e.lineTo(150+118*x*Math.cos(g),160+84*x*Math.sin(g))}e.fill(),e.strokeStyle="#e4b93f",e.lineWidth=5,e.stroke(),c(fo[0],150,152,98,"#1a6a34","#1a6a34",1.5,wi),e.fillStyle="#d2482f",e.beginPath(),e.roundRect(72,214,156,38,19),e.fill(),c(fo[1],150,234,27,"#fff6e2",null,0,wi);for(let[d,g,x]of[[58,310,.4],[104,326,2.2],[156,308,1.1],[212,328,-.5],[250,304,2.7],[88,284,3.4],[200,282,.2]])for(let[p,m,v]of[[27,"#b9761f",1.5],[22,"#f0b83f",0],[8,"#fbe08a",-4]])e.strokeStyle=m,e.lineWidth=p,e.lineCap="round",e.beginPath(),e.arc(d,g+v,17,x,x+2.5),e.stroke();c(fo[2],150,366,21,"#fdf6dd",null,0,wi);for(let d of[0,383]){e.fillStyle="#166430",e.fillRect(0,d,300,20),e.strokeStyle="rgba(255,255,255,.26)",e.lineWidth=2;for(let g=4;g<300;g+=7)e.beginPath(),e.moveTo(g,d),e.lineTo(g,d+20),e.stroke()}}),l(1536,0,512,512,(f,d)=>{e.fillStyle="#fdfdfb",e.fillRect(0,0,f,d),e.strokeStyle="#2b2a30",e.fillStyle="#2b2a30",e.lineWidth=11,e.lineCap="round",e.beginPath();for(let g=0;g<=90;g++){let x=g/90*Math.PI*2,p=(.86+.13*Math.abs(Math.cos(x*2.5-.3)))*.88;e.lineTo(f/2+p*f/2*Math.cos(x),d/2+p*d/2*Math.sin(x))}e.stroke();for(let g of[-58,58])e.beginPath(),e.ellipse(f/2+g,d*.45,13,19,0,0,7),e.fill();e.beginPath(),e.arc(f/2,d*.47,58,.35,Math.PI-.35),e.stroke(),e.fillStyle="#f4b6bd";for(let g of[-112,112])e.beginPath(),e.ellipse(f/2+g,d*.55,30,19,0,0,7),e.fill()}),l(0,512,512,512,(f,d)=>{let g=e.createLinearGradient(0,0,0,d);g.addColorStop(0,"#f3c14b"),g.addColorStop(.55,"#dd5a35"),g.addColorStop(1,"#7d1f2e"),e.fillStyle=g,e.fillRect(0,0,f,d),e.fillStyle="#fbe7b4",e.beginPath(),e.arc(340,170,74,0,7),e.fill(),e.fillStyle="#3a1830",[[0,120,210],[96,86,280],[170,70,190],[232,110,320],[330,74,240],[396,120,170]].forEach(([x,p,m])=>e.fillRect(x,d-m,p,m)),e.fillStyle="#f6c85a";for(let x=0;x<34;x++)e.fillRect(16+x*53%470,d-30-x*37%200,12,17);e.fillStyle="rgba(255,255,255,.16)",e.beginPath(),e.moveTo(0,0),e.lineTo(200,0),e.lineTo(0,260),e.fill()}),l(512,512,512,512,(f,d)=>{let g=e.createLinearGradient(0,0,0,d);g.addColorStop(0,"#a9d3e6"),g.addColorStop(.5,"#4c8fbf"),g.addColorStop(1,"#123a6b"),e.fillStyle=g,e.fillRect(0,0,f,d),e.strokeStyle="rgba(235,247,252,.65)",e.lineWidth=7;for(let x=0;x<6;x++){e.beginPath();for(let p=-20;p<f+20;p+=12)e.lineTo(p,300+x*36+9*Math.sin(p*.03+x*1.7));e.stroke()}e.fillStyle="#fdfaf0",e.beginPath(),e.moveTo(120,190),e.lineTo(390,96),e.lineTo(262,262),e.lineTo(226,206),e.fill(),e.fillStyle="#cfd9df",e.beginPath(),e.moveTo(226,206),e.lineTo(390,96),e.lineTo(240,250),e.fill(),e.fillStyle="rgba(255,255,255,.14)",e.beginPath(),e.moveTo(0,0),e.lineTo(200,0),e.lineTo(0,260),e.fill()}),l(1024,512,338,512,(f,d)=>{e.fillStyle="#d2ad66",e.fillRect(0,0,f,d),e.strokeStyle="#eed9a4",e.lineWidth=4;for(let g=0;g<9;g++)for(let x=0;x<6;x++)for(let p of[30,19,8])e.beginPath(),e.arc(x*66+g%2*33,g*62+30,p,Math.PI,0),e.stroke();e.fillStyle="#fbf3df",e.fillRect(f/2-56,120,112,300),e.strokeStyle="#a8323a",e.lineWidth=6,e.strokeRect(f/2-47,129,94,282),h(o,f/2,205,128,92,"#a8323a",wi)}),l(0,1024,2048,128,(f,d)=>{e.fillStyle="#17171d",e.fillRect(0,0,f,d);let g=e.createLinearGradient(800,0,870,0);g.addColorStop(0,"#17171d"),g.addColorStop(1,"#2b2f9c"),e.fillStyle=g,e.fillRect(800,0,f,d),e.globalAlpha=.12,e.fillStyle="#fff";for(let p=0;p<f;p+=8)e.fillRect(p,0,2.5,d);e.globalAlpha=1,e.textAlign="left";let x=(p,m,v,M,y=6)=>{e.letterSpacing=y+"px",e.font=`700 ${M}px ${wi}`,e.fillStyle="#e9ebf5",e.fillText(p,m,v)};x("WORLD TOUR / GHOST",110,66,58),x("2026 DEC.26\u201327",1330,42,36,2),x("TAIPEI DOME",1330,90,36,2),x("DAY 1",1760,66,64),e.letterSpacing="0px",e.textAlign="center",[..."\u7C73\u6D25\u7384\u5E2B"].forEach((p,m)=>{e.save(),e.translate(950+m*96,64),e.rotate(-Math.PI/2),e.font=`700 78px ${wi}`,e.fillText(p,0,0),e.restore()})}),y2(l),E2(l,c,h),M2(l);let u=new gn(i);return u.colorSpace=Dt,u.flipY=!1,u.anisotropy=8,u}function y2(i){let e=7,t=()=>(e=e*16807%2147483647)/2147483647;i(0,1152,1400,384,(n,s,r)=>{r.fillStyle="#0d1536",r.fillRect(0,0,n,s);let a=20,o=1392/a;for(let c=0;c<a;c++){let h=4+c*o,u=r.createLinearGradient(h,0,h+o,0),f=.85+.3*t();u.addColorStop(0,"#050918"),u.addColorStop(.18,"#101b45"),u.addColorStop(.5,`rgb(${32*f|0},${47*f|0},${98*f|0})`),u.addColorStop(.82,"#101b45"),u.addColorStop(1,"#050918"),r.fillStyle=u,r.fillRect(h,0,o+1,s);for(let d=34;d<s;d+=5)for(let g of[-1,1]){if(t()<.2)continue;let x=o*(.12+.24*t()),p=d+t()*5;r.strokeStyle=`rgba(${150+40*t()|0},${168+40*t()|0},${214+30*t()|0},${.1+.26*t()})`,r.lineWidth=.8+1.1*t(),r.beginPath(),r.moveTo(h+o/2+g*t()*3,p),r.quadraticCurveTo(h+o/2+g*x*.6,p-3,h+o/2+g*x,p-9-7*t()),r.stroke()}}for(let c=0;c<n;c+=3){let h=15+9*t()+7*Math.sin(c*.021)+(t()<.08?22*t():0),u=r.createLinearGradient(0,0,0,h+16);u.addColorStop(0,"#b87d42"),u.addColorStop(.45,"#8a5128"),u.addColorStop(.75,"rgba(66,36,26,.8)"),u.addColorStop(1,"rgba(20,20,50,0)"),r.fillStyle=u,r.fillRect(c,0,3.6,h+16)}let l=r.createLinearGradient(0,s-40,0,s);l.addColorStop(0,"rgba(4,6,18,0)"),l.addColorStop(1,"rgba(4,6,18,.75)"),r.fillStyle=l,r.fillRect(0,s-40,n,40)}),i(1400,1152,648,384,(n,s,r)=>{r.fillStyle="#efe9dc",r.fillRect(0,0,n,s);for(let a=0;a<620;a++){let o=40+t()**1.5*260;r.strokeStyle=t()<.7?`rgba(120,130,150,${.16+.4*t()})`:`rgba(168,110,58,${.14+.3*t()})`,r.lineWidth=.8+1.6*t(),r.beginPath();let l=t()*n;r.moveTo(l,o),r.lineTo(l+t()-.5,o+8+34*t()),r.stroke()}for(let a=0;a<n;a+=2){let o=22+30*t()+9*Math.sin(a*.04),l=r.createLinearGradient(0,0,0,o+20);l.addColorStop(0,"#a8682f"),l.addColorStop(.5,"rgba(166,98,44,.85)"),l.addColorStop(1,"rgba(214,170,116,0)"),r.fillStyle=l,r.fillRect(a,0,2.6,o+20)}})}function M2(i){let e=11,t=()=>(e=e*16807%2147483647)/2147483647,n="rgba(44,58,104,.80)",s=(r,a,o,l)=>{for(r.strokeStyle=n,r.lineCap=r.lineJoin="round";l>10;){let c=Math.min(l,14+34*t());r.lineWidth=1.5+.7*t(),r.beginPath(),r.moveTo(a,o);for(let h=0;h<c;h+=4.4){let u=t()<.16?10:t()<.1?-5:4.6;r.quadraticCurveTo(a+h+1,o-u*(.7+.5*t()),a+h+4.4,o-t()*1.2)}r.stroke(),a+=c+8,l-=c+8}};for(let r of[0,1])i(1365+r*343,512,341,512,(a,o,l)=>{l.fillStyle="#f2e8d4",l.fillRect(0,0,a,o);let c=l.createLinearGradient(r?0:a,0,r?90:a-90,0);c.addColorStop(0,"rgba(120,86,50,.38)"),c.addColorStop(1,"rgba(120,86,50,0)"),l.fillStyle=c,l.fillRect(0,0,a,o),l.strokeStyle="rgba(120,140,170,.22)",l.lineWidth=1;for(let h=66;h<o-20;h+=27)l.beginPath(),l.moveTo(20,h),l.lineTo(a-20,h),l.stroke();if(r){l.save(),l.translate(40,40),l.strokeStyle="rgba(60,52,60,.75)",l.lineWidth=2,l.lineJoin="round",l.strokeRect(0,0,262,170),l.fillStyle="rgba(120,160,190,.30)",l.fillRect(1,104,260,65),l.fillStyle="rgba(214,170,90,.55)",l.beginPath(),l.arc(206,40,15,0,7),l.fill(),l.beginPath(),l.moveTo(1,104),l.lineTo(58,52),l.lineTo(98,86),l.lineTo(150,44),l.lineTo(261,104),l.stroke(),l.fillStyle="#f2e8d4",l.beginPath(),l.moveTo(96,112),l.lineTo(96,84),l.lineTo(122,62),l.lineTo(148,84),l.lineTo(148,112),l.closePath(),l.fill(),l.stroke(),l.fillStyle="rgba(224,160,70,.8)",l.fillRect(115,88,14,24),l.strokeRect(115,88,14,24);for(let h=0;h<7;h++)l.beginPath(),l.moveTo(20+34*h,126+h%3*12),l.lineTo(44+34*h,126+h%3*12),l.stroke();l.restore(),l.fillStyle="rgba(214,140,140,.62)",l.save(),l.translate(44,40),l.rotate(-.7),l.fillRect(-28,-9,56,17),l.restore(),l.save(),l.translate(300,40),l.rotate(.7),l.fillRect(-28,-9,56,17),l.restore();for(let h=255,u=0;h<o-60;h+=27,u++)s(l,34,h,u%4===3?100:240+34*t())}else{s(l,30,50,90);for(let h=92,u=0;h<o-40;h+=27,u++)u!==6&&u!==12&&s(l,30,h,u%5===4?120:250+30*t())}})}var Eo=[...$m].sort((i,e)=>e.from.localeCompare(i.from)),Q0=(()=>{let i=Eo.slice(0,5).reverse(),e=5-i.length;return[...Array(e>>1).fill(null),...i,...Array(e-(e>>1)).fill(null)]})(),qc={temple:["#a8322c","#f3e3c3","#d9a441"],city:["#1d2f5c","#dfe8f0","#e98a5a"],sea:["#0f7f8c","#dff1ec","#f0785a"],hill:["#3f6a4a","#ece7d2","#e0a03a"]},S2=i=>Math.round((Date.parse(i.to)-Date.parse(i.from))/864e5)+1,Xc=i=>i.slice(5).replace("-",".");function T2(i,e,t,n,s){i.fillStyle=s,i.beginPath(),i.arc(e,t-9*n,5*n,0,7),i.fill(),i.beginPath(),i.moveTo(e-8.5*n,t+13*n),i.lineTo(e-8.5*n,t+5*n),i.quadraticCurveTo(e-8.5*n,t-2*n,e,t-2*n),i.quadraticCurveTo(e+8.5*n,t-2*n,e+8.5*n,t+5*n),i.lineTo(e+8.5*n,t+13*n),i.fill()}function w2(i,e,t,n){let s=n*.12;i.beginPath(),i.moveTo(e,t-n),i.quadraticCurveTo(e+s,t-s,e+n,t),i.quadraticCurveTo(e+s,t+s,e,t+n),i.quadraticCurveTo(e-s,t+s,e-n,t),i.quadraticCurveTo(e-s,t-s,e,t-n),i.closePath();let r=i.createLinearGradient(e-n,t-n,e+n,t+n);r.addColorStop(0,"#ffffff"),r.addColorStop(.4,"#aeb7c4"),r.addColorStop(.6,"#eef2f6"),r.addColorStop(1,"#8d97a6"),i.fillStyle=r,i.fill(),i.strokeStyle="#7d8796",i.lineWidth=n*.05,i.stroke()}function E2(i,e){Q0.forEach((t,n)=>i(n*409,1536,408,768,(s,r,a)=>{let[o,l,c]=qc[t?.art]??(t?qc.hill:[["#6a7fa8","#eef0ea","#d9b46a"],["#8a5a6a","#f4ebe4","#d9b46a"]][n?1:0]),h=t?t.art??"hill":"plane";a.fillStyle=l,a.fillRect(0,0,s,r),a.fillStyle=o,a.fillRect(0,0,s,118),a.textAlign="left",a.fillStyle="#fffaf0",a.font=`600 31px ${_o}`,a.letterSpacing="3px",a.fillText("BOARDING PASS",24,94),a.letterSpacing="0px",a.save(),a.translate(s-40,84),a.rotate(-.6),a.beginPath(),a.moveTo(22,0),a.quadraticCurveTo(18,-5,8,-5),a.lineTo(-4,-22),a.lineTo(-10,-22),a.lineTo(-4,-5),a.lineTo(-15,-4),a.lineTo(-20,-11),a.lineTo(-24,-11),a.lineTo(-21,0),a.lineTo(-24,11),a.lineTo(-20,11),a.lineTo(-15,4),a.lineTo(-4,5),a.lineTo(-10,22),a.lineTo(-4,22),a.lineTo(8,5),a.quadraticCurveTo(18,5,22,0),a.fill(),a.restore(),a.save(),a.beginPath(),a.rect(24,142,s-48,210),a.clip();let u=a.createLinearGradient(0,142,0,352);if(u.addColorStop(0,o),u.addColorStop(1,c),a.globalAlpha=.9,a.fillStyle=u,a.fillRect(0,116,s,236),a.globalAlpha=1,a.fillStyle="#fff3d2",a.beginPath(),a.arc(h==="sea"?284:118,208,36,0,7),a.fill(),a.fillStyle="rgba(20,18,40,.80)",h==="temple"){for(let d=0;d<4;d++){let g=78-d*13,x=330-d*46;a.fillRect(262-g*.5,x-26,g,40),a.beginPath(),a.moveTo(262-g,x-20),a.quadraticCurveTo(262-g*.5,x-30,262-g*.4,x-46),a.lineTo(262+g*.4,x-46),a.quadraticCurveTo(262+g*.5,x-30,262+g,x-20),a.fill()}a.fillRect(262-2.5,116,5,40),a.beginPath(),a.moveTo(0,352),a.quadraticCurveTo(90,300,220,336),a.lineTo(s,326),a.lineTo(s,352),a.fill()}if(h==="city"&&[[24,62,88],[84,44,132],[126,60,70],[184,34,168],[216,58,104],[272,46,146],[316,70,86]].forEach(([f,d,g],x)=>{a.fillStyle=x%2?"rgba(20,18,40,.86)":"rgba(20,18,40,.66)",a.fillRect(f,352-g,d,g),a.fillStyle="#ffd98a";for(let p=352-g+12;p<344;p+=17)for(let m=f+8;m<f+d-8;m+=14)(m*7+p*3+x)%5<2&&a.fillRect(m,p,6,8)}),h==="sea")for(let f=0;f<6;f++){a.fillStyle=f%2?"#f4fbf6":o,a.beginPath(),a.moveTo(0,262+f*17);for(let d=0;d<=s+40;d+=40)a.quadraticCurveTo(d+10+f%2*12,250+f*17,d+40,262+f*17);a.lineTo(s,360),a.lineTo(0,360),a.fill()}if((h==="hill"||h==="plane")&&(a.beginPath(),a.moveTo(0,340),a.lineTo(120,262),a.lineTo(196,316),a.lineTo(292,238),a.lineTo(s,330),a.lineTo(s,360),a.lineTo(0,360),a.fill(),a.strokeStyle="#fffaf0",a.lineWidth=4,a.setLineDash([10,10]),a.beginPath(),a.moveTo(40,316),a.quadraticCurveTo(180,120,372,168),a.stroke(),a.setLineDash([])),a.restore(),a.textAlign="center",t){let f=$n?t.en??t.place:t.place,d=88;do a.font=`700 ${d}px ${wi}`,d-=3;while(a.measureText(f).width>s-50);a.fillStyle=o,a.fillText(f,s/2,418),a.font='600 46px "Cormorant Garamond",serif',a.fillText(t.from.slice(0,4),s/2,486),a.font=`600 37px ${_o}`,a.fillText(`${Xc(t.from)} \u2013 ${Xc(t.to)}`,s/2,536)}else{a.fillStyle=o,a.font='italic 500 54px "Cormorant Garamond",serif',a.fillText("bon voyage",s/2,430),a.fillStyle=c;for(let f=0;f<3;f++)a.fillRect(70,486+f*26,s-140-f*60,5)}a.strokeStyle=o,a.globalAlpha=.55,a.lineWidth=3.5,a.setLineDash([9,9]),a.beginPath(),a.moveTo(0,590),a.lineTo(s,590),a.stroke(),a.setLineDash([]),a.globalAlpha=1,a.fillStyle="#4a4238";for(let f of[0,s])a.beginPath(),a.arc(f,590,13,0,7),a.fill();a.fillStyle=o;for(let f=32,d=0;f<236;d++){let g=2+(d*7+n*5)%4*2;a.fillRect(f,634,g,86),f+=g+3+(d*5+n)%3*2}t?.solo&&T2(a,s-58,688,1.9,o),t?.star&&w2(a,s-118,682,36)}))}var U0=(i,e)=>{let t="http://www.w3.org/2000/svg",n=document.createElementNS(t,"svg"),s=(a,o)=>{let l=document.createElementNS(t,a);for(let c in o)l.setAttribute(c,o[c]);return n.append(l),l};n.setAttribute("viewBox","0 0 20 20"),n.setAttribute("role","img"),n.setAttribute("aria-label",e),n.classList.add(i);let r=document.createElementNS(t,"title");if(r.textContent=e,n.append(r),i==="solo")s("circle",{cx:10,cy:5.6,r:3.1}),s("path",{d:"M4.4 17.5v-3.2a5.6 5.2 0 0 1 11.2 0v3.2z"});else{let a=s("linearGradient",{id:"silver",x1:0,y1:0,x2:1,y2:1});for(let[o,l]of[[0,"#f8fafc"],[.42,"#a3adbb"],[.6,"#e6ebf0"],[1,"#7f8a99"]]){let c=document.createElementNS(t,"stop");c.setAttribute("offset",o),c.setAttribute("stop-color",l),a.append(c)}s("path",{d:"M10 0Q11.1 8.9 20 10Q11.1 11.1 10 20Q8.9 11.1 0 10Q8.9 8.9 10 0Z",fill:"url(#silver)",stroke:"#7f8a99","stroke-width":.5})}return n};function A2(){let i=Me("#triplist"),e=(s,r,a)=>{let o=document.createElement(s);return r&&(o.textContent=r),a&&(o.lang=a),o};Me("#tripsum").textContent=ut.trips(Eo.length);let t="",n;Eo.forEach((s,r)=>{let a=s.from.slice(0,4);a!==t&&(t=a,i.append(e("h3",a),n=e("ol")));let o=e("li"),l=e("div"),c=e("b",$n?s.en??s.place:s.place,$n?"":s.lang),h=e("time",`${Xc(s.from)}\u2013${Xc(s.to)}`);h.dateTime=s.from,o.id="trip"+r,o.tabIndex=-1,o.style.setProperty("--ink",(qc[s.art]??qc.hill)[0]),s.solo&&c.append(U0("solo",ut.solo)),s.star&&c.append(U0("star",ut.star)),l.append(c,e("span",ut.days(S2(s)))),s.note&&l.append(e("p",s.note)),o.append(h,l),n.append(o)})}function R2(i,e){hn.setFromCamera(new Re(i/innerWidth*2-1,1-e/innerHeight*2),Ge);let t=hn.intersectObject(Ee.chm,!0)[0];return t?.uv&&t.uv.y>1536/2304?Eo.indexOf(Q0[Math.min(4,Math.floor(t.uv.x*2048/409))]):-1}function C2(){let i=new gn(h0());return i.colorSpace=Dt,i.flipY=!1,i.anisotropy=8,i}function P2(i,e){hn.setFromCamera(new Re(i/innerWidth*2-1,1-e/innerHeight*2),Ge);let t=hn.intersectObject(Ee.twl,!0)[0];if(!t?.uv)return-1;let n=t.uv.y*2500;return n<2400?Math.floor(n/400)*2+Math.floor(t.uv.x*2):Math.min(11,Math.floor(t.uv.x*12))}var I2=()=>new nt({side:xt,uniforms:{env:Ft.env,t:{value:v2()}},vertexShader:"attribute vec4 color;varying vec2 u;varying vec3 c,n,w;void main(){u=uv;c=color.rgb;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D t;varying vec2 u;varying vec3 c,n,w;${$i}
    void main(){vec3 V=normalize(cameraPosition-w),N=normalize(n);if(dot(N,V)<0.)N=-N;float r=floor(clamp(u.y,0.,.999)*3.),e=smoothstep(.0,.016,min(fract(u.y*3.),1.-fract(u.y*3.)));
      vec3 b=r<.5?vec3(.86,.89,.95):r<1.5?vec3(1.,.36,.06):vec3(.07,.26,.95),l=clamp(c,0.,1.)*2.,m=mirrorAt(w,reflect(-V,N),.8);float s=dot(m,vec3(.3,.55,.15));
      vec3 f=b*(l*.34+mix(vec3(s),m,.35)*2.7)+pow(max(s,0.),1.5)*.35*b;vec4 k=texture2D(t,u);
      f=mix(f,vec3(0.),k.a)+pow(max(k.rgb,vec3(0.)),vec3(2.2))*(max(l,vec3(.42))*.95+s*.4);gl_FragColor=vec4(pow(min(f*(.75+.25*e),vec3(1.)),vec3(1./2.2)),1.);}`});function L2(){let i=Me("#showlist"),e=new Map,t=(n,s,r)=>{let a=document.createElement(n);return s&&(a.textContent=s),r&&(a.lang=r),a};for(let n of ia){let s=n.date.slice(0,4);e.set(s,[...e.get(s)??[],n])}Me("#showsum").textContent=ut.sum(ia.length);for(let[n,s]of e){let r=t("h3",n),a=t("ol");for(let o of s){let l=ia.indexOf(o),c=t("li"),h=t("time",o.date.slice(5).replace("-",".")),u=t("div");c.id="show"+l,c.tabIndex=-1,c.style.setProperty("--ink",$0[l*3%7][0]),h.dateTime=`${o.date}T${o.time}+08:00`,h.append(t("small",ut.when(o.day,o.time))),u.append(t("b",o.title),t("span",o.name,o.lang),t("span",o.where)),o.note&&u.append(t("p",o.note)),c.append(h,u),a.append(c)}i.append(r,a)}}var Ao=R0({en:$n,say:ut,changed(i){if(!Hn)return;let[e,t]=i.at??[],n=i.at?e+"/"+t:"";Hn.key!==n&&(Hn.key=n,Hn.label(en[e],en[e]?.songs[t][1])),Hn.playing=!!i.at,Hn.on=i.on,pt()}}),Wf=null;async function D2(){let i=Me("#tune");Wf||(Wf=b0(tn,ed),m0(Me("#wash"),Me("#inked"))),ze=!0;let e=Wf(Ai);await(es?e:new Promise(t=>setTimeout(t,2050))),ze=!1,i.hidden=!1,Me("#listen").focus({preventScroll:!0})}Me("#listen").onclick=()=>{let i=en.findIndex(e=>e.id==="yonezu");Ao.play(i,en[i].songs.findIndex(e=>e[1]==="JANE DOE")),Ao.shrink()};setInterval(()=>{let i=Ao.s;Hn&&i.d>0&&(Hn.part=at(i.t/i.d,0,1))},1e3);var Io=Me("#card p"),N2=Io.textContent,F2=0;function O2(i,e){hn.setFromCamera(new Re(i/innerWidth*2-1,1-e/innerHeight*2),Ge);let t=Vc.at(hn);return t<0?!1:(Vc.flip(t),!0)}function U2(i){if(i<0)return!1;let e=ia.find(s=>s.date===uo[i][0]);if(!e)return!1;let t=document.createElement("b"),n=document.createElement("span");return t.textContent=e.title,n.textContent=`${e.date.replaceAll("-",".")}\u3000${e.where}`,e.lang&&(t.lang=e.lang),Io.replaceChildren(t,n),!0}function k0(i,e){document.querySelector(`#${i}list .on`)?.classList.remove("on");let t=document.getElementById(i+e);return t?(t.classList.add("on"),t.scrollIntoView({block:"center",behavior:es?"auto":"smooth"}),!0):!1}function k2(i,e){hn.setFromCamera(new Re(i/innerWidth*2-1,1-e/innerHeight*2),Ge);let t=hn.intersectObject(Ee.tix,!0)[0];return t?.uv?Math.floor(t.uv.y*Kf)*4+Math.floor(t.uv.x*4):-1}var ca=[],hn=new Ka,yo=Zi(tn,Ne(0,0,0),1,16768924,0);yo.material.depthTest=!1;yo.renderOrder=9;function B2(){for(let[i,e,t,n,s,r,a]of qy){let l=new Qt().setFromPoints([Ne(e-.012,t-.012,n-.012),Ne(s+.012,r+.012,a+.012)]),c=l.getCenter(new I),h=l.getSize(new I),u=s<-1.45?[1,0]:e>1.38?[-1,0]:null,f=Math.max(h.x,h.y,h.z),d={name:i,box:l,c,size:f,wall:u,vol:h.x*h.y*h.z,rack:i.startsWith("\u66F8\u67B6")||i==="\u5531\u7247\u6AC3\u65C1\u7684\u9ED1\u81A0"};if(ca.push(d),i.startsWith("\u66F8\u67B6"))continue;let g=document.createElement("button");g.textContent=$n?c0[i]??i:i,g.onfocus=()=>{it.at==="room"&&!ge&&sa(d)},g.onclick=()=>sh(d),Me("#list").append(g)}}function rd(i,e){hn.setFromCamera(new Re(i/innerWidth*2-1,1-e/innerHeight*2),Ge);let t=null,n=1/0,s=new I,r=[];for(let a of ca)hn.ray.intersectBox(a.box,s)&&r.push([s.distanceTo(hn.ray.origin),a]);if(r.sort((a,o)=>a[0]-o[0]),!r.length)return null;for(let[a,o]of r)a<r[0][0]+.32&&(!t||o.vol<t.vol)&&(t=o);return t}var B0=null;function sa(i){i!==B0&&(B0=i,i&&(yo.position.copy(i.c),yo.scale.setScalar(i.size*1.6+.1)),yo.material.opacity=i&&!i.rack?.13:0,It.domElement.style.cursor=i?"pointer":it.at==="room"?"grab":"",pt())}var eg=null,Ti=(i,e)=>(eg=e,nd(i,e));async function sh(i,e){if(ze||it.at!=="room"||ge&&!e)return;if(i.name===sd)return cd();if(i.rack)return rh(aa[0]);ze=!0,sa(null),oa(-1),id(it.u,ir),Me("#guide").hidden=!0;let t=e?{p:Ge.position.clone(),q:Ge.quaternion.clone(),f:Ge.fov,side:ge.side}:null;e&&(ng(),Ie.x=Ie.y=Ie.z=0,Es=0),Me("#tour").hidden=!0;let n=at(i.size*1.62+.3,.46,1.9)*(cn()?1.18:1),s=i.wall?new I(i.wall[0],.08,.34):ir.p.clone().sub(i.c);i.wall||(s.y=Math.max(.18,s.y*.55)),s.normalize();let r=i.c.clone().addScaledVector(s,n);r.x=at(r.x,-1.38,1.3),r.y=at(r.y,.7,2.25),r.z=at(r.z,-4.35,-.3);let a=i.c.clone();if(a.y-=n*.1,ge={p:r,q:Ti(r,a),f:cn()?62:46,t:i},i.name===Hc){let h=cn(),u=h?1.78:1.22;r.set(i.box.max.x+u,i.c.y+.03,i.c.z+.03),ge={p:r,q:Ti(r,new I(i.box.max.x,i.c.y,i.c.z)),f:h?62:46,t:i,side:h?[0,innerHeight*.25]:[Math.min(230,innerWidth*.17),0]}}if(i.name===O0){let h=cn(),u=Ne(.03,h?4.3:4.37,1.115);ge={p:u,q:Ti(u,Ne(-.122,4.91,h?1.02:1.03)),f:h?52:40,t:i,side:[0,innerHeight*(h?.11:.165)]}}if(i.name==="\u5C0F\u82B1\u675F"){let h=cn(),u=Ne(.5,h?2.06:2.17,1);ge={p:u,q:Ti(u,Ne(.57,2.755,.8)),f:h?54:42,t:i,side:[0,innerHeight*.08]}}if(i.name===Gc){let h=cn(),u=i.box.max.x,f=new I(u,i.c.y,i.c.z),d=new I(u+(h?1.62:1.3),i.c.y+.06,i.c.z);ge={p:d,q:Ti(d,f),f:h?58:46,t:i,side:h?[0,innerHeight*.25]:[Math.min(230,innerWidth*.17),0]}}if(Ie.tx=Ie.ty=Ie.tz=0,i.name===vo){let h=cn(),u=h?Ne(.86,2.88,1.36):Ne(.9,2.94,1.2);ge={p:u,q:Ti(u,Ne(1.38,3.1,h?.73:.75)),f:h?54:44,t:i,side:h?[0,innerHeight*.29]:[Math.min(230,innerWidth*.17),0]}}if(i.name===Xf){let h=cn(),u=Ne(h?1.1:.52,1.42,h?1.02:.98);ge={p:u,q:Ti(u,Ne(-1.4,1.42,h?.5:.53)),f:h?64:47,t:i,side:[0,innerHeight*(h?.06:.07)]}}if(i.name==="\u96FB\u8166\u4E3B\u6A5F"||i.name==="\u7DA0\u8272\u96F6\u98DF\u5305"){let h=cn(),u=i.name==="\u96FB\u8166\u4E3B\u6A5F",f=u?Ne(.98,h?3.42:3.56,.62):Ne(1.05,h?3.94:4.02,.6);ge={p:f,q:Ti(f,Ne(1.185,4.62,u?.25:.465)),f:h?58:44,t:i,side:[0,innerHeight*(h?.09:.06)]}}if(i.name===jf){let h=cn(),u=h?Ne(.6,3.86,1.24):Ne(.655,4.05,1.13);ge={p:u,q:Ti(u,Ne(.715,4.655,h?.93:.945)),f:h?56:44,t:i,side:[0,innerHeight*(h?.1:.05)]}}let o=z2[i.name];if(o){let h=cn(),[u,f,d]=o(h);ge={p:u,q:Ti(u,f),f:d,t:i,side:[0,innerHeight*(h?.09:.06)]}}if(ge.a=eg,ge.from=t,await Ai(e?1050:1150,h=>{Es=oi(h)}),ge.from=null,ze=!1,Me("#tour").hidden=!1,document.querySelector("#tour").classList.toggle("side",[Hc,Gc,vo].includes(i.name)),i.name===vo)return Ao.enter();if(i.name===O0)return D2();if(i.name==="\u671B\u9060\u93E1")return V2();let l=Me(i.name===Hc?"#shows":i.name===Gc?"#trips":"#card"),c=ad[i.name];Me("#links").hidden=i.name!=="\u96FB\u8166",Io.textContent=i.name===Xf?ut.towel:i.name===jf?ut.tree:i.name==="\u96FB\u8166"?ut.links:c?ut.play[c[0]]:i.name==="\u65E5\u8A18\u672C"?N2:F2++<2?ut.around:"",c?.[1]&&tg(i),l.hidden=!1,l.querySelector("button").focus({preventScroll:!0})}var z2={\u6905\u5B50:i=>[Ne(i?-.12:-.02,i?2.95:3.1,1.12),Ne(.62,4.16,.56),i?60:44],\u7CBE\u88DD\u66F8:i=>[Ne(.16,i?3.98:4.04,1.12),Ne(.4,4.52,.79),i?54:40],\u6C99\u6F0F:i=>[Ne(.14,i?4.06:4.12,1),Ne(.31,4.63,.83),i?50:38],\u71ED\u53F0:i=>[Ne(i?.02:.06,i?4.3:4.38,1.03),Ne(-.35,4.93,i?1.05:1.03),i?52:40],\u6E3E\u5929\u5100:i=>[Ne(1.26,i?4.24:4.32,1.76),Ne(1.545,4.89,1.715),i?44:34],\u73BB\u7483\u7F69\u6708\u4EAE:i=>[Ne(1.05,i?4.1:4.2,1.78),Ne(1.39,4.89,1.745),i?48:36],\u99AC\u514B\u676F:i=>[Ne(i?.5:.44,i?2.14:2.22,.96),Ne(.755,2.68,.655),i?50:36],\u881F\u71ED:i=>[Ne(i?.62:.66,i?2.18:2.26,.92),Ne(.345,2.71,.67),i?48:34],\u65E5\u8A18\u672C:i=>[Ne(.46,i?1.72:1.84,i?1.48:1.34),Ne(.53,2.45,.62),i?60:44],\u5C0F\u9CE5:i=>[Ne(i?.72:.66,i?2.86:2.84,1.16),Ne(1.38,3.5,i?.88:.84),i?54:40]},ad={\u5C0F\u9CE5:["bird",1,()=>Ot.act.bird()],\u5C0F\u5154\u5B50:["rabbit",1,()=>Ot.act.rabbit()],\u5C0F\u9054\u6469:["daruma",1,()=>Ot.act.daruma()],\u5C0F\u6728\u5076:["kokeshi",1,()=>Ot.act.kokeshi()],\u6E3E\u5929\u5100:["ring",1,()=>Ot.act.ring()],\u6C99\u6F0F:["sand",1,()=>Ot.act.sand()],\u639B\u6BEF:["tapestry",1,()=>Ot.act.tapestry()],\u6708\u76F8\u9418:["clock",1,()=>ut.clock(new Date)],\u881F\u71ED:["flame",0,()=>ut.flame(Ot.act.flame(0))],\u71ED\u53F0:["flame",0,()=>ut.flame(Ot.act.flame(1))],\u58C1\u71C8:["flame",0,()=>ut.flame(Ot.act.flame(2))],\u5F69\u8272\u73BB\u7483\u6AAF\u71C8:["desk",0,()=>ut.desk(Ot.act.desk())],\u99AC\u8CFD\u514B\u71C8:["lamp",0,()=>ut.lampNow(Ot.act.lamp())],...Object.fromEntries(["\u8568\u985E","\u5782\u4E0B\u4F86\u7684\u76C6\u683D","\u9E7F\u89D2\u8568","\u5C0F\u9E7F\u89D2\u8568","\u9738\u738B\u9CF3\u68A8","\u6F02\u6D41\u6728\u8207\u7A7A\u6C23\u9CF3\u68A8","\u9285\u5708\u7A7A\u6C23\u9CF3\u68A8","\u8C9D\u6BBC\u7A7A\u6C23\u9CF3\u68A8","\u5C0F\u82B1\u675F","\u4E7E\u71E5\u82B1"].map(i=>[i,["leaves",1,e=>Ot.act.leaves(e.c)]]))};function tg(i){let e=Ot&&ad[i.name]?.[2](i);if(typeof e=="string"&&(Io.textContent=e,Me("#say").textContent=e),es)for(let t=0;t<90;t++)Ot.step(.06);pt()}function H2(i,e){let t=ge.t;return!ad[t.name]||(hn.setFromCamera(new Re(i/innerWidth*2-1,1-e/innerHeight*2),Ge),!hn.ray.intersectsBox(G2.copy(t.box).expandByScalar(.03)))?!1:(tg(t),!0)}var G2=new Qt,ng=()=>{Ao.leave(),Me("#tune").hidden=Me("#card").hidden=Me("#shows").hidden=Me("#trips").hidden=Me("#bar").hidden=Me("#tour").hidden=!0};function od(i){if(ze||!ge||ge.rack||li.on)return;let e=ca.filter(n=>!n.rack&&n.name!==sd).map(n=>[Math.atan2(n.c.x,-n.c.z-2.6),n]).sort((n,s)=>n[0]-s[0]).map(n=>n[1]),t=e.indexOf(ge.t);sh(e[(t+i+e.length)%e.length],!0)}Me("#back2").onclick=()=>od(-1);Me("#fwd").onclick=()=>od(1);var jc=async i=>{Me("#scope").dataset.k=i,await new Promise(e=>setTimeout(e,es?0:520))};async function V2(){ze=!0;let i=Me("#scope");Me("#tour").hidden=!0,i.dataset.k="wide",i.hidden=!1,i.offsetHeight,await jc("shut"),li.on=!0,Ie.x=Ie.y=Ie.z=Ie.tx=Ie.ty=Ie.tz=0,pt(),await jc("open"),ze=!1,Io.textContent=ut.scope,Me("#links").hidden=!0,Me("#card").hidden=!1,Me("#back").focus({preventScroll:!0})}async function W2(){!li.on||ze||(ze=!0,Me("#card").hidden=!0,await jc("shut"),li.on=!1,Ie.x=Ie.y=Ie.z=Ie.tx=Ie.ty=Ie.tz=0,pt(),await jc("wide"),Me("#scope").hidden=!0,ze=!1)}async function ra(){!ge||ze||(li.on&&await W2(),ze=!0,ng(),Ie.tx=Ie.ty=0,await Ai(950,i=>{Es=1-oi(i)}),ge=null,Es=0,ze=!1,pt())}for(let i of document.querySelectorAll("#back,.shut"))i.onclick=ra;var aa=vn.map((i,e)=>e).filter(i=>vn[i][7]<1).sort((i,e)=>vn[e][8]-vn[i][8]),q2=[...vn.map((i,e)=>e).filter(i=>vn[i][7]>=1).sort((i,e)=>Math.round(vn[e][7]/.36)-Math.round(vn[i][7]/.36)||vn[i][8]-vn[e][8]),...aa],Ro=Me("#bar"),sr=new lt(new Tn(12,12),new mn({color:Qc(461592),transparent:!0,opacity:0,depthWrite:!1}));sr.renderOrder=12;sr.visible=!1;tn.add(sr);var X2=vn.findIndex(i=>i[0]==="lp"),Kc=new Map(kf.map(i=>[X2+i.lp,i])),tr=new Map,Yf=[];function Yc(i){if(!tr.has(i)){if(tr.size>7){let e=[...tr.keys()].find(t=>t!==tt.held?.i);tr.get(e).then(t=>t?.dispose()),tr.delete(e)}tr.set(i,Qy(`${String(i).padStart(2,"0")}.webp`,e=>{e.anisotropy=8}).catch(()=>null))}return tr.get(i)}function ig(i){let[e]=vn[i],[t,n,s]=vn[i].slice(18),r=tt.mat.uniforms.t.value.image,a=e==="lp"?900:e==="cd"?660:690,o=e==="lp"?12:e==="cd"?52:102,l=document.createElement("canvas");l.width=a+o/2,l.height=(e==="m"?1056:a)/2;let c=l.getContext("2d"),h=e==="m",u=([d,g,x,p],m,v)=>c.drawImage(r,d,g,x-d,p-g,m,0,v,l.height);u(h?t:s,0,a/2),u(n,a/2,o/2),u(h?s:t,(a+o)/2,a/2);let f=new gn(l);return f.colorSpace=Dt,f}function j2(){let i=tt.mesh.geometry.attributes.color;for(let t=0;t<i.count;t++){let n=Math.round(i.getW(t)*255),s=(i.getX(t)+i.getY(t)+i.getZ(t))/3;Yf[n]>s||(Yf[n]=s)}let e=document.createElement("button");e.textContent=ut.rack,e.onclick=()=>rh(-1),Me("#list").prepend(e),er.forEach((t,n)=>{let s=document.createElement("button");s.textContent=ut.lamp(t.name),s.onclick=()=>Vc.flip(n),Me("#list").append(s)})}function Jc(i,e){if(!tt.mesh)return-1;hn.setFromCamera(new Re(i/innerWidth*2-1,1-e/innerHeight*2),Ge);let t=hn.intersectObject(Ee.bks,!0).find(n=>Math.round(tt.mesh.geometry.attributes.color.getW(n.face.a)*255)!==tt.mat.uniforms.gone.value);return t?Math.round(tt.mesh.geometry.attributes.color.getW(t.face.a)*255):-1}function oa(i){!tt.mat||tt.mat.uniforms.hot.value===i||(tt.mat.uniforms.hot.value=i,i>=0?(Yc(i),It.domElement.style.cursor="pointer"):ge?.rack&&(It.domElement.style.cursor="grab"),pt())}var ld=()=>cn()?{x:[-4.02,-2.42],y:[1.58,2.28]}:{x:[-3.72,-2.72],y:[1.66,2.2]};function Zc(i,e){let t=ld();!ge?.rack||ge.fixed||(nn.tx=at(nn.tx+i,t.x[0]-ge.p.z,t.x[1]-ge.p.z),nn.ty=at(nn.ty+e,t.y[0]-ge.p.y,t.y[1]-ge.p.y),pt())}function K2(i,e){if(tt.held)return sn.tx=bn.sx+i*.0085,sn.ty=at(bn.sy+e*.0055,-.7,.7),pt();if(ge.fixed)return;let t=2*1.02*Math.tan(Ge.fov*Math.PI/360)/innerHeight;nn.tx=bn.px,nn.ty=bn.py,Zc(-i*t,e*t),It.domElement.style.cursor="grabbing"}function Y2(i,e){if(!ze){if(!tt.held){if(rd(i,e)?.name===sd)return cd();let t=Jc(i,e);t>=0&&oh(t);return}hn.setFromCamera(new Re(i/innerWidth*2-1,1-e/innerHeight*2),Ge),hn.intersectObject(tt.held.g,!0).length?(sn.tx=Math.round(sn.tx/Math.PI)*Math.PI+Math.PI,sn.ty=0,pt()):hd()}}async function rh(i,e=1.88,t=-3.22){if(ze||it.at!=="room"||ge)return;ze=!0,sa(null),oa(-1),id(it.u,ir);let n=cn(),s=ld(),r=i>=0&&aa.includes(i),a=vn[i],o=new I(n?.43:.36,at(a?a[7]:e,...s.y),at(a?a[8]:t,...s.x));r&&o.set(a[6]-.06,a[7]+.34,a[8]+(n?1.15:.95)),Ie.tx=Ie.ty=Ie.tz=nn.x=nn.y=nn.tx=nn.ty=0,i>=0&&Yc(i),ge={p:o,q:nd(o,r?new I(a[6],a[7]+.02,a[8]):o.clone().add(new I(1,0,0))),f:n?62:46,t:ca.find(l=>l.rack),rack:!0,fixed:r},await Ai(1050,l=>{Es=oi(l)}),ze=!1,Lo(),It.domElement.style.cursor="grab",i>=0?oh(i):Ei.classList.contains("open")||Ro.querySelector("#leave").focus({preventScroll:!0})}var Mo=wf.flatMap(i=>i.list),Ei=Me("#scroll"),na=(i,e,t)=>{let n=document.createElement(i);return n.textContent=e,t&&(n.lang=t),n};function Lo(){Ro.hidden=!1;let i=tt.held,e=i&&Mo[i.i];Ro.dataset.held=!!i,Me("#prev").hidden=Me("#next").hidden=!i,Me("#leave").textContent=i?ut.back:ut.leave;let t=Me("#tip");if(t.replaceChildren(),!i)t.textContent=ut.tip;else if(e)t.append(na("b",$n?e.en:e.t),na("span",`${e.ja}\u3000${e.by}`,"ja"));else if(Kc.has(i.i)){let n=Kc.get(i.i);i.back>.5?Me("#say").textContent=`${n.name} ${n.title}\uFF1A${n.songs.join("\u3001")}`:t.append(na("b",`${n.name} ${n.title}`,"ja"),na("span",ut.flip))}}function J2(){let i=Me("#titles");Me("#count").textContent=ut.films(Mo.length);let e=0;for(let t of wf){let n=document.createElement("ul");for(let s of t.list){let r=e++,a=document.createElement("li"),o=document.createElement("button");o.append(...[["b",$n?s.en:s.t],["span",s.ja,"ja"],["small",s.by,"ja"]].map(([l,c,h])=>na(l,c.replaceAll("\xD7","\xD7\u200B"),h))),o.onclick=async()=>{if(await ah(),tt.held){if(tt.held.i===r)return;ze=!0,await Co(420),ze=!1}oh(r)},a.append(o),n.append(a)}i.append(na("h3",$n?t.en:t.zh),n)}}async function cd(){Ei.classList.contains("open")||!ge&&(await rh(-1,1.86,-2.95),!ge?.rack)||(Ei.hidden=!1,Ro.hidden=!0,Ei.offsetHeight,Ei.classList.add("open"),Me("#titles").scrollTop=0,Me("#say").textContent=ut.rolled,Me("#titles").focus({preventScroll:!0}))}async function ah(){Ei.classList.contains("open")&&(Ei.classList.remove("open"),await new Promise(i=>setTimeout(i,es?0:720)),Ei.hidden=!0,ge?.rack&&(Lo(),Me("#films").focus({preventScroll:!0})))}Me("#films").onclick=cd;Me("#furl").onclick=ah;function Z2(i){let[e,t]=i.g.userData.size,n=i.g.userData.disc?i.g.userData.slide*i.out*(1-i.back):0,s=Math.tan(Ge.fov*Math.PI/360)*2,r=(cn()?.6:.66)+.1*i.back,a=Math.max(t/(s*r),(e+n)/(s*Ge.aspect*(.86+.09*i.back))),o=new I(0,0,-1).applyQuaternion(Ge.quaternion),l=new I(0,1,0).applyQuaternion(Ge.quaternion),c=new I(1,0,0).applyQuaternion(Ge.quaternion);return{D:a,p:Ge.position.clone().addScaledVector(o,a).addScaledVector(l,s*a*.035).addScaledVector(c,-n/2),q:Ge.quaternion.clone().multiply(new gt().setFromEuler(new on(sn.y,0,0)))}}function $2(){let i=0;for(let e of[tt.held,...Jf]){if(!e)continue;if(e.g.userData.rear){let n=e.back;e.back=e===tt.held?oi(at(.5-Math.cos(sn.x)*.72,0,1)):e.back*at(e.k*1.2,0,1),e===tt.held&&n>.5!=e.back>.5&&Lo()}let t=Z2(e);s0(e.g,e.from,t,e.k,e===tt.held?sn.x:e.face),r0(e.g,e.out*(1-e.back)),e===tt.held&&(sr.position.copy(Ge.position).addScaledVector(new I(0,0,-1).applyQuaternion(Ge.quaternion),t.D+(e.g.userData.disc?.05:.1)),sr.quaternion.copy(Ge.quaternion)),i=Math.max(i,e.k)}sr.material.opacity=.52*i,sr.visible=i>0}var Jf=new Set;async function oh(i){if(ze)return;ze=!0,oa(-1),Yc(i);let e=vn[i],t=Ef(e,ig(i),Ft.env,$i,Kc.has(i)?C0(Kc.get(i)):null),n={i,g:t,k:0,out:0,back:0,from:i0(e),face:0};t.userData.reach=(e[0]==="m"?.115:e[0]==="cd"?.142:.1)+.02,aa.includes(i)&&(t.userData.reach=-1e-4);let s=at((Yf[i]??.2)*2.4,.18,.9);for(let r of t.userData.mats)r.uniforms.base.value=s;if(sn.x=sn.tx=sn.y=sn.ty=0,tt.held=n,tn.add(t),tt.mat.uniforms.gone.value=i,Yc(i).then(r=>{if(!(!r||!n.g.parent)){for(let a of t.userData.mats)a.uniforms.t.value===t.userData.map&&(a.uniforms.t.value=r);t.userData.map.dispose(),t.userData.map=r,pt()}}),!ge.fixed){let r=ld(),a=e[8]-(ge.p.z+nn.tx);Math.abs(a)>.42&&Zc(a,0);let o=e[7]-(ge.p.y+nn.ty);Math.abs(o)>.26&&Zc(0,o)}Me("#say").textContent=Mo[i]?$n?Mo[i].en:Mo[i].t:ut.album,await Ai(1250,r=>{n.k=oi(r),n.out=at((r-.72)/.28,0,1)*.35}),ze=!1,Lo(),!n.gone&&document.activeElement===document.body&&Me("#leave").focus({preventScroll:!0}),t.userData.disc&&Ai(900,r=>{n.gone||(n.out=.35+.65*(1-(1-r)**3))})}async function Co(i=900){let e=tt.held;if(!e)return;e.gone=!0,e.face=Math.atan2(Math.sin(sn.x),Math.cos(sn.x)),Jf.add(e),tt.held=null;let t=e.out;await Ai(i,n=>{e.out=t*(1-at(n/.35,0,1)),e.k=1-oi(at((n-.12)/.88,0,1))}),Jf.delete(e),tn.remove(e.g),e.g.traverse(n=>n.geometry?.dispose()),e.g.userData.rear?.dispose(),tt.mat.uniforms.gone.value===e.i&&(tt.mat.uniforms.gone.value=-1),pt()}async function hd(){if(!ze){if(!tt.held)return ra();if(ge.fixed)return ze=!0,Ro.hidden=!0,await Co(),ze=!1,ra();ze=!0,await Co(),ze=!1,Lo()}}async function ud(i){if(ze||!tt.held)return;let e=ge.fixed?aa:q2.filter(n=>!aa.includes(n)),t=e[(e.indexOf(tt.held.i)+i+e.length)%e.length];ze=!0,await Co(420),ze=!1,oh(t)}Me("#reopen").onclick=async()=>{if(!(ze||it.at!=="room")){for(Ei.classList.contains("open")&&await ah();ge;)tt.held&&(ze=!0,await Co(420),ze=!1),await ra();sh(ca.find(i=>i.name===vo))}};Me("#prev").onclick=()=>ud(-1);Me("#next").onclick=()=>ud(1);Me("#leave").onclick=hd;async function la(i){if(ze)return;if(i==="room"&&!$c&&(ze=!0,pt(),ws.show(ws.ROOM,ut.tidy),await(Qf??ag()),ws.hide(),ze=!1,pt(),!$c))return Q2();ze=!0;let e=it.u,t=r2[i];Ie.tx=Ie.ty=Ie.tz=0,So.dataset.at="move",pt();let n=t<e;if(await Ai(i==="yard"?4200:i==="room"?4600:2600,r=>{let a=oi(r);it.u=e+(t-e)*a,Po.rotation.y=jr.degToRad(118)*(i==="room"?oi(at(r/.42,0,1)):n?1-oi(at((r-.5)/.4,0,1)):0)}),it.at=i,So.dataset.at=i,ze=!1,It.domElement.style.cursor=i==="room"?"grab":"",pt(),Me("#say").textContent=ut.at[i],i==="room"){if(Zf(),!la.told){la.told=!0;let r=Me("#guide");r.hidden=!1,setTimeout(()=>{r.hidden=!0},7e3)}}else Me("#guide").hidden=!0}J0.onclick=()=>la("yard");Z0.onclick=()=>la("room");Me("#out").onclick=()=>la("lake");function Zf(){if(Zf.done)return;Zf.done=!0;let i=ca.filter((e,t)=>t%2===0).map((e,t)=>{let n=new fs(new ki({map:Ky,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0}));return n.position.copy(e.c),n.renderOrder=10,n.userData.d=t*37%23/23*.55,tn.add(n),n});Ai(2600,e=>{for(let t of i){let n=at((e-t.userData.d)/.45,0,1),s=Math.sin(n*Math.PI);t.material.opacity=s,t.scale.setScalar(.03+.055*s)}}).then(()=>i.forEach(e=>tn.remove(e)))}var fd=()=>li.on?mo.scope:ge?mo.item:it.at==="room"?[mo.room[0]+1*oi(at(Ie.tz/.5,0,1)),mo.room[1]]:mo[it.at],ts=It.domElement,bn=null,$f=0,sg=()=>{let[i,e]=[...Qi.values()];return Math.hypot(i.x-e.x,i.y-e.y)};ts.addEventListener("pointerdown",i=>{Qi.set(i.pointerId,{x:i.clientX,y:i.clientY}),ts.setPointerCapture(i.pointerId),Qi.size===1&&(bn={x:i.clientX,y:i.clientY,tx:Ie.tx,ty:Ie.ty,px:nn.tx,py:nn.ty,sx:sn.tx,sy:sn.ty,far:0}),Qi.size===2&&($f=sg(),bn=null)});ts.addEventListener("pointermove",i=>{if(!Qi.has(i.pointerId)){if(it.at==="room"&&!ze&&!ge&&i.pointerType==="mouse"){let a=rd(i.clientX,i.clientY);sa(a),oa(a&&!a.rack?-1:Jc(i.clientX,i.clientY))}else ge?.rack&&!ze&&!tt.held&&i.pointerType==="mouse"&&oa(Jc(i.clientX,i.clientY));return}if(Qi.set(i.pointerId,{x:i.clientX,y:i.clientY}),Qi.size===2){let a=sg();Ie.tz=at(Ie.tz+(a-$f)/420,-.12,.5),$f=a,pt();return}if(!bn||ze)return;let e=i.clientX-bn.x,t=i.clientY-bn.y;if(bn.far=Math.max(bn.far,Math.hypot(e,t)),bn.far<6)return;sa(null);let[n,s]=fd(),r=Ge.fov/57*(ge?.a&&!li.on?.005:.0032);if(ge?.rack)return K2(e,t);Ie.tx=at(bn.tx+e*r,-n,n),Ie.ty=at(bn.ty+t*r,-s,s),it.at==="room"&&(ts.style.cursor="grabbing"),pt()});var rg=i=>{if(!Qi.delete(i.pointerId))return;let e=bn;if(bn=null,it.at==="room"&&!ge&&(ts.style.cursor="grab"),e&&e.far<6&&i.type==="pointerup")if(ge?.rack)Y2(i.clientX,i.clientY);else if(ge)!(ge.t.name===Hc&&k0("show",k2(i.clientX,i.clientY)))&&!(ge.t.name===Gc&&k0("trip",R2(i.clientX,i.clientY)))&&!(ge.t.name===Xf&&U2(P2(i.clientX,i.clientY)))&&!(ge.t.name===jf&&O2(i.clientX,i.clientY))&&!li.on&&!H2(i.clientX,i.clientY)&&ra();else if(it.at==="room"){let t=rd(i.clientX,i.clientY),n=!t||t.rack?Jc(i.clientX,i.clientY):-1;n>=0?rh(n):t&&sh(t)}else!ze&&ch&&la(it.at==="lake"?"yard":"room")};ts.addEventListener("pointerup",rg);ts.addEventListener("pointercancel",rg);ts.addEventListener("pointerleave",()=>{sa(null),oa(-1)});ts.addEventListener("wheel",i=>{if(i.preventDefault(),ze)return;Ie.tz=at(Ie.tz-at(i.deltaY*(i.deltaMode?24:1),-160,160)/1500,li.on?-.35:-.12,.5);let[e]=fd();Ie.tx=at(Ie.tx,-e,e),pt()},{passive:!1});addEventListener("keydown",i=>{if(Ei.classList.contains("open")){i.key==="Escape"&&ah();return}if(i.key==="Escape"&&(ge?.rack?hd():ra()),i.target.closest?.(".sheet"))return;if(ge&&!ge.rack&&(i.key===","||i.key==="."))return od(i.key==="."?1:-1);if(it.at==="room"&&!ge&&(i.key==="+"||i.key==="-")&&(Ie.tz=at(Ie.tz+(i.key==="+"?.1:-.1),-.12,.5),pt()),ge?.rack){let t={ArrowLeft:-1,ArrowRight:1}[i.key];t&&(i.preventDefault(),tt.held?ud(t):Zc(t*.22,0));return}let e={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[i.key];if(e&&!ze){let[t,n]=fd();Ie.tx=at(Ie.tx+e[0],-t,t),Ie.ty=at(Ie.ty+e[1],-n,n),pt()}});function lh(){Yi=W0(),It.setPixelRatio(Math.max(.75,Math.min(devicePixelRatio,cn()?1.75:2)*qf)),It.setSize(innerWidth,innerHeight),Ge.aspect=innerWidth/innerHeight,Ee.stars&&(Ee.stars.material.uniforms.k.value=innerHeight*It.getPixelRatio()*1.6),pt()}addEventListener("resize",lh);document.addEventListener("visibilitychange",pt);var ch=!1,$c=!1;lh();requestAnimationFrame(Y0);var Qf=null,z0=0;function ag(){return Qf=i2().then(()=>{$c=!0,pt(),dispatchEvent(new Event("cabin:room"))},i=>{console.error(i),Qf=null})}function Q2(){let i=Me("#sorry");i.hidden=!1,clearTimeout(z0),z0=setTimeout(()=>{i.hidden=!0},6e3)}await n2();await ih(tn);ch=!0;lh();So.classList.add("live");So.dataset.at="lake";dispatchEvent(new Event("cabin:ready"));ag().then(async()=>{if(!$c)return;let i=Ef(vn[0],ig(0),Ft.env,$i);await ih(i,tn)});It.domElement.addEventListener("webglcontextrestored",pt);
