import{a as Tp,b as Ep,c as Rp,d as Qh}from"./chunks/chunk-W45AUHTU.js";import{$ as Zh,A as oi,B as sn,C as Jo,D as Ls,E as ss,F as Ca,G as fp,H as pp,I as mp,J as $o,K as gp,L as Pa,M as _p,N as Kh,O as Ds,P as yp,Q as Qo,S as jh,Z as br,a as $t,aa as li,b as Gh,ba as ci,c as Vh,ca as hi,d as rp,da as xp,e as Ps,ea as vp,f as ap,fa as Ns,g as Ea,ga as bp,h as op,ha as Ia,i as Zo,ia as el,j as lp,ja as Sp,k as cp,l as Wh,m as Xh,ma as Mp,n as qh,na as wp,o as hp,oa as Jh,p as vt,pa as $h,q as up,qa as Ap,r as dp,s as nn,t as ai,u as Ra,w as Yh,x as vr,y as Is,z as is}from"./chunks/chunk-IFXEVYEQ.js";var tl=class{#e=new Set;#t=Promise.resolve();get size(){return this.#e.size}submit(e,t){if(this.#e.has(e)||this.size>=12)return null;this.#e.add(e);let n=this.#t.then(t).finally(()=>this.#e.delete(e));return this.#t=n.then(()=>{},()=>{}),n}};var Cp="myfarmtwin.sound.v1",w_={effects:46,ambient:24,music:13,mute:!1};function Pp(i){let e={...w_};for(let t of["effects","ambient","music"])Number.isInteger(i?.[t])&&(e[t]=Math.max(0,Math.min(100,i[t])));return e.mute=i?.mute===!0,e}var nl=class{constructor(){this.audio=null,this.level=Pp(null);try{this.level=Pp(JSON.parse(localStorage.getItem(Cp)||"null"))}catch{}this.timer=0,this.beat=0,this.tick=6,this.zone="garden",this.voices=0,this.controller=new AbortController;let e=this.controller.signal,t=()=>this.start();document.addEventListener("pointerdown",t,{signal:e}),document.addEventListener("keydown",t,{signal:e}),document.addEventListener("visibilitychange",()=>{document.hidden?this.audio?.suspend().catch(()=>{}):this.audio&&this.start()},{signal:e})}start(){if(!(document.hidden||this.level.mute||typeof AudioContext>"u"))try{this.audio??=new AudioContext,this.audio.state==="suspended"&&this.audio.resume().catch(()=>{}),this.timer||(this.timer=window.setInterval(()=>this.pulse(),1250))}catch{}}note(e,t,n,s,r=0,a="sine"){let o=this.audio,l=this.level[e]*86e-5;if(!o||document.hidden||this.level.mute||!l||this.voices>=8||o.state!=="running")return;let c=o.createOscillator(),h=o.createGain(),u=o.currentTime+r;c.type=a,c.frequency.setValueAtTime(t,u),c.frequency.exponentialRampToValueAtTime(n,u+s*.88),h.gain.setValueAtTime(1e-4,u),h.gain.exponentialRampToValueAtTime(l,u+.012),h.gain.exponentialRampToValueAtTime(1e-4,u+s),c.connect(h).connect(o.destination),this.voices++,c.onended=()=>{this.voices--,c.disconnect(),h.disconnect()},c.start(u),c.stop(u+s+.01)}cue(e){if(/water|refill/i.test(e))for(let t=0;t<4;t++)this.note("effects",360+t*82,960+t*90,.15,t*.078);else/sell|order|harvest|collect|trade|claim/i.test(e)?[523,659,784].forEach((t,n)=>this.note("effects",t,t,.41,n*.09)):e!=="advance"&&this.note("effects",270,136,.17,0,"triangle")}pulse(){if(!this.audio||document.hidden||this.level.mute)return;let e=this.beat++%16,t=this.tick%24>=18||this.tick%24<6,n=[196,294,392,330,247,294,220,247,196,330,294,247,165,196,220,147][e];if(e%4!==3&&(this.note("music",n,n,1.16),this.note("music",n*2.01,n*2,.4,0,"triangle")),e%3===0)if(this.zone.includes("pond"))this.note("ambient",229,781,.26);else if(this.zone.includes("market"))this.note("ambient",466,466,.69,0,"triangle");else if(t)for(let s of[0,.08,.16])this.note("ambient",2450,2180,.06,s);else for(let s of[0,.21])this.note("ambient",1300,1970,.21,s)}save(){try{localStorage.setItem(Cp,JSON.stringify(this.level))}catch{}this.level.mute?this.audio?.suspend().catch(()=>{}):this.start()}panel(e,t){e.replaceChildren();let n=document.createElement("button"),s=()=>{n.textContent=t("Hening","Mute"),n.setAttribute("aria-pressed",String(this.level.mute))};n.onclick=()=>{this.level.mute=!this.level.mute,this.save(),s()},s(),e.append(n);let r={effects:t("Efek","Effects"),ambient:t("Suasana","Ambience"),music:t("Musik","Music")};for(let a of["effects","ambient","music"]){let o=document.createElement("label"),l=document.createElement("input");o.textContent=r[a],l.type="range",l.value=String(this.level[a]),l.oninput=()=>{this.level[a]=Number(l.value),this.save()},l.onchange=()=>this.note(a,440,440,.28),o.append(l),e.append(o)}}dispose(){clearInterval(this.timer),this.controller.abort(),this.audio?.close().catch(()=>{})}};var Ip="myfarmtwin.local.album.v1";function eu(i){return!!i&&Number.isSafeInteger(i.day)&&i.day>0&&Number.isInteger(i.hour)&&i.hour>=0&&i.hour<24&&typeof i.image=="string"&&i.image.length<=64e3&&/^data:image\/jpeg;base64,[a-zA-Z0-9+/]+=*$/.test(i.image)}function tu(i){let e=i.getItem(Ip);if(e===null)return[];if(e.length>77e4)throw Error("albumInvalid");let t=JSON.parse(e);if(!Array.isArray(t)||t.length>12||!t.every(eu))throw Error("albumInvalid");return t}function Lp(i,e,t,n){let s=tu(i);if(JSON.stringify(s)!==JSON.stringify(e))throw Error("albumChanged");if(!Number.isInteger(t)||t<0||t>=12||t>s.length)throw Error("albumFull");if(n){if(!eu(n))throw Error("photoTooLarge");s[t]=n}else{if(t>=s.length)throw Error("albumInvalid");s.splice(t,1)}return i.setItem(Ip,JSON.stringify(s)),s}function Dp(i,e){let t=document.createElement("canvas"),n=Math.min(1,440/Math.max(i.width,i.height));t.width=Math.round(i.width*n),t.height=Math.round(i.height*n);let s=t.getContext("2d");if(!s)throw Error("captureFailed");s.drawImage(i,0,0,t.width,t.height);for(let r of[.84,.71,.57,.41]){let o={image:t.toDataURL("image/jpeg",r),day:Math.floor(e/24)+1,hour:e%24};if(eu(o))return o}throw Error("photoTooLarge")}var ms={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Am=0,Uu=1,Tm=2;var er=1,Em=2,ra=3,gi=0,_n=1,zn=2,tr=0,aa=1,Fu=2,Bu=3,zu=4,Rm=5;var nr=100,Cm=101,Pm=102,Im=103,Lm=104,Dm=200,Nm=201,Om=202,km=203,Hu=204,Gu=205,Um=206,Fm=207,Bm=208,zm=209,Hm=210,Gm=211,Vm=212,Wm=213,Xm=214,Nl=0,Ol=1,kl=2,Hr=3,Ul=4,Fl=5,Bl=6,zl=7,Vu=0,qm=1,Ym=2,_i=0,Wu=1,Xu=2,qu=3,vo=4,Yu=5,Ku=6,ju=7,Eu="attached",Km="detached",Zu=300,ir=301,oa=302,rc=303,ac=304,us=1e3,kn=1001,Gr=1002,Pt=1003,oc=1004;var sr=1005;var Ft=1006,la=1007;var Hn=1008;var Mn=1009,Ju=1010,$u=1011,ca=1012,lc=1013,jn=1014,Cn=1015,Zn=1016,cc=1017,hc=1018,rr=1020,Qu=35902,ed=35899,td=1021,nd=1022,Gn=1023,Bi=1026,ji=1027,uc=1028,dc=1029,_s=1030,fc=1031;var pc=1033,bo=33776,So=33777,Mo=33778,wo=33779,mc=35840,gc=35841,_c=35842,yc=35843,xc=36196,vc=37492,bc=37496,Sc=37488,Mc=37489,Ao=37490,wc=37491,Ac=37808,Tc=37809,Ec=37810,Rc=37811,Cc=37812,Pc=37813,Ic=37814,Lc=37815,Dc=37816,Nc=37817,Oc=37818,kc=37819,Uc=37820,Fc=37821,Bc=36492,zc=36494,Hc=36495,Gc=36283,Vc=36284,To=36285,Wc=36286,Xc=2200,qc=2201,jm=2202,Gs=2300,Vs=2301,Ll=2302,Ru=2303,Bs=2400,zs=2401,qa=2402,Yc=2500,Zm=2501,id=0,Eo=1,ha=2,Jm=3200;var Kc=0,$m=1,Zi="",Et="srgb",fn="srgb-linear",Ya="linear",ht="srgb";var Dl=7680;var Qm=519,eg=512,tg=513,ng=514,sd=515,ig=516,sg=517,rd=518,ad=519,od=35044,ld=35048;var cd="300 es",Un=2e3,Vr=2001;function A_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function T_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rg(){let i=Wr("canvas");return i.style.display="block",i}var Np={},Xr=null;function Ka(...i){let e="THREE."+i.shift();Xr?Xr("log",e,...i):console.log(e,...i)}function ag(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ie(...i){i=ag(i);let e="THREE."+i.shift();if(Xr)Xr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Be(...i){i=ag(i);let e="THREE."+i.shift();if(Xr)Xr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Hs(...i){let e=i.join(" ");e in Np||(Np[e]=!0,Ie(...i))}function og(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var lg={[Nl]:Nl,[kl]:Bl,[Ul]:Ul,[Hr]:Fl,[Ol]:Ol,[Bl]:kl,[zl]:zl,[Fl]:Hr},Fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Op=1234567,Wa=Math.PI/180,Ws=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function hd(i,e){return(i%e+e)%e}function E_(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function R_(i,e,t){return i!==e?(t-i)/(e-i):0}function Xa(i,e,t){return(1-t)*i+t*e}function C_(i,e,t,n){return Xa(i,e,1-Math.exp(-t*n))}function P_(i,e=1){return e-Math.abs(hd(i,e*2)-e)}function I_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function L_(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function D_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function N_(i,e){return i+Math.random()*(e-i)}function O_(i){return i*(.5-Math.random())}function k_(i){i!==void 0&&(Op=i);let e=Op+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function U_(i){return i*Wa}function F_(i){return i*Ws}function B_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function z_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ud(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function H_(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dd(i,e){if(e.constructor===Float32Array)return i;let t=jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function fd(i,e){if(e.constructor===Float32Array)return i;let t=jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var St={DEG2RAD:Wa,RAD2DEG:Ws,generateUUID:yi,clamp:Je,euclideanModulo:hd,mapLinear:E_,inverseLerp:R_,lerp:Xa,damp:C_,pingpong:P_,smoothstep:I_,smootherstep:L_,randInt:D_,randFloat:N_,randFloatSpread:O_,seededRandom:k_,degToRad:U_,radToDeg:F_,isPowerOfTwo:B_,ceilPowerOfTwo:z_,floorPowerOfTwo:ud,setQuaternionFromProperEuler:H_,normalize:fd,denormalize:dd},Pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*y;m<0&&(d=-d,f=-f,p=-p,y=-y,m=-m);let g=1-o;if(m<.9995){let S=Math.acos(m),A=Math.sin(S);g=Math.sin(g*S)/A,o=Math.sin(o*S)/A,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+y*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+y*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nu.copy(this).projectOnVector(e),this.sub(nu)}reflect(e){return this.sub(nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nu=new D,kp=new Ct,Ge=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],y=s[0],m=s[3],g=s[6],S=s[1],A=s[4],M=s[7],T=s[2],E=s[5],x=s[8];return r[0]=a*y+o*S+l*T,r[3]=a*m+o*A+l*E,r[6]=a*g+o*M+l*x,r[1]=c*y+h*S+u*T,r[4]=c*m+h*A+u*E,r[7]=c*g+h*M+u*x,r[2]=d*y+f*S+p*T,r[5]=d*m+f*A+p*E,r[8]=d*g+f*M+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(iu.makeScale(e,t)),this}rotate(e){return Hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(iu.makeRotation(-e)),this}translate(e,t){return Hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(iu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},iu=new Ge,Up=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fp=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function G_(){let i={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?Ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fn]:{primaries:e,whitePoint:n,transfer:Ya,toXYZ:Up,fromXYZ:Fp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Up,fromXYZ:Fp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}var Ze=G_();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sr,Hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sr===void 0&&(Sr=Wr("canvas")),Sr.width=e.width,Sr.height=e.height;let s=Sr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},V_=0,qr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:V_++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(su(s[a].image)):r.push(su(s[a]))}else r=su(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function su(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var W_=0,ru=new D,It=class i extends Fn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=kn,s=kn,r=Ft,a=Hn,o=Gn,l=Mn,c=i.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W_++}),this.uuid=yi(),this.name="",this.source=new qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ru).x}get height(){return this.source.getSize(ru).y}get depth(){return this.source.getSize(ru).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case us:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case Gr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case us:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case Gr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=Zu;It.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,M=(f+1)/2,T=(g+1)/2,E=(h+d)/4,x=(u+y)/4,w=(p+m)/4;return A>M&&A>T?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=E/n,r=x/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=w/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(u-y)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gl=class extends Fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new It({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Gl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ja=class extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vl=class extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Oe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,y,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Mr.setFromMatrixColumn(e,0).length(),r=1/Mr.setFromMatrixColumn(e,1).length(),a=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d+y*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d-y*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(X_,e,q_)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),rs.crossVectors(n,An),rs.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),rs.crossVectors(n,An)),rs.normalize(),il.crossVectors(An,rs),s[0]=rs.x,s[4]=il.x,s[8]=An.x,s[1]=rs.y,s[5]=il.y,s[9]=An.y,s[2]=rs.z,s[6]=il.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],y=n[6],m=n[10],g=n[14],S=n[3],A=n[7],M=n[11],T=n[15],E=s[0],x=s[4],w=s[8],k=s[12],L=s[1],O=s[5],V=s[9],j=s[13],I=s[2],Y=s[6],Q=s[10],W=s[14],ae=s[3],q=s[7],ne=s[11],se=s[15];return r[0]=a*E+o*L+l*I+c*ae,r[4]=a*x+o*O+l*Y+c*q,r[8]=a*w+o*V+l*Q+c*ne,r[12]=a*k+o*j+l*W+c*se,r[1]=h*E+u*L+d*I+f*ae,r[5]=h*x+u*O+d*Y+f*q,r[9]=h*w+u*V+d*Q+f*ne,r[13]=h*k+u*j+d*W+f*se,r[2]=p*E+y*L+m*I+g*ae,r[6]=p*x+y*O+m*Y+g*q,r[10]=p*w+y*V+m*Q+g*ne,r[14]=p*k+y*j+m*W+g*se,r[3]=S*E+A*L+M*I+T*ae,r[7]=S*x+A*O+M*Y+T*q,r[11]=S*w+A*V+M*Q+T*ne,r[15]=S*k+A*j+M*W+T*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],y=e[7],m=e[11],g=e[15],S=l*f-c*d,A=o*f-c*u,M=o*d-l*u,T=a*f-c*h,E=a*d-l*h,x=a*u-o*h;return t*(y*S-m*A+g*M)-n*(p*S-m*T+g*E)+s*(p*A-y*T+g*x)-r*(p*M-y*E+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],y=e[13],m=e[14],g=e[15],S=t*o-n*a,A=t*l-s*a,M=t*c-r*a,T=n*l-s*o,E=n*c-r*o,x=s*c-r*l,w=h*y-u*p,k=h*m-d*p,L=h*g-f*p,O=u*m-d*y,V=u*g-f*y,j=d*g-f*m,I=S*j-A*V+M*O+T*L-E*k+x*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/I;return e[0]=(o*j-l*V+c*O)*Y,e[1]=(s*V-n*j-r*O)*Y,e[2]=(y*x-m*E+g*T)*Y,e[3]=(d*E-u*x-f*T)*Y,e[4]=(l*L-a*j-c*k)*Y,e[5]=(t*j-s*L+r*k)*Y,e[6]=(m*M-p*x-g*A)*Y,e[7]=(h*x-d*M+f*A)*Y,e[8]=(a*V-o*L+c*w)*Y,e[9]=(n*L-t*V-r*w)*Y,e[10]=(p*E-y*M+g*S)*Y,e[11]=(u*M-h*E-f*S)*Y,e[12]=(o*k-a*O-l*w)*Y,e[13]=(t*O-n*k+s*w)*Y,e[14]=(y*A-p*T-m*S)*Y,e[15]=(h*T-u*A+d*S)*Y,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,y=a*h,m=a*u,g=o*u,S=l*c,A=l*h,M=l*u,T=n.x,E=n.y,x=n.z;return s[0]=(1-(y+g))*T,s[1]=(f+M)*T,s[2]=(p-A)*T,s[3]=0,s[4]=(f-M)*E,s[5]=(1-(d+g))*E,s[6]=(m+S)*E,s[7]=0,s[8]=(p+A)*x,s[9]=(m-S)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Mr.set(s[0],s[1],s[2]).length(),o=Mr.set(s[4],s[5],s[6]).length(),l=Mr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let c=1/a,h=1/o,u=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,t.setFromRotationMatrix(qn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Un,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===Un)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Vr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Un,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===Un)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Vr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mr=new D,qn=new Oe,X_=new D(0,0,0),q_=new D(1,1,1),rs=new D,il=new D,An=new D,Bp=new Oe,zp=new Ct,zi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zp.setFromEuler(this),this.setFromQuaternion(zp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Y_=0,Hp=new D,wr=new Ct,Ii=new Oe,sl=new D,La=new D,K_=new D,j_=new Ct,Gp=new D(1,0,0),Vp=new D(0,1,0),Wp=new D(0,0,1),Xp={type:"added"},Z_={type:"removed"},Ar={type:"childadded",child:null},au={type:"childremoved",child:null},ut=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y_++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new zi,n=new Ct,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new Ge}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(Gp,e)}rotateY(e){return this.rotateOnAxis(Vp,e)}rotateZ(e){return this.rotateOnAxis(Wp,e)}translateOnAxis(e,t){return Hp.copy(e).applyQuaternion(this.quaternion),this.position.add(Hp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gp,e)}translateY(e){return this.translateOnAxis(Vp,e)}translateZ(e){return this.translateOnAxis(Wp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sl.copy(e):sl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(La,sl,this.up):Ii.lookAt(sl,La,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(Ii),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xp),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Z_),au.child=e,this.dispatchEvent(au),au.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xp),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,e,K_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,j_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ut.DEFAULT_UP=new D(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bt=class extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},J_={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(J_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},rl={h:0,s:0,l:0};function ou(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ze.workingColorSpace){if(e=hd(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ou(a,r,e+1/3),this.g=ou(a,r,e),this.b=ou(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=cg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return Ze.workingToColorSpace(an.copy(this),e),Math.round(Je(an.r*255,0,255))*65536+Math.round(Je(an.g*255,0,255))*256+Math.round(Je(an.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Et){Ze.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(rl);let n=Xa(as.h,rl.h,t),s=Xa(as.s,rl.s,t),r=Xa(as.l,rl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Me;Me.NAMES=cg;var Za=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Me(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ja=class extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new D,Li=new D,lu=new D,Di=new D,Tr=new D,Er=new D,qp=new D,cu=new D,hu=new D,uu=new D,du=new pt,fu=new pt,pu=new pt,Ui=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),Li.subVectors(n,t),lu.subVectors(e,t);let a=Yn.dot(Yn),o=Yn.dot(Li),l=Yn.dot(lu),c=Li.dot(Li),h=Li.dot(lu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return du.setScalar(0),fu.setScalar(0),pu.setScalar(0),du.fromBufferAttribute(e,t),fu.fromBufferAttribute(e,n),pu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(du,r.x),a.addScaledVector(fu,r.y),a.addScaledVector(pu,r.z),a}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),Li.subVectors(e,t),Yn.cross(Li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),Yn.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Tr.subVectors(s,n),Er.subVectors(r,n),cu.subVectors(e,n);let l=Tr.dot(cu),c=Er.dot(cu);if(l<=0&&c<=0)return t.copy(n);hu.subVectors(e,s);let h=Tr.dot(hu),u=Er.dot(hu);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Tr,a);uu.subVectors(e,r);let f=Tr.dot(uu),p=Er.dot(uu);if(p>=0&&f<=p)return t.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Er,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return qp.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(qp,o);let g=1/(m+y+d);return a=y*g,o=d*g,t.copy(n).addScaledVector(Tr,a).addScaledVector(Er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),al.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),al.copy(n.boundingBox)),al.applyMatrix4(e.matrixWorld),this.union(al)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Da),ol.subVectors(this.max,Da),Rr.subVectors(e.a,Da),Cr.subVectors(e.b,Da),Pr.subVectors(e.c,Da),os.subVectors(Cr,Rr),ls.subVectors(Pr,Cr),Os.subVectors(Rr,Pr);let t=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Os.z,Os.y,os.z,0,-os.x,ls.z,0,-ls.x,Os.z,0,-Os.x,-os.y,os.x,0,-ls.y,ls.x,0,-Os.y,Os.x,0];return!mu(t,Rr,Cr,Pr,ol)||(t=[1,0,0,0,1,0,0,0,1],!mu(t,Rr,Cr,Pr,ol))?!1:(ll.crossVectors(os,ls),t=[ll.x,ll.y,ll.z],mu(t,Rr,Cr,Pr,ol))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new D,new D,new D,new D,new D,new D,new D,new D],Kn=new D,al=new Rn,Rr=new D,Cr=new D,Pr=new D,os=new D,ls=new D,Os=new D,Da=new D,ol=new D,ll=new D,ks=new D;function mu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ks.fromArray(i,r);let o=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=e.dot(ks),c=t.dot(ks),h=n.dot(ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Nt=new D,cl=new Pe,$_=0,Qt=class extends Fn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=od,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=e!==void 0?jc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cl.fromBufferAttribute(this,t),cl.applyMatrix3(e),this.setXY(t,cl.x,cl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):dd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fd(e,this.array)}};var $a=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qa=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dn=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Q_=new Rn,Na=new D,gu=new D,vn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Q_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Na.subVectors(e,this.center);let t=Na.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Na,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Na.copy(e.center).add(gu)),this.expandByPoint(Na.copy(e.center).sub(gu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ey=0,On=new Oe,_u=new ut,Ir=new D,Tn=new Rn,Oa=new Rn,Yt=new D,pn=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(A_(e)?Qa:$a)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return _u.lookAt(e),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Oa.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(Tn.min,Oa.min),Tn.expandByPoint(Yt),Yt.addVectors(Tn.max,Oa.max),Tn.expandByPoint(Yt)):(Tn.expandByPoint(Oa.min),Tn.expandByPoint(Oa.max))}Tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Yt.fromBufferAttribute(o,c),l&&(Ir.fromBufferAttribute(e,c),Yt.add(Ir)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new D,l[k]=new D;let h=new D,u=new D,d=new D,f=new Pe,p=new Pe,y=new Pe,m=new D,g=new D;function S(k,L,O){c[k]=c[L]=c[O]=1,h.fromBufferAttribute(n,k),u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,O),f.fromBufferAttribute(r,k),p.fromBufferAttribute(r,L),y.fromBufferAttribute(r,O),u.sub(h),d.sub(h),p.sub(f),y.sub(f);let V=1/(p.x*y.y-y.x*p.y);isFinite(V)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(V),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(V),o[k].add(m),o[L].add(m),o[O].add(m),l[k].add(g),l[L].add(g),l[O].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let k=0,L=A.length;k<L;++k){let O=A[k],V=O.start,j=O.count;for(let I=V,Y=V+j;I<Y;I+=3)S(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let M=new D,T=new D,E=new D,x=new D;function w(k){E.fromBufferAttribute(s,k),x.copy(E);let L=o[k];M.copy(L),M.sub(E.multiplyScalar(E.dot(L))).normalize(),T.crossVectors(x,L);let V=T.dot(l[k])<0?-1:1;a.setXYZW(k,M.x,M.y,M.z,V)}for(let k=0,L=n.count;k<L;++k)c[k]&&w(k);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Qt(d,h,u)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=od,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Yp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=yi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var hn=new D,ds=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?jc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ka("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ka("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):dd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fd(e,this.data.array)}},yu=new D,ty=new D,ny=new Ge,un=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yu.subVectors(n,t).cross(ty.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(yu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ny.getNormalMatrix(e),s=this.coplanarPoint(yu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},iy=0,mn=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iy++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=aa,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hu,this.blendDst=Gu,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dl,this.stencilZFail=Dl,this.stencilZPass=Dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new un().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},jr=class extends mn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lr,ka=new D,Dr=new D,Nr=new D,Or=new Pe,Ua=new Pe,hg=new Oe,hl=new D,Fa=new D,ul=new D,Kp=new Pe,xu=new Pe,jp=new Pe,eo=class extends ut{constructor(e=new jr){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new pn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xs(t,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new ds(n,3,0,!1)),Lr.setAttribute("uv",new ds(n,2,3,!1))}this.geometry=Lr,this.material=e,this.center=new Pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Be('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dr.setFromMatrixScale(this.matrixWorld),hg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Nr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;dl(hl.set(-.5,-.5,0),Nr,a,Dr,s,r),dl(Fa.set(.5,-.5,0),Nr,a,Dr,s,r),dl(ul.set(.5,.5,0),Nr,a,Dr,s,r),Kp.set(0,0),xu.set(1,0),jp.set(1,1);let o=e.ray.intersectTriangle(hl,Fa,ul,!1,ka);if(o===null&&(dl(Fa.set(-.5,.5,0),Nr,a,Dr,s,r),xu.set(0,1),o=e.ray.intersectTriangle(hl,ul,Fa,!1,ka),o===null))return;let l=e.ray.origin.distanceTo(ka);l<e.near||l>e.far||t.push({distance:l,point:ka.clone(),uv:Ui.getInterpolation(ka,hl,Fa,ul,Kp,xu,jp,new Pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function dl(i,e,t,n,s,r){Or.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ua.x=r*Or.x-s*Or.y,Ua.y=s*Or.x+r*Or.y):Ua.copy(Or),i.copy(e),i.x+=Ua.x,i.y+=Ua.y,i.applyMatrix4(hg)}var fl=new D,Zp=new D,qs=class extends ut{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,s=t.length;n<s;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let s=this.levels,r;for(r=0;r<s.length&&!(t<s[r].distance);r++);return s.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){fl.setFromMatrixPosition(this.matrixWorld);let s=e.ray.origin.distanceTo(fl);this.getObjectForDistance(s).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){fl.setFromMatrixPosition(e.matrixWorld),Zp.setFromMatrixPosition(this.matrixWorld);let n=fl.distanceTo(Zp)/e.zoom;t[0].object.visible=!0;let s,r;for(s=1,r=t.length;s<r;s++){let a=t[s].distance;if(t[s].object.visible&&(a-=a*t[s].hysteresis),n>=a)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)t[s].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},Oi=new D,vu=new D,pl=new D,ml=new D,fi=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vu.copy(e).add(t).multiplyScalar(.5),pl.copy(t).sub(e).normalize(),ml.copy(this.origin).sub(vu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(pl),o=ml.dot(this.direction),l=-ml.dot(pl),c=ml.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vu).addScaledVector(pl,d),f}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,y=t.y-a.y,m=t.z-a.z,g=n.x-a.x,S=n.y-a.y,A=n.z-a.z,M=Math.abs(l),T=Math.abs(c),E=Math.abs(h),x,w,k,L,O,V,j,I,Y,Q,W,ae;if(M>=T&&M>=E?(k=l,V=u,Y=p,ae=g,l>=0?(x=c,w=h,L=d,O=f,j=y,I=m,Q=S,W=A):(x=h,w=c,L=f,O=d,j=m,I=y,Q=A,W=S)):T>=E?(k=c,V=d,Y=y,ae=S,c>=0?(x=h,w=l,L=f,O=u,j=m,I=p,Q=A,W=g):(x=l,w=h,L=u,O=f,j=p,I=m,Q=g,W=A)):(k=h,V=f,Y=m,ae=A,h>=0?(x=l,w=c,L=u,O=d,j=p,I=y,Q=g,W=S):(x=c,w=l,L=d,O=u,j=y,I=p,Q=S,W=g)),k===0)return null;let q=x/k,ne=w/k,se=1/k,Re=L-q*V,We=O-ne*V,J=j-q*Y,ve=I-ne*Y,Ae=Q-q*ae,ke=W-ne*ae,be=Ae*ve-ke*J,qe=Re*ke-We*Ae,Lt=J*We-ve*Re;if(s){if(be<0||qe<0||Lt<0)return null}else if((be<0||qe<0||Lt<0)&&(be>0||qe>0||Lt>0))return null;let Fe=be+qe+Lt;if(Fe===0)return null;let dt=se*(be*V+qe*Y+Lt*ae);return(Fe>0?dt<0:dt>0)?null:this.at(dt/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bn=class extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jp=new Oe,Us=new fi,gl=new vn,$p=new D,_l=new D,yl=new D,xl=new D,bu=new D,vl=new D,Qp=new D,bl=new D,$e=class extends ut{constructor(e=new pn,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){vl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(bu.fromBufferAttribute(u,e),a?vl.addScaledVector(bu,h):vl.addScaledVector(bu.sub(t),h))}t.add(vl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(r),Us.copy(e.ray).recast(e.near),!(gl.containsPoint(Us.origin)===!1&&(Us.intersectSphere(gl,$p)===null||Us.origin.distanceToSquared($p)>(e.far-e.near)**2))&&(Jp.copy(r).invert(),Us.copy(e.ray).applyMatrix4(Jp),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Us)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let m=d[p],g=a[m.materialIndex],S=Math.max(m.start,f.start),A=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=S,T=A;M<T;M+=3){let E=o.getX(M),x=o.getX(M+1),w=o.getX(M+2);s=Sl(this,g,e,n,c,h,u,E,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let S=o.getX(m),A=o.getX(m+1),M=o.getX(m+2);s=Sl(this,a,e,n,c,h,u,S,A,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let m=d[p],g=a[m.materialIndex],S=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=S,T=A;M<T;M+=3){let E=M,x=M+1,w=M+2;s=Sl(this,g,e,n,c,h,u,E,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let S=m,A=m+1,M=m+2;s=Sl(this,a,e,n,c,h,u,S,A,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function sy(i,e,t,n,s,r,a,o){let l;if(e.side===_n?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===gi,o),l===null)return null;bl.copy(o),bl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(bl);return c<t.near||c>t.far?null:{distance:c,point:bl.clone(),object:i}}function Sl(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,_l),i.getVertexPosition(l,yl),i.getVertexPosition(c,xl);let h=sy(i,e,t,n,_l,yl,xl,Qp);if(h){let u=new D;Ui.getBarycoord(Qp,_l,yl,xl,u),s&&(h.uv=Ui.getInterpolatedAttribute(s,o,l,c,u,new Pe)),r&&(h.uv1=Ui.getInterpolatedAttribute(r,o,l,c,u,new Pe)),a&&(h.normal=Ui.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};Ui.getNormal(_l,yl,xl,d.normal),h.face=d,h.barycoord=u}return h}var Ba=new pt,em=new pt,tm=new pt,ry=new pt,nm=new Oe,Ml=new D,Su=new vn,im=new Oe,Mu=new fi,to=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Eu,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ml),this.boundingBox.expandByPoint(Ml)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ml),this.boundingSphere.expandByPoint(Ml)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Su.copy(this.boundingSphere),Su.applyMatrix4(s),e.ray.intersectsSphere(Su)!==!1&&(im.copy(s).invert(),Mu.copy(e.ray).applyMatrix4(im),!(this.boundingBox!==null&&Mu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Km?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ie("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;em.fromBufferAttribute(s.attributes.skinIndex,e),tm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ba.copy(t),t.set(0,0,0,0)):(Ba.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ba.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=tm.getComponent(r);if(a!==0){let o=em.getComponent(r);nm.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ry.copy(Ba).applyMatrix4(nm),a)}}return t.isVector4&&(t.w=Ba.w),t.applyMatrix4(this.bindMatrixInverse)}},Zr=class extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Jr=class extends It{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Pt,h=Pt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sm=new Oe,ay=new Oe,no=class i{constructor(e=[],t=[]){this.uuid=yi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ie("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Oe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:ay;sm.multiplyMatrices(o,t[r]),sm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Jr(t,e,e,Gn,Cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ie("Skeleton: No bone found with UUID:",r),a=new Zr),this.bones.push(a),this.boneInverses.push(new Oe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Hi=class extends Qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},kr=new Oe,rm=new Oe,wl=[],am=new Rn,oy=new Oe,za=new $e,Ha=new vn,Kt=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,oy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,kr),am.copy(e.boundingBox).applyMatrix4(kr),this.boundingBox.union(am)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,kr),Ha.copy(e.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(za.geometry=this.geometry,za.material=this.material,za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ha.copy(this.boundingSphere),Ha.applyMatrix4(n),e.ray.intersectsSphere(Ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),rm.multiplyMatrices(n,kr),za.matrixWorld=rm,za.raycast(e,wl);for(let a=0,o=wl.length;a<o;a++){let l=wl[a];l.instanceId=r,l.object=this,t.push(l)}wl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jr(new Float32Array(s*this.count),s,this.count,uc,Cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fs=new vn,ly=new Pe(.5,.5),Al=new D,fs=class{constructor(e=new un,t=new un,n=new un,s=new un,r=new un,a=new un){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],y=r[9],m=r[10],g=r[11],S=r[12],A=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,g-p,T-S).normalize(),s[1].setComponents(c+a,f+h,g+p,T+S).normalize(),s[2].setComponents(c+o,f+u,g+y,T+A).normalize(),s[3].setComponents(c-o,f-u,g-y,T-A).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,f-d,g-m,T-M).normalize();else if(s[4].setComponents(c-l,f-d,g-m,T-M).normalize(),t===Un)s[5].setComponents(c+l,f+d,g+m,T+M).normalize();else if(t===Vr)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=ly.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Al.x=s.normal.x>0?e.max.x:e.min.x,Al.y=s.normal.y>0?e.max.y:e.min.y,Al.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Al)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},om=new Oe,Wl=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];om.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new fs),n[s].setFromProjectionMatrix(om,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new fs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var $r=class extends mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xl=new D,ql=new D,lm=new Oe,Ga=new fi,Tl=new vn,wu=new D,cm=new D,Ys=class extends ut{constructor(e=new pn,t=new $r){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Xl.fromBufferAttribute(t,s-1),ql.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Xl.distanceTo(ql);e.setAttribute("lineDistance",new dn(n,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(s),Tl.radius+=r,e.ray.intersectsSphere(Tl)===!1)return;lm.copy(s).invert(),Ga.copy(e.ray).applyMatrix4(lm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let y=f,m=p-1;y<m;y+=c){let g=h.getX(y),S=h.getX(y+1),A=El(this,e,Ga,l,g,S,y);A&&t.push(A)}if(this.isLineLoop){let y=h.getX(p-1),m=h.getX(f),g=El(this,e,Ga,l,y,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let y=f,m=p-1;y<m;y+=c){let g=El(this,e,Ga,l,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=El(this,e,Ga,l,p-1,f,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function El(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Xl.fromBufferAttribute(o,s),ql.fromBufferAttribute(o,r),t.distanceSqToSegment(Xl,ql,wu,cm)>n)return;wu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(wu);if(!(c<e.near||c>e.far))return{distance:c,point:cm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var hm=new D,um=new D,io=class extends Ys{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)hm.fromBufferAttribute(t,s),um.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hm.distanceTo(um);e.setAttribute("lineDistance",new dn(n,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},so=class extends Ys{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Qr=class extends mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dm=new Oe,Cu=new fi,Rl=new vn,Cl=new D,ro=class extends ut{constructor(e=new pn,t=new Qr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rl.copy(n.boundingSphere),Rl.applyMatrix4(s),Rl.radius+=r,e.ray.intersectsSphere(Rl)===!1)return;dm.copy(s).invert(),Cu.copy(e.ray).applyMatrix4(dm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,y=f;p<y;p++){let m=c.getX(p);Cl.fromBufferAttribute(u,m),fm(Cl,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,y=f;p<y;p++)Cl.fromBufferAttribute(u,p),fm(Cl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fm(i,e,t,n,s,r,a){let o=Cu.distanceSqToPoint(i);if(o<t){let l=new D;Cu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ao=class extends It{constructor(e=[],t=ir,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oo=class extends It{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gi=class extends It{constructor(e,t,n=jn,s,r,a,o=Pt,l=Pt,c,h=Bi,u=1){if(h!==Bi&&h!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lo=class extends Gi{constructor(e,t=jn,n=ir,s,r,a=Pt,o=Pt,l,c=Bi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},co=class extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ea=class i extends pn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new dn(c,3)),this.setAttribute("normal",new dn(h,3)),this.setAttribute("uv",new dn(u,2));function p(y,m,g,S,A,M,T,E,x,w,k){let L=M/x,O=T/w,V=M/2,j=T/2,I=E/2,Y=x+1,Q=w+1,W=0,ae=0,q=new D;for(let ne=0;ne<Q;ne++){let se=ne*O-j;for(let Re=0;Re<Y;Re++){let We=Re*L-V;q[y]=We*S,q[m]=se*A,q[g]=I,c.push(q.x,q.y,q.z),q[y]=0,q[m]=0,q[g]=E>0?1:-1,h.push(q.x,q.y,q.z),u.push(Re/x),u.push(1-ne/w),W+=1}}for(let ne=0;ne<w;ne++)for(let se=0;se<x;se++){let Re=d+se+Y*ne,We=d+se+Y*(ne+1),J=d+(se+1)+Y*(ne+1),ve=d+(se+1)+Y*ne;l.push(Re,We,ve),l.push(We,J,ve),ae+=6}o.addGroup(f,ae,k),f+=ae,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ks=class i extends pn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],y=[],m=[];for(let g=0;g<h;g++){let S=g*d-a;for(let A=0;A<c;A++){let M=A*u-r;p.push(M,-S,0),y.push(0,0,1),m.push(A/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let A=S+c*g,M=S+c*(g+1),T=S+1+c*(g+1),E=S+1+c*g;f.push(A,M,E),f.push(M,T,E)}this.setIndex(f),this.setAttribute("position",new dn(p,3)),this.setAttribute("normal",new dn(y,3)),this.setAttribute("uv",new dn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function ar(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(pm(s))s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(pm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=ar(i[t]);for(let s in n)e[s]=n[s]}return e}function pm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cy(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var ug={clone:ar,merge:ln},hy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hy,this.fragmentShader=uy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=cy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Me().setHex(s.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yl=class extends bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},on=class extends mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gn=class extends on{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Kl=class extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jl=class extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Va(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function dy(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function mm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function fy(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var pi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zl=class extends pi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bs,endingEnd:Bs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zs:r=e,o=2*t-n;break;case qa:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zs:a=e,l=2*n-t;break;case qa:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),y=p*p,m=y*p,g=-d*m+2*d*y-d*p,S=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*p+1,A=(-1-f)*m+(1.5+f)*y+.5*p,M=f*m-f*y;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+S*a[c+T]+A*a[l+T]+M*a[u+T];return r}},ho=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Jl=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$l=class extends pi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),y=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let y=a[c+p],m=a[l+p],g=f*d+p*2,S=u[g],A=u[g+1],M=e*d+p*2,T=h[M],E=h[M+1],x=my(n,t,S,T,s);r[p]=dg(x,y,A,E,m)}return r}};function dg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function py(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function my(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=dg(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=py(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hs(t,this.TimeBufferType),this.values=hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hs(e.times,Array),values:hs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Va(e.settings)&&(n.settings={inTangents:hs(e.settings.inTangents,Array),outTangents:hs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $l(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gs:t=this.InterpolantFactoryMethodDiscrete;break;case Vs:t=this.InterpolantFactoryMethodLinear;break;case Ll:t=this.InterpolantFactoryMethodSmooth;break;case Ru:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ie("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return Vs;case this.InterpolantFactoryMethodSmooth:return Ll;case this.InterpolantFactoryMethodBezier:return Ru}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Va(this.settings)&&(gm(this.settings.inTangents,e),gm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Va(this.settings)&&(_m(this.settings.inTangents,e),_m(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Be("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&T_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Be("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ll,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let y=t[u+p];if(y!==t[d+p]||y!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function _m(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Vs;var Vi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Gs;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};uo.prototype.ValueTypeName="color";var Wi=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};Wi.prototype.ValueTypeName="number";var Ql=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ct.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xi=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}};Xi.prototype.ValueTypeName="quaternion";Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Sn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Gs;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};ps.prototype.ValueTypeName="vector";var js=class{constructor(e="",t=-1,n=[],s=Yc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=yi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(_y(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Sn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=dy(l);l=mm(l,1,h),c=mm(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Wi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function gy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Wi;case"vector":case"vector2":case"vector3":case"vector4":return ps;case"color":return uo;case"quaternion":return Xi;case"bool":case"boolean":return Vi;case"string":return qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function _y(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=gy(i.type);if(i.times===void 0){let n=[],s=[];fy(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Va(i.settings)&&(t.settings={inTangents:hs(i.settings.inTangents,Float32Array),outTangents:hs(i.settings.outTangents,Float32Array)}),t}var di={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ym(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ym(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ym(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ec=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fg=new ec,mi=class{constructor(e){this.manager=e!==void 0?e:fg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ki={},Pu=class extends Error{constructor(e,t){super(e),this.response=t}},ta=class extends mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=di.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ki[e]!==void 0){ki[e].push({onLoad:t,onProgress:n,onError:s});return}ki[e]=[],ki[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ki[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,y=0,m=new ReadableStream({start(g){S();function S(){u.read().then(({done:A,value:M})=>{if(A)g.close();else{y+=M.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:f});for(let E=0,x=h.length;E<x;E++){let w=h[E];w.onProgress&&w.onProgress(T)}g.enqueue(M),S()}},A=>{g.error(A)})}}});return new Response(m)}else throw new Pu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{di.add(`file:${e}`,c);let h=ki[e];delete ki[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ki[e];if(h===void 0)throw this.manager.itemError(e),c;delete ki[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ur=new WeakMap,tc=class extends mi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=di.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Ur.get(a);u===void 0&&(u=[],Ur.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Wr("img");function l(){h(),t&&t(this);let u=Ur.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ur.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),di.remove(`image:${e}`);let d=Ur.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Ur.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),di.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var fo=class extends mi{constructor(e){super(e)}load(e,t,n,s){let r=new It,a=new tc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Zs=class extends ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},po=class extends Zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Au=new Oe,xm=new D,vm=new D,na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xm.setFromMatrixPosition(e.matrixWorld),t.position.copy(xm),vm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Au.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Au,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Vr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Au)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pl=new D,Il=new Ct,ui=new D,mo=class extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pl,Il,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Il,ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Pl,Il,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Il,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cs=new D,bm=new Pe,Sm=new Pe,Ut=class extends mo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,bm,Sm),t.subVectors(Sm,bm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Iu=class extends na{constructor(){super(new Ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ws*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},go=class extends Zs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Iu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Lu=class extends na{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0}},Yi=class extends Zs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Lu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Js=class extends mo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Du=class extends na{constructor(){super(new Js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends Zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new Du}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Tu=new WeakMap,_o=class extends mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ie("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ie("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=di.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Tu.has(a)===!0?(s&&s(Tu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return di.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Tu.set(l,c),di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});di.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fr=-90,Br=1,ia=class extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(Fr,Br,e,t);s.layers=this.layers,this.add(s);let r=new Ut(Fr,Br,e,t);r.layers=this.layers,this.add(r);let a=new Ut(Fr,Br,e,t);a.layers=this.layers,this.add(a);let o=new Ut(Fr,Br,e,t);o.layers=this.layers,this.add(o);let l=new Ut(Fr,Br,e,t);l.layers=this.layers,this.add(l);let c=new Ut(Fr,Br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},nc=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ic=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Ct.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Ct.multiplyQuaternionsFlat(e,a,e,t,e,n),Ct.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},md="\\[\\]\\.:\\/",yy=new RegExp("["+md+"]","g"),gd="[^"+md+"]",xy="[^"+md.replace("\\.","")+"]",vy=/((?:WC+[\/:])*)/.source.replace("WC",gd),by=/(WCOD+)?/.source.replace("WCOD",xy),Sy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gd),My=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gd),wy=new RegExp("^"+vy+by+Sy+My+"$"),Ay=["material","materials","bones","map"],Nu=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yy,"")}static parseTrackName(e){let t=wy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ay.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Nu;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Bs,endingEnd:Bs};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=qc,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Zm:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Yc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===jm;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Xc){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=zs,s.endingEnd=zs):(e?s.endingStart=this.zeroSlopeAtStart?zs:Bs:s.endingStart=qa,t?s.endingEnd=this.zeroSlopeAtEnd?zs:Bs:s.endingEnd=qa)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},Ty=new Float32Array(1),Qs=class extends Fn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=s[u],f=d.name,p=h[f];if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let y=t&&t._propertyBindings[u].binding.parsedPath;p=new ic(gt.create(n,f,y),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ho(new Float32Array(2),new Float32Array(2),1,Ty),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?js.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Yc),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new sc(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?js.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Mm=new Oe,yo=class{constructor(e,t,n=0,s=1/0){this.ray=new fi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Be("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mm),this}intersectObject(e,t=!0,n=[]){return Ou(e,this,n,t),n.sort(wm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ou(e[s],this,n,t);return n.sort(wm),n}};function wm(i,e){return i.distance-e.distance}function Ou(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ou(r[a],e,t,!0)}}var sa=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ku=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var xo=class extends Fn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function _d(i,e,t,n){let s=Ey(n);switch(t){case td:return i*e;case uc:return i*e/s.components*s.byteLength;case dc:return i*e/s.components*s.byteLength;case _s:return i*e*2/s.components*s.byteLength;case fc:return i*e*2/s.components*s.byteLength;case nd:return i*e*3/s.components*s.byteLength;case Gn:return i*e*4/s.components*s.byteLength;case pc:return i*e*4/s.components*s.byteLength;case bo:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mo:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gc:case yc:return Math.max(i,16)*Math.max(e,8)/4;case mc:case _c:return Math.max(i,8)*Math.max(e,8)/2;case xc:case vc:case Sc:case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bc:case Ao:case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bc:case zc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gc:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case To:case Wc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ey(i){switch(i){case Mn:case Ju:return{byteLength:1,components:1};case ca:case $u:case Zn:return{byteLength:2,components:1};case cc:case hc:return{byteLength:2,components:4};case jn:case lc:case Cn:return{byteLength:4,components:1};case Qu:case ed:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Og(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Cy(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],y=u[f];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let y=u[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Py=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iy=`#ifdef USE_ALPHAHASH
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
#endif`,Ly=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ny=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Oy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ky=`#ifdef USE_AOMAP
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
#endif`,Uy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fy=`#ifdef USE_BATCHING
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
#endif`,By=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vy=`#ifdef USE_IRIDESCENCE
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
#endif`,Wy=`#ifdef USE_BUMPMAP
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
#endif`,Xy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ky=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qy=`#define PI 3.141592653589793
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
} // validated`,ex=`vec3 transformedNormal = objectNormal;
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
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ox=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,px=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gx=`#ifdef USE_GRADIENTMAP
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
}`,_x=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tx=`PhysicalMaterial material;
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
#endif`,Ex=`uniform sampler2D dfgLUT;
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
}`,Rx=`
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
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ix=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bx=`#if defined( USE_POINTS_UV )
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
#endif`,zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`#ifdef USE_MORPHTARGETS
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
#endif`,qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$x=`#ifdef USE_NORMALMAP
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
#endif`,Qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ev=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,av=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pv=`float getShadowMask() {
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
}`,mv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,_v=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yv=`#ifdef USE_SKINNING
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
#endif`,xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mv=`#ifdef USE_TRANSMISSION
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
#endif`,wv=`#ifdef USE_TRANSMISSION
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pv=`uniform sampler2D t2D;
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lv=`uniform float backgroundBlurriness;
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`#include <common>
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
}`,kv=`#if DEPTH_PACKING == 3200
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
}`,Uv=`#define DISTANCE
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
}`,Fv=`#define DISTANCE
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hv=`uniform float scale;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Vv=`#include <common>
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Xv=`#define LAMBERT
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
}`,qv=`#define LAMBERT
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
}`,Yv=`#define MATCAP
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
}`,Kv=`#define MATCAP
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
}`,jv=`#define NORMAL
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
}`,Zv=`#define NORMAL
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
}`,Jv=`#define PHONG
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
}`,$v=`#define PHONG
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
}`,Qv=`#define STANDARD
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
}`,eb=`#define STANDARD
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
}`,tb=`#define TOON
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
}`,nb=`#define TOON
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
}`,ib=`uniform float size;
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
}`,sb=`uniform vec3 diffuse;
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
}`,rb=`#include <common>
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
}`,ab=`uniform vec3 color;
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
}`,ob=`uniform float rotation;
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
}`,lb=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Py,alphahash_pars_fragment:Iy,alphamap_fragment:Ly,alphamap_pars_fragment:Dy,alphatest_fragment:Ny,alphatest_pars_fragment:Oy,aomap_fragment:ky,aomap_pars_fragment:Uy,batching_pars_vertex:Fy,batching_vertex:By,begin_vertex:zy,beginnormal_vertex:Hy,bsdfs:Gy,iridescence_fragment:Vy,bumpmap_pars_fragment:Wy,clipping_planes_fragment:Xy,clipping_planes_pars_fragment:qy,clipping_planes_pars_vertex:Yy,clipping_planes_vertex:Ky,color_fragment:jy,color_pars_fragment:Zy,color_pars_vertex:Jy,color_vertex:$y,common:Qy,defaultnormal_vertex:ex,displacementmap_pars_vertex:tx,displacementmap_vertex:nx,emissivemap_fragment:ix,emissivemap_pars_fragment:sx,colorspace_fragment:rx,colorspace_pars_fragment:ax,envmap_fragment:ox,envmap_common_pars_fragment:lx,envmap_pars_fragment:cx,envmap_pars_vertex:hx,envmap_physical_pars_fragment:bx,envmap_vertex:ux,fog_vertex:dx,fog_pars_vertex:fx,fog_fragment:px,fog_pars_fragment:mx,gradientmap_pars_fragment:gx,lightmap_pars_fragment:_x,lights_lambert_fragment:yx,lights_lambert_pars_fragment:xx,lights_pars_begin:vx,lights_toon_fragment:Sx,lights_toon_pars_fragment:Mx,lights_phong_fragment:wx,lights_phong_pars_fragment:Ax,lights_physical_fragment:Tx,lights_physical_pars_fragment:Ex,lights_fragment_begin:Rx,lights_fragment_maps:Cx,lights_fragment_end:Px,lightprobes_pars_fragment:Ix,logdepthbuf_fragment:Lx,logdepthbuf_pars_fragment:Dx,logdepthbuf_pars_vertex:Nx,logdepthbuf_vertex:Ox,map_fragment:kx,map_pars_fragment:Ux,map_particle_fragment:Fx,map_particle_pars_fragment:Bx,metalnessmap_fragment:zx,metalnessmap_pars_fragment:Hx,morphinstance_vertex:Gx,morphcolor_vertex:Vx,morphnormal_vertex:Wx,morphtarget_pars_vertex:Xx,morphtarget_vertex:qx,normal_fragment_begin:Yx,normal_fragment_maps:Kx,normal_pars_fragment:jx,normal_pars_vertex:Zx,normal_vertex:Jx,normalmap_pars_fragment:$x,clearcoat_normal_fragment_begin:Qx,clearcoat_normal_fragment_maps:ev,clearcoat_pars_fragment:tv,iridescence_pars_fragment:nv,opaque_fragment:iv,packing:sv,premultiplied_alpha_fragment:rv,project_vertex:av,dithering_fragment:ov,dithering_pars_fragment:lv,roughnessmap_fragment:cv,roughnessmap_pars_fragment:hv,shadowmap_pars_fragment:uv,shadowmap_pars_vertex:dv,shadowmap_vertex:fv,shadowmask_pars_fragment:pv,skinbase_vertex:mv,skinning_pars_vertex:gv,skinning_vertex:_v,skinnormal_vertex:yv,specularmap_fragment:xv,specularmap_pars_fragment:vv,tonemapping_fragment:bv,tonemapping_pars_fragment:Sv,transmission_fragment:Mv,transmission_pars_fragment:wv,uv_pars_fragment:Av,uv_pars_vertex:Tv,uv_vertex:Ev,worldpos_vertex:Rv,background_vert:Cv,background_frag:Pv,backgroundCube_vert:Iv,backgroundCube_frag:Lv,cube_vert:Dv,cube_frag:Nv,depth_vert:Ov,depth_frag:kv,distance_vert:Uv,distance_frag:Fv,equirect_vert:Bv,equirect_frag:zv,linedashed_vert:Hv,linedashed_frag:Gv,meshbasic_vert:Vv,meshbasic_frag:Wv,meshlambert_vert:Xv,meshlambert_frag:qv,meshmatcap_vert:Yv,meshmatcap_frag:Kv,meshnormal_vert:jv,meshnormal_frag:Zv,meshphong_vert:Jv,meshphong_frag:$v,meshphysical_vert:Qv,meshphysical_frag:eb,meshtoon_vert:tb,meshtoon_frag:nb,points_vert:ib,points_frag:sb,shadow_vert:rb,shadow_frag:ab,sprite_vert:ob,sprite_frag:lb},xe={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},vi={basic:{uniforms:ln([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:ln([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:ln([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:ln([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:ln([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Me(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:ln([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:ln([xe.points,xe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:ln([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:ln([xe.common,xe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:ln([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:ln([xe.sprite,xe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:ln([xe.common,xe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:ln([xe.lights,xe.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};vi.physical={uniforms:ln([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Zc={r:0,b:0,g:0},cb=new Oe,kg=new Ge;kg.set(-1,0,0,0,1,0,0,0,1);function hb(i,e,t,n,s,r){let a=new Me(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(S){let A=S.isScene===!0?S.background:null;if(A&&A.isTexture){let M=S.backgroundBlurriness>0;A=e.get(A,M)}return A}function p(S){let A=!1,M=f(S);M===null?m(a,o):M&&M.isColor&&(m(M,1),A=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(S,A){let M=f(A);M&&M.isCubeTexture?(c===void 0&&(c=new $e(new ea(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:ar(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cb.makeRotationFromEuler(A.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kg),c.material.toneMapped=Ze.getTransfer(M.colorSpace)!==ht,(h!==M||u!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new $e(new Ks(2,2),new bn({name:"BackgroundMaterial",uniforms:ar(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(M.colorSpace)!==ht,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,A){S.getRGB(Zc,pd(i)),t.buffers.color.setClear(Zc.r,Zc.g,Zc.b,A,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,A=1){a.set(S),o=A,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(a,o)},render:p,addToRenderList:y,dispose:g}}function ub(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(O,V,j,I,Y){let Q=!1,W=u(O,I,j,V);r!==W&&(r=W,c(r.object)),Q=f(O,I,j,Y),Q&&p(O,I,j,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,M(O,V,j,I),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function u(O,V,j,I){let Y=I.wireframe===!0,Q=n[V.id];Q===void 0&&(Q={},n[V.id]=Q);let W=O.isInstancedMesh===!0?O.id:0,ae=Q[W];ae===void 0&&(ae={},Q[W]=ae);let q=ae[j.id];q===void 0&&(q={},ae[j.id]=q);let ne=q[Y];return ne===void 0&&(ne=d(l()),q[Y]=ne),ne}function d(O){let V=[],j=[],I=[];for(let Y=0;Y<t;Y++)V[Y]=0,j[Y]=0,I[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:j,attributeDivisors:I,object:O,attributes:{},index:null}}function f(O,V,j,I){let Y=r.attributes,Q=V.attributes,W=0,ae=j.getAttributes();for(let q in ae)if(ae[q].location>=0){let se=Y[q],Re=Q[q];if(Re===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(Re=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(Re=O.instanceColor)),se===void 0||se.attribute!==Re||Re&&se.data!==Re.data)return!0;W++}return r.attributesNum!==W||r.index!==I}function p(O,V,j,I){let Y={},Q=V.attributes,W=0,ae=j.getAttributes();for(let q in ae)if(ae[q].location>=0){let se=Q[q];se===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(se=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(se=O.instanceColor));let Re={};Re.attribute=se,se&&se.data&&(Re.data=se.data),Y[q]=Re,W++}r.attributes=Y,r.attributesNum=W,r.index=I}function y(){let O=r.newAttributes;for(let V=0,j=O.length;V<j;V++)O[V]=0}function m(O){g(O,0)}function g(O,V){let j=r.newAttributes,I=r.enabledAttributes,Y=r.attributeDivisors;j[O]=1,I[O]===0&&(i.enableVertexAttribArray(O),I[O]=1),Y[O]!==V&&(i.vertexAttribDivisor(O,V),Y[O]=V)}function S(){let O=r.newAttributes,V=r.enabledAttributes;for(let j=0,I=V.length;j<I;j++)V[j]!==O[j]&&(i.disableVertexAttribArray(j),V[j]=0)}function A(O,V,j,I,Y,Q,W){W===!0?i.vertexAttribIPointer(O,V,j,Y,Q):i.vertexAttribPointer(O,V,j,I,Y,Q)}function M(O,V,j,I){y();let Y=I.attributes,Q=j.getAttributes(),W=V.defaultAttributeValues;for(let ae in Q){let q=Q[ae];if(q.location>=0){let ne=Y[ae];if(ne===void 0&&(ae==="instanceMatrix"&&O.instanceMatrix&&(ne=O.instanceMatrix),ae==="instanceColor"&&O.instanceColor&&(ne=O.instanceColor)),ne!==void 0){let se=ne.normalized,Re=ne.itemSize,We=e.get(ne);if(We===void 0)continue;let J=We.buffer,ve=We.type,Ae=We.bytesPerElement,ke=ve===i.INT||ve===i.UNSIGNED_INT||ne.gpuType===lc;if(ne.isInterleavedBufferAttribute){let be=ne.data,qe=be.isInterleavedBuffer===!0?be.stride:be.itemSize,Lt=ne.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Fe=0;Fe<q.locationSize;Fe++)g(q.location+Fe,be.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Fe=0;Fe<q.locationSize;Fe++)m(q.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Fe=0;Fe<q.locationSize;Fe++)A(q.location+Fe,Re/q.locationSize,ve,se,qe*Ae,(Lt+Re/q.locationSize*Fe)*Ae,ke)}else{if(ne.isInstancedBufferAttribute){for(let be=0;be<q.locationSize;be++)g(q.location+be,ne.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let be=0;be<q.locationSize;be++)m(q.location+be);i.bindBuffer(i.ARRAY_BUFFER,J);for(let be=0;be<q.locationSize;be++)A(q.location+be,Re/q.locationSize,ve,se,Re*Ae,Re/q.locationSize*be*Ae,ke)}}else if(W!==void 0){let se=W[ae];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(q.location,se);break;case 3:i.vertexAttrib3fv(q.location,se);break;case 4:i.vertexAttrib4fv(q.location,se);break;default:i.vertexAttrib1fv(q.location,se)}}}}S()}function T(){k();for(let O in n){let V=n[O];for(let j in V){let I=V[j];for(let Y in I){let Q=I[Y];for(let W in Q)h(Q[W].object),delete Q[W];delete I[Y]}}delete n[O]}}function E(O){if(n[O.id]===void 0)return;let V=n[O.id];for(let j in V){let I=V[j];for(let Y in I){let Q=I[Y];for(let W in Q)h(Q[W].object),delete Q[W];delete I[Y]}}delete n[O.id]}function x(O){for(let V in n){let j=n[V];for(let I in j){let Y=j[I];if(Y[O.id]===void 0)continue;let Q=Y[O.id];for(let W in Q)h(Q[W].object),delete Q[W];delete Y[O.id]}}}function w(O){for(let V in n){let j=n[V],I=O.isInstancedMesh===!0?O.id:0,Y=j[I];if(Y!==void 0){for(let Q in Y){let W=Y[Q];for(let ae in W)h(W[ae].object),delete W[ae];delete Y[Q]}delete j[I],Object.keys(j).length===0&&delete n[V]}}}function k(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:L,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:S}}function db(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function fb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Gn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Mn&&x!==Cn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:M,maxSamples:T,samples:E}}function pb(i){let e=this,t=null,n=0,s=!1,r=!1,a=new un,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,A=S*4,M=g.clippingState||null;l.value=M,M=h(p,d,A,f);for(let T=0;T!==A;++T)M[T]=t[T];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=f+y*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,M=f;A!==y;++A,M+=4)a.copy(u[A]).applyMatrix4(S,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Po=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ao(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ea(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:tr});r.uniforms.tEquirect.value=t;let a=new $e(s,r),o=t.minFilter;return t.minFilter===Hn&&(t.minFilter=Ft),new ia(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},pg=256,mb=3,gb=20,Ug=256,Fg=16,_b=3,yb=new D,xb=new Me,$c=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ia(1,10,null),this._boxMesh=new $e(new ea(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=yb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(xb));let m=new ia(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_g(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pg,ud(e))}_fromTexture(e,t){e.mapping===ir||e.mapping===oa?this._setSize(e.image.length===0?pg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mg(e,!1,!1),n=Math.log2(e)-mb;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ir||e.mapping===oa?(this._cubemapMaterial===null&&(this._cubemapMaterial=_g()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=vb(),this._integrationMaterial=bb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Fg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-_b)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ug*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function mg(i,e,t){return new Po(i,{minFilter:Hn,generateMipmaps:e,type:Zn,colorSpace:fn,depthBuffer:t})}function Io(i,e,t){return new bn({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:_n,blending:tr,depthTest:!1,depthWrite:!1})}function vb(){return Io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ug}u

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
	`)}function bb(){return Io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fg}},`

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
	`)}function Sb(){return Io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gb}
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
	`)}function gg(){return Io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _g(){return Io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Mb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===rc||f===ac)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new Po(p.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===rc||f===ac,y=f===ir||f===oa;if(p||y){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new $c(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let S=d.image;return p&&S&&S.height>0||y&&S&&l(S)?(n===null&&(n=new $c(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===rc?d.mapping=ir:f===ac&&(d.mapping=oa),d}function l(d){let f=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function wb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Hs("WebGLRenderer: "+n+" extension not supported."),s}}}function Ab(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(p){let y=p.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function u(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let S=y!==null?y.array.length:m.array.length/3-1,A=m.count>=65535?Qa:$a,M=new A(Math.ceil(S/3)*6,1),T=M.array;if(y!==null){let x=y.array;g=y.version;for(let w=0,k=0;w<S;w+=3){let L=x[w+0],O=x[w+1],V=x[w+2];T[k++]=L,T[k++]=O,T[k++]=O,T[k++]=V,T[k++]=V,T[k++]=L}}else{g=m.version;for(let x=0,w=0;x<S;x+=3){let k=x+0,L=x+1,O=x+2;T[w++]=k,T[w++]=L,T[w++]=L,T[w++]=O,T[w++]=O,T[w++]=k}}M.version=g;let E=r.get(p);E&&e.remove(E),r.set(p,M)}function d(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Tb(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Eb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Rb(i,e,t){let n=new WeakMap,s=new pt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let k=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",k)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),y===!0&&(A=3);let M=o.attributes.position.count*A,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*T*4*u),x=new ja(E,M,T,u);x.type=Cn,x.needsUpdate=!0;let w=A*4;for(let L=0;L<u;L++){let O=m[L],V=g[L],j=S[L],I=M*T*4*L;for(let Y=0;Y<O.count;Y++){let Q=Y*w;f===!0&&(s.fromBufferAttribute(O,Y),E[I+Q+0]=s.x,E[I+Q+1]=s.y,E[I+Q+2]=s.z,E[I+Q+3]=0),p===!0&&(s.fromBufferAttribute(V,Y),E[I+Q+4]=s.x,E[I+Q+5]=s.y,E[I+Q+6]=s.z,E[I+Q+7]=0),y===!0&&(s.fromBufferAttribute(j,Y),E[I+Q+8]=s.x,E[I+Q+9]=s.y,E[I+Q+10]=s.z,E[I+Q+11]=j.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Pe(M,T)},n.set(o,d),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Cb(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Pb={[Wu]:"LINEAR_TONE_MAPPING",[Xu]:"REINHARD_TONE_MAPPING",[qu]:"CINEON_TONE_MAPPING",[vo]:"ACES_FILMIC_TONE_MAPPING",[Ku]:"AGX_TONE_MAPPING",[ju]:"NEUTRAL_TONE_MAPPING",[Yu]:"CUSTOM_TONE_MAPPING"};function Ib(i,e,t,n,s,r){let a=new En(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new pn;h.setAttribute("position",new dn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new dn([0,2,0,0,2,0],2));let u=new Yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $e(h,u),f=new Js(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,S=null,A=[],M=!1;this.setSize=function(T,E){a.setSize(T,E),o!==null&&o.setSize(T,E),l!==null&&l.setSize(T,E);for(let x=0;x<A.length;x++){let w=A[x];w.setSize&&w.setSize(T,E)}},this.setEffects=function(T){A=T,M=A.length>0&&A[0].isRenderPass===!0;let E=a.width,x=a.height;A.length>0&&o===null&&(o=new En(E,x,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new En(E,x,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&A.some(k=>k.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Gi(E,x),r===!0&&(c.format=ji,c.type=rr)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let k=0;k<A.length;k++){let L=A[k];L.setSize&&L.setSize(E,x),w&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(T,E){if(m||T.toneMapping===_i&&A.length===0)return!1;if(S=E,E!==null){let x=E.width,w=E.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return M===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=_i,!0},this.hasRenderPass=function(){return M},this.end=function(T,E){T.toneMapping=g,m=!0;let x=a,w=o;for(let k=0;k<A.length;k++){let L=A[k];L.enabled!==!1&&(L.render(T,w,x,E),L.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(p!==T.outputColorSpace||y!==T.toneMapping){p=T.outputColorSpace,y=T.toneMapping,u.defines={},Ze.getTransfer(p)===ht&&(u.defines.SRGB_TRANSFER="");let k=Pb[y];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(S),T.render(d,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Bg=new It,zg=new Gi(1,1),Hg=new lo(1),Gg=new ja,Vg=new Vl,Wg=new ao,yg=[],xg=[],vg=new Float32Array(16),bg=new Float32Array(9),Sg=new Float32Array(4);function da(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=yg[s];if(r===void 0&&(r=new Float32Array(s),yg[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function eh(i,e){let t=xg[e];t===void 0&&(t=new Int32Array(e),xg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Lb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function Nb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function Ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function kb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;Sg.set(n),i.uniformMatrix2fv(this.addr,!1,Sg),zt(t,n)}}function Ub(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;bg.set(n),i.uniformMatrix3fv(this.addr,!1,bg),zt(t,n)}}function Fb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;vg.set(n),i.uniformMatrix4fv(this.addr,!1,vg),zt(t,n)}}function Bb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function Hb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function Gb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function Vb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Wb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function Xb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function th(i){return i.version===0&&(i.compareFunction=ad,i.needsUpdate=!0),i}function Yb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=th(zg):r=Bg,t.setTexture2D(e||r,s)}function Kb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vg,s)}function jb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=th(Hg):r=Wg,t.setTextureCube(e||r,s)}function Zb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gg,s)}function Jb(i){switch(i){case 5126:return Lb;case 35664:return Db;case 35665:return Nb;case 35666:return Ob;case 35674:return kb;case 35675:return Ub;case 35676:return Fb;case 5124:case 35670:return Bb;case 35667:case 35671:return zb;case 35668:case 35672:return Hb;case 35669:case 35673:return Gb;case 5125:return Vb;case 36294:return Wb;case 36295:return Xb;case 36296:return qb;case 35678:case 36198:case 36298:case 36306:case 35682:return Yb;case 35679:case 36299:case 36307:return Kb;case 35680:case 36300:case 36308:case 36293:return jb;case 36289:case 36303:case 36311:case 36292:return Zb}}function $b(i,e){i.uniform1fv(this.addr,e)}function Qb(i,e){let t=da(e,this.size,2);i.uniform2fv(this.addr,t)}function eS(i,e){let t=da(e,this.size,3);i.uniform3fv(this.addr,t)}function tS(i,e){let t=da(e,this.size,4);i.uniform4fv(this.addr,t)}function nS(i,e){let t=da(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function iS(i,e){let t=da(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sS(i,e){let t=da(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rS(i,e){i.uniform1iv(this.addr,e)}function aS(i,e){i.uniform2iv(this.addr,e)}function oS(i,e){i.uniform3iv(this.addr,e)}function lS(i,e){i.uniform4iv(this.addr,e)}function cS(i,e){i.uniform1uiv(this.addr,e)}function hS(i,e){i.uniform2uiv(this.addr,e)}function uS(i,e){i.uniform3uiv(this.addr,e)}function dS(i,e){i.uniform4uiv(this.addr,e)}function fS(i,e,t){let n=this.cache,s=e.length,r=eh(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=th(zg):a=Bg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function pS(i,e,t){let n=this.cache,s=e.length,r=eh(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vg,r[a])}function mS(i,e,t){let n=this.cache,s=e.length,r=eh(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=th(Hg):a=Wg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function gS(i,e,t){let n=this.cache,s=e.length,r=eh(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Gg,r[a])}function _S(i){switch(i){case 5126:return $b;case 35664:return Qb;case 35665:return eS;case 35666:return tS;case 35674:return nS;case 35675:return iS;case 35676:return sS;case 5124:case 35670:return rS;case 35667:case 35671:return aS;case 35668:case 35672:return oS;case 35669:case 35673:return lS;case 5125:return cS;case 36294:return hS;case 36295:return uS;case 36296:return dS;case 35678:case 36198:case 36298:case 36306:case 35682:return fS;case 35679:case 36299:case 36307:return pS;case 35680:case 36300:case 36308:case 36293:return mS;case 36289:case 36303:case 36311:case 36292:return gS}}var vd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jb(t.type)}},bd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_S(t.type)}},Sd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},yd=/(\w+)(\])?(\[|\.)?/g;function Mg(i,e){i.seq.push(e),i.map[e.id]=e}function yS(i,e,t){let n=i.name,s=n.length;for(yd.lastIndex=0;;){let r=yd.exec(n),a=yd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Mg(t,c===void 0?new vd(o,i,e):new bd(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Sd(o),Mg(t,u)),t=u}}}var ua=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);yS(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function wg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var xS=37297,vS=0;function bS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ag=new Ge;function SS(i){Ze._getMatrix(Ag,Ze.workingColorSpace,i);let e=`mat3( ${Ag.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case Ya:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+bS(i.getShaderSource(e),o)}else return r}function MS(i,e){let t=SS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wS={[Wu]:"Linear",[Xu]:"Reinhard",[qu]:"Cineon",[vo]:"ACESFilmic",[Ku]:"AgX",[ju]:"Neutral",[Yu]:"Custom"};function AS(i,e){let t=wS[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jc=new D;function TS(){Ze.getLuminanceCoefficients(Jc);let i=Jc.x.toFixed(4),e=Jc.y.toFixed(4),t=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ES(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function RS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function CS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Co(i){return i!==""}function Eg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Rg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var PS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Md(i){return i.replace(PS,IS)}function IS(i,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Md(t)}var LS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cg(i){return i.replace(LS,DS)}function DS(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var NS={[er]:"SHADOWMAP_TYPE_PCF",[ra]:"SHADOWMAP_TYPE_VSM"};function OS(i){return NS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kS={[oa]:"ENVMAP_MODE_REFRACTION"};function US(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":kS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var FS={[Vu]:"ENVMAP_BLENDING_MULTIPLY",[qm]:"ENVMAP_BLENDING_MIX",[Ym]:"ENVMAP_BLENDING_ADD"};function BS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":FS[i.combine]||"ENVMAP_BLENDING_NONE"}function zS(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=OS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=US(t),u=BS(t),d=ES(t),f=RS(r),p=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Co).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Co).join(`
`),m.length>0&&(m+=`
`)):(y=[Pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),m=[Pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?je.tonemapping_pars_fragment:"",t.toneMapping!==_i?AS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,MS("linearToOutputTexel",t.outputColorSpace),TS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Co).join(`
`)),a=Md(a),a=Eg(a,t),a=Rg(a,t),o=Md(o),o=Eg(o,t),o=Rg(o,t),a=Cg(a),o=Cg(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+y+a,A=g+m+o,M=wg(s,s.VERTEX_SHADER,S),T=wg(s,s.FRAGMENT_SHADER,A);s.attachShader(p,M),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(L){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(p)||"",V=s.getShaderInfoLog(M)||"",j=s.getShaderInfoLog(T)||"",I=O.trim(),Y=V.trim(),Q=j.trim(),W=!0,ae=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,T);else{let q=Tg(s,M,"vertex"),ne=Tg(s,T,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+I+`
`+q+`
`+ne)}else I!==""?Ie("WebGLProgram: Program Info Log:",I):(Y===""||Q==="")&&(ae=!1);ae&&(L.diagnostics={runnable:W,programLog:I,vertexShader:{log:Y,prefix:y},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(M),s.deleteShader(T),x=new ua(s,p),w=CS(s,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(p,xS)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vS++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var HS=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ad(e),t.set(e,n)),n}},Ad=class{constructor(e){this.id=HS++,this.code=e,this.usedTimes=0}};function GS(i){return i===_s||i===Ao||i===To}function VS(i,e,t,n,s,r){let a=new Yr,o=new wd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,w,k,L,O,V){let j=L.fog,I=O.geometry,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||Y,Q),ae=d[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Ie("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let ne=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,se=ne!==void 0?ne.length:0,Re=0;I.morphAttributes.position!==void 0&&(Re=1),I.morphAttributes.normal!==void 0&&(Re=2),I.morphAttributes.color!==void 0&&(Re=3);let We,J,ve,Ae;if(ae){let ye=vi[ae];We=ye.vertexShader,J=ye.fragmentShader}else{We=x.vertexShader,J=x.fragmentShader;let ye=o.getVertexShaderStage(x),ft=o.getFragmentShaderStage(x);o.update(x,ye,ft),ve=ye.id,Ae=ft.id}let ke=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),qe=O.isInstancedMesh===!0,Lt=O.isBatchedMesh===!0,Fe=!!x.map,dt=!!x.matcap,_t=!!W,nt=_t&&W.isPMREMTexture===!0,Zt=!!x.aoMap,Ot=!!x.lightMap,xn=!!x.bumpMap&&x.wireframe===!1,At=!!x.normalMap,ri=!!x.displacementMap,Wt=!!x.emissiveMap,In=!!x.metalnessMap,Ln=!!x.roughnessMap,Dn=x.anisotropy>0,N=x.clearcoat>0,Nn=x.diffuseRoughness>0,Mt=x.dispersion>0,wt=x.retroreflectivity>0,_e=x.iridescence>0,kt=x.sheen>0,Ue=x.transmission>0,Ve=Dn&&!!x.anisotropyMap,R=N&&!!x.clearcoatMap,v=N&&!!x.clearcoatNormalMap,z=N&&!!x.clearcoatRoughnessMap,re=Nn&&!!x.diffuseRoughnessMap,te=_e&&!!x.iridescenceMap,he=_e&&!!x.iridescenceThicknessMap,me=kt&&!!x.sheenColorMap,K=kt&&!!x.sheenRoughnessMap,Z=!!x.specularMap,de=!!x.specularColorMap,C=!!x.specularIntensityMap,$=Ue&&!!x.transmissionMap,X=Ue&&!!x.thicknessMap,fe=!!x.gradientMap,ce=!!x.alphaMap,ue=x.alphaTest>0,Le=!!x.alphaHash,Ke=!!x.extensions,le=_i;x.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(le=i.toneMapping);let Ne=nt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ye={shaderID:ae,shaderType:x.type,shaderName:x.name,vertexShader:We,fragmentShader:J,defines:x.defines,customVertexShaderID:ve,customFragmentShaderID:Ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Lt,batchingColor:Lt&&O._colorsTexture!==null,instancing:qe,instancingColor:qe&&O.instanceColor!==null,instancingMorph:qe&&O.morphTexture!==null,outputColorSpace:ke===null?i.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Fe,matcap:dt,envMap:_t,envMapMode:_t&&W.mapping,envMapPMREM:nt,envMapMaxLod:nt?Ne.length-1:null,envMapSize:nt?Ne[0].width:null,aoMap:Zt,lightMap:Ot,bumpMap:xn,normalMap:At,displacementMap:ri,emissiveMap:Wt,normalMapObjectSpace:At&&x.normalMapType===$m,normalMapTangentSpace:At&&x.normalMapType===Kc,packedNormalMap:At&&x.normalMapType===Kc&&GS(x.normalMap.format),metalnessMap:In,roughnessMap:Ln,anisotropy:Dn,anisotropyMap:Ve,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:z,diffuseRoughness:Nn,diffuseRoughnessMap:re,dispersion:Mt,retroreflection:wt,iridescence:_e,iridescenceMap:te,iridescenceThicknessMap:he,sheen:kt,sheenColorMap:me,sheenRoughnessMap:K,specularMap:Z,specularColorMap:de,specularIntensityMap:C,transmission:Ue,transmissionMap:$,thicknessMap:X,gradientMap:fe,opaque:x.transparent===!1&&x.blending===aa&&x.alphaToCoverage===!1,alphaMap:ce,alphaTest:ue,alphaHash:Le,combine:x.combine,mapUv:Fe&&f(x.map.channel),aoMapUv:Zt&&f(x.aoMap.channel),lightMapUv:Ot&&f(x.lightMap.channel),bumpMapUv:xn&&f(x.bumpMap.channel),normalMapUv:At&&f(x.normalMap.channel),displacementMapUv:ri&&f(x.displacementMap.channel),emissiveMapUv:Wt&&f(x.emissiveMap.channel),metalnessMapUv:In&&f(x.metalnessMap.channel),roughnessMapUv:Ln&&f(x.roughnessMap.channel),anisotropyMapUv:Ve&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(x.sheenRoughnessMap.channel),specularMapUv:Z&&f(x.specularMap.channel),specularColorMapUv:de&&f(x.specularColorMap.channel),specularIntensityMapUv:C&&f(x.specularIntensityMap.channel),transmissionMapUv:$&&f(x.transmissionMap.channel),thicknessMapUv:X&&f(x.thicknessMap.channel),alphaMapUv:ce&&f(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(At||Dn),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!I.attributes.uv&&(Fe||ce),fog:!!j,useFog:x.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&At===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Re,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:V.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Fe&&x.map.isVideoTexture===!0&&Ze.getTransfer(x.map.colorSpace)===ht,decodeVideoTextureEmissive:Wt&&x.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(x.emissiveMap.colorSpace)===ht,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===zn,flipSided:x.side===_n,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ke&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&x.extensions.multiDraw===!0||Lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function y(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let k in x.defines)w.push(k),w.push(x.defines[k]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let w=d[x.type],k;if(w){let L=vi[w];k=ug.clone(L.uniforms)}else k=x.uniforms;return k}function A(x,w){let k=h.get(w);return k!==void 0?++k.usedTimes:(k=new zS(i,w,x,s),c.push(k),h.set(w,k)),k}function M(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:S,acquireProgram:A,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:E}}function WS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function XS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ig(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,y,m,g){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:g},i[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=p,S.materialVariant=a(d),S.groupOrder=y,S.renderOrder=d.renderOrder,S.z=m,S.group=g),e++,S}function l(d,f,p,y,m,g,S){S.reversedDepth===!0&&(m=-m);let A=o(d,f,p,y,m,g);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):t.push(A)}function c(d,f,p,y,m,g){let S=o(d,f,p,y,m,g);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):t.unshift(S)}function h(d,f){t.length>1&&t.sort(d||XS),n.length>1&&n.sort(f||Ig),s.length>1&&s.sort(f||Ig)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function qS(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Lg,i.set(n,[a])):s>=r.length?(a=new Lg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function YS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Me};break;case"SpotLight":t={position:new D,direction:new D,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function KS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var jS=0;function ZS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function JS(i){let e=new YS,t=KS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Oe,a=new Oe;function o(c){let h=0,u=0,d=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let f=0,p=0,y=0,m=0,g=0,S=0,A=0,M=0,T=0,E=0,x=0,w=0,k=0,L=0;c.sort(ZS);for(let V=0,j=c.length;V<j;V++){let I=c[V],Y=I.color,Q=I.intensity,W=I.distance,ae=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===_s?ae=I.shadow.map.texture:ae=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=Y.r*Q,u+=Y.g*Q,d+=Y.b*Q;else if(I.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(I.sh.coefficients[q],Q);L++}else if(I.isSunLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ne=I.shadow,se=t.get(I);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),n.sunShadow[p]=se,n.sunShadowMap[p]=ae;let Re=ne.getViewportCount();for(let We=0;We<Re;We++)n.sunShadowMatrix[y+We]=ne.getMatrix(We),n.sunShadowCascade[y+We]=ne._cascadeData[We];y+=Re,p++}n.sun[f]=q,f++}else if(I.isDirectionalLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ne=I.shadow,se=t.get(I);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,n.directionalShadow[m]=se,n.directionalShadowMap[m]=ae,n.directionalShadowMatrix[m]=I.shadow.matrix,T++}n.directional[m]=q,m++}else if(I.isSpotLight){let q=e.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(Y).multiplyScalar(Q),q.distance=W,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,n.spot[S]=q;let ne=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,ne.updateMatrices(I),I.castShadow&&k++),n.spotLightMatrix[S]=ne.matrix,I.castShadow){let se=t.get(I);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,n.spotShadow[S]=se,n.spotShadowMap[S]=ae,x++}S++}else if(I.isRectAreaLight){let q=e.get(I);q.color.copy(Y).multiplyScalar(Q),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),n.rectArea[A]=q,A++}else if(I.isPointLight){let q=e.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){let ne=I.shadow,se=t.get(I);se.shadowIntensity=ne.intensity,se.shadowBias=ne.bias,se.shadowNormalBias=ne.normalBias,se.shadowRadius=ne.radius,se.shadowMapSize=ne.mapSize,se.shadowCameraNear=ne.camera.near,se.shadowCameraFar=ne.camera.far,n.pointShadow[g]=se,n.pointShadowMap[g]=ae,n.pointShadowMatrix[g]=I.shadow.matrix,E++}n.point[g]=q,g++}else if(I.isHemisphereLight){let q=e.get(I);q.skyColor.copy(I.color).multiplyScalar(Q),q.groundColor.copy(I.groundColor).multiplyScalar(Q),n.hemi[M]=q,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let O=n.hash;(O.sunLength!==f||O.directionalLength!==m||O.pointLength!==g||O.spotLength!==S||O.rectAreaLength!==A||O.hemiLength!==M||O.numSunShadows!==p||O.numDirectionalShadows!==T||O.numPointShadows!==E||O.numSpotShadows!==x||O.numSpotMaps!==w||O.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=m,n.spot.length=S,n.rectArea.length=A,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-k,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=L,O.sunLength=f,O.directionalLength=m,O.pointLength=g,O.spotLength=S,O.rectAreaLength=A,O.hemiLength=M,O.numSunShadows=p,O.numDirectionalShadows=T,O.numPointShadows=E,O.numSpotShadows=x,O.numSpotMaps=w,O.numLightProbes=L,n.version=jS++)}function l(c,h){let u=0,d=0,f=0,p=0,y=0,m=0,g=h.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){let M=c[S];if(M.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(M.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Dg(i){let e=new JS(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $S(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Dg(i),e.set(s,[o])):r>=a.length?(o=new Dg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var QS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eM=`uniform sampler2D shadow_pass;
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
}`,tM=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],nM=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Ng=new Oe,Ro=new D,xd=new D;function iM(i,e,t){let n=new fs,s=new Pe,r=new Pe,a=new pt,o=new Kl,l=new jl,c={},h=t.maxTextureSize,u={[gi]:_n,[_n]:gi,[zn]:zn},d=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:QS,fragmentShader:eM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new pn;p.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new $e(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let g=this.type;this.render=function(E,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Em&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);let k=i.getRenderTarget(),L=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),V=i.state;V.setBlending(tr),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let j=g!==this.type;j&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(Y=>Y.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,Y=E.length;I<Y;I++){let Q=E[I],W=Q.shadow;if(W===void 0){Ie("WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ae=W.getFrameExtents();s.multiply(ae),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,W.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||j===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===ra){if(Q.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new En(s.x,s.y,{format:_s,type:Zn,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),W.map.texture.name=Q.name+".shadowMap",W.map.depthTexture=new Gi(s.x,s.y,Cn),W.map.depthTexture.name=Q.name+".shadowMapDepth",W.map.depthTexture.format=Bi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Pt,W.map.depthTexture.magFilter=Pt}else Q.isPointLight?(W.map=new Po(s.x),W.map.depthTexture=new lo(s.x,jn)):(W.map=new En(s.x,s.y),W.map.depthTexture=new Gi(s.x,s.y,jn)),W.map.depthTexture.name=Q.name+".shadowMap",W.map.depthTexture.format=Bi,this.type===er?(W.map.depthTexture.compareFunction=q?rd:sd,W.map.depthTexture.minFilter=Ft,W.map.depthTexture.magFilter=Ft):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Pt,W.map.depthTexture.magFilter=Pt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let ne=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Q.isPointLight!==!0&&W.updateMatrices(Q,w);let se=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:w.layers;for(let Re=0;Re<ne;Re++){let We=W.getCamera(Re);if(Q.isPointLight){let J=W.camera,ve=W.matrix,Ae=Q.distance||J.far;Ae!==J.far&&(J.far=Ae,J.updateProjectionMatrix()),Ro.setFromMatrixPosition(Q.matrixWorld),J.position.copy(Ro),xd.copy(J.position),xd.add(tM[Re]),J.up.copy(nM[Re]),J.lookAt(xd),J.updateMatrixWorld(),ve.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Ng.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Ng,J.coordinateSystem,J.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Re),i.clear();else{Re===0&&(i.setRenderTarget(W.map),i.clear());let J=W.getViewport(Re);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),V.viewport(a)}n=W.getFrustum(Re),M(x,w,We,Q,se,this.type)}W.isPointLightShadow!==!0&&this.type===ra&&S(W,w),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(k,L,O)};function S(E,x){let w=e.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new En(s.x,s.y,{format:_s,type:Zn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,w,d,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,w,f,y,null)}function A(E,x,w,k){let L=null,O=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)L=O;else if(L=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=L.uuid,j=x.uuid,I=c[V];I===void 0&&(I={},c[V]=I);let Y=I[j];Y===void 0&&(Y=L.clone(),I[j]=Y,x.addEventListener("dispose",T)),L=Y}if(L.visible=x.visible,L.wireframe=x.wireframe,k===ra?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:u[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,w.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let V=i.properties.get(L);V.light=w}return L}function M(E,x,w,k,L,O){if(E.visible===!1)return;if(E.layers.test(L)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&O===ra)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let I=e.update(E),Y=E.material;if(Array.isArray(Y)){let Q=I.groups;for(let W=0,ae=Q.length;W<ae;W++){let q=Q[W],ne=Y[q.materialIndex];if(ne&&ne.visible){let se=A(E,ne,k,O);E.onBeforeShadow(i,E,x,w,I,se,q),i.renderBufferDirect(w,null,I,se,E,q),E.onAfterShadow(i,E,x,w,I,se,q)}}}else if(Y.visible){let Q=A(E,Y,k,O);E.onBeforeShadow(i,E,x,w,I,Q,null),i.renderBufferDirect(w,null,I,Q,E,null),E.onAfterShadow(i,E,x,w,I,Q,null)}}let j=E.children;for(let I=0,Y=j.length;I<Y;I++)M(j[I],x,w,k,L,O)}function T(E){E.target.removeEventListener("dispose",T);for(let w in c){let k=c[w],L=E.target.uuid;L in k&&(k[L].dispose(),delete k[L])}}}function sM(i,e){function t(){let C=!1,$=new pt,X=null,fe=new pt(0,0,0,0);return{setMask:function(ce){X!==ce&&!C&&(i.colorMask(ce,ce,ce,ce),X=ce)},setLocked:function(ce){C=ce},setClear:function(ce,ue,Le,Ke,le){le===!0&&(ce*=Ke,ue*=Ke,Le*=Ke),$.set(ce,ue,Le,Ke),fe.equals($)===!1&&(i.clearColor(ce,ue,Le,Ke),fe.copy($))},reset:function(){C=!1,X=null,fe.set(-1,0,0,0)}}}function n(){let C=!1,$=!1,X=null,fe=null,ce=null;return{setReversed:function(ue){if($!==ue){let Le=e.get("EXT_clip_control");ue?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),$=ue;let Ke=ce;ce=null,this.setClear(Ke)}},getReversed:function(){return $},setTest:function(ue){ue?be(i.DEPTH_TEST):qe(i.DEPTH_TEST)},setMask:function(ue){X!==ue&&!C&&(i.depthMask(ue),X=ue)},setFunc:function(ue){if($&&(ue=lg[ue]),fe!==ue){switch(ue){case Nl:i.depthFunc(i.NEVER);break;case Ol:i.depthFunc(i.ALWAYS);break;case kl:i.depthFunc(i.LESS);break;case Hr:i.depthFunc(i.LEQUAL);break;case Ul:i.depthFunc(i.EQUAL);break;case Fl:i.depthFunc(i.GEQUAL);break;case Bl:i.depthFunc(i.GREATER);break;case zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=ue}},setLocked:function(ue){C=ue},setClear:function(ue){ce!==ue&&(ce=ue,$&&(ue=1-ue),i.clearDepth(ue))},reset:function(){C=!1,X=null,fe=null,ce=null,$=!1}}}function s(){let C=!1,$=null,X=null,fe=null,ce=null,ue=null,Le=null,Ke=null,le=null;return{setTest:function(Ne){C||(Ne?be(i.STENCIL_TEST):qe(i.STENCIL_TEST))},setMask:function(Ne){$!==Ne&&!C&&(i.stencilMask(Ne),$=Ne)},setFunc:function(Ne,Ye,ye){(X!==Ne||fe!==Ye||ce!==ye)&&(i.stencilFunc(Ne,Ye,ye),X=Ne,fe=Ye,ce=ye)},setOp:function(Ne,Ye,ye){(ue!==Ne||Le!==Ye||Ke!==ye)&&(i.stencilOp(Ne,Ye,ye),ue=Ne,Le=Ye,Ke=ye)},setLocked:function(Ne){C=Ne},setClear:function(Ne){le!==Ne&&(i.clearStencil(Ne),le=Ne)},reset:function(){C=!1,$=null,X=null,fe=null,ce=null,ue=null,Le=null,Ke=null,le=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],y=null,m=!1,g=null,S=null,A=null,M=null,T=null,E=null,x=null,w=new Me(0,0,0),k=0,L=!1,O=null,V=null,j=null,I=null,Y=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ae=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=ae>=1):q.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=ae>=2);let ne=null,se={},Re=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),J=new pt().fromArray(Re),ve=new pt().fromArray(We);function Ae(C,$,X,fe){let ce=new Uint8Array(4),ue=i.createTexture();i.bindTexture(C,ue),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<X;Le++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D($+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return ue}let ke={};ke[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(i.DEPTH_TEST),a.setFunc(Hr),xn(!1),At(Uu),be(i.CULL_FACE),Zt(tr);function be(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function qe(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Lt(C,$){return d[C]!==$?(i.bindFramebuffer(C,$),d[C]=$,C===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=$),C===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Fe(C,$){let X=p,fe=!1;if(C){X=f.get($),X===void 0&&(X=[],f.set($,X));let ce=C.textures;if(X.length!==ce.length||X[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Le=ce.length;ue<Le;ue++)X[ue]=i.COLOR_ATTACHMENT0+ue;X.length=ce.length,fe=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,fe=!0);fe&&i.drawBuffers(X)}function dt(C){return y!==C?(i.useProgram(C),y=C,!0):!1}let _t={[nr]:i.FUNC_ADD,[Cm]:i.FUNC_SUBTRACT,[Pm]:i.FUNC_REVERSE_SUBTRACT};_t[Im]=i.MIN,_t[Lm]=i.MAX;let nt={[Dm]:i.ZERO,[Nm]:i.ONE,[Om]:i.SRC_COLOR,[Hu]:i.SRC_ALPHA,[Hm]:i.SRC_ALPHA_SATURATE,[Bm]:i.DST_COLOR,[Um]:i.DST_ALPHA,[km]:i.ONE_MINUS_SRC_COLOR,[Gu]:i.ONE_MINUS_SRC_ALPHA,[zm]:i.ONE_MINUS_DST_COLOR,[Fm]:i.ONE_MINUS_DST_ALPHA,[Gm]:i.CONSTANT_COLOR,[Vm]:i.ONE_MINUS_CONSTANT_COLOR,[Wm]:i.CONSTANT_ALPHA,[Xm]:i.ONE_MINUS_CONSTANT_ALPHA};function Zt(C,$,X,fe,ce,ue,Le,Ke,le,Ne){if(C===tr){m===!0&&(qe(i.BLEND),m=!1);return}if(m===!1&&(be(i.BLEND),m=!0),C!==Rm){if(C!==g||Ne!==L){if((S!==nr||T!==nr)&&(i.blendEquation(i.FUNC_ADD),S=nr,T=nr),Ne)switch(C){case aa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fu:i.blendFunc(i.ONE,i.ONE);break;case Bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Be("WebGLState: Invalid blending: ",C);break}else switch(C){case aa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bu:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zu:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",C);break}A=null,M=null,E=null,x=null,w.set(0,0,0),k=0,g=C,L=Ne}return}ce=ce||$,ue=ue||X,Le=Le||fe,($!==S||ce!==T)&&(i.blendEquationSeparate(_t[$],_t[ce]),S=$,T=ce),(X!==A||fe!==M||ue!==E||Le!==x)&&(i.blendFuncSeparate(nt[X],nt[fe],nt[ue],nt[Le]),A=X,M=fe,E=ue,x=Le),(Ke.equals(w)===!1||le!==k)&&(i.blendColor(Ke.r,Ke.g,Ke.b,le),w.copy(Ke),k=le),g=C,L=!1}function Ot(C,$){C.side===zn?qe(i.CULL_FACE):be(i.CULL_FACE);let X=C.side===_n;$&&(X=!X),xn(X),C.blending===aa&&C.transparent===!1?Zt(tr):Zt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let fe=C.stencilWrite;o.setTest(fe),fe&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Wt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function xn(C){O!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),O=C)}function At(C){C!==Am?(be(i.CULL_FACE),C!==V&&(C===Uu?i.cullFace(i.BACK):C===Tm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qe(i.CULL_FACE),V=C}function ri(C){C!==j&&(W&&i.lineWidth(C),j=C)}function Wt(C,$,X){C?(be(i.POLYGON_OFFSET_FILL),(I!==$||Y!==X)&&(I=$,Y=X,a.getReversed()&&($=-$,X=-X),i.polygonOffset($,X))):qe(i.POLYGON_OFFSET_FILL)}function In(C){C?be(i.SCISSOR_TEST):qe(i.SCISSOR_TEST)}function Ln(C){C===void 0&&(C=i.TEXTURE0+Q-1),ne!==C&&(i.activeTexture(C),ne=C)}function Dn(C,$,X){X===void 0&&(ne===null?X=i.TEXTURE0+Q-1:X=ne);let fe=se[X];fe===void 0&&(fe={type:void 0,texture:void 0},se[X]=fe),(fe.type!==C||fe.texture!==$)&&(ne!==X&&(i.activeTexture(X),ne=X),i.bindTexture(C,$||ke[C]),fe.type=C,fe.texture=$)}function N(){let C=se[ne];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Nn(){try{i.compressedTexImage2D(...arguments)}catch(C){Be("WebGLState:",C)}}function Mt(){try{i.compressedTexImage3D(...arguments)}catch(C){Be("WebGLState:",C)}}function wt(){try{i.texSubImage2D(...arguments)}catch(C){Be("WebGLState:",C)}}function _e(){try{i.texSubImage3D(...arguments)}catch(C){Be("WebGLState:",C)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Be("WebGLState:",C)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Be("WebGLState:",C)}}function Ve(){try{i.texStorage2D(...arguments)}catch(C){Be("WebGLState:",C)}}function R(){try{i.texStorage3D(...arguments)}catch(C){Be("WebGLState:",C)}}function v(){try{i.texImage2D(...arguments)}catch(C){Be("WebGLState:",C)}}function z(){try{i.texImage3D(...arguments)}catch(C){Be("WebGLState:",C)}}function re(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function te(C,$){u[C]!==$&&(i.pixelStorei(C,$),u[C]=$)}function he(C){J.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),J.copy(C))}function me(C){ve.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),ve.copy(C))}function K(C,$){let X=c.get($);X===void 0&&(X=new WeakMap,c.set($,X));let fe=X.get(C);fe===void 0&&(fe=i.getUniformBlockIndex($,C.name),i.uniformBlockBinding($,fe,fe),X.set(C,fe))}function Z(C,$,X){let ce=c.get($).get(C);l[ce]!==X&&(i.bindBufferBase(i.UNIFORM_BUFFER,ce,X),l[ce]=X)}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ne=null,se={},d={},l={},f=new WeakMap,p=[],y=null,m=!1,g=null,S=null,A=null,M=null,T=null,E=null,x=null,w=new Me(0,0,0),k=0,L=!1,O=null,V=null,j=null,I=null,Y=null,J.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:qe,bindFramebuffer:Lt,drawBuffers:Fe,useProgram:dt,setBlending:Zt,setMaterial:Ot,setFlipSided:xn,setCullFace:At,setLineWidth:ri,setPolygonOffset:Wt,setScissorTest:In,activeTexture:Ln,bindTexture:Dn,unbindTexture:N,compressedTexImage2D:Nn,compressedTexImage3D:Mt,texImage2D:v,texImage3D:z,pixelStorei:te,getParameter:re,updateUBOMapping:K,uniformBlockBinding:Z,texStorage2D:Ve,texStorage3D:R,texSubImage2D:wt,texSubImage3D:_e,compressedTexSubImage2D:kt,compressedTexSubImage3D:Ue,scissor:he,viewport:me,reset:de}}function rM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,y=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,v){return m?new OffscreenCanvas(R,v):Wr("canvas")}function S(R,v,z){let re=1,te=Ve(R);if((te.width>z||te.height>z)&&(re=z/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let he=Math.floor(re*te.width),me=Math.floor(re*te.height);d===void 0&&(d=g(he,me));let K=v?g(he,me):d;return K.width=he,K.height=me,K.getContext("2d").drawImage(R,0,0,he,me),Ie("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+he+"x"+me+")."),K}else return"data"in R&&Ie("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),R;return R}function A(R){return R.generateMipmaps}function M(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(R,v,z,re,te,he=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let me;re&&(me=e.get("EXT_texture_norm16"),me||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=v;if(v===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8),z===i.UNSIGNED_SHORT&&me&&(K=me.R16_EXT),z===i.SHORT&&me&&(K=me.R16_SNORM_EXT)),v===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),v===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8),z===i.UNSIGNED_SHORT&&me&&(K=me.RG16_EXT),z===i.SHORT&&me&&(K=me.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),v===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),v===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),v===i.RGB&&(z===i.UNSIGNED_SHORT&&me&&(K=me.RGB16_EXT),z===i.SHORT&&me&&(K=me.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),v===i.RGBA){let Z=he?Ya:Ze.getTransfer(te);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=Z===ht?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&me&&(K=me.RGBA16_EXT),z===i.SHORT&&me&&(K=me.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(R,v){let z;return R?v===null||v===jn||v===rr?z=i.DEPTH24_STENCIL8:v===Cn?z=i.DEPTH32F_STENCIL8:v===ca&&(z=i.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===jn||v===rr?z=i.DEPTH_COMPONENT24:v===Cn?z=i.DEPTH_COMPONENT32F:v===ca&&(z=i.DEPTH_COMPONENT16),z}function w(R,v){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pt&&R.minFilter!==Ft?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function k(R){let v=new WeakRef(R);n.get(R).__ref=v,p.add(v),y.register(R,v,v)}function L(R){let v=n.get(R).__ref;v!==void 0&&(p.delete(v),y.unregister(v))}function O(R){j(R.target)}function V(R){I(R.target)}function j(R){R.removeEventListener("dispose",O),L(R),Q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function I(R){R.removeEventListener("dispose",V),L(R),ae(R)}function Y(){for(let R of p){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?I(v):j(v))}p.clear(),u.clear()}function Q(R){let v=n.get(R);if(v.__webglInit===void 0)return;let z=R.source,re=f.get(z);if(re){let te=re[v.__cacheKey];te.usedTimes--,te.usedTimes===0&&W(R),Object.keys(re).length===0&&f.delete(z)}n.remove(R)}function W(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let z=R.source,re=f.get(z);delete re[v.__cacheKey],a.memory.textures--}function ae(R){let v=n.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&j(z),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(v.__webglFramebuffer[te]))for(let he=0;he<v.__webglFramebuffer[te].length;he++)i.deleteFramebuffer(v.__webglFramebuffer[te][he]);else i.deleteFramebuffer(v.__webglFramebuffer[te]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[te])}else{if(Array.isArray(v.__webglFramebuffer))for(let te=0;te<v.__webglFramebuffer.length;te++)i.deleteFramebuffer(v.__webglFramebuffer[te]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let te=0;te<v.__webglColorRenderbuffer.length;te++)v.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[te]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let re=R.textures;for(let te=0,he=re.length;te<he;te++){let me=n.get(re[te]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(re[te])}n.remove(R)}let q=0;function ne(){q=0}function se(){return q}function Re(R){q=R}function We(){let R=q;return R>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function J(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function ve(R,v){let z=n.get(R);if(R.isVideoTexture&&kt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let re=R.image;if(re===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(z,R,v);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+v)}function Ae(R,v){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Ot(z,R,v);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+v)}function ke(R,v){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){Ot(z,R,v);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+v)}function be(R,v){let z=n.get(R);if(R.version>0&&z.__version!==R.version){xn(z,R,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+v)}let qe={[us]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[Gr]:i.MIRRORED_REPEAT},Lt={[Pt]:i.NEAREST,[oc]:i.NEAREST_MIPMAP_NEAREST,[sr]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[la]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},Fe={[eg]:i.NEVER,[ad]:i.ALWAYS,[tg]:i.LESS,[sd]:i.LEQUAL,[ng]:i.EQUAL,[rd]:i.GEQUAL,[ig]:i.GREATER,[sg]:i.NOTEQUAL};function dt(R,v){if(v.type===Cn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Ft||v.magFilter===la||v.magFilter===sr||v.magFilter===Hn||v.minFilter===Ft||v.minFilter===la||v.minFilter===sr||v.minFilter===Hn)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,qe[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,qe[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,qe[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Lt[v.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Lt[v.minFilter]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Fe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Pt||v.minFilter!==sr&&v.minFilter!==Hn||v.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function _t(R,v){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",O),k(v));let re=v.source,te=f.get(re);te===void 0&&(te={},f.set(re,te));let he=J(v);if(he!==R.__cacheKey){te[he]===void 0&&(te[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),te[he].usedTimes++;let me=te[R.__cacheKey];me!==void 0&&(te[R.__cacheKey].usedTimes--,me.usedTimes===0&&W(v)),R.__cacheKey=he,R.__webglTexture=te[he].texture}return z}function nt(R,v,z){return Math.floor(Math.floor(R/z)/v)}function Zt(R,v,z,re){let he=R.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,z,re,v.data);else{he.sort((C,$)=>C.start-$.start);let me=0;for(let C=1;C<he.length;C++){let $=he[me],X=he[C],fe=$.start+$.count,ce=nt(X.start,v.width,4),ue=nt($.start,v.width,4);X.start<=fe+1&&ce===ue&&nt(X.start+X.count-1,v.width,4)===ce?$.count=Math.max($.count,X.start+X.count-$.start):(++me,he[me]=X)}he.length=me+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let C=0,$=he.length;C<$;C++){let X=he[C],fe=Math.floor(X.start/4),ce=Math.ceil(X.count/4),ue=fe%v.width,Le=Math.floor(fe/v.width),Ke=ce,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(i.TEXTURE_2D,0,ue,Le,Ke,le,z,re,v.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function Ot(R,v,z){let re=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(re=i.TEXTURE_3D);let te=_t(R,v),he=v.source;t.bindTexture(re,R.__webglTexture,i.TEXTURE0+z);let me=n.get(he);if(he.version!==me.__version||te===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let le=Ze.getPrimaries(Ze.workingColorSpace),Ne=v.colorSpace===Zi?null:Ze.getPrimaries(v.colorSpace),Ye=v.colorSpace===Zi||le===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=S(v.image,!1,s.maxTextureSize);Z=Ue(v,Z);let de=r.convert(v.format,v.colorSpace),C=r.convert(v.type),$=E(v.internalFormat,de,C,v.normalized,v.colorSpace,v.isVideoTexture);dt(re,v);let X,fe=v.mipmaps,ce=v.isVideoTexture!==!0,ue=me.__version===void 0||te===!0,Le=he.dataReady,Ke=w(v,Z);if(v.isDepthTexture)$=x(v.format===ji,v.type),ue&&(ce?t.texStorage2D(i.TEXTURE_2D,1,$,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,$,Z.width,Z.height,0,de,C,null));else if(v.isDataTexture)if(fe.length>0){ce&&ue&&t.texStorage2D(i.TEXTURE_2D,Ke,$,fe[0].width,fe[0].height);for(let le=0,Ne=fe.length;le<Ne;le++)X=fe[le],ce?Le&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,X.width,X.height,de,C,X.data):t.texImage2D(i.TEXTURE_2D,le,$,X.width,X.height,0,de,C,X.data);v.generateMipmaps=!1}else ce?(ue&&t.texStorage2D(i.TEXTURE_2D,Ke,$,Z.width,Z.height),Le&&Zt(v,Z,de,C)):t.texImage2D(i.TEXTURE_2D,0,$,Z.width,Z.height,0,de,C,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ce&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,$,fe[0].width,fe[0].height,Z.depth);for(let le=0,Ne=fe.length;le<Ne;le++)if(X=fe[le],v.format!==Gn)if(de!==null)if(ce){if(Le)if(v.layerUpdates.size>0){let Ye=_d(X.width,X.height,v.format,v.type);for(let ye of v.layerUpdates){let ft=X.data.subarray(ye*Ye/X.data.BYTES_PER_ELEMENT,(ye+1)*Ye/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,ye,X.width,X.height,1,de,ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,X.width,X.height,Z.depth,de,X.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,$,X.width,X.height,Z.depth,0,X.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,X.width,X.height,Z.depth,de,C,X.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,$,X.width,X.height,Z.depth,0,de,C,X.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ce&&ue&&t.texStorage2D(i.TEXTURE_2D,Ke,$,fe[0].width,fe[0].height);for(let le=0,Ne=fe.length;le<Ne;le++)X=fe[le],v.format!==Gn?de!==null?ce?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,X.width,X.height,de,X.data):t.compressedTexImage2D(i.TEXTURE_2D,le,$,X.width,X.height,0,X.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Le&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,X.width,X.height,de,C,X.data):t.texImage2D(i.TEXTURE_2D,le,$,X.width,X.height,0,de,C,X.data)}else if(v.isDataArrayTexture)if(ce){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,$,Z.width,Z.height,Z.depth),Le)if(v.layerUpdates.size>0){let le=_d(Z.width,Z.height,v.format,v.type);for(let Ne of v.layerUpdates){let Ye=Z.data.subarray(Ne*le/Z.data.BYTES_PER_ELEMENT,(Ne+1)*le/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ne,Z.width,Z.height,1,de,C,Ye)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,de,C,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,Z.width,Z.height,Z.depth,0,de,C,Z.data);else if(v.isData3DTexture)ce?(ue&&t.texStorage3D(i.TEXTURE_3D,Ke,$,Z.width,Z.height,Z.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,de,C,Z.data)):t.texImage3D(i.TEXTURE_3D,0,$,Z.width,Z.height,Z.depth,0,de,C,Z.data);else if(v.isFramebufferTexture){if(ue)if(ce)t.texStorage2D(i.TEXTURE_2D,Ke,$,Z.width,Z.height);else{let le=Z.width,Ne=Z.height;for(let Ye=0;Ye<Ke;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,$,le,Ne,0,de,C,null),le>>=1,Ne>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),Z.parentNode!==le){le.appendChild(Z),u.add(v),le.onpaint=Ne=>{let Ye=Ne.changedElements;for(let ye of u)Ye.includes(ye.image)&&(ye.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{let Ye=i.RGBA,ye=i.RGBA,ft=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ye,ye,ft,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ce&&ue){let le=Ve(fe[0]);t.texStorage2D(i.TEXTURE_2D,Ke,$,le.width,le.height)}for(let le=0,Ne=fe.length;le<Ne;le++)X=fe[le],ce?Le&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,de,C,X):t.texImage2D(i.TEXTURE_2D,le,$,de,C,X);v.generateMipmaps=!1}else if(ce){if(ue){let le=Ve(Z);t.texStorage2D(i.TEXTURE_2D,Ke,$,le.width,le.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,C,Z)}else t.texImage2D(i.TEXTURE_2D,0,$,de,C,Z);A(v)&&v.mipmapsAutoUpdate===!0&&M(re),me.__version=he.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function xn(R,v,z){if(v.image.length!==6)return;let re=_t(R,v),te=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let he=n.get(te);if(te.version!==he.__version||re===!0){t.activeTexture(i.TEXTURE0+z);let me=Ze.getPrimaries(Ze.workingColorSpace),K=v.colorSpace===Zi?null:Ze.getPrimaries(v.colorSpace),Z=v.colorSpace===Zi||me===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let de=v.isCompressedTexture||v.image[0].isCompressedTexture,C=v.image[0]&&v.image[0].isDataTexture,$=[];for(let ye=0;ye<6;ye++)!de&&!C?$[ye]=S(v.image[ye],!0,s.maxCubemapSize):$[ye]=C?v.image[ye].image:v.image[ye],$[ye]=Ue(v,$[ye]);let X=$[0],fe=r.convert(v.format,v.colorSpace),ce=r.convert(v.type),ue=E(v.internalFormat,fe,ce,v.normalized,v.colorSpace),Le=v.isVideoTexture!==!0,Ke=he.__version===void 0||re===!0,le=te.dataReady,Ne=w(v,X);dt(i.TEXTURE_CUBE_MAP,v);let Ye;if(v.isDepthTexture){if(ue=x(v.format===ji,v.type),Ke)if(Le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,X.width,X.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ue,X.width,X.height,0,fe,ce,null)}else if(de){Le&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,ue,X.width,X.height);for(let ye=0;ye<6;ye++){Ye=$[ye].mipmaps;for(let ft=0;ft<Ye.length;ft++){let Xt=Ye[ft];v.format!==Gn?fe!==null?Le?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ft,0,0,Xt.width,Xt.height,fe,Xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ft,ue,Xt.width,Xt.height,0,Xt.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ft,0,0,Xt.width,Xt.height,fe,ce,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ft,ue,Xt.width,Xt.height,0,fe,ce,Xt.data)}}}else{if(Ye=v.mipmaps,Le&&Ke){Ye.length>0&&Ne++;let ye=Ve($[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,ue,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(C){Le?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,$[ye].width,$[ye].height,fe,ce,$[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ue,$[ye].width,$[ye].height,0,fe,ce,$[ye].data);for(let ft=0;ft<Ye.length;ft++){let ts=Ye[ft].image[ye].image;Le?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ft+1,0,0,ts.width,ts.height,fe,ce,ts.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ft+1,ue,ts.width,ts.height,0,fe,ce,ts.data)}}else{Le?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,fe,ce,$[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ue,fe,ce,$[ye]);for(let ft=0;ft<Ye.length;ft++){let Xt=Ye[ft];Le?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ft+1,0,0,fe,ce,Xt.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ft+1,ue,fe,ce,Xt.image[ye])}}}A(v)&&v.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),he.__version=te.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function At(R,v,z,re,te,he){let me=r.convert(z.format,z.colorSpace),K=r.convert(z.type),Z=E(z.internalFormat,me,K,z.normalized,z.colorSpace),de=n.get(v),C=n.get(z);if(C.__renderTarget=v,!de.__hasExternalTextures){let $=Math.max(1,v.width>>he),X=Math.max(1,v.height>>he);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,he,Z,$,X,v.depth,0,me,K,null):t.texImage2D(te,he,Z,$,X,0,me,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),_e(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,te,C.__webglTexture,0,wt(v)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,te,C.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ri(R,v,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let re=v.depthTexture,te=re&&re.isDepthTexture?re.type:null,he=x(v.stencilBuffer,te),me=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(v),he,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(v),he,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,he,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,R)}else{let re=v.textures;for(let te=0;te<re.length;te++){let he=re[te],me=r.convert(he.format,he.colorSpace),K=r.convert(he.type),Z=E(he.internalFormat,me,K,he.normalized,he.colorSpace);_e(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(v),Z,v.width,v.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(v),Z,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Z,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Wt(R,v,z){let re=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(v.depthTexture);te.__renderTarget=v;let he=re?v.depthTexture.image[0]:v.depthTexture.image;(!te.__webglTexture||he.width!==v.width||he.height!==v.height)&&(he.width=v.width,he.height=v.height,v.depthTexture.needsUpdate=!0),re?be(v.depthTexture,0):ve(v.depthTexture,0);let me=te.__webglTexture,K=wt(v),Z=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,de=v.depthTexture.format===ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Bi)_e(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,Z,me,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,de,Z,me,0);else if(v.depthTexture.format===ji)_e(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,Z,me,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,de,Z,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function In(R){let v=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let re=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),re){let te=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),v.__depthDisposeCallback=te}v.__boundDepthTexture=re}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let re=0;re<6;re++)Wt(v.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?Wt(v.__webglFramebuffer[0],R,0):Wt(v.__webglFramebuffer,R,0);else if(z){v.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[re]),v.__webglDepthbuffer[re]===void 0)v.__webglDepthbuffer[re]=i.createRenderbuffer(),ri(v.__webglDepthbuffer[re],R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,he)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ri(v.__webglDepthbuffer,R,!1);else{let te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ln(R,v,z){let re=n.get(R);v!==void 0&&At(re.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&In(R)}function Dn(R){let v=R.texture,z=n.get(R),re=n.get(v);R.addEventListener("dispose",V),k(R);let te=R.textures,he=R.isWebGLCubeRenderTarget===!0,me=te.length>1;if(me||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=v.version,a.memory.textures++),he){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(v.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let Z=0;Z<v.mipmaps.length;Z++)z.__webglFramebuffer[K][Z]=i.createFramebuffer()}else z.__webglFramebuffer[K]=i.createFramebuffer()}else{if(v.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<v.mipmaps.length;K++)z.__webglFramebuffer[K]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(me)for(let K=0,Z=te.length;K<Z;K++){let de=n.get(te[K]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&_e(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<te.length;K++){let Z=te[K];z.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[K]);let de=r.convert(Z.format,Z.colorSpace),C=r.convert(Z.type),$=E(Z.internalFormat,de,C,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),X=wt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,$,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,z.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ri(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),dt(i.TEXTURE_CUBE_MAP,v);for(let K=0;K<6;K++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)At(z.__webglFramebuffer[K][Z],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else At(z.__webglFramebuffer[K],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);A(v)?M(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(me){for(let K=0,Z=te.length;K<Z;K++){let de=te[K],C=n.get(de),$=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,C.__webglTexture),dt($,de),At(z.__webglFramebuffer,R,de,i.COLOR_ATTACHMENT0+K,$,0),A(de)&&M($)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,re.__webglTexture),dt(K,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)At(z.__webglFramebuffer[Z],R,v,i.COLOR_ATTACHMENT0,K,Z);else At(z.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,K,0);A(v)?M(K):v.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&In(R)}function N(R){let v=R.textures;for(let z=0,re=v.length;z<re;z++){let te=v[z];if(A(te)&&te.mipmapsAutoUpdate===!0){let he=T(R),me=n.get(te).__webglTexture;t.bindTexture(he,me),M(he),t.unbindTexture()}}}let Nn=[];function Mt(R){if(R.samples>0){if(_e(R)===!1){let v=R.textures,z=R.width,re=R.height,te=i.COLOR_BUFFER_BIT,he=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(R),K=v.length>1;if(K)for(let de=0;de<v.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let de=0;de<v.length;de++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[de]);let C=n.get(v[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,z,re,0,0,z,re,te,i.NEAREST),l===!0&&(Nn.length=0,Nn.push(i.COLOR_ATTACHMENT0+de),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Nn.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let de=0;de<v.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,me.__webglColorRenderbuffer[de]);let C=n.get(v[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function wt(R){return Math.min(s.maxSamples,R.samples)}function _e(R){let v=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function kt(R){let v=a.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function Ue(R,v){let z=R.colorSpace,re=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==fn&&z!==Zi&&(Ze.getTransfer(z)===ht?(re!==Gn||te!==Mn)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",z)),v}function Ve(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=We,this.resetTextureUnits=ne,this.getTextureUnits=se,this.setTextureUnits=Re,this.setTexture2D=ve,this.setTexture2DArray=Ae,this.setTexture3D=ke,this.setTextureCube=be,this.rebindTextures=Ln,this.setupRenderTarget=Dn,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=In,this.setupFrameBufferTexture=At,this.useMultisampledRTT=_e,this.dispose=Y}function aM(i,e){function t(n,s=Zi){let r,a=Ze.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ed)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ju)return i.BYTE;if(n===$u)return i.SHORT;if(n===ca)return i.UNSIGNED_SHORT;if(n===lc)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===td)return i.ALPHA;if(n===nd)return i.RGB;if(n===Gn)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===uc)return i.RED;if(n===dc)return i.RED_INTEGER;if(n===_s)return i.RG;if(n===fc)return i.RG_INTEGER;if(n===pc)return i.RGBA_INTEGER;if(n===bo||n===So||n===Mo||n===wo)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mc||n===gc||n===_c||n===yc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xc||n===vc||n===bc||n===Sc||n===Mc||n===Ao||n===wc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xc||n===vc)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sc)return r.COMPRESSED_R11_EAC;if(n===Mc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ao)return r.COMPRESSED_RG11_EAC;if(n===wc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ac||n===Tc||n===Ec||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Oc||n===kc||n===Uc||n===Fc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ac)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ec)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fc)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bc||n===zc||n===Hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bc)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gc||n===Vc||n===To||n===Wc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var oM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lM=`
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

}`,Td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new co(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bn({vertexShader:oM,fragmentShader:lM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Ks(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ed=class extends Fn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,y=typeof XRWebGLBinding<"u",m=new Td,g={},S=t.getContextAttributes(),A=null,M=null,T=[],E=[],x=new Pe,w=null,k=null,L=new Ut;L.viewport=new pt;let O=new Ut;O.viewport=new pt;let V=[L,O],j=new nc,I=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ve=T[J];return ve===void 0&&(ve=new Kr,T[J]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(J){let ve=T[J];return ve===void 0&&(ve=new Kr,T[J]=ve),ve.getGripSpace()},this.getHand=function(J){let ve=T[J];return ve===void 0&&(ve=new Kr,T[J]=ve),ve.getHandSpace()};function Q(J){let ve=E.indexOf(J.inputSource);if(ve===-1)return;let Ae=T[ve];Ae!==void 0&&(Ae.update(J.inputSource,J.frame,c||a),Ae.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ae);for(let J=0;J<T.length;J++){let ve=E[J];ve!==null&&(E[J]=null,T[J].disconnect(ve))}I=null,Y=null,m.reset();for(let J in g)delete g[J];if(e.setRenderTarget(A),f=null,d=null,u=null,s=null,M=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),k!==null){let J=k.camera;J.fov=k.fov,J.zoom=k.zoom,J.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ae),S.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,ke=null,be=null;S.depth&&(be=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=S.stencil?ji:Bi,ke=S.stencil?rr:jn);let qe={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new En(d.textureWidth,d.textureHeight,{format:Gn,type:Mn,depthTexture:new Gi(d.textureWidth,d.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ae={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new En(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),We.setContext(s),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(J){for(let ve=0;ve<J.removed.length;ve++){let Ae=J.removed[ve],ke=E.indexOf(Ae);ke>=0&&(E[ke]=null,T[ke].disconnect(Ae))}for(let ve=0;ve<J.added.length;ve++){let Ae=J.added[ve],ke=E.indexOf(Ae);if(ke===-1){for(let qe=0;qe<T.length;qe++)if(qe>=E.length){E.push(Ae),ke=qe;break}else if(E[qe]===null){E[qe]=Ae,ke=qe;break}if(ke===-1)break}let be=T[ke];be&&be.connect(Ae)}}function q(J,ve){ve===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ve.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ve=J.near,Ae=J.far;m.texture!==null&&(m.depthNear>0&&(ve=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),j.near=O.near=L.near=ve,j.far=O.far=L.far=Ae,(I!==j.near||Y!==j.far)&&(s.updateRenderState({depthNear:j.near,depthFar:j.far}),I=j.near,Y=j.far),j.layers.mask=J.layers.mask|6,L.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let ke=J.parent,be=j.cameras;q(j,ke);for(let qe=0;qe<be.length;qe++)q(be[qe],ke);j.projectionMatrix.copy(L.projectionMatrix),j.projectionMatrixInverse.copy(L.projectionMatrixInverse),k===null&&J.isPerspectiveCamera&&(k={camera:J,fov:J.fov,zoom:J.zoom}),ne(J,j,ke)};function ne(J,ve,Ae){Ae===null?J.matrix.copy(ve.matrixWorld):(J.matrix.copy(Ae.matrixWorld),J.matrix.invert(),J.matrix.multiply(ve.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ve.projectionMatrix),J.projectionMatrixInverse.copy(ve.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ws*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(j)},this.getCameraTexture=function(J){return g[J]};let se=null;function Re(J,ve){if(h=ve.getViewerPose(c||a),p=ve,h!==null){let Ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ke=!1;Ae.length!==j.cameras.length&&(j.cameras.length=0,ke=!0);for(let Fe=0;Fe<Ae.length;Fe++){let dt=Ae[Fe],_t=null;if(f!==null)_t=f.getViewport(dt);else{let Zt=u.getViewSubImage(d,dt);_t=Zt.viewport,Fe===0&&(e.setRenderTargetTextures(M,Zt.colorTexture,Zt.depthStencilTexture),e.setRenderTarget(M))}let nt=V[Fe];nt===void 0&&(nt=new Ut,nt.layers.enable(Fe),nt.viewport=new pt,V[Fe]=nt),nt.matrix.fromArray(dt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(dt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(_t.x,_t.y,_t.width,_t.height),Fe===0&&(j.matrix.copy(nt.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),ke===!0&&j.cameras.push(nt)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Fe=u.getDepthInformation(Ae[0]);Fe&&Fe.isValid&&Fe.texture&&m.init(Fe,s.renderState)}if(be&&be.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let Fe=0;Fe<Ae.length;Fe++){let dt=Ae[Fe].camera;if(dt){let _t=g[dt];_t||(_t=new co,g[dt]=_t);let nt=u.getCameraImage(dt);_t.sourceTexture=nt}}}}for(let Ae=0;Ae<T.length;Ae++){let ke=E[Ae],be=T[Ae];ke!==null&&be!==void 0&&be.update(ke,ve,c||a)}se&&se(J,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),p=null}let We=new Og;We.setAnimationLoop(Re),this.setAnimationLoop=function(J){se=J},this.dispose=function(){}}},cM=new Oe,Xg=new Ge;Xg.set(-1,0,0,0,1,0,0,0,1);function hM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,pd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,A,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,S,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===_n&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===_n&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=e.get(g),A=S.envMap,M=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(cM.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=A*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===_n&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function uM(i,e,t,n){let s={},r={};function a(S,A){let M=A.program;n.uniformBlockBinding(S,M,s[S.id])}function o(S,A){let M=s[S.id];M===void 0&&(p(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",m));let T=A.program;n.updateUBOMapping(S,T);let E=e.render.frame;r[S.id]!==E&&(c(S),r[S.id]=E)}function l(S){let A=i.createBuffer(),M=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(S){let A=s[S.id],M=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,x=M.length;E<x;E++){let w=M[E];if(Array.isArray(w))for(let k=0,L=w.length;k<L;k++)h(w[k],E,k,T);else h(w,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,A,M,T){if(d(S,A,M,T)===!0){let E=S.__offset,x=S.value;if(Array.isArray(x)){let w=0;for(let k=0;k<x.length;k++){let L=x[k],O=y(L,!0);u(L,S.__data,w),w+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function u(S,A,M){typeof S=="number"||typeof S=="boolean"?A[M]=S:S.isMatrix3?(A[M]=S.elements[0],A[M+1]=S.elements[1],A[M+2]=S.elements[2],A[M+3]=0,A[M+4]=S.elements[3],A[M+5]=S.elements[4],A[M+6]=S.elements[5],A[M+7]=0,A[M+8]=S.elements[6],A[M+9]=S.elements[7],A[M+10]=S.elements[8],A[M+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-M),M):S.toArray(A,M)}function d(S,A,M,T){let E=S.value,x=A+"_"+M;if(Array.isArray(E)){T[x]===void 0&&(T[x]=[]);let w=T[x],k=!1;for(let L=0;L<E.length;L++)f(E[L],w,L)===!0&&(k=!0);return k}return f(E,T,x)}function f(S,A,M){if(A[M]===void 0)return typeof S=="number"||typeof S=="boolean"?A[M]=S:ArrayBuffer.isView(S)?A[M]=S.slice():A[M]=S.clone(),!0;{let T=A[M];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return A[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(T.equals(S)===!1)return T.copy(S),!0}}return!1}function p(S){let A=S.uniforms,M=0,T=16;for(let x=0,w=A.length;x<w;x++){let k=Array.isArray(A[x])?A[x]:[A[x]];for(let L=0,O=k.length;L<O;L++){let V=k[L],j=Array.isArray(V.value)?V.value:[V.value],I=Array.isArray(A[x])||Array.isArray(V.value),Y=M;for(let W=0,ae=j.length;W<ae;W++){let q=j[W],ne=y(q,I),se=M%T,Re=se%ne.boundary,We=se+Re;M+=Re,We!==0&&T-We<ne.storage&&(M+=T-We),W===0&&(Y=M),M+=ne.storage}let Q=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new Q((M-Y)/Float32Array.BYTES_PER_ELEMENT),V.__offset=Y}}let E=M%T;return E>0&&(M+=T-E),S.__size=M,S.__cache={},this}function y(S,A){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(S){let A=S.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}var dM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function fM(){return xi===null&&(xi=new Jr(dM,16,16,_s,Zn),xi.name="DFG_LUT",xi.minFilter=Ft,xi.magFilter=Ft,xi.wrapS=kn,xi.wrapT=kn,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var Qc=class{constructor(e={}){let{canvas:t=rg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Mn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=f,m=new Set([pc,fc,dc]),g=new Set([Mn,jn,ca,rr,cc,hc]),S=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,E=null,x=[],w=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,O=!1,V=null,j=null,I=null,Y=null;this._outputColorSpace=Et;let Q=0,W=0,ae=null,q=-1,ne=null,se=new pt,Re=new pt,We=null,J=new Me(0),ve=0,Ae=t.width,ke=t.height,be=1,qe=null,Lt=null,Fe=new pt(0,0,Ae,ke),dt=new pt(0,0,Ae,ke),_t=!1,nt=new fs,Zt=new Wl,Ot=!1,xn=!1,At=new Oe,ri=new D,Wt=new pt,In={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ln=!1;function Dn(){return ae===null?be:1}let N=n;function Nn(b,P){return t.getContext(b,P)}let Mt,wt,_e,kt,Ue,Ve,R,v,z,re,te,he,me,K,Z,de,C,$,X,fe,ce,ue,Le;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",ye,!1),N===null){let P="webgl2";if(N=Nn(P,b),N===null)throw Nn(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(b){throw t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Be("WebGLRenderer: "+b.message),b}function Ke(){Mt=new wb(N),Mt.init(),ce=new aM(N,Mt),wt=new fb(N,Mt,e,ce),_e=new sM(N,Mt),wt.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),j=N.createFramebuffer(),I=N.createFramebuffer(),Y=N.createFramebuffer(),kt=new Eb(N),Ue=new WS,Ve=new rM(N,Mt,_e,Ue,wt,ce,kt),R=new Mb(L),v=new Cy(N),ue=new ub(N,v),z=new Ab(N,v,kt,ue),re=new Cb(N,z,v,ue,kt),$=new Rb(N,wt,Ve),Z=new pb(Ue),te=new VS(L,R,Mt,wt,ue,Z),he=new hM(L,Ue),me=new qS,K=new $S(Mt),C=new hb(L,R,_e,re,p,l),de=new iM(L,re,wt),Le=new uM(N,kt,wt,_e),X=new db(N,Mt,kt),fe=new Tb(N,Mt,kt),kt.programs=te.programs,L.capabilities=wt,L.extensions=Mt,L.properties=Ue,L.renderLists=me,L.shadowMap=de,L.state=_e,L.info=kt}y!==Mn&&(k=new Ib(y,t.width,t.height,o,s,r));let le=new Ed(L,N);this.xr=le,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=Mt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Mt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(b){b!==void 0&&(be=b,this.setSize(Ae,ke,!1))},this.getSize=function(b){return b.set(Ae,ke)},this.setSize=function(b,P,G=!0){if(le.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=b,ke=P,t.width=Math.floor(b*be),t.height=Math.floor(P*be),G===!0&&(t.style.width=b+"px",t.style.height=P+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,b,P)},this.getDrawingBufferSize=function(b){return b.set(Ae*be,ke*be).floor()},this.setDrawingBufferSize=function(b,P,G){Ae=b,ke=P,be=G,t.width=Math.floor(b*G),t.height=Math.floor(P*G),this.setViewport(0,0,b,P)},this.setEffects=function(b){if(y===Mn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let P=0;P<b.length;P++)if(b[P].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(se)},this.getViewport=function(b){return b.copy(Fe)},this.setViewport=function(b,P,G,B){b.isVector4?Fe.set(b.x,b.y,b.z,b.w):Fe.set(b,P,G,B),_e.viewport(se.copy(Fe).multiplyScalar(Dn()).round())},this.getScissor=function(b){return b.copy(dt)},this.setScissor=function(b,P,G,B){b.isVector4?dt.set(b.x,b.y,b.z,b.w):dt.set(b,P,G,B),_e.scissor(Re.copy(dt).multiplyScalar(Dn()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(b){_e.setScissorTest(_t=b)},this.setOpaqueSort=function(b){qe=b},this.setTransparentSort=function(b){Lt=b},this.getClearColor=function(b){return b.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(b=!0,P=!0,G=!0){let B=0;if(b){let H=!1;if(ae!==null){let ge=ae.texture.format;H=m.has(ge)}if(H){let ge=ae.texture.type,we=g.has(ge),pe=C.getClearColor(),Se=C.getClearAlpha(),Ce=pe.r,Xe=pe.g,it=pe.b;we?(S[0]=Ce,S[1]=Xe,S[2]=it,S[3]=Se,N.clearBufferuiv(N.COLOR,0,S)):(A[0]=Ce,A[1]=Xe,A[2]=it,A[3]=Se,N.clearBufferiv(N.COLOR,0,A))}else B|=N.COLOR_BUFFER_BIT}P&&(B|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),V=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),C.dispose(),me.dispose(),K.dispose(),Ve.dispose(),Ue.dispose(),R.dispose(),re.dispose(),z.dispose(),ue.dispose(),Le.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",jf),le.removeEventListener("sessionend",Zf),Es.stop()};function Ne(b){b.preventDefault(),Ka("WebGLRenderer: Context Lost."),O=!0}function Ye(){Ka("WebGLRenderer: Context Restored."),O=!1;let b=kt.autoReset,P=de.enabled,G=de.autoUpdate,B=de.needsUpdate,H=de.type;Ke(),kt.autoReset=b,de.enabled=P,de.autoUpdate=G,de.needsUpdate=B,de.type=H}function ye(b){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ft(b){let P=b.target;P.removeEventListener("dispose",ft),Xt(P)}function Xt(b){ts(b),Ue.remove(b)}function ts(b){let P=Ue.get(b).programs;P!==void 0&&(P.forEach(function(G){te.releaseProgram(G)}),b.isShaderMaterial&&te.releaseShaderCache(b))}this.renderBufferDirect=function(b,P,G,B,H,ge){P===null&&(P=In);let we=H.isMesh&&H.matrixWorld.determinantAffine()<0,pe=b_(b,P,G,B,H);_e.setMaterial(B,we);let Se=G.index,Ce=1;if(B.wireframe===!0){if(Se=z.getWireframeAttribute(G),Se===void 0)return;Ce=2}let Xe=G.drawRange,it=G.attributes.position,Te=Xe.start*Ce,st=(Xe.start+Xe.count)*Ce;ge!==null&&(Te=Math.max(Te,ge.start*Ce),st=Math.min(st,(ge.start+ge.count)*Ce)),Se!==null?(Te=Math.max(Te,0),st=Math.min(st,Se.count)):it!=null&&(Te=Math.max(Te,0),st=Math.min(st,it.count));let Dt=st-Te;if(Dt<0||Dt===1/0)return;ue.setup(H,B,pe,G,Se);let xt,yt=X;if(Se!==null&&(xt=v.get(Se),yt=fe,yt.setIndex(xt)),H.isMesh)B.wireframe===!0?(_e.setLineWidth(B.wireframeLinewidth*Dn()),yt.setMode(N.LINES)):yt.setMode(N.TRIANGLES);else if(H.isLine){let en=B.linewidth;en===void 0&&(en=1),_e.setLineWidth(en*Dn()),H.isLineSegments?yt.setMode(N.LINES):H.isLineLoop?yt.setMode(N.LINE_LOOP):yt.setMode(N.LINE_STRIP)}else H.isPoints?yt.setMode(N.POINTS):H.isSprite&&yt.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))yt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let en=H._multiDrawStarts,Ee=H._multiDrawCounts,cn=H._multiDrawCount,at=Se?v.get(Se).bytesPerElement:1,Rs=Ue.get(B).currentProgram.getUniforms();for(let tn=0;tn<cn;tn++)Rs.setValue(N,"_gl_DrawID",tn),yt.render(en[tn]/at,Ee[tn])}else if(H.isInstancedMesh)yt.renderInstances(Te,Dt,H.count);else if(G.isInstancedBufferGeometry){let en=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ee=Math.min(G.instanceCount,en);yt.renderInstances(Te,Dt,Ee)}else yt.render(Te,Dt)};function Kf(b,P,G,B){V!==null&&b.isNodeMaterial&&V.setObject(B,b),Ot===!0&&Z.setState(b,G,!1),b.transparent===!0&&b.side===zn&&b.forceSinglePass===!1?(b.side=_n,b.needsUpdate=!0,Ta(b,P,B),b.side=gi,b.needsUpdate=!0,Ta(b,P,B),b.side=zn):Ta(b,P,B)}this.compile=function(b,P,G=null){G===null&&(G=b),V!==null&&V.renderStart(b,P,G),E=K.get(G),E.init(P),w.push(E),G.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),b!==G&&b.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights(),V!==null&&V.updateLights(E.state.lightsArray),xn=this.localClippingEnabled,Ot=Z.init(this.clippingPlanes,xn),Ot===!0&&Z.setGlobalState(this.clippingPlanes,P),V!==null&&de.render(E.state.shadowsArray,G,P);let B=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ge=H.material;if(ge)if(Array.isArray(ge))for(let we=0;we<ge.length;we++){let pe=ge[we];Kf(pe,G,P,H),B.add(pe)}else Kf(ge,G,P,H),B.add(ge)}),E=w.pop(),V!==null&&V.renderEnd(),B},this.compileAsync=function(b,P,G=null){let B=this.compile(b,P,G);return new Promise(H=>{function ge(){if(B.forEach(function(we){let Se=Ue.get(we).currentProgram;(Se===void 0||Se.isReady())&&B.delete(we)}),B.size===0){H(b);return}setTimeout(ge,10)}Mt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let zh=null;function x_(b){zh&&zh(b)}function jf(){Es.stop()}function Zf(){Es.start()}let Es=new Og;Es.setAnimationLoop(x_),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(b){zh=b,le.setAnimationLoop(b),b===null?Es.stop():Es.start()},le.addEventListener("sessionstart",jf),le.addEventListener("sessionend",Zf),this.render=function(b,P){if(P!==void 0&&P.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;V!==null&&V.renderStart(b,P);let G=le.enabled===!0&&le.isPresenting===!0,B=k!==null&&(ae===null||G)&&k.begin(L,ae);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(P),P=le.getCamera()),b.isScene===!0&&b.onBeforeRender(L,b,P,ae),E=K.get(b,w.length),E.init(P),E.state.textureUnits=Ve.getTextureUnits(),w.push(E),At.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Zt.setFromArrayCamera(P):nt.setFromProjectionMatrix(At,Un,P.reversedDepth),xn=this.localClippingEnabled,Ot=Z.init(this.clippingPlanes,xn),T=me.get(b,x.length),T.init(),x.push(T),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let we=L.xr.getDepthSensingMesh();we!==null&&Hh(we,P,-1/0,L.sortObjects)}Hh(b,P,0,L.sortObjects),T.finish(),V!==null&&V.updateLights(E.state.lightsArray),L.sortObjects===!0&&T.sort(qe,Lt),Ln=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Ln&&C.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),Ot===!0&&Z.beginShadows();let H=E.state.shadowsArray;if(de.render(H,b,P),Ot===!0&&Z.endShadows(),(B&&k.hasRenderPass())===!1){let we=T.opaque,pe=T.transmissive;if(E.setupLights(),P.isArrayCamera){let Se=P.cameras;if(pe.length>0)for(let Ce=0,Xe=Se.length;Ce<Xe;Ce++){let it=Se[Ce];$f(we,pe,b,it)}Ln&&C.render(b);for(let Ce=0,Xe=Se.length;Ce<Xe;Ce++){let it=Se[Ce];Jf(T,b,it,it.viewport)}}else pe.length>0&&$f(we,pe,b,P),Ln&&C.render(b),Jf(T,b,P)}ae!==null&&W===0&&(Ve.updateMultisampleRenderTarget(ae),Ve.updateRenderTargetMipmap(ae)),B&&k.end(L),b.isScene===!0&&b.onAfterRender(L,b,P),ue.resetDefaultState(),q=-1,ne=null,w.pop(),w.length>0?(E=w[w.length-1],Ve.setTextureUnits(E.state.textureUnits),Ot===!0&&Z.setGlobalState(L.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,V!==null&&V.renderEnd()};function Hh(b,P,G,B){if(b.visible===!1)return;if(b.layers.test(P.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(P);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){let we=P.isArrayCamera?Zt:nt;if(!b.frustumCulled||b.intersectsFrustum(we)){B&&Wt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(At);let pe=re.update(b),Se=b.material;Se.visible&&T.push(b,pe,Se,G,Wt.z,null,P)}}else if(b.isMesh||b.isLine||b.isPoints){let we=P.isArrayCamera?Zt:nt;if(!b.frustumCulled||b.intersectsFrustum(we)){let pe=re.update(b),Se=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Wt.copy(b.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Wt.copy(pe.boundingSphere.center)),Wt.applyMatrix4(b.matrixWorld).applyMatrix4(At)),Array.isArray(Se)){let Ce=pe.groups;for(let Xe=0,it=Ce.length;Xe<it;Xe++){let Te=Ce[Xe],st=Se[Te.materialIndex];st&&st.visible&&T.push(b,pe,st,G,Wt.z,Te,P)}}else Se.visible&&T.push(b,pe,Se,G,Wt.z,null,P)}}}let ge=b.children;for(let we=0,pe=ge.length;we<pe;we++)Hh(ge[we],P,G,B)}function Jf(b,P,G,B){let{opaque:H,transmissive:ge,transparent:we}=b;E.setupLightsView(G),Ot===!0&&Z.setGlobalState(L.clippingPlanes,G),B&&_e.viewport(se.copy(B)),H.length>0&&Ko(H,P,G),ge.length>0&&Ko(ge,P,G),we.length>0&&Ko(we,P,G),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function $f(b,P,G,B){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[B.id]===void 0){let Te=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[B.id]=new En(1,1,{generateMipmaps:!0,type:Te?Zn:Mn,minFilter:Hn,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let ge=E.state.transmissionRenderTarget[B.id],we=B.viewport||se;ge.setSize(we.z*L.transmissionResolutionScale,we.w*L.transmissionResolutionScale);let pe=L.getRenderTarget(),Se=L.getActiveCubeFace(),Ce=L.getActiveMipmapLevel();L.setRenderTarget(ge),L.getClearColor(J),ve=L.getClearAlpha(),ve<1&&L.setClearColor(16777215,.5),L.clear(),Ln&&C.render(G);let Xe=L.toneMapping;L.toneMapping=_i;let it=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),E.setupLightsView(B),Ot===!0&&Z.setGlobalState(L.clippingPlanes,B),Ko(b,G,B),Ve.updateMultisampleRenderTarget(ge),Ve.updateRenderTargetMipmap(ge),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let st=0,Dt=P.length;st<Dt;st++){let xt=P[st],{object:yt,geometry:en,material:Ee,group:cn}=xt;if(Ee.side===zn&&yt.layers.test(B.layers)){let at=Ee.side;Ee.side=_n,Ee.needsUpdate=!0,Qf(yt,G,B,en,Ee,cn),Ee.side=at,Ee.needsUpdate=!0,Te=!0}}Te===!0&&(Ve.updateMultisampleRenderTarget(ge),Ve.updateRenderTargetMipmap(ge))}L.setRenderTarget(pe,Se,Ce),L.setClearColor(J,ve),it!==void 0&&(B.viewport=it),L.toneMapping=Xe}function Ko(b,P,G){let B=P.isScene===!0?P.overrideMaterial:null;for(let H=0,ge=b.length;H<ge;H++){let we=b[H],{object:pe,geometry:Se,group:Ce}=we,Xe=we.material;Xe.allowOverride===!0&&B!==null&&(Xe=B),pe.layers.test(G.layers)&&Qf(pe,P,G,Se,Xe,Ce)}}function Qf(b,P,G,B,H,ge){V!==null&&H.isNodeMaterial&&V.setObject(b,H),b.onBeforeRender(L,P,G,B,H,ge),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(L,P,G,B,b,ge),H.transparent===!0&&H.side===zn&&H.forceSinglePass===!1?(H.side=_n,H.needsUpdate=!0,L.renderBufferDirect(G,P,B,H,b,ge),H.side=gi,H.needsUpdate=!0,L.renderBufferDirect(G,P,B,H,b,ge),H.side=zn):L.renderBufferDirect(G,P,B,H,b,ge),b.onAfterRender(L,P,G,B,H,ge)}function ep(b){let P=0;for(let G of b)G.texture!==null&&P++;return P}function Ta(b,P,G){P.isScene!==!0&&(P=In);let B=Ue.get(b),H=E.state.lights,ge=E.state.shadowsArray,we=H.state.version,pe=te.getParameters(b,H.state,ge,P,G,E.state.lightProbeGridArray),Se=te.getProgramCacheKey(pe),Ce=B.programs;B.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?P.environment:null,B.fog=P.fog;let Xe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;B.envMap=R.get(b.envMap||B.environment,Xe),B.envMapRotation=B.environment!==null&&b.envMap===null?P.environmentRotation:b.envMapRotation,Ce===void 0&&(b.addEventListener("dispose",ft),Ce=new Map,B.programs=Ce,B.programVariants=new Map);let it=Ce.get(Se);if(it!==void 0){if(B.currentProgram===it&&B.lightsStateVersion===we)return np(b,pe),it}else pe.uniforms=te.getUniforms(b),V!==null&&b.isNodeMaterial&&V.build(b,G,pe),b.onBeforeCompile(pe,L),it=te.acquireProgram(pe,Se),Ce.set(Se,it),B.uniforms=pe.uniforms;let Te=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Te.clippingPlanes=Z.uniform),np(b,pe),B.needsLights=M_(b),B.lightsStateVersion=we,B.needsLights&&(Te.ambientLightColor.value=H.state.ambient,Te.lightProbe.value=H.state.probe,Te.sunLights.value=H.state.sun,Te.sunLightShadows.value=H.state.sunShadow,Te.directionalLights.value=H.state.directional,Te.directionalLightShadows.value=H.state.directionalShadow,Te.spotLights.value=H.state.spot,Te.spotLightShadows.value=H.state.spotShadow,Te.rectAreaLights.value=H.state.rectArea,Te.ltc_1.value=H.state.rectAreaLTC1,Te.ltc_2.value=H.state.rectAreaLTC2,Te.pointLights.value=H.state.point,Te.pointLightShadows.value=H.state.pointShadow,Te.hemisphereLights.value=H.state.hemi,Te.sunShadowMatrix.value=H.state.sunShadowMatrix,Te.sunShadowCascade.value=H.state.sunShadowCascade,Te.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Te.spotLightMatrix.value=H.state.spotLightMatrix,Te.spotLightMap.value=H.state.spotLightMap,Te.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=ep(E.state.lightProbeGridArray),B.currentProgram=it,B.uniformsList=null,it}function v_(b,P,G,B,H){let ge=Ue.get(b),we=ge.currentProgram.id+","+B+","+H,pe=ge.programVariants.get(we);return pe===void 0?(pe=Ta(b,P,G),ge.programVariants.set(we,pe)):(ge.currentProgram=pe,ge.uniformsList=null,ge.outputColorSpace=B,ge.toneMapping=H),pe}function tp(b){if(b.uniformsList===null){let P=b.currentProgram.getUniforms();b.uniformsList=ua.seqWithValue(P.seq,b.uniforms)}return b.uniformsList}function np(b,P){let G=Ue.get(b);G.outputColorSpace=P.outputColorSpace,G.batching=P.batching,G.batchingColor=P.batchingColor,G.instancing=P.instancing,G.instancingColor=P.instancingColor,G.instancingMorph=P.instancingMorph,G.skinning=P.skinning,G.morphTargets=P.morphTargets,G.morphNormals=P.morphNormals,G.morphColors=P.morphColors,G.morphTargetsCount=P.morphTargetsCount,G.numClippingPlanes=P.numClippingPlanes,G.numIntersection=P.numClipIntersection,G.vertexAlphas=P.vertexAlphas,G.vertexTangents=P.vertexTangents,G.toneMapping=P.toneMapping}function b_(b,P,G,B,H){P.isScene!==!0&&(P=In),Ve.resetTextureUnits();let ge=P.fog,we=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?P.environment:null,pe=ae===null?L.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Ze.workingColorSpace,Se=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ce=R.get(B.envMap||we,Se),Xe=B.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,it=!!G.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Te=!!G.morphAttributes.position,st=!!G.morphAttributes.normal,Dt=!!G.morphAttributes.color,xt=_i;B.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(xt=L.toneMapping);let yt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,en=yt!==void 0?yt.length:0,Ee=Ue.get(B),cn=E.state.lights;if(Ot===!0&&(xn===!0||b!==ne)){let Tt=b===ne&&B.id===q;Z.setState(B,b,Tt)}let at=!1,Rs=!1;B.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==cn.state.version||H.isBatchedMesh&&Ee.batching===!1||!H.isBatchedMesh&&Ee.batching===!0||H.isBatchedMesh&&Ee.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ee.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ee.instancing===!1||!H.isInstancedMesh&&Ee.instancing===!0||H.isSkinnedMesh&&Ee.skinning===!1||!H.isSkinnedMesh&&Ee.skinning===!0||H.isInstancedMesh&&Ee.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ee.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ee.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ee.instancingMorph===!1&&H.morphTexture!==null||Ee.envMap!==Ce||B.fog===!0&&Ee.fog!==ge||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==Z.numPlanes||Ee.numIntersection!==Z.numIntersection)||Ee.vertexAlphas!==Xe||Ee.vertexTangents!==it||Ee.morphTargets!==Te||Ee.morphNormals!==st||Ee.morphColors!==Dt||Ee.morphTargetsCount!==en||Ee.numLightProbeGrids!==ep(E.state.lightProbeGridArray)?at=!0:(Ee.outputColorSpace!==pe||Ee.toneMapping!==xt)&&(Rs=!0):(at=!0,Ee.__version=B.version);let tn=Ee.currentProgram;(at===!0||Rs===!0)&&(tn=Rs===!0?v_(B,P,H,pe,xt):Ta(B,P,H),V&&B.isNodeMaterial&&V.onUpdateProgram(B,tn,Ee));let jo=!1,ns=!1,Cs=!1,rt=tn.getUniforms(),Jt=Ee.uniforms;if(_e.useProgram(tn.program)&&(jo=!0,ns=!0,Cs=!0),B.id!==q&&(q=B.id,ns=!0),jo||ne!==b){_e.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),rt.setValue(N,"projectionMatrix",b.projectionMatrix),rt.setValue(N,"viewMatrix",b.matrixWorldInverse);let qt=rt.map.cameraPosition;qt!==void 0&&qt.setValue(N,ri.setFromMatrixPosition(b.matrixWorld)),wt.logarithmicDepthBuffer&&rt.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&rt.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),ne!==b&&(ne=b,ns=!0,Cs=!0)}if(Ee.needsLights&&(cn.state.sunShadowMap.length>0&&rt.setValue(N,"sunShadowMap",cn.state.sunShadowMap,Ve),cn.state.directionalShadowMap.length>0&&rt.setValue(N,"directionalShadowMap",cn.state.directionalShadowMap,Ve),cn.state.spotShadowMap.length>0&&rt.setValue(N,"spotShadowMap",cn.state.spotShadowMap,Ve),cn.state.pointShadowMap.length>0&&rt.setValue(N,"pointShadowMap",cn.state.pointShadowMap,Ve)),H.isSkinnedMesh){rt.setOptional(N,H,"bindMatrix"),rt.setOptional(N,H,"bindMatrixInverse");let Tt=H.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),rt.setValue(N,"boneTexture",Tt.boneTexture,Ve))}H.isBatchedMesh&&(rt.setOptional(N,H,"batchingTexture"),rt.setValue(N,"batchingTexture",H._matricesTexture,Ve),rt.setOptional(N,H,"batchingIdTexture"),rt.setValue(N,"batchingIdTexture",H._indirectTexture,Ve),rt.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&rt.setValue(N,"batchingColorTexture",H._colorsTexture,Ve));let Xn=G.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&$.update(H,G,tn),(ns||Ee.receiveShadow!==H.receiveShadow)&&(Ee.receiveShadow=H.receiveShadow,rt.setValue(N,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&P.environment!==null&&(Jt.envMapIntensity.value=P.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=fM()),ns){if(rt.setValue(N,"toneMappingExposure",L.toneMappingExposure),Ee.needsLights&&S_(Jt,Cs),ge&&B.fog===!0&&he.refreshFogUniforms(Jt,ge),he.refreshMaterialUniforms(Jt,B,be,ke,E.state.transmissionRenderTarget[b.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let Tt=M,qt=0;for(let Pi of E.state.lightProbeGridArray)Pi.texture!==null&&(Tt.textures[qt]=Pi.texture,Tt.min[qt]=Pi.boundingBox.min,Tt.max[qt]=Pi.boundingBox.max,Tt.resolution[qt]=Pi.resolution,qt++);for(let Pi in Tt)Tt[Pi].length=qt;Jt.probesSH.value=Tt.textures,Jt.probesMin.value=Tt.min,Jt.probesMax.value=Tt.max,Jt.probesResolution.value=Tt.resolution}ua.upload(N,tp(Ee),Jt,Ve)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(ua.upload(N,tp(Ee),Jt,Ve),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&rt.setValue(N,"center",H.center),rt.setValue(N,"modelViewMatrix",H.modelViewMatrix),rt.setValue(N,"normalMatrix",H.normalMatrix),rt.setValue(N,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let Tt=B.uniformsGroups;for(let qt=0,Pi=Tt.length;qt<Pi;qt++){let sp=Tt[qt];Le.update(sp,tn),Le.bind(sp,tn)}}return tn}function S_(b,P){b.ambientLightColor.needsUpdate=P,b.lightProbe.needsUpdate=P,b.sunLights.needsUpdate=P,b.sunLightShadows.needsUpdate=P,b.directionalLights.needsUpdate=P,b.directionalLightShadows.needsUpdate=P,b.pointLights.needsUpdate=P,b.pointLightShadows.needsUpdate=P,b.spotLights.needsUpdate=P,b.spotLightShadows.needsUpdate=P,b.rectAreaLights.needsUpdate=P,b.hemisphereLights.needsUpdate=P}function M_(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(b,P,G){let B=Ue.get(b);B.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ue.get(b.texture).__webglTexture=P,Ue.get(b.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:G,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,P){let G=Ue.get(b);G.__webglFramebuffer=P,G.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(b,P=0,G=0){ae=b,Q=P,W=G;let B=null,H=!1,ge=!1;if(b){let pe=Ue.get(b);if(pe.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(N.FRAMEBUFFER,pe.__webglFramebuffer),se.copy(b.viewport),Re.copy(b.scissor),We=b.scissorTest,_e.viewport(se),_e.scissor(Re),_e.setScissorTest(We),q=-1;return}else if(pe.__webglFramebuffer===void 0)Ve.setupRenderTarget(b);else if(pe.__hasExternalTextures)Ve.rebindTextures(b,Ue.get(b.texture).__webglTexture,Ue.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Xe=b.depthTexture;if(pe.__boundDepthTexture!==Xe){if(Xe!==null&&Ue.has(Xe)&&(b.width!==Xe.image.width||b.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(b)}}let Se=b.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ge=!0);let Ce=Ue.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ce[P])?B=Ce[P][G]:B=Ce[P],H=!0):b.samples>0&&Ve.useMultisampledRTT(b)===!1?B=Ue.get(b).__webglMultisampledFramebuffer:Array.isArray(Ce)?B=Ce[G]:B=Ce,se.copy(b.viewport),Re.copy(b.scissor),We=b.scissorTest}else se.copy(Fe).multiplyScalar(be).floor(),Re.copy(dt).multiplyScalar(be).floor(),We=_t;if(G!==0&&(B=j),_e.bindFramebuffer(N.FRAMEBUFFER,B)&&_e.drawBuffers(b,B),_e.viewport(se),_e.scissor(Re),_e.setScissorTest(We),H){let pe=Ue.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+P,pe.__webglTexture,G)}else if(ge){let pe=P;for(let Se=0;Se<b.textures.length;Se++){let Ce=Ue.get(b.textures[Se]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Se,Ce.__webglTexture,G,pe)}}else if(b!==null&&G!==0){let pe=Ue.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pe.__webglTexture,G)}q=-1};function ip(b){let P=Ue.get(b);return(P.__readFormat!==b.format||P.__readType!==b.type)&&(P.__readFormat=b.format,P.__readType=b.type,P.__formatReadable=wt.textureFormatReadable(b.format),P.__typeReadable=wt.textureTypeReadable(b.type)),P}this.readRenderTargetPixels=function(b,P,G,B,H,ge,we,pe=0){if(!(b&&b.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&we!==void 0&&(Se=Se[we],Array.isArray(Se)&&(Se=Se[0])),Se){_e.bindFramebuffer(N.FRAMEBUFFER,Se);try{let Ce=b.textures[pe],Xe=Ce.format,it=Ce.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pe);let Te=ip(Ce);if(Te.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=b.width-B&&G>=0&&G<=b.height-H&&N.readPixels(P,G,B,H,ce.convert(Xe),ce.convert(it),ge)}finally{let Ce=ae!==null?Ue.get(ae).__webglFramebuffer:null;_e.bindFramebuffer(N.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(b,P,G,B,H,ge,we,pe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&we!==void 0&&(Se=Se[we],Array.isArray(Se)&&(Se=Se[0])),Se)if(P>=0&&P<=b.width-B&&G>=0&&G<=b.height-H){_e.bindFramebuffer(N.FRAMEBUFFER,Se);let Ce=b.textures[pe],Xe=Ce.format,it=Ce.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pe);let Te=ip(Ce);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,st),N.bufferData(N.PIXEL_PACK_BUFFER,ge.byteLength,N.STREAM_READ),N.readPixels(P,G,B,H,ce.convert(Xe),ce.convert(it),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Dt=ae!==null?Ue.get(ae).__webglFramebuffer:null;_e.bindFramebuffer(N.FRAMEBUFFER,Dt);let xt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await og(N,xt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,st),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ge),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(st),N.deleteSync(xt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,P=null,G=0){let B=Math.pow(2,-G),H=Math.floor(b.image.width*B),ge=Math.floor(b.image.height*B),we=P!==null?P.x:0,pe=P!==null?P.y:0;Ve.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,we,pe,H,ge),_e.unbindTexture()},this.copyTextureToTexture=function(b,P,G=null,B=null,H=0,ge=0){let we,pe,Se,Ce,Xe,it,Te,st,Dt,xt=b.isCompressedTexture?b.mipmaps[ge]:b.image;if(G!==null)we=G.max.x-G.min.x,pe=G.max.y-G.min.y,Se=G.isBox3?G.max.z-G.min.z:1,Ce=G.min.x,Xe=G.min.y,it=G.isBox3?G.min.z:0;else{let rt=Math.pow(2,-H);we=Math.floor(xt.width*rt),pe=Math.floor(xt.height*rt),b.isDataArrayTexture?Se=xt.depth:b.isData3DTexture?Se=Math.floor(xt.depth*rt):Se=1,Ce=0,Xe=0,it=0}B!==null?(Te=B.x,st=B.y,Dt=B.z):(Te=0,st=0,Dt=0);let yt=ce.convert(P.format),en=ce.convert(P.type),Ee;P.isData3DTexture?(Ve.setTexture3D(P,0),Ee=N.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ve.setTexture2DArray(P,0),Ee=N.TEXTURE_2D_ARRAY):(Ve.setTexture2D(P,0),Ee=N.TEXTURE_2D),_e.activeTexture(N.TEXTURE0),_e.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),_e.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),_e.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment);let cn=_e.getParameter(N.UNPACK_ROW_LENGTH),at=_e.getParameter(N.UNPACK_IMAGE_HEIGHT),Rs=_e.getParameter(N.UNPACK_SKIP_PIXELS),tn=_e.getParameter(N.UNPACK_SKIP_ROWS),jo=_e.getParameter(N.UNPACK_SKIP_IMAGES);_e.pixelStorei(N.UNPACK_ROW_LENGTH,xt.width),_e.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xt.height),_e.pixelStorei(N.UNPACK_SKIP_PIXELS,Ce),_e.pixelStorei(N.UNPACK_SKIP_ROWS,Xe),_e.pixelStorei(N.UNPACK_SKIP_IMAGES,it);let ns=b.isDataArrayTexture||b.isData3DTexture,Cs=P.isDataArrayTexture||P.isData3DTexture;if(b.isDepthTexture){let rt=Ue.get(b),Jt=Ue.get(P),Xn=Ue.get(rt.__renderTarget),Tt=Ue.get(Jt.__renderTarget);_e.bindFramebuffer(N.READ_FRAMEBUFFER,Xn.__webglFramebuffer),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let qt=0;qt<Se;qt++)ns&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ue.get(b).__webglTexture,H,it+qt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ue.get(P).__webglTexture,ge,Dt+qt)),N.blitFramebuffer(Ce,Xe,Ce+we,Xe+pe,Te,st,Te+we,st+pe,N.DEPTH_BUFFER_BIT,N.NEAREST);_e.bindFramebuffer(N.READ_FRAMEBUFFER,null),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||Ue.has(b)){let rt=Ue.get(b),Jt=Ue.get(P);_e.bindFramebuffer(N.READ_FRAMEBUFFER,I),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,Y);for(let Xn=0;Xn<Se;Xn++)ns?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,rt.__webglTexture,H,it+Xn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,rt.__webglTexture,H),Cs?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Jt.__webglTexture,ge,Dt+Xn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Jt.__webglTexture,ge),H!==0?N.blitFramebuffer(Ce,Xe,Ce+we,Xe+pe,Te,st,Te+we,st+pe,N.COLOR_BUFFER_BIT,N.NEAREST):Cs?N.copyTexSubImage3D(Ee,ge,Te,st,Dt+Xn,Ce,Xe,we,pe):N.copyTexSubImage2D(Ee,ge,Te,st,Ce,Xe,we,pe);_e.bindFramebuffer(N.READ_FRAMEBUFFER,null),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Cs?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Ee,ge,Te,st,Dt,we,pe,Se,yt,en,xt.data):P.isCompressedArrayTexture?N.compressedTexSubImage3D(Ee,ge,Te,st,Dt,we,pe,Se,yt,xt.data):N.texSubImage3D(Ee,ge,Te,st,Dt,we,pe,Se,yt,en,xt):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ge,Te,st,we,pe,yt,en,xt.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ge,Te,st,xt.width,xt.height,yt,xt.data):N.texSubImage2D(N.TEXTURE_2D,ge,Te,st,we,pe,yt,en,xt);_e.pixelStorei(N.UNPACK_ROW_LENGTH,cn),_e.pixelStorei(N.UNPACK_IMAGE_HEIGHT,at),_e.pixelStorei(N.UNPACK_SKIP_PIXELS,Rs),_e.pixelStorei(N.UNPACK_SKIP_ROWS,tn),_e.pixelStorei(N.UNPACK_SKIP_IMAGES,jo),ge===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&N.generateMipmap(Ee),_e.unbindTexture()},this.initRenderTarget=function(b){Ue.get(b).__webglFramebuffer===void 0&&Ve.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ve.setTextureCube(b,0):b.isData3DTexture?Ve.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ve.setTexture2DArray(b,0):Ve.setTexture2D(b,0),_e.unbindTexture()},this.resetState=function(){Q=0,W=0,ae=null,_e.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};function Rd(i,e){if(e===id)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ha||e===Eo){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ha)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function nh(i){let e=new Map,t=new Map,n=i.clone();return Yg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Yg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Yg(i.children[n],e.children[n],t)}var ih=class extends mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Od(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new sh(t,Qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new sh(t,Qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new jd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ki.extractUrlBase(e);a=Ki.resolveURL(c,this.path)}else a=Ki.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ta(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===$g){try{a[Qe.KHR_BINARY_GLTF]=new Zd(e)}catch(u){s&&s(u);return}r=JSON.parse(a[Qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new sf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Qe.KHR_MATERIALS_UNLIT:a[u]=new Dd;break;case Qe.KHR_DRACO_MESH_COMPRESSION:a[u]=new Jd(r,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:a[u]=new $d;break;case Qe.KHR_MESH_QUANTIZATION:a[u]=new Qd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function pM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Rt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ld=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Me(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],fn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new $s(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Yi(h),c.distance=u;break;case"spot":c=new go(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),bi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Dd=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Bn}extendParams(e,t,n){let s=[];e.color=new Me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],fn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Et))}return Promise.all(s)}},Nd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Od=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Pe(r,r)}return Promise.all(s)}},kd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Ud=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Fd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Bd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],fn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Et)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},zd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Hd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(r[0],r[1],r[2],fn),Promise.all(s)}},Gd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Vd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(r[0],r[1],r[2],fn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Et)),Promise.all(s)}},Wd=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Xd=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?gn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},qd=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Yd=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Kd=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},sh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},jd=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Vn.TRIANGLES&&c.mode!==Vn.TRIANGLE_STRIP&&c.mode!==Vn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let y=new Oe,m=new D,g=new Ct,S=new D(1,1,1),A=new Kt(p.geometry,p.material,d);for(let T=0;T<d;T++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,T),l.SCALE&&S.fromBufferAttribute(l.SCALE,T),A.setMatrixAt(T,y.compose(m,g,S));let M=null;for(let T in l)if(T==="_COLOR_0"){let E=l[T];A.instanceColor=new Hi(E.array,E.itemSize,E.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(M===null){let x=A.geometry;M=new pn,M.name=x.name;for(let w in x.attributes)M.setAttribute(w,x.attributes[w]);for(let w in x.morphAttributes)M.morphAttributes[w]=x.morphAttributes[w];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(let w of x.groups)M.addGroup(w.start,w.count,w.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),A.geometry=M}let E=l[T];M.setAttribute(T,new Hi(E.array,E.itemSize,E.normalized))}ut.prototype.copy.call(A,p),this.parser.assignFinalMaterial(A),f.push(A)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},$g="glTF",Lo=12,Kg={JSON:1313821514,BIN:5130562},Zd=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Lo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$g)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Lo,r=new DataView(e,Lo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Kg.JSON){let c=new Uint8Array(e,Lo+a,o);this.content=n.decode(c)}else if(l===Kg.BIN){let c=Lo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Jd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=tf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=tf[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=fa[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let y=f.attributes[p],m=l[p];m!==void 0&&(y.normalized=m)}u(f)},o,c,fn,d)})})}},$d=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Qd=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},rh=class extends pi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,y=p-c,m=-2*f+3*d,g=f-d,S=1-m,A=g-d+u;for(let M=0;M!==o;M++){let T=a[y+M+o],E=a[y+M+l]*h,x=a[p+M+o],w=a[p+M]*h;r[M]=S*T+A*E+m*x+g*w}return r}},mM=new Ct,ef=class extends rh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return mM.fromArray(r).normalize().toArray(r),r}},Vn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},jg={9728:Pt,9729:Ft,9984:oc,9985:la,9986:sr,9987:Hn},Zg={33071:kn,33648:Gr,10497:us},Cd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},tf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ys={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},gM={CUBICSPLINE:void 0,LINEAR:Vs,STEP:Gs},Pd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function _M(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new on({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gi})),i.DefaultMaterial}function or(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function bi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function yM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function xM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vM(i){let e,t=i.extensions&&i.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Id(t.attributes):e=i.indices+":"+Id(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Id(i.targets[n]);return e}function Id(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function nf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function bM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var SM=new Oe,sf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new pM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new fo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new _o(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ta(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return or(r,o,s),bi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ki.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Cd[s.type],o=fa[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Qt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Cd[s.type],c=fa[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,y,m;if(f&&f!==u){let g=Math.floor(d/f),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,A=t.cache.get(S);A||(y=new c(o,g*f,s.count*f/h),A=new Xs(y,f/h),t.cache.add(S,A)),m=new ds(A,l,d%f/h,p)}else o===null?y=new c(s.count*l):y=new c(o,d,s.count*l),m=new Qt(y,l,p);if(s.sparse!==void 0){let g=Cd.SCALAR,S=fa[s.sparse.indices.componentType],A=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,T=new S(a[1],A,s.sparse.count*g),E=new c(a[2],M,s.sparse.count*l);o!==null&&(m=new Qt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,w=T.length;x<w;x++){let k=T[x];if(m.setX(k,E[x*l]),l>=2&&m.setY(k,E[x*l+1]),l>=3&&m.setZ(k,E[x*l+2]),l>=4&&m.setW(k,E[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=jg[d.magFilter]||Ft,h.minFilter=jg[d.minFilter]||Hn,h.wrapS=Zg[d.wrapS]||us,h.wrapT=Zg[d.wrapT]||us,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Pt&&h.minFilter!==Ft,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let y=f;t.isImageBitmapLoader===!0&&(y=function(m){let g=new It(m);g.needsUpdate=!0,f(g)}),t.load(Ki.resolveURL(d,r.path),y,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),bi(d,a),d.userData.mimeType=a.mimeType||bM(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Qr,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new $r,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return on}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){let u=s[Qe.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Me(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],fn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Et)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=zn);let h=r.alphaMode||Pd.OPAQUE;if(h===Pd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Pd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Bn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Pe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Bn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Bn){let u=r.emissiveFactor;o.emissive=new Me().setRGB(u[0],u[1],u[2],fn)}return r.emissiveTexture!==void 0&&a!==Bn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Et)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),bi(u,r),t.associations.set(u,{materials:e}),r.extensions&&or(s,u,r),u})}createUniqueName(e){let t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Jg(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=vM(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Jg(new pn,c,t),c.mode===Vn.TRIANGLE_STRIP?d=d.then(f=>Rd(f,Eo)):c.mode===Vn.TRIANGLE_FAN&&(d=d.then(f=>Rd(f,ha))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?_M(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let y=h[f],m=a[f],g,S=c[f];if(m.mode===Vn.TRIANGLES||m.mode===Vn.TRIANGLE_STRIP||m.mode===Vn.TRIANGLE_FAN||m.mode===void 0){let A=r.isSkinnedMesh===!0,M=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");A&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=A&&M?new to(y,S):new $e(y,S),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Vn.LINES)g=new io(y,S);else if(m.mode===Vn.LINE_STRIP)g=new Ys(y,S);else if(m.mode===Vn.LINE_LOOP)g=new so(y,S);else if(m.mode===Vn.POINTS)g=new ro(y,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&xM(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),bi(g,r),m.extensions&&or(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&or(s,u[0],r),u[0];let d=new bt;r.extensions&&or(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ut(St.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Js(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),bi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Oe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new no(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],y=f.target,m=y.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,S=s.parameters!==void 0?s.parameters[p.output]:p.output;y.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",S)),c.push(p),h.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],y=u[3],m=u[4],g=[];for(let A=0,M=d.length;A<M;A++){let T=d[A],E=f[A],x=p[A],w=y[A],k=m[A];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let L=n._createAnimationTracks(T,E,x,w,k);if(L)for(let O=0;O<L.length;O++)g.push(L[O])}let S=new js(r,void 0,g);return bi(S,s),S})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,SM)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new D().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Zr:c.length>1?h=new bt:c.length===1?h=c[0]:h=new ut,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),bi(h,r),r.extensions&&or(n,h,r),r.matrix!==void 0){let u=new Oe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new bt;n.name&&(r.name=s.createUniqueName(n.name)),bi(r,n),n.extensions&&or(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(nh(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof mn||d instanceof It)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ys[r.path]===ys.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(ys[r.path]){case ys.weights:h=Wi;break;case ys.rotation:h=Xi;break;case ys.translation:case ys.scale:h=ps;break;default:n.itemSize===1?h=Wi:h=ps;break}let u=s.interpolation!==void 0?gM[s.interpolation]:Vs,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let y=new h(l[f]+"."+ys[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=nf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Xi?ef:rh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function MM(i,e,t){let n=e.attributes,s=new Rn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){let h=nf(fa[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let y=nf(fa[d.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new vn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Jg(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=tf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Ze.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),bi(i,e),MM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?yM(i,e.targets,t):i})}var oh=new Map([["barn",["barn","cow"]],["coop",["coop","chicken"]],["pond",["pond","fish"]],["goatShelter",["goatShelter","goat","goatKid"]]]);for(let i of ap)oh.set(i,["village"]);var wM=new Set([...oh.values()].flat());function Qg(i,e){let t=new Set(e.flatMap(n=>oh.get(n)??[]));return Object.keys(i).filter(n=>!wM.has(n)||t.has(n))}function e0(i){return oh.get(i)??[]}var ah=class{pending=new Map;waiting=[];count=0;stopped=!1;constructor(e,t,n,s){this.catalog=e,this.models=t,this.load=n,this.release=s}expand(e){return[...new Set(e.flatMap(t=>this.catalog[t]?.lod?.far?[t,t+":far"]:[t]))]}async ensure(e,t){let n=this.expand(e),s=0;await Promise.all(n.map(async r=>{if(!this.models.has(r)){let a=this.pending.get(r);a||(a=this.fetchModel(r).finally(()=>this.pending.delete(r)),this.pending.set(r,a)),await a}this.stopped||t?.(++s,n.length)}))}async fetchModel(e){this.count<3?this.count++:await new Promise(t=>this.waiting.push(()=>t(void 0)));try{if(this.stopped)return;let t=e.endsWith(":far")?this.catalog[e.slice(0,-4)]?.lod?.far:this.catalog[e];if(!t)throw Error("Missing model "+e);let n=await this.load(t.url+"?v="+t.sha256.slice(0,16));this.stopped?this.release(n):this.models.set(e,n)}finally{let t=this.waiting.shift();t?t():this.count--}}dispose(){this.stopped=!0}};function t0(i,e){if(!e.userData.ownedMaterials){let t=Array.isArray(e.material),n=(Array.isArray(e.material)?e.material:[e.material]).map(s=>{let r=s.clone();return i.ownedMaterials.add(r),r});e.material=t?n:n[0],e.userData.ownedMaterials=!0}return e.material}function n0(i,e,t){let n=St.smoothstep(t,6,44);e.userData.moisture!==n&&(e.userData.moisture=n,e.traverse(s=>{if(!(s instanceof $e)||!/loam|soil_furrow|cultivated_soil/i.test(s.name+" "+s.material.name))return;let r=t0(i,s);r.color.setRGB(1.12-.72*n,.99-.67*n,.81-.49*n),r.roughness=1-n*.53}))}function i0(i,e,t){t!==!!e.userData.careView&&(e.userData.careView=t,e.traverse(n=>{if(!(n instanceof $e))return;let s=n.parent,r=!1,a=!1;for(;s&&s!==e;)r||=/^roof($|_)/.test(s.name),a||=/^frame($|_)/.test(s.name),s=s.parent;if(!r&&!a)return;let o=t0(i,n);o.transparent=t,o.opacity=t?r?.15:.52:1,o.depthWrite=!t,o.needsUpdate=!0,n.castShadow=!t}))}var lh=class{constructor(e){this.world=e;let t=e.models.get("props").scene.getObjectByName("contact_receiver");if(!t)throw Error("Missing GLB contact receiver");this.geometry=t.geometry,this.group=new bt,this.group.name="ground_details",e.scene.add(this.group),this.layout=""}clear(){for(let e of this.group.children)e instanceof Kt&&(e.dispose(),e.material.dispose());this.group.clear()}add(e,t){if(!e.length)return;let n=new bn({transparent:!0,depthWrite:!1,uniforms:{soil:{value:t?1:0}},vertexShader:`varying vec2 patchUV;
    void main(){patchUV=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.0);}`,fragmentShader:`varying vec2 patchUV;
    uniform float soil;
    void main(){
     vec2 p=abs(patchUV-.5)*2.;
     float g=sin(25.*p.x+9.*p.y)*sin(16.*p.y-7.*p.x);
     float d=mix(pow(pow(p.x,5.)+pow(p.y,5.),.20),length(p)+.05*g,soil);
     float falloff=1.-smoothstep(.36,1.,d);
     gl_FragColor=vec4(mix(vec3(.019,.014,.007),vec3(.38,.215,.096)+.029*g,soil),falloff*mix(.48,.76,soil));
     #include <colorspace_fragment>
    }`}),s=new Kt(this.geometry,n,e.length);s.userData.glbAsset=this.world.manifest.assets.props.url,s.renderOrder=t?-3:-2,e.forEach((r,a)=>s.setMatrixAt(a,r)),s.computeBoundingSphere(),this.group.add(s)}sync(e){let t=JSON.stringify(e);if(this.layout===t)return;this.layout=t,this.clear();let n=[],s=[];for(let r of e){let{x:a,z:o,kind:l,rotation:c}=r;if(l==="path"||l==="grass")continue;let h=this.world.buildingSize(l),[u,d]=h??(l==="bed"?[1.6,1.96]:l==="fence"?[2,.25]:[1.16,1.16]),f=new Oe().makeRotationY(c);if(f.scale(new D(u+.74,1,d+.74)).setPosition(a,.009,o),n.push(f),!h||l==="pond")continue;let p=new Oe().makeRotationY(c),y=d/2+.36;p.scale(new D(3.9,1,3.7)).setPosition(a+Math.sin(c)*y,.007,o+Math.cos(c)*y),s.push(p)}this.add(s,!0),this.add(n,!1)}dispose(){this.clear(),this.group.removeFromParent()}};function rf(i,e){let t=St.smoothstep(i,4,9)*(1-St.smoothstep(i,16,20)),n=Math.max(0,1-Math.min(Math.abs(i-6),Math.abs(i-18))/3),s=e==="rainy"?.55:e==="cloudy"?.78:1;return{sun:new Me("#b9c9ff").lerp(new Me("#fff6db"),t).lerp(new Me("#ffd290"),n),strength:(.67+2.65*t+1.52*n)*s,sky:1.16+t*.53+n*.36,exposure:.92+.14*t+.155*n,night:i<6||i>=18,far:e==="rainy"?340:e==="cloudy"?630:980}}function o0(i,e,t){return t!=="walk"?1:l0(i,e).speed/(i==="chicken"||i==="cow"?.62:i==="goatKid"?.52:.72)}var s0=[[-3.15,-3.47],[3.15,-3.47],[-3.15,-1.93],[3.15,-1.93],[-3.15,-.55],[3.15,-.55],[-3.15,.65],[3.15,.65],[-2.72,2.22],[2.72,2.22],[-2.72,3.56]],r0=[[-2.82,.55],[2.82,.55],[-1.45,-1.07],[1.45,-1.07],[-1.45,2.04],[1.45,2.04],[-2.7,-1.75],[2.7,-1.75],[-.47,-1.69],[.47,-1.69],[-.4,1.9],[.4,1.9]],a0=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function af(i,e,t,n,s="idle"){return{x:i,z:e,y:t,heading:n,clip:s,reverse:!1}}function l0(i,e){let t=e%2?1:-1;if(i==="cow"){let c=t*3.38,h=(Math.floor(e/2)-1)*2.2;return{x:c,z:h,y:.038,tx:t*2.18,tz:h,speed:.48,action:t<0?"eat":"drink",slot:"stall."+e}}if(i==="chicken"){let[c,h]=r0[e%r0.length],u=Math.floor(e/2),d=1.45*t,f=u===0?d+t*.45:u<=2?d:c,p=u===0?.55:u===1?.1:u===2?1:h+.28;return{x:c,z:h,y:.035,tx:f,tz:p,speed:.63,action:e<6?t<0?"eat":"drink":"",slot:"hen."+e}}let[n,s]=s0[e%s0.length],r=s<-1.15,a=s>1.35,o=i==="goatKid",l=r?t*(o?2.21:2.34):a?t*(o?4.03:3.94):n-t*.41;return{x:n,z:s,y:Math.abs(s)<1?.379:.342,tx:l,tz:a?2.8+(s<2.8?-.24:.24):s,speed:o?.64:.48,action:r?"eat":a?"drink":"",slot:"goat."+e}}function c0(i,e,t,n,s,r){if(i==="fish"){let A=t*(.14+e%5*.016)+e*2.39996,M=1.54+e%7*.46,T=1.1+e%6*.38,E=n?.clip==="eat"?t-n.start-e%5*.19:-1,x=e%4!==3&&E>0?a0(E/2.5)*(1-a0((E-4.6)/3)):0,w=1.52*Math.cos(e*2.39996+t*.53),k=2.74+Math.sin(e*2.39996+t*.53)*.51,L=M*Math.cos(A)*(1-x)+w*x,O=T*Math.sin(A)*(1-x)+k*x,V=-Math.atan2(T*Math.cos(A)*(1-x)+(k-O+.33*Math.cos(e*2.39996+t*.53))*x,-M*Math.sin(A)*(1-x)+(w-L-.97*Math.sin(e*2.39996+t*.53))*x);return af(L,O,.181+.031*Math.sin(t*.7+e)+.03*x,V,"swim")}let a=l0(i,e),o=-Math.atan2(a.tz-a.z,a.tx-a.x),l=a.action==="eat"?s:a.action==="drink"?r:!1,c=.14+e%5*.19+(i==="goatKid"?.43:0),h=Math.hypot(a.tx-a.x,a.tz-a.z)/a.speed,u=h*2+3.45,d=n&&a.action===n.clip?t-n.start-c:1/0,f=(t+(i==="goatKid"?Math.max(0,e-2)*4.1-.5:e*4.1)+40)%40,p=Number.isFinite(d)?d:f;if(p<0||p>u)return af(a.x,a.z,a.y,o,f>31?"rest":"idle");let y=p<h?p/h:1-Math.max(0,p-h-3.45)/h,g=p<h||p>h+3.45?"walk":l?a.action:"idle",S=af(a.x+(a.tx-a.x)*y,a.z+(a.tz-a.z)*y,a.y,o,g);return S.reverse=p>h+3.45,S}function ch(i,e){let t=Math.cos(i.rotation),n=Math.sin(i.rotation);return{...e,x:i.x+e.x*t+e.z*n,z:i.z+e.z*t-e.x*n,heading:e.heading+i.rotation}}function lr(i,e,t){return ch(i,{x:e,z:t,heading:0,y:0,clip:"",reverse:!1})}var hh=class{constructor(e){this.world=e;let t=e.models.get("props").scene;this.parts=new Kt(t.getObjectByName("droplet_template").geometry.clone(),new on({roughness:.84,flatShading:!0}),480),this.ripples=new Kt(t.getObjectByName("ripple_template").geometry.clone(),new Bn({transparent:!0,opacity:.6,depthWrite:!1}),64),this.tools=[this.parts,this.ripples];for(let n of this.tools)n.userData.glbAsset=e.manifest.assets.props.url,n.count=0,n.instanceMatrix.setUsage(ld),n.frustumCulled=!1,e.scene.add(n);this.scratch=new ut,this.color=new Me,this.events=[],this.ponds=[],this.market=void 0,this.time=6,this.weather="sunny",this.pay=-10}sync(e,t){this.ponds=t.filter(n=>n.kind==="pond"),this.market=t.find(n=>n.kind==="market"),this.time=e.tick%24,this.weather=e.weather}celebrate(e,t){let n=performance.now()/1e3;/sell|order|trade/i.test(e)&&(this.pay=n);for(let s of t.slice(0,24))this.events.push({type:e,id:s,start:n}),this.events.length>32&&this.events.shift()}piece(e,t,n,s,r,a,o,l,c=0,h=0){if(e.count>=e.instanceMatrix.count)return;let u=this.scratch;u.position.set(n,s,r),u.scale.set(a,o,l),u.rotation.set(0,c,h,"YXZ"),u.updateMatrix(),e.setMatrixAt(e.count,u.matrix),e.setColorAt(e.count++,this.color.setHex(t))}visible(e,t){let n=this.world.camera.position;return Math.hypot(e-n.x,t-n.z)<(this.world.quality==="low"?15:this.world.quality==="balanced"?24:54)}update(e,t){let n=["low","balanced"].includes(this.world.quality),s=this.time>=18||this.time<6,{sin:r,cos:a,PI:o}=Math,l=this.parts,c=this.ripples;if(c.count=0,l.count=0,this.events=this.events.filter(h=>e-h.start<1.28),!t){for(let h of this.events){let u=this.world.items.get(h.id);if(!u)continue;let d=e-h.start;if(!(d<0)){if(h.type==="harvest"){let f=this.world.basketFor?.(u)??lr(u,1.24,.61),p=Math.min(1,d);this.piece(l,8371527,u.x+(f.x-u.x)*p,.25+r(o*p)*1.07+.19*p,u.z+(f.z-u.z)*p,.19,.16,.18,d*4)}else if(d<.52)for(let f=0;f<(n?4:8);f++){let p=d/.52,y=h.type==="water";this.piece(l,y?7724287:15118155,u.x+.65*p*a(f*2.4),.17+.64*(1-p*p),u.z+.78*p*r(f*2.4),.045,.075,.045)}}}for(let h of this.ponds){let u=this.world.currentView===h.id;if(!u&&!this.visible(h.x,h.z))continue;if(this.world.entities.get(h.id)?.userData.aeratorOn)for(let p=0;p<(n?4:10);p++){let y=(e*1.9+p*.381)%1,m=lr(h,2.7+.62*a(2.4*p),1.75+.71*r(p*2.4));this.piece(l,14875634,m.x,.545+.21*r(y*o),m.z,.044,.064,.044)}let f=0;for(let p of this.world.animals.values()){if(p.facilityId!==h.id)continue;let y=p.group.position,m=p.group.scale.x;if(f++<(n?12:42)){let S=p.group.rotation.y;if(this.piece(l,1392441,y.x,.099,y.z,.26*m,.011,.09*m,S),u&&f<=(n?6:12)){let A=(e*.83+f*.38)%1;if(this.piece(l,15780473,y.x,y.y+.095*m,y.z,.142*m,.023*m,.049*m,S),A<.78){let M=(.21+.25*A)*m;this.piece(c,11790557,y.x-a(S)*M,.537,y.z+r(S)*M,(.09+.18*A)*m,1,(.06+.13*A)*m,S)}}}let g=e-(p.override?.start??-100);if(p.override?.clip==="eat"&&g>=0&&g<5&&f<=12){let S=lr(h,a(f*2.4)*1.23,2.79+.51*r(f*2.4));g<3.7&&this.piece(l,14989157,S.x,.55+Math.max(0,1-g*2),S.z,.041,.036,.041);let A=.02+(g+f*.21)%.98*.39;this.piece(c,14089191,S.x,.539,S.z,A,1,A)}}for(let p=0;p<4;p++){let y=(e*.36+p*.241)%1,m=lr(h,-3+p*1.5,Math.sin(p*6.8)*2.1);this.piece(c,11395035,m.x,.538,m.z,.08+y*.44,1,.08+y*.24)}}this.world.interiorId||this.wildlife(e,s,n)}if(this.world.hamlet?.animate(e,t),this.market){let h=this.world.farmTraffic,d=h?.phase==="loading"?1-Math.abs(h.wait/2.05-1):0,f=t?0:Math.max(0,Math.sin(Math.max(0,Math.min(1,e-this.pay))*o),d),p=lr(this.market,-.24,1.6);this.piece(l,13936979,p.x,1.22-f*.066,p.z,.34,.045,.27);let y=lr(this.market,-.47,.65);this.piece(l,4624246,y.x,.99,y.z,.285,.51,.22),this.piece(l,12683870,y.x,1.57-f*.09,y.z,.204,.243,.2),this.piece(l,14860149,y.x,1.78-f*.09,y.z,.37,.11,.37);for(let g of[-1,1]){let S=lr(this.market,-.43+g*.264,1.02+f*.15);this.piece(l,12683870,S.x,1.14+.13*f,S.z,.092,.101,.34,this.market.rotation)}let m=this.world.entities.get(this.market.id)?.getObjectByName("order_crate");m&&(m.visible=!h?.loaded,m.position.y=f*.19)}for(let h of this.tools)h.visible=h.count>0,h.visible&&(h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0))}wildlife(e,t,n){let s=this.parts,{sin:r,cos:a}=Math;for(let o=0;o<(n?6:22);o++){let l=o%5===0,c=o%3===1,h=c&&this.ponds[0],u=h?h.x+a(e*.63+o)*3.4:a(o*3.2+e*(l?.18:.04))*(l?23:30),d=h?h.z+r(e*.73+o)*3:r(o*3.2+e*(l?.18:.04))*(l?21:26);if(!this.visible(u,d)||this.weather==="rainy"&&o%3)continue;let f=(t?.9:l?6.5:1.1)+r(e*1.6+o)*.38;if(t){this.piece(s,16772951,u,f,d,.052,.049,.05);continue}let p=l?.265:.075,y=l?.08:.034;this.piece(s,l?5457725:4675399,u,f,d,y,y,p);for(let m of[-1,1])this.piece(s,l?15920865:c?6014428:16751417,u+m*p*.83,f+.036,d,p,.021,y*1.5,0,m*r(e*(l?6:16)+o)*.62)}for(let o=0;o<3;o++){let l=o===2,c=o===1,h=l?.11:c?.23:.31,u=o*16-17+r(e*.24+o)*1.4,d=l?25.6:-25.7;if(!this.visible(u,d)||this.world.farmTraffic?.onRoad({x:u,z:d},1.25))continue;let f=a(e*.24+o)>0?1:-1,p=h*(l?.6+Math.max(0,r(e*2))*2:1.03),y=l?8166463:c?14979907:9656119;this.piece(s,y,u,p,d,h,h*.56,h*.51),this.piece(s,y,u+h*.74*f,p+h*.43,d,h*.54,h*.56,h*.55);for(let m of[-1,1]){this.piece(s,l?15517784:y,u+h*.69*f,p+h*(c?.98:.81),d+m*h*.31,h*.2,h*(c?.38:.25),h*.15);for(let g of[-1,1])this.piece(s,y,u+h*.56*g,p-h*.47,d+m*h*.24,h*.15,h*.61,h*.14,0,.25*r(e*6)*m*g)}l||this.piece(s,y,u-h*f,p+h*.52,d,.065,h*.84,.055,r(e*2.6),f*.51)}}dispose(){for(let e of this.tools)e.removeFromParent(),e.dispose(),e.material.dispose(),e.geometry.dispose()}};var AM=[16777215,15703656,7457712,11707357];function of(i,e){let n=i.filter(s=>s.kind==="bed"&&Math.floor(Number(s.id.slice(4))/6)===e).sort((s,r)=>r.x-s.x)[0];return n?oi(n,.51,.63):null}function TM(i,e,t,n){let s=e.water/Ds(e),r=Zo[e.kind]||op[e.kind],a=e.kind==="tank"?1.93:e.kind==="catchment"?.84:.61;i.traverse(o=>{let l=o.name.replace(/_\d+$/,"");l==="reservoir"&&(o.visible=s>0,o.scale.y=Math.max(.001,s)),l==="float"&&(o.position.y=.14+a*s),l==="produce"&&(o.visible=!!e.stock||!!e.job&&e.job.finish<=t.tick||["twins","light","lantern"].includes(e.kind)&&(t.tick%24>=18||t.tick%24<6)),l==="friend_awning"&&(o.visible=(t.village?.friends.sari??0)>=3),l==="sapling"&&o.scale.setScalar(e.stock?1:.71+.29*e.work/r.hours),l==="flow"&&(o.visible=Qo(t,e)==="running"),l==="tilapia"&&(o.visible=e.fish>0,o.scale.setScalar(Math.cbrt(e.fish/500))),l==="lettuce"&&(o.visible=e.active,o.scale.y=.27+.73*e.work/r.hours),l==="accent"&&o.traverse(c=>{if(!(c instanceof $e)||Array.isArray(c.material))return;c.userData.baseColor||(c.userData.baseColor=c.material.color.clone()),c.userData.ownedMaterials||(c.material=c.material.clone(),c.userData.ownedMaterials=!0,n.ownedMaterials.add(c.material));let h=e.kind==="warung"&&(t.village?.friends.sari??0)>=3,u=new Me(h?16764518:AM[e.color]);c.material.color.copy(c.userData.baseColor).lerp(u,h?.84:e.color?.64:0)})})}var uh=class{constructor(e){this.world=e,this.signs=new bt,e.scene.add(this.signs),this.markers=new Map,this.crates=new Map,this.tours=[],this.active=new Map,this.locals=[],this.places=[],this.visited=new Set,this.pinned=new Set,this.paintedAt=0}sign(e,t,n,s,r,a=.39){this.visited.add(e);let o=this.markers.get(e);if(o&&o.userData.text!==n&&(this.drop(e,o),o=void 0),!o){let l=e.startsWith("plot."),c=e.startsWith("sign."),h=document.createElement("canvas");h.width=l?80:320,h.height=80;let u=h.getContext("2d");if(!u)return;l?(u.fillStyle="#ffeb99",u.beginPath(),u.arc(40,34,33,0,Math.PI*2),u.fill(),u.beginPath(),u.moveTo(23,54),u.lineTo(57,54),u.lineTo(40,79),u.fill(),u.fillStyle="#164333",u.beginPath(),u.arc(40,34,27,0,Math.PI*2),u.fill(),u.font="bold 36px Segoe UI, sans-serif",u.textAlign="center",u.textBaseline="middle",u.fillStyle="#fffbe1",u.fillText(n,40,33,44)):(u.fillStyle="#6a4225",u.fillRect(0,0,320,80),u.fillStyle="#fae9b9",u.fillRect(6,6,308,68),u.fillStyle="#244231",u.font="bold 36px Segoe UI, sans-serif",u.textAlign="center",u.textBaseline="middle",u.fillText(n,160,37,290));let d=new oo(h);d.colorSpace=Et,o=new eo(new jr({map:d,depthWrite:!1,depthTest:!l&&!c,toneMapped:!1})),o.userData.text=n,l&&(o.center.set(.5,0),o.renderOrder=12),c&&(o.renderOrder=11),this.signs.add(o),this.markers.set(e,o)}o.userData.entityId=t,o.position.set(s.x,r,s.z),o.scale.set(e.startsWith("plot.")?a:a*4,a,1)}drop(e,t){t.material.map?.dispose(),t.material.dispose(),t.removeFromParent(),this.markers.delete(e)}pinBeds(e,t){let n=new Set(e.map(s=>"plot."+s));for(let s of this.pinned)if(!n.has(s)){let r=this.markers.get(s);r&&this.drop(s,r)}this.pinned=n;for(let s of e){let r=this.world.items.get("bed."+s),a=t.plots.find(l=>l.id===s)?.crop;if(!r)continue;let o=a?a.type==="corn"?1.64:a.type==="tomato"?1.14:.54:.21;this.sign("plot."+s,r.id,String(s+1),r,o,e.length<=3?.59:.46)}}sync(e,t){this.places=t,this.visited.clear(),this.active.clear(),this.tours.length=0,this.locals.length=0,this.paintedAt=performance.now()/1e3;let n=Math.ceil(e.plots.length/6),s=t.find(r=>r.kind==="market");for(let r=0;r<n;r++){let a=of(t,r);if(!a)continue;let o=this.crates.get(r);if(!o){let h=this.world.template("props",["crate"]);h.scale.setScalar(.56),h.traverse(u=>{u.userData.entityId="basket."+r}),this.signs.add(h),this.crates.set(r,h),o=h}o.position.set(a.x,.151,a.z);let l=e.inventory.reduce((h,u)=>h+(u.sourceId.startsWith("bed.")&&Math.floor(Number(u.sourceId.slice(4))/6)===r?u.quantity:0),0),c=e.plots.filter(h=>Math.floor(h.id/6)===r&&$t(h.crop)).length;(l||c)&&this.sign("basket."+r,"basket."+r,l?"× "+l:"✓ "+c,a,.78,.29)}for(let[r,a]of this.crates)r>=n&&(this.world.discard(a),this.crates.delete(r));if(s){let r=$o(e.tick),a=e.orders.filter(h=>!h.completed).length,o=e.inventory.find(h=>h.quality>0&&h.value3000>0),l=o?el(e,o.id)?.price:hi.lettuce.price,c=o?"▣":"🥬";this.sign("orders",s.id,(r.fair?r.fair.icon+" ":"")+"☰ "+a+"   "+c+" ◉ "+l,oi(s,-2.52,2.7),1.63,.57)}for(let r of e.village?.sites??[]){let a=this.world.entities.get(r.id),o=t.find(l=>l.id===r.id);if(!(!a||!o)){if(TM(a,r,e,this.world),r.kind==="sign"&&this.sign("sign."+r.id,r.id,r.label||"MyFarmTwin",oi(o,0,0),1.31,.37),["hive","ducks","aqua","hydro","greenhouse"].includes(r.kind)){let l=[];a.traverse(c=>{/^(?:(?:bee|duck)_\d+|flow|tilapia)(?:_\d+)?$/.test(c.name)&&l.push(c)}),this.active.set(r.id,{site:r,parts:l})}r.kind==="gazebo"&&r.active&&this.tours.push({id:r.id,n:r.feed,path:gp(e,r.id),age:e.tick-r.work})}}for(let r of Ca){let a=ss[r].site,o=a==="garden"?t.find(h=>h.id==="bed.5"):t.find(h=>h.kind===a);if(!o)continue;let l=a==="garden"?[1.58,-1.12]:a==="barn"?[-3.1,4.44]:a==="pond"?[3.94,5.5]:a==="market"?[-3.95,1.5]:[-1.21,.21],c=oi(o,l[0],l[1]);this.locals.push({who:r,...c}),this.sign("npc."+r,"person."+r,ss[r].name,c,2.22,.35)}for(let[r,a]of this.markers)!this.visited.has(r)&&!this.pinned.has(r)&&this.drop(r,a)}resident(e,t,n,s){let r=this.world.life;if(!r?.visible(e.x,e.z)||this.world.farmTraffic?.onRoad(e,.6))return;let a=new Me(ss[t]?.color||"#e4a54c").getHex(),{x:o,z:l}=e,c=11957323,h=3220764,u=t==="sari"||t==="rini";r.piece(r.parts,a,o,1.03,l,.34,.45,.234),r.piece(r.parts,c,o,1.554,l,.203,.247,.215),r.piece(r.parts,u?a:h,o,1.712,l-.017,.221,.137,.23),(t==="tono"||t==="danu")&&r.piece(r.parts,15652745,o,1.779,l,.354,.083,.34),t==="chief"&&r.piece(r.parts,h,o,1.82,l,.209,.118,.207);for(let d of[-1,1]){let f=s?Math.sin(n)*.48:0;r.piece(r.parts,4213844,o+.128*d,.416,l+d*f*.37,.121,.438,.14),r.piece(r.parts,c,o+.301*d,1.077,l+.07,.084,.291,.11,0,d*(.154+Math.sin(n)*.11)),r.piece(r.parts,h,o+.083*d,1.55,l+.186,.024,.032,.021)}}animate(e,t){let n=t?0:e;this.signs.visible=!this.world.interiorId&&!this.world.photographing;for(let[s,r]of this.markers){let a=r.position.distanceTo(this.world.camera.position);r.visible=!this.world.placing&&a<(s.startsWith("npc")?14:28)}for(let s of this.locals)this.resident(s,s.who,n,!1);for(let s of this.tours){let r=s.path;if(!(r.length<2||s.age>=3))for(let a=0;a<s.n;a++){let o=Math.max(0,Math.min(.999,(s.age+(t?0:Math.min(1,(n-this.paintedAt)/12)))/3-.016*a)),l=(r.length-1)*o,c=r[Math.floor(l)],h=r[Math.ceil(l)],u=l%1;this.resident({x:c.x*(1-u)+h.x*u+.31*a,z:c.z*(1-u)+h.z*u},"visitor",n*6+a,!t)}}for(let[s,{site:r,parts:a}]of this.active){let o=this.world.items.get(s);if(!(!o||!this.world.life.visible(o.x,o.z)))for(let l of a){let c=Number(l.name.split("_")[1]||0),h=n*.47+c*Math.PI;if(l.name.startsWith("duck_"))l.position.set(.5+.84*Math.cos(h),.26+Math.sin(n*3+c)*.019,.16+.73*Math.sin(h)),l.rotation.y=-h-Math.PI/2;else if(l.name.startsWith("bee_"))l.visible=r.on&&r.water>0,l.position.set(.61*Math.cos(n*3.6+c),.84+.43*Math.cos(n*1.1+c),.56+.23*Math.sin(n*4+c));else if(/^tilapia(?:_\d+)?$/.test(l.name))l.position.set(1+.3*Math.cos(n),.24+.2*r.water/Ds(r),.18+.31*Math.sin(n)),l.rotation.y=-n-Math.PI/2;else if(l.visible){let u=r.kind==="greenhouse"?1.48:r.kind==="aqua"?1.02:.94,d=r.kind==="greenhouse"?-.52:r.kind==="aqua"?-.76:-.62,f=[[u,.64,.18],[u,.64,-.72],[u,1.23,-.72],[.08,1.23,-.96],[d,1.23,-.78],[d,r.kind==="greenhouse"?.28:1.04,.7],[u,.71,.7],[u,.64,.18]],p=n*3.25%7,y=Math.floor(p);l.position.fromArray(f[y].map((m,g)=>m+(f[y+1][g]-m)*(p-y)))}}}}dispose(){for(let[e,t]of this.markers)this.drop(e,t);this.signs.removeFromParent(),this.crates.clear(),this.active.clear()}};var h0={type:"change"},cf={type:"start"},d0={type:"end"},dh=new fi,u0=new un,EM=Math.cos(70*St.DEG2RAD),Ht=new D,wn=2*Math.PI,ot={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},lf=1e-6,fh=class extends xo{constructor(e,t=null){super(e,t),this.state=ot.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ms.ROTATE,MIDDLE:ms.DOLLY,RIGHT:ms.PAN},this.touches={ONE:gs.ROTATE,TWO:gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Ct,this._lastTargetPosition=new D,this._quat=new Ct().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new sa,this._sphericalDelta=new sa,this._scale=1,this._panOffset=new D,this._rotateStart=new Pe,this._rotateEnd=new Pe,this._rotateDelta=new Pe,this._panStart=new Pe,this._panEnd=new Pe,this._panDelta=new Pe,this._dollyStart=new Pe,this._dollyEnd=new Pe,this._dollyDelta=new Pe,this._dollyDirection=new D,this._mouse=new Pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=CM.bind(this),this._onPointerDown=RM.bind(this),this._onPointerUp=PM.bind(this),this._onContextMenu=UM.bind(this),this._onMouseWheel=DM.bind(this),this._onKeyDown=NM.bind(this),this._onTouchStart=OM.bind(this),this._onTouchMove=kM.bind(this),this._onMouseDown=IM.bind(this),this._onMouseMove=LM.bind(this),this._interceptControlDown=FM.bind(this),this._interceptControlUp=BM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ot.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(h0),this.update(),this.state=ot.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Ht.copy(t).sub(this.target),Ht.applyQuaternion(this._quat),this._spherical.setFromVector3(Ht),this.autoRotate&&this.state===ot.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=wn:n>Math.PI&&(n-=wn),s<-Math.PI?s+=wn:s>Math.PI&&(s-=wn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ht.setFromSpherical(this._spherical),Ht.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ht),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ht.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new D(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ht.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(dh.origin.copy(this.object.position),dh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(dh.direction))<EM?this.object.lookAt(this.target):(u0.setFromNormalAndCoplanarPoint(this.object.up,this.target),dh.intersectPlane(u0,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>lf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>lf||this._lastTargetPosition.distanceToSquared(this.target)>lf?(this.dispatchEvent(h0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?wn/60*this.autoRotateSpeed*e:wn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ht.setFromMatrixColumn(t,0),Ht.multiplyScalar(-e),this._panOffset.add(Ht)}_panUp(e,t){this.screenSpacePanning===!0?Ht.setFromMatrixColumn(t,1):(Ht.setFromMatrixColumn(t,0),Ht.crossVectors(this.object.up,Ht)),Ht.multiplyScalar(e),this._panOffset.add(Ht)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ht.copy(s).sub(this.target);let r=Ht.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Pe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function RM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function CM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function PM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(d0),this.state=ot.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function IM(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ot.DOLLY;break;case ms.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ot.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ot.ROTATE}break;case ms.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ot.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ot.PAN}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(cf)}function LM(i){switch(this.state){case ot.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ot.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ot.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function DM(i){this.enabled===!1||this.enableZoom===!1||this.state!==ot.NONE||(i.preventDefault(),this.dispatchEvent(cf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(d0))}function NM(i){this.enabled!==!1&&this._handleKeyDown(i)}function OM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case gs.ROTATE:if(this.enableRotate===!1){this.state=ot.NONE;break}this._handleTouchStartRotate(i),this.state=ot.TOUCH_ROTATE;break;case gs.PAN:if(this.enablePan===!1){this.state=ot.NONE;break}this._handleTouchStartPan(i),this.state=ot.TOUCH_PAN;break;default:this.state=ot.NONE}break;case 2:switch(this.touches.TWO){case gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ot.TOUCH_DOLLY_PAN;break;case gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ot.TOUCH_DOLLY_ROTATE;break;default:this.state=ot.NONE}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(cf)}function kM(i){switch(this._trackPointer(i),this.state){case ot.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ot.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ot.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ot.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ot.NONE}}function UM(i){this.enabled!==!1&&i.preventDefault()}function FM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function BM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function f0(i,e){let t=i.map(s=>new Qs(s)),n=new Map(e.map(s=>[s.name,t.map(r=>r.clipAction(s))]));return{mixers:t,actions:n,dispose(){for(let s of t)s.stopAllAction(),s.uncacheRoot(s.getRoot())}}}var pa={haze:new Me("#bbd1db"),zenith:new Me("#5b9cc6"),cloud:new Me("#f2f5f3")},hf={haze:new Me("#d0bca4"),zenith:new Me("#6482aa"),cloud:new Me("#e3c4b3")},uf={haze:new Me("#36494f"),zenith:new Me("#152337"),cloud:new Me("#8198a7")},zM=`
 uniform mat4 inverseProjection;
 uniform mat4 cameraToWorld;
 varying vec3 viewDirection;

 void main() {
  // Unproject a far-plane point and transform only its direction.
  vec4 clip = vec4(position.xy, 1.0, 1.0);
  viewDirection = mat3(cameraToWorld) * (inverseProjection * clip).xyz;
  gl_Position = clip;
 }
`,HM=`
 uniform vec3 haze;
 uniform vec3 zenith;
 uniform vec3 cloudLight;
 uniform float sunlight;
 varying vec3 viewDirection;

 float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
 }

 float cloudNoise(vec2 p) {
  vec2 cell = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(cell), hash(cell + vec2(1.0, 0.0)), f.x),
             mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0)), f.x), f.y);
 }

 void main() {
  vec3 ray = normalize(viewDirection);
  float altitude = max(0.0, ray.y);
  vec3 atmosphere = mix(haze, zenith, 1.0 - exp(-4.0 * altitude));
  vec2 clouds = ray.xz * 1.65 / (altitude + 0.15);
  float cover = 0.58 * cloudNoise(clouds)
              + 0.27 * cloudNoise(clouds * 2.07 + 9.5)
              + 0.15 * cloudNoise(clouds * 4.11 - 17.0);
  float opacity = smoothstep(0.44, 0.76, cover) * smoothstep(0.012, 0.17, altitude);
  vec3 cloudColor = mix(haze, cloudLight, smoothstep(0.41, 0.7, cover));
  gl_FragColor = vec4(mix(atmosphere, cloudColor, opacity * sunlight), 1.0);
  #include <colorspace_fragment>
 }
`,ph=class{constructor(e){this.haze=pa.haze.clone(),this.uniforms={inverseProjection:{value:e.projectionMatrixInverse},cameraToWorld:{value:e.matrixWorld},haze:{value:this.haze},zenith:{value:pa.zenith.clone()},cloudLight:{value:pa.cloud.clone()},sunlight:{value:1}};let t=new bn({uniforms:this.uniforms,vertexShader:zM,fragmentShader:HM,depthWrite:!1,depthTest:!0,toneMapped:!1});this.mesh=new $e(new Ks(2,2),t),this.mesh.name="farm_atmosphere",this.mesh.frustumCulled=!1,this.mesh.renderOrder=100}setHour(e){let t=St.smoothstep(e,4,8)*(1-St.smoothstep(e,17,21)),n=Math.max(0,1-Math.min(Math.abs(e-6),Math.abs(e-18))/3)*.83;this.haze.copy(uf.haze).lerp(pa.haze,t).lerp(hf.haze,n),this.uniforms.zenith.value.copy(uf.zenith).lerp(pa.zenith,t).lerp(hf.zenith,n),this.uniforms.cloudLight.value.copy(uf.cloud).lerp(pa.cloud,t).lerp(hf.cloud,n),this.uniforms.sunlight.value=.3+t*.7}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};var df=new Set(["coop","goatShelter","barn"]),GM=new Set(["bed","pond","market",...df]);function p0(i,e){let t=[];for(let n of i){if(!GM.has(n.kind))continue;let{width:s,depth:r}=ai[n.kind],a=n.kind==="bed",l=(a?[[0,-r/2-.58],[0,r/2+.58],[s/2+.58,0],[-s/2-.58,0]]:[[s*.15,r/2+1.05],[-s*.19,r/2+1.05],[s/2+1.2,0],[-s/2-1.2,0],[0,-r/2-1.2]]).find(([u,d])=>{let f=oi(n,u,d);return e.clear(f,f)});if(!l)continue;let[c,h]=l;t.push({id:n.id,kind:a?"field":n.kind,approach:sn(n,c,h),facing:oi(n,c*.58,h*.58)})}return t}var mh=class{constructor(e=Math.random){this.random=e,this.sites=[],this.directByKind=new Map,this.directBySite=new Map,this.waterByKind=new Map,this.waterBySite=new Map,this.directSinceWater=0,this.waterAfter=2,this.lastWaterWorker=-1}sample(e){return e[Math.floor(this.random()*e.length)]}leastAssigned(e,t,n){let s=Math.min(...e.map(r=>t.get(n(r))??0));return e.filter(r=>(t.get(n(r))??0)===s)}chooseSite(e,t,n){let s=this.leastAssigned(e,t,o=>o.kind),r=this.sample([...new Set(s.map(o=>o.kind))]),a=this.sample(this.leastAssigned(s.filter(o=>o.kind===r),n,o=>o.id));return t.set(r,(t.get(r)??0)+1),n.set(a.id,(n.get(a.id)??0)+1),a}assign(e,t,n){let s=new Set(e.map(d=>d.site.id)),r=this.sites.filter(d=>!s.has(d.id));if(!r.length)return null;let a=r.filter(d=>d.id!==n),o=a.length?a:r,l=new Set(e.map(d=>d.site.kind)),c=o.filter(d=>!l.has(d.kind));if(this.directSinceWater>=this.waterAfter&&t!==this.lastWaterWorker&&!e.some(d=>d.mode==="water")){let d=o.filter(p=>p.kind!=="market"),f=d.filter(p=>!l.has(p.kind));if(d.length){let p=this.chooseSite(f.length?f:d,this.waterByKind,this.waterBySite);return this.lastWaterWorker=t,this.directSinceWater=0,this.waterAfter=3+Math.floor(this.random()*3),{mode:"water",site:p}}}let h=c.length?c:o;if(this.directByKind.has("field")){if(![...df].some(d=>this.directByKind.has(d))){let d=h.filter(f=>df.has(f.kind));d.length&&(h=d)}}else{let d=h.filter(f=>f.kind==="field");d.length&&(h=d)}let u=this.chooseSite(h,this.directByKind,this.directBySite);return this.directSinceWater++,{mode:u.kind==="market"?"market":"tend",site:u}}};var ff=sn(vr,1.1,2.65),m0=sn(vr,.78,1.22),VM=oi(vr,.69,.62),WM=17;function xs(i,e){let t=i.getObjectByName(e);if(!t)throw Error("Missing farm activity part: "+e);return t}function Wn(i,e){i.position.set(e.x,e.y,e.z)}function Si(i,e){let t=e.x-i.position.x,n=e.z-i.position.z;Math.hypot(t,n)>.02&&(i.rotation.y=Math.atan2(t,n))}function Pn(i,e){i.bucket.visible=e==="empty"||e==="water",i.water.visible=e==="water",i.basket.visible=e==="produce",i.parcel.visible=e==="meal",i.pour.visible=!1}function g0(i,e){if(i.active===e)return;let t=i.actions.get(i.active),n=i.actions.get(e);n&&(i.active=e,n.reset().setEffectiveWeight(1).play(),t&&n.crossFadeFrom(t,.14,!1))}function XM(i,e){let t=e%2?"workerWoman":"workerMan",n=i.clone(t),s=new Qs(n),r=new Map;for(let l of i.models.get(t).animations){let c=s.clipAction(l),h=["fill","pour","tend","pickup"].includes(l.name);c.setLoop(h?Xc:qc,h?1:1/0),c.clampWhenFinished=h,r.set(l.name,c)}let a=i.template("infrastructure",["market_food_parcel"]);a.position.set(0,-.39,.02),a.rotation.x=.43,xs(n,"worker_hand_1").add(a);let o={node:n,mixer:s,actions:r,active:"",index:e,next:"choose",wait:0,path:[],speed:2.15,headingHome:!1,atDoor:!1,job:null,bucket:xs(n,"water_bucket"),water:xs(n,"bucket_water"),pour:xs(n,"bucket_pour"),basket:xs(n,"market_basket"),parcel:a};return n.name="farm_worker_"+(e+1),n.visible=!1,Pn(o,"none"),o}function pf(i,e,t){let n=nn[e-1],[s,r,a]=n.entrance,o=t?up.depth:n.dimensions[1];return{door:sn(i,s,a,r),steps:sn(i,s,n.dimensions[1]/2+.18),approach:sn(i,s,o/2+1.05)}}var gh=class{constructor(e,t=Math.random){this.world=e,this.group=new bt,this.group.name="farm_daily_activity",this.workers=Array.from({length:4},(n,s)=>XM(e,s)),this.group.add(...this.workers.map(n=>n.node)),this.windmill=e.clone("windPump"),Wn(this.windmill,sn(vr,0,0)),this.windmill.rotation.y=vr.rotation,this.rotor=xs(this.windmill,"windmill_rotor"),this.rod=xs(this.windmill,"windmill_pump_rod"),this.stream=xs(this.windmill,"windmill_water_stream"),this.stream.visible=!1,this.lodge=e.template("house",[nn[0].model]),Wn(this.lodge,sn(Is,0,0)),this.lodge.rotation.y=Is.rotation,this.group.add(this.windmill,this.lodge),e.scene.add(this.group),this.home=pf(Is,1,!1),this.doors=null,this.routes=new Ls([],!1),this.jobs=new mh(t),this.layoutKey="",this.homeKey="",this.daylight=null,this.report="",this.completed={},this.completedSites={},this.waterTrips=0,this.requests=[],this.assigned=new Set,this.mealOrder=null,this.mealMarket=void 0,this.mealRun=null,this.mealRetry=0}sync(e,t,n,s=null){let r=t.find(g=>g.kind==="house"),a=JSON.stringify(t),o=JSON.stringify([r,n]),l=this.layoutKey!==a,c=this.homeKey!==o;if(l&&(this.layoutKey=a,this.requests.length=0,this.assigned.clear(),this.routes=new Ls(t,!!r),this.jobs.sites=p0(t,this.routes)),c){this.homeKey=o,this.lodge.visible=!r,this.home=r?pf(r,n,!0):pf(Is,1,!1);let g=r?this.world.entities.get(r.id):this.lodge;this.doors=g?.getObjectByName("house_entry_doors")??null}let h=e%24,u=h>=br&&h<WM,d=this.daylight===null,f=this.daylight!==u;this.daylight=u,u||(this.requests.length=0,this.assigned.clear());let p=s?.pickup?s:null,y=li(this.mealOrder,p),m=l||c||this.mealOrder?.pickup==="carrying"&&p?.pickup==="requested";if(y||(this.releaseMeal(),this.mealRetry=0),this.mealOrder=p,this.mealMarket=p?t.find(g=>g.id===p.marketId&&g.kind==="market"):void 0,d||f||l||c){for(let A of this.workers)A!==this.mealRun?.worker&&(A.job=null);let g=d&&u?Math.floor(this.jobs.random()*this.workers.length):0,S=[...this.workers.slice(g),...this.workers.slice(0,g)];for(let A of S)A!==this.mealRun?.worker&&(d&&u?(A.node.visible=!0,this.choose(A,!0)):u&&(f||!A.node.visible)?(A.node.visible=!1,this.hold(A,A.index*.86,"wake","idle")):u?this.choose(A):d||!A.node.visible?this.sleep(A):this.headHome(A))}this.mealRun&&(m?this.startMeal(this.mealRun.worker):p?.pickup==="carrying"&&this.mealRun.worker.next==="meal_lift"&&this.carryMeal(this.mealRun)),this.audit()}startMeal(e){if(!this.mealOrder||!this.mealMarket)return;let t=Jo(this.mealMarket);if(this.mealOrder.pickup==="carrying"){let h=e??this.workers.find(u=>u.job?.mode!=="water")??this.workers[0];h.node.visible=!0,h.job=null,h.headingHome=!1,h.atDoor=!1,Wn(h.node,t.counter),Si(h.node,t.facing),this.mealRun={worker:h,station:t},this.carryMeal(this.mealRun);return}let r=(e?[e]:this.workers).flatMap(h=>{let u=!!e||!h.node.visible||h.atDoor,d=u?this.home.approach:h.node.position,f=this.routes.route(d,t.entry),p=f.at(-1);if(!p||Math.hypot(p.x-t.entry.x,p.z-t.entry.z)>.08)return[];let y=f.reduce((m,g,S)=>{let A=f[S-1]??d;return m+Math.hypot(g.x-A.x,g.z-A.z)},u?4:0);return[{worker:h,inside:u,route:f,cost:y+(h.job?.mode==="water"?100:0)}]}).sort((h,u)=>h.cost-u.cost)[0];if(!r){this.releaseMeal();return}let{worker:a,inside:o,route:l}=r;this.mealRun={worker:a,station:t},a.node.visible=!0,a.job=null,a.headingHome=!1,a.atDoor=o,Pn(a,"none");let c=o?[this.home.steps,this.home.approach]:[];o&&(Wn(a.node,this.home.door),Si(a.node,this.home.approach)),this.follow(a,[...c,...l,t.porch,t.counter],"meal_grasp","walk",2.7)}carryMeal({worker:e,station:t}){Pn(e,"meal"),e.atDoor=!1;let n=this.routes.route(t.entry,this.home.approach);if(!n.length){this.hold(e,.8,"meal_lift","idle");return}this.follow(e,[t.porch,t.entry,...n],"meal_enter","carry",2.65)}releaseMeal(){if(!this.mealRun)return;let{worker:e}=this.mealRun;this.mealRun=null,this.sleep(e),this.daylight&&this.hold(e,.65,"wake","idle")}doorBusy(e){return this.workers.some(t=>t!==e&&t.node.visible&&t.atDoor&&Math.hypot(t.node.position.x-this.home.door.x,t.node.position.z-this.home.door.z)<1.45)}placeNearWork(e,t){let{approach:n,facing:s}=t,r=Math.atan2(n.x-s.x,n.z-s.z),a=this.jobs.random()<.5?-1:1,o={...n,rotation:r},l=[sn(o,a*2,4+this.jobs.random()*2),sn(o,-a*2,3),n].find(c=>this.routes.clear(c,n))??n;Wn(e.node,l),Si(e.node,n)}choose(e,t=!1){this.assigned.delete(e),e.headingHome=!1,e.atDoor=!1;let n=this.workers.flatMap(a=>a!==e&&a.node.visible&&a.job?[a.job]:[]),s=!t&&this.reserve(e)||this.jobs.assign(n,e.index,e.job?.site.id);if(e.job=s,!s){t&&Wn(e.node,this.home.approach),Pn(e,"none"),this.hold(e,.8+this.jobs.random()*.75,"choose","idle");return}if(s.mode==="water"){t?(Wn(e.node,m0),this.step(e,"fill")):(Pn(e,"empty"),this.travel(e,ff,"pump_approach","carry"));return}t&&this.placeNearWork(e,s.site);let r=s.mode==="market";Pn(e,r?"produce":"none"),this.travel(e,s.site.approach,r?"market_stop":"tend_site",r?"carry":"walk",1.7+this.jobs.random()*.55)}wake(e){e.node.visible=!0,Wn(e.node,this.home.door),Si(e.node,this.home.approach),e.headingHome=!1,e.atDoor=!0,Pn(e,"none"),this.follow(e,[this.home.steps,this.home.approach],"choose","walk")}headHome(e){let t=e.atDoor;e.headingHome=!0,e.atDoor=t,e.job=null,Pn(e,"none"),t?this.follow(e,[this.home.door],"sleep","walk",2.3):this.travel(e,this.home.approach,"enter_home","walk",3.1)}sleep(e){e.node.visible=!1,e.path=[],e.wait=0,e.atDoor=!1,e.headingHome=!0,e.next="sleep",e.job=null,Pn(e,"none"),Wn(e.node,this.home.door)}travel(e,t,n,s,r){let a=this.routes.route(e.node.position,t);if(!a.length){e.job=null,this.hold(e,.8,e.headingHome?"home_path":"choose","idle");return}if(e.headingHome){let o=0,l=e.node.position;for(let c of a)o+=Math.hypot(c.x-l.x,c.z-l.z),l=c;r=Math.max(r??3.1,o/16)}this.follow(e,a,n,s,r)}follow(e,t,n,s,r=2.15){e.path=t,e.wait=0,e.speed=r,e.next=n,g0(e,s),(s==="walk"||s==="carry")&&e.actions.get(s)?.setEffectiveTimeScale(Math.min(2.25,r/1.5))}hold(e,t,n,s){e.path=[],e.wait=t,e.next=n,g0(e,s)}step(e,t){switch(t){case"wake":this.wake(e);break;case"choose":this.choose(e);break;case"pump_approach":this.follow(e,[m0],"fill","carry",1.35);break;case"fill":Pn(e,"empty"),Si(e.node,VM),this.hold(e,1.76,"carry_out","fill");break;case"carry_out":Pn(e,"water"),this.follow(e,[ff],"carry_to_site","carry",1.6);break;case"carry_to_site":e.job&&this.travel(e,e.job.site.approach,"deliver","carry");break;case"deliver":e.job&&Si(e.node,e.job.site.facing),this.hold(e,1.75,"choose","pour"),this.record(e.job);break;case"tend_site":e.job&&Si(e.node,e.job.site.facing),this.hold(e,2.3+this.jobs.random()*2.15,"choose","tend"),this.record(e.job);break;case"market_stop":e.job&&Si(e.node,e.job.site.facing),Pn(e,"none"),this.hold(e,2.2+this.jobs.random()*1.7,"choose","idle"),this.record(e.job);break;case"home_path":this.headHome(e);break;case"enter_home":this.doorBusy(e)?this.hold(e,.45,"enter_home","idle"):(e.atDoor=!0,this.follow(e,[this.home.steps,this.home.door],"sleep","walk",2.45));break;case"meal_grasp":e.atDoor=!1,this.mealRun&&Si(e.node,this.mealRun.station.facing),this.hold(e,.82,"meal_lift","pickup");break;case"meal_lift":if(this.mealOrder?.pickup==="carrying"&&this.mealRun){this.carryMeal(this.mealRun);break}this.mealOrder&&this.world.options?.onMealProgress?.("carryFood",this.mealOrder),this.mealOrder?.pickup==="requested"&&this.hold(e,.35,"meal_lift","pickup");break;case"meal_enter":this.doorBusy(e)?this.hold(e,.4,"meal_enter","idle"):(e.atDoor=!0,this.follow(e,[this.home.steps,this.home.door],"meal_finish","carry",2.1));break;case"meal_finish":this.mealOrder&&this.world.options?.onMealProgress?.("finishFood",this.mealOrder),this.mealRun?.worker===e&&this.hold(e,.45,"meal_finish","idle");break;case"sleep":this.sleep(e);break}}walk(e,t){let n=e.node.position,s=t*e.speed;for(;e.path.length&&s>0;){let r=e.path[0],a=r.x-n.x,o=r.z-n.z,l=Math.hypot(a,r.y-n.y,o);if(l>.02){let c=Math.atan2(a,o),h=e.node.rotation.y,u=Math.atan2(Math.sin(c-h),Math.cos(c-h));e.node.rotation.y+=St.clamp(u,-t*6.3,t*6.3)}if(l<=s)s-=l,Wn(e.node,r),e.path.shift();else{let c=s/l;n.x+=a*c,n.z+=o*c,n.y+=(r.y-n.y)*c;break}}}update(e,t){if(this.requests.length&&this.daylight&&this.dispatch(),this.daylight===null)return;this.mealOrder&&!this.mealRun&&(this.mealRetry-=e)<=0&&this.world.options?.canDeliverFood?.()!==!1&&(this.mealRetry=1,this.startMeal()),t||(this.rotor.rotation.z=(this.rotor.rotation.z+e*.86)%(Math.PI*2)),this.rod.position.y=Math.sin(this.rotor.rotation.z)*.095,this.stream.visible=!1;for(let s of this.workers){if(!s.node.visible){s.next==="wake"&&(s.wait-=e)<=0&&this.step(s,"wake");continue}t||s.mixer.update(e),s.active==="fill"&&s.wait>0&&(this.stream.visible=s.wait>.22,s.water.visible=s.wait<.8),s.active==="pour"&&s.wait>0&&(s.pour.visible=!t&&s.wait<1.1&&s.wait>.32,s.water.visible=s.wait>1.1),!(s.path.length&&(t?(Wn(s.node,s.path[s.path.length-1]),s.path=[]):this.walk(s,e),s.path.length))&&(s.wait-=e,s.wait<=0&&this.step(s,s.next))}let n=this.workers.some(s=>s.node.visible&&s.atDoor&&Math.hypot(s.node.position.x-this.home.door.x,s.node.position.z-this.home.door.z)<2);for(let s of this.doors?.children??[]){let r=n?s.userData.openDirection*1.17:0;s.rotation.y=t?r:St.lerp(s.rotation.y,r,Math.min(1,e*9))}this.audit()}record(e){if(!e)return;let{kind:t,id:n}=e.site;this.completed[t]=(this.completed[t]??0)+1,this.completedSites[n]=(this.completedSites[n]??0)+1,e.mode==="water"&&this.waterTrips++,this.world.host.dataset.workerTrips=JSON.stringify(this.completed),this.world.host.dataset.workerSitesVisited=JSON.stringify(this.completedSites),this.world.host.dataset.workerWaterTrips=String(this.waterTrips)}request(e,t){if(!this.daylight)return;let n=this.jobs.sites.find(s=>s.id===e);!n||this.requests.some(s=>s.site===n&&s.mode===t)||(this.requests.length<6&&this.requests.push({site:n,mode:t}),this.dispatch())}reserve(e){let t=this.workers.filter(s=>e!==s),n=this.requests.findIndex(s=>t.every(r=>r.job?.site!==s.site&&(s.mode!=="water"||r.job?.mode!=="water")));return n<0?null:(this.assigned.add(e),this.requests.splice(n,1)[0])}welcome(e){let t=this.workers.find(s=>s.node.visible&&s.job?.mode!=="water"&&!s.atDoor),n=this.jobs.sites.find(s=>s.id===e);!n||!t||this.mealRun||!this.daylight||(Wn(t.node,n.approach),Si(t.node,n.facing),t.job={site:n,mode:"tend"},Pn(t,"none"),this.hold(t,4.3,"choose","tend"))}dispatch(){if(!this.daylight||!this.requests.length)return;let e=this.requests[0],t=e.mode==="water"?ff:e.site.approach,n=this.workers.flatMap(s=>{if(this.assigned.has(s)||!s.node.visible||s.atDoor||s.headingHome||this.mealRun?.worker===s||s.job?.mode==="water"||["fill","pour","tend"].includes(s.active))return[];if(this.workers.some(o=>o!==s&&(o.job?.site===e.site||e.mode==="water"&&o.job?.mode==="water")))return[];let r=this.routes.route(s.node.position,t),a=r.at(-1);return!a||Math.hypot(a.x-t.x,a.z-t.z)>.15?[]:[{worker:s,distance:r.reduce((o,l,c)=>{let h=r[c-1]??s.node.position;return o+Math.hypot(h.x-l.x,h.z-l.z)},0)}]}).sort((s,r)=>s.distance-r.distance);n.length&&this.choose(n[0].worker)}audit(){let e=this.workers.map(n=>n.node.visible?n===this.mealRun?.worker?{action:n.active,destination:n.parcel.visible?"house":"market",mode:"meal",site:n.parcel.visible?"house":this.mealOrder?.marketId}:{action:n.active,destination:n.job?.site.kind??(n.headingHome||n.atDoor?"house":"farm"),mode:n.job?.mode??null,site:n.job?.site.id??null}:{action:"indoors",destination:"house",mode:null,site:null});this.world.host.dataset.mealPickup=this.mealOrder?.pickup??"idle",this.world.host.dataset.mealWorker=this.mealRun?String(this.mealRun.worker.index+1):"";let t=JSON.stringify(e);t!==this.report&&(this.report=t,this.world.host.dataset.workerJobs=t,this.world.host.dataset.workersAtHome=String(e.filter(n=>n.action==="indoors").length))}dispose(){for(let e of this.workers)e.mixer.stopAllAction(),e.mixer.uncacheRoot(e.node);this.group.removeFromParent()}};var cr=35,qM=1.715,Do={x:54,z:cr},No={x:-54,z:cr},YM=17,$i=(i,e)=>Math.hypot(e.x-i.x,e.z-i.z),Ji=(i,e,t)=>({x:St.lerp(i.x,e.x,t),z:St.lerp(i.z,e.z,t)});function KM(i,e){let t=[i[0]];for(let n=1;n<i.length-1;n++){let s=i[n-1],r=i[n],a=i[n+1],o=$i(s,r),l=$i(r,a),c=Math.min(3.1,o*.44,l*.44);if(c<.24){t.push(r);continue}let h=Ji(r,s,c/o),u=Ji(r,a,c/l),d=Array.from({length:6},(f,p)=>{let y=p/5;return Ji(Ji(h,r,y),Ji(r,u,y),y)});d.every((f,p)=>e.clear(p?d[p-1]:h,f))?t.push(...d):t.push(r)}return t.push(i[i.length-1]),t}function jM(i){let e=i.find(o=>o.kind==="market");if(!e)return null;let t=new Ls(i,i.some(o=>o.kind==="house"),{clearance:1.18,fences:!0}),{width:n,depth:s}=ai.market,r=[[.32,s/2+3.2],[-1.4,s/2+3.2],[n/2+3.1,0],[-n/2-3.1,0],[0,-s/2-3.2]];for(let[o,l]of r){let c=sn(e,o,l);if(!t.clear(c,c))continue;let h=Math.round(St.clamp(c.x,-40,40));for(let u of[0,4,-4,9,-9,15,-15,23,-23]){let d={x:St.clamp(h+u,-41,41),z:cr};if($i(d,c)<2||!t.clear(d,d))continue;let f=t.route(d,c);if(!f.length)continue;let p={x:d.x+4.2,z:cr},y=[p,d,...f].filter((m,g,S)=>g===0||$i(S[g-1],m)>.08);return{lane:KM(y,t),roadside:!1}}}return{lane:[{x:St.clamp(e.x,-42,42),z:cr}],roadside:!0}}function ZM(i,e=3.25){let t=[i[0]];for(let n=1;n<i.length;n++){let s=Math.ceil($i(i[n-1],i[n])/e);for(let r=1;r<=s;r++)t.push(Ji(i[n-1],i[n],r/s))}return t}function _0(i,e,t){let n=t.x-e.x,s=t.z-e.z,r=St.clamp(((i.x-e.x)*n+(i.z-e.z)*s)/(n*n+s*s),0,1);return $i(i,Ji(e,t,r))}function mf(i,e){i.position.set(e.x,is(e.x,e.z)+.051,e.z)}function x0(i,e,t){let n=Math.atan2(Math.sin(e-i.rotation.y),Math.cos(e-i.rotation.y));return i.rotation.y+=St.clamp(n,-t,t),Math.abs(n)<=t}function y0(i,e,t,n,s,r,a,o=!1){let l=r?1/0:s*a,c=o?-1:1;for(;e.length&&l>0;){let h=e[0],u=$i(i.position,h);if(u>.001){let d=Math.atan2((h.x-i.position.x)*c,(h.z-i.position.z)*c);x0(i,d,r?1/0:s*3.2);let f=Math.min(u,l);for(let p of t)r||(p.rotation.x+=c*f/n);mf(i,Ji(i.position,h,f/u))}if(u>l)break;l-=u,e.shift()}}var _h=class{constructor(e){this.world=e,this.group=new bt,this.branchMeshes=[],this.trunkMeshes=this.addRoad([Do,No],!1),this.truck=e.template("infrastructure",["market_truck"]),this.cargo=this.truck.getObjectByName("truck_load"),this.wheels=[],this.truck.traverse(t=>{t.userData.truckWheel&&this.wheels.push(t)}),this.truck.visible=!1,this.scooter=e.template("infrastructure",["delivery_scooter"]),this.payload=this.scooter.getObjectByName("courier_payload"),this.scooterWheels=[],this.scooter.traverse(t=>{t.userData.courierWheel&&this.scooterWheels.push(t)}),this.parcel=e.template("infrastructure",["market_food_parcel"]),this.scooter.visible=!1,this.parcel.visible=!1,this.group.add(this.truck,this.scooter,this.parcel),e.scene.add(this.group),this.route=null,this.phase="waiting",this.path=[],this.courierPhase="waiting",this.courierPath=[],this.foodOrder=null,this.courierOrder=null,this.market=void 0,this.courierWait=0,this.courierRetry=0,this.handoffStarted=!1,this.lastVehicle="truck",this.layoutKey="",this.open=!1,this.wait=3.4,this.loaded=!1,this.pickups=0,this.report=""}tiles(e,t){let n=this.world.models.get("infrastructure").scene.getObjectByName(e);if(!(n instanceof $e))throw Error("Missing road template "+e);let s=new Kt(n.geometry,n.material,t);return s.userData.glbAsset=this.world.manifest.assets.infrastructure.url,s.receiveShadow=!0,s.castShadow=!1,this.group.add(s),s}addRoad(e,t){if(e.length<2)return[];let n=ZM(e),s=this.tiles("road_strip",n.length-1),r=new ut,a=t?.047:.032;r.rotation.order="YXZ";for(let l=1;l<n.length;l++){let c=n[l-1],h=n[l],u=Ji(c,h,.5);r.position.set(u.x,is(u.x,u.z)+a,u.z),r.rotation.y=Math.atan2(h.x-c.x,h.z-c.z),r.rotation.x=-Math.atan2(is(h.x,h.z)-is(c.x,c.z),$i(c,h)),r.scale.set(1,1,$i(c,h)+.054),r.updateMatrix(),s.setMatrixAt(l-1,r.matrix)}if(s.computeBoundingSphere(),!t)return[s];let o=this.tiles("road_joint",n.length);for(let[l,c]of n.entries())r.position.set(c.x,is(c.x,c.z)+a+.004+l*4e-5,c.z),r.rotation.set(0,0,0),r.scale.set(1,1,1),r.updateMatrix(),o.setMatrixAt(l,r.matrix);return o.computeBoundingSphere(),[s,o]}onRoad(e,t=.435){let n=qM+t;if(_0(e,No,Do)<n)return!0;let s=this.route?.lane??[];return s.some((r,a)=>a>0&&_0(e,s[a-1],r)<n)}sync(e,t,n=null){let s=e%24;this.open=s>=br&&s<YM;let r=JSON.stringify(t),a=r!==this.layoutKey;if(a){this.layoutKey=r,this.market=t.find(l=>l.kind==="market");let o=jM(t);if(JSON.stringify(o)!==JSON.stringify(this.route)){for(let l of this.branchMeshes)l.removeFromParent(),l.dispose();this.route=o,this.branchMeshes=o?this.addRoad(o.lane,!0):[],this.phase="waiting",this.wait=3.4,this.truck.visible=!1,this.loaded=!1,this.stopCourier()}}if(this.courierOrder&&!li(this.courierOrder,n)&&["arriving","droppingOff"].includes(this.courierPhase)&&!this.handoffStarted&&this.stopCourier(),li(this.foodOrder,n)||(this.courierRetry=0),this.foodOrder=n,this.parcel.visible=!!n&&n.deliveredTick!==null&&n.pickup!=="carrying"&&n.marketId===this.market?.id,this.parcel.visible&&this.market){let{x:o,y:l,z:c}=Jo(this.market).parcel;this.parcel.position.set(o,l,c),this.parcel.rotation.y=this.market.rotation}return this.audit(),a}drive(e,t){this.phase=e,this.path=t}update(e,t){let n=this.route;if(n){if(this.courierRetry=Math.max(0,this.courierRetry-e),this.phase==="waiting"&&this.open&&(this.wait=Math.max(0,this.wait-e)),this.scooter.visible){this.updateCourier(n,e,t),this.audit();return}if(this.phase==="waiting"){let s=this.foodOrder,r=this.open&&this.wait<=0;if((!r||this.lastVehicle==="truck")&&s&&s.deliveredTick===null&&s.marketId===this.market?.id&&!this.courierRetry&&this.world.options?.canDeliverFood?.()!==!1){this.startCourier(n,s),this.audit();return}r&&(this.lastVehicle="truck",mf(this.truck,Do),this.truck.rotation.y=-Math.PI/2,this.truck.visible=!0,this.loaded=!1,this.drive("arriving",n.lane.slice()))}else if(this.phase==="loading")this.wait-=e,this.wait<2.05&&(this.loaded=!0),this.wait<=0&&(this.pickups++,n.roadside?this.drive("leaving",[No]):this.drive("backing",n.lane.slice(0,-1).reverse()));else{let s=this.phase==="backing",r=Math.abs(this.truck.position.z-cr)<1.1;if(y0(this.truck,this.path,this.wheels,.37,e,t,s?2.45:r?6.3:3.8,s),this.path.length)return;this.phase==="arriving"?(this.phase="loading",this.wait=4.1):this.phase==="backing"?this.drive("leaving",[No]):(this.truck.visible=!1,this.phase="waiting",this.loaded=!1,this.wait=13)}this.cargo&&(this.cargo.visible=this.loaded),this.audit()}}startCourier(e,t){this.lastVehicle="courier",this.courierOrder=t,this.courierPath=e.lane.slice(),this.courierPhase="arriving",mf(this.scooter,Do),this.scooter.rotation.y=-Math.PI/2,this.scooter.visible=!0,this.payload&&(this.payload.visible=!0)}stopCourier(){this.scooter.visible=!1,this.courierPhase="waiting",this.courierOrder=null,this.handoffStarted=!1}updateCourier(e,t,n){if(this.courierPhase==="droppingOff"){this.courierWait-=t;let r=this.foodOrder;!this.handoffStarted&&this.courierWait<=1.8&&r&&r.deliveredTick===null&&li(this.courierOrder,r)&&(this.handoffStarted=this.world.options?.onFoodArrival?.(r)===!0,this.handoffStarted&&this.payload&&(this.payload.visible=!1)),this.courierWait<=0&&(this.courierPath=e.roadside?[No]:[...e.lane.slice(0,-1).reverse(),Do],this.courierPhase=e.roadside?"leaving":"turning");return}if(this.courierPhase==="turning"){let r=this.courierPath[0],a=this.scooter.position,o=Math.atan2(r.x-a.x,r.z-a.z);x0(this.scooter,o,n?1/0:t*2.3)&&(this.courierPhase="leaving");return}let s=Math.abs(this.scooter.position.z-cr)<1.1;y0(this.scooter,this.courierPath,this.scooterWheels,.28,t,n,s?8.1:4.8),!this.courierPath.length&&(this.courierPhase==="arriving"?(this.courierPhase="droppingOff",this.courierWait=3.8):(li(this.courierOrder,this.foodOrder)&&this.foodOrder?.deliveredTick===null&&(this.courierRetry=7),this.stopCourier()))}audit(){let e=this.courierPhase==="waiting"&&this.foodOrder?.deliveredTick===null?"queued":this.courierPhase,t=this.truck.visible?"truck":"";this.scooter.visible&&(t=t?t+",courier":"courier");let n=`${this.phase}|${this.loaded}|${this.pickups}|${e}|${t}|${this.parcel.visible}`;n!==this.report&&(this.report=n,this.world.host.dataset.truckPhase=this.phase,this.world.host.dataset.truckLoaded=String(this.loaded),this.world.host.dataset.truckPickups=String(this.pickups),this.world.host.dataset.courierPhase=e,this.world.host.dataset.roadVehicle=t||"clear",this.world.host.dataset.foodParcel=String(this.parcel.visible))}dispose(){for(let e of[...this.trunkMeshes,...this.branchMeshes])e.dispose();this.group.removeFromParent()}};var yh={x:33.1,z:-36.5,rotation:0},JM=new Set(["barn","coop","goatShelter","market","pond"]),$M=18;function QM(i,e,t){let n=e.x-i.x,s=e.z-i.z,r=n*n+s*s;if(r<.01)return!1;let a=((t.x-i.x)*n+(t.z-i.z)*s)/r;return a>0&&a<1.03&&i.y+(e.y-i.y)*a<t.y+4.8&&Math.hypot(i.x+n*a-t.x,i.z+s*a-t.z)<.67+1.72*a}function ew(i,e,t=()=>!1){let n=i.find(u=>u.kind==="house"),s=n??Is,r=nn[Math.max(0,e-1)].dimensions,a=new Ls(i.filter(u=>u!==n),!!n,{fences:!0});n&&a.block(n,r[0],r[1]);let o=[],l=(u,d)=>{for(let[f,p]of d){let y=sn(u,f,p);if(!(!a.clear(y,y)||t(y)||o.some(m=>Math.hypot(m.point.x-y.x,m.point.z-y.z)<2.9)))return o.push({point:y,heading:Math.atan2(u.x-y.x,u.z-y.z)}),!0}return!1},c=(u,d)=>{let f=u/2+.95,p=d/2+.98;return[[f,p],[-f,p],[f,-p],[-f,-p],[f,0],[-f,0],[0,p],[0,-p]]};l(s,c(r[0],r[1]));for(let u of i){if(!JM.has(u.kind))continue;let{width:d,depth:f}=ai[u.kind];l(u,c(d,f))}let h=i.filter(u=>u.kind==="bed");if(h.length){let u=h.slice().sort((f,p)=>f.x-p.x||f.z-p.z),d=h.slice().sort((f,p)=>p.x-f.x||p.z-f.z);for(let f of[u,d])f.some(p=>l(p,[[-2.16,-.65],[2.16,.65],[0,-2.13],[0,2.13]]))}return o}var xh=class{constructor(e){this.world=e,this.group=new bt,this.station=e.template("infrastructure",["wind_solar_station"]),this.station.position.set(yh.x,is(yh.x,yh.z),yh.z),this.rotor=this.station.getObjectByName("energy_turbine_rotor"),this.group.add(this.station),this.lights=Array.from({length:4},()=>{let t=new Yi("#ffd091",39,11,2);return t.visible=!1,this.group.add(t),t}),e.scene.add(this.group),this.lamps=[],this.bulb=null,this.layoutKey="",this.night=!1,this.lightUpdate=0}sync(e,t,n,s){let r=e%24,a=r>=$M||r<br,o=JSON.stringify([t,n]),l=o!==this.layoutKey;if(l){this.layoutKey=o;for(let c of this.lamps)c.model.removeFromParent();this.lamps=ew(t,n,s).map(c=>this.addLamp(c))}if(l||a!==this.night){this.night=a,this.bulb&&(this.bulb.emissiveIntensity=a?2.35:0);for(let c of this.lamps)c.glow&&(c.glow.visible=a);this.refreshLights(),this.world.host.dataset.farmLamps=String(this.lamps.length),this.world.host.dataset.farmLampsLit=String(a?this.lamps.length:0)}}addLamp(e){let t=this.world.template("infrastructure",["farm_street_lamp"]),{x:n,y:s,z:r}=e.point;t.position.set(n,s,r),t.rotation.y=e.heading,t.getObjectByName("lamp_bulb")?.traverse(o=>{!(o instanceof $e)||!(o.material instanceof on)||(this.bulb||(this.bulb=o.material.clone(),this.bulb.emissive.set("#ffb048")),o.material=this.bulb)});let a=t.getObjectByName("lamp_ground_glow")??null;return a?.traverse(o=>{o instanceof $e&&!Array.isArray(o.material)&&(o.material.depthWrite=!1,o.castShadow=!1,o.receiveShadow=!1)}),this.group.add(t),{model:t,glow:a,site:e}}refreshLights(){let e=this.world.camera.position,t=this.night?this.lamps.map(({site:n})=>n).sort((n,s)=>Math.hypot(n.point.x-e.x,n.point.z-e.z)-Math.hypot(s.point.x-e.x,s.point.z-e.z)):[];for(let[n,s]of this.lights.entries()){let r=t[n];if(s.visible=!!r,r){let{x:a,y:o,z:l}=r.point;s.position.set(a+Math.sin(r.heading)*.7,o+3.53,l+Math.cos(r.heading)*.7)}}}update(e,t){let n=this.world.controls?.target;if(n)for(let s of this.lamps)s.model.visible=!QM(this.world.camera.position,n,s.site.point);this.rotor&&!t&&(this.rotor.rotation.z=(this.rotor.rotation.z+e*1.12)%(Math.PI*2)),this.night&&(this.lightUpdate-=e)<=0&&(this.lightUpdate=.45,this.refreshLights())}dispose(){this.bulb?.dispose(),this.group.removeFromParent()}};var Oo="myfarmtwin.ui.camera.v1",tw="myfarmtwin.ui.camera.view.v1:",v0=["version","view","position","target","fov","zoom","anchor"],Jn=(i,e,t)=>typeof i=="number"&&Number.isFinite(i)&&i>=e&&i<=t,gf=i=>typeof i=="string"&&/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,95}$/.test(i),b0=i=>Array.isArray(i)&&i.length===3&&i.every(e=>Jn(e,-500,500));function Mi(i){if(!i||typeof i!="object"||Array.isArray(i))return null;let e=i;if(Object.keys(e).length!==v0.length+(Object.hasOwn(e,"changedAt")?1:0)||!v0.every(s=>Object.hasOwn(e,s))||Object.hasOwn(e,"changedAt")&&!Jn(e.changedAt,0,864e13)||e.version!==1||!gf(e.view)||!b0(e.position)||!b0(e.target)||!Jn(e.fov,20,80)||!Jn(e.zoom,.25,4)||!Jn(e.position[1],.32,300)||!Jn(e.target[0],-42,42)||!Jn(e.target[1],.08,4)||!Jn(e.target[2],-32,32))return null;let t=Math.hypot(...e.position.map((s,r)=>s-e.target[r]));if(t<.2||t>220)return null;let n=e.anchor;return n!==null&&(!n||typeof n!="object"||Array.isArray(n)||Object.keys(n).length!==4||!["id","x","z","rotation"].every(s=>Object.hasOwn(n,s))||!gf(n.id)||!Jn(n.x,-42,42)||!Jn(n.z,-32,32)||!Jn(n.rotation,-Math.PI*2-1e-4,Math.PI*2+1e-4))?null:{version:1,view:e.view,position:[...e.position],target:[...e.target],fov:e.fov,zoom:e.zoom,anchor:n===null?null:{id:n.id,x:n.x,z:n.z,rotation:n.rotation},changedAt:e.changedAt??0}}function S0(i,e){let t=null;try{return t=i.getItem(e),t===null||t.length>4096?{raw:t,value:null}:{raw:t,value:Mi(JSON.parse(t))}}catch{return{raw:t,value:null}}}function vh(i){return S0(i,Oo)}function ma(i){return gf(i)?tw+i:null}function bh(i,e){let t=ma(e);if(!t)return{raw:null,value:null};let n=S0(i,t);return{raw:n.raw,value:n.value?.view===e?n.value:null}}function _f(i,e){let t=Mi(e);if(!t)return!1;let n=ma(t.view);if(!n)return!1;try{let s=bh(i,t.view).value;return s&&s.changedAt>t.changedAt?!1:(i.setItem(n,JSON.stringify(t)),!0)}catch{return!1}}function M0(i,e,t){let n=Mi(e);if(!n)return!1;try{let s=i.getItem(Oo),r=null;try{r=Mi(JSON.parse(s||"null"))}catch{}return r&&r.changedAt>n.changedAt||s!==t&&(!r||r.changedAt>=n.changedAt)?!1:(i.setItem(Oo,JSON.stringify(n)),!0)}catch{return!1}}function hr(i,e){let t=i.view.startsWith("inside:"),n=t?i.view.slice(7):i.view,s=e(n);if(!(t?!!s&&s.id===n&&["barn","coop","goatShelter","market"].includes(s.kind):!!s||["overview","garden","barn","coop","goatShelter","pond","market","house"].includes(n)))return{view:"overview",applyPose:!1};let a=i.anchor,o=s?!!a&&a.id===s.id&&Math.abs(a.x-s.x)<1e-4&&Math.abs(a.z-s.z)<1e-4&&Math.abs(a.rotation-s.rotation)<1e-4:a===null;return{view:i.view,applyPose:o}}var Sh="myfarmtwin.ui.camera.undo-reset.v1:",yf=i=>ma(i)?Sh+i:null;function w0(i){if(!i||typeof i!="object"||Array.isArray(i))return null;let e=i;if(![1,2].includes(e.version)||Object.keys(e).length!==(e.version===1?4:6)||!["version","view","before","changedAt"].every(s=>Object.hasOwn(e,s))||typeof e.view!="string"||!yf(e.view)||typeof e.changedAt!="number"||!Number.isFinite(e.changedAt)||e.changedAt<0||e.changedAt>864e13)return null;let t=e.before===null?null:Mi(e.before);if(e.before!==null&&(!t||t.view!==e.view||t.changedAt>e.changedAt))return null;if(e.version===1)return{version:1,view:e.view,before:t,changedAt:e.changedAt};if(!t||!Object.hasOwn(e,"reset")||!Object.hasOwn(e,"state")||!["reset","undone"].includes(e.state))return null;let n=e.reset===null?null:Mi(e.reset);return e.reset!==null&&(!n||n.view!==e.view||n.changedAt>e.changedAt||JSON.stringify(n.anchor)!==JSON.stringify(t.anchor))?null:{version:2,view:e.view,before:t,reset:n,state:e.state,changedAt:e.changedAt}}function xf(i,e){let t=yf(e),n=null;if(!t)return{raw:n,value:null,available:!0};try{n=i.getItem(t)}catch{return{raw:n,value:null,available:!1}}let s=null;try{s=n===null||n.length>8192?null:w0(JSON.parse(n))}catch{}return{raw:n,value:s?.view===e?s:null,available:!0}}function A0(i,e,t,n=!1){let s=w0(e);if(!s)return"invalid";let r=yf(s.view);if(!r)return"invalid";try{let a=xf(i,s.view);return a.available?n&&a.raw!==t||a.value&&a.value.changedAt>=s.changedAt||a.raw!==t&&!a.value?"conflict":(i.setItem(r,JSON.stringify(s)),"stored"):"unavailable"}catch{return"unavailable"}}function T0(i,e){return!!i&&!!e&&i.view===e.view&&Math.abs(i.fov-e.fov)<1e-6&&Math.abs(i.zoom-e.zoom)<1e-6&&i.position.every((t,n)=>Math.abs(t-e.position[n])<1e-6)&&i.target.every((t,n)=>Math.abs(t-e.target[n])<1e-6)&&JSON.stringify(i.anchor)===JSON.stringify(e.anchor)}var lt=(i,e,t)=>new D(i,e,t),$n=St.clamp,yn=lt(0,1,0),nw="/play/assets/models/world-manifest.json?v=54df8dc508dbabe9",E0={barn:[10,8,3.5],coop:[9,7,3.2],goatShelter:[11,9,3.8],pond:[12,10,1],market:[7,6,3.6]};function ur(i,e,t,n,s=0){return new Oe().compose(lt(i,s,e),new Ct().setFromAxisAngle(yn,t),lt(n,n,n))}var Mh=class{constructor(e,t){this.host=e,this.options=t,this.disposed=!1,this.cameraPreferenceReady=!1,this.cameraInteraction=!1,this.cameraPreferenceDirty=!1,this.cameraPreferenceSaving=!1,this.cameraSaveTimer=0,this.cameraInteractionAt=0,this.cameraPreferenceSignature="",this.cameraPreferenceRaw=null,this.frame=0,this.lastTime=0,this.selected="",this.currentView="overview",this.interiorId="",this.placing=!1,this.key="",this.landLevel=-1,this.landMarkers=null,this.quality="auto",this.modelCount=0,this.loadStarted=performance.now(),this.models=new Map,this.modelQueue=null,this.coreReady=!1,this.groundDetails=null,this.lighting=rf(6,"sunny"),this.entities=new Map,this.animals=new Map,this.items=new Map,this.cropBatches=[],this.cropKey="",this.windMatrix=new Oe,this.windRotation=new Oe,this.ownedMaterials=new Set,this.history=[],this.cameraResetUndos=new Map,this.ghost=null,this.transition=null,this.manifest=null,this.frameSamples=[],this.houseLevel=0,this.farmActivity=null,this.life=null,this.hamlet=null,this.photographing=!1,this.farmTraffic=null,this.farmPower=null,this.camera=new Ut(43,1,.08,2500),this.camera.position.set(42,11.3,46),this.sky=new ph(this.camera),this.scene=new Ja,this.scene.background=this.sky.haze,this.fog=new Za(this.sky.haze,135,1280),this.scene.fog=this.fog,this.scene.add(this.sky.mesh),this.renderer=new Qc({antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Et,this.renderer.toneMapping=vo,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=er,this.renderer.domElement.setAttribute("aria-label","Farm tropis 3D / Three-dimensional tropical farm"),this.renderer.domElement.tabIndex=0,e.append(this.renderer.domElement),this.setQuality("auto"),this.controls=new fh(this.camera,this.renderer.domElement),this.controls.target.set(0,.7,0),this.controls.enableDamping=!0,this.controls.dampingFactor=.085,this.controls.minDistance=2,this.controls.maxDistance=170,this.controls.minPolarAngle=.12,this.controls.maxPolarAngle=Math.PI*.475,this.controls.screenSpacePanning=!1,this.controls.zoomSpeed=.8,this.controls.rotateSpeed=.65,this.controls.addEventListener("start",()=>{this.transition=null,this.beginCameraInteraction()}),this.controls.addEventListener("change",()=>this.queueCameraPreference()),this.controls.addEventListener("end",()=>this.flushCameraPreference(!0)),this.hemi=new po("#e8f1ff","#aaa082",1.6),this.scene.add(this.hemi),this.sun=new $s("#fff1d8",3.1),this.sun.position.set(-24,38,20),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-44,right:44,top:35,bottom:-35,near:1,far:130}),this.sun.shadow.normalBias=.045,this.sun.shadow.bias=-12e-5,this.scene.add(this.sun),this.fill=new Yi("#ffe6b7",12,15,2),this.scene.add(this.fill),this.landscape=new bt,this.vergeScenery=new bt,this.landscape.add(this.vergeScenery),this.scene.add(this.landscape),this.raycaster=new yo,this.pointer=new Pe,this.groundPlane=new un(yn,0),this.abort=new AbortController,this.down={x:1/0,y:1/0};let n=this.renderer.domElement;n.addEventListener("pointerdown",r=>{this.down={x:r.clientX,y:r.clientY}},{signal:this.abort.signal}),n.addEventListener("click",r=>{r.button===0&&Math.hypot(r.clientX-this.down.x,r.clientY-this.down.y)<7&&this.pick(r.clientX,r.clientY)},{signal:this.abort.signal}),n.addEventListener("pointercancel",()=>{this.down={x:1/0,y:1/0}},{signal:this.abort.signal}),n.addEventListener("keydown",r=>{r.key==="Home"?(r.preventDefault(),this.focus("overview"),this.options.onCameraView?.("overview")):r.key==="+"||r.key==="="?(r.preventDefault(),this.zoom(.82)):r.key==="-"?(r.preventDefault(),this.zoom(1.22)):r.key==="ArrowLeft"?(r.preventDefault(),this.rotate(-Math.PI/8)):r.key==="ArrowRight"?(r.preventDefault(),this.rotate(Math.PI/8)):r.key==="Escape"&&this.options.onCameraView?.(this.back())},{signal:this.abort.signal}),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e),this.resize(),document.addEventListener("visibilitychange",()=>{document.hidden&&this.flushCameraPreference()},{signal:this.abort.signal}),window.addEventListener("storage",r=>this.cameraPreferenceChanged(r),{signal:this.abort.signal});let s=window.innerWidth;window.addEventListener("resize",()=>{this.resize();let r=window.innerWidth!==s;s=window.innerWidth;let a=this.items.get(this.currentView)?.kind===vt;r&&this.items.size&&(this.currentView==="overview"||a)&&this.focus(this.currentView,!1)},{signal:this.abort.signal})}async ensureKind(e){let t=this.modelQueue;if(!t||this.disposed)throw Error("Farm models unavailable");let n=e==="all"?Object.keys(t.catalog):e0(e);if(await t.ensure(n),this.disposed)throw Error("World closed");this.host.dataset.models=String(this.models.size)}async load(e=[]){let t=await fetch(nw,{cache:"no-cache"});if(!t.ok)throw Error("Manifest unavailable");this.manifest=await t.json();let n=this.manifest.assets,s=new ih,r=Qg(n,e);this.modelQueue=new ah(n,this.models,a=>s.loadAsync(a),a=>this.releaseModel(a)),this.modelCount=this.modelQueue.expand(r).length,await this.modelQueue.ensure(r,(a,o)=>this.options.onProgress(a,o)),!this.disposed&&(this.createLandscape(),this.life=new hh(this),this.hamlet=new uh(this),this.groundDetails=new lh(this),this.coreReady=!0,this.farmActivity=new gh(this),this.farmTraffic=new _h(this),this.farmPower=new xh(this),this.host.dataset.modelsReady="true",this.host.dataset.models=String(this.models.size),this.host.dataset.glbOnly="true",this.host.dataset.loadMs=String(Math.round(performance.now()-this.loadStarted)),this.frame=requestAnimationFrame(a=>this.animate(a)))}cameraItem(e){let t=e.startsWith("inside:")?e.slice(7):e;return this.items.get(t)||this.animals.get(t)?.item}cameraSnapshot(){let e=n=>Math.round(n*1e6)/1e6,t=this.cameraItem(this.currentView);return Mi({version:1,view:this.currentView,position:this.camera.position.toArray().map(e),target:this.controls.target.toArray().map(e),fov:e(this.camera.fov),zoom:e(this.camera.zoom),anchor:t?{id:t.id,x:e(t.x),z:e(t.z),rotation:e(t.rotation)}:null,changedAt:this.cameraInteractionAt})}finishCameraTransition(){this.transition&&(this.camera.position.copy(this.transition.position),this.controls.target.copy(this.transition.target),this.transition=null)}savedCameraView(e){try{let t=bh(localStorage,e).value,n=vh(localStorage).value;return n?.view===e&&(!t||n.changedAt>t.changedAt)?n:t}catch{return null}}restoreCameraView(e,t=this.savedCameraView(e)){return!t||t.view!==e||!hr(t,n=>this.cameraItem(n)).applyPose?!1:(this.camera.fov=t.fov,this.camera.zoom=t.zoom,this.camera.updateProjectionMatrix(),this.moveCamera(lt(...t.target),lt(...t.position)),this.host.dataset.cameraViewRestored="exact",!0)}rememberCameraView(){if(this.cameraPreferenceReady){this.flushCameraPreference(),this.finishCameraTransition();try{bh(localStorage,this.currentView).value||_f(localStorage,this.savedCameraView(this.currentView)||this.cameraSnapshot())}catch{}}}cameraPreferenceChanged(e){if(e.key===null||e.key.startsWith(Sh)){e.newValue===null&&(e.key===null?this.cameraResetUndos?.clear():this.cameraResetUndos?.delete(e.key.slice(Sh.length))),this.updateCameraUndoState();return}if(e.newValue===e.oldValue)return;if(e.key===Oo)this.cameraPreferenceRaw=e.newValue;else if(e.key!==ma(this.currentView))return;let t=null;try{t=Mi(JSON.parse(e.newValue||"null"))}catch{}!t||t.view!==this.currentView||this.cameraPreferenceDirty&&this.cameraInteractionAt>t.changedAt||(window.clearTimeout(this.cameraSaveTimer),this.cameraPreferenceDirty=!1,this.cameraInteraction=!1,this.cameraInteractionAt=Math.max(this.cameraInteractionAt,t.changedAt),this.cameraPreferenceSignature="")}basketFor(e){let t=Number(e.id.slice(4));return this.hamlet?of(this.hamlet.places,Math.floor(t/6)):null}firstView(){let e=this.items.get("bed.0"),t=this.items.get("bed.1");!e||!t||(this.transition=null,this.controls.target.set((e.x+t.x)/2,.37,(e.z+t.z)/2+.28),this.camera.position.copy(this.controls.target).add(lt(-2.8,2.46,-4.82)),this.camera.fov=50,this.camera.updateProjectionMatrix(),this.controls.update(),this.farmActivity?.welcome(e.id))}restoreCameraPreference(){if(this.disposed)return null;let e=this.cameraInteraction,t=null;try{let s=vh(localStorage);t=s.value,t&&(t=this.savedCameraView(t.view)||t),e||(this.cameraPreferenceRaw=s.raw,this.cameraInteractionAt=t?.changedAt||0)}catch{}let n=null;if(t&&!e){let s=hr(t,a=>this.cameraItem(a));this.focus(s.view,!1),this.finishCameraTransition(),s.applyPose&&(this.camera.position.fromArray(t.position),this.controls.target.fromArray(t.target),this.camera.fov=t.fov,this.camera.zoom=t.zoom);let r=this.controls.enableDamping;this.controls.enableDamping=!1,this.controls.update(),this.controls.enableDamping=r,this.constrainCamera(),this.camera.lookAt(this.controls.target),this.camera.updateProjectionMatrix(),n=s.view,this.host.dataset.cameraRestored=s.applyPose?"exact":"refocused"}else this.host.dataset.cameraRestored=e?"new-input":"none";return this.cameraPreferenceReady=!0,this.cameraPreferenceSignature=JSON.stringify(this.cameraSnapshot()),this.host.dataset.cameraState=this.cameraPreferenceSignature,e&&(this.cameraPreferenceDirty=!0,this.queueCameraPreference()),this.updateCameraUndoState(),n}beginCameraInteraction(){this.cameraInteraction=!0;let e=0;try{let t=vh(localStorage);this.cameraPreferenceRaw=t.raw,e=t.value?.changedAt||0}catch{}this.cameraInteractionAt=Math.max(Date.now(),performance.timeOrigin+performance.now(),this.cameraInteractionAt+.001,e+.001),this.cameraPreferenceReady&&(this.cameraPreferenceDirty=!0,this.queueCameraPreference())}queueCameraPreference(){!this.cameraPreferenceReady||!this.cameraInteraction||this.cameraPreferenceSaving||this.disposed||(this.cameraPreferenceDirty=!0,window.clearTimeout(this.cameraSaveTimer),this.cameraSaveTimer=window.setTimeout(()=>this.flushCameraPreference(),250))}cameraUndoRecord(e){this.cameraResetUndos??=new Map;let t={raw:null,value:null,available:!1};try{t=xf(localStorage,e)}catch{}let n=this.cameraResetUndos.get(e);return{...t,value:n&&(!t.value||n.changedAt>t.value.changedAt)?n:t.value}}canUndoCameraReset(){if(this.disposed||!this.cameraPreferenceReady)return!1;let e=this.cameraUndoRecord(this.currentView).value;if(!e?.before||e.version===2&&e.state!=="reset")return!1;let t=hr(e.before,n=>this.cameraItem(n));return t.view===this.currentView&&t.applyPose}canRedoCameraReset(){if(this.disposed||!this.cameraPreferenceReady)return!1;let e=this.cameraUndoRecord(this.currentView).value;return e?.version!==2||e.state!=="undone"?!1:[e.before,e.reset].every(t=>{if(!t)return!0;let n=hr(t,s=>this.cameraItem(s));return n.view===this.currentView&&n.applyPose})}updateCameraUndoState(){let e=this.canUndoCameraReset(),t=this.canRedoCameraReset();return this.host.dataset.cameraUndoAvailable=String(e),this.host.dataset.cameraRedoAvailable=String(t),this.options?.onCameraUndoChange?.(e),this.options?.onCameraRedoChange?.(t),e}saveCameraUndo(e,t,n=!1){let s="unavailable";try{s=A0(localStorage,e,t,n)}catch{}return s==="stored"||s==="unavailable"?(this.cameraResetUndos??=new Map,this.cameraResetUndos.set(e.view,e),!0):!1}applyImmediateCamera(e,t=null){window.clearTimeout(this.cameraSaveTimer),this.cameraSaveTimer=0;let n=this.controls.enableDamping;this.cameraPreferenceSaving=!0;try{this.transition=null,this.controls.enableDamping=!1,this.controls.update(),this.focus(e,!1),this.finishCameraTransition(),t&&(this.camera.position.fromArray(t.position),this.controls.target.fromArray(t.target),this.camera.fov=t.fov,this.camera.zoom=t.zoom),this.controls.update(),this.constrainCamera(),this.camera.lookAt(this.controls.target),this.camera.updateProjectionMatrix()}finally{this.controls.enableDamping=n,this.cameraPreferenceSaving=!1}}updateCameraHistory(e,t){for(let n of this.history)n.id===e&&(n.preference=t,n.target=this.controls.target.clone(),n.position=this.camera.position.clone(),n.interior=this.interiorId,n.fov=this.camera.fov,n.zoom=this.camera.zoom)}resetCamera(){if(this.disposed||!this.cameraPreferenceReady)return this.currentView;this.finishCameraTransition(),this.constrainCamera();let e=this.cameraSnapshot(),t=e?hr(e,r=>this.cameraItem(r)).view:this.currentView,n=this.cameraUndoRecord(t);this.beginCameraInteraction(),this.cameraInteractionAt=Math.max(this.cameraInteractionAt,(n.value?.changedAt||0)+.001),this.applyImmediateCamera(t);let s=this.cameraSnapshot();if(e&&e.view===t){let r=!T0(e,s),a=n.value,o=r?e:a?.version===2&&a.state==="undone"&&this.canRedoCameraReset()?a.before:null;o&&this.saveCameraUndo({version:2,view:t,before:o,reset:s,state:"reset",changedAt:this.cameraInteractionAt},n.raw)}return this.updateCameraHistory(t,s),this.cameraPreferenceDirty=!0,this.flushCameraPreference(),this.host.dataset.cameraViewRestored="reset",this.host.dataset.cameraState=JSON.stringify(this.cameraSnapshot()),this.updateCameraUndoState(),t}undoCameraReset(){if(!this.canUndoCameraReset())return this.updateCameraUndoState(),null;let e=this.currentView,t=this.cameraUndoRecord(e);if(!t.value?.before)return null;let n=t.value.before;return this.beginCameraInteraction(),this.cameraInteractionAt=Math.max(this.cameraInteractionAt,t.value.changedAt+.001),this.saveCameraUndo({version:2,view:e,before:n,reset:t.value.version===2?t.value.reset:null,state:"undone",changedAt:this.cameraInteractionAt},t.raw,!0)?(this.applyImmediateCamera(e,n),this.updateCameraHistory(e,this.cameraSnapshot()),this.cameraPreferenceDirty=!0,this.flushCameraPreference(),this.host.dataset.cameraViewRestored="undo-reset",this.host.dataset.cameraState=JSON.stringify(this.cameraSnapshot()),this.updateCameraUndoState(),e):(window.clearTimeout(this.cameraSaveTimer),this.cameraSaveTimer=0,this.cameraPreferenceDirty=!1,this.cameraInteraction=!1,this.updateCameraUndoState(),null)}redoCameraReset(){if(!this.canRedoCameraReset())return this.updateCameraUndoState(),null;let e=this.currentView,t=this.cameraUndoRecord(e);return t.value?.version!==2||t.value.state!=="undone"?null:(this.beginCameraInteraction(),this.cameraInteractionAt=Math.max(this.cameraInteractionAt,t.value.changedAt+.001),this.saveCameraUndo({...t.value,state:"reset",changedAt:this.cameraInteractionAt},t.raw,!0)?(this.applyImmediateCamera(e,t.value.reset),this.updateCameraHistory(e,this.cameraSnapshot()),this.cameraPreferenceDirty=!0,this.flushCameraPreference(),this.host.dataset.cameraViewRestored="redo-reset",this.host.dataset.cameraState=JSON.stringify(this.cameraSnapshot()),this.updateCameraUndoState(),e):(window.clearTimeout(this.cameraSaveTimer),this.cameraSaveTimer=0,this.cameraPreferenceDirty=!1,this.cameraInteraction=!1,this.updateCameraUndoState(),null))}flushCameraPreference(e=!1){if(window.clearTimeout(this.cameraSaveTimer),this.cameraSaveTimer=0,!(!this.cameraPreferenceReady||!this.cameraPreferenceDirty||this.cameraPreferenceSaving)){this.cameraPreferenceSaving=!0;try{this.finishCameraTransition(),this.controls.update(),this.constrainCamera(),this.camera.lookAt(this.controls.target),this.camera.updateProjectionMatrix();let t=this.cameraSnapshot(),n=JSON.stringify(t);if(this.cameraPreferenceDirty=!1,this.cameraInteraction=!1,t&&n!==this.cameraPreferenceSignature){let s=!1,r=!1;try{r=_f(localStorage,t),s=M0(localStorage,t,this.cameraPreferenceRaw)}catch{}this.cameraPreferenceSignature=r?n:"",s&&(this.cameraPreferenceRaw=n),r&&(this.host.dataset.cameraSaved="true")}}finally{this.cameraPreferenceSaving=!1,e&&this.cameraPreferenceReady&&!this.disposed&&(this.cameraInteraction=!0,this.cameraPreferenceDirty=!0,this.queueCameraPreference())}}}resize(){let e=this.host.getBoundingClientRect();e.width<1||e.height<1||(this.camera.aspect=e.width/e.height,this.camera.updateProjectionMatrix(),this.renderer.setSize(Math.floor(e.width),Math.floor(e.height),!1))}setQuality(e){this.quality=e;let t=e==="low"?.8:e==="high"?2:e==="balanced"?1:Math.min(window.devicePixelRatio||1,1.5);if(this.renderer.setPixelRatio(t),this.host.dataset.quality=e,this.sun){let n=e==="low"?512:e==="high"?2048:e==="balanced"?768:1536;this.sun.shadow.mapSize.x!==n&&(this.sun.shadow.mapSize.set(n,n),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null)}this.scene.traverse(n=>{n instanceof qs&&n.levels[1]&&n.userData.farDistance&&(n.levels[1].distance=n.userData.farDistance*(e==="low"?.56:e==="balanced"?.74:e==="high"?1.22:1))}),this.farmTraffic&&this.syncVergeScenery(this.farmTraffic),this.controls&&this.resize()}clone(e,t){let n=this.models.get(e);if(!n)throw Error("Missing GLB: "+e);let s=t?n.scene.getObjectByName(t):n.scene;if(!s)throw Error("Missing GLB template: "+e+"/"+t);let r=[],a=new bt,o=this.models.get(e+":far"),l=t?o?.scene.getObjectByName(t):o?.scene,c=(h,u)=>{let d=nh(h);return r.push(d),d.traverse(f=>{f.userData.glbAsset=u,f instanceof $e&&(f.castShadow=!0,f.receiveShadow=!0)}),d};if(l){let h=new qs;h.addLevel(c(s,this.manifest.assets[e].url),0),h.addLevel(c(l,this.manifest.assets[e].lod.far.url),(this.manifest.assets[e].lod.far.distance||28)*(this.quality==="low"?.56:this.quality==="balanced"?.74:this.quality==="high"?1.22:1),.1),h.userData.farDistance=this.manifest.assets[e].lod.far.distance||28,a.add(h)}else a.add(c(s,this.manifest.assets[e].url));return a.userData.glbAsset=this.manifest.assets[e].url,a.userData.animationRoots=r,a}template(e,t){let n=this.models.get(e)?.scene,s=t.find(r=>n?.getObjectByName(r));if(!s)throw Error("Missing template "+e+"/"+t.join(","));return this.clone(e,s)}instanceScenery(e,t,n,s=!0,r=this.landscape){let a=(this.models.get(e+":far")||this.models.get(e))?.scene.getObjectByName(t);if(!a||!n.length)return;a.updateWorldMatrix(!0,!0);let o=a.matrixWorld.clone().invert();a.traverse(l=>{if(!(l instanceof $e))return;let c=new Kt(l.geometry,l.material,n.length);c.userData.glbAsset=this.models.has(e+":far")?this.manifest.assets[e].lod.far.url:this.manifest.assets[e].url,c.castShadow=s,c.receiveShadow=s;let h=o.clone().multiply(l.matrixWorld);for(let u=0;u<n.length;u++)c.setMatrixAt(u,n[u].clone().multiply(h));c.computeBoundingSphere(),r.add(c)})}createLandscape(){let e=this.clone("terrain"),t=this.manifest.assets.terrain.roles;e.traverse(s=>{s instanceof $e&&(s.castShadow=!1,s.receiveShadow=s.name===t.ground||s.name===t.surround)}),this.landscape.add(e);let n=e.getObjectByName("terrain")?.userData.countryPalms??[];this.instanceScenery("vegetation","palm",n.map(([s,r,a,o,l])=>ur(s,a,o,l,r)),!1)}syncVergeScenery(e){this.vergeScenery.traverse(l=>{l instanceof Kt&&l.dispose()}),this.vergeScenery.clear();let t=[[],[],[]],n=[],s=[],r=[],a=0;for(let l=0;l<38;l++){let c=l/38*Math.PI*2,h=Math.cos(c)*(39.5+l%3*.6),u=Math.sin(c)*(29+l%4*.5);if(e.onRoad({x:h,z:u},.8)){a++;continue}l%4===0?(s.push(ur(h,u,l*2.37,1.13)),!["balanced","low"].includes(this.quality)&&!e.onRoad({x:h+.97,z:u+.38},1)&&(s.push(ur(h+.97,u+.38,l*1.39,.73)),e.onRoad({x:h+.5,z:u-.65})||r.push(ur(h+.5,u-.65,l,1.8)),e.onRoad({x:h-.6,z:u-.66})||n.push(ur(h-.6,u-.66,l,1.1)))):t[l%3].push(ur(h,u,l*2.37,.87+l%5*.083))}let o=this.quality==="low"?40:this.quality==="balanced"?78:this.quality==="high"?226:154;for(let l=0;l<o;l++){let c=-42+l*37.51%84,h=-32+l*29.71%64;Math.abs(c)<30&&Math.abs(h)<25||e.onRoad({x:c,z:h})||r.push(ur(c,h,l*.73,.6+l%7*.08))}t.forEach((l,c)=>this.instanceScenery("vegetation",c?"palm_"+c:"palm",l,!["balanced","low"].includes(this.quality),this.vergeScenery)),this.instanceScenery("vegetation","verge_flowers",n,!1,this.vergeScenery),this.instanceScenery("vegetation","banana",s,!0,this.vergeScenery),this.instanceScenery("vegetation","grass",r,!0,this.vergeScenery),this.host.dataset.roadTreesCleared=String(a)}syncLand(e){if(this.landLevel===e)return;this.landLevel=e,this.landMarkers&&this.discard(this.landMarkers),this.landMarkers=new bt;let t=[{x:28,z:24},{x:35,z:28},{x:42,z:32}][e];for(let n of[-1,1])for(let s of[-1,1]){let r=this.clone("fence");r.position.set(n*(t.x-1),0,s*t.z),this.landMarkers.add(r);let a=this.clone("fence");a.position.set(n*t.x,0,s*(t.z-1)),a.rotation.y=Math.PI/2,this.landMarkers.add(a)}this.scene.add(this.landMarkers)}bind(e,t,n=t){e.traverse(s=>{s.userData.entityId=n}),e.userData.entityId=n,this.entities.set(t,e),this.scene.add(e)}sync(e,t=e.layout){if(!this.coreReady)return;let n=e.house?.level??0,s=e.revision+":"+n+":"+JSON.stringify(t)+":"+JSON.stringify(e.foodOrder??null);if(s===this.key)return;let r=!this.key,a=n!==this.houseLevel;this.key=s,this.houseLevel=n,this.syncLand(e.land.level),this.items=new Map(t.items.map(c=>[c.id,c])),delete this.host.dataset.houseModel,delete this.host.dataset.houseSatellite;let o=new Set(t.items.map(c=>c.id));for(let c of e.facilities)for(let h of c.animals)for(let u=0;u<h.count;u++)o.add(u===0?h.id:h.id+".member."+u);for(let[c,h]of this.entities)o.has(c)||(this.removeAnimal(c),this.discard(h),this.entities.delete(c));for(let c of t.items){let h=this.entities.get(c.id),u=c.kind===vt?nn[n-1].model:null;if(h&&(h.userData.kind!==c.kind||u&&h.userData.houseModel!==u)&&(this.discard(h),h=void 0),h||(h=this.itemModel(c),this.bind(h,c.id)),u&&(this.host.dataset.houseModel=h.userData.houseModel,this.host.dataset.houseSatellite=String(h.userData.hasSatellite===!0)),h.position.set(c.x,0,c.z),h.rotation.y=c.rotation,h.userData.kind=c.kind,c.kind==="bed"){let f=e.plots.find(p=>"bed."+p.id===c.id);f&&n0(this,h,f.soilWaterMm)}let d=e.facilities.find(f=>f.id===c.id);d&&this.syncFacility(h,d,c)}this.groundDetails?.sync(t.items),this.life?.sync(e,t.items),this.hamlet?.sync(e,t.items),this.syncCrops(e,t),this.farmActivity?.sync(e.tick,t.items,n,e.foodOrder??null),this.farmTraffic?.sync(e.tick,t.items,e.foodOrder??null)&&this.syncVergeScenery(this.farmTraffic),this.farmPower?.sync(e.tick,t.items,n,c=>this.farmTraffic?.onRoad(c)??!1);let l=e.tick%24;this.lighting=rf(l,e.weather),r&&this.updateLighting(1),this.sky.setHour(l),this.fog.color.copy(this.sky.haze),this.setInterior(this.interiorId),this.markSelection(),this.audit(),this.updateCameraUndoState(),r&&!this.cameraInteraction&&this.focus("overview",!1),!r&&a&&this.items.get(this.currentView)?.kind===vt&&this.focus(this.currentView,!1)}syncCrops(e,t){let n=JSON.stringify(t.items.filter(a=>a.kind==="bed"))+e.plots.map(a=>a.id+":"+(a.crop?a.crop.type+"_"+Vh(a.crop,ci[a.crop.type].stages):"")).join("|");if(n===this.cropKey)return;this.cropKey=n;for(let a of this.cropBatches)a.removeFromParent(),a.dispose();this.cropBatches=[];let s=new Map,r=0;for(let a of e.plots){if(!a.crop)continue;let o=t.items.find(u=>u.id==="bed."+a.id);if(!o)continue;let l=a.crop.type+"_"+Vh(a.crop,ci[a.crop.type].stages),c=s.get(l)||[],h=a.crop.type==="corn"?4:6;for(let u=0;u<h;u++){let d=lt((u%2-.5)*.57,.12,(Math.floor(u/2)-(Math.ceil(h/2)-1)/2)*.48).applyAxisAngle(yn,o.rotation).add(lt(o.x,0,o.z)),f=new Oe().compose(d,new Ct().setFromAxisAngle(yn,o.rotation+u*2.2),lt(1,1,1));c.push({matrix:f,id:o.id,phase:o.x+u*.9}),r++}s.set(l,c)}for(let[a,o]of s){let l=this.models.get("crops").scene.getObjectByName(a);if(!l)throw Error("Missing crop GLB "+a);l.updateWorldMatrix(!0,!0);let c=l.matrixWorld.clone().invert();l.traverse(h=>{if(!(h instanceof $e))return;let u=c.clone().multiply(h.matrixWorld),d=new Kt(h.geometry,h.material,o.length);d.userData.glbAsset=this.manifest.assets.crops.url,d.userData.instanceEntities=o.map(f=>f.id),d.userData.transforms=o,d.userData.local=u,d.castShadow=!0,d.receiveShadow=!0;for(let f=0;f<o.length;f++)d.setMatrixAt(f,o[f].matrix.clone().multiply(u));d.computeBoundingBox(),d.computeBoundingSphere(),d.boundingSphere&&(d.boundingSphere.radius+=.1),this.cropBatches.push(d),this.scene.add(d)})}this.host.dataset.cropPlants=String(r),this.host.dataset.cropBatches=String(this.cropBatches.length)}syncFacility(e,t,n){e.userData.aeratorOn=!!t.enabled;let s=e.getObjectByName("aerator_bubbles");s&&(s.visible=!!t.enabled);for(let o of["feed_contents","feed_surface","water_contents","water_surface","nest_eggs"])e.traverse(l=>{l.name===o&&(l.visible=o==="feed_contents"||o==="feed_surface"?t.feedG>0:o==="water_contents"||o==="water_surface"?t.waterMl>0:t.pending>0)});let r=e.getObjectByName("water_surface");r&&r.traverse(o=>{if(o instanceof $e){let l=Array.isArray(o.material)?o.material:[o.material];for(let c of l)c instanceof on&&(c.transparent=!0,c.opacity=.39,c.roughness=.23,c.depthWrite=!1)}});let a=t.animals.flatMap(o=>Array.from({length:o.count},(l,c)=>({animal:o,member:c})));for(let o=0;o<a.length;o++){let{animal:l,member:c}=a[o],h=c===0?l.id:l.id+".member."+c,u=l.species==="chicken"?"chicken":l.species==="goat"?l.growth<.45?"goatKid":"goat":l.species==="fish"?"fish":"cow",d=this.animals.get(h);if(d&&d.model!==u&&(this.removeAnimal(h),this.discard(d.group),this.entities.delete(h),d=null),!d){let f=this.clone(u);this.bind(f,h,l.id);let p=f0(f.userData.animationRoots,this.models.get(u).animations),{mixers:y,actions:m}=p;d={group:f,animation:p,mixers:y,actions:m,active:"",baseActivity:"idle",model:u,facilityId:t.id,index:o,item:n,override:null},this.animals.set(h,d);for(let g of y)g.setTime(o*.67)}d.item=n,d.index=o,d.facilityId=t.id,d.group.scale.setScalar(l.species==="fish"?$n(Math.cbrt(l.massG/500),.25,1.4):1),d.fed=t.feedG>0||t.forageG>0,d.watered=t.waterMl>0,this.placeAnimal(d,(this.lastTime||performance.now())/1e3)}}respond(e,t,n){if(n&&this.activity(n,e==="feed"?"eat":e==="waterFacility"?"drink":"idle"),this.life?.celebrate(e,t),/sell|order|trade/i.test(e)){let s=this.life?.market;s&&this.farmActivity?.request(s.id,"market")}else for(let s of t.slice(0,2))this.farmActivity?.request(s,e==="water"?"water":"tend")}setAnimalAction(e,t){if(e.active===t)return;let n=e.actions.get(t)||e.actions.get("idle");if(n){for(let s of e.actions.get(e.active)||[])s.fadeOut(.4);for(let s of n)s.reset().fadeIn(.25).play(),(t==="idle"||t==="rest")&&(s.time+=e.index*.117%1);e.active=t}}activity(e,t){if(["eat","drink"].includes(t))for(let n of this.animals.values())n.facilityId===e&&(n.override={clip:t,start:performance.now()/1e3})}placeAnimal(e,t){let n=c0(e.model,e.index,t,e.override,e.fed,e.watered);if(e.override&&t-e.override.start>12&&(e.override=null),e.lastLocal&&e.itemId===e.item.id&&e.slotIndex===e.index&&e.model!=="fish"){let r=n.x-e.lastLocal.x,a=n.z-e.lastLocal.z,o=Math.hypot(r,a),l=Math.max(0,Math.min(t-e.lastPoseTime,.08))*.69;o>l+.001&&(n.x=e.lastLocal.x+r*l/o,n.z=e.lastLocal.z+a*l/o,n.clip="walk",n.reverse=r*Math.cos(n.heading)-a*Math.sin(n.heading)<0)}let s=ch(e.item,n);if(e.lastPoseTime=t,e.lastLocal=n,e.itemId=e.item.id,e.slotIndex=e.index,this.setAnimalAction(e,s.clip),s.clip==="walk")for(let r of e.actions.get("walk")??[])r.timeScale=o0(e.model,e.index,"walk")*(s.reverse?-1:1);e.group.position.set(s.x,s.y,s.z),e.group.rotation.y=s.heading}itemModel(e){if(Ea(e.kind))return this.template("village",[Ps[e.kind].model]);let t=e.kind;if(t===vt){let{model:n}=nn[Math.max(0,this.houseLevel-1)],s=this.template(vt,[n]);return s.userData.houseModel=n,s.traverse(r=>{r.userData.homeSatellite&&(s.userData.hasSatellite=!0)}),s}return["bed","barn","coop","goatShelter","pond","market","path","fence"].includes(t)?this.clone(t):t==="tree"?this.template("vegetation",["palm","palm_tree"]):t==="banana"?this.template("vegetation",["banana","banana_tree"]):t==="grass"?this.template("vegetation",["grass","grass_clump"]):this.template("props",[t,t==="pump"?"water_pump":"crate"])}buildingSize(e){return e===vt?nn[Math.max(0,this.houseLevel-1)].dimensions:E0[e]}houseCamera(e){let[t,n,s]=this.buildingSize(vt),r=Math.min(this.camera.aspect,window.innerWidth/window.innerHeight||this.camera.aspect);return{point:lt(e.x,Math.min(3.9,s*.31),e.z),offset:lt(t*.7,s*.6,n*1.72).multiplyScalar(Math.max(1,.9/r))}}setInterior(e,t=!1){let n=e!==this.interiorId;this.interiorId=e;for(let[r,a]of this.items)["barn","coop","goatShelter","market"].includes(a.kind)&&this.entities.get(r)?.traverse(o=>{(o.name==="roof"||o.name.startsWith("roof_"))&&(o.visible=r!==e)});let s=this.items.get(e);this.fill.visible=!!s,s&&this.fill.position.set(s.x,2,s.z),this.controls.minDistance=e?1.1:2,this.controls.maxDistance=e?14:170,this.controls.maxPolarAngle=Math.PI*(e?.49:.475),(n||t)&&(this.camera.fov=e?54:43),this.camera.updateProjectionMatrix()}select(e){this.selected=e,this.markSelection()}updateLighting(e){let{sun:t,strength:n,sky:s,exposure:r,far:a}=this.lighting;this.sun.intensity+=(n-this.sun.intensity)*e,this.sun.color.lerp(t,e),this.hemi.intensity+=(s-this.hemi.intensity)*e,this.renderer.toneMappingExposure+=(r-this.renderer.toneMappingExposure)*e,this.fog.far+=(a-this.fog.far)*e}markSelection(){for(let[e,t]of this.entities){let n=e===this.selected||t.userData.entityId===this.selected;["barn","goatShelter","coop"].includes(t.userData.kind)&&i0(this,t,n||e===this.interiorId),t.traverse(s=>{if(s instanceof $e){if(n&&!s.userData.ownedMaterials){let r=(Array.isArray(s.material)?s.material:[s.material]).map(a=>{let o=a.clone();return this.ownedMaterials.add(o),o});s.material=Array.isArray(s.material)?r:r[0],s.userData.ownedMaterials=!0}if(s.userData.ownedMaterials){for(let r of Array.isArray(s.material)?s.material:[s.material])if(r instanceof on){let a=t.userData.kind==="bed"&&/hardwood|timber/i.test(r.name+" "+s.name);r.emissive.set(a?"#ffdb70":"#afc66f"),r.emissiveIntensity=n?a?.56:.06:0}}}})}}discard(e){e.removeFromParent(),e.traverse(t=>{if(t instanceof $e&&t.userData.ownedMaterials){for(let n of Array.isArray(t.material)?t.material:[t.material])this.ownedMaterials.delete(n),n.dispose();t.userData.ownedMaterials=!1}})}removeAnimal(e){let t=this.animals.get(e);t&&(t.animation.dispose(),this.animals.delete(e))}focus(e,t=!0){t&&(this.rememberCameraView(),this.beginCameraInteraction(),e!==this.currentView&&(this.history.push({id:this.currentView,preference:this.cameraSnapshot(),target:this.controls.target.clone(),position:this.camera.position.clone(),interior:this.interiorId,fov:this.camera.fov,zoom:this.camera.zoom}),this.history.length>15&&this.history.shift())),this.currentView=e,this.camera.zoom=1,this.host.dataset.cameraViewRestored="default";let n=e.startsWith("inside:"),s=n?e.slice(7):e,r=this.animals.get(s),a=this.items.get(s),o=lt(0,.7,0),l=lt(42,10.6,46);if(r)this.setInterior(r.item.id,!0),o=r.group.position.clone().add(lt(0,.6,0)),l=lt(2.8,1.7,3.3).applyAxisAngle(yn,r.item.rotation);else if(this.setInterior(n?s:"",!0),e==="overview"){let c=[...this.items.values()].filter(h=>!["tree","banana","grass","fence","path"].includes(h.kind));if(c.length){let h=c.map(f=>f.x),u=c.map(f=>f.z),d=Math.max(Math.max(...h)-Math.min(...h)+16,Math.max(...u)-Math.min(...u)+14);o=lt((Math.max(...h)+Math.min(...h))/2,.7,(Math.max(...u)+Math.min(...u))/2),l=lt(d*.7,d*.18,d*.8).multiplyScalar(Math.max(1.2,1.1/this.camera.aspect))}this.camera.aspect<.95&&(this.camera.fov=50,this.camera.updateProjectionMatrix())}else if(e==="garden"){let c=[...this.items.values()].filter(h=>h.kind==="bed");c.length&&(o=c.reduce((h,u)=>h.add(lt(u.x,.5,u.z)),lt(0,0,0)).multiplyScalar(1/c.length)),l=lt(10,13,16)}else if(a){if(o=lt(a.x,n?1:.7,a.z),n){let c=[...this.animals.values()].find(h=>h.item.id===s);if(c){let h=a.kind==="barn",u=a.kind==="coop";o=c.group.position.clone().add(lt(0,h?.86:u?.24:.51,0));let d=o.clone().sub(lt(a.x,0,a.z)).applyAxisAngle(yn,-a.rotation),f=d.x<0?-1:1;l=lt(f*(u?.93:.55)-d.x,h?1.13:u?.71:.97,u?1.03:h?2.15:1.67)}else l=lt(.78,1.3,2.8)}else if(a.kind==="pond"){let c=window.innerWidth/window.innerHeight||this.camera.aspect,h=Math.max(.35,Math.min(this.camera.aspect,1.18*c));o.y=.33,l=lt(1.8,12.6,13.2).multiplyScalar(Math.max(1,1/h))}else if(a.kind===vt)({point:o,offset:l}=this.houseCamera(a));else{let c=E0[a.kind];l=c?lt(c[0]*.95,c[0]*.75,c[1]*1.4):lt(4,5,6);let h=Ps[a.kind];if(h&&h.width<=2.5&&h.depth<=2.5&&h.category!=="grow"){let u=a.kind==="sign";o.y=u?1.31:1.02,l=lt(u?0:1.18,3.83,3.37)}}l.applyAxisAngle(yn,a.rotation)}this.moveCamera(o,o.clone().add(l)),t&&this.cameraPreferenceReady&&this.restoreCameraView(e),this.host.dataset.view=e,this.updateCameraUndoState()}moveCamera(e,t,n){if(matchMedia("(prefers-reduced-motion: reduce)").matches){this.controls.target.copy(e),this.camera.position.copy(t),this.controls.update(),this.transition=null;return}let s=this.controls.target.clone(),r=this.camera.position.clone(),a=n===void 0?void 0:{angle:n,offset:r.clone().sub(s),applied:0};this.transition={target:e,position:t,fromTarget:s,fromPosition:r,start:performance.now(),orbit:a}}advanceCameraTransition(e){let t=this.transition;if(!t)return;let n=t.orbit,s=$n((e-t.start)/(n?190:650),0,1);if(s===1){this.finishCameraTransition();return}let r=1-(1-s)**3;n?(n.applied=n.angle*r,this.camera.position.copy(n.offset).applyAxisAngle(yn,n.applied).add(t.target)):(this.camera.position.lerpVectors(t.fromPosition,t.position,r),this.controls.target.lerpVectors(t.fromTarget,t.target,r))}back(){this.rememberCameraView(),this.beginCameraInteraction();let e=this.history.pop(),t=e?.id||"overview",n=this.savedCameraView(t)||e?.preference||null,s=n?hr(n,r=>this.cameraItem(r)).view:t;return this.focus(s,!1),this.restoreCameraView(s,n),s}zoom(e){this.beginCameraInteraction(),this.transition?.orbit&&this.finishCameraTransition(),this.transition=null;let t=this.camera.position.clone().sub(this.controls.target);t.setLength($n(t.length()*e,this.controls.minDistance,this.controls.maxDistance)),this.camera.position.copy(this.controls.target).add(t),this.controls.update(),this.flushCameraPreference(!0)}rotate(e){this.beginCameraInteraction();let t=this.transition?.orbit,n=e+(t?t.angle-t.applied:0),s=this.controls.target.clone(),r=this.camera.position.clone().sub(s).applyAxisAngle(yn,n).add(s);this.moveCamera(s,r,n),this.transition||this.flushCameraPreference(!0)}pan(e,t){this.beginCameraInteraction(),this.transition?.orbit&&(this.finishCameraTransition(),this.camera.lookAt(this.controls.target)),this.transition=null;let n=Math.max(.15,this.camera.position.distanceTo(this.controls.target)*.055),s=lt(1,0,0).applyQuaternion(this.camera.quaternion);s.y=0,s.normalize();let r=new D().crossVectors(yn,s).normalize(),a=s.multiplyScalar(e*n).add(r.multiplyScalar(t*n));this.controls.target.add(a),this.camera.position.add(a),this.controls.update(),this.constrainCamera(),this.flushCameraPreference(!0)}preview(e){let t=e?.kind===vt&&!this.placing;if(this.ghost&&(this.discard(this.ghost),this.ghost=null),this.placing=!!e,!e)return;let n=this.itemModel(e);if(n.position.set(e.x,.04,e.z),n.rotation.y=e.rotation,n.traverse(s=>{if(s instanceof $e){let r=(Array.isArray(s.material)?s.material:[s.material]).map(a=>{let o=a.clone();return o.transparent=!0,o.opacity=.48,o.depthWrite=!1,this.ownedMaterials.add(o),o});s.material=Array.isArray(s.material)?r:r[0],s.userData.ownedMaterials=!0,s.castShadow=!1}}),this.ghost=n,this.scene.add(n),t){this.setInterior("",!0);let{point:s,offset:r}=this.houseCamera(e);this.moveCamera(s,s.clone().add(r.applyAxisAngle(yn,e.rotation)))}}previewValid(e){this.ghost?.traverse(t=>{if(t instanceof $e)for(let n of Array.isArray(t.material)?t.material:[t.material])n instanceof on&&(n.emissive.set(e?"#55a269":"#c34732"),n.emissiveIntensity=.4)})}pick(e,t){let n=this.renderer.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top;if(!(!(n.width>0&&n.height>0)||s<0||s>n.width||r<0||r>n.height)){if(this.pointer.set(s/n.width*2-1,1-r/n.height*2),this.raycaster.setFromCamera(this.pointer,this.camera),this.placing){let a=new D;this.raycaster.ray.intersectPlane(this.groundPlane,a)&&this.options.onPlacement({x:Math.round(a.x*2)/2,z:Math.round(a.z*2)/2});return}for(let a of this.raycaster.intersectObjects([...this.entities.values(),...this.cropBatches,...this.hamlet?[this.hamlet.signs]:[]],!0)){let o=a.object,l=!0;for(;o.parent;)o.visible||(l=!1),o=o.parent;let c=a.instanceId===void 0?a.object.userData.entityId:a.object.userData.instanceEntities?.[a.instanceId]||a.object.userData.entityId;if(l&&c){this.options.onSelect(c);return}}}}constrainCamera(){this.controls.target.x=$n(this.controls.target.x,-42,42),this.controls.target.z=$n(this.controls.target.z,-32,32),this.controls.target.y=$n(this.controls.target.y,.08,4),this.camera.position.y=Math.max(.32,this.camera.position.y);for(let[e,t]of this.items){let n=this.buildingSize(t.kind);if(!n||t.kind==="pond")continue;let s=lt(t.x,0,t.z),r=this.camera.position.clone().sub(s).applyAxisAngle(yn,-t.rotation),a=n[0]/2,o=n[1]/2;if(this.interiorId===e){r.x=$n(r.x,-a+.6,a-.6),r.z=$n(r.z,-o+.6,o-.6),r.y=$n(r.y,(this.manifest.assets[t.kind]?.interiorFloorY||0)+.4,n[2]-.35);let l=this.controls.target.clone().sub(s).applyAxisAngle(yn,-t.rotation);l.x=$n(l.x,-a+.7,a-.7),l.z=$n(l.z,-o+.7,o-.7),this.controls.target.copy(l.applyAxisAngle(yn,t.rotation).add(s))}else Math.abs(r.x)<a+.35&&Math.abs(r.z)<o+.35&&r.y<n[2]+.4&&(a-Math.abs(r.x)<o-Math.abs(r.z)?r.x=(Math.sign(r.x)||1)*(a+.4):r.z=(Math.sign(r.z)||1)*(o+.4));this.camera.position.copy(r.applyAxisAngle(yn,t.rotation).add(s))}}audit(){let e=0,t=0;this.scene.traverse(n=>{n instanceof $e&&n!==this.sky.mesh&&(e++,n.userData.glbAsset||t++)}),this.host.dataset.meshes=String(e),this.host.dataset.nonGlbMeshes=String(t),this.host.dataset.materialClones=String(this.ownedMaterials.size)}animate(e){if(this.disposed)return;let t=e-(this.lastTime||e),n=Math.min(t/1e3,.05);this.lastTime=e,!document.hidden&&t>0&&t<1e3&&(this.frameSamples.push(t),this.frameSamples.length>180&&this.frameSamples.shift()),this.advanceCameraTransition(e),this.controls.update(),this.constrainCamera();let s=matchMedia("(prefers-reduced-motion: reduce)").matches;for(let r of this.animals.values()){if(!s)for(let a of r.mixers)a.update(n);s||this.placeAnimal(r,e/1e3)}if(!s){let r=e/1e3;for(let a of this.cropBatches){let o=a.userData.transforms;for(let l=0;l<o.length;l++)this.windRotation.makeRotationZ(Math.sin(r*1.1+o[l].phase)*.012+Math.sin(r*15)*.066*(this.life?.events.some(c=>c.id===o[l].id&&r-c.start<.58)?1:0)),this.windMatrix.copy(o[l].matrix).multiply(this.windRotation).multiply(a.userData.local),a.setMatrixAt(l,this.windMatrix);a.instanceMatrix.needsUpdate=!0}for(let a of this.entities.values()){let o=a.getObjectByName("crop_instance");o&&(o.rotation.z=Math.sin(r*1.1+a.position.x)*.012);let l=a.getObjectByName("aerator_rotor");l&&a.userData.aeratorOn&&(l.rotation.x=r*2.2),a.getObjectByName("water_surface")?.traverse(h=>{if(h instanceof $e)for(let u of Array.isArray(h.material)?h.material:[h.material])u instanceof on&&u.normalMap&&u.normalMap.offset.set(Math.sin(r*.12)*.035,r*.006%1)})}}if(!document.hidden){let r=Math.min(t/1e3,.24);if(this.farmActivity?.update(r,s),this.farmTraffic?.update(r,s),this.farmPower?.update(r,s),this.life?.update(e/1e3,s),this.updateLighting(s?1:1-Math.exp(-n*3.6)),!this.interiorId){let a=this.items.get(this.selected);this.fill.visible=!!a&&this.lighting.night,this.fill.visible&&this.fill.position.set(a.x,2.3,a.z)}this.renderer.render(this.scene,this.camera)}if(Math.floor(e/1e3)!==Math.floor((e-t)/1e3)){this.host.dataset.triangles=String(this.renderer.info.render.triangles),this.host.dataset.drawCalls=String(this.renderer.info.render.calls),this.host.dataset.geometries=String(this.renderer.info.memory.geometries),this.host.dataset.materialClones=String(this.ownedMaterials.size),this.host.dataset.textures=String(this.renderer.info.memory.textures);let r=[...this.frameSamples].sort((l,c)=>l-c);this.host.dataset.frameMedianMs=r.length?r[Math.floor(r.length/2)].toFixed(2):"0",this.host.dataset.frameP95Ms=r.length?r[Math.floor(r.length*.95)].toFixed(2):"0",this.host.dataset.animationStates=JSON.stringify([...this.animals.values()].reduce((l,c)=>(l[c.active]=(l[c.active]||0)+1,l),{})),this.host.dataset.animalModels=String(this.animals.size);let a=0,o=0;this.scene.traverse(l=>{l instanceof qs&&(l.getCurrentLevel()===0?a++:o++)}),this.host.dataset.lodNear=String(a),this.host.dataset.lodFar=String(o),this.host.dataset.camera=JSON.stringify({x:+this.camera.position.x.toFixed(2),y:+this.camera.position.y.toFixed(2),z:+this.camera.position.z.toFixed(2)}),this.host.dataset.cameraState=JSON.stringify(this.cameraSnapshot())}this.frame=requestAnimationFrame(r=>this.animate(r))}releaseModel(e){let t=new Set,n=new Set,s=new Set;e.scene.traverse(r=>{if(r.isMesh){t.add(r.geometry);for(let a of Array.isArray(r.material)?r.material:[r.material]){n.add(a);for(let o of Object.values(a))o instanceof It&&s.add(o)}}});for(let r of t)r.dispose();for(let r of n)r.dispose();for(let r of s)r.source?.data?.close?.(),r.dispose()}dispose(){if(!this.disposed){this.flushCameraPreference(),this.cameraPreferenceReady=!1,window.clearTimeout(this.cameraSaveTimer),this.disposed=!0,this.modelQueue?.dispose(),cancelAnimationFrame(this.frame),this.abort.abort(),this.resizeObserver.disconnect(),this.controls.dispose(),this.sky.dispose(),this.groundDetails?.dispose(),this.life?.dispose(),this.hamlet?.dispose(),this.farmActivity?.dispose(),this.farmTraffic?.dispose(),this.farmPower?.dispose();for(let e of this.animals.keys())this.removeAnimal(e);for(let e of this.ownedMaterials)e.dispose();this.ownedMaterials.clear();for(let e of this.models.values())this.releaseModel(e);this.models.clear(),this.entities.clear(),this.items.clear(),this.history=[],this.scene.traverse(e=>{e instanceof Kt&&e.dispose()}),this.cropBatches=[],this.landscape.clear(),this.landMarkers?.clear(),this.ghost=null,this.scene.clear(),this.renderer.dispose(),this.renderer.domElement.remove()}}};function R0(i,e){let t=i.userAgentData?.platform||i.platform||"",n=/mac/i.test(t)||!t&&/\bMacintosh\b/i.test(i.userAgent||""),s=n?"Cmd+Z":"Ctrl+Z",r=n?"Cmd+Shift+Z":"Ctrl+Y / Ctrl+Shift+Z";return{undo:{title:(e==="en"?"Undo this area's camera reset":"Undo reset kamera area ini")+" · "+s,shortcuts:n?"Meta+Z":"Control+Z"},redo:{title:(e==="en"?"Redo this area's camera reset":"Redo reset kamera area ini")+" · "+r,shortcuts:n?"Meta+Shift+Z":"Control+Y Control+Shift+Z"}}}function C0(i,e){return i?e==="en"?"Drag: orbit · Pinch: zoom · Tap objects":"Seret: putar · Cubit: zoom · Ketuk objek":e==="en"?"Drag: orbit · Scroll: zoom · Click objects":"Drag: putar · Scroll: zoom · Klik objek"}function P0(i,e){if(e.blocked||i.defaultPrevented||i.repeat||i.isComposing||i.ctrlKey===i.metaKey||i.altKey)return!1;let t=i.key.toLowerCase();if(t!=="z"&&(t!=="y"||!i.ctrlKey||i.shiftKey))return!1;let n=t==="z"&&!i.shiftKey?"undo-reset":"redo-reset";return!e.available(n)||!e.run(n)?!1:(i.preventDefault(),!0)}var wh="myfarmtwin.ui.camera-gesture-input.v1",ko=i=>typeof i=="number"&&Number.isFinite(i)&&i!==0;function I0(i,e,t,n=null){let s=()=>e.matches?"touch":"pointer";function r(){try{let M=n?.getItem(wh);if(M==="touch"||M==="pointer")return M}catch{}return null}let a=r(),o=a!==null,l=a??s(),c=!1,h=new Map;function u(M){if(!(!n||a===M)){a=M;try{n.setItem(wh,M)}catch{}}}function d(M){let T=l,E=s(),x=o||T!==E;o=!1,l=E,h.clear(),x&&t(l,T,M)}function f(){if(c)return!1;let M=!0;try{n?.removeItem(wh)}catch{M=!1}return a=null,d("reset"),M}function p(M){let T=M;T.storageArea!==n||T.key!==wh&&T.key!==null||(a=r(),T.newValue===null&&a===null&&d())}function y(M,T){if(c)return;let E=l,x=E!==M||T&&!o;l=M,T&&(o=!0,u(M)),x&&t(l,E)}function m(M){if(c)return;let T=M;if(T.type==="wheel"){!T.sourceCapabilities?.firesTouchEvents&&(ko(T.deltaX)||ko(T.deltaY)||ko(T.deltaZ))&&y("pointer",!0);return}let E=T.pointerType;if(E!=="touch"&&E!=="mouse"||E==="mouse"&&T.sourceCapabilities?.firesTouchEvents)return;let x=E+":"+(T.pointerId??0);if(T.type==="pointerup"||T.type==="pointercancel"){h.delete(x);return}let w=h.get(x),k=typeof T.clientX=="number"&&Number.isFinite(T.clientX)&&typeof T.clientY=="number"&&Number.isFinite(T.clientY)?{x:T.clientX,y:T.clientY}:null;k&&h.set(x,k);let L=ko(T.movementX)||ko(T.movementY)||!!(k&&w&&(k.x!==w.x||k.y!==w.y));(T.type==="pointerdown"||T.type==="pointermove"&&L)&&y(E==="touch"?"touch":"pointer",!0)}function g(){o||y(s(),!1)}let S=["pointerdown","pointermove","pointerup","pointercancel","wheel"],A={capture:!0,passive:!0};for(let M of S)i.addEventListener(M,m,A);return e.addEventListener("change",g),n&&i.addEventListener("storage",p),{getInput:()=>l,hasInput:()=>o,reset:f,dispose(){if(!c){c=!0;for(let M of S)i.removeEventListener(M,m,A);e.removeEventListener("change",g),n&&i.removeEventListener("storage",p),h.clear()}}}}var ya=new nl;function F(i){let e=document.getElementById(i);if(!e)throw Error("Missing interface "+i);return e}var dr=i=>F(i),es=i=>F(i),Ai="id";try{Ai=localStorage.getItem("myfarmtwin.locale")==="en"?"en":"id"}catch{}var B0="myfarmtwin.ui.toolbar-expanded.v1",ii=F("farm-toolbar");try{ii.open=localStorage.getItem(B0)==="expanded"}catch{}var L0=ii.open;ii.addEventListener("toggle",()=>{let i=ii.open;if(i!==L0){L0=i;try{localStorage.setItem(B0,i?"expanded":"collapsed")}catch{}}});var _=(i,e)=>Ai==="id"?i:e,De=(i,e=0)=>Number(i).toLocaleString(Ai,{maximumFractionDigits:e});function U(i,e="",t=""){let n=document.createElement(i);return n.textContent=e,n.className=t,n}function ie(i,e,t="",n=""){let s=document.createElement("button");return s.type="button",s.textContent=i,s.className=n,t&&(s.dataset.action=t),s.addEventListener("click",()=>{e()}),s}function ct(i,e,t){let n=U("div","","stat-row");n.append(U("span",e),U("strong",t)),i.append(n)}function He(i){return Ea(i)?_(...Ps[i].label):Object.hasOwn(Wh,i)?_(...Wh[i]):i==="garden"?_("Kebun","Garden"):{bed:_("Petak kebun","Garden bed"),barn:_("Kandang sapi","Cow barn"),coop:_("Kandang ayam","Chicken coop"),goatShelter:_("Kandang kambing","Goat shelter"),pond:_("Kolam ikan","Fish pond"),market:_("Pasar","Farm market"),house:_("Rumah","Home"),pump:_("Pompa air","Water pump"),tree:_("Pohon kelapa","Palm tree"),banana:_("Pohon pisang","Banana plant"),grass:_("Rumput tropis","Tropical grass"),path:_("Jalan setapak","Footpath"),fence:_("Pagar kayu","Timber fence"),lettuce:_("Selada","Lettuce"),tomato:_("Tomat","Tomato"),corn:_("Jagung","Corn"),egg:_("Telur","Egg"),milk:_("Susu","Milk"),fish:_("Ikan nila","Tilapia"),cow:_("Sapi","Cow"),chicken:_("Ayam","Chicken"),goat:_("Kambing","Goat")}[i]||i}var Eh=new URL(location.href),If=!1,z0=Eh.searchParams.get("engine")==="native",Xo=If&&!z0&&Eh.searchParams.has("qa-session"),D0=Rp(),zo=new Ep(jh(D0),{writable:D0}),Ss=null;if(Xo)try{let i=await import("./chunks/cozy-common-engine-K6VLQYIH.js"),e=i.commonEngineQaDatabase(Eh);if(!e)throw new Error("Invalid loopback QA slot");Ss=await i.openCozyCommonEngineQa(indexedDB,e),document.body.dataset.commonEnginePilot="0.3.0"}catch(i){throw F("loading-title").textContent="Sesi QA tidak bisa dibuka",F("loading-detail").textContent="Gunakan alamat preview lokal dan nama sesi QA yang valid.",F("retry").hidden=!1,F("retry").addEventListener("click",()=>location.reload()),document.body.dataset.cozyReady="error",i}else if(!z0&&!zo.readOnly)try{let i=await import("./chunks/cozy-common-engine-K6VLQYIH.js"),e=i.commonEngineDefaultDatabase(Eh,If);e&&(Ss=await i.openCozyCommonEngineDefault(zo,e))}catch(i){console.warn("Common Engine could not open; using the native save.",i)}var oe=Ss??zo;document.body.dataset.farmRuntime=Ss?"common-engine":"native";Ss&&(document.body.dataset.commonEngineVersion="0.3.0");var ze=null,Th=0;async function Rh(i){let e=++Th,t=F("save-status");if(!ze)return!1;t.textContent=_("Menyiapkan model…","Preparing models…");try{return await ze.ensureKind(i),!vs&&e===Th}catch(n){if(!vs&&e===Th){let s=_("Model belum termuat. Coba lagi. Saldo dan stok tetap aman.","Model unavailable. Try again. Your coins and supplies are safe.");ei(s),F("data-status").textContent=s,console.warn("Facility request failed",n)}return!1}finally{vs||Ph()}}var Sf=new tl,jt="overview",fr=!1,Uo=!1,Ti=!1,vs=!1,Mf=0,Ah=!1,vf=!1,mt=null,ee=F("care-content"),H0=matchMedia("(min-width:1001px), (min-width:761px) and (hover:hover) and (pointer:fine)"),Ho=F("app"),Aa=F("care"),Oh=F("care-toggle");function Ei(i){Ho.dataset.careOpen=String(i),Oh.setAttribute("aria-expanded",String(i))}function qo(){Ei(!1),Oh.focus({preventScroll:!0})}Oh.addEventListener("click",()=>{Ho.dataset.careOpen==="true"?qo():(Ei(!0),Aa.focus({preventScroll:!0}))});F("care-close").addEventListener("click",qo);Aa.addEventListener("keydown",i=>{i.key==="Escape"&&!mt&&(i.stopPropagation(),qo())});document.querySelector(".skip")?.addEventListener("click",i=>{i.preventDefault(),Ei(!0),Aa.focus({preventScroll:!0})});H0.addEventListener("change",()=>{Aa.contains(document.activeElement)&&Ei(!0)});function ei(i){F("toast").textContent=i,F("toast").classList.add("visible"),window.clearTimeout(Mf),Mf=window.setTimeout(()=>F("toast").classList.remove("visible"),4200)}function si(i){let e={ingredientsMissing:["Bahan atau mutu belum cukup. Periksa resep dan gudang.","Check ingredients and quality in storage."],badName:["Gunakan hingga 24 karakter tanpa tanda kontrol.","Use up to 24 characters without control marks."],storageFull:["Slot olahan penuh. Jual produk atau tambah gudang.","Product slots full. Sell goods or add a warehouse."],visitorsFull:["Maksimal satu rombongan per hari, hingga tiga orang.","Only one group of up to three guests each day."],productionBusy:["Proses sudah berjalan. Ambil hasilnya dulu.","Already processing. Collect the output first."],lockedGift:["Selesaikan tiga pesanan Bu Sari.","Complete three orders for Bu Sari."],occupied:["Petak sudah ditanami.","This bed is occupied."],invalidPlot:["Pilih petak yang tersedia.","Choose a valid bed."],waterReserved:["Air ini dicadangkan untuk ternak. Ubah batas di pompa atau isi ulang.","That water is reserved for livestock. Adjust the pump reserve or refill."],houseSalesRequired:["Saldo hasil penjualan belum cukup. Jual hasil farm untuk melanjutkan.","Your sales balance is too low. Sell farm produce to continue."],houseLivestockClearance:[`Sisakan minimal ${10} m antara lahan rumah dan kandang.`,`Leave at least ${10} m between the home plot and livestock buildings.`],houseNotBuilt:["Bangun rumah kecil terlebih dahulu.","Build the cottage first."],houseLevelChanged:["Tingkat rumah sudah berubah. Periksa biaya upgrade terbaru.","The house level changed. Check the latest upgrade price."],houseMax:["Rumah sudah mencapai tingkat tertinggi.","Your house is at its highest level."],foodOrderActive:["Ambil pesanan sebelumnya di pasar sebelum memesan lagi.","Collect the previous meal at the market before ordering again."],foodOrderUnavailable:["Pesanan ini belum tersedia untuk diambil.","This meal is not ready for pickup."],foodMarketMissing:["Bangun pasar untuk menerima pesanan.","Build a market to receive orders."],invalidMeal:["Pilihan makanan tidak tersedia.","This meal is unavailable."],quoteExpired:["Harga berubah karena progres farm berubah. Coba lagi untuk harga terbaru.","Farm progress changed. Try again with the current quote."],spoiledProduce:["Hasil lama ini sudah tidak layak jual. Kamu dapat membuangnya.","This legacy produce cannot be sold. You can discard it."],upgradeFirst:["Upgrade fasilitas untuk membuka perawatan otomatis.","Upgrade this facility to unlock automatic care."],noCoins:["Koin belum cukup. Jual hasil atau penuhi pesanan terlebih dahulu.","Not enough coins. Sell produce or complete an order first."],noSeeds:["Benih habis. Beli benih di panel kebun.","No seeds left. Buy seeds in the garden panel."],noWater:["Air habis. Isi persediaan air bersama.","No water left. Refill your shared water supply."],noFeed:["Stok pakan habis. Beli pakan terlebih dahulu.","No feed in storage. Buy a feed package first."],notReady:["Belum siap dipanen atau dikumpulkan. Rawat kebutuhan dan majukan waktu.","Not ready yet. Meet the needs and advance farm time."],orderMissing:["Pesanan sudah selesai atau tidak tersedia.","This order is completed or unavailable."],orderStock:["Hasil untuk pesanan belum lengkap.","You do not have all the produce for this order."],noOrderStock:["Hasil untuk pesanan belum lengkap.","You do not have all the produce for this order."],layoutOccupied:["Posisi bertabrakan dengan fasilitas lain.","This position overlaps another facility."],layoutOutsideFarm:["Posisi di luar lahan milikmu. Perluas lahan atau pilih posisi lain.","Outside your owned land. Expand or choose another position."],layoutAccess:["Sisakan ruang akses di depan pintu bangunan.","Leave access space in front of the building entrance."],layoutInvalid:["Posisi atau tata letak tidak valid.","Invalid position or layout."],farmFull:["Batas fasilitas ini sudah tercapai.","The limit for this facility has been reached."],animalCapacity:["Kandang sudah penuh. Tingkatkan kapasitas terlebih dahulu.","This facility is full. Upgrade its capacity first."],capacity:["Kapasitas fasilitas sudah penuh.","This facility is full."],starterUsed:["Kit awal sudah digunakan. Tambah fasilitas melalui Tata lahan.","The starter kit has been used. Add a facility in Arrange farm."],feedFull:["Tempat pakan masih penuh.","The feeder is still full."],waterFull:["Tempat air atau persediaan masih penuh.","The water container or supply is still full."],alreadyWet:["Tanah masih cukup basah.","The soil is already moist."],alreadyClean:["Fasilitas sudah bersih.","The facility is already clean."],noWaterNeeded:["Belum ada tanaman yang membutuhkan air.","No growing crops need watering."],staleQuote:["Harga berubah karena progres farm berubah. Coba lagi untuk harga terbaru.","Farm progress changed. Try again with the current quote."],staleCommand:["Farm sudah berubah. Coba tindakan lagi.","Farm progress changed. Try the action again."],saveConflict:["Farm berubah di tab lain. Muat ulang untuk melanjutkan dengan progres terbaru.","Your farm changed in another tab. Reload to use its latest progress."],saveUnavailable:["Penyimpanan gagal. Perubahan belum diterapkan; data asli tetap dilindungi.","Storage failed. Changes were not applied; original data remains protected."],saveCorrupt:["Progres tidak dapat dibaca. Tampilkan cadangan atau pulihkan salinan sebelumnya.","Progress could not be read. Export or recover the previous backup."],saveNewer:["Progres dibuat oleh versi yang lebih baru. Simpan cadangan dan gunakan versi terbaru.","This save is from a newer version. Keep a backup and use the latest release."],saveReadOnly:["Browser ini hanya dapat membaca progres. Ekspor cadangan tetap tersedia.","This browser can only read progress. Backup export remains available."],saveImportInvalid:["Teks cadangan tidak valid. Farm yang ada tidak berubah.","Invalid backup text. Your current farm is unchanged."],saveTooLarge:["Cadangan melebihi batas ukuran yang aman.","The backup exceeds the supported size."],savePreserveFirst:["Cadangan asli belum dapat disimpan. Kosongkan ruang penyimpanan lalu coba lagi.","The original archive could not be saved. Free storage space and retry."],backupMissing:["Belum ada cadangan sebelumnya untuk dipulihkan.","There is no previous backup to recover."],upgradeMax:["Fasilitas sudah mencapai tingkat tertinggi.","This facility is at its highest level."],landMax:["Seluruh perluasan lahan sudah dimiliki.","All land expansions are already owned."],autoLocked:["Tingkatkan fasilitas untuk membuka perawatan otomatis.","Upgrade this facility to unlock automatic care."],spoiled:["Hasil lama ini sudah tidak layak jual. Kamu dapat membuangnya.","This legacy produce cannot be sold. You can discard it."],recoveryUnavailable:["Kit pemulihan tersedia saat benih, hasil, dan koin benar-benar habis.","The recovery kit is available when seeds, produce, and coins are exhausted."]}[i];return e?_(...e):_("Tindakan belum tersedia. Periksa stok, kebutuhan, dan kapasitas farm.","Action unavailable. Check supplies, needs, and farm capacity.")}async function gr(i,e=_("Perubahan tersimpan.","Changes saved."),t="data"){let n=Sf.submit(t,async()=>{if(vs)return;let s=await(Xo?i():Qh(i));return s?.ok?(ws(),ei(e)):s&&ei(si(s.error)),s});if(!n){ei(_("Tindakan masih diproses. Tunggu sebentar.","Action pending. Please wait."));return}fr=!0,F("world").dataset.saving="true",Ph();try{return await n}catch(s){console.error("Farm action failed",s),ei(si("saveUnavailable"));return}finally{fr=Sf.size>0,fr||delete F("world").dataset.saving,Ph()}}async function tt(i,e={},t){let n=structuredClone(e),s=i==="batch"?n.task:i.replace(/All$/,""),r=n.plots??(n.plot!=null?[n.plot]:oe.state.plots.filter(o=>i==="waterAll"?o.crop&&o.soilWaterMm<35:i==="harvestAll"&&$t(o.crop)).map(o=>o.id)),a=await gr(()=>oe.command(i,n),t,JSON.stringify([i,n]));if(a?.ok){let l=(a.events?.find(c=>c.type==="batchResult")?.applied??r.filter(c=>s!=="water"||(oe.state.plots.find(h=>h.id===c)?.soilWaterMm??0)>=35)).map(c=>"bed."+c);ze?.respond(s,l,n.facility),(s==="harvest"||i==="collect")&&(Ri=!1),s!=="jump"&&ya.cue(i==="village"?n.action:s)}return a}function Lf(){return!vs&&!oe.readOnly&&!Ms.open&&document.body.dataset.cozyReady==="true"&&F("loading").hidden}function iw(i){let e=oe.state.foodOrder;return!Lf()||fr||Uo||!li(e,i)||e?.deliveredTick!==null?!1:(tt("arriveFood",{order:i.id},_("Pesanan makanan tiba di Pasar farm.","Your meal arrived at the farm market.")),!0)}function sw(i,e){let t=oe.state.foodOrder,n=i==="carryFood"?"requested":"carrying";if(!Lf()||fr||Uo||!li(t,e)||t?.pickup!==n)return;let s=i==="carryFood"?_("Pekerja membawa makanan ke rumah.","A worker is bringing the meal home."):_("Makanan sudah tiba di rumah.","Your meal has arrived at home.");tt(i,{order:e.id},s)}var kh=i=>oe.state.facilities.find(e=>e.kind===i),G0=()=>oe.state.layout.items.find(i=>i.kind===vt);function et(i,e=!1){pr=!1,ii.open=!1,++Th,mt&&yr();let t=i===vt?G0()?.id||i:["barn","coop","goatShelter","pond","market"].includes(i)&&kh(i)?.id||i;t!=="overview"&&Ei(!0),jt=t,ya.zone=t,ze?.select(t),ze?.resize(),ze?.focus(t),Ci(!1),ee.scrollTop=0,e&&matchMedia("(max-width:760px)").matches&&Aa.scrollIntoView({behavior:"instant",block:"start"})}function Uh(i){if(i.startsWith("basket.")){let e=Number(i.slice(7));Gt=oe.state.plots.filter(n=>Math.floor(n.id/6)===e).map(n=>n.id);let t=oe.state.inventory.find(n=>n.sourceId.startsWith("bed.")&&Gt.includes(Number(n.sourceId.slice(4))));t&&(Go=t.type,Ri=!1),et(t?"market":"garden");return}if(i.startsWith("person.")){Yo(i.slice(7));return}et(i,!0)}function xa(i){pr=!1,jt=i,ze?.select(i),Ci(!1),ee.scrollTop=0}function V0(i){let e=U("div","","plot-grid");e.setAttribute("aria-label",_("Pilih petak kebun","Choose a garden bed"));for(let t of oe.state.plots){let n=ie(String(t.id+1),()=>Uh("bed."+t.id),"focus-bed-"+t.id);n.dataset.plot=String(t.id),n.setAttribute("aria-label",_("Petak ","Bed ")+(t.id+1)+(t.crop?" · "+He(t.crop.type):_(" · kosong"," · empty"))),n.classList.toggle("current",jt==="bed."+t.id),n.classList.toggle("growing",!!t.crop),n.classList.toggle("harvest-ready",$t(t.crop)),e.append(n)}i.append(e)}function Fo(i,e,t,n){let s=U("div","","need-label");s.append(U("span",e),U("strong",n));let r=U("div","","need-meter"+(t<.25?" low":"")),a=U("span");a.style.width=Math.min(100,Math.max(0,t*100))+"%",r.append(a),i.append(s,r)}function Df(i){if(i.append(U("h3",_("PERSEDIAAN BERSAMA","SHARED SUPPLIES"))),ct(i,_("Air kebun & ternak","Garden & livestock water"),De(oe.state.water,1)+" L"),oe.state.facilities.some(t=>t.kind==="pump"&&t.enabled)){let t=$h(oe.state,6);ct(i,_("Pompa · 6 jam","Pump · 6 hours"),De(t.used)+" L"),ct(i,_("Sisa setelah 6 jam","Left after 6 hours"),De(t.remaining,1)+" L")}let e=U("div","","actions");e.append(ie(_("Isi 120 L · 6 koin","Refill 120 L · 6 coins"),()=>tt("refill"),"refill"));for(let t of["lettuce","tomato","corn"])ct(i,_("Benih ","Seeds · ")+He(t),De(oe.state.seeds[t])),e.append(ie(_("Beli ","Buy ")+He(t)+" · "+ci[t].seedPrice+_(" koin"," coins"),()=>tt("buySeed",{crop:t}),"seed-"+t));i.append(e)}function rw(i){let e=hi[i.type];return De(i.quantity/e.scale,e.scale>1?2:0)+" "+(e.scale>1?e.unit:_(i.type==="egg"?"butir":"buah",i.type==="egg"?"eggs":"items"))}function aw(i){i.append(U("h3",_("HASIL DI GUDANG","PRODUCE IN STORAGE"))),oe.state.inventory.length||i.append(U("p",_("Panen dan hasil ternak akan muncul di sini.","Harvests and livestock produce will appear here.")));for(let e of oe.state.inventory){let t=U("div","","stock-row"),n=el(oe.state,e.id),s=e.value3000>0&&e.quality>0;t.append(U("span",He(e.type)+" · "+rw(e)+" · "+_("mutu ","quality ")+De(e.quality*100)+"%"),ie(s?_("Jual · ","Sell · ")+((n?.price||0)>0?n?.price||0:De(e.value3000/3e3,3)+_(" kredit"," credit")):_("Buang","Discard"),()=>tt(s?"sell":"discard",s?{lot:e.id,quote:n}:{lot:e.id}),"sell-"+e.id)),i.append(t)}oe.state.inventory.some(e=>e.value3000>0&&e.quality>0)&&i.append(ie(_("Jual semua hasil layak","Sell all saleable produce"),()=>tt("sellAll"),"sell-all"))}function W0(i){let e=oe.state,t=U("div","","business-summary");for(let[n,s]of[[_("PENDAPATAN","INCOME"),e.stats.income],[_("BIAYA","EXPENSE"),e.stats.expense],[_("SELISIH","NET"),e.stats.income-e.stats.expense]]){let r=U("div");r.append(U("span",String(n)),U("strong",De(Number(s)))),t.append(r)}i.append(t)}function ow(i){i.append(U("h3",_("PESANAN TETANGGA","NEIGHBORHOOD ORDERS")));let e=oe.state.orders.filter(t=>!t.completed);for(let t of e){let n=U("section","","order-card");n.append(U("h4",_("Pesanan ","Order ")+(oe.state.orders.indexOf(t)+1)));let s=!0;for(let[a,o]of Object.entries(t.needs)){let l=oe.state.inventory.filter(h=>h.type===a&&h.quality>0).reduce((h,u)=>h+u.quantity,0),c=hi[a];l<Number(o)&&(s=!1),n.append(U("p",He(a)+" · "+De(l/c.scale,2)+" / "+De(Number(o)/c.scale,2)+(c.scale>1?" "+c.unit:"")))}n.append(U("p",_("Harga hasil + bonus ","Produce value + bonus ")+t.bonus+_(" koin"," coins")));let r=ie(_("Kirim pesanan","Deliver order"),()=>tt("order",{order:t.id},_("Pesanan terkirim. Bonus diterima.","Order delivered. Bonus received.")),"order-"+t.id,"primary");r.disabled=!s,n.append(r),i.append(n)}e.length||i.append(ie(_("Cari pesanan baru","Find new orders"),()=>tt("refreshOrders"),"refresh-orders"))}function lw(){let i=oe.state,e=U("div","","farm-tutorial"),t=_("Awali dengan sesuatu yang tumbuh.","Start with something that grows."),n=_("Pilih bed, tanam selada, lalu siram. Waktu farm bergerak saat kamu menekan Jalan atau +6 jam.","Choose a bed, plant lettuce, then water it. Farm time moves when you press Play or +6 hours.");return i.plots.some(s=>s.crop)&&(t=_("Beri waktu untuk tumbuh.","Give it time to grow."),n=_("Jaga tanah lembap lalu majukan waktu. Selada siap sekitar 18 jam farm dengan air cukup.","Keep the soil moist and advance time. Lettuce takes about 18 farm hours with enough water.")),i.plots.some(s=>$t(s.crop))&&(t=_("Panen sudah menunggu.","Your harvest is ready."),n=_("Pilih Kebun lalu Panen yang siap. Simpan hasil untuk pesanan atau jual di market.","Choose Garden, then Harvest ready crops. Keep produce for orders or sell it at the market.")),i.inventory.length&&(t=_("Hasilmu punya tujuan.","Put your produce to work."),n=_("Jual di market atau simpan untuk pesanan dengan bonus. Pendapatan membantu perluasan farm.","Sell at the market or save it for orders with a bonus. Income helps expand your farm.")),i.stats.orders>0&&!i.inventory.length&&!i.plots.some(s=>s.crop)&&(t=_("Saatnya memperluas cerita.","Time to grow your story."),n=_("Tata lahan, tambah fasilitas, dan tingkatkan perawatan otomatis. Kandang pertama tiap jenis mendapat kit awal sekali.","Arrange the land, add facilities, and upgrade automatic care. The first facility of each type gets a starter kit once.")),e.append(U("strong",t),U("p",n)),e}async function cw(i){if(!await Rh(i))return;let e=await tt("start",{kind:i},_("Area dibuka. Kit awal sudah tersedia.","Area opened. Your starter kit is ready."));e?.ok&&et(e.id||i)}function hw(){K0(ee);let i=oe.state,e=Ra[i.land.level];ee.append(U("h2",_("Farm yang tumbuh bersamamu.","A farm that grows with you.")),lw()),ct(ee,_("Lahan milikmu","Your land"),e.maxX*2+" × "+e.maxZ*2+" m"),ee.append(U("p",_("Penanda kayu di sudut menunjukkan batas lahan. Buka Tata lahan untuk memperluasnya.","Timber corner markers show your land boundary. Open Arrange to expand it."),"keyboard-help"));let t=U("div","","area-list"),n=i.house?.level??0;for(let r of[vt,"garden","coop","goatShelter","barn","pond","market"]){let a=_("Kit awal tersedia · mulai gratis","Starter kit available · start for free");r===vt?a=n?_("Tingkat ","Level ")+n+" / "+nn.length+" · "+_(...nn[n-1].label):_("Bangun dari hasil penjualan","Build with sales proceeds"):r==="garden"?a=i.plots.filter(h=>h.crop).length+_(" bed terisi · "," planted · ")+i.plots.length+" bed":r==="market"?a=_("Hasil, pesanan, dan catatan usaha","Produce, orders, and your business"):kh(r)&&(a=i.facilities.filter(h=>h.kind===r).flatMap(h=>h.animals).reduce((h,u)=>h+u.count,0)+_(" hewan · lihat kebutuhan"," animals · see needs"));let o=ie("",()=>et(r),"focus-"+r,"area-card"),l=U("div");l.append(U("strong",r==="garden"?_("Kebun sayur","Vegetable garden"):He(r)),U("small",a)),o.append(l,U("span","↗")),t.append(o)}ee.append(t),W0(ee);let s=U("div","","actions");s.append(ie(_("Tata lahan","Arrange farm"),Of,"open-build"),ie(_("Pesanan & hasil","Orders & produce"),()=>et("market"),"focus-orders")),ee.append(s),i.coins<4&&!i.inventory.length&&!i.plots.some(r=>r.crop)&&ee.append(ie(_("Kit pemulihan benih","Seed recovery kit"),()=>tt("recovery"),"recovery"))}function uw(){let i=oe.state,e=i.house?.level??0,t=nn[e-1],n=nn[e],s=Ns(i),r=G0();ee.append(U("h2",t?_(...t.label):_("Lahan rumah","Home plot"))),ee.append(U("div",_("Hasil jual ","Sales ")+De(s)+" · "+_("Saldo ","Balance ")+De(i.coins),"home-balance")),ct(ee,_("Tingkat rumah","House level"),e+" / "+nn.length);let a=U("div","","actions");if(n){let o=ee.querySelector(".home-balance");ct(ee,_("Lahan semua tingkat","Full plot"),ai.house.width+" × "+ai.house.depth+" m"),o?.after(a),ct(ee,_("Model berikutnya","Next model"),_(...n.label)),t||ee.append(U("p",_("Pilih lahan yang cukup untuk semua tahap rumah. Jarak lahan rumah ke kandang minimal ","Choose a plot with space for every house level. Keep the plot at least ")+10+_(" m."," m from livestock buildings.")));let l=s>=n.price,c=" · "+De(n.price)+_(" koin"," coins"),h=e?ie(_("Upgrade ke tingkat ","Upgrade to level ")+(e+1)+c,()=>tt("upgradeHouse",{level:e},_("Rumah berhasil ditingkatkan.","Your house has been upgraded.")),"upgrade-house","primary wide"):ie(_("Bangun rumah kecil","Build the cottage")+c,()=>Vo(vt),"build-house","primary wide");h.disabled=!l,a.append(h),l||(ee.append(U("p",_("Butuh ","Earn ")+De(n.price-s)+_(" koin lagi dari penjualan hasil farm."," more coins by selling farm produce."),"notice")),a.append(ie(_("Jual hasil di pasar","Sell at the market"),()=>et("market"),"focus-market-from-house")))}else ee.append(U("p",_("Rumah sudah mencapai tingkat tertinggi.","Your house has reached its highest level.")));r&&a.append(ie(_("Pindahkan rumah","Move house"),()=>_r(r.id),"move-house")),a.parentElement||ee.append(a),r&&X0(!1)}function X0(i){let e=oe.state,t=e.foodOrder;if(i&&t?.marketId!==jt.replace(/^inside:/,""))return;let n=U("section","","food-delivery");if(n.append(U("h3",i?_("Pesanan makanan","Meal delivery"):_("Pesan makanan online","Order food online"))),t){let s=t.deliveredTick!==null,r=s?_("Siap diambil di Pasar farm.","Ready for pickup at the farm market."):_("Menunggu kurir tiba di Pasar farm.","Waiting for the courier at the farm market.");t.pickup==="requested"&&(r=_("Pekerja menuju pasar untuk mengambil makanan.","A worker is heading to the market to pick up the meal.")),t.pickup==="carrying"&&(r=_("Pekerja membawa makanan ke rumah.","A worker is bringing the meal home.")),ct(n,_("Pesanan","Order"),_(...Zh[t.meal].label));let a=U("p",r);a.setAttribute("role","status"),n.append(a),i&&s&&!t.pickup&&n.append(ie(_("Ambil pesanan","Collect meal"),()=>tt("collectFood",{order:t.id,market:t.marketId},_("Pekerja berangkat mengambil pesanan.","A worker is going to pick up your meal.")),"collect-food","primary")),i&&t.pickup==="carrying"&&n.append(ie(_("Lihat rumah","View home"),()=>et(vt),"focus-food-home")),!i&&t.pickup!=="carrying"&&n.append(ie(_("Lihat Pasar farm","View farm market"),()=>et(t.marketId),"focus-food-market"))}else if(!e.layout.items.some(s=>s.kind==="market"))n.append(U("p",si("foodMarketMissing")));else{let s=U("div","","food-options"),r=e.coins+Math.floor(e.progression.credit3000/3e3);for(let[a,o]of Object.entries(Zh)){let l=ie("",()=>tt("orderFood",{meal:a},_("Pesanan makanan dibuat.","Meal order placed.")),"order-food-"+a);l.append(U("strong",_(...o.label)),U("span",De(o.price)+_(" koin"," coins"))),l.disabled=r<o.price,s.append(l)}n.append(s)}ee.append(n)}function dw(i){ee.append(U("h2",_("Petak ","Bed ")+(i.id+1)),U("p",i.crop?He(i.crop.type)+_(" tumbuh di lahanmu."," is growing in your garden."):_("Tanah siap ditanami. Pilih benih dari persediaanmu.","Ready to plant. Choose a seed from your supplies."))),Fo(ee,_("Kelembapan tanah","Soil moisture"),i.soilWaterMm/50,De(i.soilWaterMm/50*100)+"%"),i.crop&&Fo(ee,_("Pertumbuhan","Growth"),i.crop.progress,De(Gh(i.crop))+"%");let e=U("div","","actions");if(!i.crop)for(let n of["lettuce","tomato","corn"]){let s=oe.state.seeds[n];e.append(ie(s?_("Tanam ","Plant ")+He(n)+_(" · stok "," · stock ")+s:_("Beli benih ","Buy seeds · ")+He(n)+" · "+ci[n].seedPrice+_(" koin"," coins"),()=>tt(s?"plant":"buySeed",s?{plot:i.id,crop:n}:{crop:n}),s?"plant-"+n:"seed-"+n,s&&n==="lettuce"?"primary":""))}let t=ie(_("Siram petak","Water bed"),()=>tt("water",{plot:i.id}),"water");if(t.disabled=i.soilWaterMm>=45,i.crop&&!$t(i.crop)&&!t.disabled&&t.classList.add("primary"),e.append(t),i.crop){let n=ie(_("Panen","Harvest"),()=>tt("harvest",{plot:i.id},_("Panen masuk gudang.","Harvest added to storage.")),"harvest",$t(i.crop)?"primary":"");n.disabled=!$t(i.crop),e.append(n)}e.append(ie(_("Pindahkan petak","Move bed"),()=>_r("bed."+i.id),"move-bed"),ie(_("Semua petak","All beds"),()=>et("garden"),"focus-garden")),ee.append(e),V0(ee),Df(ee)}var q0="myfarmtwin.bu-sari.v1",va=!0,wi="lettuce",Gt=[0,1],Go="lettuce",Ri=!1;try{va=localStorage.getItem(q0)!=="skip"}catch{}function Y0(i){va=i;try{localStorage.setItem(q0,i?"on":"skip")}catch{}i?(Gt=[0,1],wi="lettuce",Ri=!1,et("garden")):Ci(!1)}function K0(i){i.append(ie(va?_("Lewati","Skip"):_("Ulangi petunjuk","Replay tips"),()=>Y0(!va),"tips","quiet"))}function wf(i){Go=i,Ri=!1,Ci(!1),ee.scrollTop=0}function Nf(i,e=!1){let t=oe.state,n=Array.from(new Set(t.inventory.filter(u=>u.quality>0).map(u=>u.type))),s=n.includes(Go)?Go:n[0];if(!s||Ri&&!e)return!1;let r=Jh(t,s),a=hi[s].scale,o=U("section","","field-card basket"),l=U("div","","field-title");l.append(U("h2",He(s)+" × "+De(r.amount/a,3)),U("span",_("Gudang","Storage"))),o.append(l);let c=t.orders.filter(u=>!u.completed&&u.needs[s]&&Object.entries(u.needs).every(([d,f])=>Jh(t,d).amount>=f));if(c.length){let u=c[0],d=Ap(t,{type:"order",order:u.id}),f=u.needs[s],p=(r.amount-f)/a,y=u.id.startsWith("cozy.vegetables")?"Bu Sari":_("Tetangga","Neighbor");if(d.ok){let m=d.state.coins-t.coins,g=Object.entries(u.needs).map(([S,A])=>De(A/hi[S].scale,3)+" "+He(S)).join(" + ");o.append(U("p",y+" · "+g+" · "+(m-u.bonus)+_(" + bonus "," + bonus ")+u.bonus+" · "+_("sisa ","left ")+De(p,3)+" "+He(s))),o.append(ie(_("Kirim ke ","Deliver to ")+y+" · +"+m,()=>tt("order",{order:u.id,expected:t.revision},_("Pesanan terkirim.","Order delivered.")),"send-ready","primary wide"))}}let h=U("div","","field-row");if(h.append(ie(_("Jual langsung","Sell now")+" · +"+r.price,()=>tt("basket",{good:s,expected:r.expected},_("Terjual · +","Sold · +")+r.price),"sell-basket",c.length?"":"primary"),ie(_("Simpan","Keep"),()=>{Ri=!0,e?et("garden"):Ci(!1)},"store-basket")),o.append(h),n.length>1){let u=U("div","","field-row");for(let d of n.filter(f=>f!==s))u.append(ie(He(d),()=>wf(d),"select-good-"+d));o.append(u)}return i.append(o),!0}function j0(){let i=oe.state,e=Ns(i);if(i.house?.level||!e)return;let t=Math.max(0,nn[0].price-e);ee.append(ie(_("Rumah · hasil jual ","Home · sales ")+De(e)+" / 50"+(t?_(" · kurang "," · short ")+t:_(" · Pilih lahan"," · Pick site")),()=>et("house"),"home-progress",t?"wide":"primary wide"))}function N0(){Ti=!1,oe.resetClock(),ws();let i=oe.state,e=wp(i),t=es("choice-dialog"),n=F("choice-body"),s={soil:_("Tanah mengering. Siram petak lebih dulu.","Dry soil. Water the beds first."),feed:_("Pakan perlu diisi.","Refill animal feed."),water:_("Air minum perlu diisi.","Refill drinking water."),clean:_("Bersihkan kandang atau kolam.","Clean the pens or ponds."),air:_("Periksa aerator.","Check the aerator."),harvest:_("Panen pertama siap.","First harvest ready."),empty:_("Belum ada tanaman di petak.","No crops in the beds."),limit:_("Belum siap dalam 72 jam.","No harvest within 72h.")},{tick:r,hours:a,ready:o,expected:l,reason:c}=e;n.replaceChildren(U("h2",_("Ke panen berikutnya","Next harvest")),U("p",s[c]),U("p",_("Hari ","Day ")+(1+Math.floor(r/24))+" · "+String(r%24).padStart(2,"0")+":00 · "+De(e.water,1)+" L · "+o.length+_(" petak siap",o.length===1?" ready bed":" ready beds"))),a>0&&c!=="limit"&&n.append(ie(_("Majukan ","Advance ")+a+_(" jam",a===1?" hour":" hours"),async()=>{t.close(),(await tt("jump",{hours:a,expected:l},s[c]))?.ok&&(o.length&&(Gt=o),et("garden"))},"jump-confirm","primary wide")),["soil","empty","limit","harvest"].includes(c)||n.append(ie(_("Lihat ternak","View animals"),()=>{t.close(),J0()},"check-animals")),n.append(ie(_("Batal · waktu manual","Cancel · manual time"),()=>t.close(),"jump-cancel")),t.showModal()}function fw(){let i=oe.state;Gt=Gt.filter(d=>i.plots.some(f=>f.id===d)),Gt.length||(Gt=[i.plots[0].id]);let e=Gt.map(d=>i.plots.find(f=>f.id===d)).filter(d=>!!d),t=e.some(d=>$t(d.crop)),n=e.some(d=>d.crop&&!$t(d.crop)&&d.soilWaterMm<35&&d.lastWaterTick<d.crop.plantedTick),s=t?"harvest":n?"water":e.every(d=>!d.crop)?"plant":"jump",r=U("section","","field-card"),a=U("div","","field-title");a.append(U("h2",va?_("Bu Sari · kebun pertama","Bu Sari · first garden"):_("Kelompok petak","Bed group"))),K0(a),r.append(a);let o=Gt.map(d=>d+1).join(", "),l={plant:_("Tanam ","Plant ")+He(wi),water:_("Siram","Water"),harvest:_("Panen","Harvest")};function c(d,f,p){let y=Mp(i,d,Gt,wi);if(!y.applied.length&&!p)return;if(!y.applied.length&&d==="plant"&&!i.seeds[wi]){let E=wi,x=ci[E].seedPrice;f.append(U("p",He(E)+_(" · benih habis. Pilih benih lain atau beli satu."," · out of seeds. Choose another or buy one.")),ie(_("Beli 1 benih ","Buy 1 seed · ")+He(E)+" · "+x+_(" koin"," coins"),()=>tt("buySeed",{crop:E}),"restock-bed","primary wide"));return}let m=d==="water"?De(y.water,1)+" L · "+_("sisa ","left ")+De(y.waterLeft,1)+" L":d==="plant"?y.seeds+_(" benih · sisa ",y.seeds===1?" seed · left ":" seeds · left ")+y.seedLeft+" · 0 "+_("koin","coins"):"+"+y.harvest+_(" hasil"," produce"),g=Gt.slice(),S=wi,A=i.revision,M=l[d]+" · "+y.applied.length+"/"+Gt.length+" · "+m,T=ie(p?M:l[d]+" · "+y.applied.length,async()=>{let E=e.find(w=>y.applied.includes(w.id))?.crop?.type;(await tt("batch",{task:d,plots:g,crop:S,expected:A},M))?.ok&&(d==="harvest"&&E&&(Ri=!1,Go=E),Ci(!1),ee.scrollTop=0,ee.querySelector("button.primary")?.focus({preventScroll:!0}))},"batch-"+d,p?"primary wide":"");T.disabled=!y.applied.length,p||(T.title=m),p&&(f.append(U("p",_("Petak ","Beds ")+o+" · "+(d==="plant"?ci[wi].hours+_(" jam","h"):m))),y.rejected.length&&f.append(U("p",_("Dilewati ","Skipped ")+[...new Set(y.rejected.map(E=>E.error))].map(E=>y.rejected.filter(x=>x.error===E).map(x=>x.plot+1).join(", ")+" · "+si(E)).join(" / "),"notice"))),f.append(T)}s==="jump"?r.append(U("p",_("Petak ","Beds ")+o+" · "+_("Periksa waktu dan kebutuhan sebelum maju.","Preview time and needs before advancing.")),ie(_("Ke panen berikutnya","Next harvest"),N0,"next-harvest","primary wide")):c(s,r,!0);let h=ie(_("Pilih petak & benih","Choose beds & seeds"),()=>Z0(),"edit-beds","wide");r.append(h),ee.append(r);let u=U("div","","field-row");for(let d of["plant","water","harvest"])d!==s&&c(d,u,!1);s!=="jump"&&i.plots.some(d=>d.crop)&&u.append(ie(_("Ke panen berikutnya","Next harvest"),N0,"next-harvest")),u.childElementCount&&ee.append(u)}function Z0(){let i=es("choice-dialog"),e=F("choice-body"),t=oe.state,n=[...Gt],s=wi;function r(o){e.querySelector('[data-action="'+o+'"]')?.focus({preventScroll:!0})}let a=()=>{e.replaceChildren(U("h2",_("Pilih petak & benih","Choose beds & seeds")));let o=U("div","","field-row"),l=U("div","","plot-grid");for(let u of Object.keys(ci)){let d=ie(He(u)+" · "+t.seeds[u],()=>{s=u,a(),r("pick-"+u)},"pick-"+u);d.setAttribute("aria-pressed",String(s===u)),o.append(d)}let c=U("div","","field-row");for(let u of[1,2,3,t.plots.length])c.append(ie(_("Awal ","First ")+u,()=>{n=t.plots.slice(0,u).map(d=>d.id),a(),r("size-"+u)},"size-"+u));for(let u of t.plots){let d=u.id,f=ie(String(d+1)+($t(u.crop)?" ✓":u.crop?" •":""),()=>{n=n.includes(d)?n.filter(p=>p!==d):[...n,d],a(),e.querySelector('[data-action="choose-'+d+'"]')?.focus({preventScroll:!0})},"choose-"+d);f.setAttribute("aria-pressed",String(n.includes(d))),f.setAttribute("aria-label",_("Petak ","Bed ")+(d+1)+" · "+(u.crop?He(u.crop.type)+" "+Gh(u.crop)+"%":_("kosong","empty"))),l.append(f)}let h=ie(_("Pakai pilihan","Apply selection")+" · "+n.length,()=>{Gt=n,wi=s,Ri=!0,i.close(),et("garden")},"apply-beds","primary wide");h.disabled=!n.length,e.append(o,c,l,h,ie(_("Batal","Cancel"),()=>i.close(),"cancel-beds"))};a(),i.showModal()}function J0(){let i=es("choice-dialog"),e=F("choice-body");e.replaceChildren(U("h2",_("Ternak & kolam","Animals & ponds")));for(let[t,n]of[["coop","🐓"],["barn","🐄"],["goatShelter","🐐"],["pond","🐟"]]){let s=kh(t);e.append(ie(n+"  "+He(t)+(s?"":_(" · kit gratis"," · free kit")),()=>{i.close(),et(t)},"animal-"+t,"wide"))}i.showModal()}function pw(){let i=es("choice-dialog"),e=F("choice-body"),t=oe.state;e.replaceChildren(U("h2",_("Peta kebun","Farm map")));let n=U("div","","plot-map"),s=U("div","","field-row");for(let r of t.layout.items){let a=r.kind==="bed"?String(Number(r.id.slice(4))+1):He(r.kind),o=()=>{i.close(),et(r.id)},l=ie(r.kind==="bed"?a:a.charAt(0),o,"map-"+r.id);l.title=a,l.setAttribute("aria-label",(r.kind==="bed"?_("Petak ","Bed "):"")+a),l.style.left=50+r.x/84*100+"%",l.style.top=50+r.z/64*100+"%",n.append(l),r.kind!=="bed"&&s.append(ie(a,o,"marker-"+r.id))}e.append(n,ie(_("Semua petak","All beds"),()=>{i.close(),Z0()},"map-beds"),s),i.showModal()}function mw(){Nf(ee),j0(),fw();let i=oe.state,e=i.plots.filter(a=>$t(a.crop)).length,t=i.plots.filter(a=>a.crop&&!$t(a.crop)&&a.soilWaterMm<35),n=i.plots.find(a=>!a.crop);ee.append(U("h2",_("Kebun sayur","Vegetable garden")),U("p",_("Selada 18 jam · tomat 30 jam · jagung 42 jam. Tanaman kering tumbuh lebih lambat.","Lettuce 18h · tomatoes 30h · corn 42h. Dry soil slows growth.")));let s=U("div","","actions");e&&s.append(ie(_("Panen "+e+" petak","Harvest "+e+" beds"),()=>tt("harvestAll"),"harvest-all","primary")),t.length&&s.append(ie(_("Siram yang perlu","Water thirsty crops"),()=>tt("waterAll"),"water-all",e?"":"primary")),n&&s.append(ie(_("Pilih petak "+(n.id+1),"Choose bed "+(n.id+1)),()=>Uh("bed."+n.id),"next-bed",e||t.length?"":"primary")),ee.append(s),V0(ee);let r=U("div","","actions");r.append(ie(_("Tambah petak · 18 koin","Add bed · 18 coins"),()=>Vo("bed"),"build-bed"),ie(_("Bangun pompa · 80 koin","Build pump · 80 coins"),()=>Vo("pump"),"build-pump")),ee.append(r),Df(ee)}function gw(i){ee.append(U("h2",He(i)),U("p",_("Buka area ini untuk menerima fasilitas pertama, hewan, dan persediaan awal. Setelah itu kamu bisa menata atau menambah fasilitas sendiri.","Open this area to receive your first facility, animals, and starter supplies. Then arrange it or build more facilities.")),ie(_("Mulai gratis","Start for free"),()=>cw(i),"start-"+i,"primary"))}function _w(i){let e=oe.state,t=bp(i),n=e.facilities.filter(u=>u.kind===i.kind);if(ee.append(U("h2",He(i.kind)),U("p",_("Rawat kebutuhan sederhana. Waktu berjalan hanya saat farm aktif; hewan tetap aman ketika kamu pergi.","Care for simple needs. Time moves while your farm is active; your animals stay safe while you are away."))),n.length>1){let u=U("label",_("Pilih fasilitas","Choose facility"),"sr"),d=document.createElement("select");d.className="facility-select",d.setAttribute("aria-label",_("Pilih fasilitas","Choose facility"));for(let f of n){let p=document.createElement("option");p.value=f.id,p.textContent=He(i.kind)+" · "+f.id,d.append(p)}d.value=i.id,d.addEventListener("change",()=>et(d.value)),ee.append(u,d)}let s=i.animals.reduce((u,d)=>u+d.count,0);ct(ee,_("Penghuni / kapasitas","Animals / capacity"),s+" / "+t.animals),ct(ee,_("Tingkat fasilitas","Facility level"),String(i.level+1)),Fo(ee,_("Pakan di tempat makan","Feed in feeder"),i.feedG/t.feedG,De(i.feedG/1e3,2)+" kg"),i.kind!=="pond"&&Fo(ee,_("Air di tempat minum","Water in drinker"),i.waterMl/t.waterMl,De(i.waterMl/1e3,1)+" L"),Fo(ee,_("Kebersihan","Cleanliness"),i.cleanliness/100,De(i.cleanliness)+"%"),ct(ee,_("Stok pakan","Stored feed"),De(i.feedStockG/1e3,2)+" kg"),ct(ee,_("Air cadangan fasilitas","Facility water reserve"),De(i.waterStockMl/1e3,1)+" L"),i.kind==="goatShelter"&&i.foragePlots>0&&ct(ee,_("Hijauan paddock","Paddock forage"),De(i.forageG/1e3,2)+" kg · "+i.foragePlots+_(" petak"," paddocks"));let r=U("div","","actions");r.append(ie(_("Isi pakan","Fill feeder"),()=>tt("feed",{facility:i.id}),"feed-"+i.id)),r.append(ie(i.kind==="pond"?_("Ganti air 200 L","Exchange 200 L water"):_("Isi air","Fill drinker"),()=>tt("waterFacility",{facility:i.id}),"water-"+i.id)),r.append(ie(_("Bersihkan gratis","Clean for free"),()=>tt("clean",{facility:i.id}),"clean-"+i.id));let a=xp[i.kind];if(r.append(ie(_("Beli pakan ","Buy feed ")+De(a.feed/1e3,1)+" kg · "+a.price,()=>tt("buyFeed",{facility:i.id}),"buy-feed-"+i.id)),i.kind==="pond"&&r.append(ie(i.enabled?_("Matikan aerator","Turn aerator off"):_("Nyalakan aerator","Turn aerator on"),()=>tt("toggleAerator",{facility:i.id}),"aerator-"+i.id)),i.kind!=="goatShelter"){let u=i.kind==="coop"?i.pending:i.kind==="barn"?i.animals.reduce((p,y)=>p+y.ready,0)/1e3:i.animals.filter(p=>p.massG>=500).reduce((p,y)=>p+y.count*y.massG/1e3,0),d=i.kind==="coop"?_(" butir"," eggs"):i.kind==="barn"?" L":" kg";ct(ee,_("Siap dikumpulkan","Ready to collect"),De(u,2)+d);let f=ie(i.kind==="coop"?_("Ambil telur","Collect eggs"):i.kind==="barn"?_("Perah susu","Milk cows"):_("Panen ikan matang","Harvest mature fish"),()=>tt("collect",{facility:i.id}),"collect-"+i.id,"primary");f.disabled=u<=0,r.append(f)}let o=ie(_("Tambah hewan · ","Add animals · ")+vp.animal[i.kind],()=>tt("buyAnimal",{facility:i.id}),"buy-animal-"+i.id);o.disabled=s>=t.animals,r.append(o),ee.append(r);let l=U("div","","herd-list");for(let u of i.animals){let d=U("div","","animal-row"),f=U("div");if(f.append(U("span",He(u.species)+(u.count>1?" × "+u.count:"")),U("small",_("Kondisi ","Condition ")+De(u.condition*100)+"%"+(["goat","fish"].includes(u.species)?_(" · tumbuh "," · grown ")+De(u.growth*100)+"%":""))),d.append(f,ie(_("Lihat","View"),()=>Uh(u.id),"focus-"+u.id)),u.species==="goat"){let p=Sp(e,i.id,u.id);d.append(ie(_("Jual · ","Sell · ")+(p?.price||0),()=>tt("sellAnimal",{facility:i.id,animal:u.id,quote:p}),"sell-animal-"+u.id))}l.append(d)}ee.append(l);let c=U("div","","actions");i.kind!=="pond"&&c.append(ie(jt==="inside:"+i.id?_("Lihat luar","View exterior"):_("Lihat interior","View interior"),()=>et(jt==="inside:"+i.id?i.id:"inside:"+i.id),"interior-"+i.id)),c.append(ie(_("Pindahkan","Move"),()=>_r(i.id),"move-"+i.id),ie(_("Upgrade · ","Upgrade · ")+50*(i.level+1),()=>tt("upgrade",{facility:i.id}),"upgrade-"+i.id));let h=ie(i.auto?_("Otomatis: hidup","Automatic care: on"):_("Otomatis: mati","Automatic care: off"),()=>tt("toggleAuto",{facility:i.id}),"auto-"+i.id);h.disabled=!t.autoAvailable,c.append(h),ee.append(c),t.autoAvailable||ee.append(U("p",_("Upgrade membuka isi pakan dan air otomatis dari stok milikmu.","Upgrade unlocks automatic feed and water from your existing supplies."),"notice"))}function bs(i,e,t,n){let s=oe.state.revision;return tt("village",{action:i,expected:s,...e?{id:e}:{},...t===void 0?{}:{choice:t},...n?{quantity:n}:{}},i==="take"?_("Hasil masuk gudang.","Added to storage."):i==="trade"||i==="festival"?_("Pesanan dibayar.","Order paid."):void 0)}function Af(i){if(i==="garden"){et("garden");return}let e=oe.state.layout.items.find(t=>t.kind===i);e?et(e.id):Ea(i)?Vo(i):et(i)}function Tf(i){let e=oe.state.layout.items.find(n=>n.kind===i),t=Ia(oe.state,i);return ie((e?_("Buka ","Open "):_("Bangun ","Build "))+He(i)+(e?"":" · "+De(t)),()=>Af(i),"access-"+i)}var pr=!1,Ef="";function Yo(i=""){mt&&yr(),ii.open=!1,pr=!0,Ef=i,Ei(!0),Ci(!1),ee.scrollTop=0}function $0(i,e=""){let t=ss[i],n=U("div","","portrait"),s=U("span",{sari:"👩🏽‍🍳",rini:"👩🏽‍🌾",danu:"👨🏽‍🌾",tono:"👨🏽‍🌾",chief:"👨🏽‍💼"}[i]);return s.style.backgroundColor=t.color,s.setAttribute("aria-hidden","true"),n.append(s,U("strong",t.name),U("span",e)),n}function yw(){let i=oe.state,e=i.village,t=pp(i),n=$o(i.tick),s=n.fair,r=Ca.includes(Ef)?Ef:t.person,a=ss[r],o=e?.friends[r]??0,l=U("section","","field-card"),c=U("div","","field-title");c.append(U("h2",_("Desa","Village")),ie(_("Tutup","Close"),()=>{pr=!1,Ci(!1)},"leave-village","quiet")),ee.append(c);let h=U("div","","field-row");for(let y of Ca){let m=ie(ss[y].name,()=>Yo(y),"person-"+y);m.setAttribute("aria-pressed",String(y===r)),h.append(m)}if(l.append($0(r,["♡","♥","♥♥♥"][fp(o)]+" · "+o),U("p",_(...a.dialogue))),r==="sari"&&l.append(U("p",o>=3?_("Tenda baru dan lampion kembar terbuka.","New awning and paired lanterns unlocked."):_("Lampion kembar setelah 3 pesanan.","Twin lanterns after 3 orders."))),r===t.person){let y=qh(i,{[t.good]:t.amount}),m=Math.floor((y.value+i.progression.credit3000%3e3)/3e3),g=ie(_("Kirim ","Deliver ")+De(t.amount/hi[t.good].scale,2)+" "+He(t.good)+(y.missing?_(" · stok kurang"," · insufficient stock"):" · +"+(m+t.bonus)),()=>bs("trade",void 0,t.id),"deliver-special","primary wide");g.disabled=!!y.missing,l.append(U("p",_("Permintaan khusus · bonus ","Special order · bonus ")+t.bonus),g)}let u=U("div","","field-row");for(let[y,[m,g]]of a.goods.entries())r===t.person&&t.good===m||u.append(ie(He(m)+" × "+De(g/hi[m].scale,2),()=>bs("offer",void 0,r,y+1),"offer-"+m));if(l.append(U("p",_("Pilih satu permintaan lain tanpa biaya.","Switch the open request for free.")),u,ie(_("Temui di ","Meet at ")+He(a.site),()=>Af(a.site),"meet-"+r,"wide")),ee.append(l,h),Pa(i,"twins")&&ee.append(Tf("twins")),ee.append(U("h3",_("KALENDER DESA","VILLAGE CALENDAR")),U("p",n.date+"/"+n.month+" · "+_("Tahun ","Year ")+n.year+" · "+(n.wet?_("Musim hujan · tampungan 6 L/j","Wet season · collect 6 L/h"):_("Kemarau · tampungan 4 L/j","Dry season · collect 4 L/h")))),s){let y=e?.lastFair===n.day,m=ie(s.icon+" "+_(...s.label)+" · "+(y?_("Tuntas","Done"):_("Kirim ","Deliver ")+He(s.good)+" × "+s.amount+" · +"+s.bonus+_(" bonus"," bonus")),()=>bs("festival",void 0,n.id),"festival","primary wide");m.disabled=y||!!qh(i,{[s.good]:s.amount}).missing,ee.append(m)}ee.append(U("p",_("Pasar Pagi · hari ","Morning market · day ")+n.nextMorning+" · 06.00–12.00"));let d=document.createElement("details");d.append(U("summary",_("Jadwal dan koleksi","Dates and collection")));for(let[y,m]of Object.entries(mp))d.append(U("p",(e?.souvenirs.includes(y)?"✓ ":"")+m.icon+" "+_(...m.label)+" · "+(y==="independence"?"17/8":_("tiap ","every ")+m.period+_(" hari"," days"))+" · "+He(m.good)+" × "+m.amount+" · +"+m.bonus));ee.append(d),ee.append(U("h3",_("LIMA TUJUAN PILIHAN","FIVE OPTIONAL GOALS")));let f=_p(i),p=["garden","coop","warung","hydro","gazebo"];for(let[y,m]of lp.entries()){let g=f.includes(m)||e?.gifts.includes(m),S=ie((g?"🏅 ":"○ ")+_(...cp[m])+" ›",()=>Af(p[y]),"goal-"+m,"wide");ee.append(S)}Pa(i,"jasmine")&&ee.append(Tf("jasmine")),i.house?.level&&ee.append(U("p",_("Setelah rumah, jaga suplai warung atau ajak tamu ke saung.","After the cottage, supply the stall or invite guests to the pavilion."))),ee.append(ie(va?_("Ulangi petunjuk","Replay tips"):_("Lanjutkan panduan","Resume tips"),()=>Y0(!0),"restart-guide","wide"))}var xw={idle:["Siapkan selada","Prepare lettuce"],off:["Pompa mati · nyalakan","Pump off · switch on"],ready:["Siap panen","Harvest ready"],water:["Air habis · isi reservoir","Empty · refill reservoir"],power:["Daya rendah · tunggu atau pasang panel","Low power · wait or add solar"],filter:["Filter kotor · bilas dengan 1 L","Dirty filter · rinse with 1 L"],running:["Mengalir","Flowing"]};function vw(i){let e=oe.state,t=Kh(e);if(ct(ee,_("Slot olahan & pesanan","Products & reservations"),t.used+" / "+t.capacity),i.kind==="warung"&&ee.append($0("sari",_("Jual ke pembeli","Sell to customers"))),i.job){let n=i.job,s=Xh[n.recipe],r=n.finish-e.tick,a=ie((r>0?_("Sisa ","Remaining ")+r+_(" jam",r===1?" hour":" hours"):_("Ambil ","Collect "))+" · "+He(s.good),async()=>{(await bs("take",i.id))?.ok&&(Ri=!1,wf(s.good))},"take-product","primary wide");a.disabled=r>0,ee.append(a,U("p",_("Bahan telah terpakai. Satu slot dicadangkan.","Ingredients used. One slot is reserved.")))}else{ee.append(U("p",_("Nilai tambah dihitung sebelum pembulatan. Pecahan koin disimpan.","Value added is shown before rounding. Fractions carry over.")));let n=Object.entries(Xh).filter(([,s])=>s.kind===i.kind).map(([s])=>({id:s,q:hp(e,s)}));n.sort((s,r)=>+!!s.q.missing-+!!r.q.missing);for(let{id:s,q:r}of n){let a=U("section","","field-card");if(a.append(U("strong",He(r.good)+" · "+r.hours+_(" jam"," h")),U("p",Object.entries(r.needs).map(([o,l])=>De(l/hi[o].scale,2)+" "+He(o)).join(" + ")+(s==="veggie"?_(" · mutu ≥ 90%"," · quality ≥ 90%"):""))),r.missing)a.append(U("p",_("Kurang ","Need ")+He(r.missing)+_(" · biaya "," · cost ")+r.cost));else{a.append(U("p",_("Jual bahan ","Raw value ")+De(r.base,2)+_(" · biaya "," · cost ")+r.cost+_(" · jual hasil "," · payout ")+r.payout+_(" · nilai tambah +"," · added value +")+De(r.margin,2)));let o=U("div","","field-row");o.append(ie(_("Olah","Make"),()=>bs("cook",i.id,s),"cook-"+s,"primary"),ie(_("Jual bahan","Sell ingredients"),()=>{wf(Object.keys(r.needs)[0]),et("market")},"raw-"+s)),a.append(o)}ee.append(a)}}ee.append(Tf("warehouse"))}function bw(i){let e=oe.state,t=e.village,n=i.kind,s=Ps[n],r=Zo[n],a=yp(i);ee.append(U("h2",He(n)));let o=U("div","","field-row");function l(h,u,d,f,p=""){let y=ie(h,()=>bs(u,i.id,d,f),"site-"+u+"-"+(d??f??""),p);return o.append(y),y}if(n==="sign"){let h=document.createElement("input");h.maxLength=24,h.value=i.label,h.setAttribute("aria-label",_("Nama kebun","Farm name")),ee.append(h,ie(_("Simpan nama","Save name"),()=>bs("name",i.id,h.value),"set-name"))}if(n==="tank"||n==="catchment"||r||a){if(ct(ee,_("Air lokal","Local water"),i.water+" / "+Ds(i)+" L"),ct(ee,_("Air bersama · cadangan","Shared · reserved"),De(e.water,1)+" L · "+e.irrigation.reserve+" L"),n!=="catchment"){let h=Math.max(0,Math.min(Ds(i)-i.water,Math.floor(e.water-e.irrigation.reserve)));l(_("Isi ","Fill ")+h+" L","fill",void 0,Ds(i)).disabled=!h}["tank","catchment"].includes(n)&&(ct(ee,_("Limpasan total","Total overflow"),(t?.overflow??0)+" L"),l(_("Kembalikan hingga 20 L","Return up to 20 L"),"drain",void 0,20).disabled=!i.water,ee.append(U("p",_("Katup terbuka meneruskan hujan ke tandon dan tandon ke modul kosong.","Open valves route rain to tanks and tanks to empty modules."))))}if(r||["tank","solar"].includes(n)){ct(ee,_("Angin & surya","Wind & solar"),(t?.power??0)+" / 120 Wh");let h=t?.priority==="plants";l((h?"✓ ":"")+_("Petak dulu","Beds first"),"priority","plants"),l((h?"":"✓ ")+_("Modul dulu","Modules first"),"priority","tech")}if(r){let h=Qo(e,i);ee.append(U("p",_(...xw[h]),"notice")),ct(ee,_("Kemajuan","Progress"),i.work+" / "+r.hours+" h"),ee.append(U("p",_("Petak terbuka · 3 selada, 18 jam, siram 30 L.","Open bed · 3 lettuce, 18 h, 30 L watering.")),U("p",r.crop+_(" selada terlindung · "," sheltered lettuce · ")+r.litres+" L · "+r.wh+" Wh/h")),n==="aqua"&&(ee.append(U("p",_("Kolam → pompa → filter → akar → kolam. Susut 1 L/jam.","Pond → pump → filter → roots → pond. Loss 1 L/h."))),ct(ee,_("Nila · filter","Tilapia · filter"),i.fish+" g · "+i.filter+"/12 h"),l(_("Bilas · 1 L","Flush · 1 L"),"filter").disabled=!i.filter),i.active||l(_("Mulai · 1 benih + ","Start · 1 seed + ")+r.price+_(" koin"," coins"),"startModule",void 0,void 0,"primary"),i.work>=r.hours&&l(_("Panen","Harvest"),"take",void 0,void 0,"primary")}if((n==="ducks"||n==="silo")&&(ct(ee,_("Pakan","Feed"),De(i.feed)+" g"),l(_("Beli 2 kg · 5 koin","Buy 2 kg · 5 coins"),"supply"),e.inventory.some(h=>h.type==="feedPack")&&l(_("Pakai pakan olahan","Use milled feed"),"feedPack"),n==="silo"))for(let h of e.layout.items.filter(u=>["ducks","coop","goatShelter","pond","barn"].includes(u.kind)))l(_("Kirim 500 g · ","Send 500 g · ")+He(h.kind),"dispense",h.id,500);if(a){ct(ee,He(a.good),i.stock+" / 12"),ct(ee,_("Produksi","Yield"),"+"+a.count+" · "+i.work+"/"+a.hours+" h");let h=i.on?i.stock+a.count>12?_("Ruang kurang. Ambil hasil lebih dulu.","Collect the stored goods to make room."):i.water?n==="ducks"&&i.feed<10?_("Tambahkan pakan agar bebek bertelur.","Add feed so the ducks can lay eggs."):"":_("Isi air untuk melanjutkan.","Refill water to resume."):_("Produksi berhenti. Pilih Aktifkan.","Production paused. Choose Enable.");h&&ee.append(U("p",h,"notice"));let u=n==="ducks"?_("Bebek memakai 10 g pakan per jam. Sediakan air minum.","Ducks eat 10 g of feed each hour. Keep drinking water available."):n==="hive"?_("Lebah membantu pohon buah selama kotak aktif, berair dan berisi kurang dari 6 madu.","Bees help fruit trees while the hive is on, has water and holds fewer than 6 honey."):_("Jaga persediaan air. Lebah bisa mempercepat pertumbuhan buah setiap 12 jam.","Keep water available. Bees can speed up fruit growth every 12 hours.");ee.append(U("p",u)),i.stock&&(l(_("Ambil 1","Take 1"),"take",void 0,1),l(_("Ambil semua","Take all"),"take",void 0,12,"primary"))}if(n==="composter"){if(ct(ee,_("Kompos","Compost"),i.stock+" / 6 · "+i.work+" / 8 h"),!i.active)for(let h of Object.keys(ci))l("1 "+He(h)+" → "+_("kompos","compost"),"compost",h);if(i.stock)for(let h of e.plots.filter(u=>!u.crop&&!t?.prepared.includes(u.id)).slice(0,6))l(_("Petak ","Bed ")+(h.id+1)+" · +10%","fertilize",void 0,h.id+1)}if(n==="warehouse"){let h=Kh(e);ct(ee,_("Slot olahan","Product slots"),h.used+" / "+h.capacity)}if(n==="gazebo")if(ee.append(U("p",_("Satu rombongan per hari. Kunjungan 3 jam, +3 XP per tamu setelah pamit.","One party per day. A 3 h visit awards 3 XP per guest after farewell."))),i.active)l(_("Pamit · ","Farewell · ")+i.feed,"farewell").disabled=e.tick<i.work+3;else for(let h=1;h<=3;h++)l(_("Undang ","Invite ")+h,"invite",void 0,h);["technology","water","grow","animals"].includes(s.category)&&n!=="warehouse"&&l(i.on?_("Matikan","Switch off"):_("Aktifkan","Switch on"),"toggle"),s.category==="decor"&&ee.append(U("p",_("Hiasan kebun · tanpa produksi.","Garden decoration · no production."))),ee.append(o);let c=U("div","","field-row");c.append(ie(_("Pindahkan","Move"),()=>_r(i.id),"move-site"),ie(_("Warna ","Color ")+(i.color+1)+"/4",()=>bs("paint",i.id,void 0,(i.color+1)%4+1),"paint-site"),ie(_("Desa","Village"),()=>Yo(),"site-village")),ee.append(c),(n==="workbench"||n==="warung")&&vw(i),(n==="warehouse"||a||s.category==="work"||r)&&Nf(ee,!0)}var Qi=null;function Sw(){!ze||mt||(Ti=!1,oe.resetClock(),ws(),ii.open=!1,ze.photographing=!0,document.body.classList.add("photograph"),F("snap").textContent=_("Ambil foto","Take photo"),F("exit-photo").textContent=_("Kembali","Back"),F("snap").focus({preventScroll:!0}))}function Ch(){ze&&(ze.photographing=!1),document.body.classList.remove("photograph"),F("open-album").focus({preventScroll:!0})}function Bo(){let i=es("choice-dialog"),e=F("choice-body");e.replaceChildren(U("h2",_("Album kebun","Farm album"))),i.open||i.showModal();let t=()=>e.prepend(U("p",_("Foto belum tersimpan. Periksa ruang lokal. Progres kebun tetap aman.","Photo not saved. Check local storage. Your farm save is safe."),"notice"));try{let n=tu(localStorage),s=a=>{let o=document.createElement("img");return o.src=a.image,o.alt=_("Hari ","Day ")+a.day+" · "+a.hour+".00",o.className="photo",o},r=(a,o=!1)=>{try{Lp(localStorage,n,a,o?null:Qi),Qi=null,Bo()}catch{t()}};e.append(U("p",n.length+" / 12 · "+_("Hanya di peramban ini. Foto tidak termasuk ekspor kebun.","Only in this browser. Photos are excluded from farm exports."))),Qi?(e.append(s(Qi)),n.length<12?e.append(ie(_("Simpan foto","Save photo"),()=>r(n.length),"save-photo","primary wide")):e.append(U("p",_("Album penuh. Pilih foto untuk diganti.","Album full. Choose a photo to replace."))),e.append(ie(_("Batalkan","Cancel"),()=>{Qi=null,Bo()},"discard-photo","wide"))):e.append(ie(_("Mode foto","Photo mode"),()=>{i.close(),Sw()},"photo-mode","primary wide"));for(let[a,o]of n.entries()){let l=U("section","","field-card"),c=s(o),h=Qi?_("Ganti","Replace"):_("Hapus","Delete");l.append(c,U("p",c.alt),ie(h,()=>{l.replaceChildren(c,U("p",h+" "+c.alt+"?"),ie(_("Ya, ","Yes, ")+h,()=>r(a,!Qi),"apply-photo-"+a),ie(_("Batal","Cancel"),Bo,"cancel-photo-"+a))},"edit-photo-"+a)),e.append(l)}}catch{t()}}F("snap").onclick=()=>{if(ze)try{ze.renderer.render(ze.scene,ze.camera),Qi=Dp(ze.renderer.domElement,oe.state.tick),Ch(),Bo()}catch{Ch(),ei(_("Foto tidak dapat dibuat.","Could not capture photo."))}};F("exit-photo").onclick=Ch;F("open-album").onclick=()=>{Qi=null,Bo()};F("dock-village").onclick=()=>Yo();function Mw(){ee.append(ie(_("Warga & acara","Neighbors & events"),()=>Yo(),"market-village","wide")),Nf(ee,!0),j0(),ee.append(U("h2",_("Dari farm, untuk tetangga.","From your farm to the neighborhood."))),X0(!0),ee.append(U("p",_("Jual hasil saat kamu mau, atau simpan untuk pesanan. Bonus diterima setelah seluruh kebutuhan pesanan tersedia.","Sell produce when you choose, or keep it for orders. Bonuses arrive when the complete order is available."))),W0(ee),oe.state.progression.credit3000>0&&ct(ee,_("Kredit tersimpan","Stored credit"),De(oe.state.progression.credit3000/3e3,3)+_(" koin"," coins")),oe.state.progression.debtCoins>0&&(ct(ee,_("Sisa uang muka lama","Legacy advance balance"),De(oe.state.progression.debtCoins)),ee.append(ie(_("Bayar uang muka · maks. ","Repay advance · up to ")+De(Math.min(oe.state.coins,oe.state.progression.debtCoins)),()=>tt("repayDebt"),"repay-debt"))),ow(ee),aw(ee),ee.append(U("h3",_("CATATAN TRANSAKSI","TRANSACTION HISTORY")));let i=U("ul","","ledger");for(let t of oe.state.ledger.slice(-12).reverse()){let n=U("li");n.append(U("span",ww(t.type)),U("strong",(t.amount>0?"+":"")+De(t.amount),t.amount<0?"expense":"income")),i.append(n)}i.children.length||ee.append(U("p",_("Transaksi pertamamu akan tercatat di sini.","Your first transaction will appear here."))),ee.append(i);let e=kh("market");if(e){let t=U("div","","actions");t.append(ie(_("Lihat dalam market","View market interior"),()=>et("inside:"+e.id),"interior-market"),ie(_("Pindahkan market","Move market"),()=>_r(e.id),"move-market")),ee.append(t)}}function ww(i){return i==="processing"?_("Biaya olah","Processing"):i==="module_start"?_("Mulai modul","Module start"):i.startsWith("build_")?_("Bangun ","Build ")+He(i.slice(6)):{seed_purchase:_("Beli benih","Seeds"),water_purchase:_("Isi air","Water refill"),feed_purchase:_("Beli pakan","Feed"),animal_purchase:_("Beli hewan","Animals"),animal_sale:_("Jual ternak","Animal sale"),produce_sale:_("Penjualan hasil","Produce sale"),sale_revenue:_("Penjualan hasil","Produce sale"),order_revenue:_("Hasil pesanan","Order produce"),order_bonus:_("Bonus pesanan","Order bonus"),meal_purchase:_("Pesan makanan","Meal order"),facility_upgrade:_("Upgrade fasilitas","Facility upgrade"),house_upgrade:_("Upgrade rumah","House upgrade"),land_expansion:_("Perluasan lahan","Land expansion")}[i]||_("Transaksi farm","Farm transaction")}function Aw(){let i=oe.state,{prepare:e,reserve:t}=i.irrigation,n=U("section","","irrigation-settings");n.append(U("h3",_("Irigasi bersama","Shared irrigation")));let s=$h(i);ct(n,_("Pemakaian jam berikutnya","Next hour irrigation"),De(s.used)+" L"),ct(n,_("Air tersisa setelah 1 jam","Supply after 1 hour"),De(s.remaining,1)+" L");let r=U("label"),a=document.createElement("input");a.type="checkbox",a.checked=e,r.append(a,document.createTextNode(_(" Siapkan juga petak kosong"," Prepare empty beds too")));let o=U("label",_("Cadangan untuk ternak (L)","Livestock reserve (L)")),l=document.createElement("input");l.type="number",l.min="0",l.max="1000",l.step="1",l.value=String(t),l.required=!0,o.append(l),n.append(r,o,ie(_("Simpan pengaturan","Save settings"),()=>{l.reportValidity()&&tt("irrigation",{reserve:l.valueAsNumber,prepare:a.checked},_("Prioritas air disimpan.","Water priorities saved."))},"irrigation-save")),ee.append(n)}function Ci(i=!0){let e=i&&document.activeElement instanceof HTMLElement?document.activeElement.dataset.action:"";ee.replaceChildren();let t=oe.state,n=jt,s=n.startsWith("inside:")?n.slice(7):n,r=t.facilities.find(p=>p.id===s);r||(r=t.facilities.find(p=>p.animals.some(y=>y.id===s)));let a=t.layout.items.find(p=>p.id===s),o=n.startsWith("bed.")?t.plots.find(p=>"bed."+p.id===n):null,l=n===vt||a?.kind===vt;F("nav-house").textContent=He(vt),document.querySelector(".world-heading")?.classList.toggle("compact",n!=="overview");let c=l?He(vt):o?_("Petak ","Bed ")+(o.id+1):r?He(r.kind):n==="garden"?_("Kebun sayur.","Vegetable garden."):n==="overview"?"":He(n);F("panel-eyebrow").textContent=n==="market"||r?.kind==="market"?_("USAHA & HASIL FARM","FARM BUSINESS & PRODUCE"):_("CATATAN FARM","FARM NOTES"),n==="overview"?F("view-title").replaceChildren(document.createTextNode(_("Sedikit lahan.","A little land.")),document.createElement("br"),document.createTextNode(_("Banyak kehidupan.","A lot of life."))):F("view-title").textContent=(n.startsWith("inside:")?_("Di dalam · ","Inside · "):"")+c;let h=t.village?.sites.find(p=>p.id===s),u=pr?"village":l?"home":o||n==="garden"?"garden":h?"build":n==="market"||r?.kind==="market"?"market":r||["coop","goatShelter","barn","pond"].includes(n)?"animals":"";for(let p of document.querySelectorAll(".quick-nav button"))p.classList.toggle("active",p.id==="dock-"+u),p.id==="dock-"+u?p.setAttribute("aria-current","true"):p.removeAttribute("aria-current");if(ze?.hamlet?.pinBeds(n==="garden"&&!pr?Gt:[],t),pr)yw();else if(h)bw(h);else if(l)uw();else if(o)dw(o);else if(n==="garden")mw();else if(r?.kind==="market"||n==="market")Mw();else if(r?.kind==="pump"){ee.append(U("h2",He("pump")),U("p",_("Pompa mendahulukan tanaman yang paling kering. Setiap petak mendapat hingga 1 L per jam.","The pump prioritizes the driest crops. Each bed gets up to 1 L per hour.")));let p=U("div","","actions");p.append(ie(r.enabled?_("Matikan pompa","Turn pump off"):_("Nyalakan pompa","Turn pump on"),()=>tt("togglePump",{facility:r.id}),"toggle-pump"),ie(_("Pindahkan","Move"),()=>_r(r.id),"move-pump")),ee.append(p),Aw(),Df(ee)}else r?_w(r):["barn","coop","goatShelter","pond"].includes(n)?gw(n):a?ee.append(U("h2",He(a.kind)),U("p",_("Bagian dari farm milikmu. Pindahkan dan putar untuk membuat tata letak baru.","Part of your farm. Move and rotate it to create a new arrangement.")),ie(_("Pindahkan","Move"),()=>_r(a.id),"move-decoration")):hw();let d=Ra[t.land.level],f=l?vt:o?"garden":r?.kind||n;F("location-label").textContent=n==="overview"?_("SELURUH FARM","WHOLE FARM"):c.toUpperCase(),F("world").dataset.selected=n,F("world").dataset.land=JSON.stringify(d);for(let p of document.querySelectorAll(".destinations [data-view]"))p.classList.toggle("active",p.getAttribute("data-view")===f);if(oe.readOnly){let p=U("p",si(oe.status),"read-only");ee.prepend(p);for(let y of ee.querySelectorAll("button"))!y.dataset.action?.startsWith("focus")&&!y.dataset.action?.startsWith("interior")&&(y.disabled=!0)}if(e){let p=ee.querySelector('[data-action="'+CSS.escape(e)+'"]');p instanceof HTMLElement&&p.focus({preventScroll:!0})}}function Ph(){F("save-status").textContent=fr?_("Menyimpan…","Saving…"):oe.readOnly?si(oe.status):oe.status==="saveReady"?_("Tanpa akun · progres tersimpan setelah tindakan pertama.","No account · progress saves after your first action."):oe.status==="saveMigrationPreview"?_("Progres lama terbaca. Arsip dibuat sebelum perubahan pertama.","Legacy progress loaded. An archive is saved before your first change."):_("Progres tersimpan di perangkat ini · tanpa akun","Progress saved on this device · no account")}function ws(){kw();let i=oe.state;ya.tick=i.tick,ya.zone=jt,F("coin-value").textContent=De(i.coins),F("level-value").textContent=String(i.progression.level),F("beds-value").textContent=String(i.plots.length);let e=String(i.tick%24).padStart(2,"0")+":00";F("day-value").textContent=De(Math.floor(i.tick/24)+1)+" · "+e,F("toolbar-day-value").textContent=F("day-value").textContent,F("toolbar-coins-value").textContent=De(i.coins),F("clock-time").textContent=_("Hari ","Day ")+(Math.floor(i.tick/24)+1)+" · "+e,F("pause").textContent=Ti?_("Ⅱ Jeda waktu","Ⅱ Pause time"):_("▶ Mulai waktu","▶ Start time"),F("world").dataset.revision=String(i.revision),F("world").dataset.inventory=String(i.inventory.length),F("world").dataset.saveStatus=oe.status;try{ze?.sync(i)}catch(t){F("world").dataset.runtimeError="true",console.error("Farm graphics update failed; progress remains saved",t)}Ci(),Ph()}function Of(){let i=F("build-catalog"),e=oe.state;i.replaceChildren();let t=U("div","","field-row build-tabs"),n={base:["Dasar","Basics"],...rp},s=U("div","","site-cards"),r=o=>{for(let l of t.querySelectorAll("button"))l.setAttribute("aria-pressed",String(l.dataset.action==="category-"+o));s.replaceChildren();for(let[l,c]of Object.entries(ai)){if((Ps[l]?.category||"base")!==o)continue;let h=e.layout.items.filter(y=>y.kind===l).length,u=Ia(e,l),d=ie("",()=>{es("build-dialog").close(),Vo(l)},"catalog-"+l,"catalog-card"),f=l==="twins"&&!Pa(e,l),p=f?_("3 pesanan Bu Sari","3 Bu Sari orders"):Pa(e,l)?_("Hadiah","Gift"):u?De(u)+_(" koin"," coins"):_("Gratis","Free");d.append(U("strong",He(l)),U("small",p+" · "+h+"/"+c.limit),U("small",c.width+" × "+c.depth+" m")),d.disabled=oe.readOnly||h>=c.limit||f,s.append(d)}};for(let[o,l]of Object.entries(n))t.append(ie(_(...l),()=>r(o),"category-"+o));i.append(t,s),r("base");let a=ie(_("Perluas lahan · ","Expand land · ")+180*(e.land.level+1),()=>{tt("expand").then(o=>{o?.ok&&(es("build-dialog").close(),et("overview"))})},"expand-land","catalog-card");a.append(U("small",_("Lahan ","Land ")+Ra[e.land.level].maxX*2+" × "+Ra[e.land.level].maxZ*2+" m")),a.disabled=oe.readOnly||e.land.level>=2,i.append(a),es("build-dialog").showModal()}function _r(i){let e=oe.layout.items.find(t=>t.id===i);e&&(mt={item:{...e},mode:"move"},Q0())}async function Vo(i){if(!await Rh(i))return;let e=oe.state,t=i==="bed"?"bed."+e.plots.length:e.layout.items.some(s=>s.id===i)?i+"."+e.layout.nextId:i;if(i===vt&&Ns(e)<Ia(e,i)){et(vt);return}let n=i===vt?Yh(e,i,t)??dp:Yh(e,i,t)??{x:0,z:6,rotation:0};mt={item:{id:t,kind:i,x:n.x,z:n.z,rotation:n.rotation},mode:"build"},Q0()}function Q0(){if(!mt)return;let i=F("placement");i.hidden=!1,F("placement-title").textContent=(mt.mode==="move"?_("Pindahkan ","Move "):_("Bangun ","Build "))+He(mt.item.kind),dr("place-x").value=String(mt.item.x),dr("place-z").value=String(mt.item.z),F("place-rotation").value=String(mt.item.rotation),kf(),ii.open=!1,Ei(!1),dr("place-x").focus({preventScroll:!0})}function kf(){if(!mt)return;mt.item={...mt.item,x:Number(dr("place-x").value),z:Number(dr("place-z").value),rotation:Number(F("place-rotation").value)};let i=mt.mode==="move"?0:Ia(oe.state,mt.item.kind),e=mt.item.kind===vt&&mt.mode==="build",t=oe.previewPlacement(mt.item)||(e&&Ns(oe.state)<i?"houseSalesRequired":"");F("placement-valid").textContent=t?si(t):_("Posisi tersedia. Biaya: ","Position available. Cost: ")+De(i)+_(" koin."," coins."),F("placement-valid").classList.toggle("danger",!!t),F("placement-confirm").disabled=!!t||oe.readOnly,ze?.preview(mt.item),ze?.previewValid(!t)}function yr(){mt=null,F("placement").hidden=!0,ze?.preview(null)}function Tw(){let i=R0(navigator,Ai);for(let[e,t]of Object.entries({"camera-undo":i.undo,"camera-redo":i.redo})){let n=F(e);n.title=t.title,n.setAttribute("aria-keyshortcuts",t.shortcuts)}}var Ew=matchMedia("(pointer: coarse)"),Uf="myfarmtwin.ui.camera-gesture-mode.v1",ba=jh(),Ms=es("data-dialog"),Ih=F("gesture-hint-mode"),Wo=F("gesture-input-reset"),Ff=F("gesture-reset-region"),Vt=F("gesture-reset-feedback"),ti=F("gesture-reset-countdown-toggle"),e_=F("gesture-reset-paused-note"),t_=F("gesture-reset-hover-note"),n_=F("gesture-reset-resumed-note"),i_=[e_,t_,n_],Lh=F("gesture-reset-completed-note"),Rf=F("gesture-reset-help"),O0=F("gesture-reset-help-space"),k0=F("gesture-reset-confirmation-space"),Sa=F("gesture-reset-confirmation-progress"),Cf=F("gesture-reset-confirmation-seconds"),Bf=3e3,Rw=1e3,Pf=F("gesture-input-notice"),Cw=F("gesture-active-input"),U0=F("gesture-active-type"),F0=F("gesture-active-source");function s_(i){return i==="touch"||i==="mouse"?i:"auto"}function r_(){try{return s_(ba?.getItem(Uf))}catch{return"auto"}}var mr=r_(),Dh=!0,ni="status",Ma=null,Qn=null,ga=null,a_=0,wa=!1;function zf(){Qn!==null&&window.cancelAnimationFrame(Qn),Qn=null,Ma?.cancel(),Ma=null,Vt.removeAttribute("data-hover-paused")}function Hf(){let i=document.activeElement===ti;ti.hidden=!0,ti.setAttribute("aria-pressed","false"),i&&Ih.focus({preventScroll:!0})}function Gf(){Hf(),Vt.removeAttribute("data-confirmation"),Vt.removeAttribute("data-resumed"),Vt.removeAttribute("data-completed"),Sa.style.removeProperty("transform");for(let i of i_)i.style.removeProperty("opacity"),i.style.removeProperty("visibility")}function o_(){ga!==null&&window.cancelAnimationFrame(ga),ga=null}function As(){o_(),zf(),Gf(),wa=!1,ni="status"}function l_(){return Ms.open&&!document.hidden&&document.hasFocus()}function c_(i=Date.now()){return ga!==null&&i-a_>=Rw}function Fh(i=Date.now()){return l_()&&!c_(i)?!0:(xr(),!1)}function h_(){let i=Date.now();Fh(i)&&(a_=i,ga=window.requestAnimationFrame(h_))}function u_(i,e,t,n){let s=i.animate(e,{...t,fill:"both"});Ma=s,s.onfinish=()=>{Ma!==s||!Fh()||(zf(),n?.())}}function Bh(i,e,t){if(i===e||matchMedia("(prefers-reduced-motion: reduce)").matches){t?.();return}u_(Vt,[{opacity:i},{opacity:e}],{duration:200,easing:"ease-out"},t)}function d_(){if(Qn=null,!!Fh()){if(Wo.matches(":active")){Qn=window.requestAnimationFrame(d_);return}Gf(),ni="completion",Rf.textContent="",Vt.dataset.completed="visible"}}function Pw(){Hf(),Sa.style.transform="scaleX(0)",Bh(1,0,()=>{Vt.dataset.confirmation="finished",Qn=window.requestAnimationFrame(d_)})}function Vf(i,e=!0){if(Ma!==i)return;Qn!==null&&window.cancelAnimationFrame(Qn),Qn=null;let t=Number(i.currentTime??0),n=Math.max(1,Math.ceil((Bf-t)/1e3)),s=String(n);Cf.textContent!==s&&(Cf.textContent=s),e&&n>1&&(i.playState==="running"||i.pending)&&(Qn=window.requestAnimationFrame(()=>{Qn=null,Vf(i)}))}function f_(){let i=Ma;return i?.effect instanceof KeyframeEffect&&i.effect.target===Sa?i:null}function Iw(){let i=f_();i&&Vf(i,!1),Sa.style.transform=getComputedStyle(Sa).transform;for(let e of i_){let{opacity:t,visibility:n}=getComputedStyle(e);e.style.opacity=t,e.style.visibility=n}Vt.dataset.confirmation="outgoing"}function Wf(){let i=f_();if(!i)return;let e=ti.getAttribute("aria-pressed")==="true",t=wa||e;t&&i.playState==="running"&&(i.pause(),Vt.removeAttribute("data-resumed")),!t&&i.playState==="paused"&&(i.play(),Vt.setAttribute("data-resumed","")),Vt.toggleAttribute("data-hover-paused",wa&&!e&&i.playState==="paused"),Vf(i)}function Xf(i){i.pointerType!=="mouse"||i.sourceCapabilities?.firesTouchEvents||(wa=i.type==="pointerenter",Wf())}function Lw(){Vt.dataset.confirmation="visible";let i=matchMedia("(prefers-reduced-motion: reduce)").matches;u_(Sa,[{transform:"scaleX(1)"},{transform:i?"scaleX(1)":"scaleX(0)"}],{duration:Bf,easing:"linear"},Pw),Wf()}function Dw(){Gf(),ni="confirmation",Vt.dataset.confirmation="entering",Cf.textContent=String(Bf/1e3),Ts(),ti.hidden=!1,Bh(0,1,Lw)}Ff.addEventListener("pointerenter",Xf);Ff.addEventListener("pointerleave",Xf);Ff.addEventListener("pointercancel",Xf);Lh.addEventListener("animationend",()=>{ni!=="completion"||!Fh()||Lh.getAnimations().some(i=>i.pending||i.playState==="running")||(Vt.removeAttribute("data-completed"),ni="status",Ts(),Bh(0,1,o_))});ti.addEventListener("click",()=>{if(ti.hidden)return;let i=ti.getAttribute("aria-pressed")==="true";ti.setAttribute("aria-pressed",String(!i)),wa=!1,Wf()});function Ts(){let i=F("gesture-hint"),e=mr==="auto",t=Nh.hasInput(),n=e?Nh.getInput()==="touch":mr==="touch";i.textContent=C0(n,Ai),i.dataset.gestureInput=n?"touch":"pointer",i.dataset.gestureSource=e?t?"last":"primary":"manual",i.dataset.gestureMode=mr,Wo.disabled=!e||!t,Cw.hidden=!e;let s=_("Mode manual. Pilih Otomatis untuk mereset.","Manual mode. Choose Automatic to reset.");if(e){let o=n?_("Sentuh","Touch"):"Mouse",l=_("Input aktif · ","Active input · ")+o,c=t?_("Input terakhir","Last input"):_("Input utama perangkat","Primary device input");U0.textContent!==l&&(U0.textContent=l),F0.textContent!==c&&(F0.textContent=c),s=t?_("Ikuti input terakhir atau input utama perangkat.","Follow the last input or the device’s primary input."):_("Belum ada riwayat input.","No input history yet.")}let r=_("Petunjuk kembali mengikuti input utama perangkat.","Camera hints now follow the device’s primary input.");if(O0.textContent!==s&&(O0.textContent=s),k0.textContent!==r&&(k0.textContent=r),ni==="outgoing"||ni==="completion")return;let a=ni==="confirmation"?r:s;Rf.textContent!==a&&(Rf.textContent=a)}var Nh=I0(window,Ew,(i,e,t)=>{Ms.open&&mr==="auto"&&t!=="reset"&&As(),Ts()},ba);function qf(){Ih.value=mr;let i=Dh?"":_("Pilihan berlaku untuk sesi ini. Browser tidak dapat menyimpannya.","The choice applies to this session. The browser could not save it.");Pf.textContent!==i&&(Pf.textContent=i)}function p_(){F("gesture-settings-title").textContent=_("Petunjuk kamera","Camera hints"),F("gesture-mode-label").textContent=_("Mode petunjuk kamera","Camera hint mode"),F("gesture-mode-auto").textContent=_("Otomatis","Automatic"),F("gesture-mode-touch").textContent=_("Sentuh","Touch"),F("gesture-mode-mouse").textContent=_("Mouse","Mouse"),Wo.textContent=_("Reset input terakhir","Reset last input"),ti.setAttribute("aria-label",_("Jeda hitung mundur konfirmasi","Pause confirmation countdown")),e_.textContent=_("Dijeda · Ketuk untuk lanjut","Paused · Tap to resume"),t_.textContent=_("Dijeda · Geser kursor keluar untuk lanjut","Paused · Move the cursor away to resume"),n_.textContent=_("Dilanjutkan","Resumed"),Lh.textContent=_("Selesai","Done"),qf()}function m_(i){i!==mr&&As(),mr=i,Ts(),qf()}Ih.addEventListener("change",()=>{let i=s_(Ih.value);Dh=ba!==null;try{ba?.setItem(Uf,i)}catch{Dh=!1}m_(i)});window.addEventListener("storage",i=>{!ba||i.storageArea!==ba||i.key!==Uf&&i.key!==null||(Dh=!0,m_(r_()))});function Nw(){let i=Number(getComputedStyle(Vt).opacity);return ni==="completion"&&(i*=Number(getComputedStyle(Lh).opacity),Vt.dataset.completed="outgoing"),Vt.hasAttribute("data-confirmation")&&Iw(),zf(),Hf(),Vt.removeAttribute("data-resumed"),ni="outgoing",i}Wo.addEventListener("click",()=>{if(!l_()||Wo.disabled)return;c_()&&xr();let i=Vt.dataset.confirmation==="entering",t=i||ni==="outgoing"?null:Nw();if(wa=!1,i&&ti.setAttribute("aria-pressed","false"),!Nh.reset()){As(),Ts(),Pf.textContent=_("Petunjuk direset untuk sesi ini. Browser tidak dapat menghapus input tersimpan.","Hints reset for this session. The browser could not clear the saved input.");return}qf(),ga===null&&h_(),t!==null&&Bh(t,0,Dw)});async function Ow(){if(!mt)return;let{item:i,mode:e}=mt,t=await gr(()=>e==="move"?oe.move(i.id,i):oe.build(i.kind,i),_("Tata letak farm tersimpan.","Farm layout saved."));t?.ok&&(yr(),et(t.id||i.id))}function kw(){let i=oe.state,e=i.tick%24,t={rainy:_("Hujan","Rain"),cloudy:_("Berawan","Cloudy"),hot:_("Panas","Hot"),sunny:_("Cerah","Clear")};F("farm-time").textContent=_("Hari ","Day ")+(1+Math.floor(i.tick/24))+" · "+String(e).padStart(2,"0")+":00",F("farm-weather").textContent=t[i.weather],F("farm-water").textContent=De(i.water,1)+" L",F("farm-cash").textContent=De(i.coins);let n=i.plots.some(o=>$t(o.crop)),s=i.plots.some(o=>o.crop&&!$t(o.crop)&&o.lastWaterTick<o.crop.plantedTick&&o.soilWaterMm<35),r=Ns(i)>=50&&!i.house?.level,a=!i.seeds[wi];F("objective").textContent=r?_("Bangun rumah","Build home"):i.inventory.some(o=>o.quality>0)?_("Buka keranjang","Open basket"):n?_("Panen","Harvest"):s?_("Siram","Water"):i.plots.some(o=>o.crop)?_("Cek panen","Check harvest"):a?_("Pilih benih","Choose seeds"):_("Mulai tanam","Start planting");for(let[o,l]of Object.entries({"quick-garden":_("Kebun","Garden"),"quick-animals":_("Ternak","Animals"),"quick-market":_("Pasar","Market"),"quick-build":_("Bangun","Build"),"quick-home":_("Rumah","Home"),"quick-map":_("Peta","Map"),"quick-all":_("Seluruh kebun","Whole farm"),"quick-focus":_("Fokus","Focus"),"quick-back":_("Kembali","Back")}))F(o).textContent=l;F("quick-village").textContent=_("Desa","Village"),F("open-album").textContent=_("Foto","Photo"),F("open-album").setAttribute("aria-label",_("Foto & album","Photo & album")),F("help-choice").setAttribute("aria-label",_("Tutup","Close"))}F("objective").onclick=()=>{let i=oe.state;if(Ns(i)>=50&&!i.house?.level)et("house");else if(i.inventory.some(e=>e.quality>0))Ri=!1,et("market");else{let e=i.plots.filter(n=>$t(n.crop)),t=i.plots.filter(n=>n.crop);e.length?Gt=e.map(n=>n.id):t.length&&(Gt=t.map(n=>n.id)),et("garden")}};F("dock-garden").onclick=()=>et("garden");F("dock-animals").onclick=J0;F("dock-market").onclick=()=>et("market");F("dock-build").onclick=Of;F("dock-home").onclick=()=>et("house");F("quick-all").onclick=()=>{et("overview"),Ei(!1)};F("quick-focus").onclick=()=>et(jt==="overview"||jt==="garden"?"bed."+Gt[0]:jt);F("quick-back").onclick=()=>{mt&&yr(),xa(ze?.back()||"overview")};F("quick-map").onclick=pw;var _a=F("sheet-grip"),Yf=0;_a.onpointerdown=i=>{Yf=i.clientY,_a.setPointerCapture(i.pointerId)};_a.onpointerup=i=>{if(!_a.hasPointerCapture(i.pointerId))return;let e=i.clientY-Yf;e>88?qo():Math.abs(e)>18&&(Ho.dataset.tall=String(e<0)),_a.releasePointerCapture(i.pointerId)};_a.onclick=i=>{(!i.detail||Math.abs(i.clientY-Yf)<8)&&(Ho.dataset.tall=String(Ho.dataset.tall!=="true"))};document.addEventListener("keydown",i=>{if(!(i.key!=="Escape"||document.querySelector("dialog[open]")||i.defaultPrevented)){if(ze?.photographing){Ch();return}mt?yr():ii.open?ii.open=!1:jt.startsWith("inside:")?et(jt.slice(7)):qo()}});function g_(){ya.panel(F("audio-mix"),_),document.documentElement.lang=Ai,document.getElementById("farm-home")?.setAttribute("href",Ai==="id"?"/id/":"/");let i={"toolbar-title":["Kontrol","Controls"],"toolbar-day-label":["HARI","DAY"],"toolbar-coins-label":["KOIN","COINS"],"toolbar-expand-label":["Buka","Show"],"toolbar-collapse-label":["Tutup","Hide"],edition:["FARM TROPIS INDONESIA","AN INDONESIAN TROPICAL FARM"],"view-subtitle":["Tumbuh dengan caramu sendiri.","Grow in your own way."],"day-label":["HARI","DAY"],"coin-label":["KOIN","COINS"],"level-label":["LEVEL","LEVEL"],"beds-label":["PETAK AKTIF","ACTIVE BEDS"],"nav-overview":["Farm","Farm"],"nav-garden":["Kebun","Garden"],"nav-coop":["Ayam","Hens"],"nav-goat":["Kambing","Goats"],"nav-cow":["Sapi","Cows"],"nav-fish":["Ikan","Fish"],"nav-market":["Pasar","Market"],"nav-build":["Tata lahan","Arrange"],"camera-reset-label":["Reset kamera","Reset camera"],"camera-undo-label":["Undo reset","Undo reset"],"camera-redo-label":["Redo reset","Redo reset"],"clock-label":["WAKTU FARM","FARM TIME"],advance:["+6 jam","+6 hours"],"advance-day":["+24 jam","+24 hours"],"build-title":["Tata farm sesukamu","Make this farm your own"],"build-help":["Pilih bangunan, atur posisi, lalu konfirmasi. Memindahkan fasilitas milikmu gratis.","Choose a building, set its position, then confirm. Moving your existing facilities is free."],"placement-label":["ATUR POSISI","SET POSITION"],"placement-help":["Ketuk tanah atau ubah koordinat. Belum ada perubahan sampai dikonfirmasi.","Tap the ground or edit coordinates. Changes apply only after confirmation."],"placement-cancel":["Batal","Cancel"],"placement-confirm":["Simpan posisi","Confirm position"],"data-title":["Progres & data","Progress & data"],"data-help":["Cadangan mencakup farm, tata letak, dan arsip progres lama. Simpan salinan teks di tempat aman.","Your backup includes farm progress, layout, and legacy archives. Keep a copy of the text somewhere safe."],"save-text-label":["Salinan farm","Farm backup"],"export-data":["Tampilkan cadangan","Show backup"],"import-data":["Impor dari teks","Import from text"],"recover-data":["Pulihkan cadangan sebelumnya","Recover previous backup"],"legacy-data":["Tampilkan arsip farm lama","Show legacy farm archive"]};for(let[e,t]of Object.entries(i))F(e).textContent=_(...t);Tw(),Ts(),p_(),ws()}function __(){F("play-guide-link").textContent=_("Panduan","Guide (ID)"),Oh.textContent=_("Menu","Menu"),F("care-close").setAttribute("aria-label",_("Tutup menu farm","Close farm menu"))}__();F("language").addEventListener("change",()=>{Ai=F("language").value==="en"?"en":"id";try{localStorage.setItem("myfarmtwin.locale",Ai)}catch{}__(),g_()});F("language").value=Ai;F("quality").addEventListener("change",()=>ze?.setQuality(F("quality").value));for(let i of document.querySelectorAll(".destinations [data-view]"))i.addEventListener("click",()=>{let e=i.getAttribute("data-view")||"overview";et(e),H0.matches&&e!=="overview"&&(ii.open=!1,Aa.focus({preventScroll:!0}))});function y_(i){let e=i==="redo-reset",t=e?ze?.redoCameraReset():ze?.undoCameraReset();return t?(xa(t),ei(e?_("Reset kamera area ini diterapkan lagi.","This area’s camera reset has been reapplied."):_("Kamera sebelum reset dipulihkan.","The camera before reset has been restored.")),!0):(ei(e?_("Redo reset belum tersedia untuk area ini.","Redo reset is unavailable for this area."):_("Undo reset belum tersedia untuk area ini.","Undo reset is unavailable for this area.")),!1)}for(let i of document.querySelectorAll("[data-camera]"))i.addEventListener("click",()=>{let e=i.getAttribute("data-camera");if(e==="in")ze?.zoom(.8);else if(e==="out")ze?.zoom(1.25);else if(e==="left")ze?.rotate(-Math.PI/8);else if(e==="right")ze?.rotate(Math.PI/8);else if(e==="pan"){let t=F("pan-tools");t.hidden=!t.hidden,i.setAttribute("aria-expanded",String(!t.hidden))}else e==="redo-reset"||e==="undo-reset"?y_(e):e==="reset"?ze&&(xa(ze.resetCamera()),ei(_("Kamera area ini kembali ke tampilan awal.","This area’s camera is back to its initial view."))):e==="back"?xa(ze?.back()||"overview"):et("overview")});for(let i of document.querySelectorAll("[data-pan]"))i.addEventListener("click",()=>{let e=i.getAttribute("data-pan");ze?.pan(e==="left"?-1:e==="right"?1:0,e==="up"?1:e==="down"?-1:0)});window.addEventListener("keydown",i=>{if(i.key==="Escape"&&mt){yr();return}if(!i.ctrlKey&&!i.metaKey)return;let e=i.composedPath().some(t=>t instanceof HTMLElement&&(t.isContentEditable||t.matches('input,textarea,select,[role="textbox"],[role="combobox"],[role="spinbutton"]')));P0(i,{blocked:e||!!mt||!!document.querySelector("dialog[open]")||document.designMode==="on",available:t=>!!(t==="undo-reset"?ze?.canUndoCameraReset():ze?.canRedoCameraReset()),run:y_})});F("build-open").addEventListener("click",Of);F("placement-cancel").addEventListener("click",yr);F("placement-confirm").addEventListener("click",()=>{Ow()});for(let i of["place-x","place-z","place-rotation"])F(i).addEventListener("input",kf);F("pause").addEventListener("click",()=>{Ti=!Ti,oe.resetClock(),ws()});F("advance").addEventListener("click",()=>{gr(()=>oe.advance(6),_("Waktu maju 6 jam farm.","Advanced 6 farm hours."),"advance:6")});F("advance-day").addEventListener("click",()=>{gr(()=>oe.advance(24),_("Waktu maju 24 jam farm.","Advanced 24 farm hours."),"advance:24")});F("data-open").addEventListener("click",()=>{Ti=!1,ws(),As(),Ts(),p_(),Ms.showModal()});Ms.addEventListener("beforetoggle",i=>{i.newState==="closed"&&As()});Ms.addEventListener("close",()=>{Ms.open||As()});function xr(){vs||!Ms.open||(As(),Ts())}document.addEventListener("visibilitychange",xr);document.addEventListener("freeze",xr);document.addEventListener("resume",xr);window.addEventListener("blur",xr);window.addEventListener("focus",xr);F("export-data").addEventListener("click",()=>{F("save-text").value=oe.exportBundle(),F("data-status").textContent=_("Cadangan siap. Salin teks secara manual untuk menyimpannya.","Backup ready. Copy this text manually to keep it.")});if(!Xo)F("legacy-data").addEventListener("click",()=>{F("save-text").value=oe.exportLegacy(),F("data-status").textContent=oe.state.provenance.native?_("Arsip sebelum migrasi. Perkembangan farm baru tetap ada di cadangan lengkap.","Archive from before migration. New farm progress is in the full backup."):_("Farm ini dimulai di versi baru; tidak mempunyai arsip lama.","This farm started in the new version and has no legacy archive.")}),F("save-text").addEventListener("input",()=>{Ah=!1,F("import-data").textContent=_("Impor dari teks","Import from text")}),F("import-data").addEventListener("click",async()=>{if(!Ah){Ah=!0,F("import-data").textContent=_("Konfirmasi ganti farm","Confirm replace farm"),F("data-status").textContent=_("Cadangan lama dipertahankan sebelum impor. Klik konfirmasi untuk mengganti farm.","Your previous backup is preserved before import. Confirm to replace this farm.");return}if(!await Rh("all"))return;let i=await gr(()=>oe.importBundle(F("save-text").value));F("data-status").textContent=i?.ok?_("Farm dipulihkan dari cadangan.","Farm restored from backup."):si(i?.error||"saveImportInvalid"),Ah=!1,F("import-data").textContent=_("Impor dari teks","Import from text"),i?.ok&&et("overview")}),F("recover-data").addEventListener("click",async()=>{if(!vf){vf=!0,F("recover-data").textContent=_("Konfirmasi pulihkan cadangan","Confirm recover backup"),F("data-status").textContent=_("Progres saat ini diarsipkan sebelum pemulihan. Klik sekali lagi untuk melanjutkan.","Current progress is archived before recovery. Click again to continue.");return}if(!await Rh("all"))return;let i=await gr(()=>oe.recoverBackup());F("data-status").textContent=i?.ok?_("Cadangan sebelumnya dipulihkan.","Previous backup recovered."):si(i?.error||"backupMissing"),i?.ok&&et("overview"),vf=!1,F("recover-data").textContent=_("Pulihkan cadangan sebelumnya","Recover previous backup")});else for(let i of["legacy-data","import-data","recover-data"])F(i).hidden=!0;F("retry").addEventListener("click",()=>location.reload());Xo||window.addEventListener("storage",i=>{Tp.some(e=>e===i.key)&&i.newValue!==i.oldValue&&(Ti=!1,zo.readOnly=!0,zo.status="saveConflict",ei(si("saveConflict")),ws())});var Uw=window.setInterval(async()=>{if(vs||!Ti||oe.readOnly||document.hidden){oe.resetClock();return}if(!(fr||Uo)){Uo=!0;try{let i=()=>oe.frame(performance.now()),e=await Sf.submit("clock",()=>Xo?i():Qh(i));if(!e)return;e.ok||(Ti=!1,ei(si(e.error))),ws()}finally{Uo=!1}}},150);document.addEventListener("visibilitychange",()=>oe.resetClock());if(If&&Ss){let i=Ss,e=ie(_("Simpan checkpoint QA","Save QA checkpoint"),()=>gr(()=>i.checkpoint(),_("Checkpoint QA tersimpan.","QA checkpoint saved.")));e.id="common-engine-checkpoint",F("advance-day").insertAdjacentElement("afterend",e)}window.addEventListener("pagehide",()=>{vs=!0,ya.dispose(),Nh.dispose(),As(),window.clearInterval(Uw),Ss?.dispose(),window.clearTimeout(Mf),ze?.dispose()},{once:!0});g_();try{ze=new Mh(F("world"),{canDeliverFood:Lf,onFoodArrival:iw,onMealProgress:sw,onCameraUndoChange:e=>F("camera-undo").toggleAttribute("disabled",!e),onCameraRedoChange:e=>F("camera-redo").toggleAttribute("disabled",!e),onSelect:e=>Uh(e),onCameraView:e=>xa(e),onPlacement:e=>{mt&&(dr("place-x").value=String(e.x),dr("place-z").value=String(e.z),kf())},onProgress:(e,t)=>{let n=F("load-progress");n.max=t,n.value=e,F("loading-detail").textContent=_("Menyiapkan kehidupan farm · ","Preparing farm life · ")+e+"/"+t}}),ze.renderer.domElement.addEventListener("webglcontextlost",e=>{e.preventDefault(),Ti=!1,F("loading").hidden=!1,F("loading-title").textContent=_("Tampilan perlu dimuat ulang","The view needs reloading"),F("loading-detail").textContent=_("Progres tersimpan. Kamu tetap bisa menampilkan cadangan.","Your progress is saved. Backup export is still available."),F("retry").hidden=!1}),await ze.load(oe.state.layout.items.map(e=>e.kind)),ze.sync(oe.state),jt!=="overview"&&(ze.select(jt),ze.focus(jt,!1));let i=ze.restoreCameraPreference();i?(xa(i),i==="garden"&&Ei(!0)):!ze.cameraInteraction&&jt==="overview"&&oe.state.revision===0&&oe.state.provenance.native===null&&!oe.readOnly&&(jt="garden",Ei(!0),ze.focus("garden",!1),ze.firstView(),Ci(!1)),F("loading").hidden=!0,F("world").setAttribute("aria-busy","false"),document.body.dataset.cozyReady="true",F("camera-reset").removeAttribute("disabled")}catch(i){F("loading-title").textContent=_("Farm belum bisa ditampilkan","The farm could not be displayed"),F("loading-detail").textContent=_("Periksa koneksi dan dukungan WebGL 2, lalu coba lagi. Kontrol dan cadangan tetap tersedia.","Check your connection and WebGL 2 support, then retry. Farm controls and backups remain available."),F("retry").hidden=!1,document.body.dataset.cozyReady="error",console.error("Farm view failed",i)}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
