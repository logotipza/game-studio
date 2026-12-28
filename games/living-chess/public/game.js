(()=>{var zh=["village","river","pass"];function Id(s,e=Math.random){let t=zh.filter(n=>n!==s);return t[Math.floor(e()*t.length)]}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ys={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Mp=0,Pu=1,Sp=2;var Iu=1,wp=2,Si=3,ei=0,vn=1,Jt=2,ji=0,Ws=1,Do=2,Lu=3,Du=4,Tp=5,ms=100,Ep=101,Ap=102,Rp=103,Cp=104,Pp=200,Ip=201,Lp=202,Dp=203,Nc=204,Uc=205,Np=206,Up=207,Fp=208,Op=209,kp=210,Bp=211,zp=212,Hp=213,Gp=214,al=0,ol=1,cl=2,qs=3,ll=4,hl=5,ul=6,fl=7,Nu=0,Vp=1,Wp=2,Yi=0,qp=1,Xp=2,jp=3,Yp=4,Kp=5,Zp=6,$p=7,_u="attached",Jp="detached",Uu=300,or=301,cr=302,dl=303,pl=304,No=306,pi=1e3,fi=1001,jr=1002,sn=1003,ml=1004;var lr=1005;var _n=1006,la=1007;var ri=1008;var ai=1009,Fu=1010,Ou=1011,ha=1012,gl=1013,Ms=1014,Gn=1015,ua=1016,bl=1017,_l=1018,fa=1020,ku=35902,Bu=1021,zu=1022,Un=1023,Yr=1026,da=1027,xl=1028,yl=1029,Hu=1030,vl=1031;var Ml=1033,Uo=33776,Fo=33777,Oo=33778,ko=33779,Sl=35840,wl=35841,Tl=35842,El=35843,Al=36196,Rl=37492,Cl=37496,Pl=37808,Il=37809,Ll=37810,Dl=37811,Nl=37812,Ul=37813,Fl=37814,Ol=37815,kl=37816,Bl=37817,zl=37818,Hl=37819,Gl=37820,Vl=37821,Bo=36492,Wl=36494,ql=36495,Gu=36283,Xl=36284,jl=36285,Yl=36286,oi=2200,Qp=2201,em=2202,Xs=2300,js=2301,Dc=2302,Gs=2400,Vs=2401,$a=2402,Kl=2500,tm=2501,Vu=0,zo=1,pa=2,nm=3200,im=3201;var Wu=0,sm=1,Ki="",pt="srgb",rn="srgb-linear",Ja="linear",vt="srgb";var Hs=7680;var xu=519,rm=512,am=513,om=514,qu=515,cm=516,lm=517,hm=518,um=519,Fc=35044,Ss=35048;var Xu="300 es",Qn=2e3,Qa=2001;var ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ld=1234567,ja=Math.PI/180,Ys=180/Math.PI;function Hn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[s&255]+cn[s>>8&255]+cn[s>>16&255]+cn[s>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function Qe(s,e,t){return Math.max(e,Math.min(t,s))}function ju(s,e){return(s%e+e)%e}function c0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function l0(s,e,t){return s!==e?(t-s)/(e-s):0}function Ya(s,e,t){return(1-t)*s+t*e}function h0(s,e,t,n){return Ya(s,e,1-Math.exp(-t*n))}function u0(s,e=1){return e-Math.abs(ju(s,e*2)-e)}function f0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function d0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function p0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function m0(s,e){return s+Math.random()*(e-s)}function g0(s){return s*(.5-Math.random())}function b0(s){s!==void 0&&(Ld=s);let e=Ld+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _0(s){return s*ja}function x0(s){return s*Ys}function y0(s){return(s&s-1)===0&&s!==0}function v0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function M0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function S0(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*u,c*f,o*l);break;case"YZY":s.set(c*f,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*f,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*d,o*l);break;case"YXY":s.set(c*d,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Jn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function yt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ci={DEG2RAD:ja,RAD2DEG:Ys,generateUUID:Hn,clamp:Qe,euclideanModulo:ju,mapLinear:c0,inverseLerp:l0,lerp:Ya,damp:h0,pingpong:u0,smoothstep:f0,smootherstep:d0,randInt:p0,randFloat:m0,randFloatSpread:g0,seededRandom:b0,degToRad:_0,radToDeg:x0,isPowerOfTwo:y0,ceilPowerOfTwo:v0,floorPowerOfTwo:M0,setQuaternionFromProperEuler:S0,normalize:yt,denormalize:Jn},xe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],g=r[a+2],b=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=b;return}if(u!==b||c!==f||l!==d||h!==g){let m=1-o,p=c*f+l*d+h*g+u*b,x=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let A=Math.sqrt(v),T=Math.atan2(A,p*x);m=Math.sin(m*T)/A,o=Math.sin(o*T)/A}let _=o*x;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+b*_,m===1-o){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-o*d,e[t+2]=l*g+h*d+o*f-c*u,e[t+3]=h*g-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),f=c(n/2),d=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hh.copy(this).projectOnVector(e),this.sub(Hh)}reflect(e){return this.sub(Hh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hh=new I,Dd=new $t,nt=class s{constructor(e,t,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],b=i[0],m=i[3],p=i[6],x=i[1],v=i[4],_=i[7],A=i[2],T=i[5],w=i[8];return r[0]=a*b+o*x+c*A,r[3]=a*m+o*v+c*T,r[6]=a*p+o*_+c*w,r[1]=l*b+h*x+u*A,r[4]=l*m+h*v+u*T,r[7]=l*p+h*_+u*w,r[2]=f*b+d*x+g*A,r[5]=f*m+d*v+g*T,r[8]=f*p+d*_+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=u*b,e[1]=(i*l-h*n)*b,e[2]=(o*n-i*a)*b,e[3]=f*b,e[4]=(h*t-i*c)*b,e[5]=(i*r-o*t)*b,e[6]=d*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Gh.makeScale(e,t)),this}rotate(e){return this.premultiply(Gh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gh=new nt;function Yu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Kr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function fm(){let s=Kr("canvas");return s.style.display="block",s}var Nd={};function Ks(s){s in Nd||(Nd[s]=!0,console.warn(s))}function dm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ud=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fd=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function w0(){let s={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(i.r=Hi(i.r),i.g=Hi(i.g),i.b=Hi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(i.r=Xr(i.r),i.g=Xr(i.g),i.b=Xr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ki?Ja:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[rn]:{primaries:e,whitePoint:n,transfer:Ja,toXYZ:Ud,fromXYZ:Fd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Ud,fromXYZ:Fd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),s}var lt=w0();function Hi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Xr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Pr,Oc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pr===void 0&&(Pr=Kr("canvas")),Pr.width=e.width,Pr.height=e.height;let i=Pr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Hi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hi(t[n]/255)*255):t[n]=Hi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},T0=0,Zr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Vh(i[a].image)):r.push(Vh(i[a]))}else r=Vh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Vh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Oc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var E0=0,Wh=new I,Vt=class s extends ti{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=fi,i=fi,r=_n,a=ri,o=Un,c=ai,l=s.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Hn(),this.name="",this.source=new Zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wh).x}get height(){return this.source.getSize(Wh).y}get depth(){return this.source.getSize(Wh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pi:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pi:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Uu;Vt.DEFAULT_ANISOTROPY=1;var dt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,_=(d+1)/2,A=(p+1)/2,T=(h+f)/4,w=(u+b)/4,E=(g+m)/4;return v>_&&v>A?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=T/n,r=w/n):_>A?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=E/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=w/r,i=E/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-b)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kc=class extends ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Vt(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Zr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends kc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},eo=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bc=class extends Vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rc.copy(n.boundingBox)),rc.applyMatrix4(e.matrixWorld),this.union(rc)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ka),ac.subVectors(this.max,ka),Ir.subVectors(e.a,ka),Lr.subVectors(e.b,ka),Dr.subVectors(e.c,ka),os.subVectors(Lr,Ir),cs.subVectors(Dr,Lr),Os.subVectors(Ir,Dr);let t=[0,-os.z,os.y,0,-cs.z,cs.y,0,-Os.z,Os.y,os.z,0,-os.x,cs.z,0,-cs.x,Os.z,0,-Os.x,-os.y,os.x,0,-cs.y,cs.x,0,-Os.y,Os.x,0];return!qh(t,Ir,Lr,Dr,ac)||(t=[1,0,0,0,1,0,0,0,1],!qh(t,Ir,Lr,Dr,ac))?!1:(oc.crossVectors(os,cs),t=[oc.x,oc.y,oc.z],qh(t,Ir,Lr,Dr,ac))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new I,new I,new I,new I,new I,new I,new I,new I],Kn=new I,rc=new xn,Ir=new I,Lr=new I,Dr=new I,os=new I,cs=new I,Os=new I,ka=new I,ac=new I,oc=new I,ks=new I;function qh(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ks.fromArray(s,r);let o=i.x*Math.abs(ks.x)+i.y*Math.abs(ks.y)+i.z*Math.abs(ks.z),c=e.dot(ks),l=t.dot(ks),h=n.dot(ks);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var A0=new xn,Ba=new I,Xh=new I,hn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):A0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ba.subVectors(e,this.center);let t=Ba.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ba,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ba.copy(e.center).add(Xh)),this.expandByPoint(Ba.copy(e.center).sub(Xh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fi=new I,jh=new I,cc=new I,ls=new I,Yh=new I,lc=new I,Kh=new I,gi=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){jh.copy(e).add(t).multiplyScalar(.5),cc.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(jh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(cc),o=ls.dot(this.direction),c=-ls.dot(cc),l=ls.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let b=1/h;u*=b,f*=b,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(jh).addScaledVector(cc,f),d}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),i=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,i,r){Yh.subVectors(t,e),lc.subVectors(n,e),Kh.crossVectors(Yh,lc);let a=this.direction.dot(Kh),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ls.subVectors(this.origin,e);let c=o*this.direction.dot(lc.crossVectors(ls,lc));if(c<0)return null;let l=o*this.direction.dot(Yh.cross(ls));if(l<0||c+l>a)return null;let h=-o*ls.dot(Kh);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class s{constructor(e,t,n,i,r,a,o,c,l,h,u,f,d,g,b,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,u,f,d,g,b,m)}set(e,t,n,i,r,a,o,c,l,h,u,f,d,g,b,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Nr.setFromMatrixColumn(e,0).length(),r=1/Nr.setFromMatrixColumn(e,1).length(),a=1/Nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-b*l,t[9]=-o*c,t[2]=b-f*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,b=l*u;t[0]=f+b*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=b+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,b=l*u;t[0]=f-b*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=b-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+b,t[1]=c*u,t[5]=b*l+f,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=b-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-b*u}else if(e.order==="XZY"){let f=a*c,d=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+b,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(R0,e,C0)}lookAt(e,t,n){let i=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),hs.crossVectors(n,In),hs.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),hs.crossVectors(n,In)),hs.normalize(),hc.crossVectors(In,hs),i[0]=hs.x,i[4]=hc.x,i[8]=In.x,i[1]=hs.y,i[5]=hc.y,i[9]=In.y,i[2]=hs.z,i[6]=hc.z,i[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],b=n[6],m=n[10],p=n[14],x=n[3],v=n[7],_=n[11],A=n[15],T=i[0],w=i[4],E=i[8],M=i[12],y=i[1],S=i[5],P=i[9],N=i[13],F=i[2],q=i[6],B=i[10],Q=i[14],k=i[3],$=i[7],ie=i[11],ge=i[15];return r[0]=a*T+o*y+c*F+l*k,r[4]=a*w+o*S+c*q+l*$,r[8]=a*E+o*P+c*B+l*ie,r[12]=a*M+o*N+c*Q+l*ge,r[1]=h*T+u*y+f*F+d*k,r[5]=h*w+u*S+f*q+d*$,r[9]=h*E+u*P+f*B+d*ie,r[13]=h*M+u*N+f*Q+d*ge,r[2]=g*T+b*y+m*F+p*k,r[6]=g*w+b*S+m*q+p*$,r[10]=g*E+b*P+m*B+p*ie,r[14]=g*M+b*N+m*Q+p*ge,r[3]=x*T+v*y+_*F+A*k,r[7]=x*w+v*S+_*q+A*$,r[11]=x*E+v*P+_*B+A*ie,r[15]=x*M+v*N+_*Q+A*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],b=e[7],m=e[11],p=e[15];return g*(+r*c*u-i*l*u-r*o*f+n*l*f+i*o*d-n*c*d)+b*(+t*c*d-t*l*f+r*a*f-i*a*d+i*l*h-r*c*h)+m*(+t*l*u-t*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-i*o*h-t*c*u+t*o*f+i*a*u-n*a*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],b=e[13],m=e[14],p=e[15],x=u*m*l-b*f*l+b*c*d-o*m*d-u*c*p+o*f*p,v=g*f*l-h*m*l-g*c*d+a*m*d+h*c*p-a*f*p,_=h*b*l-g*u*l+g*o*d-a*b*d-h*o*p+a*u*p,A=g*u*c-h*b*c-g*o*f+a*b*f+h*o*m-a*u*m,T=t*x+n*v+i*_+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return e[0]=x*w,e[1]=(b*f*r-u*m*r-b*i*d+n*m*d+u*i*p-n*f*p)*w,e[2]=(o*m*r-b*c*r+b*i*l-n*m*l-o*i*p+n*c*p)*w,e[3]=(u*c*r-o*f*r-u*i*l+n*f*l+o*i*d-n*c*d)*w,e[4]=v*w,e[5]=(h*m*r-g*f*r+g*i*d-t*m*d-h*i*p+t*f*p)*w,e[6]=(g*c*r-a*m*r-g*i*l+t*m*l+a*i*p-t*c*p)*w,e[7]=(a*f*r-h*c*r+h*i*l-t*f*l-a*i*d+t*c*d)*w,e[8]=_*w,e[9]=(g*u*r-h*b*r-g*n*d+t*b*d+h*n*p-t*u*p)*w,e[10]=(a*b*r-g*o*r+g*n*l-t*b*l-a*n*p+t*o*p)*w,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*d-t*o*d)*w,e[12]=A*w,e[13]=(h*b*i-g*u*i+g*n*f-t*b*f-h*n*m+t*u*m)*w,e[14]=(g*o*i-a*b*i-g*n*c+t*b*c+a*n*m-t*o*m)*w,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*f+t*o*f)*w,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,b=a*h,m=a*u,p=o*u,x=c*l,v=c*h,_=c*u,A=n.x,T=n.y,w=n.z;return i[0]=(1-(b+p))*A,i[1]=(d+_)*A,i[2]=(g-v)*A,i[3]=0,i[4]=(d-_)*T,i[5]=(1-(f+p))*T,i[6]=(m+x)*T,i[7]=0,i[8]=(g+v)*w,i[9]=(m-x)*w,i[10]=(1-(f+b))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Nr.set(i[0],i[1],i[2]).length(),a=Nr.set(i[4],i[5],i[6]).length(),o=Nr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Zn.copy(this);let l=1/r,h=1/a,u=1/o;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,t.setFromRotationMatrix(Zn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Qn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),g,b;if(c)g=r/(a-r),b=a*r/(a-r);else if(o===Qn)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Qa)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Qn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),g,b;if(c)g=1/(a-r),b=a/(a-r);else if(o===Qn)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===Qa)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Nr=new I,Zn=new Ke,R0=new I(0,0,0),C0=new I(1,1,1),hs=new I,hc=new I,In=new I,Od=new Ke,kd=new $t,ni=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Od.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Od,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kd.setFromEuler(this),this.setFromQuaternion(kd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},P0=0,Bd=new I,Ur=new $t,Oi=new Ke,uc=new I,za=new I,I0=new I,L0=new $t,zd=new I(1,0,0),Hd=new I(0,1,0),Gd=new I(0,0,1),Vd={type:"added"},D0={type:"removed"},Fr={type:"childadded",child:null},Zh={type:"childremoved",child:null},Et=class s extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new ni,n=new $t,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ke},normalMatrix:{value:new nt}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.premultiply(Ur),this}rotateX(e){return this.rotateOnAxis(zd,e)}rotateY(e){return this.rotateOnAxis(Hd,e)}rotateZ(e){return this.rotateOnAxis(Gd,e)}translateOnAxis(e,t){return Bd.copy(e).applyQuaternion(this.quaternion),this.position.add(Bd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zd,e)}translateY(e){return this.translateOnAxis(Hd,e)}translateZ(e){return this.translateOnAxis(Gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?uc.copy(e):uc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(za,uc,this.up):Oi.lookAt(uc,za,this.up),this.quaternion.setFromRotationMatrix(Oi),i&&(Oi.extractRotation(i.matrixWorld),Ur.setFromRotationMatrix(Oi),this.quaternion.premultiply(Ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vd),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(D0),Zh.child=e,this.dispatchEvent(Zh),Zh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vd),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,e,I0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,L0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Et.DEFAULT_UP=new I(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new I,ki=new I,$h=new I,Bi=new I,Or=new I,kr=new I,Wd=new I,Jh=new I,Qh=new I,eu=new I,tu=new dt,nu=new dt,iu=new dt,ds=class s{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),$n.subVectors(e,t),i.cross($n);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){$n.subVectors(i,t),ki.subVectors(n,t),$h.subVectors(e,t);let a=$n.dot($n),o=$n.dot(ki),c=$n.dot($h),l=ki.dot(ki),h=ki.dot($h),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(a,Bi.y),c.addScaledVector(o,Bi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return tu.setScalar(0),nu.setScalar(0),iu.setScalar(0),tu.fromBufferAttribute(e,t),nu.fromBufferAttribute(e,n),iu.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(tu,r.x),a.addScaledVector(nu,r.y),a.addScaledVector(iu,r.z),a}static isFrontFacing(e,t,n,i){return $n.subVectors(n,t),ki.subVectors(e,t),$n.cross(ki).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),$n.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Or.subVectors(i,n),kr.subVectors(r,n),Jh.subVectors(e,n);let c=Or.dot(Jh),l=kr.dot(Jh);if(c<=0&&l<=0)return t.copy(n);Qh.subVectors(e,i);let h=Or.dot(Qh),u=kr.dot(Qh);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Or,a);eu.subVectors(e,r);let d=Or.dot(eu),g=kr.dot(eu);if(g>=0&&d<=g)return t.copy(r);let b=d*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(kr,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Wd.subVectors(r,i),o=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(Wd,o);let p=1/(m+b+f);return a=b*p,o=f*p,t.copy(n).addScaledVector(Or,a).addScaledVector(kr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},fc={h:0,s:0,l:0};function su(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=ju(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=su(a,r,e+1/3),this.g=su(a,r,e),this.b=su(a,r,e-1/3)}return lt.colorSpaceToWorking(this,i),this}setStyle(e,t=pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=pm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return lt.workingToColorSpace(ln.copy(this),e),Math.round(Qe(ln.r*255,0,255))*65536+Math.round(Qe(ln.g*255,0,255))*256+Math.round(Qe(ln.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(ln.copy(this),t);let n=ln.r,i=ln.g,r=ln.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=pt){lt.workingToColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,i=ln.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(fc);let n=Ya(us.h,fc.h,t),i=Ya(us.s,fc.s,t),r=Ya(us.l,fc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new We;We.NAMES=pm;var N0=0,wn=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Hn(),this.name="",this.type="Material",this.blending=Ws,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Uc,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nc&&(n.blendSrc=this.blendSrc),this.blendDst!==Uc&&(n.blendDst=this.blendDst),this.blendEquation!==ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Mt=class extends wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new I,dc=new xe,U0=0,mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fc,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dc.fromBufferAttribute(this,t),dc.applyMatrix3(e),this.setXY(t,dc.x,dc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fc&&(e.usage=this.usage),e}};var Zs=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var to=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},F0=0,zn=new Ke,ru=new Et,Br=new I,Ln=new xn,Ha=new xn,Zt=new I,bt=class s extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yu(e)?to:Zs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return ru.lookAt(e),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ha.setFromBufferAttribute(o),this.morphTargetsRelative?(Zt.addVectors(Ln.min,Ha.min),Ln.expandByPoint(Zt),Zt.addVectors(Ln.max,Ha.max),Ln.expandByPoint(Zt)):(Ln.expandByPoint(Ha.min),Ln.expandByPoint(Ha.max))}Ln.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Zt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Zt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Zt.fromBufferAttribute(o,l),c&&(Br.fromBufferAttribute(e,l),Zt.add(Br)),i=Math.max(i,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let E=0;E<n.count;E++)o[E]=new I,c[E]=new I;let l=new I,h=new I,u=new I,f=new xe,d=new xe,g=new xe,b=new I,m=new I;function p(E,M,y){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let S=1/(d.x*g.y-g.x*d.y);isFinite(S)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(S),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(S),o[E].add(b),o[M].add(b),o[y].add(b),c[E].add(m),c[M].add(m),c[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let E=0,M=x.length;E<M;++E){let y=x[E],S=y.start,P=y.count;for(let N=S,F=S+P;N<F;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let v=new I,_=new I,A=new I,T=new I;function w(E){A.fromBufferAttribute(i,E),T.copy(A);let M=o[E];v.copy(M),v.sub(A.multiplyScalar(A.dot(M))).normalize(),_.crossVectors(T,M);let S=_.dot(c[E])<0?-1:1;a.setXYZW(E,v.x,v.y,v.z,S)}for(let E=0,M=x.length;E<M;++E){let y=x[E],S=y.start,P=y.count;for(let N=S,F=S+P;N<F;N+=3)w(e.getX(N+0)),w(e.getX(N+1)),w(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?d=c[b]*o.data.stride+o.offset:d=c[b]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new mt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qd=new Ke,Bs=new gi,pc=new hn,Xd=new I,mc=new I,gc=new I,bc=new I,au=new I,_c=new I,jd=new I,xc=new I,at=class extends Et{constructor(e=new bt,t=new Mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){_c.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(au.fromBufferAttribute(u,e),a?_c.addScaledVector(au,h):_c.addScaledVector(au.sub(t),h))}t.add(_c)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(r),Bs.copy(e.ray).recast(e.near),!(pc.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(pc,Xd)===null||Bs.origin.distanceToSquared(Xd)>(e.far-e.near)**2))&&(qd.copy(r).invert(),Bs.copy(e.ray).applyMatrix4(qd),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,A=v;_<A;_+=3){let T=o.getX(_),w=o.getX(_+1),E=o.getX(_+2);i=yc(this,p,e,n,l,h,u,T,w,E),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let x=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);i=yc(this,a,e,n,l,h,u,x,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,A=v;_<A;_+=3){let T=_,w=_+1,E=_+2;i=yc(this,p,e,n,l,h,u,T,w,E),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),b=Math.min(c.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let x=m,v=m+1,_=m+2;i=yc(this,a,e,n,l,h,u,x,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function O0(s,e,t,n,i,r,a,o){let c;if(e.side===vn?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===ei,o),c===null)return null;xc.copy(o),xc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(xc);return l<t.near||l>t.far?null:{distance:l,point:xc.clone(),object:s}}function yc(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,mc),s.getVertexPosition(c,gc),s.getVertexPosition(l,bc);let h=O0(s,e,t,n,mc,gc,bc,jd);if(h){let u=new I;ds.getBarycoord(jd,mc,gc,bc,u),i&&(h.uv=ds.getInterpolatedAttribute(i,o,c,l,u,new xe)),r&&(h.uv1=ds.getInterpolatedAttribute(r,o,c,l,u,new xe)),a&&(h.normal=ds.getInterpolatedAttribute(a,o,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new I,materialIndex:0};ds.getNormal(mc,gc,bc,f.normal),h.face=f,h.barycoord=u}return h}var bi=class s extends bt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function g(b,m,p,x,v,_,A,T,w,E,M){let y=_/w,S=A/E,P=_/2,N=A/2,F=T/2,q=w+1,B=E+1,Q=0,k=0,$=new I;for(let ie=0;ie<B;ie++){let ge=ie*S-N;for(let Be=0;Be<q;Be++){let be=Be*y-P;$[b]=be*x,$[m]=ge*v,$[p]=F,l.push($.x,$.y,$.z),$[b]=0,$[m]=0,$[p]=T>0?1:-1,h.push($.x,$.y,$.z),u.push(Be/w),u.push(1-ie/E),Q+=1}}for(let ie=0;ie<E;ie++)for(let ge=0;ge<w;ge++){let Be=f+ge+q*ie,be=f+ge+q*(ie+1),_e=f+(ge+1)+q*(ie+1),W=f+(ge+1)+q*ie;c.push(Be,be,W),c.push(be,_e,W),k+=6}o.addGroup(d,k,M),d+=k,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function un(s){let e={};for(let t=0;t<s.length;t++){let n=hr(s[t]);for(let i in n)e[i]=n[i]}return e}function k0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ku(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var mm={clone:hr,merge:un},B0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B0,this.fragmentShader=z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=k0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},no=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fs=new I,Yd=new xe,Kd=new xe,Ut=class extends no{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ja*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,Yd,Kd),t.subVectors(Kd,Yd)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ja*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zr=-90,Hr=1,zc=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ut(zr,Hr,e,t);i.layers=this.layers,this.add(i);let r=new Ut(zr,Hr,e,t);r.layers=this.layers,this.add(r);let a=new Ut(zr,Hr,e,t);a.layers=this.layers,this.add(a);let o=new Ut(zr,Hr,e,t);o.layers=this.layers,this.add(o);let c=new Ut(zr,Hr,e,t);c.layers=this.layers,this.add(c);let l=new Ut(zr,Hr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},io=class extends Vt{constructor(e=[],t=or,n,i,r,a,o,c,l,h){super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hc=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new io(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new bi(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:ji});r.uniforms.tEquirect.value=t;let a=new at(i,r),o=t.minFilter;return t.minFilter===ri&&(t.minFilter=_n),new zc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Rt=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},H0={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(H0)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var $s=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fc,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new I,ea=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Zd=new I,$d=new dt,Jd=new dt,G0=new I,Qd=new Ke,vc=new I,ou=new hn,ep=new Ke,cu=new gi,so=class extends at{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_u,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vc),this.boundingBox.expandByPoint(vc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vc),this.boundingSphere.expandByPoint(vc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ou.copy(this.boundingSphere),ou.applyMatrix4(i),e.ray.intersectsSphere(ou)!==!1&&(ep.copy(i).invert(),cu.copy(e.ray).applyMatrix4(ep),!(this.boundingBox!==null&&cu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,cu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_u?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;$d.fromBufferAttribute(i.attributes.skinIndex,e),Jd.fromBufferAttribute(i.attributes.skinWeight,e),Zd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Jd.getComponent(r);if(a!==0){let o=$d.getComponent(r);Qd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(G0.copy(Zd).applyMatrix4(Qd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ta=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},ro=class extends Vt{constructor(e=null,t=1,n=1,i,r,a,o,c,l=sn,h=sn,u,f){super(null,a,o,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tp=new Ke,V0=new Ke,ao=class s{constructor(e=[],t=[]){this.uuid=Hn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:V0;tp.multiplyMatrices(o,t[r]),tp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ro(t,e,e,Un,Gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ta),this.bones.push(a),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},gs=class extends mt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gr=new Ke,np=new Ke,Mc=[],ip=new xn,W0=new Ke,Ga=new at,Va=new hn,Js=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,W0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gr),ip.copy(e.boundingBox).applyMatrix4(Gr),this.boundingBox.union(ip)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gr),Va.copy(e.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(Va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ga.geometry=this.geometry,Ga.material=this.material,Ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Va.copy(this.boundingSphere),Va.applyMatrix4(n),e.ray.intersectsSphere(Va)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Gr),np.multiplyMatrices(n,Gr),Ga.matrixWorld=np,Ga.raycast(e,Mc);for(let a=0,o=Mc.length;a<o;a++){let c=Mc[a];c.instanceId=r,c.object=this,t.push(c)}Mc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ro(new Float32Array(i*this.count),i,this.count,xl,Gn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lu=new I,q0=new I,X0=new nt,Sn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=lu.subVectors(n,t).cross(q0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(lu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||X0.getNormalMatrix(e),i=this.coplanarPoint(lu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zs=new hn,j0=new xe(.5,.5),Sc=new I,bs=class{constructor(e=new Sn,t=new Sn,n=new Sn,i=new Sn,r=new Sn,a=new Sn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],b=r[9],m=r[10],p=r[11],x=r[12],v=r[13],_=r[14],A=r[15];if(i[0].setComponents(l-a,d-h,p-g,A-x).normalize(),i[1].setComponents(l+a,d+h,p+g,A+x).normalize(),i[2].setComponents(l+o,d+u,p+b,A+v).normalize(),i[3].setComponents(l-o,d-u,p-b,A-v).normalize(),n)i[4].setComponents(c,f,m,_).normalize(),i[5].setComponents(l-c,d-f,p-m,A-_).normalize();else if(i[4].setComponents(l-c,d-f,p-m,A-_).normalize(),t===Qn)i[5].setComponents(l+c,d+f,p+m,A+_).normalize();else if(t===Qa)i[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){zs.center.set(0,0,0);let t=j0.distanceTo(e.center);return zs.radius=.7071067811865476+t,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Sc.x=i.normal.x>0?e.max.x:e.min.x,Sc.y=i.normal.y>0?e.max.y:e.min.y,Sc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var na=class extends wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gc=new I,Vc=new I,sp=new Ke,Wa=new gi,wc=new hn,hu=new I,rp=new I,Qs=class extends Et{constructor(e=new bt,t=new na){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Gc.fromBufferAttribute(t,i-1),Vc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Gc.distanceTo(Vc);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wc.copy(n.boundingSphere),wc.applyMatrix4(i),wc.radius+=r,e.ray.intersectsSphere(wc)===!1)return;sp.copy(i).invert(),Wa.copy(e.ray).applyMatrix4(sp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=d,m=g-1;b<m;b+=l){let p=h.getX(b),x=h.getX(b+1),v=Tc(this,e,Wa,c,p,x,b);v&&t.push(v)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(d),p=Tc(this,e,Wa,c,b,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let b=d,m=g-1;b<m;b+=l){let p=Tc(this,e,Wa,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=Tc(this,e,Wa,c,g-1,d,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Tc(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Gc.fromBufferAttribute(o,i),Vc.fromBufferAttribute(o,r),t.distanceSqToSegment(Gc,Vc,hu,rp)>n)return;hu.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(hu);if(!(l<e.near||l>e.far))return{distance:l,point:rp.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var ap=new I,op=new I,oo=class extends Qs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)ap.fromBufferAttribute(t,i),op.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ap.distanceTo(op);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},co=class extends Qs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},_s=class extends wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cp=new Ke,yu=new gi,Ec=new hn,Ac=new I,er=class extends Et{constructor(e=new bt,t=new _s){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ec.copy(n.boundingSphere),Ec.applyMatrix4(i),Ec.radius+=r,e.ray.intersectsSphere(Ec)===!1)return;cp.copy(i).invert(),yu.copy(e.ray).applyMatrix4(cp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,b=d;g<b;g++){let m=l.getX(g);Ac.fromBufferAttribute(u,m),lp(Ac,m,c,i,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,b=d;g<b;g++)Ac.fromBufferAttribute(u,g),lp(Ac,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lp(s,e,t,n,i,r,a){let o=yu.distanceSqToPoint(s);if(o<t){let c=new I;yu.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var yn=class extends Vt{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},lo=class extends Vt{constructor(e,t,n=Ms,i,r,a,o=sn,c=sn,l,h=Yr,u=1){if(h!==Yr&&h!==da)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var ho=class s extends bt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new I,h=new xe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},_i=class s extends bt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,b=[],m=n/2,p=0;x(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function x(){let _=new I,A=new I,T=0,w=(t-e)/n;for(let E=0;E<=r;E++){let M=[],y=E/r,S=y*(t-e)+e;for(let P=0;P<=i;P++){let N=P/i,F=N*c+o,q=Math.sin(F),B=Math.cos(F);A.x=S*q,A.y=-y*n+m,A.z=S*B,u.push(A.x,A.y,A.z),_.set(q,w,B).normalize(),f.push(_.x,_.y,_.z),d.push(N,1-y),M.push(g++)}b.push(M)}for(let E=0;E<i;E++)for(let M=0;M<r;M++){let y=b[M][E],S=b[M+1][E],P=b[M+1][E+1],N=b[M][E+1];(e>0||M!==0)&&(h.push(y,S,N),T+=3),(t>0||M!==r-1)&&(h.push(S,P,N),T+=3)}l.addGroup(p,T,0),p+=T}function v(_){let A=g,T=new xe,w=new I,E=0,M=_===!0?e:t,y=_===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;let S=g;for(let P=0;P<=i;P++){let F=P/i*c+o,q=Math.cos(F),B=Math.sin(F);w.x=M*B,w.y=m*y,w.z=M*q,u.push(w.x,w.y,w.z),f.push(0,y,0),T.x=q*.5+.5,T.y=B*.5*y+.5,d.push(T.x,T.y),g++}for(let P=0;P<i;P++){let N=A+P,F=S+P;_===!0?h.push(F,F+1,N):h.push(F+1,F,N),E+=3}l.addGroup(p,E,_===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},uo=class s extends _i{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fo=class s extends bt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let v=new I,_=new I,A=new I;for(let T=0;T<t.length;T+=3)d(t[T+0],v),d(t[T+1],_),d(t[T+2],A),c(v,_,A,x)}function c(x,v,_,A){let T=A+1,w=[];for(let E=0;E<=T;E++){w[E]=[];let M=x.clone().lerp(_,E/T),y=v.clone().lerp(_,E/T),S=T-E;for(let P=0;P<=S;P++)P===0&&E===T?w[E][P]=M:w[E][P]=M.clone().lerp(y,P/S)}for(let E=0;E<T;E++)for(let M=0;M<2*(T-E)-1;M++){let y=Math.floor(M/2);M%2===0?(f(w[E][y+1]),f(w[E+1][y]),f(w[E][y])):(f(w[E][y+1]),f(w[E+1][y+1]),f(w[E+1][y]))}}function l(x){let v=new I;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(x),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let x=new I;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let _=m(x)/2/Math.PI+.5,A=p(x)/Math.PI+.5;a.push(_,1-A)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){let v=a[x+0],_=a[x+2],A=a[x+4],T=Math.max(v,_,A),w=Math.min(v,_,A);T>.9&&w<.1&&(v<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,v){let _=x*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let x=new I,v=new I,_=new I,A=new I,T=new xe,w=new xe,E=new xe;for(let M=0,y=0;M<r.length;M+=9,y+=6){x.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),T.set(a[y+0],a[y+1]),w.set(a[y+2],a[y+3]),E.set(a[y+4],a[y+5]),A.copy(x).add(v).add(_).divideScalar(3);let S=m(A);b(T,y+0,x,S),b(w,y+2,v,S),b(E,y+4,_,S)}}function b(x,v,_,A){A<0&&x.x===1&&(a[v]=x.x-1),_.x===0&&_.z===0&&(a[v]=A/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new xe:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,i=[],r=[],a=[],o=new I,c=new Ke;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Qe(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Qe(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ia=class extends Dn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new xe){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wc=class extends ia{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zu(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Rc=new I,uu=new Zu,fu=new Zu,du=new Zu,qc=class extends Dn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(Rc.subVectors(i[0],i[1]).add(i[0]),l=Rc);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Rc.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Rc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),b=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),uu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,b,m),fu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,b,m),du.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(uu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),fu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),du.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(uu.calc(c),fu.calc(c),du.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hp(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function Y0(s,e){let t=1-s;return t*t*e}function K0(s,e){return 2*(1-s)*s*e}function Z0(s,e){return s*s*e}function Ka(s,e,t,n){return Y0(s,e)+K0(s,t)+Z0(s,n)}function $0(s,e){let t=1-s;return t*t*t*e}function J0(s,e){let t=1-s;return 3*t*t*s*e}function Q0(s,e){return 3*(1-s)*s*s*e}function eb(s,e){return s*s*s*e}function Za(s,e,t,n,i){return $0(s,e)+J0(s,t)+Q0(s,n)+eb(s,i)}var po=class extends Dn{constructor(e=new xe,t=new xe,n=new xe,i=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new xe){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Za(e,i.x,r.x,a.x,o.x),Za(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xc=class extends Dn{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Za(e,i.x,r.x,a.x,o.x),Za(e,i.y,r.y,a.y,o.y),Za(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mo=class extends Dn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jc=class extends Dn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends Dn{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Ka(e,i.x,r.x,a.x),Ka(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yc=class extends Dn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Ka(e,i.x,r.x,a.x),Ka(e,i.y,r.y,a.y),Ka(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(hp(o,c.x,l.x,h.x,u.x),hp(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new xe().fromArray(i))}return this}},up=Object.freeze({__proto__:null,ArcCurve:Wc,CatmullRomCurve3:qc,CubicBezierCurve:po,CubicBezierCurve3:Xc,EllipseCurve:ia,LineCurve:mo,LineCurve3:jc,QuadraticBezierCurve:go,QuadraticBezierCurve3:Yc,SplineCurve:bo}),Kc=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new up[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new up[i.type]().fromJSON(i))}return this}},tr=class extends Kc{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new mo(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new go(this.currentPoint.clone(),new xe(e,t),new xe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new po(this.currentPoint.clone(),new xe(e,t),new xe(n,i),new xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new bo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){let l=new ia(e,t,n,i,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},sa=class extends tr{constructor(e){super(e),this.uuid=Hn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new tr().fromJSON(i))}return this}};function tb(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=gm(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=ab(s,e,r,t)),s.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){let d=s[f],g=s[f+1];d<o&&(o=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return _o(r,a,t,o,c,l,0),a}function gm(s,e,t,n,i){let r;if(i===bb(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=fp(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=fp(a/n|0,s[a],s[a+1],r);return r&&ra(r,r.next)&&(yo(r),r=r.next),r}function nr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(ra(t,t.next)||Lt(t.prev,t,t.next)===0)){if(yo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function _o(s,e,t,n,i,r,a){if(!s)return;!a&&r&&ub(s,n,i,r);let o=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?ib(s,n,i,r):nb(s)){e.push(c.i,s.i,l.i),yo(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=sb(nr(s),e),_o(s,e,t,n,i,r,2)):a===2&&rb(s,e,t,n,i,r):_o(nr(s),e,t,n,i,r,1);break}}}function nb(s){let e=s.prev,t=s,n=s.next;if(Lt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,r,a),u=Math.min(o,c,l),f=Math.max(i,r,a),d=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Xa(i,o,r,c,a,l,g.x,g.y)&&Lt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ib(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Lt(i,r,a)>=0)return!1;let o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,c,l),g=Math.min(h,u,f),b=Math.max(o,c,l),m=Math.max(h,u,f),p=vu(d,g,e,t,n),x=vu(b,m,e,t,n),v=s.prevZ,_=s.nextZ;for(;v&&v.z>=p&&_&&_.z<=x;){if(v.x>=d&&v.x<=b&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Xa(o,h,c,u,l,f,v.x,v.y)&&Lt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=b&&_.y>=g&&_.y<=m&&_!==i&&_!==a&&Xa(o,h,c,u,l,f,_.x,_.y)&&Lt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=b&&v.y>=g&&v.y<=m&&v!==i&&v!==a&&Xa(o,h,c,u,l,f,v.x,v.y)&&Lt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=x;){if(_.x>=d&&_.x<=b&&_.y>=g&&_.y<=m&&_!==i&&_!==a&&Xa(o,h,c,u,l,f,_.x,_.y)&&Lt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function sb(s,e){let t=s;do{let n=t.prev,i=t.next.next;!ra(n,i)&&_m(n,t,t.next,i)&&xo(n,i)&&xo(i,n)&&(e.push(n.i,t.i,i.i),yo(t),yo(t.next),t=s=i),t=t.next}while(t!==s);return nr(t)}function rb(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&pb(a,o)){let c=xm(a,o);a=nr(a,a.next),c=nr(c,c.next),_o(a,e,t,n,i,r,0),_o(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function ab(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,l=gm(s,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(db(l))}i.sort(ob);for(let r=0;r<i.length;r++)t=cb(i[r],t);return t}function ob(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function cb(s,e){let t=lb(s,e);if(!t)return e;let n=xm(t,s);return nr(n,n.next),nr(t,t.next)}function lb(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(ra(s,t))return t;do{if(ra(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&bm(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);xo(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&hb(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function hb(s,e){return Lt(s.prev,s,e.prev)<0&&Lt(e.next,s,s.next)<0}function ub(s,e,t,n){let i=s;do i.z===0&&(i.z=vu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,fb(i)}function fb(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function vu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function db(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function bm(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Xa(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&bm(s,e,t,n,i,r,a,o)}function pb(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!mb(s,e)&&(xo(s,e)&&xo(e,s)&&gb(s,e)&&(Lt(s.prev,s,e.prev)||Lt(s,e.prev,e))||ra(s,e)&&Lt(s.prev,s,s.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ra(s,e){return s.x===e.x&&s.y===e.y}function _m(s,e,t,n){let i=Pc(Lt(s,e,t)),r=Pc(Lt(s,e,n)),a=Pc(Lt(t,n,s)),o=Pc(Lt(t,n,e));return!!(i!==r&&a!==o||i===0&&Cc(s,t,e)||r===0&&Cc(s,n,e)||a===0&&Cc(t,s,n)||o===0&&Cc(t,e,n))}function Cc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Pc(s){return s>0?1:s<0?-1:0}function mb(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&_m(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function xo(s,e){return Lt(s.prev,s,s.next)<0?Lt(s,e,s.next)>=0&&Lt(s,s.prev,e)>=0:Lt(s,e,s.prev)<0||Lt(s,s.next,e)<0}function gb(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function xm(s,e){let t=Mu(s.i,s.x,s.y),n=Mu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function fp(s,e,t,n){let i=Mu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function yo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Mu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bb(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Su=class{static triangulate(e,t,n=2){return tb(e,t,n)}},ps=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];dp(e),pp(n,e);let a=e.length;t.forEach(dp);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,pp(n,t[c]);let o=Su.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function dp(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function pp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var vo=class s extends fo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var si=class s extends fo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Nn=class s extends bt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,f=t/c,d=[],g=[],b=[],m=[];for(let p=0;p<h;p++){let x=p*f-a;for(let v=0;v<l;v++){let _=v*u-r;g.push(_,-x,0),b.push(0,0,1),m.push(v/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let v=x+l*p,_=x+l*(p+1),A=x+1+l*(p+1),T=x+1+l*p;d.push(v,_,T),d.push(_,A,T)}this.setIndex(d),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(b,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},aa=class s extends bt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],h=[],u=e,f=(t-e)/i,d=new I,g=new xe;for(let b=0;b<=i;b++){for(let m=0;m<=n;m++){let p=r+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let b=0;b<i;b++){let m=b*(n+1);for(let p=0;p<n;p++){let x=p+m,v=x,_=x+n+1,A=x+n+2,T=x+1;o.push(v,_,T),o.push(_,A,T)}}this.setIndex(o),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Mo=class s extends bt{constructor(e=new sa([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new ut(i,3)),this.setAttribute("normal",new ut(r,3)),this.setAttribute("uv",new ut(a,2));function l(h){let u=i.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;ps.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let x=g[m];ps.isClockWise(x)===!0&&(g[m]=x.reverse())}let b=ps.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let x=g[m];d=d.concat(x)}for(let m=0,p=d.length;m<p;m++){let x=d[m];i.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,p=b.length;m<p;m++){let x=b[m],v=x[0]+u,_=x[1]+u,A=x[2]+u;n.push(v,_,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return _b(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function _b(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Tn=class extends wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wu,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},En=class extends Tn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Zc=class extends wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$c=class extends wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ic(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function xb(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function yb(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function mp(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function ym(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Gi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jc=class extends Gi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gs,endingEnd:Gs}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vs:r=e,o=2*t-n;break;case $a:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Vs:a=e,c=2*n-t;break;case $a:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),b=g*g,m=b*g,p=-f*m+2*f*b-f*g,x=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*b+.5*g,_=d*m-d*b;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+x*a[l+A]+v*a[c+A]+_*a[u+A];return r}},So=class extends Gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Qc=class extends Gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},An=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ic(t,this.TimeBufferType),this.values=Ic(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ic(e.times,Array),values:Ic(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case js:t=this.InterpolantFactoryMethodLinear;break;case Dc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return js;case this.InterpolantFactoryMethodSmooth:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&xb(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Dc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let b=t[u+g];if(b!==t[f+g]||b!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=js;var Vi=class extends An{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Xs;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends An{constructor(e,t,n,i){super(e,t,n,i)}};wo.prototype.ValueTypeName="color";var xi=class extends An{constructor(e,t,n,i){super(e,t,n,i)}};xi.prototype.ValueTypeName="number";var el=class extends Gi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)$t.slerpFlat(r,0,a,l-o,a,l,c);return r}},yi=class extends An{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}};yi.prototype.ValueTypeName="quaternion";yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends An{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Xs;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends An{constructor(e,t,n,i){super(e,t,n,i)}};vi.prototype.ValueTypeName="vector";var ir=class{constructor(e="",t=-1,n=[],i=Kl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Hn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Mb(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(An.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=yb(c);c=mp(c,1,h),l=mp(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new xi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,b){if(d.length!==0){let m=[],p=[];ym(d,m,p,g),m.length!==0&&b.push(new u(f,m,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let b=0;b<f[g].morphTargets.length;b++)d[f[g].morphTargets[b]]=-1;for(let b in d){let m=[],p=[];for(let x=0;x!==f[g].morphTargets.length;++x){let v=f[g];m.push(v.time),p.push(v.morphTarget===b?1:0)}i.push(new xi(".morphTargetInfluence["+b+"]",m,p))}c=d.length*a}else{let d=".bones["+t[u].name+"]";n(vi,d+".position",f,"pos",i),n(yi,d+".quaternion",f,"rot",i),n(vi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function vb(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xi;case"vector":case"vector2":case"vector3":case"vector4":return vi;case"color":return wo;case"quaternion":return yi;case"bool":case"boolean":return Vi;case"string":return Wi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Mb(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=vb(s.type);if(s.times===void 0){let t=[],n=[];ym(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var di={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},tl=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},vm=new tl,Mi=class{constructor(e){this.manager=e!==void 0?e:vm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var zi={},wu=class extends Error{constructor(e,t){super(e),this.response=t}},oa=class extends Mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=di.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(zi[e]!==void 0){zi[e].push({onLoad:t,onProgress:n,onError:i});return}zi[e]=[],zi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=zi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,b=0,m=new ReadableStream({start(p){x();function x(){u.read().then(({done:v,value:_})=>{if(v)p.close();else{b+=_.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let T=0,w=h.length;T<w;T++){let E=h[T];E.onProgress&&E.onProgress(A)}p.enqueue(_),x()}},v=>{p.error(v)})}}});return new Response(m)}else throw new wu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{di.add(`file:${e}`,l);let h=zi[e];delete zi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=zi[e];if(h===void 0)throw this.manager.itemError(e),l;delete zi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Vr=new WeakMap,nl=class extends Mi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=di.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Vr.get(a);u===void 0&&(u=[],Vr.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Kr("img");function c(){h(),t&&t(this);let u=Vr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Vr.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),di.remove(`image:${e}`);let f=Vr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}Vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),di.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var To=class extends Mi{constructor(e){super(e)}load(e,t,n,i){let r=new Vt,a=new nl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},sr=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},rr=class extends sr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},pu=new Ke,gp=new I,bp=new I,Eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;gp.setFromMatrixPosition(e.matrixWorld),t.position.copy(gp),bp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bp),t.updateMatrixWorld(),pu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tu=class extends Eo{constructor(){super(new Ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ys*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ao=class extends sr{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Tu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},_p=new Ke,qa=new I,mu=new I,Eu=class extends Eo{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),qa.setFromMatrixPosition(e.matrixWorld),n.position.copy(qa),mu.copy(n.position),mu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(mu),n.updateMatrixWorld(),i.makeTranslation(-qa.x,-qa.y,-qa.z),_p.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_p,n.coordinateSystem,n.reversedDepth)}},xs=class extends sr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Eu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ar=class extends no{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Au=class extends Eo{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qi=class extends sr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Au}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var gu=new WeakMap,Ro=class extends Mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=di.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{if(gu.has(a)===!0)i&&i(gu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return di.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),gu.set(c,l),di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});di.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var il=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var sl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){$t.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;$t.multiplyQuaternionsFlat(e,a,e,t,e,n),$t.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},$u="\\[\\]\\.:\\/",Sb=new RegExp("["+$u+"]","g"),Ju="[^"+$u+"]",wb="[^"+$u.replace("\\.","")+"]",Tb=/((?:WC+[\/:])*)/.source.replace("WC",Ju),Eb=/(WCOD+)?/.source.replace("WCOD",wb),Ab=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ju),Rb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ju),Cb=new RegExp("^"+Tb+Eb+Ab+Rb+"$"),Pb=["material","materials","bones","map"],Ru=class{constructor(e,t,n){let i=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sb,"")}static parseTrackName(e){let t=Cb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Pb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Ru;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rl=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Gs,endingEnd:Gs};for(let l=0;l!==a;++l){let h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Qp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case tm:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case Kl:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===em;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===oi){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Vs,i.endingEnd=Vs):(e?i.endingStart=this.zeroSlopeAtStart?Vs:Gs:i.endingStart=$a,t?i.endingEnd=this.zeroSlopeAtEnd?Vs:Gs:i.endingEnd=$a)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},Ib=new Float32Array(1),Co=class extends ti{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let f=i[u],d=f.name,g=h[d];if(g!==void 0)++g.referenceCount,a[u]=g;else{if(g=a[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,d));continue}let b=t&&t._propertyBindings[u].binding.parsedPath;g=new sl(St.create(n,d,b),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,d),a[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new So(new Float32Array(2),new Float32Array(2),1,Ib),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?ir.findByName(i,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Kl),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new rl(this,a,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?ir.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var xp=new Ke,Po=class{constructor(e,t,n=0,i=1/0){this.ray=new gi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xp),this}intersectObject(e,t=!0,n=[]){return Cu(e,this,n,t),n.sort(yp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Cu(e[i],this,n,t);return n.sort(yp),n}};function yp(s,e){return s.distance-e.distance}function Cu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Cu(r[a],e,t,!0)}}var ca=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var vp=new I,Lc=new I,Wr=new I,qr=new I,bu=new I,Lb=new I,Db=new I,Io=class{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){vp.subVectors(e,this.start),Lc.subVectors(this.end,this.start);let n=Lc.dot(Lc),r=Lc.dot(vp)/n;return t&&(r=Qe(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=Lb,n=Db){let i=10000000000000001e-32,r,a,o=this.start,c=e.start,l=this.end,h=e.end;Wr.subVectors(l,o),qr.subVectors(h,c),bu.subVectors(o,c);let u=Wr.dot(Wr),f=qr.dot(qr),d=qr.dot(bu);if(u<=i&&f<=i)return t.copy(o),n.copy(c),t.sub(n),t.dot(t);if(u<=i)r=0,a=d/f,a=Qe(a,0,1);else{let g=Wr.dot(bu);if(f<=i)a=0,r=Qe(-g/u,0,1);else{let b=Wr.dot(qr),m=u*f-b*b;m!==0?r=Qe((b*d-g*f)/m,0,1):r=0,a=(b*r+d)/f,a<0?(a=0,r=Qe(-g/u,0,1)):a>1&&(a=1,r=Qe((b-g)/u,0,1))}}return t.copy(o).add(Wr.multiplyScalar(r)),n.copy(c).add(qr.multiplyScalar(a)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Lo=class extends ti{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Qu(s,e,t,n){let i=Nb(n);switch(t){case Bu:return s*e;case xl:return s*e/i.components*i.byteLength;case yl:return s*e/i.components*i.byteLength;case Hu:return s*e*2/i.components*i.byteLength;case vl:return s*e*2/i.components*i.byteLength;case zu:return s*e*3/i.components*i.byteLength;case Un:return s*e*4/i.components*i.byteLength;case Ml:return s*e*4/i.components*i.byteLength;case Uo:case Fo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Oo:case ko:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wl:case El:return Math.max(s,16)*Math.max(e,8)/4;case Sl:case Tl:return Math.max(s,8)*Math.max(e,8)/2;case Al:case Rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Cl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case zl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Bo:case Wl:case ql:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Gu:case Xl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case jl:case Yl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nb(s){switch(s){case ai:case Fu:return{byteLength:1,components:1};case ha:case Ou:case ua:return{byteLength:2,components:1};case bl:case _l:return{byteLength:2,components:4};case Ms:case gl:case Gn:return{byteLength:4,components:1};case ku:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qm(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Fb(s){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],b=u[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,u[f]=b)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let b=u[d];s.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Ob=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kb=`#ifdef USE_ALPHAHASH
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
#endif`,Bb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vb=`#ifdef USE_AOMAP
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
#endif`,Wb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qb=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Xb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zb=`#ifdef USE_IRIDESCENCE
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
#endif`,$b=`#ifdef USE_BUMPMAP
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
#endif`,Jb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,i_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,s_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,r_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,a_=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,o_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,c_=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,l_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d_="gl_FragColor = linearToOutputTexel( gl_FragColor );",p_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,g_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,b_=`#ifdef USE_ENVMAP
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
#endif`,__=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,y_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w_=`#ifdef USE_GRADIENTMAP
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
}`,T_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R_=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,C_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,P_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,U_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,F_=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,O_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,k_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X_=`#if defined( USE_POINTS_UV )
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
#endif`,j_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J_=`#ifdef USE_MORPHTARGETS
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
#endif`,Q_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rx=`#ifdef USE_NORMALMAP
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
#endif`,ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,xx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,vx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,Ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Px=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ox=`uniform sampler2D t2D;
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`#include <common>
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
}`,Vx=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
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
}`,Wx=`#define DISTANCE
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
}`,qx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`uniform float scale;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Zx=`#include <common>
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
}`,$x=`uniform vec3 diffuse;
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
}`,Jx=`#define LAMBERT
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
}`,Qx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ey=`#define MATCAP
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
}`,ty=`#define MATCAP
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
}`,ny=`#define NORMAL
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
}`,iy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sy=`#define PHONG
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
}`,ry=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ay=`#define STANDARD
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
}`,oy=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,cy=`#define TOON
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
}`,ly=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,hy=`uniform float size;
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
}`,uy=`uniform vec3 diffuse;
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
}`,fy=`#include <common>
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
}`,dy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,py=`uniform float rotation;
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
}`,my=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Ob,alphahash_pars_fragment:kb,alphamap_fragment:Bb,alphamap_pars_fragment:zb,alphatest_fragment:Hb,alphatest_pars_fragment:Gb,aomap_fragment:Vb,aomap_pars_fragment:Wb,batching_pars_vertex:qb,batching_vertex:Xb,begin_vertex:jb,beginnormal_vertex:Yb,bsdfs:Kb,iridescence_fragment:Zb,bumpmap_pars_fragment:$b,clipping_planes_fragment:Jb,clipping_planes_pars_fragment:Qb,clipping_planes_pars_vertex:e_,clipping_planes_vertex:t_,color_fragment:n_,color_pars_fragment:i_,color_pars_vertex:s_,color_vertex:r_,common:a_,cube_uv_reflection_fragment:o_,defaultnormal_vertex:c_,displacementmap_pars_vertex:l_,displacementmap_vertex:h_,emissivemap_fragment:u_,emissivemap_pars_fragment:f_,colorspace_fragment:d_,colorspace_pars_fragment:p_,envmap_fragment:m_,envmap_common_pars_fragment:g_,envmap_pars_fragment:b_,envmap_pars_vertex:__,envmap_physical_pars_fragment:C_,envmap_vertex:x_,fog_vertex:y_,fog_pars_vertex:v_,fog_fragment:M_,fog_pars_fragment:S_,gradientmap_pars_fragment:w_,lightmap_pars_fragment:T_,lights_lambert_fragment:E_,lights_lambert_pars_fragment:A_,lights_pars_begin:R_,lights_toon_fragment:P_,lights_toon_pars_fragment:I_,lights_phong_fragment:L_,lights_phong_pars_fragment:D_,lights_physical_fragment:N_,lights_physical_pars_fragment:U_,lights_fragment_begin:F_,lights_fragment_maps:O_,lights_fragment_end:k_,logdepthbuf_fragment:B_,logdepthbuf_pars_fragment:z_,logdepthbuf_pars_vertex:H_,logdepthbuf_vertex:G_,map_fragment:V_,map_pars_fragment:W_,map_particle_fragment:q_,map_particle_pars_fragment:X_,metalnessmap_fragment:j_,metalnessmap_pars_fragment:Y_,morphinstance_vertex:K_,morphcolor_vertex:Z_,morphnormal_vertex:$_,morphtarget_pars_vertex:J_,morphtarget_vertex:Q_,normal_fragment_begin:ex,normal_fragment_maps:tx,normal_pars_fragment:nx,normal_pars_vertex:ix,normal_vertex:sx,normalmap_pars_fragment:rx,clearcoat_normal_fragment_begin:ax,clearcoat_normal_fragment_maps:ox,clearcoat_pars_fragment:cx,iridescence_pars_fragment:lx,opaque_fragment:hx,packing:ux,premultiplied_alpha_fragment:fx,project_vertex:dx,dithering_fragment:px,dithering_pars_fragment:mx,roughnessmap_fragment:gx,roughnessmap_pars_fragment:bx,shadowmap_pars_fragment:_x,shadowmap_pars_vertex:xx,shadowmap_vertex:yx,shadowmask_pars_fragment:vx,skinbase_vertex:Mx,skinning_pars_vertex:Sx,skinning_vertex:wx,skinnormal_vertex:Tx,specularmap_fragment:Ex,specularmap_pars_fragment:Ax,tonemapping_fragment:Rx,tonemapping_pars_fragment:Cx,transmission_fragment:Px,transmission_pars_fragment:Ix,uv_pars_fragment:Lx,uv_pars_vertex:Dx,uv_vertex:Nx,worldpos_vertex:Ux,background_vert:Fx,background_frag:Ox,backgroundCube_vert:kx,backgroundCube_frag:Bx,cube_vert:zx,cube_frag:Hx,depth_vert:Gx,depth_frag:Vx,distanceRGBA_vert:Wx,distanceRGBA_frag:qx,equirect_vert:Xx,equirect_frag:jx,linedashed_vert:Yx,linedashed_frag:Kx,meshbasic_vert:Zx,meshbasic_frag:$x,meshlambert_vert:Jx,meshlambert_frag:Qx,meshmatcap_vert:ey,meshmatcap_frag:ty,meshnormal_vert:ny,meshnormal_frag:iy,meshphong_vert:sy,meshphong_frag:ry,meshphysical_vert:ay,meshphysical_frag:oy,meshtoon_vert:cy,meshtoon_frag:ly,points_vert:hy,points_frag:uy,shadow_vert:fy,shadow_frag:dy,sprite_vert:py,sprite_frag:my},Te={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},wi={basic:{uniforms:un([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:un([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new We(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:un([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:un([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:un([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new We(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:un([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:un([Te.points,Te.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:un([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:un([Te.common,Te.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:un([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:un([Te.sprite,Te.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:un([Te.common,Te.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:un([Te.lights,Te.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};wi.physical={uniforms:un([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Zl={r:0,b:0,g:0},ur=new ni,gy=new Ke;function by(s,e,t,n,i,r,a){let o=new We(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function b(v){let _=!1,A=g(v);A===null?p(o,c):A&&A.isColor&&(p(A,1),_=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,_){let A=g(_);A&&(A.isCubeTexture||A.mapping===No)?(h===void 0&&(h=new at(new bi(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:hr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ur.copy(_.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gy.makeRotationFromEuler(ur)),h.material.toneMapped=lt.getTransfer(A.colorSpace)!==vt,(u!==A||f!==A.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,d=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new at(new Nn(2,2),new ii({name:"BackgroundMaterial",uniforms:hr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=lt.getTransfer(A.colorSpace)!==vt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(Zl,Ku(s)),n.buffers.color.setClear(Zl.r,Zl.g,Zl.b,_,a)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(o,c)},render:b,addToRenderList:m,dispose:x}}function _y(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(y,S,P,N,F){let q=!1,B=u(N,P,S);r!==B&&(r=B,l(r.object)),q=d(y,N,P,F),q&&g(y,N,P,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,_(y,S,P,N),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,S,P){let N=P.wireframe===!0,F=n[y.id];F===void 0&&(F={},n[y.id]=F);let q=F[S.id];q===void 0&&(q={},F[S.id]=q);let B=q[N];return B===void 0&&(B=f(c()),q[N]=B),B}function f(y){let S=[],P=[],N=[];for(let F=0;F<t;F++)S[F]=0,P[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:P,attributeDivisors:N,object:y,attributes:{},index:null}}function d(y,S,P,N){let F=r.attributes,q=S.attributes,B=0,Q=P.getAttributes();for(let k in Q)if(Q[k].location>=0){let ie=F[k],ge=q[k];if(ge===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(ge=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(ge=y.instanceColor)),ie===void 0||ie.attribute!==ge||ge&&ie.data!==ge.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function g(y,S,P,N){let F={},q=S.attributes,B=0,Q=P.getAttributes();for(let k in Q)if(Q[k].location>=0){let ie=q[k];ie===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(ie=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(ie=y.instanceColor));let ge={};ge.attribute=ie,ie&&ie.data&&(ge.data=ie.data),F[k]=ge,B++}r.attributes=F,r.attributesNum=B,r.index=N}function b(){let y=r.newAttributes;for(let S=0,P=y.length;S<P;S++)y[S]=0}function m(y){p(y,0)}function p(y,S){let P=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;P[y]=1,N[y]===0&&(s.enableVertexAttribArray(y),N[y]=1),F[y]!==S&&(s.vertexAttribDivisor(y,S),F[y]=S)}function x(){let y=r.newAttributes,S=r.enabledAttributes;for(let P=0,N=S.length;P<N;P++)S[P]!==y[P]&&(s.disableVertexAttribArray(P),S[P]=0)}function v(y,S,P,N,F,q,B){B===!0?s.vertexAttribIPointer(y,S,P,F,q):s.vertexAttribPointer(y,S,P,N,F,q)}function _(y,S,P,N){b();let F=N.attributes,q=P.getAttributes(),B=S.defaultAttributeValues;for(let Q in q){let k=q[Q];if(k.location>=0){let $=F[Q];if($===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&($=y.instanceColor)),$!==void 0){let ie=$.normalized,ge=$.itemSize,Be=e.get($);if(Be===void 0)continue;let be=Be.buffer,_e=Be.type,W=Be.bytesPerElement,ae=_e===s.INT||_e===s.UNSIGNED_INT||$.gpuType===gl;if($.isInterleavedBufferAttribute){let se=$.data,De=se.stride,Ie=$.offset;if(se.isInstancedInterleavedBuffer){for(let He=0;He<k.locationSize;He++)p(k.location+He,se.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let He=0;He<k.locationSize;He++)m(k.location+He);s.bindBuffer(s.ARRAY_BUFFER,be);for(let He=0;He<k.locationSize;He++)v(k.location+He,ge/k.locationSize,_e,ie,De*W,(Ie+ge/k.locationSize*He)*W,ae)}else{if($.isInstancedBufferAttribute){for(let se=0;se<k.locationSize;se++)p(k.location+se,$.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let se=0;se<k.locationSize;se++)m(k.location+se);s.bindBuffer(s.ARRAY_BUFFER,be);for(let se=0;se<k.locationSize;se++)v(k.location+se,ge/k.locationSize,_e,ie,ge*W,ge/k.locationSize*se*W,ae)}}else if(B!==void 0){let ie=B[Q];if(ie!==void 0)switch(ie.length){case 2:s.vertexAttrib2fv(k.location,ie);break;case 3:s.vertexAttrib3fv(k.location,ie);break;case 4:s.vertexAttrib4fv(k.location,ie);break;default:s.vertexAttrib1fv(k.location,ie)}}}}x()}function A(){E();for(let y in n){let S=n[y];for(let P in S){let N=S[P];for(let F in N)h(N[F].object),delete N[F];delete S[P]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let S=n[y.id];for(let P in S){let N=S[P];for(let F in N)h(N[F].object),delete N[F];delete S[P]}delete n[y.id]}function w(y){for(let S in n){let P=n[S];if(P[y.id]===void 0)continue;let N=P[y.id];for(let F in N)h(N[F].object),delete N[F];delete P[y.id]}}function E(){M(),a=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:E,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function xy(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let b=0;b<u;b++)g+=h[b]*f[b];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function yy(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(w){return!(w!==Un&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let E=w===ua&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==ai&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Gn&&!E)}function c(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:A,maxSamples:T}}function vy(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Sn,o=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let x=r?0:n,v=x*4,_=p.clippingState||null;c.value=_,_=h(g,f,v,d);for(let A=0;A!==v;++A)_[A]=t[A];p.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let p=d+b*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==b;++v,_+=4)a.copy(u[v]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function My(s){let e=new WeakMap;function t(a,o){return o===dl?a.mapping=or:o===pl&&(a.mapping=cr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===dl||o===pl)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Hc(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ga=4,Mm=[.125,.215,.35,.446,.526,.582],pr=20,ef=new ar,Sm=new We,tf=null,nf=0,sf=0,rf=!1,dr=(1+Math.sqrt(5))/2,ma=1/dr,wm=[new I(-dr,ma,0),new I(dr,ma,0),new I(-ma,0,dr),new I(ma,0,dr),new I(0,dr,-ma),new I(0,dr,ma),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Sy=new I,Ql=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Sy}=r;tf=this._renderer.getRenderTarget(),nf=this._renderer.getActiveCubeFace(),sf=this._renderer.getActiveMipmapLevel(),rf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Am(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tf,nf,sf),this._renderer.xr.enabled=rf,e.scissorTest=!1,$l(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===or||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tf=this._renderer.getRenderTarget(),nf=this._renderer.getActiveCubeFace(),sf=this._renderer.getActiveMipmapLevel(),rf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:ua,format:Un,colorSpace:rn,depthBuffer:!1},i=Tm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wy(r)),this._blurMaterial=Ty(r,e,t)}return i}_compileMaterial(e){let t=new at(this._lodPlanes[0],e);this._renderer.compile(t,ef)}_sceneToCubeUV(e,t,n,i,r){let c=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Sm),u.toneMapping=Yi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let b=new Mt({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),m=new at(new bi,b),p=!1,x=e.background;x?x.isColor&&(b.color.copy(x),e.background=null,p=!0):(b.color.copy(Sm),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let A=this._cubeSize;$l(i,_*A,v>2?A:0,A,A),u.setRenderTarget(i),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===or||e.mapping===cr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Am()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Em());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new at(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;$l(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,ef)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=wm[(i-r-1)%wm.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new at(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*pr-1),b=r/g,m=isFinite(r)?1+Math.floor(h*b):pr;m>pr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pr}`);let p=[],x=0;for(let w=0;w<pr;++w){let E=w/b,M=Math.exp(-E*E/2);p.push(M),w===0?x+=M:w<m&&(x+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let _=this._sizeLods[i],A=3*_*(i>v-ga?i-v+ga:0),T=4*(this._cubeSize-_);$l(t,A,T,3*_,2*_),c.setRenderTarget(t),c.render(u,ef)}};function wy(s){let e=[],t=[],n=[],i=s,r=s-ga+1+Mm.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let c=1/o;a>s-ga?c=Mm[a-s+ga-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,b=3,m=2,p=1,x=new Float32Array(b*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){let w=T%3*2/3-1,E=T>2?0:-1,M=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];x.set(M,b*g*T),v.set(f,m*g*T);let y=[T,T,T,T,T,T];_.set(y,p*g*T)}let A=new bt;A.setAttribute("position",new mt(x,b)),A.setAttribute("uv",new mt(v,m)),A.setAttribute("faceIndex",new mt(_,p)),e.push(A),i>ga&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Tm(s,e,t){let n=new mi(s,e,t);return n.texture.mapping=No,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $l(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Ty(s,e,t){let n=new Float32Array(pr),i=new I(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:pr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Em(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Am(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function mf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ey(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===dl||c===pl,h=c===or||c===cr;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Ql(s)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Ql(s)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Ay(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ks("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Ry(s,e,t,n){let i={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,b=0;if(d!==null){let x=d.array;b=d.version;for(let v=0,_=x.length;v<_;v+=3){let A=x[v+0],T=x[v+1],w=x[v+2];f.push(A,T,T,w,w,A)}}else if(g!==void 0){let x=g.array;b=g.version;for(let v=0,_=x.length/3-1;v<_;v+=3){let A=v+0,T=v+1,w=v+2;f.push(A,T,T,w,w,A)}}else return;let m=new(Yu(f)?to:Zs)(f,1);m.version=b;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Cy(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*a),t.update(d,n,1)}function l(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*a,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,b,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*b[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Py(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Iy(s,e,t){let n=new WeakMap,i=new dt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let M=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),b===!0&&(v=3);let _=o.attributes.position.count*v,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*A*4*u),w=new eo(T,_,A,u);w.type=Gn,w.needsUpdate=!0;let E=v*4;for(let y=0;y<u;y++){let S=m[y],P=p[y],N=x[y],F=_*A*4*y;for(let q=0;q<S.count;q++){let B=q*E;d===!0&&(i.fromBufferAttribute(S,q),T[F+B+0]=i.x,T[F+B+1]=i.y,T[F+B+2]=i.z,T[F+B+3]=0),g===!0&&(i.fromBufferAttribute(P,q),T[F+B+4]=i.x,T[F+B+5]=i.y,T[F+B+6]=i.z,T[F+B+7]=0),b===!0&&(i.fromBufferAttribute(N,q),T[F+B+8]=i.x,T[F+B+9]=i.y,T[F+B+10]=i.z,T[F+B+11]=N.itemSize===4?i.w:1)}}f={count:u,texture:w,size:new xe(_,A)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<l.length;b++)d+=l[b];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Ly(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Xm=new Vt,Rm=new lo(1,1),jm=new eo,Ym=new Bc,Km=new io,Cm=[],Pm=[],Im=new Float32Array(16),Lm=new Float32Array(9),Dm=new Float32Array(4);function _a(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Cm[i];if(r===void 0&&(r=new Float32Array(i),Cm[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Wt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function qt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function nh(s,e){let t=Pm[e];t===void 0&&(t=new Int32Array(e),Pm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Dy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ny(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2fv(this.addr,e),qt(t,e)}}function Uy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;s.uniform3fv(this.addr,e),qt(t,e)}}function Fy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4fv(this.addr,e),qt(t,e)}}function Oy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;Dm.set(n),s.uniformMatrix2fv(this.addr,!1,Dm),qt(t,n)}}function ky(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;Lm.set(n),s.uniformMatrix3fv(this.addr,!1,Lm),qt(t,n)}}function By(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;Im.set(n),s.uniformMatrix4fv(this.addr,!1,Im),qt(t,n)}}function zy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Hy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2iv(this.addr,e),qt(t,e)}}function Gy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;s.uniform3iv(this.addr,e),qt(t,e)}}function Vy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4iv(this.addr,e),qt(t,e)}}function Wy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function qy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;s.uniform2uiv(this.addr,e),qt(t,e)}}function Xy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;s.uniform3uiv(this.addr,e),qt(t,e)}}function jy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;s.uniform4uiv(this.addr,e),qt(t,e)}}function Yy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Rm.compareFunction=qu,r=Rm):r=Xm,t.setTexture2D(e||r,i)}function Ky(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ym,i)}function Zy(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Km,i)}function $y(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||jm,i)}function Jy(s){switch(s){case 5126:return Dy;case 35664:return Ny;case 35665:return Uy;case 35666:return Fy;case 35674:return Oy;case 35675:return ky;case 35676:return By;case 5124:case 35670:return zy;case 35667:case 35671:return Hy;case 35668:case 35672:return Gy;case 35669:case 35673:return Vy;case 5125:return Wy;case 36294:return qy;case 36295:return Xy;case 36296:return jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return Ky;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return $y}}function Qy(s,e){s.uniform1fv(this.addr,e)}function ev(s,e){let t=_a(e,this.size,2);s.uniform2fv(this.addr,t)}function tv(s,e){let t=_a(e,this.size,3);s.uniform3fv(this.addr,t)}function nv(s,e){let t=_a(e,this.size,4);s.uniform4fv(this.addr,t)}function iv(s,e){let t=_a(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function sv(s,e){let t=_a(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function rv(s,e){let t=_a(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function av(s,e){s.uniform1iv(this.addr,e)}function ov(s,e){s.uniform2iv(this.addr,e)}function cv(s,e){s.uniform3iv(this.addr,e)}function lv(s,e){s.uniform4iv(this.addr,e)}function hv(s,e){s.uniform1uiv(this.addr,e)}function uv(s,e){s.uniform2uiv(this.addr,e)}function fv(s,e){s.uniform3uiv(this.addr,e)}function dv(s,e){s.uniform4uiv(this.addr,e)}function pv(s,e,t){let n=this.cache,i=e.length,r=nh(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Xm,r[a])}function mv(s,e,t){let n=this.cache,i=e.length,r=nh(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Ym,r[a])}function gv(s,e,t){let n=this.cache,i=e.length,r=nh(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Km,r[a])}function bv(s,e,t){let n=this.cache,i=e.length,r=nh(t,i);Wt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||jm,r[a])}function _v(s){switch(s){case 5126:return Qy;case 35664:return ev;case 35665:return tv;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return av;case 35667:case 35671:return ov;case 35668:case 35672:return cv;case 35669:case 35673:return lv;case 5125:return hv;case 36294:return uv;case 36295:return fv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return bv}}var of=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jy(t.type)}},cf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_v(t.type)}},lf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},af=/(\w+)(\])?(\[|\.)?/g;function Nm(s,e){s.seq.push(e),s.map[e.id]=e}function xv(s,e,t){let n=s.name,i=n.length;for(af.lastIndex=0;;){let r=af.exec(n),a=af.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Nm(t,l===void 0?new of(o,s,e):new cf(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new lf(o),Nm(t,u)),t=u}}}var ba=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);xv(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Um(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var yv=37297,vv=0;function Mv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Fm=new nt;function Sv(s){lt._getMatrix(Fm,lt.workingColorSpace,s);let e=`mat3( ${Fm.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(s)){case Ja:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Om(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Mv(s.getShaderSource(e),o)}else return r}function wv(s,e){let t=Sv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Tv(s,e){let t;switch(e){case qp:t="Linear";break;case Xp:t="Reinhard";break;case jp:t="Cineon";break;case Yp:t="ACESFilmic";break;case Zp:t="AgX";break;case $p:t="Neutral";break;case Kp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jl=new I;function Ev(){lt.getLuminanceCoefficients(Jl);let s=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Av(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function Rv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ho(s){return s!==""}function km(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function hf(s){return s.replace(Pv,Lv)}var Iv=new Map;function Lv(s,e){let t=it[e];if(t===void 0){let n=Iv.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return hf(t)}var Dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zm(s){return s.replace(Dv,Nv)}function Nv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Hm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Uv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Iu?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===wp?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function Fv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case or:case cr:e="ENVMAP_TYPE_CUBE";break;case No:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ov(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case cr:e="ENVMAP_MODE_REFRACTION";break}return e}function kv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Nu:e="ENVMAP_BLENDING_MULTIPLY";break;case Vp:e="ENVMAP_BLENDING_MIX";break;case Wp:e="ENVMAP_BLENDING_ADD";break}return e}function Bv(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function zv(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Uv(t),l=Fv(t),h=Ov(t),u=kv(t),f=Bv(t),d=Av(t),g=Rv(r),b=i.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ho).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ho).join(`
`),p.length>0&&(p+=`
`)):(m=[Hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),p=[Hm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?it.tonemapping_pars_fragment:"",t.toneMapping!==Yi?Tv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,wv("linearToOutputTexel",t.outputColorSpace),Ev(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ho).join(`
`)),a=hf(a),a=km(a,t),a=Bm(a,t),o=hf(o),o=km(o,t),o=Bm(o,t),a=zm(a),o=zm(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=x+m+a,_=x+p+o,A=Um(i,i.VERTEX_SHADER,v),T=Um(i,i.FRAGMENT_SHADER,_);i.attachShader(b,A),i.attachShader(b,T),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function w(S){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(b)||"",N=i.getShaderInfoLog(A)||"",F=i.getShaderInfoLog(T)||"",q=P.trim(),B=N.trim(),Q=F.trim(),k=!0,$=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,b,A,T);else{let ie=Om(i,A,"vertex"),ge=Om(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+q+`
`+ie+`
`+ge)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(B===""||Q==="")&&($=!1);$&&(S.diagnostics={runnable:k,programLog:q,vertexShader:{log:B,prefix:m},fragmentShader:{log:Q,prefix:p}})}i.deleteShader(A),i.deleteShader(T),E=new ba(i,b),M=Cv(i,b)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(b,yv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vv++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=A,this.fragmentShader=T,this}var Hv=0,uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ff(e),t.set(e,n)),n}},ff=class{constructor(e){this.id=Hv++,this.code=e,this.usedTimes=0}};function Gv(s,e,t,n,i,r,a){let o=new $r,c=new uf,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,y,S,P,N){let F=P.fog,q=N.geometry,B=M.isMeshStandardMaterial?P.environment:null,Q=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),k=Q&&Q.mapping===No?Q.image.height:null,$=g[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let ie=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ge=ie!==void 0?ie.length:0,Be=0;q.morphAttributes.position!==void 0&&(Be=1),q.morphAttributes.normal!==void 0&&(Be=2),q.morphAttributes.color!==void 0&&(Be=3);let be,_e,W,ae;if($){let ct=wi[$];be=ct.vertexShader,_e=ct.fragmentShader}else be=M.vertexShader,_e=M.fragmentShader,c.update(M),W=c.getVertexShaderID(M),ae=c.getFragmentShaderID(M);let se=s.getRenderTarget(),De=s.state.buffers.depth.getReversed(),Ie=N.isInstancedMesh===!0,He=N.isBatchedMesh===!0,_t=!!M.map,Ue=!!M.matcap,D=!!Q,Ge=!!M.aoMap,Se=!!M.lightMap,je=!!M.bumpMap,Fe=!!M.normalMap,ft=!!M.displacementMap,Ee=!!M.emissiveMap,$e=!!M.metalnessMap,xt=!!M.roughnessMap,gt=M.anisotropy>0,L=M.clearcoat>0,R=M.dispersion>0,G=M.iridescence>0,ee=M.sheen>0,ce=M.transmission>0,J=gt&&!!M.anisotropyMap,Ne=L&&!!M.clearcoatMap,ue=L&&!!M.clearcoatNormalMap,Ae=L&&!!M.clearcoatRoughnessMap,ne=G&&!!M.iridescenceMap,K=G&&!!M.iridescenceThicknessMap,re=ee&&!!M.sheenColorMap,Re=ee&&!!M.sheenRoughnessMap,Me=!!M.specularMap,me=!!M.specularColorMap,Ve=!!M.specularIntensityMap,U=ce&&!!M.transmissionMap,he=ce&&!!M.thicknessMap,de=!!M.gradientMap,Pe=!!M.alphaMap,fe=M.alphaTest>0,te=!!M.alphaHash,ye=!!M.extensions,ze=Yi;M.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(ze=s.toneMapping);let st={shaderID:$,shaderType:M.type,shaderName:M.name,vertexShader:be,fragmentShader:_e,defines:M.defines,customVertexShaderID:W,customFragmentShaderID:ae,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:He,batchingColor:He&&N._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&N.instanceColor!==null,instancingMorph:Ie&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?s.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:rn,alphaToCoverage:!!M.alphaToCoverage,map:_t,matcap:Ue,envMap:D,envMapMode:D&&Q.mapping,envMapCubeUVHeight:k,aoMap:Ge,lightMap:Se,bumpMap:je,normalMap:Fe,displacementMap:f&&ft,emissiveMap:Ee,normalMapObjectSpace:Fe&&M.normalMapType===sm,normalMapTangentSpace:Fe&&M.normalMapType===Wu,metalnessMap:$e,roughnessMap:xt,anisotropy:gt,anisotropyMap:J,clearcoat:L,clearcoatMap:Ne,clearcoatNormalMap:ue,clearcoatRoughnessMap:Ae,dispersion:R,iridescence:G,iridescenceMap:ne,iridescenceThicknessMap:K,sheen:ee,sheenColorMap:re,sheenRoughnessMap:Re,specularMap:Me,specularColorMap:me,specularIntensityMap:Ve,transmission:ce,transmissionMap:U,thicknessMap:he,gradientMap:de,opaque:M.transparent===!1&&M.blending===Ws&&M.alphaToCoverage===!1,alphaMap:Pe,alphaTest:fe,alphaHash:te,combine:M.combine,mapUv:_t&&b(M.map.channel),aoMapUv:Ge&&b(M.aoMap.channel),lightMapUv:Se&&b(M.lightMap.channel),bumpMapUv:je&&b(M.bumpMap.channel),normalMapUv:Fe&&b(M.normalMap.channel),displacementMapUv:ft&&b(M.displacementMap.channel),emissiveMapUv:Ee&&b(M.emissiveMap.channel),metalnessMapUv:$e&&b(M.metalnessMap.channel),roughnessMapUv:xt&&b(M.roughnessMap.channel),anisotropyMapUv:J&&b(M.anisotropyMap.channel),clearcoatMapUv:Ne&&b(M.clearcoatMap.channel),clearcoatNormalMapUv:ue&&b(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&b(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&b(M.iridescenceMap.channel),iridescenceThicknessMapUv:K&&b(M.iridescenceThicknessMap.channel),sheenColorMapUv:re&&b(M.sheenColorMap.channel),sheenRoughnessMapUv:Re&&b(M.sheenRoughnessMap.channel),specularMapUv:Me&&b(M.specularMap.channel),specularColorMapUv:me&&b(M.specularColorMap.channel),specularIntensityMapUv:Ve&&b(M.specularIntensityMap.channel),transmissionMapUv:U&&b(M.transmissionMap.channel),thicknessMapUv:he&&b(M.thicknessMap.channel),alphaMapUv:Pe&&b(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Fe||gt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!q.attributes.uv&&(_t||Pe),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:De,skinning:N.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Be,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&S.length>0,shadowMapType:s.shadowMap.type,toneMapping:ze,decodeVideoTexture:_t&&M.map.isVideoTexture===!0&&lt.getTransfer(M.map.colorSpace)===vt,decodeVideoTextureEmissive:Ee&&M.emissiveMap.isVideoTexture===!0&&lt.getTransfer(M.emissiveMap.colorSpace)===vt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Jt,flipSided:M.side===vn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ye&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&M.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function p(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let S in M.defines)y.push(S),y.push(M.defines[S]);return M.isRawShaderMaterial===!1&&(x(y,M),v(y,M),y.push(s.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function x(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function v(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){let y=g[M.type],S;if(y){let P=wi[y];S=mm.clone(P.uniforms)}else S=M.uniforms;return S}function A(M,y){let S;for(let P=0,N=h.length;P<N;P++){let F=h[P];if(F.cacheKey===y){S=F,++S.usedTimes;break}}return S===void 0&&(S=new zv(s,y,M,r),h.push(S)),S}function T(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function w(M){c.remove(M)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:T,releaseShaderCache:w,programs:h,dispose:E}}function Vv(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Wv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Gm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vm(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,f,d,g,b,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:b,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=b,p.group=m),e++,p}function o(u,f,d,g,b,m){let p=a(u,f,d,g,b,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,g,b,m){let p=a(u,f,d,g,b,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||Wv),n.length>1&&n.sort(f||Gm),i.length>1&&i.sort(f||Gm)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function qv(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Vm,s.set(n,[a])):i>=r.length?(a=new Vm,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Xv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new We};break;case"SpotLight":t={position:new I,direction:new I,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function jv(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Yv=0;function Kv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Zv(s){let e=new Xv,t=jv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let i=new I,r=new Ke,a=new Ke;function o(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,b=0,m=0,p=0,x=0,v=0,_=0,A=0,T=0,w=0;l.sort(Kv);for(let M=0,y=l.length;M<y;M++){let S=l[M],P=S.color,N=S.intensity,F=S.distance,q=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=P.r*N,u+=P.g*N,f+=P.b*N;else if(S.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(S.sh.coefficients[B],N);w++}else if(S.isDirectionalLight){let B=e.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let Q=S.shadow,k=t.get(S);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=S.shadow.matrix,x++}n.directional[d]=B,d++}else if(S.isSpotLight){let B=e.get(S);B.position.setFromMatrixPosition(S.matrixWorld),B.color.copy(P).multiplyScalar(N),B.distance=F,B.coneCos=Math.cos(S.angle),B.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),B.decay=S.decay,n.spot[b]=B;let Q=S.shadow;if(S.map&&(n.spotLightMap[A]=S.map,A++,Q.updateMatrices(S),S.castShadow&&T++),n.spotLightMatrix[b]=Q.matrix,S.castShadow){let k=t.get(S);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,n.spotShadow[b]=k,n.spotShadowMap[b]=q,_++}b++}else if(S.isRectAreaLight){let B=e.get(S);B.color.copy(P).multiplyScalar(N),B.halfWidth.set(S.width*.5,0,0),B.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=B,m++}else if(S.isPointLight){let B=e.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),B.distance=S.distance,B.decay=S.decay,S.castShadow){let Q=S.shadow,k=t.get(S);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,k.shadowCameraNear=Q.camera.near,k.shadowCameraFar=Q.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=S.shadow.matrix,v++}n.point[g]=B,g++}else if(S.isHemisphereLight){let B=e.get(S);B.skyColor.copy(S.color).multiplyScalar(N),B.groundColor.copy(S.groundColor).multiplyScalar(N),n.hemi[p]=B,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==b||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==x||E.numPointShadows!==v||E.numSpotShadows!==_||E.numSpotMaps!==A||E.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,E.directionalLength=d,E.pointLength=g,E.spotLength=b,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=x,E.numPointShadows=v,E.numSpotShadows=_,E.numSpotMaps=A,E.numLightProbes=w,n.version=Yv++)}function c(l,h){let u=0,f=0,d=0,g=0,b=0,m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let v=l[p];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let _=n.hemi[b];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:n}}function Wm(s){let e=new Zv(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function $v(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Wm(s),e.set(i,[o])):r>=a.length?(o=new Wm(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function eM(s,e,t){let n=new bs,i=new xe,r=new xe,a=new dt,o=new Zc({depthPacking:im}),c=new $c,l={},h=t.maxTextureSize,u={[ei]:vn,[vn]:ei,[Jt]:Jt},f=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:Jv,fragmentShader:Qv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new at(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Iu;let p=this.type;this.render=function(T,w,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=s.getRenderTarget(),y=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),P=s.state;P.setBlending(ji),P.buffers.depth.getReversed()?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let N=p!==Si&&this.type===Si,F=p===Si&&this.type!==Si;for(let q=0,B=T.length;q<B;q++){let Q=T[q],k=Q.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let $=k.getFrameExtents();if(i.multiply($),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/$.x),i.x=r.x*$.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/$.y),i.y=r.y*$.y,k.mapSize.y=r.y)),k.map===null||N===!0||F===!0){let ge=this.type!==Si?{minFilter:sn,magFilter:sn}:{};k.map!==null&&k.map.dispose(),k.map=new mi(i.x,i.y,ge),k.map.texture.name=Q.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();let ie=k.getViewportCount();for(let ge=0;ge<ie;ge++){let Be=k.getViewport(ge);a.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),P.viewport(a),k.updateMatrices(Q,ge),n=k.getFrustum(),_(w,E,k.camera,Q,this.type)}k.isPointLightShadow!==!0&&this.type===Si&&x(k,E),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,y,S)};function x(T,w){let E=e.update(b);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new mi(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(w,null,E,f,b,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(w,null,E,d,b,null)}function v(T,w,E,M){let y=null,S=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(S!==void 0)y=S;else if(y=E.isPointLight===!0?c:o,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let P=y.uuid,N=w.uuid,F=l[P];F===void 0&&(F={},l[P]=F);let q=F[N];q===void 0&&(q=y.clone(),F[N]=q,w.addEventListener("dispose",A)),y=q}if(y.visible=w.visible,y.wireframe=w.wireframe,M===Si?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:u[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let P=s.properties.get(y);P.light=E}return y}function _(T,w,E,M,y){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Si)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let N=e.update(T),F=T.material;if(Array.isArray(F)){let q=N.groups;for(let B=0,Q=q.length;B<Q;B++){let k=q[B],$=F[k.materialIndex];if($&&$.visible){let ie=v(T,$,M,y);T.onBeforeShadow(s,T,w,E,N,ie,k),s.renderBufferDirect(E,null,N,ie,T,k),T.onAfterShadow(s,T,w,E,N,ie,k)}}}else if(F.visible){let q=v(T,F,M,y);T.onBeforeShadow(s,T,w,E,N,q,null),s.renderBufferDirect(E,null,N,q,T,null),T.onAfterShadow(s,T,w,E,N,q,null)}}let P=T.children;for(let N=0,F=P.length;N<F;N++)_(P[N],w,E,M,y)}function A(T){T.target.removeEventListener("dispose",A);for(let E in l){let M=l[E],y=T.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var tM={[al]:ol,[cl]:ul,[ll]:fl,[qs]:hl,[ol]:al,[ul]:cl,[fl]:ll,[hl]:qs};function nM(s,e){function t(){let U=!1,he=new dt,de=null,Pe=new dt(0,0,0,0);return{setMask:function(fe){de!==fe&&!U&&(s.colorMask(fe,fe,fe,fe),de=fe)},setLocked:function(fe){U=fe},setClear:function(fe,te,ye,ze,st){st===!0&&(fe*=ze,te*=ze,ye*=ze),he.set(fe,te,ye,ze),Pe.equals(he)===!1&&(s.clearColor(fe,te,ye,ze),Pe.copy(he))},reset:function(){U=!1,de=null,Pe.set(-1,0,0,0)}}}function n(){let U=!1,he=!1,de=null,Pe=null,fe=null;return{setReversed:function(te){if(he!==te){let ye=e.get("EXT_clip_control");te?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),he=te;let ze=fe;fe=null,this.setClear(ze)}},getReversed:function(){return he},setTest:function(te){te?se(s.DEPTH_TEST):De(s.DEPTH_TEST)},setMask:function(te){de!==te&&!U&&(s.depthMask(te),de=te)},setFunc:function(te){if(he&&(te=tM[te]),Pe!==te){switch(te){case al:s.depthFunc(s.NEVER);break;case ol:s.depthFunc(s.ALWAYS);break;case cl:s.depthFunc(s.LESS);break;case qs:s.depthFunc(s.LEQUAL);break;case ll:s.depthFunc(s.EQUAL);break;case hl:s.depthFunc(s.GEQUAL);break;case ul:s.depthFunc(s.GREATER);break;case fl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Pe=te}},setLocked:function(te){U=te},setClear:function(te){fe!==te&&(he&&(te=1-te),s.clearDepth(te),fe=te)},reset:function(){U=!1,de=null,Pe=null,fe=null,he=!1}}}function i(){let U=!1,he=null,de=null,Pe=null,fe=null,te=null,ye=null,ze=null,st=null;return{setTest:function(ct){U||(ct?se(s.STENCIL_TEST):De(s.STENCIL_TEST))},setMask:function(ct){he!==ct&&!U&&(s.stencilMask(ct),he=ct)},setFunc:function(ct,j,Bt){(de!==ct||Pe!==j||fe!==Bt)&&(s.stencilFunc(ct,j,Bt),de=ct,Pe=j,fe=Bt)},setOp:function(ct,j,Bt){(te!==ct||ye!==j||ze!==Bt)&&(s.stencilOp(ct,j,Bt),te=ct,ye=j,ze=Bt)},setLocked:function(ct){U=ct},setClear:function(ct){st!==ct&&(s.clearStencil(ct),st=ct)},reset:function(){U=!1,he=null,de=null,Pe=null,fe=null,te=null,ye=null,ze=null,st=null}}}let r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,b=!1,m=null,p=null,x=null,v=null,_=null,A=null,T=null,w=new We(0,0,0),E=0,M=!1,y=null,S=null,P=null,N=null,F=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Q=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=Q>=1):k.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=Q>=2);let $=null,ie={},ge=s.getParameter(s.SCISSOR_BOX),Be=s.getParameter(s.VIEWPORT),be=new dt().fromArray(ge),_e=new dt().fromArray(Be);function W(U,he,de,Pe){let fe=new Uint8Array(4),te=s.createTexture();s.bindTexture(U,te),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ye=0;ye<de;ye++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(he,0,s.RGBA,1,1,Pe,0,s.RGBA,s.UNSIGNED_BYTE,fe):s.texImage2D(he+ye,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,fe);return te}let ae={};ae[s.TEXTURE_2D]=W(s.TEXTURE_2D,s.TEXTURE_2D,1),ae[s.TEXTURE_CUBE_MAP]=W(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[s.TEXTURE_2D_ARRAY]=W(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ae[s.TEXTURE_3D]=W(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(s.DEPTH_TEST),a.setFunc(qs),je(!1),Fe(Pu),se(s.CULL_FACE),Ge(ji);function se(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function De(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Ie(U,he){return u[U]!==he?(s.bindFramebuffer(U,he),u[U]=he,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=he),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=he),!0):!1}function He(U,he){let de=d,Pe=!1;if(U){de=f.get(he),de===void 0&&(de=[],f.set(he,de));let fe=U.textures;if(de.length!==fe.length||de[0]!==s.COLOR_ATTACHMENT0){for(let te=0,ye=fe.length;te<ye;te++)de[te]=s.COLOR_ATTACHMENT0+te;de.length=fe.length,Pe=!0}}else de[0]!==s.BACK&&(de[0]=s.BACK,Pe=!0);Pe&&s.drawBuffers(de)}function _t(U){return g!==U?(s.useProgram(U),g=U,!0):!1}let Ue={[ms]:s.FUNC_ADD,[Ep]:s.FUNC_SUBTRACT,[Ap]:s.FUNC_REVERSE_SUBTRACT};Ue[Rp]=s.MIN,Ue[Cp]=s.MAX;let D={[Pp]:s.ZERO,[Ip]:s.ONE,[Lp]:s.SRC_COLOR,[Nc]:s.SRC_ALPHA,[kp]:s.SRC_ALPHA_SATURATE,[Fp]:s.DST_COLOR,[Np]:s.DST_ALPHA,[Dp]:s.ONE_MINUS_SRC_COLOR,[Uc]:s.ONE_MINUS_SRC_ALPHA,[Op]:s.ONE_MINUS_DST_COLOR,[Up]:s.ONE_MINUS_DST_ALPHA,[Bp]:s.CONSTANT_COLOR,[zp]:s.ONE_MINUS_CONSTANT_COLOR,[Hp]:s.CONSTANT_ALPHA,[Gp]:s.ONE_MINUS_CONSTANT_ALPHA};function Ge(U,he,de,Pe,fe,te,ye,ze,st,ct){if(U===ji){b===!0&&(De(s.BLEND),b=!1);return}if(b===!1&&(se(s.BLEND),b=!0),U!==Tp){if(U!==m||ct!==M){if((p!==ms||_!==ms)&&(s.blendEquation(s.FUNC_ADD),p=ms,_=ms),ct)switch(U){case Ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Do:s.blendFunc(s.ONE,s.ONE);break;case Lu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Du:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Do:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Lu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Du:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,v=null,A=null,T=null,w.set(0,0,0),E=0,m=U,M=ct}return}fe=fe||he,te=te||de,ye=ye||Pe,(he!==p||fe!==_)&&(s.blendEquationSeparate(Ue[he],Ue[fe]),p=he,_=fe),(de!==x||Pe!==v||te!==A||ye!==T)&&(s.blendFuncSeparate(D[de],D[Pe],D[te],D[ye]),x=de,v=Pe,A=te,T=ye),(ze.equals(w)===!1||st!==E)&&(s.blendColor(ze.r,ze.g,ze.b,st),w.copy(ze),E=st),m=U,M=!1}function Se(U,he){U.side===Jt?De(s.CULL_FACE):se(s.CULL_FACE);let de=U.side===vn;he&&(de=!de),je(de),U.blending===Ws&&U.transparent===!1?Ge(ji):Ge(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Pe=U.stencilWrite;o.setTest(Pe),Pe&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ee(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?se(s.SAMPLE_ALPHA_TO_COVERAGE):De(s.SAMPLE_ALPHA_TO_COVERAGE)}function je(U){y!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),y=U)}function Fe(U){U!==Mp?(se(s.CULL_FACE),U!==S&&(U===Pu?s.cullFace(s.BACK):U===Sp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):De(s.CULL_FACE),S=U}function ft(U){U!==P&&(B&&s.lineWidth(U),P=U)}function Ee(U,he,de){U?(se(s.POLYGON_OFFSET_FILL),(N!==he||F!==de)&&(s.polygonOffset(he,de),N=he,F=de)):De(s.POLYGON_OFFSET_FILL)}function $e(U){U?se(s.SCISSOR_TEST):De(s.SCISSOR_TEST)}function xt(U){U===void 0&&(U=s.TEXTURE0+q-1),$!==U&&(s.activeTexture(U),$=U)}function gt(U,he,de){de===void 0&&($===null?de=s.TEXTURE0+q-1:de=$);let Pe=ie[de];Pe===void 0&&(Pe={type:void 0,texture:void 0},ie[de]=Pe),(Pe.type!==U||Pe.texture!==he)&&($!==de&&(s.activeTexture(de),$=de),s.bindTexture(U,he||ae[U]),Pe.type=U,Pe.texture=he)}function L(){let U=ie[$];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function R(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(U){be.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),be.copy(U))}function Re(U){_e.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),_e.copy(U))}function Me(U,he){let de=l.get(he);de===void 0&&(de=new WeakMap,l.set(he,de));let Pe=de.get(U);Pe===void 0&&(Pe=s.getUniformBlockIndex(he,U.name),de.set(U,Pe))}function me(U,he){let Pe=l.get(he).get(U);c.get(he)!==Pe&&(s.uniformBlockBinding(he,Pe,U.__bindingPointIndex),c.set(he,Pe))}function Ve(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},$=null,ie={},u={},f=new WeakMap,d=[],g=null,b=!1,m=null,p=null,x=null,v=null,_=null,A=null,T=null,w=new We(0,0,0),E=0,M=!1,y=null,S=null,P=null,N=null,F=null,be.set(0,0,s.canvas.width,s.canvas.height),_e.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:De,bindFramebuffer:Ie,drawBuffers:He,useProgram:_t,setBlending:Ge,setMaterial:Se,setFlipSided:je,setCullFace:Fe,setLineWidth:ft,setPolygonOffset:Ee,setScissorTest:$e,activeTexture:xt,bindTexture:gt,unbindTexture:L,compressedTexImage2D:R,compressedTexImage3D:G,texImage2D:ne,texImage3D:K,updateUBOMapping:Me,uniformBlockBinding:me,texStorage2D:ue,texStorage3D:Ae,texSubImage2D:ee,texSubImage3D:ce,compressedTexSubImage2D:J,compressedTexSubImage3D:Ne,scissor:re,viewport:Re,reset:Ve}}function iM(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,R){return d?new OffscreenCanvas(L,R):Kr("canvas")}function b(L,R,G){let ee=1,ce=gt(L);if((ce.width>G||ce.height>G)&&(ee=G/Math.max(ce.width,ce.height)),ee<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let J=Math.floor(ee*ce.width),Ne=Math.floor(ee*ce.height);u===void 0&&(u=g(J,Ne));let ue=R?g(J,Ne):u;return ue.width=J,ue.height=Ne,ue.getContext("2d").drawImage(L,0,0,J,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+J+"x"+Ne+")."),ue}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){s.generateMipmap(L)}function x(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(L,R,G,ee,ce=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let J=R;if(R===s.RED&&(G===s.FLOAT&&(J=s.R32F),G===s.HALF_FLOAT&&(J=s.R16F),G===s.UNSIGNED_BYTE&&(J=s.R8)),R===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.R8UI),G===s.UNSIGNED_SHORT&&(J=s.R16UI),G===s.UNSIGNED_INT&&(J=s.R32UI),G===s.BYTE&&(J=s.R8I),G===s.SHORT&&(J=s.R16I),G===s.INT&&(J=s.R32I)),R===s.RG&&(G===s.FLOAT&&(J=s.RG32F),G===s.HALF_FLOAT&&(J=s.RG16F),G===s.UNSIGNED_BYTE&&(J=s.RG8)),R===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RG8UI),G===s.UNSIGNED_SHORT&&(J=s.RG16UI),G===s.UNSIGNED_INT&&(J=s.RG32UI),G===s.BYTE&&(J=s.RG8I),G===s.SHORT&&(J=s.RG16I),G===s.INT&&(J=s.RG32I)),R===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGB8UI),G===s.UNSIGNED_SHORT&&(J=s.RGB16UI),G===s.UNSIGNED_INT&&(J=s.RGB32UI),G===s.BYTE&&(J=s.RGB8I),G===s.SHORT&&(J=s.RGB16I),G===s.INT&&(J=s.RGB32I)),R===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),G===s.UNSIGNED_INT&&(J=s.RGBA32UI),G===s.BYTE&&(J=s.RGBA8I),G===s.SHORT&&(J=s.RGBA16I),G===s.INT&&(J=s.RGBA32I)),R===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),R===s.RGBA){let Ne=ce?Ja:lt.getTransfer(ee);G===s.FLOAT&&(J=s.RGBA32F),G===s.HALF_FLOAT&&(J=s.RGBA16F),G===s.UNSIGNED_BYTE&&(J=Ne===vt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(L,R){let G;return L?R===null||R===Ms||R===fa?G=s.DEPTH24_STENCIL8:R===Gn?G=s.DEPTH32F_STENCIL8:R===ha&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ms||R===fa?G=s.DEPTH_COMPONENT24:R===Gn?G=s.DEPTH_COMPONENT32F:R===ha&&(G=s.DEPTH_COMPONENT16),G}function A(L,R){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==sn&&L.minFilter!==_n?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function T(L){let R=L.target;R.removeEventListener("dispose",T),E(R),R.isVideoTexture&&h.delete(R)}function w(L){let R=L.target;R.removeEventListener("dispose",w),y(R)}function E(L){let R=n.get(L);if(R.__webglInit===void 0)return;let G=L.source,ee=f.get(G);if(ee){let ce=ee[R.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&M(L),Object.keys(ee).length===0&&f.delete(G)}n.remove(L)}function M(L){let R=n.get(L);s.deleteTexture(R.__webglTexture);let G=L.source,ee=f.get(G);delete ee[R.__cacheKey],a.memory.textures--}function y(L){let R=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(R.__webglFramebuffer[ee]))for(let ce=0;ce<R.__webglFramebuffer[ee].length;ce++)s.deleteFramebuffer(R.__webglFramebuffer[ee][ce]);else s.deleteFramebuffer(R.__webglFramebuffer[ee]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[ee])}else{if(Array.isArray(R.__webglFramebuffer))for(let ee=0;ee<R.__webglFramebuffer.length;ee++)s.deleteFramebuffer(R.__webglFramebuffer[ee]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ee=0;ee<R.__webglColorRenderbuffer.length;ee++)R.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[ee]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let G=L.textures;for(let ee=0,ce=G.length;ee<ce;ee++){let J=n.get(G[ee]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(G[ee])}n.remove(L)}let S=0;function P(){S=0}function N(){let L=S;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),S+=1,L}function F(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function q(L,R){let G=n.get(L);if(L.isVideoTexture&&$e(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&G.__version!==L.version){let ee=L.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(G,L,R);return}}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+R)}function B(L,R){let G=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){ae(G,L,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+R)}function Q(L,R){let G=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){ae(G,L,R);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+R)}function k(L,R){let G=n.get(L);if(L.version>0&&G.__version!==L.version){se(G,L,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+R)}let $={[pi]:s.REPEAT,[fi]:s.CLAMP_TO_EDGE,[jr]:s.MIRRORED_REPEAT},ie={[sn]:s.NEAREST,[ml]:s.NEAREST_MIPMAP_NEAREST,[lr]:s.NEAREST_MIPMAP_LINEAR,[_n]:s.LINEAR,[la]:s.LINEAR_MIPMAP_NEAREST,[ri]:s.LINEAR_MIPMAP_LINEAR},ge={[rm]:s.NEVER,[um]:s.ALWAYS,[am]:s.LESS,[qu]:s.LEQUAL,[om]:s.EQUAL,[hm]:s.GEQUAL,[cm]:s.GREATER,[lm]:s.NOTEQUAL};function Be(L,R){if(R.type===Gn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===_n||R.magFilter===la||R.magFilter===lr||R.magFilter===ri||R.minFilter===_n||R.minFilter===la||R.minFilter===lr||R.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,$[R.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,$[R.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,$[R.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,ie[R.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,ie[R.minFilter]),R.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,ge[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===sn||R.minFilter!==lr&&R.minFilter!==ri||R.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function be(L,R){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",T));let ee=R.source,ce=f.get(ee);ce===void 0&&(ce={},f.set(ee,ce));let J=F(R);if(J!==L.__cacheKey){ce[J]===void 0&&(ce[J]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ce[J].usedTimes++;let Ne=ce[L.__cacheKey];Ne!==void 0&&(ce[L.__cacheKey].usedTimes--,Ne.usedTimes===0&&M(R)),L.__cacheKey=J,L.__webglTexture=ce[J].texture}return G}function _e(L,R,G){return Math.floor(Math.floor(L/G)/R)}function W(L,R,G,ee){let J=L.updateRanges;if(J.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,G,ee,R.data);else{J.sort((K,re)=>K.start-re.start);let Ne=0;for(let K=1;K<J.length;K++){let re=J[Ne],Re=J[K],Me=re.start+re.count,me=_e(Re.start,R.width,4),Ve=_e(re.start,R.width,4);Re.start<=Me+1&&me===Ve&&_e(Re.start+Re.count-1,R.width,4)===me?re.count=Math.max(re.count,Re.start+Re.count-re.start):(++Ne,J[Ne]=Re)}J.length=Ne+1;let ue=s.getParameter(s.UNPACK_ROW_LENGTH),Ae=s.getParameter(s.UNPACK_SKIP_PIXELS),ne=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let K=0,re=J.length;K<re;K++){let Re=J[K],Me=Math.floor(Re.start/4),me=Math.ceil(Re.count/4),Ve=Me%R.width,U=Math.floor(Me/R.width),he=me,de=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ve),s.pixelStorei(s.UNPACK_SKIP_ROWS,U),t.texSubImage2D(s.TEXTURE_2D,0,Ve,U,he,de,G,ee,R.data)}L.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ue),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ae),s.pixelStorei(s.UNPACK_SKIP_ROWS,ne)}}function ae(L,R,G){let ee=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ee=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ee=s.TEXTURE_3D);let ce=be(L,R),J=R.source;t.bindTexture(ee,L.__webglTexture,s.TEXTURE0+G);let Ne=n.get(J);if(J.version!==Ne.__version||ce===!0){t.activeTexture(s.TEXTURE0+G);let ue=lt.getPrimaries(lt.workingColorSpace),Ae=R.colorSpace===Ki?null:lt.getPrimaries(R.colorSpace),ne=R.colorSpace===Ki||ue===Ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let K=b(R.image,!1,i.maxTextureSize);K=xt(R,K);let re=r.convert(R.format,R.colorSpace),Re=r.convert(R.type),Me=v(R.internalFormat,re,Re,R.colorSpace,R.isVideoTexture);Be(ee,R);let me,Ve=R.mipmaps,U=R.isVideoTexture!==!0,he=Ne.__version===void 0||ce===!0,de=J.dataReady,Pe=A(R,K);if(R.isDepthTexture)Me=_(R.format===da,R.type),he&&(U?t.texStorage2D(s.TEXTURE_2D,1,Me,K.width,K.height):t.texImage2D(s.TEXTURE_2D,0,Me,K.width,K.height,0,re,Re,null));else if(R.isDataTexture)if(Ve.length>0){U&&he&&t.texStorage2D(s.TEXTURE_2D,Pe,Me,Ve[0].width,Ve[0].height);for(let fe=0,te=Ve.length;fe<te;fe++)me=Ve[fe],U?de&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,me.width,me.height,re,Re,me.data):t.texImage2D(s.TEXTURE_2D,fe,Me,me.width,me.height,0,re,Re,me.data);R.generateMipmaps=!1}else U?(he&&t.texStorage2D(s.TEXTURE_2D,Pe,Me,K.width,K.height),de&&W(R,K,re,Re)):t.texImage2D(s.TEXTURE_2D,0,Me,K.width,K.height,0,re,Re,K.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){U&&he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,Me,Ve[0].width,Ve[0].height,K.depth);for(let fe=0,te=Ve.length;fe<te;fe++)if(me=Ve[fe],R.format!==Un)if(re!==null)if(U){if(de)if(R.layerUpdates.size>0){let ye=Qu(me.width,me.height,R.format,R.type);for(let ze of R.layerUpdates){let st=me.data.subarray(ze*ye/me.data.BYTES_PER_ELEMENT,(ze+1)*ye/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,ze,me.width,me.height,1,re,st)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,me.width,me.height,K.depth,re,me.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,fe,Me,me.width,me.height,K.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?de&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,me.width,me.height,K.depth,re,Re,me.data):t.texImage3D(s.TEXTURE_2D_ARRAY,fe,Me,me.width,me.height,K.depth,0,re,Re,me.data)}else{U&&he&&t.texStorage2D(s.TEXTURE_2D,Pe,Me,Ve[0].width,Ve[0].height);for(let fe=0,te=Ve.length;fe<te;fe++)me=Ve[fe],R.format!==Un?re!==null?U?de&&t.compressedTexSubImage2D(s.TEXTURE_2D,fe,0,0,me.width,me.height,re,me.data):t.compressedTexImage2D(s.TEXTURE_2D,fe,Me,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?de&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,me.width,me.height,re,Re,me.data):t.texImage2D(s.TEXTURE_2D,fe,Me,me.width,me.height,0,re,Re,me.data)}else if(R.isDataArrayTexture)if(U){if(he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,Me,K.width,K.height,K.depth),de)if(R.layerUpdates.size>0){let fe=Qu(K.width,K.height,R.format,R.type);for(let te of R.layerUpdates){let ye=K.data.subarray(te*fe/K.data.BYTES_PER_ELEMENT,(te+1)*fe/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,K.width,K.height,1,re,Re,ye)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,re,Re,K.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Me,K.width,K.height,K.depth,0,re,Re,K.data);else if(R.isData3DTexture)U?(he&&t.texStorage3D(s.TEXTURE_3D,Pe,Me,K.width,K.height,K.depth),de&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,re,Re,K.data)):t.texImage3D(s.TEXTURE_3D,0,Me,K.width,K.height,K.depth,0,re,Re,K.data);else if(R.isFramebufferTexture){if(he)if(U)t.texStorage2D(s.TEXTURE_2D,Pe,Me,K.width,K.height);else{let fe=K.width,te=K.height;for(let ye=0;ye<Pe;ye++)t.texImage2D(s.TEXTURE_2D,ye,Me,fe,te,0,re,Re,null),fe>>=1,te>>=1}}else if(Ve.length>0){if(U&&he){let fe=gt(Ve[0]);t.texStorage2D(s.TEXTURE_2D,Pe,Me,fe.width,fe.height)}for(let fe=0,te=Ve.length;fe<te;fe++)me=Ve[fe],U?de&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,re,Re,me):t.texImage2D(s.TEXTURE_2D,fe,Me,re,Re,me);R.generateMipmaps=!1}else if(U){if(he){let fe=gt(K);t.texStorage2D(s.TEXTURE_2D,Pe,Me,fe.width,fe.height)}de&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,re,Re,K)}else t.texImage2D(s.TEXTURE_2D,0,Me,re,Re,K);m(R)&&p(ee),Ne.__version=J.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function se(L,R,G){if(R.image.length!==6)return;let ee=be(L,R),ce=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+G);let J=n.get(ce);if(ce.version!==J.__version||ee===!0){t.activeTexture(s.TEXTURE0+G);let Ne=lt.getPrimaries(lt.workingColorSpace),ue=R.colorSpace===Ki?null:lt.getPrimaries(R.colorSpace),Ae=R.colorSpace===Ki||Ne===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ne=R.isCompressedTexture||R.image[0].isCompressedTexture,K=R.image[0]&&R.image[0].isDataTexture,re=[];for(let te=0;te<6;te++)!ne&&!K?re[te]=b(R.image[te],!0,i.maxCubemapSize):re[te]=K?R.image[te].image:R.image[te],re[te]=xt(R,re[te]);let Re=re[0],Me=r.convert(R.format,R.colorSpace),me=r.convert(R.type),Ve=v(R.internalFormat,Me,me,R.colorSpace),U=R.isVideoTexture!==!0,he=J.__version===void 0||ee===!0,de=ce.dataReady,Pe=A(R,Re);Be(s.TEXTURE_CUBE_MAP,R);let fe;if(ne){U&&he&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,Ve,Re.width,Re.height);for(let te=0;te<6;te++){fe=re[te].mipmaps;for(let ye=0;ye<fe.length;ye++){let ze=fe[ye];R.format!==Un?Me!==null?U?de&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,0,0,ze.width,ze.height,Me,ze.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,Ve,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,0,0,ze.width,ze.height,Me,me,ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,Ve,ze.width,ze.height,0,Me,me,ze.data)}}}else{if(fe=R.mipmaps,U&&he){fe.length>0&&Pe++;let te=gt(re[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,Ve,te.width,te.height)}for(let te=0;te<6;te++)if(K){U?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,re[te].width,re[te].height,Me,me,re[te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ve,re[te].width,re[te].height,0,Me,me,re[te].data);for(let ye=0;ye<fe.length;ye++){let st=fe[ye].image[te].image;U?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,0,0,st.width,st.height,Me,me,st.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,Ve,st.width,st.height,0,Me,me,st.data)}}else{U?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Me,me,re[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Ve,Me,me,re[te]);for(let ye=0;ye<fe.length;ye++){let ze=fe[ye];U?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,0,0,Me,me,ze.image[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,Ve,Me,me,ze.image[te])}}}m(R)&&p(s.TEXTURE_CUBE_MAP),J.__version=ce.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function De(L,R,G,ee,ce,J){let Ne=r.convert(G.format,G.colorSpace),ue=r.convert(G.type),Ae=v(G.internalFormat,Ne,ue,G.colorSpace),ne=n.get(R),K=n.get(G);if(K.__renderTarget=R,!ne.__hasExternalTextures){let re=Math.max(1,R.width>>J),Re=Math.max(1,R.height>>J);ce===s.TEXTURE_3D||ce===s.TEXTURE_2D_ARRAY?t.texImage3D(ce,J,Ae,re,Re,R.depth,0,Ne,ue,null):t.texImage2D(ce,J,Ae,re,Re,0,Ne,ue,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),Ee(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,ce,K.__webglTexture,0,ft(R)):(ce===s.TEXTURE_2D||ce>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ee,ce,K.__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(L,R,G){if(s.bindRenderbuffer(s.RENDERBUFFER,L),R.depthBuffer){let ee=R.depthTexture,ce=ee&&ee.isDepthTexture?ee.type:null,J=_(R.stencilBuffer,ce),Ne=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=ft(R);Ee(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue,J,R.width,R.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,J,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,J,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ne,s.RENDERBUFFER,L)}else{let ee=R.textures;for(let ce=0;ce<ee.length;ce++){let J=ee[ce],Ne=r.convert(J.format,J.colorSpace),ue=r.convert(J.type),Ae=v(J.internalFormat,Ne,ue,J.colorSpace),ne=ft(R);G&&Ee(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,Ae,R.width,R.height):Ee(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,Ae,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Ae,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function He(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(R.depthTexture);ee.__renderTarget=R,(!ee.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),q(R.depthTexture,0);let ce=ee.__webglTexture,J=ft(R);if(R.depthTexture.format===Yr)Ee(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ce,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ce,0);else if(R.depthTexture.format===da)Ee(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ce,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function _t(L){let R=n.get(L),G=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let ee=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ee){let ce=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ee.removeEventListener("dispose",ce)};ee.addEventListener("dispose",ce),R.__depthDisposeCallback=ce}R.__boundDepthTexture=ee}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let ee=L.texture.mipmaps;ee&&ee.length>0?He(R.__webglFramebuffer[0],L):He(R.__webglFramebuffer,L)}else if(G){R.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[ee]),R.__webglDepthbuffer[ee]===void 0)R.__webglDepthbuffer[ee]=s.createRenderbuffer(),Ie(R.__webglDepthbuffer[ee],L,!1);else{let ce=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer[ee];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,J)}}else{let ee=L.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),Ie(R.__webglDepthbuffer,L,!1);else{let ce=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,J)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(L,R,G){let ee=n.get(L);R!==void 0&&De(ee.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&_t(L)}function D(L){let R=L.texture,G=n.get(L),ee=n.get(R);L.addEventListener("dispose",w);let ce=L.textures,J=L.isWebGLCubeRenderTarget===!0,Ne=ce.length>1;if(Ne||(ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture()),ee.__version=R.version,a.memory.textures++),J){G.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer[ue]=[];for(let Ae=0;Ae<R.mipmaps.length;Ae++)G.__webglFramebuffer[ue][Ae]=s.createFramebuffer()}else G.__webglFramebuffer[ue]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer=[];for(let ue=0;ue<R.mipmaps.length;ue++)G.__webglFramebuffer[ue]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Ne)for(let ue=0,Ae=ce.length;ue<Ae;ue++){let ne=n.get(ce[ue]);ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&Ee(L)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ue=0;ue<ce.length;ue++){let Ae=ce[ue];G.__webglColorRenderbuffer[ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[ue]);let ne=r.convert(Ae.format,Ae.colorSpace),K=r.convert(Ae.type),re=v(Ae.internalFormat,ne,K,Ae.colorSpace,L.isXRRenderTarget===!0),Re=ft(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Re,re,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,G.__webglColorRenderbuffer[ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Ie(G.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture),Be(s.TEXTURE_CUBE_MAP,R);for(let ue=0;ue<6;ue++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ae=0;Ae<R.mipmaps.length;Ae++)De(G.__webglFramebuffer[ue][Ae],L,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ae);else De(G.__webglFramebuffer[ue],L,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(R)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let ue=0,Ae=ce.length;ue<Ae;ue++){let ne=ce[ue],K=n.get(ne),re=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(re=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(re,K.__webglTexture),Be(re,ne),De(G.__webglFramebuffer,L,ne,s.COLOR_ATTACHMENT0+ue,re,0),m(ne)&&p(re)}t.unbindTexture()}else{let ue=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ue=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,ee.__webglTexture),Be(ue,R),R.mipmaps&&R.mipmaps.length>0)for(let Ae=0;Ae<R.mipmaps.length;Ae++)De(G.__webglFramebuffer[Ae],L,R,s.COLOR_ATTACHMENT0,ue,Ae);else De(G.__webglFramebuffer,L,R,s.COLOR_ATTACHMENT0,ue,0);m(R)&&p(ue),t.unbindTexture()}L.depthBuffer&&_t(L)}function Ge(L){let R=L.textures;for(let G=0,ee=R.length;G<ee;G++){let ce=R[G];if(m(ce)){let J=x(L),Ne=n.get(ce).__webglTexture;t.bindTexture(J,Ne),p(J),t.unbindTexture()}}}let Se=[],je=[];function Fe(L){if(L.samples>0){if(Ee(L)===!1){let R=L.textures,G=L.width,ee=L.height,ce=s.COLOR_BUFFER_BIT,J=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=n.get(L),ue=R.length>1;if(ue)for(let ne=0;ne<R.length;ne++)t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);let Ae=L.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let ne=0;ne<R.length;ne++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ce|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ce|=s.STENCIL_BUFFER_BIT)),ue){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[ne]);let K=n.get(R[ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,K,0)}s.blitFramebuffer(0,0,G,ee,0,0,G,ee,ce,s.NEAREST),c===!0&&(Se.length=0,je.length=0,Se.push(s.COLOR_ATTACHMENT0+ne),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Se.push(J),je.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,je)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ue)for(let ne=0;ne<R.length;ne++){t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[ne]);let K=n.get(R[ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.TEXTURE_2D,K,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let R=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function ft(L){return Math.min(i.maxSamples,L.samples)}function Ee(L){let R=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function $e(L){let R=a.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function xt(L,R){let G=L.colorSpace,ee=L.format,ce=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==rn&&G!==Ki&&(lt.getTransfer(G)===vt?(ee!==Un||ce!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),R}function gt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=P,this.setTexture2D=q,this.setTexture2DArray=B,this.setTexture3D=Q,this.setTextureCube=k,this.rebindTextures=Ue,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=De,this.useMultisampledRTT=Ee}function sM(s,e){function t(n,i=Ki){let r,a=lt.getTransfer(i);if(n===ai)return s.UNSIGNED_BYTE;if(n===bl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ku)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Fu)return s.BYTE;if(n===Ou)return s.SHORT;if(n===ha)return s.UNSIGNED_SHORT;if(n===gl)return s.INT;if(n===Ms)return s.UNSIGNED_INT;if(n===Gn)return s.FLOAT;if(n===ua)return s.HALF_FLOAT;if(n===Bu)return s.ALPHA;if(n===zu)return s.RGB;if(n===Un)return s.RGBA;if(n===Yr)return s.DEPTH_COMPONENT;if(n===da)return s.DEPTH_STENCIL;if(n===xl)return s.RED;if(n===yl)return s.RED_INTEGER;if(n===Hu)return s.RG;if(n===vl)return s.RG_INTEGER;if(n===Ml)return s.RGBA_INTEGER;if(n===Uo||n===Fo||n===Oo||n===ko)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sl||n===wl||n===Tl||n===El)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Al||n===Rl||n===Cl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Al||n===Rl)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===kl||n===Bl||n===zl||n===Hl||n===Gl||n===Vl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ll)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bo||n===Wl||n===ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bo)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gu||n===Xl||n===jl||n===Yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fa?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var eh=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},rM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aM=`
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

}`,df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new eh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ii({vertexShader:rM,fragmentShader:aM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new Nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pf=class extends ti{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,b=new df,m={},p=t.getContextAttributes(),x=null,v=null,_=[],A=[],T=new xe,w=null,E=new Ut;E.viewport=new dt;let M=new Ut;M.viewport=new dt;let y=[E,M],S=new il,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ae=_[W];return ae===void 0&&(ae=new Jr,_[W]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(W){let ae=_[W];return ae===void 0&&(ae=new Jr,_[W]=ae),ae.getGripSpace()},this.getHand=function(W){let ae=_[W];return ae===void 0&&(ae=new Jr,_[W]=ae),ae.getHandSpace()};function F(W){let ae=A.indexOf(W.inputSource);if(ae===-1)return;let se=_[ae];se!==void 0&&(se.update(W.inputSource,W.frame,l||a),se.dispatchEvent({type:W.type,data:W.inputSource}))}function q(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",B);for(let W=0;W<_.length;W++){let ae=A[W];ae!==null&&(A[W]=null,_[W].disconnect(ae))}P=null,N=null,b.reset();for(let W in m)delete m[W];e.setRenderTarget(x),d=null,f=null,u=null,i=null,v=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",q),i.addEventListener("inputsourceschange",B),p.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(T),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(i,t)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,De=null,Ie=null;p.depth&&(Ie=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=p.stencil?da:Yr,De=p.stencil?fa:Ms);let He={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};f=u.createProjectionLayer(He),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new mi(f.textureWidth,f.textureHeight,{format:Un,type:ai,depthTexture:new lo(f.textureWidth,f.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let se={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,se),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new mi(d.framebufferWidth,d.framebufferHeight,{format:Un,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),_e.setContext(i),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function B(W){for(let ae=0;ae<W.removed.length;ae++){let se=W.removed[ae],De=A.indexOf(se);De>=0&&(A[De]=null,_[De].disconnect(se))}for(let ae=0;ae<W.added.length;ae++){let se=W.added[ae],De=A.indexOf(se);if(De===-1){for(let He=0;He<_.length;He++)if(He>=A.length){A.push(se),De=He;break}else if(A[He]===null){A[He]=se,De=He;break}if(De===-1)break}let Ie=_[De];Ie&&Ie.connect(se)}}let Q=new I,k=new I;function $(W,ae,se){Q.setFromMatrixPosition(ae.matrixWorld),k.setFromMatrixPosition(se.matrixWorld);let De=Q.distanceTo(k),Ie=ae.projectionMatrix.elements,He=se.projectionMatrix.elements,_t=Ie[14]/(Ie[10]-1),Ue=Ie[14]/(Ie[10]+1),D=(Ie[9]+1)/Ie[5],Ge=(Ie[9]-1)/Ie[5],Se=(Ie[8]-1)/Ie[0],je=(He[8]+1)/He[0],Fe=_t*Se,ft=_t*je,Ee=De/(-Se+je),$e=Ee*-Se;if(ae.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX($e),W.translateZ(Ee),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Ie[10]===-1)W.projectionMatrix.copy(ae.projectionMatrix),W.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let xt=_t+Ee,gt=Ue+Ee,L=Fe-$e,R=ft+(De-$e),G=D*Ue/gt*xt,ee=Ge*Ue/gt*xt;W.projectionMatrix.makePerspective(L,R,G,ee,xt,gt),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function ie(W,ae){ae===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ae.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let ae=W.near,se=W.far;b.texture!==null&&(b.depthNear>0&&(ae=b.depthNear),b.depthFar>0&&(se=b.depthFar)),S.near=M.near=E.near=ae,S.far=M.far=E.far=se,(P!==S.near||N!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,N=S.far),S.layers.mask=W.layers.mask|6,E.layers.mask=S.layers.mask&3,M.layers.mask=S.layers.mask&5;let De=W.parent,Ie=S.cameras;ie(S,De);for(let He=0;He<Ie.length;He++)ie(Ie[He],De);Ie.length===2?$(S,E,M):S.projectionMatrix.copy(E.projectionMatrix),ge(W,S,De)};function ge(W,ae,se){se===null?W.matrix.copy(ae.matrixWorld):(W.matrix.copy(se.matrixWorld),W.matrix.invert(),W.matrix.multiply(ae.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ae.projectionMatrix),W.projectionMatrixInverse.copy(ae.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ys*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(S)},this.getCameraTexture=function(W){return m[W]};let Be=null;function be(W,ae){if(h=ae.getViewerPose(l||a),g=ae,h!==null){let se=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let De=!1;se.length!==S.cameras.length&&(S.cameras.length=0,De=!0);for(let Ue=0;Ue<se.length;Ue++){let D=se[Ue],Ge=null;if(d!==null)Ge=d.getViewport(D);else{let je=u.getViewSubImage(f,D);Ge=je.viewport,Ue===0&&(e.setRenderTargetTextures(v,je.colorTexture,je.depthStencilTexture),e.setRenderTarget(v))}let Se=y[Ue];Se===void 0&&(Se=new Ut,Se.layers.enable(Ue),Se.viewport=new dt,y[Ue]=Se),Se.matrix.fromArray(D.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(D.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),Ue===0&&(S.matrix.copy(Se.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),De===!0&&S.cameras.push(Se)}let Ie=i.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){let Ue=u.getDepthInformation(se[0]);Ue&&Ue.isValid&&Ue.texture&&b.init(Ue,i.renderState)}if(Ie&&Ie.includes("camera-access")&&(e.state.unbindTexture(),u))for(let Ue=0;Ue<se.length;Ue++){let D=se[Ue].camera;if(D){let Ge=m[D];Ge||(Ge=new eh,m[D]=Ge);let Se=u.getCameraImage(D);Ge.sourceTexture=Se}}}for(let se=0;se<_.length;se++){let De=A[se],Ie=_[se];De!==null&&Ie!==void 0&&Ie.update(De,ae,l||a)}Be&&Be(W,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let _e=new qm;_e.setAnimationLoop(be),this.setAnimationLoop=function(W){Be=W},this.dispose=function(){}}},fr=new ni,oM=new Ke;function cM(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ku(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,x,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===vn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===vn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),v=x.envMap,_=x.envMapRotation;v&&(m.envMap.value=v,fr.copy(_),fr.x*=-1,fr.y*=-1,fr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),m.envMapRotation.value.setFromMatrix4(oM.makeRotationFromEuler(fr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function lM(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,v){let _=v.program;n.uniformBlockBinding(x,_)}function l(x,v){let _=i[x.id];_===void 0&&(g(x),_=h(x),i[x.id]=_,x.addEventListener("dispose",m));let A=v.program;n.updateUBOMapping(x,A);let T=e.render.frame;r[x.id]!==T&&(f(x),r[x.id]=T)}function h(x){let v=u();x.__bindingPointIndex=v;let _=s.createBuffer(),A=x.__size,T=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,A,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let v=i[x.id],_=x.uniforms,A=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let T=0,w=_.length;T<w;T++){let E=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,y=E.length;M<y;M++){let S=E[M];if(d(S,T,M,A)===!0){let P=S.__offset,N=Array.isArray(S.value)?S.value:[S.value],F=0;for(let q=0;q<N.length;q++){let B=N[q],Q=b(B);typeof B=="number"||typeof B=="boolean"?(S.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,P+F,S.__data)):B.isMatrix3?(S.__data[0]=B.elements[0],S.__data[1]=B.elements[1],S.__data[2]=B.elements[2],S.__data[3]=0,S.__data[4]=B.elements[3],S.__data[5]=B.elements[4],S.__data[6]=B.elements[5],S.__data[7]=0,S.__data[8]=B.elements[6],S.__data[9]=B.elements[7],S.__data[10]=B.elements[8],S.__data[11]=0):(B.toArray(S.__data,F),F+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,S.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,v,_,A){let T=x.value,w=v+"_"+_;if(A[w]===void 0)return typeof T=="number"||typeof T=="boolean"?A[w]=T:A[w]=T.clone(),!0;{let E=A[w];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return A[w]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function g(x){let v=x.uniforms,_=0,A=16;for(let w=0,E=v.length;w<E;w++){let M=Array.isArray(v[w])?v[w]:[v[w]];for(let y=0,S=M.length;y<S;y++){let P=M[y],N=Array.isArray(P.value)?P.value:[P.value];for(let F=0,q=N.length;F<q;F++){let B=N[F],Q=b(B),k=_%A,$=k%Q.boundary,ie=k+$;_+=$,ie!==0&&A-ie<Q.storage&&(_+=A-ie),P.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=Q.storage}}}let T=_%A;return T>0&&(_+=A-T),x.__size=_,x.__cache={},this}function b(x){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){let v=x.target;v.removeEventListener("dispose",m);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let x in i)s.deleteBuffer(i[x]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}var th=class{constructor(e={}){let{canvas:t=fm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),b=new Int32Array(4),m=null,p=null,x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1;this._outputColorSpace=pt;let T=0,w=0,E=null,M=-1,y=null,S=new dt,P=new dt,N=null,F=new We(0),q=0,B=t.width,Q=t.height,k=1,$=null,ie=null,ge=new dt(0,0,B,Q),Be=new dt(0,0,B,Q),be=!1,_e=new bs,W=!1,ae=!1,se=new Ke,De=new I,Ie=new dt,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function Ue(){return E===null?k:1}let D=n;function Ge(C,z){return t.getContext(C,z)}try{let C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"179"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",fe,!1),D===null){let z="webgl2";if(D=Ge(z,C),D===null)throw Ge(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Se,je,Fe,ft,Ee,$e,xt,gt,L,R,G,ee,ce,J,Ne,ue,Ae,ne,K,re,Re,Me,me,Ve;function U(){Se=new Ay(D),Se.init(),Me=new sM(D,Se),je=new yy(D,Se,e,Me),Fe=new nM(D,Se),je.reversedDepthBuffer&&f&&Fe.buffers.depth.setReversed(!0),ft=new Py(D),Ee=new Vv,$e=new iM(D,Se,Fe,Ee,je,Me,ft),xt=new My(_),gt=new Ey(_),L=new Fb(D),me=new _y(D,L),R=new Ry(D,L,ft,me),G=new Ly(D,R,L,ft),K=new Iy(D,je,$e),ue=new vy(Ee),ee=new Gv(_,xt,gt,Se,je,me,ue),ce=new cM(_,Ee),J=new qv,Ne=new $v(Se),ne=new by(_,xt,gt,Fe,G,d,c),Ae=new eM(_,G,je),Ve=new lM(D,ft,je,Fe),re=new xy(D,Se,ft),Re=new Cy(D,Se,ft),ft.programs=ee.programs,_.capabilities=je,_.extensions=Se,_.properties=Ee,_.renderLists=J,_.shadowMap=Ae,_.state=Fe,_.info=ft}U();let he=new pf(_,D);this.xr=he,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=Se.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Se.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(B,Q,!1))},this.getSize=function(C){return C.set(B,Q)},this.setSize=function(C,z,Y=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=C,Q=z,t.width=Math.floor(C*k),t.height=Math.floor(z*k),Y===!0&&(t.style.width=C+"px",t.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(B*k,Q*k).floor()},this.setDrawingBufferSize=function(C,z,Y){B=C,Q=z,k=Y,t.width=Math.floor(C*Y),t.height=Math.floor(z*Y),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(S)},this.getViewport=function(C){return C.copy(ge)},this.setViewport=function(C,z,Y,Z){C.isVector4?ge.set(C.x,C.y,C.z,C.w):ge.set(C,z,Y,Z),Fe.viewport(S.copy(ge).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(Be)},this.setScissor=function(C,z,Y,Z){C.isVector4?Be.set(C.x,C.y,C.z,C.w):Be.set(C,z,Y,Z),Fe.scissor(P.copy(Be).multiplyScalar(k).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(C){Fe.setScissorTest(be=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){ie=C},this.getClearColor=function(C){return C.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,Y=!0){let Z=0;if(C){let H=!1;if(E!==null){let pe=E.texture.format;H=pe===Ml||pe===vl||pe===yl}if(H){let pe=E.texture.type,Ce=pe===ai||pe===Ms||pe===ha||pe===fa||pe===bl||pe===_l,Oe=ne.getClearColor(),Le=ne.getClearAlpha(),Ye=Oe.r,Ze=Oe.g,Xe=Oe.b;Ce?(g[0]=Ye,g[1]=Ze,g[2]=Xe,g[3]=Le,D.clearBufferuiv(D.COLOR,0,g)):(b[0]=Ye,b[1]=Ze,b[2]=Xe,b[3]=Le,D.clearBufferiv(D.COLOR,0,b))}else Z|=D.COLOR_BUFFER_BIT}z&&(Z|=D.DEPTH_BUFFER_BIT),Y&&(Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),ne.dispose(),J.dispose(),Ne.dispose(),Ee.dispose(),xt.dispose(),gt.dispose(),G.dispose(),me.dispose(),Ve.dispose(),ee.dispose(),he.dispose(),he.removeEventListener("sessionstart",Bt),he.removeEventListener("sessionend",tn),On.stop()};function de(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let C=ft.autoReset,z=Ae.enabled,Y=Ae.autoUpdate,Z=Ae.needsUpdate,H=Ae.type;U(),ft.autoReset=C,Ae.enabled=z,Ae.autoUpdate=Y,Ae.needsUpdate=Z,Ae.type=H}function fe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function te(C){let z=C.target;z.removeEventListener("dispose",te),ye(z)}function ye(C){ze(C),Ee.remove(C)}function ze(C){let z=Ee.get(C).programs;z!==void 0&&(z.forEach(function(Y){ee.releaseProgram(Y)}),C.isShaderMaterial&&ee.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,Y,Z,H,pe){z===null&&(z=He);let Ce=H.isMesh&&H.matrixWorld.determinant()<0,Oe=qe(C,z,Y,Z,H);Fe.setMaterial(Z,Ce);let Le=Y.index,Ye=1;if(Z.wireframe===!0){if(Le=R.getWireframeAttribute(Y),Le===void 0)return;Ye=2}let Ze=Y.drawRange,Xe=Y.attributes.position,rt=Ze.start*Ye,tt=(Ze.start+Ze.count)*Ye;pe!==null&&(rt=Math.max(rt,pe.start*Ye),tt=Math.min(tt,(pe.start+pe.count)*Ye)),Le!==null?(rt=Math.max(rt,0),tt=Math.min(tt,Le.count)):Xe!=null&&(rt=Math.max(rt,0),tt=Math.min(tt,Xe.count));let O=tt-rt;if(O<0||O===1/0)return;me.setup(H,Z,Oe,Y,Le);let X,V=re;if(Le!==null&&(X=L.get(Le),V=Re,V.setIndex(X)),H.isMesh)Z.wireframe===!0?(Fe.setLineWidth(Z.wireframeLinewidth*Ue()),V.setMode(D.LINES)):V.setMode(D.TRIANGLES);else if(H.isLine){let oe=Z.linewidth;oe===void 0&&(oe=1),Fe.setLineWidth(oe*Ue()),H.isLineSegments?V.setMode(D.LINES):H.isLineLoop?V.setMode(D.LINE_LOOP):V.setMode(D.LINE_STRIP)}else H.isPoints?V.setMode(D.POINTS):H.isSprite&&V.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),V.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Se.get("WEBGL_multi_draw"))V.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let oe=H._multiDrawStarts,we=H._multiDrawCounts,ke=H._multiDrawCount,Ot=Le?L.get(Le).bytesPerElement:1,Yn=Ee.get(Z).currentProgram.getUniforms();for(let Pn=0;Pn<ke;Pn++)Yn.setValue(D,"_gl_DrawID",Pn),V.render(oe[Pn]/Ot,we[Pn])}else if(H.isInstancedMesh)V.renderInstances(rt,O,H.count);else if(Y.isInstancedBufferGeometry){let oe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,we=Math.min(Y.instanceCount,oe);V.renderInstances(rt,O,we)}else V.render(rt,O)};function st(C,z,Y){C.transparent===!0&&C.side===Jt&&C.forceSinglePass===!1?(C.side=vn,C.needsUpdate=!0,nn(C,z,Y),C.side=ei,C.needsUpdate=!0,nn(C,z,Y),C.side=Jt):nn(C,z,Y)}this.compile=function(C,z,Y=null){Y===null&&(Y=C),p=Ne.get(Y),p.init(z),v.push(p),Y.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),C!==Y&&C.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let Z=new Set;return C.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let pe=H.material;if(pe)if(Array.isArray(pe))for(let Ce=0;Ce<pe.length;Ce++){let Oe=pe[Ce];st(Oe,Y,H),Z.add(Oe)}else st(pe,Y,H),Z.add(pe)}),p=v.pop(),Z},this.compileAsync=function(C,z,Y=null){let Z=this.compile(C,z,Y);return new Promise(H=>{function pe(){if(Z.forEach(function(Ce){Ee.get(Ce).currentProgram.isReady()&&Z.delete(Ce)}),Z.size===0){H(C);return}setTimeout(pe,10)}Se.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let ct=null;function j(C){ct&&ct(C)}function Bt(){On.stop()}function tn(){On.start()}let On=new qm;On.setAnimationLoop(j),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(C){ct=C,he.setAnimationLoop(C),C===null?On.stop():On.start()},he.addEventListener("sessionstart",Bt),he.addEventListener("sessionend",tn),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(z),z=he.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,z,E),p=Ne.get(C,v.length),p.init(z),v.push(p),se.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),_e.setFromProjectionMatrix(se,Qn,z.reversedDepth),ae=this.localClippingEnabled,W=ue.init(this.clippingPlanes,ae),m=J.get(C,x.length),m.init(),x.push(m),he.enabled===!0&&he.isPresenting===!0){let pe=_.xr.getDepthSensingMesh();pe!==null&&ve(pe,z,-1/0,_.sortObjects)}ve(C,z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort($,ie),_t=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,_t&&ne.addToRenderList(m,C),this.info.render.frame++,W===!0&&ue.beginShadows();let Y=p.state.shadowsArray;Ae.render(Y,C,z),W===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,H=m.transmissive;if(p.setupLights(),z.isArrayCamera){let pe=z.cameras;if(H.length>0)for(let Ce=0,Oe=pe.length;Ce<Oe;Ce++){let Le=pe[Ce];Ft(Z,H,C,Le)}_t&&ne.render(C);for(let Ce=0,Oe=pe.length;Ce<Oe;Ce++){let Le=pe[Ce];as(m,C,Le,Le.viewport)}}else H.length>0&&Ft(Z,H,C,z),_t&&ne.render(C),as(m,C,z);E!==null&&w===0&&($e.updateMultisampleRenderTarget(E),$e.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(_,C,z),me.resetDefaultState(),M=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],W===!0&&ue.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function ve(C,z,Y,Z){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)Y=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||_e.intersectsSprite(C)){Z&&Ie.setFromMatrixPosition(C.matrixWorld).applyMatrix4(se);let Ce=G.update(C),Oe=C.material;Oe.visible&&m.push(C,Ce,Oe,Y,Ie.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||_e.intersectsObject(C))){let Ce=G.update(C),Oe=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ie.copy(C.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Ie.copy(Ce.boundingSphere.center)),Ie.applyMatrix4(C.matrixWorld).applyMatrix4(se)),Array.isArray(Oe)){let Le=Ce.groups;for(let Ye=0,Ze=Le.length;Ye<Ze;Ye++){let Xe=Le[Ye],rt=Oe[Xe.materialIndex];rt&&rt.visible&&m.push(C,Ce,rt,Y,Ie.z,Xe)}}else Oe.visible&&m.push(C,Ce,Oe,Y,Ie.z,null)}}let pe=C.children;for(let Ce=0,Oe=pe.length;Ce<Oe;Ce++)ve(pe[Ce],z,Y,Z)}function as(C,z,Y,Z){let H=C.opaque,pe=C.transmissive,Ce=C.transparent;p.setupLightsView(Y),W===!0&&ue.setGlobalState(_.clippingPlanes,Y),Z&&Fe.viewport(S.copy(Z)),H.length>0&&mn(H,z,Y),pe.length>0&&mn(pe,z,Y),Ce.length>0&&mn(Ce,z,Y),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function Ft(C,z,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new mi(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float")?ua:ai,minFilter:ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let pe=p.state.transmissionRenderTarget[Z.id],Ce=Z.viewport||S;pe.setSize(Ce.z*_.transmissionResolutionScale,Ce.w*_.transmissionResolutionScale);let Oe=_.getRenderTarget(),Le=_.getActiveCubeFace(),Ye=_.getActiveMipmapLevel();_.setRenderTarget(pe),_.getClearColor(F),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),_t&&ne.render(Y);let Ze=_.toneMapping;_.toneMapping=Yi;let Xe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),W===!0&&ue.setGlobalState(_.clippingPlanes,Z),mn(C,Y,Z),$e.updateMultisampleRenderTarget(pe),$e.updateRenderTargetMipmap(pe),Se.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let tt=0,O=z.length;tt<O;tt++){let X=z[tt],V=X.object,oe=X.geometry,we=X.material,ke=X.group;if(we.side===Jt&&V.layers.test(Z.layers)){let Ot=we.side;we.side=vn,we.needsUpdate=!0,nc(V,Y,Z,oe,we,ke),we.side=Ot,we.needsUpdate=!0,rt=!0}}rt===!0&&($e.updateMultisampleRenderTarget(pe),$e.updateRenderTargetMipmap(pe))}_.setRenderTarget(Oe,Le,Ye),_.setClearColor(F,q),Xe!==void 0&&(Z.viewport=Xe),_.toneMapping=Ze}function mn(C,z,Y){let Z=z.isScene===!0?z.overrideMaterial:null;for(let H=0,pe=C.length;H<pe;H++){let Ce=C[H],Oe=Ce.object,Le=Ce.geometry,Ye=Ce.group,Ze=Ce.material;Ze.allowOverride===!0&&Z!==null&&(Ze=Z),Oe.layers.test(Y.layers)&&nc(Oe,z,Y,Le,Ze,Ye)}}function nc(C,z,Y,Z,H,pe){C.onBeforeRender(_,z,Y,Z,H,pe),C.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(_,z,Y,Z,C,pe),H.transparent===!0&&H.side===Jt&&H.forceSinglePass===!1?(H.side=vn,H.needsUpdate=!0,_.renderBufferDirect(Y,z,Z,H,C,pe),H.side=ei,H.needsUpdate=!0,_.renderBufferDirect(Y,z,Z,H,C,pe),H.side=Jt):_.renderBufferDirect(Y,z,Z,H,C,pe),C.onAfterRender(_,z,Y,Z,H,pe)}function nn(C,z,Y){z.isScene!==!0&&(z=He);let Z=Ee.get(C),H=p.state.lights,pe=p.state.shadowsArray,Ce=H.state.version,Oe=ee.getParameters(C,H.state,pe,z,Y),Le=ee.getProgramCacheKey(Oe),Ye=Z.programs;Z.environment=C.isMeshStandardMaterial?z.environment:null,Z.fog=z.fog,Z.envMap=(C.isMeshStandardMaterial?gt:xt).get(C.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Ye===void 0&&(C.addEventListener("dispose",te),Ye=new Map,Z.programs=Ye);let Ze=Ye.get(Le);if(Ze!==void 0){if(Z.currentProgram===Ze&&Z.lightsStateVersion===Ce)return Fa(C,Oe),Ze}else Oe.uniforms=ee.getUniforms(C),C.onBeforeCompile(Oe,_),Ze=ee.acquireProgram(Oe,Le),Ye.set(Le,Ze),Z.uniforms=Oe.uniforms;let Xe=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xe.clippingPlanes=ue.uniform),Fa(C,Oe),Z.needsLights=ic(C),Z.lightsStateVersion=Ce,Z.needsLights&&(Xe.ambientLightColor.value=H.state.ambient,Xe.lightProbe.value=H.state.probe,Xe.directionalLights.value=H.state.directional,Xe.directionalLightShadows.value=H.state.directionalShadow,Xe.spotLights.value=H.state.spot,Xe.spotLightShadows.value=H.state.spotShadow,Xe.rectAreaLights.value=H.state.rectArea,Xe.ltc_1.value=H.state.rectAreaLTC1,Xe.ltc_2.value=H.state.rectAreaLTC2,Xe.pointLights.value=H.state.point,Xe.pointLightShadows.value=H.state.pointShadow,Xe.hemisphereLights.value=H.state.hemi,Xe.directionalShadowMap.value=H.state.directionalShadowMap,Xe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Xe.spotShadowMap.value=H.state.spotShadowMap,Xe.spotLightMatrix.value=H.state.spotLightMatrix,Xe.spotLightMap.value=H.state.spotLightMap,Xe.pointShadowMap.value=H.state.pointShadowMap,Xe.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=Ze,Z.uniformsList=null,Ze}function Ua(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=ba.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function Fa(C,z){let Y=Ee.get(C);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function qe(C,z,Y,Z,H){z.isScene!==!0&&(z=He),$e.resetTextureUnits();let pe=z.fog,Ce=Z.isMeshStandardMaterial?z.environment:null,Oe=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:rn,Le=(Z.isMeshStandardMaterial?gt:xt).get(Z.envMap||Ce),Ye=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ze=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Xe=!!Y.morphAttributes.position,rt=!!Y.morphAttributes.normal,tt=!!Y.morphAttributes.color,O=Yi;Z.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(O=_.toneMapping);let X=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,V=X!==void 0?X.length:0,oe=Ee.get(Z),we=p.state.lights;if(W===!0&&(ae===!0||C!==y)){let gn=C===y&&Z.id===M;ue.setState(Z,C,gn)}let ke=!1;Z.version===oe.__version?(oe.needsLights&&oe.lightsStateVersion!==we.state.version||oe.outputColorSpace!==Oe||H.isBatchedMesh&&oe.batching===!1||!H.isBatchedMesh&&oe.batching===!0||H.isBatchedMesh&&oe.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&oe.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&oe.instancing===!1||!H.isInstancedMesh&&oe.instancing===!0||H.isSkinnedMesh&&oe.skinning===!1||!H.isSkinnedMesh&&oe.skinning===!0||H.isInstancedMesh&&oe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&oe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&oe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&oe.instancingMorph===!1&&H.morphTexture!==null||oe.envMap!==Le||Z.fog===!0&&oe.fog!==pe||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==ue.numPlanes||oe.numIntersection!==ue.numIntersection)||oe.vertexAlphas!==Ye||oe.vertexTangents!==Ze||oe.morphTargets!==Xe||oe.morphNormals!==rt||oe.morphColors!==tt||oe.toneMapping!==O||oe.morphTargetsCount!==V)&&(ke=!0):(ke=!0,oe.__version=Z.version);let Ot=oe.currentProgram;ke===!0&&(Ot=nn(Z,z,H));let Yn=!1,Pn=!1,Oa=!1,It=Ot.getUniforms(),kn=oe.uniforms;if(Fe.useProgram(Ot.program)&&(Yn=!0,Pn=!0,Oa=!0),Z.id!==M&&(M=Z.id,Pn=!0),Yn||y!==C){Fe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),It.setValue(D,"projectionMatrix",C.projectionMatrix),It.setValue(D,"viewMatrix",C.matrixWorldInverse);let Mn=It.map.cameraPosition;Mn!==void 0&&Mn.setValue(D,De.setFromMatrixPosition(C.matrixWorld)),je.logarithmicDepthBuffer&&It.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&It.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,Pn=!0,Oa=!0)}if(H.isSkinnedMesh){It.setOptional(D,H,"bindMatrix"),It.setOptional(D,H,"bindMatrixInverse");let gn=H.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),It.setValue(D,"boneTexture",gn.boneTexture,$e))}H.isBatchedMesh&&(It.setOptional(D,H,"batchingTexture"),It.setValue(D,"batchingTexture",H._matricesTexture,$e),It.setOptional(D,H,"batchingIdTexture"),It.setValue(D,"batchingIdTexture",H._indirectTexture,$e),It.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&It.setValue(D,"batchingColorTexture",H._colorsTexture,$e));let Bn=Y.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&K.update(H,Y,Ot),(Pn||oe.receiveShadow!==H.receiveShadow)&&(oe.receiveShadow=H.receiveShadow,It.setValue(D,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(kn.envMap.value=Le,kn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&z.environment!==null&&(kn.envMapIntensity.value=z.environmentIntensity),Pn&&(It.setValue(D,"toneMappingExposure",_.toneMappingExposure),oe.needsLights&&Fh(kn,Oa),pe&&Z.fog===!0&&ce.refreshFogUniforms(kn,pe),ce.refreshMaterialUniforms(kn,Z,k,Q,p.state.transmissionRenderTarget[C.id]),ba.upload(D,Ua(oe),kn,$e)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ba.upload(D,Ua(oe),kn,$e),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&It.setValue(D,"center",H.center),It.setValue(D,"modelViewMatrix",H.modelViewMatrix),It.setValue(D,"normalMatrix",H.normalMatrix),It.setValue(D,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let gn=Z.uniformsGroups;for(let Mn=0,Bh=gn.length;Mn<Bh;Mn++){let Fs=gn[Mn];Ve.update(Fs,Ot),Ve.bind(Fs,Ot)}}return Ot}function Fh(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function ic(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,z,Y){let Z=Ee.get(C);Z.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ee.get(C.texture).__webglTexture=z,Ee.get(C.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let Y=Ee.get(C);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0};let Oh=D.createFramebuffer();this.setRenderTarget=function(C,z=0,Y=0){E=C,T=z,w=Y;let Z=!0,H=null,pe=!1,Ce=!1;if(C){let Le=Ee.get(C);if(Le.__useDefaultFramebuffer!==void 0)Fe.bindFramebuffer(D.FRAMEBUFFER,null),Z=!1;else if(Le.__webglFramebuffer===void 0)$e.setupRenderTarget(C);else if(Le.__hasExternalTextures)$e.rebindTextures(C,Ee.get(C.texture).__webglTexture,Ee.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Xe=C.depthTexture;if(Le.__boundDepthTexture!==Xe){if(Xe!==null&&Ee.has(Xe)&&(C.width!==Xe.image.width||C.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(C)}}let Ye=C.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Ce=!0);let Ze=Ee.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ze[z])?H=Ze[z][Y]:H=Ze[z],pe=!0):C.samples>0&&$e.useMultisampledRTT(C)===!1?H=Ee.get(C).__webglMultisampledFramebuffer:Array.isArray(Ze)?H=Ze[Y]:H=Ze,S.copy(C.viewport),P.copy(C.scissor),N=C.scissorTest}else S.copy(ge).multiplyScalar(k).floor(),P.copy(Be).multiplyScalar(k).floor(),N=be;if(Y!==0&&(H=Oh),Fe.bindFramebuffer(D.FRAMEBUFFER,H)&&Z&&Fe.drawBuffers(C,H),Fe.viewport(S),Fe.scissor(P),Fe.setScissorTest(N),pe){let Le=Ee.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,Le.__webglTexture,Y)}else if(Ce){let Le=z;for(let Ye=0;Ye<C.textures.length;Ye++){let Ze=Ee.get(C.textures[Ye]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ye,Ze.__webglTexture,Y,Le)}}else if(C!==null&&Y!==0){let Le=Ee.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Le.__webglTexture,Y)}M=-1},this.readRenderTargetPixels=function(C,z,Y,Z,H,pe,Ce,Oe=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(Le=Le[Ce]),Le){Fe.bindFramebuffer(D.FRAMEBUFFER,Le);try{let Ye=C.textures[Oe],Ze=Ye.format,Xe=Ye.type;if(!je.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-Z&&Y>=0&&Y<=C.height-H&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Oe),D.readPixels(z,Y,Z,H,Me.convert(Ze),Me.convert(Xe),pe))}finally{let Ye=E!==null?Ee.get(E).__webglFramebuffer:null;Fe.bindFramebuffer(D.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(C,z,Y,Z,H,pe,Ce,Oe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(Le=Le[Ce]),Le)if(z>=0&&z<=C.width-Z&&Y>=0&&Y<=C.height-H){Fe.bindFramebuffer(D.FRAMEBUFFER,Le);let Ye=C.textures[Oe],Ze=Ye.format,Xe=Ye.type;if(!je.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,rt),D.bufferData(D.PIXEL_PACK_BUFFER,pe.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Oe),D.readPixels(z,Y,Z,H,Me.convert(Ze),Me.convert(Xe),0);let tt=E!==null?Ee.get(E).__webglFramebuffer:null;Fe.bindFramebuffer(D.FRAMEBUFFER,tt);let O=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await dm(D,O,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,rt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,pe),D.deleteBuffer(rt),D.deleteSync(O),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,Y=0){let Z=Math.pow(2,-Y),H=Math.floor(C.image.width*Z),pe=Math.floor(C.image.height*Z),Ce=z!==null?z.x:0,Oe=z!==null?z.y:0;$e.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,Ce,Oe,H,pe),Fe.unbindTexture()};let sc=D.createFramebuffer(),kh=D.createFramebuffer();this.copyTextureToTexture=function(C,z,Y=null,Z=null,H=0,pe=null){pe===null&&(H!==0?(Ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=H,H=0):pe=0);let Ce,Oe,Le,Ye,Ze,Xe,rt,tt,O,X=C.isCompressedTexture?C.mipmaps[pe]:C.image;if(Y!==null)Ce=Y.max.x-Y.min.x,Oe=Y.max.y-Y.min.y,Le=Y.isBox3?Y.max.z-Y.min.z:1,Ye=Y.min.x,Ze=Y.min.y,Xe=Y.isBox3?Y.min.z:0;else{let Bn=Math.pow(2,-H);Ce=Math.floor(X.width*Bn),Oe=Math.floor(X.height*Bn),C.isDataArrayTexture?Le=X.depth:C.isData3DTexture?Le=Math.floor(X.depth*Bn):Le=1,Ye=0,Ze=0,Xe=0}Z!==null?(rt=Z.x,tt=Z.y,O=Z.z):(rt=0,tt=0,O=0);let V=Me.convert(z.format),oe=Me.convert(z.type),we;z.isData3DTexture?($e.setTexture3D(z,0),we=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?($e.setTexture2DArray(z,0),we=D.TEXTURE_2D_ARRAY):($e.setTexture2D(z,0),we=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);let ke=D.getParameter(D.UNPACK_ROW_LENGTH),Ot=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Yn=D.getParameter(D.UNPACK_SKIP_PIXELS),Pn=D.getParameter(D.UNPACK_SKIP_ROWS),Oa=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,X.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,X.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ye),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ze),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Xe);let It=C.isDataArrayTexture||C.isData3DTexture,kn=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let Bn=Ee.get(C),gn=Ee.get(z),Mn=Ee.get(Bn.__renderTarget),Bh=Ee.get(gn.__renderTarget);Fe.bindFramebuffer(D.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,Bh.__webglFramebuffer);for(let Fs=0;Fs<Le;Fs++)It&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(C).__webglTexture,H,Xe+Fs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(z).__webglTexture,pe,O+Fs)),D.blitFramebuffer(Ye,Ze,Ce,Oe,rt,tt,Ce,Oe,D.DEPTH_BUFFER_BIT,D.NEAREST);Fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||C.isRenderTargetTexture||Ee.has(C)){let Bn=Ee.get(C),gn=Ee.get(z);Fe.bindFramebuffer(D.READ_FRAMEBUFFER,sc),Fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,kh);for(let Mn=0;Mn<Le;Mn++)It?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Bn.__webglTexture,H,Xe+Mn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Bn.__webglTexture,H),kn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,gn.__webglTexture,pe,O+Mn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,gn.__webglTexture,pe),H!==0?D.blitFramebuffer(Ye,Ze,Ce,Oe,rt,tt,Ce,Oe,D.COLOR_BUFFER_BIT,D.NEAREST):kn?D.copyTexSubImage3D(we,pe,rt,tt,O+Mn,Ye,Ze,Ce,Oe):D.copyTexSubImage2D(we,pe,rt,tt,Ye,Ze,Ce,Oe);Fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else kn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(we,pe,rt,tt,O,Ce,Oe,Le,V,oe,X.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(we,pe,rt,tt,O,Ce,Oe,Le,V,X.data):D.texSubImage3D(we,pe,rt,tt,O,Ce,Oe,Le,V,oe,X):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,pe,rt,tt,Ce,Oe,V,oe,X.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,pe,rt,tt,X.width,X.height,V,X.data):D.texSubImage2D(D.TEXTURE_2D,pe,rt,tt,Ce,Oe,V,oe,X);D.pixelStorei(D.UNPACK_ROW_LENGTH,ke),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ot),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Yn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Pn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Oa),pe===0&&z.generateMipmaps&&D.generateMipmap(we),Fe.unbindTexture()},this.copyTextureToTexture3D=function(C,z,Y=null,Z=null,H=0){return Ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,z,Y,Z,H)},this.initRenderTarget=function(C){Ee.get(C).__webglFramebuffer===void 0&&$e.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?$e.setTextureCube(C,0):C.isData3DTexture?$e.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?$e.setTexture2DArray(C,0):$e.setTexture2D(C,0),Fe.unbindTexture()},this.resetState=function(){T=0,w=0,E=null,Fe.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var Zm=()=>new I,gf=new WeakMap;function ih(s,e){if(gf.has(s))return gf.get(s);let t=e.slice(1),n=(...m)=>m.map(p=>s.getObjectByName(p)).find(Boolean),i=n("head","Head"),r=n("chest","Chest","Spine2","Spine")||i,a=n("gripR","Lance","RightHand","bow","pawFrontR"),o=n("SwordEdge","GearLance","Spear","Sword_\u2022_blade","FrostStaff"),c=n("Shaft"),l=n("string"),h=n("tip"),u=(m,p=0,x=0,v=0)=>(m||s).localToWorld(new I(p,x,v)),f=-1,d=-1;if(!h&&o?.isMesh&&a){let m=u(a),p=Zm();for(let x=0;x<o.geometry.attributes.position.count;x++){let v=o.getVertexPosition(x,p).applyMatrix4(o.matrixWorld).distanceToSquared(m);v>d&&(d=v,f=x)}}function g(m){if(t==="rook"){if(m==="ram"||m==="frost")return[u(i),u(i,0,0,.19)];let p=n(m==="sweep"?"pawFrontL":"pawFrontR");return[u(p,0,.048,-.045),u(p,0,-.029,.073)]}if(t==="knight"&&m==="sweep"){let p=n("HartHead","WolfHead","hartHead");return[u(p),u(p,0,e==="bknight"?.246:.14,-.024)]}return t==="bishop"?[u(a),u(l)]:[u(a),h?u(h):f>=0?o.getVertexPosition(f,Zm()).applyMatrix4(o.matrixWorld):u(a,0,.32)]}let b={pair:g,arrow:c,head:i,chest:r,grip:a,at:u,tip:h};return gf.set(s,b),b}var $m={wking:{guard:["snow","Королевская стойка"],watch:["","Дозор"],doze:["zzz","Клюёт носом"],ready:["ring","К бою"],dismiss:["snow","Отбой"],grumble:["annoy","Передумал?"],march:["dust","Тяжёлая поступь"],dash:["speed","Рывок"],side:["dust","Приставной шаг"],slash:["arc","Северный разрез"],cleave:["arc","Сверху вниз"],sweep:["arc","Круговой удар"],thrust:["speed","Укол"],pommel:["spark","Удар навершием"],bash:["spark","Плечом и мечом"],plunge:["ring","Удар в прыжке"],frost:["frost","Ледяная волна"],shock:["bang","Внезапная угроза"],doubt:["query","Откуда?!"],sweat:["sweat","Холодный пот"],exhale:["breath","Пронесло"],bluff:["shine","Всё по плану"],thanks:["snow","Благодарность"],heart:["heart","За сердце"],stars:["stars","Звёзды в глазах"],pieces:["shards","Резная игрушка"],salute:["shine","Салют клинком"],laugh:["joy","Королевский хохот"],cheer:["frost","За Север!"],short:["castle","Короткая рокировка"],long:["castle","Длинная рокировка"]},wqueen:{guard:["snow","Хранительница"],watch:["","Совет двора"],doze:["zzz","Северный сон"],ready:["ring","Мой ход"],dismiss:["","Вольно"],grumble:["query","Раздумье"],march:["dust","Вперёд"],dash:["speed","По диагонали"],side:["dust","Смена фланга"],slash:["arc","Взмах посоха"],cleave:["ring","Ледяная печать"],sweep:["arc","Буран"],thrust:["spark","Искра"],frost:["frost","Полярное сияние"],block:["","Щит зимы"],brace:["spark","Стойкость"],laugh:["joy","Торжество"],salute:["shine","Реверанс"],hello:["joy","Приветствие"],honor:["shine","Коронация"]},wbishop:{guard:["snow","На посту"],watch:["","Выслеживание"],doze:["zzz","Тихий час"],ready:["ring","К стрельбе"],dismiss:["","Отбой"],grumble:["query","Показалось"],march:["dust","Вправо"],dash:["speed","Дальний переход"],side:["dust","Влево"],slash:["spark","Меткий выстрел"],cleave:["ring","Навесной выстрел"],sweep:["spark","Две стрелы"],thrust:["spark","Быстрая стрела"],frost:["frost","Ледяная стрела"],block:["","Пригнуться"],brace:["spark","Уклон"],laugh:["joy","В яблочко"],salute:["shine","Поклон"],hello:["","Сова на страже"],honor:["shine","Знак отряду"]},wknight:{guard:["snow","Северный всадник"],watch:["","Чуткий слух"],doze:["zzz","Привал"],ready:["ring","В седло"],dismiss:["","Смирно"],grumble:["query","Упрямый олень"],march:["dust","Прыжок вправо"],dash:["speed","Прыжок влево"],side:["dust","Дальний скачок"],slash:["arc","Копьё вперёд"],cleave:["ring","Удар сверху"],sweep:["arc","Удар рогами"],thrust:["spark","Выпад"],frost:["frost","Снежный вихрь"],block:["","К обороне"],brace:["spark","Под защитой"],laugh:["joy","Во весь голос"],salute:["shine","Поклон"],hello:["","Зов рога"],honor:["shine","Приветствие"]},wrook:{guard:["snow","На страже"],watch:["","Чую след"],doze:["zzz","Зимняя спячка"],ready:["ring","К бою"],dismiss:["","Отбой"],grumble:["query","Я не нужен?"],march:["dust","Тяжёлый шаг"],dash:["speed","Напролом"],side:["dust","Боковой ход"],slash:["arc","Правая лапа"],cleave:["ring","Медвежий молот"],sweep:["arc","Левый крюк"],ram:["spark","Таран"],frost:["frost","Ледяной рёв"],block:["","Заслон"],brace:["spark","Крепкая оборона"],laugh:["joy","Хозяин льда"],salute:["shine","Поклон"],short:["ring","Короткая"],long:["ring","Длинная"]},wpawn:{guard:["snow","На посту"],watch:["","Кто там?"],doze:["zzz","Сонный мишка"],ready:["ring","Готова!"],dismiss:["","Вольно"],grumble:["query","А как же я?"],march:["dust","Шаг вперёд"],dash:["speed","Первый ход"],jump:["ring","Скок"],slash:["arc","Наискось"],cleave:["arc","Сверху вниз"],sweep:["arc","Подсечка"],thrust:["spark","Выпад"],frost:["frost","Ледяной след"],block:["","За щитом"],brace:["spark","Держу строй"],laugh:["joy","Два зуба"],salute:["shine","За Север!"],rise:["shine","Восьмая горизонталь"]},bking:{guard:["snow","Королевская стойка"],watch:["","Дозор"],doze:["zzz","Клюёт носом"],ready:["ring","К бою"],dismiss:["snow","Отбой"],grumble:["annoy","Передумал?"],march:["dust","Тяжёлая поступь"],dash:["speed","Рывок"],side:["dust","Приставной шаг"],slash:["arc","Северный разрез"],cleave:["arc","Сверху вниз"],sweep:["arc","Круговой удар"],thrust:["speed","Укол"],pommel:["spark","Удар навершием"],bash:["spark","Плечом и мечом"],plunge:["ring","Удар в прыжке"],frost:["frost","Ледяная волна"],shock:["bang","Внезапная угроза"],doubt:["query","Откуда?!"],sweat:["sweat","Холодный пот"],exhale:["breath","Пронесло"],bluff:["shine","Всё по плану"],thanks:["snow","Благодарность"],heart:["heart","За сердце"],stars:["stars","Звёзды в глазах"],pieces:["shards","Резная игрушка"],salute:["shine","Салют клинком"],laugh:["joy","Королевский хохот"],cheer:["frost","За Север!"],short:["castle","Короткая рокировка"],long:["castle","Длинная рокировка"]},bqueen:{guard:["snow","Хранительница"],watch:["","Совет двора"],doze:["zzz","Северный сон"],ready:["ring","Мой ход"],dismiss:["","Вольно"],grumble:["query","Раздумье"],march:["dust","Вперёд"],dash:["speed","По диагонали"],side:["dust","Смена фланга"],slash:["arc","Взмах посоха"],cleave:["ring","Печать огня"],sweep:["arc","Огненный вихрь"],thrust:["spark","Искра"],frost:["frost","Полярное сияние"],block:["","Щит углей"],brace:["spark","Стойкость"],laugh:["joy","Торжество"],salute:["shine","Реверанс"],hello:["joy","Приветствие"],honor:["shine","Коронация"]},bbishop:{guard:["snow","На посту"],watch:["","Выслеживание"],doze:["zzz","Тихий час"],ready:["ring","К стрельбе"],dismiss:["","Отбой"],grumble:["query","Показалось"],march:["dust","Вправо"],dash:["speed","Дальний переход"],side:["dust","Влево"],slash:["spark","Меткий выстрел"],cleave:["ring","Навесной выстрел"],sweep:["spark","Две стрелы"],thrust:["spark","Быстрая стрела"],frost:["frost","Ледяная стрела"],block:["","Пригнуться"],brace:["spark","Уклон"],laugh:["joy","В яблочко"],salute:["shine","Поклон"],hello:["","Ворон на страже"],honor:["shine","Знак отряду"]},bknight:{guard:["snow","Северная всадница"],watch:["","Чуткий слух"],doze:["zzz","Привал"],ready:["ring","В седло"],dismiss:["","Смирно"],grumble:["query","Упрямый волк"],march:["dust","Прыжок вправо"],dash:["speed","Прыжок влево"],side:["dust","Дальний скачок"],slash:["arc","Копьё вперёд"],cleave:["ring","Удар сверху"],sweep:["arc","Бросок волка"],thrust:["spark","Выпад"],frost:["frost","Снежный вихрь"],block:["","К обороне"],brace:["spark","Под защитой"],laugh:["joy","Во весь голос"],salute:["shine","Поклон"],hello:["","Зов стаи"],honor:["shine","Приветствие"]},brook:{guard:["snow","На страже"],watch:["","Чую след"],doze:["zzz","Зимняя спячка"],ready:["ring","К бою"],dismiss:["","Отбой"],grumble:["query","Я не нужен?"],march:["dust","Тяжёлый шаг"],dash:["speed","Напролом"],side:["dust","Боковой ход"],slash:["arc","Правая лапа"],cleave:["ring","Медвежий молот"],sweep:["arc","Левый крюк"],ram:["spark","Таран"],frost:["frost","Ледяной рёв"],block:["","Заслон"],brace:["spark","Крепкая оборона"],laugh:["joy","Хозяин льда"],salute:["shine","Поклон"],short:["ring","Короткая"],long:["ring","Длинная"]},bpawn:{guard:["snow","На посту"],watch:["","Кто там?"],doze:["zzz","Сонная лисичка"],ready:["ring","Готова!"],dismiss:["","Вольно"],grumble:["query","А как же я?"],march:["dust","Шаг вперёд"],dash:["speed","Первый ход"],jump:["ring","Скок"],slash:["arc","Наискось"],cleave:["arc","Сверху вниз"],sweep:["arc","Подсечка"],thrust:["spark","Выпад"],frost:["frost","Ледяной след"],block:["","За щитом"],brace:["spark","Держу строй"],laugh:["joy","Два зуба"],salute:["shine","За Север!"],rise:["shine","Восьмая горизонталь"]}};var Zi=(...s)=>new I(...s),{sin:Ht,cos:$i,min:hM,max:uM,PI:Ei}=Math,bf=Ei*2,mr=s=>uM(0,hM(1,s)),ya=s=>(s=mr(s),s*s*(3-2*s)),xa=(s,e,t)=>ya((s-e)/.085)*(1-ya((s-t)/.109)),Jm=7331071,fM=16745528,Go=16760918,ws=16775633,dM=1385280,_f=new Map;function pM(s){return _f.has(s)||_f.set(s,new We(s)),_f.get(s)}function Qm(s,e){let t=new bt,n=24576,i=new mt(new Float32Array(3*n),3).setUsage(Ss),r=new mt(new Float32Array(4*n),4).setUsage(Ss);t.setAttribute("position",i),t.setAttribute("color",r);let a=new Mt({side:Jt,vertexColors:!0,transparent:!0,depthWrite:!1,depthTest:!e,toneMapped:!1,forceSinglePass:!0}),o=new at(t,a);o.name=e?"Carved emblems":"Light and wood",o.frustumCulled=!1,o.visible=!1,o.renderOrder=e?42:40,s.add(o);let c=0;function l(f,d,g){let b=pM(d);i.setXYZ(c,f.x,f.y,f.z),r.setXYZW(c++,b.r,b.g,b.b,g)}function h(f,d,g,b,m=1){if(c+3>n)throw Error("FX buffer full");l(f,b,m),l(d,b,m),l(g,b,m)}function u(f,d,g,b,m,p){h(f,d,g,m,p),h(f,g,b,m,p)}return{tri:h,quad:u,begin(){c=0},finish(){if(t.setDrawRange(0,c),o.visible=c>0,c)for(let f of[i,r])f.clearUpdateRanges(),f.addUpdateRange(0,c*f.itemSize),f.needsUpdate=!0;return c/3}}}var eg={Z:[[-.45,.53],[.44,.53],[.44,.32],[-.12,-.29],[.46,-.29],[.46,-.53],[-.46,-.53],[-.46,-.31],[.1,.29],[-.45,.29]],"!":[[-.16,.52],[.16,.52],[.093,-.17],[-.093,-.17]],"?":[[-.4,.28],[-.3,.46],[-.09,.57],[.21,.53],[.37,.39],[.37,.17],[.24,.04],[.096,-.07],[.093,-.18],[-.118,-.18],[-.12,.02],[.104,.22],[.1,.3],[-.049,.34],[-.19,.196]],dot:[[0,.137],[.137,0],[0,-.137],[-.137,0]],star:Array.from({length:10},(s,e)=>[Ht(e*Ei/5)*(e%2?.226:.53),$i(e*Ei/5)*(e%2?.226:.53)])},mM=Object.fromEntries(Object.entries(eg).map(([s,e])=>[s,ps.triangulateShape(e.map(t=>new xe(...t)),[])])),xf=s=>["slash","cleave","thrust","sweep","frost","pommel","bash","plunge","ram"].includes(s);function tg(s,e,t=!1){let n=Qm(s,!1),i=Qm(s,!0),r=Zi(),a=Zi(),o=Zi();function c(){e.updateMatrixWorld(),r.set(1,0,0).applyQuaternion(e.quaternion),a.set(0,1,0).applyQuaternion(e.quaternion),o.set(0,0,1).applyQuaternion(e.quaternion),n.begin(),i.begin()}function l(x,v,_,A=0){return x.clone().addScaledVector(r,v).addScaledVector(a,_).addScaledVector(o,A)}function h(x,v,_=0,A=0){let T=$i(_),w=Ht(_),E=$i(A),M=Ht(A);return(y,S,P=0)=>l(x,((y*E+P*M)*T-S*w)*v,((y*E+P*M)*w+S*T)*v,(P*E-y*M)*v)}function u(x,v,_,A,T){if(_<.003)return;let w=h(v,_,A);for(let[E,M,y]of[[1.32,-.035,dM],[1.16,-.024,T],[1,0,x==="star"?Go:ws]]){let S=eg[x].map(([P,N])=>w(P*E,N*E+M));for(let[P,N,F]of mM[x])i.tri(S[P],S[N],S[F],y)}(x==="!"||x==="?")&&u("dot",w(0,-.411),_,A,T)}function f(x,v,_,A,T,w){let E=v.map((y,S)=>y.map((P,N)=>ci.lerp(P,_[N],S<=w?.13:.018))),M=x(..._);for(let y=0;y<v.length;y++){let S=(y+1)%v.length,P=x(...E[y],.06),N=x(...E[S],.06);i.quad(x(...v[y]),x(...v[S]),N,P,y<w?T[y%T.length]:7410467),i.tri(P,N,M,A[y%A.length])}}function d(x,v,_){let A=ya((v-.358)/.172),T=Ht(Ei*mr((v-.125)/.112))**2+Ht(Ei*mr((v-.256)/.1))**2,w=_*xa(v,.046,.563)*(1+.18*T);if(!(w<.012))for(let E of[-1,1]){let M=h(l(x,E*_*.092*A,_*(.064*Ht(Ei*A)-.155*A*A+.025*E*A)),w,-E*.55*A,E*.39*A);f(M,[[0,.052],[.043*E,.093],[.087*E,.092],[.121*E,.055],[.121*E,.014],[.099*E,-.021],[0,-.116],[.015,-.029],[-.008,-.019],[.012,.013],[-.006,.025]],[.058*E,.012,.05],E<0?[16740689,16748917,16728628,13443871,11471898,9835298,13773087,16729137]:[16012072,16738106,14692640,12852249,10162202,8457497,13904426],[16756804,ws,16764520,14842409,10103829],6)}}function g(x,v,_,A,T,w=1,E=n){if(v<2e-4||w<=0)return;let M=r.clone().multiplyScalar(v*$i(A)).addScaledVector(a,v*Ht(A)),y=a.clone().multiplyScalar(_*$i(A)).addScaledVector(r,-_*Ht(A)),S=x.clone().add(M),P=x.clone().sub(M),N=x.clone().add(y),F=x.clone().sub(y);E.tri(S,N,F,T,w),E.tri(P,N,F,T===Go?ws:T,w*.72)}function b(x,v,_,A,T){if(_<=0||T<=0)return;let w=(E,M)=>x.clone().add(Zi(M*$i(E),0,M*Ht(E)));for(let E=0;E<56;E++){let M=bf*E/56,y=bf*(E+1)/56;n.quad(w(M,v-_),w(y,v-_),w(y,v),w(M,v),A,T)}}function m(x,v,_){let A;for(let[T,w,E]of x){let M=(v-E)/.117;if(M<-.001||M>=1)continue;let y=(1-M)**.62,S=[w,w.clone().lerp(T,.066*y),w.clone().lerp(T,.245*y),w.clone().lerp(T,.72*y)];if(A)for(let P=0;P<3;P++)n.quad(A[P],S[P],S[P+1],A[P+1],P===0?ws:_,[.98,.61,.19][P]*y);A=S}}function p(x,v,_,A,T){let{key:w,model:E}=x,M=w.slice(1),y=T||$m[w]?.[v]?.[0],S=w[0]==="b"?fM:Jm;if(!y||t&&y==="snow")return;let P=E.getWorldPosition(Zi()),N=ih(E,w),F=N.at(N.head),q=P.clone().add(Zi(0,.021,0)),B=t?1.06:1,Q=v==="pieces"||v==="mate";A&&_>.165&&_<.91&&m(A,_,S);let k=M==="rook"?1:-1,$=(be,_e)=>l(F,be*B,_e*B,.06);if(y==="zzz"){for(let be=0;be<3;be++){let _e=mr((_-.08-be*.114)/.48),W=xa(_,.08+be*.112,.59+be*.064);u("Z",$(.21+.106*be+.043*_e,.18+.119*be+.068*_e),W*(.079+be*.028)*B,-.26+.32*(be%2)+.09*Ht(13*_+be),w[0]==="b"?14443805:3508185)}return}if(["query","annoy","bang"].includes(y)){let be=y==="query";for(let _e of be?[0,-1,1]:[0]){let W=xa(_,.053+(_e===0?0:_e===1?.146:.077),.765),ae=$(k*.308+_e*.132,.331-.079*Math.abs(_e)+.026*Ht(11*_+_e));if(u(be?"?":"!",ae,(_e?.118:.188)*W,-.35*_e+.12*Ht(12*_),be?Go:16728870),!be)for(let se of[-1,1])g(l(ae,se*.103,.045),.009*W,.044*W,-se*1.1,Go,1,i)}return}if(y==="sweat"){let be=mr((_-.15)/.55),_e=xa(_,.072,.585);_e>.01&&f(h($(.226+.062*be,.191-.262*be*be),.76*_e,.22-.3*be,.31-.66*be),[[0,.125],[-.053,.009],[-.056,-.045],[-.024,-.085],[.03,-.084],[.063,-.042],[.054,.012]],[-.014,-.019,.05],[12711679,9231341,5872329,4685738,9031662],[ws,Jm,4758745],7);return}if(y==="heart"||v==="mate"){let be=N.at(N.chest);if(d(l(be,t?.04:.21+.126*ya(_/.31),t?.44:.068+.122*ya(_/.27),.22),_,t?1.62:1.18),!Q)return}if(y==="stars"||Q){let be=xa(_,.49,.87);for(let _e=0;_e<5;_e++){let W=_*9+_e*bf/5;u("star",$(.198*$i(W),.19+.051*Ht(W)),be*(.071+.016*Ht(W)),W*1.2,16149286)}if(y==="stars")return}if(y==="snow"||y==="breath"){let be=y==="breath",_e=be?15:32;for(let W=0;W<_e;W++){let ae=(_+W*.61803)%1,se=W*2.4,De=be?N.at(N.head,.033*Ht(se),.019+.178*ae,.207+.213*ae):P.clone().add(Zi(.52*$i(se),w[0]==="b"?ae*1.38:1.38*(1-ae),.48*Ht(se))),Ie=be?.029+.054*ae:.004+.003*(W%3);g(De,Ie,Ie*(be?.76:1.56),se+_*4,be?13495039:S,Ht(Ei*ae)*(be?.18*xa(_,.12,.76):.76))}return}let ie=v==="ready"?.12:y==="castle"?.51:v==="jump"?.72:y==="shards"?.53:v==="brace"?.26:M==="bishop"&&xf(v)?.502:.5;if(["ring","frost","castle"].includes(y))for(let be=0;be<3;be++){let _e=mr((_-ie+.021-be*.045)/.32);_e>0&&_e<1&&b(q.clone().add(Zi(0,.016*be,0)),.063+Math.sqrt(_e)*(y==="frost"?.79:.54),(.019-.006*be)*(1-.55*_e),be===1?ws:S,.94*(1-_e))}let ge=["shine","spark","arc"].includes(y)?N.pair(v)[1]:y==="shards"||y==="joy"?F:q;M==="bishop"&&xf(v)&&(ge=N.at(N.grip,0,.056,.075)),M==="rook"&&v==="frost"&&(ge=N.at(N.head,0,0,.192));let Be=M==="bishop"&&v==="sweep"?[.317,.693]:["dust","speed"].includes(y)&&!xf(v)?[.18,.54]:[ie];for(let be of Be)for(let _e=0;_e<34;_e++){let W=(_-be+.022-_e%5*.01)/.336;if(W<=0||W>=1)continue;let ae=_e*2.4,se=W*(.209+_e%8*.04),De=(.006+_e%6*.0022)*Ht(W*Ei),Ie=ge.clone().add(Zi($i(ae)*se,Ht(W*Ei)*(.048+_e%7*.043),Ht(ae)*se)),He=y==="shards"?_e%2?11096106:16363349:["spark","joy","shine"].includes(y)?Go:_e%4?S:ws;g(Ie,De,De*(y==="shards"?4:y==="frost"?3.2:1.93),ae+W*3,He,.93),y==="shine"&&_e%5===1&&g(Ie,De*.57,De*3,ae+W*3+Ei/2,ws)}}return{draw:p,begin:c,finish:()=>n.finish()+i.finish()}}function ng(s,e){let t=["heart","pieces"].map(n=>{let i=e.find(a=>a.name===n),r=s.clipAction(i).reset().setLoop(oi,1).play();return r.clampWhenFinished=!0,r.paused=!0,r});return(n,i=1)=>{let r=ya((n-.302)/.153);t.forEach((a,o)=>{a.time=(o?mr((n-.091)/.909):n)*a.getClip().duration*.99999,a.setEffectiveWeight(i*(o?r:1-r))}),s.update(0)}}var yf=new WeakMap;function ig(s){return(yf.get(s)||s.tracks.find(e=>e.name==="root.position")).createInterpolant()}function sg(s,e,t){if(e.endsWith("knight"))return;let n=t.getObjectByName("root");if(n)for(let i of s){if(yf.has(i))continue;let r=/king|queen/.test(e)&&["guard","watch","doze"].includes(i.name);if(!r&&!["march","dash","long","short","side","jump"].includes(i.name))continue;let a=i.tracks.find(h=>h.name==="root.position");if(!a)continue;yf.set(i,a);let o=r?[1]:[0,2];if(!a.values.some((h,u)=>o.includes(u%3)&&h!==0))continue;let c=new Set(n.parent.children.filter(h=>h.isBone).map(h=>h.name+".position")),l=a.createInterpolant();i.tracks=i.tracks.map(h=>{if(!c.has(h.name))return h;let u=h.clone();for(let f=0;f<h.times.length;f++){let d=l.evaluate(h.times[f]);for(let g of o)u.values[f*3+g]=h===a?0:h.values[f*3+g]-d[g]}return u})}}var gM={dash:[11,25,39],march:[15,34,54],side:[16,35,55]},vf=s=>s<=0?0:s>=1?1:s*s*(3-2*s);function Mf(s,e,t,n,i){let r=new Io(t,n),a=new I,o=0;for(let c of s.values())c===e||c===i||(r.closestPointToPoint(c.node.position,!0,a),!(a.distanceTo(c.node.position)>.84)&&(c.node.updateMatrixWorld(!0),o=Math.max(o,new xn().setFromObject(c.model,!0).max.y+.045)));return o}var bM={march:[8,44,53],dash:[9,52,63],side:[8,46,55]},_M={march:[.004,.01,.018,.029,.042,.056,.073,.09,.109,.127,.146,.165,.182,.198,.211,.222,.23,.235,.237,.235,.23,.222,.21,.197,.181,.164,.145,.126,.107,.089,.072,.055,.041,.028,.017,.009,.004],dash:[.002,.005,.011,.018,.026,.036,.047,.059,.072,.086,.1,.115,.129,.144,.158,.171,.183,.194,.203,.21,.215,.218,.219,.218,.214,.208,.201,.191,.18,.168,.154,.14,.126,.111,.096,.082,.068,.055,.044,.033,.024,.016,.009,.004],side:[.003,.008,.017,.027,.04,.055,.072,.091,.11,.131,.151,.172,.191,.21,.227,.241,.252,.261,.266,.268,.266,.26,.251,.24,.225,.208,.19,.17,.149,.129,.108,.089,.071,.054,.039,.026,.016,.008,.003]};function sh(s,e,t,n=!1){let[i,r,a]=(n?bM:gM)[e],o=(s*a-i)/(r-i),c=n?_M[e]:{dash:[0,.043,.085,.135,.171,.197,.217,.238,.253,.257,.238,.186,.103,.042,0],march:[0,.019,.052,.077,.108,.13,.148,.161,.17,.181,.194,.206,.216,.222,.22,.195,.133,.092,.052,0],side:[0,.01,.048,.082,.119,.158,.191,.218,.239,.257,.275,.288,.295,.294,.286,.261,.211,.131,.092,0]}[e],l=Math.min(r-i-1,Math.max(0,s*a-i)),h=Math.floor(l),u=c[h]+(c[h+1]-c[h])*(l-h);return[vf((o-.12)/.76),Math.max(0,t-u)*vf(o/.26)*vf((1-o)/.26)]}var rg=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),v=0;v<p.length;++v){var _=p.charCodeAt(v);x[v]=_>96?_-97:_>64?_-39:_+4}for(var A=0,v=0;v<p.length;++v)x[A++]=x[v]<60?n[x[v]]:(x[v]-60)*64+x[++v];return x.buffer.slice(0,A)}function c(p,x,v,_,A,T,w){var E=p.exports.sbrk,M=_+3&-4,y=E(M*A),S=E(T.length),P=new Uint8Array(p.exports.memory.buffer);P.set(T,S);var N=x(y,_,A,S,T.length);if(N==0&&w&&w(y,M,A),v.set(P.subarray(y,y+_*A)),E(y-E(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(v){var _=v.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function g(p){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),v=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(v),A=u.length;A<p;++A)u[A]=d(_);for(var A=p;A<u.length;++A)u[A].object.postMessage({});u.length=p,URL.revokeObjectURL(_)}function b(p,x,v,_,A){for(var T=u[0],w=1;w<u.length;++w)u[w].pending<T.pending&&(T=u[w]);return new Promise(function(E,M){var y=new Uint8Array(v),S=++f;T.pending+=p,T.requests[S]={resolve:E,reject:M},T.object.postMessage({id:S,count:p,size:x,source:y,mode:_,filter:A},[y.buffer])})}function m(p){var x=p.data;if(!x.id)return self.close();self.ready.then(function(v){try{var _=new Uint8Array(x.count*x.size);c(v,v.exports[x.mode],_,x.count,x.size,x.source,v.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:_},[_.buffer])}catch(A){self.postMessage({id:x.id,count:x.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,x,v,_,A){c(r,r.exports.meshopt_decodeVertexBuffer,p,x,v,_,r.exports[l[A]])},decodeIndexBuffer:function(p,x,v,_){c(r,r.exports.meshopt_decodeIndexBuffer,p,x,v,_)},decodeIndexSequence:function(p,x,v,_){c(r,r.exports.meshopt_decodeIndexSequence,p,x,v,_)},decodeGltfBuffer:function(p,x,v,_,A,T){c(r,r.exports[h[A]],p,x,v,_,r.exports[l[T]])},decodeGltfBufferAsync:function(p,x,v,_,A){return u.length>0?b(p,x,v,h[_],l[A]):a.then(function(){var T=new Uint8Array(p*x);return c(r,r.exports[h[_]],T,p,x,v,r.exports[l[A]]),T})}}})();function ag(s,e,t){let n=new Set,i=null;function r(){let u=i;return i=null,u?.locked&&(e.enableRotate=u.rotate,e.enableZoom=u.zoom,s.style.cursor=""),u?.dragging&&t.clear(),u}function a(){r()?.dragging&&t.reset()}function o(u){if(n.add(u.pointerId),n.size>1||u.isPrimary===!1){a();return}if(u.button!==0||!t.available())return;let f=t.pick(u.clientX,u.clientY),d=t.moves(f),g=i={id:u.pointerId,x:u.clientX,y:u.clientY,square:f,moves:d,touch:u.pointerType==="touch",locked:d.length>0,dragging:!1};g.locked&&(g.rotate=e.enableRotate,g.zoom=e.enableZoom,e.enableRotate=e.enableZoom=!1,s.style.cursor="grabbing")}function c(u){let f=i;if(!(!f||f.id!==u.pointerId)){if(!f.dragging){if(Math.hypot(u.clientX-f.x,u.clientY-f.y)<(f.touch?7:4))return;if(!f.locked||!t.available()){r();return}f.dragging=!0,t.lift(f.square,f.moves,f.touch)}f.to=t.hover(u.clientX,u.clientY)}}function l(u){if(n.delete(u.pointerId),i?.id!==u.pointerId)return;c(u);let f=r();if(f){if(!t.available()||f.dragging&&!f.to){f.dragging&&t.reset();return}f.dragging?t.drop(f.to):t.tap(f.square)}}function h(u){n.delete(u.pointerId),i?.id===u.pointerId&&a()}return s.addEventListener("pointerdown",o,!0),s.addEventListener("pointermove",c,!0),s.addEventListener("pointerup",l,!0),s.addEventListener("pointercancel",h,!0),s.addEventListener("lostpointercapture",h,!0),s.addEventListener("contextmenu",u=>u.preventDefault()),{cancel:a,interrupt(){a(),n.clear()}}}function Ts(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new bt,l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=og(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let b=0;b<a[h].length;++b)d.push(a[h][b][f]);let g=og(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function og(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new mt(a,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let b=h.getComponent(f,g);o.setComponent(f+u,g,b)}}else a.set(h.array,c);c+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function Sf(s,e){if(e===Vu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===pa||e===zo){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===pa)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Es=(...s)=>new I(...s),{sin:Dt,cos:Ci,PI:Ct,max:gr,min:rh,abs:zT}=Math,Tf=2*Ct,Ri=s=>gr(0,rh(1,s)),xM=s=>Ri(s)**2*(3-2*Ri(s)),At=(s,e,t)=>xM((s-e)/(t-e)),qo=s=>new Mt({color:s}),wa=s=>new Tn({color:s,roughness:.72,flatShading:!0}),Vn=wa(14984287),ah=wa(4596777),cg=wa(8540215),Sa=qo(16764276),Ai=qo(16774350),Vo=qo(9168895),Wo=qo(16746558),oh=wa(2507862);function Xt(s,e,t,n=0,i=0,r=0){let a=new at(e,t);return s.add(a),a.position.set(n,i,r),a}function Ji(s,e,t,n,i){return Xt(s,new aa(t-n,t,96).rotateX(-Ct/2),e,0,i)}function br(s,e,t,n,i){return Xt(s,new _i(t,t,i,80),e,0,n-i/2)}function yM(s,e,t,n,i,r){let a=[];for(let o=0;o<t;o++){let c=o*Tf/t;a.push(new si(i).scale(.61,.15,o%4?1:1.55).translate(0,n,e).rotateY(c))}return Xt(s,Ts(a),r)}function wf(s,e,t,n){Ji(s,Vn,e,.017,t),Ji(s,n,e-.036,.006,t+.002),Ji(s,Vn,e-.15,.009,t),yM(s,e-.095,48,t,.039,n)}function vM(s){br(s,ah,1.98,-.015,.27),br(s,Vn,1.998,-.052,.018),br(s,Vn,1.986,-.236,.008);let e=new Map;for(let n=0;n<20;n++){let i=[5649196,6306352,6963506,5649196,7554355][n%5];e.has(i)||e.set(i,[]);let r=new aa(.55,1.975,6,1,Tf*n/20,.313).rotateX(-Ct/2);e.get(i).push(r)}for(let[n,i]of e)Xt(s,Ts(i),wa(n));br(s,oh,.555,0,.03),wf(s,1.956,.004,Vn),wf(s,.556,.003,Vn);let t=[];for(let n=0;n<8;n++)t.push(new si(1).scale(.052,.006,.178).translate(0,.005,.185).rotateY(n*Ct/4));Xt(s,Ts(t),Vn)}function va(s,e,t,n){let i=new bt,r=new si(1).attributes.position,a=r.count*3,o=new Float32Array(a*t),c=new mt(o,3).setUsage(Ss);i.setAttribute("position",c);let l=Xt(s,i,e);l.frustumCulled=!1;let h=f=>{let d=Dt(f*78.233+n*37.31)*43758.5453;return d-Math.floor(d)},u=Array.from({length:t},(f,d)=>({v:Es(),a:(d+n)*2.39996,u:h(d*2),t:h(d*2+1)}));return{o:l,particles:u,draw(f){let d=0;for(let g of u){let b=f(g);if(!b||b[3]<=0)continue;let[m,p,x,v,_,A=1]=b,T=Ci(_),w=Dt(_);for(let E=0;E<r.count;E++){let M=r.getX(E)*.55*v,y=r.getY(E)*v*A;o[d++]=m+M*T-y*w,o[d++]=p+y*T+M*w,o[d++]=x+r.getZ(E)*.41*v}}i.setDrawRange(0,d/3),c.needsUpdate=!0}}}function Ma(s,e){let t=s.clips.find(r=>r.name===e);if(!t)throw Error(s.key+" / "+e);let n=s.idle.mixer;n.stopAllAction();let i=n.clipAction(t).reset().setEffectiveWeight(1).setLoop(oi,1);return i.clampWhenFinished=!0,i.play(),r=>{i.paused=!1,n.setTime(Ri(r)*t.duration*.9999),s.inPlace||(s.root.position.x=s.root.position.z=0)}}var MM={pawn:["thrust","slash","cleave","sweep","frost"],queen:["frost","thrust","cleave","sweep","slash"],rook:["ram","slash","cleave","sweep","frost"],bishop:["slash","cleave","frost","thrust","sweep"],knight:["thrust","sweep","cleave","slash","frost"],king:["cleave","thrust","slash","sweep","frost"]},SM={pawn:.23,queen:.29,king:.32,bishop:.25,rook:.48,knight:.49},wM={pawn:.33,queen:.62,king:.64,bishop:.48,rook:.38,knight:.54};function TM(s,e){let t=new bt,n=new mt(new Float32Array(144),3);t.setAttribute("position",n);for(let o=0,c=[];o<23;o++){let l=o*2;c.push(l,l+1,l+2,l+2,l+1,l+3),o===22&&t.setIndex(c)}let i=e.clone();i.side=Jt,i.transparent=!0,i.opacity=.7,i.depthWrite=!1;let r=Xt(s,t,i);r.frustumCulled=!1;let a=[];return(o,c,l)=>{if(!l){a=[],t.setDrawRange(0,0);return}o<a.at(-1)?.t&&(a=[]),a.push({t:o,p:c}),a=a.filter(h=>h.t>=o-.142).slice(-24);for(let h=0;h<a.length;h++){let u=a[h].p,f=l*(1-(o-a[h].t)/.142);n.setXYZ(2*h,u.x,u.y,u.z),n.setXYZ(2*h+1,u.x-f*.51,u.y-f,u.z-.013)}t.setDrawRange(0,6*gr(0,a.length-1)),n.needsUpdate=!0}}function Ef(s){let e=s.getObjectByName("impact-light");return e||(e=new xs(16764276,0,1.9,1.5),e.name="impact-light",s.add(e)),e}function lg(s,e,t,n,i){let r=new Rt,a=e.node.position.clone(),o=t.node.position.clone(),c=o.clone().sub(a),l=c.length(),h=-Math.atan2(c.z,c.x);r.name="field-fight",r.position.copy(o),r.rotation.y=h,s.add(r),r.updateMatrixWorld(!0);let u=e.node.rotation.y-h,f=t.node.rotation.y-h,d=(ne,K,re)=>ne+re*Math.atan2(Dt(K-ne),Ci(K-ne)),g=e.key[0]==="w"?Vo:Wo,b=Ef(s);b.color.copy(g.color),r.add(e.node,t.node);let m=e.key.slice(1),p=t.key.slice(1),x=MM[m][n%5],v=Ma(e,x),_=Ma(t,n%2?"brace":"block"),A=m==="bishop",T=m==="queen",w=A||T,E=m==="knight";e.node.updateMatrixWorld(!0);let M=ih(e.model,e.key),y=()=>r.worldToLocal(M.pair(x)[1]),S=e.key==="bknight"?{thrust:.45833,cleave:.556,sweep:.55,slash:.554,frost:.556}[x]:A?x==="sweep"?.79:.674:T?.678:m==="king"?{slash:.53,sweep:.57,thrust:.54,cleave:.53,frost:.5}[x]:m==="rook"?.512:E?x==="frost"?.56:.536:.535,P=A&&x==="sweep"?2.43:w?1.99:1.75,N=0,F=wM[p],q=SM[p],B=w?l:rh(l,q+{pawn:x==="thrust"?.49:.416,knight:e.key==="bknight"?{thrust:.563,cleave:.556,sweep:.525,slash:.46,frost:.48}[x]:x==="sweep"?.51:.664,rook:.536,king:{slash:.57,sweep:.62,thrust:.79,cleave:.85,frost:.85}[x]}[m]),Q=w?l:rh(l,gr(B+.12,.93)),k=l-Q,$=E&&k>.14?.88:k>.14?.23+k*.117:0,ie=Es(N-q*.85,F,.025),ge=new Rt;r.add(ge);let Be=new Rt;ge.add(Be),Xt(Be,new _i(.008,.009,.32,7),Vn,0,-.165),Xt(Be,new uo(.035,.088,5),Ai),Xt(Be,new _i(.029,.032,.066,4),g,0,-.288);let be=Xt(ge,new vo(.088,0),g);Xt(be,new si(.124,0),Ai);let _e=Ji(ge,Ai,1,.04,.025),W=Ji(ge,g,1,.08,.019),ae=TM(ge,g),se=va(ge,Ai,24,1),De=[va(ge,t.key[0]==="b"?Wo:Vo,49,1),va(ge,Sa,48,3),va(ge,Ai,32,5)],Ie=Xt(ge,new si(1),Ai),He=new Rt;ge.add(He);for(let ne=0;ne<9;ne++){let K=new si(1).scale(.013,.18+ne%3*.07,.009).translate(0,.26,0).rotateZ(ne*Tf/9);Xt(He,K,ne%2?g:Ai)}let _t=Es(0,1,0),Ue=Es(),D=Es(),Ge=Es(),Se=e.key==="bknight"?{thrust:.281,cleave:.494,slash:.247,frost:.506,sweep:0}[x]:m==="knight"&&x!=="sweep"?.65:m==="pawn"?-.08:m==="king"?{slash:-.73,sweep:-.645,thrust:-.2,cleave:.052,frost:0}[x]:0;function je(ne){let K=At(ne,.28,S)-At(ne,gr(S,.62),.93);v(ne),e.node.rotation.y=d(u,Ct/2+Se*K,At(ne,0,.24)),e.node.position.set(-Q+(Q-B)*K,0,0),e.shade.position.y=.008-e.node.position.y,e.node.updateMatrixWorld(!0)}function Fe(ne){_(.07+.51*At(ne,.05,S)),t.node.rotation.y=d(f,-Ct/2,At(ne,0,.25)),t.node.position.set(0,0,0),t.node.updateMatrixWorld(!0)}je(S),Fe(S);let ft=y(),Ee=Xt(ge,new _i(.003,.014,1,6),g);if(Ee.visible=!1,w){let ne=1/0,K=Es(),re=ie.clone();t.model.traverse(Re=>{if(Re.isMesh)for(let Me=0;Me<Re.geometry.attributes.position.count;Me++){Re.getVertexPosition(Me,K).applyMatrix4(Re.matrixWorld),r.worldToLocal(K);let me=K.distanceToSquared(re);me<ne&&(ne=me,ie.copy(K))}})}if(!w){let ne=1/0,K=Es();t.model.traverse(re=>{if(re.isMesh)for(let Re=0;Re<re.geometry.attributes.position.count;Re++){re.getVertexPosition(Re,K).applyMatrix4(re.matrixWorld),r.worldToLocal(K);let Me=K.distanceToSquared(ft);Me<ne&&(ne=Me,ie.copy(K))}})}let $e=new Map;for(let ne of A&&x==="sweep"?[.317,.693]:[.502])je(ne),$e.set(ne,y().clone());Ge.copy($e.values().next().value);let xt=[],gt=0;t.model.traverse(ne=>{ne.isMesh&&(gt+=ne.geometry.attributes.position.count,xt.push({o:ne,total:gt}))});for(let ne of De)for(let K of ne.particles){let re=Math.floor(gt*K.u),{o:Re,total:Me}=xt.find(me=>re<me.total);Re.getVertexPosition(Re.geometry.attributes.position.count+re-Me,K.v).applyMatrix4(Re.matrixWorld),r.worldToLocal(K.v)}let L=Ji(ge,g,.462,.027,.016);L.position.x=N;let R=[],G=0,ee=!1,ce=!1,J=null;$?(J=Ma(e,e.key==="bknight"||l>1.8?"dash":"march"),Ne(0)):(je(0),Fe(0));function Ne(ne){J(ne);let[K,re]=E?sh(ne,l>1.8||e.key==="bknight"?"dash":"march",e.extra||0,e.key==="wknight"):[ue(ne),0];e.node.position.set(-l+K*k,re,0),e.shade.position.y=.008-e.node.position.y,e.node.rotation.y=d(u,Ct/2,At(ne,0,.48)),Fe(0),ge.visible=!1}function ue(ne){return ne*ne*(3-2*ne)}function Ae(ne){ge.visible=!0;let K=ne<S*.84?ne/.84:S+(1-S)*Ri((ne-S*.84)/(1-S*.84)),re=(ne-S*.84)*P,Re=gr(0,re),Me=At(re,0,.17),me=At(re,.125,.43);re>=0&&!ee&&(ee=!0,i()),A&&x==="sweep"&&K>=.447&&!ce&&(ce=!0,i(.48)),je(K),Fe(K);let Ve=y();if(Ee.visible=!w&&re>-.09&&re<.087,Ee.visible){let te=At(re,-.09,0),ye=ie.clone().sub(Ve);Ee.position.copy(Ve).addScaledVector(ye,.5*te),Ee.scale.set(1,te*ye.length(),1),Ee.quaternion.setFromUnitVectors(_t,ye.normalize())}t.node.position.x+=.115*Me,t.node.position.y+=.125*Me+.37*me,t.node.rotation.z=-.42*Me,t.node.rotation.x=-.15*Me,t.node.scale.setScalar(1-.998*me),t.node.visible=me<1,t.shade.visible=re<.04,L.visible=re<.43,L.scale.setScalar(.85+.07*Dt(K*12)+me*.25);let U=x==="sweep"&&A?K<.49?.317:.693:.502,he=U===.317?.447:S,de=Ri((K-U)/(he-U)),Pe=A&&x==="sweep"&&K>=.49;if(A&&(M.arrow.visible=K<U&&(!Pe||K>.49)),Be.visible=A&&K>=U&&K<he,be.visible=T&&K>.12&&K<S,w){K<U?D.copy(Ve):D.copy($e.get(U)||Ge);let te=(T?.19:x==="cleave"?.24:.045)+gr(0,l-2)*.12,ye=D.clone().lerp(ie,de);ye.y+=te*4*de*(1-de),Ue.subVectors(ie,D),Ue.y+=4*te*(1-2*de),Be.quaternion.setFromUnitVectors(_t,Ue.normalize()),Be.position.copy(ye).addScaledVector(Ue,rh(.337,D.distanceTo(ie)*.63)*(1-de)),be.position.copy(ye),be.rotation.set(K*9,0,K*12),be.scale.setScalar(At(K,.1,.38)),ae(K,A?Be.position.clone():ye,K>U&&K<he?A?.026:.115:0)}if(!A&&K>.201&&K<S+.135)for(R.push([...M.pair(x),K]);R.length>26||R[0][2]<K-.13;)R.shift();e.duelCue={id:x,t:K,arc:R},t.duelCue=re<.04&&n%2?{id:"brace",t:.07+.51*At(K,.05,S)}:null;let fe=re<0?0:1-At(re,.024,.224);b.position.copy(re<0?Ve:ie),b.position.z+=.21,r.localToWorld(b.position),b.intensity=fe*1.35+(T?.24:0),Ie.visible=He.visible=fe>0,Ie.position.copy(ie),Ie.scale.setScalar(.139*fe),He.position.copy(ie),He.position.z+=.12,He.scale.setScalar(fe*(.8+Re*6));for(let[te,ye]of[_e,W].entries()){let ze=Ri((re-.05*te)/.54);ye.visible=ze>0&&ze<1,ye.position.x=ie.x,ye.scale.setScalar(.055+.72*(1-(1-ze)**3)),ye.position.y=.018+ze*.08}se.draw(({u:te,t:ye,a:ze})=>{let st=Re*(.8+te*1.85);return re<0?null:[ie.x+Ci(ze)*st,ie.y+Dt(ze)*st+.57*st-2.6*Re*Re,ie.z+.24*Dt(ze*7)*st,.033*(1-At(Re,.09,.38+ye*.19)),ze-Ct/2,1.7]});for(let te of De)te.draw(({v:ye,u:ze,t:st,a:ct})=>{let j=Ri((re-.08-.14*st)/(.49+ze*.36)),Bt=.37*Dt(j*Ct)*(.6+st),tn=ct+j*2.7;if(!(j<=0||j>=1))return[ye.x+.139+Ci(tn)*Bt+.16*j,ye.y+.1+j*(.65+.54*st)+Dt(Ct*j)*(.21+.21*Dt(ct)),ye.z+Bt*Dt(tn),(.026+.024*ze)*At(j,0,.14)*(1-At(j,.31,1)),ct+j*7,1+.63*st]})}return{id:x,duration:P+$,impact:$+S*.84*P,contact:ft,target:ie,step(ne){return G+=ne,G<$?(Ne(G/$),!1):(J&&(u=Ct/2,J=null,v=Ma(e,x)),Ae(Ri((G-$)/P)),G<P+$?!1:(r.updateMatrixWorld(!0),s.attach(e.node),s.attach(t.node),e.node.rotation.set(0,h+Ct/2,0),e.duelCue=t.duelCue=null,A&&(M.arrow.visible=!0),r.removeFromParent(),EM(r),b.intensity=0,!0))}}}function EM(s){let e=new Set;s.traverse(t=>{t.isMesh&&(t.geometry.dispose(),e.add(t.material))}),e.forEach(t=>{[Vn,ah,cg,Sa,Ai,Wo,Vo,oh].includes(t)||t.dispose()})}function AM(s,e,t,n,i,r){let a=t.key.slice(1),o=Ma(e,"ready"),c=Ma(t,a==="queen"?"hello":a==="knight"?"honor":"salute"),l=new Rt;s.add(l),br(s,wa(1054503),.576,.017,.007),Ji(s,Sa,.59,.018,.019),br(l,Vn,.547,0,.08),br(l,ah,.532,.007,.036),wf(l,.524,.014,i);let h=[-1,1].map(m=>{let p=new Rt;s.add(p),Xt(p,new ho(.537,36,m===1?-Ct/2:Ct/2,Ct).rotateX(-Ct/2),oh),Xt(p,new bi(.012,.008,1.05),Vn,m*.008,0);for(let x=-2;x<=2;x++)Xt(p,new si(.034),Sa,m*.063,0,x*.16);return p}),u=Ji(s,i,.58,.04,.031),f=va(s,Sa,56,1),d=va(s,i,47,3),g=Ji(s,Ai,.52,.014,.028),b=[];for(let m=0;m<16;m++){let p=qo(m%2?16768417:i.color);p.transparent=!0,p.depthWrite=!1;let x=Xt(s,new _i(.005,.022,1,4),p,.513*Dt(m*Ct/8),0,.513*Ci(m*Ct/8));b.push(x)}return{id:"lift",duration:3.58,render(m){let p=At(m,.124,.396),x=At(m,.49,.763),v=1-p+x,_=-1.52*(1-v)+.046+.036*Dt((m-.763)*68)*+(m>.763)*(1-At(m,.763,.84));l.position.y=_;let A=At(m,.348,.417)-At(m,.463,.527);h.forEach((w,E)=>{w.visible=A>0,w.position.set((E?1:-1)*.52*(1-A),.031,0),w.scale.x=A}),e.node.visible=m<.44,t.node.visible=!e.node.visible,o(At(m,0,.39)),c(At(m,.546,.987));for(let w of[e,t])w.node.position.set(0,_+.008,0),w.node.rotation.y=(w===e?.32:-.24)+.2*Dt(m*Ct*2),w.shade.visible=v>.99;let T=At(m,.266,.446)-At(m,.733,.944);u.scale.setScalar(1+.036*Dt(36*m)),g.position.y=.045+1.55*At(m,.45,.86),g.visible=m>.447&&m<.857,g.scale.setScalar(.962+.1*Dt(m*10)),r.position.set(.03,.38,.42),r.intensity=.11+T*.82,b.forEach((w,E)=>{w.visible=T>.01,w.scale.y=(.46+.33*Dt(m*12+E*3.1))*T,w.position.y=w.scale.y*.5+.03,w.material.opacity=T*.51});for(let w of[f,d])w.draw(({a:E,t:M,u:y})=>{let S=Ri((m-.27-.327*M)/(.27+.163*y));if(S<=0||S>=1)return;let P=.476+.15*Dt(S*Ct)+.14*y,N=E+2.35*S;return[Dt(N)*P,.062+S*(1.12+.55*y),Ci(N)*P,(.015+.025*y)*Dt(S*Ct),Dt(E+5*S)*.44,1.39]});return{x:0,y:.587,z:2.08+.31*T,shake:0}}}}function hg(s,e,t,n,i,r,a=0){let o=new $s,c=new Ut(26,1,.05,60),l=n==="lift";o.background=s;let h=new Rt;o.add(h),vM(h),o.add(new rr(16775403,15518633,1.54));for(let[p,x,v,_,A]of[[16769986,2.1,-3,5,4],[10349311,2.38,1,3,-4],[16756830,.92,-3,1,-2]]){let T=new qi(p,x);T.position.set(v,_,A),o.add(T)}let u=i[0]==="w"?Vo:Wo,f=new xs(u.color,0,2.25,1.3);o.add(f);let d=e(i),g=e(r);o.add(d.node,g.node);let b=AM(h,d,g,a,u,f),m=0;const anchor=movie?[kt.getAzimuthalAngle(),kt.getPolarAngle(),kt.getDistance()]:null;return{scene:o,camera:c,kind:n,id:b.id,duration:b.duration,step(p,x=1){m+=p;let v=Ri(m/b.duration),{x:_,y:A,z:T,shake:w}=b.render(v),E=l?-.26+.52*v:-.126+.23*v,M=5.1,y=l?.225+.11*Dt(Ct*v):.21+.038*Ci(Ct*v);if(anchor){E+=kt.getAzimuthalAngle()-anchor[0];y=ci.clamp(y+anchor[1]-kt.getPolarAngle(),-.18,1.35);c.zoom=ci.clamp(anchor[2]/kt.getDistance(),.66,2.4)}c.aspect=x||1;let S=gr(l?2.16:2.25,T/c.aspect);return c.fov=Math.atan(S/(2*M))*360/Ct,c.position.set(_+M*Dt(E)*Ci(y)+w,A+M*Dt(y)+w*.35,M*Ci(y)*Ci(E)),c.lookAt(_,A,0),c.updateProjectionMatrix(),c.updateMatrixWorld(),v},dispose(){t(d),t(g);let p=new Set;h.traverse(x=>{x.isMesh&&(x.geometry.dispose(),p.add(x.material))}),p.forEach(x=>{[Vn,ah,cg,Sa,Ai,Wo,Vo,oh].includes(x)||x.dispose()}),f.dispose()}}}function ug(s,e,t,n,i){if(!e||!t)return;let r=t<450&&e>t,a=e<=860&&!r,o=r?Math.min(135,e*.19):Math.max(9,e*.022),c=r?6:a?69:90,l=r?16:a?82:36,h=0,u=-1/0,f=1/0,d=Math.sin(n),g=Math.cos(n),b=Math.sin(i),m=Math.cos(i);for(let x of[-1,1])for(let v of[-1,1])for(let[_,A]of[[4.34,-.33],[4.34,0],[4.02,classic?1.69:1.22]]){let T=_*x,w=_*v,E=T*d+w*g,M=23.5-m*E-b*(A-.25),y=(T*g-w*d)/M,S=((A-.25)*m-E*b)/M;h=Math.max(h,Math.abs(y)),f=Math.min(f,S),u=Math.max(u,S)}let p=Math.min(Math.max(100,e-2*o)/(2*h),Math.max(100,t-c-l)/(u-f));s.fov=Math.atan(.5*t/p)*360/Math.PI,s.setViewOffset(e,t,0,(l-c-p*(f+u))*.5,e,t)}var RM=[[.12,.68,.42,.91,.02,.57,.32,.84],[.52,.21,.81,.35,.75,.07,.95,.63],[.87,.43,.17,.73,.32,.59,.03,.84],[.37,.01,.66,.23,.56,.92,.47,.15]];function CM(s){return s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)}function Af(s,e,t,n,i,r=()=>!0){let a=[0,1,6,7].indexOf(i)>=0?[0,1,6,7].indexOf(i):i%4,o=RM[a][n],c=t.slice(1),l=(1+n+8*i)*193939;function h(){return l=l*16807%2147483647,l/2147483647}sg(e,t,s);let u=new Co(s),[f,d,g]=["guard","watch",e.some(y=>y.name==="doze")?"doze":{pawn:"ready",knight:"honor",bishop:"grumble",queen:"hello"}[c]].map(y=>u.clipAction(e.find(S=>S.name===y)));if(!d||!g)throw Error(window.lcText("Неполный набор движений ")+t);f.play(),f.time=h()*f.getClip().duration,f.timeScale=.9+.19*h();let b=["queen","king","knight","rook"].includes(c),m=(n+a*3+(n>>1))%(b?3:2),p=null,x=0,v=0,_=0,A=1,T=0;function w(y){let S=m++%(b?3:2)===1;!y&&S&&g.getClip().name==="doze"&&!r()&&(S=!1),p=y||(S?g:d),A=S?c==="pawn"?.69+.14*h():.89+.15*h():.95+.26*h(),y&&(A=1.15),_=p.getClip().duration/A,T=Math.min(.32*_,.33),p.reset().setLoop(oi,1).play(),p.clampWhenFinished=!0,p.paused=!0,v=0}function E(y){if(p?(v+=y,v>=_&&(p.stop(),p=null,f.setEffectiveWeight(1),x=(c==="pawn"?2.35:1.85)+h()*2.2)):(x-=y)<=0&&(w(),v=-x),p){let S=CM(Math.min(v,_-v)/T);f.setEffectiveWeight(1-S),p.setEffectiveWeight(S),p.time=v*A}u.update(y)}o<.48?(w(),v=_*(.055+.89*o/.48)):x=.05+3.45*(o-.48)/.52,E(0);function M(y){let S=e.find(P=>P.name===y);!S||S===f.getClip()||(p?.stop(),w(u.clipAction(S)))}return{update:E,mixer:u,react:M,get progress(){return p?v/_:f.time/f.getClip().duration},get current(){return p?.getClip().name||"guard"}}}var fg={type:"change"},Cf={type:"start"},pg={type:"end"},ch=new gi,dg=new Sn,PM=Math.cos(70*ci.DEG2RAD),jt=new I,Rn=2*Math.PI,wt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Rf=1e-6,lh=class extends Lo{constructor(e,t=null){super(e,t),this.state=wt.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ys.ROTATE,MIDDLE:ys.DOLLY,RIGHT:ys.PAN},this.touches={ONE:vs.ROTATE,TWO:vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new $t,this._lastTargetPosition=new I,this._quat=new $t().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ca,this._sphericalDelta=new ca,this._scale=1,this._panOffset=new I,this._rotateStart=new xe,this._rotateEnd=new xe,this._rotateDelta=new xe,this._panStart=new xe,this._panEnd=new xe,this._panDelta=new xe,this._dollyStart=new xe,this._dollyEnd=new xe,this._dollyDelta=new xe,this._dollyDirection=new I,this._mouse=new xe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=LM.bind(this),this._onPointerDown=IM.bind(this),this._onPointerUp=DM.bind(this),this._onContextMenu=zM.bind(this),this._onMouseWheel=FM.bind(this),this._onKeyDown=OM.bind(this),this._onTouchStart=kM.bind(this),this._onTouchMove=BM.bind(this),this._onMouseDown=NM.bind(this),this._onMouseMove=UM.bind(this),this._interceptControlDown=HM.bind(this),this._interceptControlUp=GM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fg),this.update(),this.state=wt.NONE}update(e=null){let t=this.object.position;jt.copy(t).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===wt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Rn:n>Math.PI&&(n-=Rn),i<-Math.PI?i+=Rn:i>Math.PI&&(i-=Rn),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=jt.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ch.origin.copy(this.object.position),ch.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ch.direction))<PM?this.object.lookAt(this.target):(dg.setFromNormalAndCoplanarPoint(this.object.up,this.target),ch.intersectPlane(dg,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Rf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Rf||this._lastTargetPosition.distanceToSquared(this.target)>Rf?(this.dispatchEvent(fg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Rn/60*this.autoRotateSpeed*e:Rn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){jt.setFromMatrixColumn(t,0),jt.multiplyScalar(-e),this._panOffset.add(jt)}_panUp(e,t){this.screenSpacePanning===!0?jt.setFromMatrixColumn(t,1):(jt.setFromMatrixColumn(t,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(e),this._panOffset.add(jt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;jt.copy(i).sub(this.target);let r=jt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new xe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function IM(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function LM(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function DM(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pg),this.state=wt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function NM(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ys.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=wt.DOLLY;break;case ys.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=wt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=wt.ROTATE}break;case ys.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=wt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=wt.PAN}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(Cf)}function UM(s){switch(this.state){case wt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case wt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case wt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function FM(s){this.enabled===!1||this.enableZoom===!1||this.state!==wt.NONE||(s.preventDefault(),this.dispatchEvent(Cf),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(pg))}function OM(s){this.enabled!==!1&&this._handleKeyDown(s)}function kM(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case vs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=wt.TOUCH_ROTATE;break;case vs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=wt.TOUCH_PAN;break;default:this.state=wt.NONE}break;case 2:switch(this.touches.TWO){case vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=wt.TOUCH_DOLLY_PAN;break;case vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=wt.TOUCH_DOLLY_ROTATE;break;default:this.state=wt.NONE}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(Cf)}function BM(s){switch(this._trackPointer(s),this.state){case wt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case wt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case wt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case wt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=wt.NONE}}function zM(s){this.enabled!==!1&&s.preventDefault()}function HM(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function GM(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var hh=class extends Mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ff(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Zf(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Xi.extractUrlBase(e);a=Xi.resolveURL(l,this.path)}else a=Xi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new oa(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===xg){try{a[ot.KHR_BINARY_GLTF]=new $f(e)}catch(u){i&&i(u);return}r=JSON.parse(a[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new sd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ot.KHR_MATERIALS_UNLIT:a[u]=new Nf;break;case ot.KHR_DRACO_MESH_COMPRESSION:a[u]=new Jf(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:a[u]=new Qf;break;case ot.KHR_MESH_QUANTIZATION:a[u]=new ed;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function VM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Df=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new We(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],rn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new qi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new xs(h),l.distance=u;break;case"spot":l=new Ao(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Qi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Nf=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return Mt}extendParams(e,t,n){let i=[];e.color=new We(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],rn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,pt))}return Promise.all(i)}},Uf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Ff=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xe(o,o)}return Promise.all(r)}},Of=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},kf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Bf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],rn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,pt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},zf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Hf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(o[0],o[1],o[2],rn),Promise.all(r)}},Gf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Vf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new We().setRGB(o[0],o[1],o[2],rn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,pt)),Promise.all(r)}},Wf=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},qf=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:En}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Xf=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},jf=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Yf=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Kf=class{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Zf=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Wn.TRIANGLES&&l.mode!==Wn.TRIANGLE_STRIP&&l.mode!==Wn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let b=new Ke,m=new I,p=new $t,x=new I(1,1,1),v=new Js(g.geometry,g.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&x.fromBufferAttribute(c.SCALE,_),v.setMatrixAt(_,b.compose(m,p,x));for(let _ in c)if(_==="_COLOR_0"){let A=c[_];v.instanceColor=new gs(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);Et.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},xg="glTF",Xo=12,mg={JSON:1313821514,BIN:5130562},$f=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==xg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Xo,r=new DataView(e,Xo),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===mg.JSON){let l=new Uint8Array(e,Xo+a,o);this.content=n.decode(l)}else if(c===mg.BIN){let l=Xo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Jf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=nd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=nd[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Ta[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let b=d.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}u(d)},o,l,rn,f)})})}},Qf=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ed=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},uh=class extends Gi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,b=g-l,m=-2*d+3*f,p=d-f,x=1-m,v=p-f+u;for(let _=0;_!==o;_++){let A=a[b+_+o],T=a[b+_+c]*h,w=a[g+_+o],E=a[g+_]*h;r[_]=x*A+v*T+m*w+p*E}return r}},WM=new $t,td=class extends uh{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return WM.fromArray(r).normalize().toArray(r),r}},Wn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ta={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gg={9728:sn,9729:_n,9984:ml,9985:la,9986:lr,9987:ri},bg={33071:fi,33648:jr,10497:pi},Pf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},As={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qM={CUBICSPLINE:void 0,LINEAR:js,STEP:Xs},If={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function XM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Tn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),s.DefaultMaterial}function _r(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Qi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function jM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function YM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function KM(s){let e,t=s.extensions&&s.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Lf(t.attributes):e=s.indices+":"+Lf(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Lf(s.targets[n]);return e}function Lf(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function id(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ZM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var $M=new Ke,sd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new VM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new To(this.options.manager):this.textureLoader=new Ro(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new oa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return _r(r,o,i),Qi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Xi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Pf[i.type],o=Ta[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new mt(l,a,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Pf[i.type],l=Ta[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,b,m;if(d&&d!==u){let p=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(x);v||(b=new l(o,p*d,i.count*d/h),v=new Qr(b,d/h),t.cache.add(x,v)),m=new ea(v,c,f%d/h,g)}else o===null?b=new l(i.count*c):b=new l(o,f,i.count*c),m=new mt(b,c,g);if(i.sparse!==void 0){let p=Pf.SCALAR,x=Ta[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,A=new x(a[1],v,i.sparse.count*p),T=new l(a[2],_,i.sparse.count*c);o!==null&&(m=new mt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,E=A.length;w<E;w++){let M=A[w];if(m.setX(M,T[w*c]),c>=2&&m.setY(M,T[w*c+1]),c>=3&&m.setZ(M,T[w*c+2]),c>=4&&m.setW(M,T[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=gg[f.magFilter]||_n,h.minFilter=gg[f.minFilter]||ri,h.wrapS=bg[f.wrapS]||pi,h.wrapT=bg[f.wrapT]||pi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==sn&&h.minFilter!==_n,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(b){let m=new Vt(b);m.needsUpdate=!0,f(m)}),t.load(Xi.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Qi(u,a),u.userData.mimeType=a.mimeType||ZM(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new _s,wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new na,wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Tn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ot.KHR_MATERIALS_UNLIT]){let u=i[ot.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new We(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],rn),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,pt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Jt);let h=r.alphaMode||If.OPAQUE;if(h===If.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===If.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Mt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new xe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Mt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Mt){let u=r.emissiveFactor;o.emissive=new We().setRGB(u[0],u[1],u[2],rn)}return r.emissiveTexture!==void 0&&a!==Mt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,pt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Qi(u,r),t.associations.set(u,{materials:e}),r.extensions&&_r(i,u,r),u})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return _g(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=KM(l),u=i[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=_g(new bt,l,t),i[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?XM(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let b=h[d],m=a[d],p,x=l[d];if(m.mode===Wn.TRIANGLES||m.mode===Wn.TRIANGLE_STRIP||m.mode===Wn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new so(b,x):new at(b,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Wn.TRIANGLE_STRIP?p.geometry=Sf(p.geometry,zo):m.mode===Wn.TRIANGLE_FAN&&(p.geometry=Sf(p.geometry,pa));else if(m.mode===Wn.LINES)p=new oo(b,x);else if(m.mode===Wn.LINE_STRIP)p=new Qs(b,x);else if(m.mode===Wn.LINE_LOOP)p=new co(b,x);else if(m.mode===Wn.POINTS)p=new er(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&YM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Qi(p,r),m.extensions&&_r(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&_r(i,u[0],r),u[0];let f=new Rt;r.extensions&&_r(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ut(ci.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ar(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Qi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new Ke;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ao(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],b=d.target,m=b.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],b=u[3],m=u[4],p=[];for(let x=0,v=f.length;x<v;x++){let _=f[x],A=d[x],T=g[x],w=b[x],E=m[x];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let M=n._createAnimationTracks(_,A,T,w,E);if(M)for(let y=0;y<M.length;y++)p.push(M[y])}return new ir(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,$M)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new ta:l.length>1?h=new Rt:l.length===1?h=l[0]:h=new Et,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Qi(h,r),r.extensions&&_r(n,h,r),r.matrix!==void 0){let u=new Ke;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Rt;n.name&&(r.name=i.createUniqueName(n.name)),Qi(r,n),n.extensions&&_r(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof wn||f instanceof Vt)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,c=[];As[r.path]===As.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(As[r.path]){case As.weights:l=xi;break;case As.rotation:l=yi;break;case As.translation:case As.scale:l=vi;break;default:switch(n.itemSize){case 1:l=xi;break;case 2:case 3:default:l=vi;break}break}let h=i.interpolation!==void 0?qM[i.interpolation]:js,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+As[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=id(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof yi?td:uh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function JM(s,e,t){let n=e.attributes,i=new xn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){let h=id(Ta[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,c=new I;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let b=id(Ta[f.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new hn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function _g(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(let a in n){let o=nd[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return lt.workingColorSpace!==rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),Qi(s,e),JM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?jM(s,e.targets,t):s})}function fh(s){let e=new Map,t=new Map,n=s.clone();return yg(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function yg(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)yg(s.children[n],e.children[n],t)}function vg(){let s=document.createElement("canvas"),e=s.getContext("2d"),t=s.width=768,n=s.height=512,i=e.createLinearGradient(0,0,0,n);for(let[l,h]of[[0,"#2c3c4d"],[.31,"#798b96"],[.55,"#8e999f"],[.88,"#414455"],[1,"#272939"]])i.addColorStop(l,h);e.fillStyle=i,e.fillRect(0,0,t,n);let r=7391,a=()=>(r=r*16807%2147483647)/2147483647;for(let l=0;l<4;l++)for(let h=0;h<38*2**l;h++){e.save(),e.translate(a()*t,a()*n),e.rotate((a()-.5)*.23),e.scale((200+a()*260)/2**l,(38+a()*97)/2**l);let u=e.createRadialGradient(0,0,0,0,0,1),f=a()<.54?"215,229,229":"13,33,57";u.addColorStop(0,"rgba("+f+","+.125/(1+l*.27)+")"),u.addColorStop(1,"rgba("+f+",0)"),e.fillStyle=u,e.fillRect(-1,-1,2,2),e.restore()}let o=e.createRadialGradient(t*.5,n*.46,68,t*.5,n*.46,t*.69);o.addColorStop(0,"#0d162400"),o.addColorStop(1,"#051324bc"),e.fillStyle=o,e.fillRect(0,0,t,n);let c=new yn(s);return c.colorSpace=pt,c}function Mg(s,e,t){let n=Math.max(0,-(s*t.x+e*t.z)/Math.max(1,t.length())),i=Math.max(Math.abs(s),Math.abs(e))*.7+Math.hypot(s,e)*.3,r=Math.max(0,Math.min(1,(i-5.22+n*.22)/8.6));return r*r*(3-2*r)}function xr(s,e){return s.userData.mist=!0,s.onBeforeCompile=t=>{t.uniforms.tableMist={value:e},t.vertexShader=`varying vec3 vTableClip; varying vec2 vTableCoord;
`+t.vertexShader.replace("#include <project_vertex>",`
   #include <project_vertex>
   vTableClip=gl_Position.xyw;
   vec4 vLand=vec4(transformed,1.0);
   #ifdef USE_INSTANCING
    vLand=instanceMatrix*vLand;
   #endif
   vTableCoord=(modelMatrix*vLand).xz;
  `),t.fragmentShader=`varying vec3 vTableClip; varying vec2 vTableCoord; uniform sampler2D tableMist;
`+t.fragmentShader.replace("#include <colorspace_fragment>",`
   #include <colorspace_fragment>
   float farSide=max(0.0,-dot(vTableCoord,cameraPosition.xz)/max(1.0,length(cameraPosition)));
   float dTable=mix(max(abs(vTableCoord.x),abs(vTableCoord.y)),length(vTableCoord),.3);
   float veil=smoothstep(5.22,13.82,dTable+farSide*.22);
   vec2 screenUV=.5+.5*vTableClip.xy/vTableClip.z;
   vec3 vapor=linearToOutputTexel(texture2D(tableMist,screenUV)).rgb;
   gl_FragColor.rgb=mix(gl_FragColor.rgb,vapor,veil);
  `)},s}function Sg(s){let e=s.getContext("2d",{alpha:!1}),t,n,i,r,a,o,c=[],l=1,h=0,u={render:{triangles:0,calls:0}},f=new WeakMap,d=new I,g=new Ke,b=new Ke,m=new nt,p=new I,x=new I,v=new I(-.48,.65,.59).normalize();function _(w,E){let M=Math.min(l,Math.sqrt(13e5/(w*E)));t=s.width=Math.round(w*M),n=s.height=Math.round(E*M),i=null,o=new Float32Array(t*n),a=e.createImageData(t,n)}function A(w){if(!f.has(w)){let E=document.createElement("canvas");E.width=w.width,E.height=w.height;let M=E.getContext("2d",{willReadFrequently:!0});M.drawImage(w,0,0),f.set(w,M.getImageData(0,0,E.width,E.height))}return f.get(w)}function T(w,E){u.render.calls=u.render.triangles=0,w.updateMatrixWorld(),E.updateMatrixWorld(),(!i||r!==w.background)&&(r=w.background,e.drawImage(w.background.image,0,0,t,n),i=e.getImageData(0,0,t,n));let M=a.data;M.set(i.data),o.fill(1e6);let y=[],S=new Set;w.traverseVisible(P=>{P.isMesh&&P.material.wireframe&&S.add(P.geometry),(P.isMesh||P.isPoints)&&y.push(P)}),y.sort((P,N)=>Number(P.material.transparent)-Number(N.material.transparent));for(let P of y){let N=P.geometry,F=P.material,{position:q,uv:B,normal:Q}=N.attributes,k=N.index?.array,$=F.map?.image&&A(F.map.image),ie=S.has(N),ge=P.isSkinnedMesh&&!F.flatShading&&Q,Be=!!F.isMeshStandardMaterial,be=F.userData.mist,_e=F.vertexColors&&N.attributes.color,W=_e?Math.min(q.count,N.drawRange.count):q.count,ae=F.isShaderMaterial&&q.count===4,se=F.isShaderMaterial&&!ae,De=F.color?.clone().convertLinearToSRGB(),Ie=ae?10:se?130:De.r*255,He=ae?4:se?223:De.g*255,_t=ae?3:se?255:De.b*255;for(;c.length<W;)c.push({v:new I,x:0,y:0,z:0,u:0,w:0,l:1});u.render.calls++,u.render.triangles+=(k?k.length:q.count)/3,b.multiplyMatrices(E.matrixWorldInverse,P.matrixWorld),g.multiplyMatrices(E.projectionMatrix,b),m.getNormalMatrix(b);for(let Ue=0;Ue<W;Ue++){let D=c[Ue];if(P.isPoints?d.fromBufferAttribute(q,Ue):P.getVertexPosition(Ue,d),be&&(p.copy(d).applyMatrix4(P.matrixWorld),D.mist=Mg(p.x,p.z,E.position)),D.v.copy(d).applyMatrix4(b),D.invZ=-1/D.v.z,d.applyMatrix4(g),D.x=(1+d.x)*t*.5,D.y=(1-d.y)*n*.5,D.z=d.z,P.isPoints){let Ge=Math.floor(D.y)*t+Math.floor(D.x);if(D.x>=0&&D.x<t&&D.y>=0&&D.y<n&&D.z<o[Ge]&&D.z>0)for(let Se=0;Se<3;Se++)M[4*Ge+Se]=M[4*Ge+Se]*.48+118;continue}B&&(D.u=B.getX(Ue),D.w=F.map?.flipY?1-B.getY(Ue):B.getY(Ue)),ge&&(d.fromBufferAttribute(Q,Ue),P.isSkinnedMesh&&(p.fromBufferAttribute(q,Ue),d.add(p),P.applyBoneTransform(Ue,d),P.applyBoneTransform(Ue,p),d.sub(p)),D.l=.7+.46*Math.max(-.35,d.applyNormalMatrix(m).dot(v)))}if(!P.isPoints)for(let Ue=0,D=Math.min(k?k.length:q.count,N.drawRange.count);Ue<D;Ue+=3){let Ge=c[k?k[Ue]:Ue],Se=c[k?k[Ue+1]:Ue+1],je=c[k?k[Ue+2]:Ue+2],Fe=Se.x-Ge.x,ft=Se.y-Ge.y,Ee=je.x-Ge.x,$e=je.y-Ge.y,xt=Fe*$e-Ee*ft;if(F.side===0&&xt>0||Math.abs(xt)<.001||Math.max(Ge.z,Se.z,je.z)>1)continue;let gt=Math.max(0,Math.ceil(Math.min(Ge.x,Se.x,je.x))),L=Math.min(t-1,Math.max(Ge.x,Se.x,je.x)),R=Math.max(0,Math.ceil(Math.min(Ge.y,Se.y,je.y))),G=Math.min(n-1,Math.max(Ge.y,Se.y,je.y));if(L<gt||G<R)continue;let ee=Be?.7+.46*Math.max(-.35,p.subVectors(Se.v,Ge.v).cross(x.subVectors(je.v,Ge.v)).normalize().dot(v)):1,ce=ie?.58/Math.sqrt(Math.abs(xt)):0;if(_e){p.fromBufferAttribute(_e,Ue);let J=new We(p.x,p.y,p.z).convertLinearToSRGB();Ie=J.r*255,He=J.g*255,_t=J.b*255}for(let J=R;J<=G;J++)for(let Ne=gt;Ne<=L;Ne++){let ue=((Ne-Ge.x)*$e-(J-Ge.y)*Ee)/xt,Ae=(Fe*(J-Ge.y)-ft*(Ne-Ge.x))/xt,ne=1-ue-Ae;if(ne<0||ue<0||Ae<0)continue;let K=Ge.z*ne+Se.z*ue+je.z*Ae,re=J*t+Ne;if(F.depthTest&&K>=o[re])continue;if($){ne*=Ge.invZ,ue*=Se.invZ,Ae*=je.invZ;let de=1/(ne+ue+Ae);ne*=de,ue*=de,Ae*=de}let Re=Ge.u*ne+Se.u*ue+je.u*Ae,Me=Ge.w*ne+Se.w*ue+je.w*Ae,me=ge?Ge.l*ne+Se.l*ue+je.l*Ae:ee,Ve=_e?_e.getW(Ue):ae?.72*Math.pow(Math.max(0,1-Math.hypot((Re-.5)*2,(Me-.5)*2.74)),1.45):se?(1-Re)*(.14+.72*Me**7):F.opacity;F.depthWrite&&(o[re]=K),ie&&Math.min(ne,ue,Ae)<ce&&(me*=.36);let U=re*4,he=$?4*(Math.floor((Me-Math.floor(Me))*$.height)*$.width+Math.floor((Re-Math.floor(Re))*$.width)):0;if($&&F.transparent&&(Ve*=$.data[he+3]/255),M[U]=M[U]*(1-Ve)+Ve*me*($?$.data[he]:Ie),M[U+1]=M[U+1]*(1-Ve)+Ve*me*($?$.data[he+1]:He),M[U+2]=M[U+2]*(1-Ve)+Ve*me*($?$.data[he+2]:_t),be){let de=(Ge.mist*ne+Se.mist*ue+je.mist*Ae)*Ve;if(de>0)for(let Pe=U;Pe<U+3;Pe++)M[Pe]+=(i.data[Pe]-M[Pe])*de}}}}e.putImageData(a,0,0)}return{domElement:s,setSize:_,setPixelRatio(w){l=w},render:T,info:u,async compileAsync(){},setAnimationLoop(w){if(cancelAnimationFrame(h),w){let E=function(M){h=requestAnimationFrame(E),w(M)};h=requestAnimationFrame(E)}}}}var{sin:Ea,cos:QM}=Math,e1=Math.PI*2,rd=371;function es(){return rd=rd*16807%2147483647,rd/2147483647}function wg(){let s=document.createElement("canvas"),e=s.width=1920,t=s.height=1200,n=s.getContext("2d"),i=n.createLinearGradient(0,0,0,t);["#0b172b","#122c43","#426478","#233747","#0b1926","#08121e"].forEach((h,u)=>i.addColorStop([0,.27,.54,.67,.8,1][u],h)),n.fillStyle=i,n.fillRect(0,0,e,t);let r=n,a=document.createElement("canvas");a.width=e,a.height=t,n=a.getContext("2d");for(let h=0;h<2;h++)for(let u=0;u<e;u+=6){let f=u/e,d=t*(.205+.078*QM(8*f+.3+h*.31)+.056*Ea(12*f+2)+.18*f+.012*Ea(25*f)+.038*h),g=(.14+.025*Ea(u*.02)+es()*.07)*(h?.6:1),b=n.createLinearGradient(0,d-355,0,d+26),m=h?"78,125,236":"57,224,193";b.addColorStop(0,"rgba("+m+",0)"),b.addColorStop(.85,"rgba("+m+","+g+")"),b.addColorStop(1,"rgba("+m+",0)"),n.fillStyle=b,n.fillRect(u,d-355,6,382)}n=r,n.save(),n.globalCompositeOperation="screen",n.filter="blur(18px)",n.drawImage(a,0,0),n.restore();for(let h=0;h<290;h++){let u=es()*e,f=es()*t*.48,d=es()**3*1.6+.3;n.fillStyle="rgba(233,247,255,"+(.18+es()*.65)+")",n.beginPath(),n.arc(u,f,d,0,e1),n.fill()}for(let h=0;h<4;h++){let u=["#344f63","#283f52","#1a3142","#112433"][h],f=[],d=h*2.7;for(let g=0;g<=e+45;g+=26+es()*22){let b=g/e,m=t*(.427+.089*h+.112*Ea(b*Math.PI)+.035*Ea(b*21+d)+.035*Ea(b*32+d)+.05*es());f.push([g,m])}n.fillStyle=u,n.beginPath(),n.moveTo(0,t);for(let g of f)n.lineTo(...g);n.lineTo(e,t),n.fill();for(let g=1;g<f.length-1;g++){let[b,m]=f[g],p=f[g-1],x=f[g+1];if(p[1]>m&&x[1]>m&&h<3&&(n.fillStyle=["#a6c5d044","#8ca7c131","#6a8ba525"][h],n.beginPath(),n.moveTo(b,m),n.lineTo(...x),n.lineTo(b+10,m+23),n.lineTo(b+27,m+66),n.lineTo(b-3,m+21),n.lineTo(...p),n.fill()),h>1)for(let v=0;v<12;v++){let _=es(),A=b+(x[0]-b)*_,T=m+(x[1]-m)*_,w=(h==3?90:36)*(.23+.77*es());n.fillStyle=u;for(let E=0;E<3;E++){let M=w*(.086+E*.043);n.beginPath(),n.moveTo(A,T-w*(1-.22*E)),n.lineTo(A-M,T-w*(.48-.26*E)),n.lineTo(A+M,T-w*(.48-.26*E)),n.fill()}}}}let o=n.createLinearGradient(0,t*.55,0,t);o.addColorStop(0,"#14283a00"),o.addColorStop(.69,"#091625ee"),o.addColorStop(1,"#080e16"),n.fillStyle=o,n.fillRect(0,0,e,t);let c=n.createRadialGradient(e*.5,t*.44,180,e*.5,t*.44,e*.58);c.addColorStop(0,"#8bd8ef10"),c.addColorStop(.5,"#10192924"),c.addColorStop(1,"#040c18af"),n.fillStyle=c,n.fillRect(0,0,e,t);let l=new yn(s);return l.colorSpace=pt,l}var jo=new I;function qn(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),c=Math.PI/4;jo.copy(e),jo[n]=0,jo.normalize();let l=.5*a/(a+o),h=1-jo.angleTo(s)/c;return Math.sign(jo[t])===1?h*l:o/(a+o)+l+l*(1-h)}var dh=class s extends bi{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new I,l=new I,h=new I(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,b=new I,m=.5/a;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:b.set(1,0,0),d[x+0]=qn(b,l,"z","y",r,n),d[x+1]=1-qn(b,l,"y","z",r,t);break;case 1:b.set(-1,0,0),d[x+0]=1-qn(b,l,"z","y",r,n),d[x+1]=1-qn(b,l,"y","z",r,t);break;case 2:b.set(0,1,0),d[x+0]=1-qn(b,l,"x","z",r,e),d[x+1]=qn(b,l,"z","x",r,n);break;case 3:b.set(0,-1,0),d[x+0]=1-qn(b,l,"x","z",r,e),d[x+1]=1-qn(b,l,"z","x",r,n);break;case 4:b.set(0,0,1),d[x+0]=1-qn(b,l,"x","y",r,e),d[x+1]=1-qn(b,l,"y","x",r,t);break;case 5:b.set(0,0,-1),d[x+0]=qn(b,l,"x","y",r,e),d[x+1]=1-qn(b,l,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function Tg(s,e=!1){let t=873,n=()=>(t=t*16807%2147483647)/2147483647;function i(h,u){let f=document.createElement("canvas");const small=vp21.lite&&h===2048;f.width=f.height=small?1024:h;const ctx=f.getContext("2d");if(small)ctx.scale(.5,.5);u(ctx,h);let d=new yn(f);return d.colorSpace=pt,d.anisotropy=4,d}let r=i(2048,(h,u)=>{let f=u/8;for(let d=0;d<8;d++)for(let g=0;g<8;g++){h.save(),h.translate(f*d,f*g),h.beginPath(),h.rect(0,0,f,f),h.clip();let b=(d+g)%2===0;h.fillStyle=b?"#c29870":"#314c60",h.fillRect(0,0,f,f),h.globalAlpha=.05,h.fillStyle=n()>.5?"#fff":"#160f08",h.fillRect(0,0,f,f);for(let m=0;m<210;m++){let p=n()*f,x=n()*14-7;h.globalAlpha=n()*.1,h.strokeStyle=n()>.5?"#fff0c1":"#0a0c12",h.lineWidth=.4+n()*2,h.beginPath(),h.moveTo(0,p),h.bezierCurveTo(100,p+x,180,p-x,f,p+x*2),h.stroke()}for(let m=0;m<200;m++)h.fillStyle=n()<.4?"#ffe9b6":"#25150b",h.globalAlpha=n()*.24,h.fillRect(n()*f,n()*f,n()*5,n()*2);h.globalAlpha=.75,h.strokeStyle="#25140d",h.lineWidth=4,h.strokeRect(0,0,f,f),h.globalAlpha=.29,h.strokeStyle="#f6d69d",h.lineWidth=2,h.strokeRect(3,3,f-6,f-6),h.restore()}}),a=i(2048,(h,u)=>{h.fillStyle="#553122",h.fillRect(0,0,u,u);for(let f=0;f<4;f++){for(let d=0;d<240;d++)h.fillStyle=n()<.6?"#1a0e0b0c":"#f9b8870d",h.fillRect(n()*u-300,n()*90,n()*1500,n()*2);h.fillStyle="#ffcf80",h.textAlign="center",h.textBaseline="middle",h.font="bold 34px Manrope,sans-serif";for(let d=0;d<8;d++)h.save(),h.translate(u/2+(d-3.5)*u/8.62,37),h.rotate(-Math.PI*f/2),h.fillText(["ABCDEFGH","87654321","HGFEDCBA","12345678"][f][d],0,0),h.restore();h.save(),h.translate(37,37);for(let d=0;d<8;d++)h.beginPath(),h.moveTo(0,2),h.lineTo(-4,10),h.lineTo(0,23),h.lineTo(4,10),h.fill(),h.rotate(Math.PI/4);h.restore(),h.translate(u,0),h.rotate(Math.PI/2)}for(let f of[6,12,65,69])h.strokeStyle="#e7ae65",h.lineWidth=f===12?1:3,h.strokeRect(f,f,u-2*f,u-2*f)});function o(h,u,f){let d=new at(new Nn(h,h),new Tn({map:f,roughness:.93}));d.rotation.x=-Math.PI/2,d.position.y=u,s.add(d)}o(8,0,r),o(8.62,-.004,a);for(let[h,u,f,d]of[[8.68,-.088,.16,5649189],[8.65,-.19,.05,13273413],[8.57,-.27,.13,3285026]]){let g=new at(new dh(h,f,h,1,.028),new Tn({color:d}));g.position.y=u,s.add(g)}let c=i(128,(h,u)=>{let f=u/2,d=h.createRadialGradient(f,f,0,f,f,f);d.addColorStop(0,"rgba(14,7,10,.88)"),d.addColorStop(.52,"rgba(21,9,3,.51)"),d.addColorStop(1,"rgba(18,9,1,0)"),h.fillStyle=d,h.fillRect(0,0,u,u)});if(e){let h=new Nn(1.09,.86).rotateX(-Math.PI/2),u=new Mt({map:c,transparent:!0,depthWrite:!1});return()=>{let f=new at(h,u);return f.position.y=.008,f.renderOrder=2,f}}let l=[];for(let h of[-3.5,-2.5,2.5,3.5])for(let u=-3.5;u<=3.5;u++)l.push(new Nn(1.09,.86).rotateX(-Math.PI/2).translate(u,.002,h));s.add(new at(Ts(l),new Mt({map:c,transparent:!0,depthWrite:!1})))}var Eg=-.338;function Ag(s,e,t){let n=document.createElement("canvas"),i=n.getContext("2d");n.width=n.height=s,i.scale(s/e,s/e),i.translate(e/2,e/2),t(i);let r=new yn(n);return r.colorSpace=pt,r.anisotropy=4,r}function Rg(s,e,t,n,i=1,r=1){let a=new Nn(e,e,i,i).rotateX(-Math.PI/2),o=a.attributes.uv;for(let l=0;l<o.count;l++)o.setXY(l,o.getX(l)*r+(r>1?.5:0),o.getY(l)*r+(r>1?.5:0));let c=new at(a,xr(n,s.background));c.position.y=t,s.add(c)}function Cg(s){let e=873,t=()=>(e=e*16807%2147483647)/2147483647,n=Ag(1536,16,i=>{for(let r=0;r<11;r++){let a=1.4545454545454546,o=-8+r*a;i.save(),i.translate(0,o),i.fillStyle=["#492928","#45282a","#552f2a","#412425","#50302a"][r%5],i.fillRect(-8,0,16,a+.02),i.beginPath(),i.rect(-8,0,16,a),i.clip();let c=t()*11-5,l=a*t(),h=t()*.1+.04;for(let u=0;u<288;u++){let f=t()*a;i.strokeStyle=t()<.4?"#ffa76320":"#13091444",i.lineWidth=.002+t()**4*.019,i.beginPath();for(let d=0;d<=100;d++){let g=d*.16-8,b=f+.021*Math.sin(g*3.14159/4+f*2)+h*Math.exp(-((g-c)**2)*.51)*Math.tanh(14*(f-l));i.lineTo(g,b)}i.stroke()}for(let u=0;u<460;u++)i.fillStyle=u%2?"#fad59612":"#1f101021",i.fillRect(t()*16-8,t()*a,t()*.6,.009);i.fillStyle="#160f17",i.fillRect(-8,0,16,.018),i.fillStyle="#935445",i.fillRect(-8,.018,16,.01),i.restore()}});n.wrapS=n.wrapT=pi,Rg(s,256,Eg,new Tn({map:n,roughness:.89}),128,16)}function Pg(s,e=[]){let t=Ag(1536,24,n=>{for(let r=0;r<32;r++){let a=4.29+.63*(r/32)**2;n.fillStyle="#09030b14",n.fillRect(-a,-a,2*a,2*a)}for(let[r,a,o,c,l=0]of e){n.save(),n.translate(r,a),n.rotate(l),n.scale(o,c);let h=n.createRadialGradient(0,0,.1,0,0,1);h.addColorStop(0,"#0e0612e0"),h.addColorStop(.52,"#12071883"),h.addColorStop(1,"#08071000"),n.fillStyle=h,n.fillRect(-1,-1,2,2),n.restore()}let i=n.createRadialGradient(0,0,4.2,0,0,11.9);i.addColorStop(0,"#0e081000"),i.addColorStop(.8,"#02091a6b"),i.addColorStop(1,"#02091a00"),n.fillStyle=i,n.fillRect(-12,-12,24,24)});Rg(s,24,Eg+.006,new Mt({map:t,transparent:!0,depthWrite:!1}),12)}var{cos:yr,sin:Aa,abs:t1,PI:Ig,max:dE,min:Lg}=Math;function Dg(s){let{root:e,rand:t,props:n,height:i,river:r,snow:a,bank:o,edge:c,night:l,summit:h,bg:u}=s,f=[],d=[],g=s.lamps=[],b=new We,m=(T,w,E,M,y=1)=>{f.push(...T,...w,...E),b.set(M).multiplyScalar(y),l&&M!==16768898&&b.multiply(new We(8894686));for(let S=0;S<3;S++)d.push(b.r,b.g,b.b,1)};function p(T,w,E,M,y,S,P,N=0){let F=yr(N),q=Aa(N),B=Array.from({length:8},(Q,k)=>{let $=M*((k&1)-.5),ie=S*((k>>1&1)-.5);return[T+$*F-ie*q,w+(k>>2)*y,E+ie*F+$*q]});for(let[Q,k,$,ie,ge]of[[4,6,7,5,1.15],[0,2,6,4,.86],[1,5,7,3,.6],[2,3,7,6,.83],[0,4,5,1,.65],[0,1,3,2,.48]])m(B[Q],B[k],B[$],P,ge),m(B[$],B[ie],B[Q],P,ge)}function x(T,w,E,M,y,S,P,N=8){let F=[],q=[],B=[T,w+y,E];for(let Q=0;Q<N;Q++){let k=Q*Ig*2/N,$=t()*.16+.9;F.push([T+M*yr(k)*$,w,E+S*Aa(k)*$]),q.push([T+M*yr(k)*.66,w+y*.73,E+S*Aa(k)*.66])}for(let Q=0;Q<N;Q++){let k=(Q+1)%N,$=.78+.114*yr(Q*2*Ig/N+2);m(F[Q],q[Q],F[k],P,$),m(F[k],q[Q],q[k],P,$+.04),m(q[Q],B,q[k],P,1.04+$*.08-.05)}}function v(T,w,E,M){g.push([T,E]),p(T,w-.07,E,.087,M+.07,.087,6961446),p(T,w+M,E,.176,.041,.176,6895920),p(T,w+M+.04,E,.134,.18,.134,16768898);for(let y of[-1,1])for(let S of[-1,1])p(T+.067*y,w+M+.03,E+.067*S,.018,.2,.018,6304554);p(T,w+M+.22,E,.194,.047,.194,8799787),x(T,w+M+.26,E,.11,.092,.11,a(T,E)>.5?13492725:12084006,5)}if(!h){let T=r(0),w=l?1.52:1.24,E=M=>-.052+.127*(1-M*M);for(let M=-8;M<=8;M++){let y=M/8,S=T+y*w,P=E(y);p(S,P-.089,0,w*.119,.09,.82+t()*.046,[10247737,12089926,12220230][(M+9)%3]);for(let N of[-.31,.31])p(S,P,N,.022,.005,.022,6765100)}for(let M of[-.394,.394])for(let y=-2;y<=2;y++){let S=T+y*w*.5,P=E(y/2);t1(y)===2?v(S,P-.27,M,.55):p(S,P-.18,M,.079,.45,.079,8733737),y<2&&p(S+w*.25,.204,M,w*.51,.056,.054,12943941)}}for(let[T,w,E,M,y]of s.homes){let S=T==="igloo",P=Aa(y),N=yr(y),F=(S?.38:.31)*M,q=w+P*M*(S?.62:.47)+N*F,B=E+N*M*(S?.62:.47)-P*F;if(c(q,B)>.45&&v(q,i(q,B),B,.34),!S)for(let Q=-2;Q<=2;Q++){let k=w+N*Q*.39-P*.81,$=E-P*Q*.39-N*.81;if(p(k,i(k,$)-.07,$,.076,.42,.076,9917484,-y),Q<2)for(let ie of[.08,.216])p(k+N*.195,i(k,$)+ie,$-P*.195,.44,.066,.052,11958592,-y)}}for(let T=0;T<660;T++){let w=T<235,E=t()*17-8.5,M=t()*8.8-8.25;if(w&&(E=t()*9.2-4.6,M=-4.385-t()**2*.45,T%2&&(M=t()*5.28-5.06,E=(T%4>1?1:-1)*(4.39+t()*.49))),c(E,M)<.033||a(E,M)>.42||o(E,M)<.045||n.some(P=>Math.hypot(P.x-E,P.z-M)<P.r*.83))continue;let y=i(E,M),S=.085+t()*.165;for(let P=0;P<7;P++){let N=t()*6.28,F=yr(N),q=Aa(N),B=E+F*.055,Q=M+q*.055,k=S*(.55+t()*.51),$=.016+t()*.017,ie=[8957753,11713867,4221239,5212475,13871942][P%5];m([B+$*q,y-.046,Q-$*F],[B-$*q,y-.046,Q+$*F],[B+F*k*.46,Lg(y+k,-.038+c(E,M)*.23),Q+q*k*.46],ie,.7+t()*.4)}if(T%16===0&&c(E,M)>.21){p(E,y-.04,M,.062,.156,.06,15915694),x(E,y+.104,M,.104,.081,.099,13978657,6);for(let P=1;P<6;P+=2)x(E+.044*yr(P),y+.17,M+.044*Aa(P),.014,.016,.014,16770758,4)}}for(let T=0;T<137;T++){let w=t()*10-5,E=4.36+t()**1.5*.76;if(T%2&&(w=(T%4>1?1:-1)*(4.38+t()*.65),E=t()*5.36),a(w,E)<.56||o(w,E)<.05||c(w,E)<0)continue;let M=i(w,E),y=.08+t()**2*.43;n.some(S=>Math.hypot(w-S.x,E-S.z)<S.r+y*.66)||x(w,M-.057,E,y,Lg(.052+y*.32,-M+.035),y*.64,[13887483,14543354,14477816][T%3])}for(let T=0;T<149;T++){let w=t()*18-9,E=t()*17-8.5;if(c(w,E)<.26||o(w,E)<-.12||n.some(P=>Math.hypot(w-P.x,E-P.z)<P.r))continue;let M=.078+t()**2*.34,y=M*(.44+t()*.51),S=i(w,E)-.049;x(w,S,E,M,y,M*.73,[7566471,6648442,8222578][T%3],6),a(w,E)>.5&&x(w,S+y*.61,E,M*.81,y*.53,M*.61,14477823,6)}let _=new bt;_.setAttribute("position",new ut(f,3)),_.setAttribute("color",new ut(d,4));let A=new at(_,xr(new Mt({vertexColors:!0,side:Jt}),u));A.name="Footbridge, lanterns and ground cover",e.add(A)}var{abs:fn,sin:Tt,cos:ts,max:vr,min:mh,hypot:ad,PI:Ra,exp:n1}=Math,Cs=(s,e,t)=>ci.smoothstep(t,s,e),li=(s,e,t)=>s+(e-s)*t,ph=s=>vr(0,mh(1,s)),Rs=26;function od(s){let e=document.createElement("canvas");return e.width=e.height=s,e.getContext("2d")}function cd(s){let e=new yn(s.canvas);return e.colorSpace=pt,e.anisotropy=4,e}function i1(s){let e=od(512),t=e.createLinearGradient(0,0,0,512);return(s===1?["#172341","#508699","#92cbd1","#3d5d80","#182e50"]:s===2?["#856184","#ffbd8b","#e2c6bb","#8589a3","#495675"]:["#4e81a7","#aacdd8","#fbdcbb","#9fb5c3","#3d566d"]).forEach((i,r)=>t.addColorStop(r*.25,i)),e.fillStyle=t,e.fillRect(0,0,512,512),cd(e)}function s1(s){let e=s===1,t=s===2,n=3285+s*1789,i=()=>(n=n*16807%2147483647)/2147483647,r=(b,m)=>vr(fn(b),fn(m))-4.34,a=(b,m)=>m+.44*Tt(1.59*b+.53*m)+.27*Tt(b*3.47+m*2.19)+.13*Tt(9*b+m*4.2)+.07*Tt(8*m+17*b),o=(b,m)=>Cs(-.15,.12,a(b,m)),c=b=>-6.49-.49*Tt(b*.94)-.34*Tt(b*1.35+.4)-1.42*Cs(.42,2.31,fn(b)),l=(b,m)=>t?20:fn(b-c(m))-(e?.97:.66)-.13*Tt(2.4*m)-.08*ts(4*m),h=s===0?[["lodge",-5.78,-2.62,1.98,.52],["lodge",2.24,-6.12,2.1,-.28],["igloo",6.05,1.92,1.38,-.85],["igloo",-1.89,6.42,1.29,1.18]]:e?[["igloo",1.72,6.41,1.34,-1.23],["lodge",5.86,-2.87,1.98,-.53]]:[["igloo",5.93,2.38,1.32,-1.03],["lodge",-2.61,-6.23,1.75,.41]],u=-.335,f=(b,m)=>{let p=r(b,m);if(p<-.3)return u;let x=.43*Tt(b*1.84+m*1.41)+.3*Tt(b*2.74-m*1.83)+.18*ts(m*4.93+b*3.14)+.09*Tt(m*8-b*7),v=.11+.06*Tt(2.81*b+3.4*m)+.042*Tt(6.32*b-4.7*m)+.08*o(b,m),_=u+li(v,.155+x*.186,Cs(.06,.68,p))+.31*Cs(1.7,4.7,p)*(.8+Tt(b*.93+m*.55)*.49+ts(m*2.32)*.18);for(let[,A,T,w]of h)_=li(u+.14,_,Cs(.5*w,.78*w,ad(A-b,T-m)));return mh(li(u-.192,_,Cs(-.21,.23,l(b,m))),-.056+vr(0,p-.15)*.27)},d=[];for(let[b,m,p,x,v]of h)d.push({k:b,x:m,z:p,h:x,a:v,r:x*(b==="igloo"?.76:.56),y:f(m,p)-.06});let g=(b,m,p,x,v,_,A=0)=>{r(m,p)<_+.28||l(m,p)<_*.7+.12||d.some(T=>ad(m-T.x,p-T.z)<(T.r+_)*.94)||d.push({k:b,x:m,z:p,h:x,a:v,r:_,y:f(m,p)-A})};if(t)for(let[b,m,p]of[[-6.9,1,2.78],[6.68,-1.6,2.62],[.1,7.86,3.12],[-4.3,6.6,2.28],[4.4,-7.2,2.42],[-6.3,-5,2.1]])g("crag",b,m,p,Math.atan2(-b,-m),p*.67,.25);for(let b=0;b<27;b++){let m=b/27*Ra*2,p=10+i()*1.7,x=(t?3.7:2.5)+i()*2.2;g("crag",Tt(m)*p,ts(m)*p,x,m+Ra+i()-.5,x*.51,.46)}for(let b=0;b<1e3&&d.length<(e?105:t?64:85);b++){let m=i()*19-9.5,p=i()*19-9.5,x=r(m,p);if(x<.6||fn(p)<.91&&m<0||fn(p)>4.4&&fn(m)<.68)continue;let v=(.79+i()**1.8*2.28)*mh(1.25,.47+x*.29),_=b%7===1;_&&(v*=.43),g(_?"crag":o(m,p)>.5?"spruce":"pine",m,p,v,i()*6.28,v*(_?.71:.34)+.11,_?.055:.067)}return{theme:s,rand:i,snow:o,edge:r,river:c,bank:l,props:d,homes:h,height:f,night:e,summit:t}}function r1(s){let{theme:e,rand:t,snow:n,edge:i,river:r,bank:a,props:o,homes:c,height:l,night:h,summit:u}=s,f=1280,d=od(f),g=d.createImageData(f,f),b=g.data,m=h?[.51,.72,.89]:u?[1,.87,.82]:[1,1,1];for(let y=0,S=0;y<f;y++){let P=(y/f-.5)*Rs,N=r(P),F=Tt(P*4.4);for(let q=0;q<f;q++,S+=4){let B=(q/f-.5)*Rs,Q=a(B,P),k=i(B,P),$=n(B,P),ie=Tt(1.8*B+P)*.34+Tt(B*4.44-3.1*P)*.17+F*.08+ts(B*.88-P*1.34)*.32+Tt(B*19-P*11)*.043+Tt(B*31+P*44)*.025,ge=ie*24+(t()-.5)*17,Be=(1-.39*n1(-vr(0,k)*7.4))*(.74+.26*Cs(-.07,.23,Q)),be=ph(.65-Q*10),_e=18*ts(P*4+B*6)+8*Tt(B*18+P*21)+35*Cs(-.6,.01,Q),W=18*ie+(t()-.5)*6;b[S]=Be*m[0]*li(li(91+ge*1.54,215+W,$),55+_e,be),b[S+1]=Be*m[1]*li(li(121+ge*1.22,232+W*.68,$),157+_e,be),b[S+2]=Be*m[2]*li(li(65+ge*.49,249+W*.38,$),183+_e,be),b[S+3]=255}}d.putImageData(g,0,0),d.scale(f/Rs,f/Rs),d.translate(Rs/2,Rs/2);function p(y,S,P,N,F,q=0){d.save(),d.translate(y,S),d.rotate(q),d.scale(P,N);let B=d.createRadialGradient(0,0,0,0,0,1);B.addColorStop(0,F),B.addColorStop(1,F.slice(0,7)+"00"),d.fillStyle=B,d.fillRect(-1,-1,2,2),d.restore()}for(let y=0;y<4900;y++){let S=t()*20-10,P=t()*20-10;a(S,P)<0||(n(S,P)<.5?(d.fillStyle=["#a6bd674a","#1339324d","#cca64c61","#c3ce7742"][y%4],d.beginPath(),d.ellipse(S,P,.02+t()*.106,.018,t()*3.14,0,2*Ra),d.fill()):y%5===0&&p(S,P,.23,.096,"#f3ffff30",S))}if(!u)for(let y=0;y<194;y++){let S=t()*20-10,P=r(S)+(t()-.5)*(h?1.8:1.04);d.beginPath(),d.moveTo(P,S);for(let N=0;N<3;N++)P+=t()*.14-.042,S-=t()*.17,d.lineTo(P,S);d.lineWidth=.007+t()*.019,d.strokeStyle=y%2?"#e1ffff70":"#3e95a650",d.stroke()}for(let{k:y,x:S,z:P,r:N,h:F}of o)p(S+F*.27,P-F*.19,N*1.85,N*.97,"#102b4c66",-.62),p(S,P,N*1.34,N*1.34,"#0e224255"),p(S,P,N*.81,N*.73,"#14152c7d");for(let[y,S,P,N,F]of c){let q=y==="igloo",B=Tt(F),Q=ts(F),k=q?0:-N*.147,$=S+N*(q?.77:.43)*B+k*Q,ie=P+N*(q?.77:.43)*Q-k*B;p($,ie,.83,.68,"#ffb143b0"),p($,ie,.37,.45,"#ffdc86cf");let ge=ph(($+4.4)/8.8)*8.8-4.4,Be=ph((ie+4.4)/8.8)*8.8-4.4;fn(S)>fn(P)?Be=ie+Q*1.47:ge=$+B*1.42;let be=[$,ie];for(let _e=0;_e<14;_e++){let W=_e/13,ae=li($,ge,W)+.34*Tt(Ra*W)*B,se=li(ie,Be,W)+.34*Tt(Ra*W)*Q;if(i(ae,se)<.04)break;let De=Math.atan2(se-be[1],ae-be[0]);if(be=[ae,se],q){if(_e===0)continue;d.save(),d.translate(ae,se),d.rotate(De),d.translate(0,_e%2?.072:-.072);for(let Ie=0;Ie<2;Ie++)d.fillStyle=Ie?"#4d719a9f":"#ebffffda",d.beginPath(),d.ellipse(0,Ie?0:.027,.057,.036,0,0,Ra*2),d.fill();d.restore()}else p(ae,se,.38,.34,"#c9985c6e"),p(ae,se,.21,.23,"#a76d4465")}}for(let[y,S]of s.lamps)p(y,S,.62,.62,"#ffb642dd");u||p(r(0),.12,1.77,.84,"#142444a6");let x=cd(d),v=[],_=[],A=[],T=[];for(let y=-66;y<=66;y++)T.push(Math.sign(y)*(fn(y)<=55?fn(y)*.15:8.25+(fn(y)-55)*.43));let w=T.length;for(let y=0;y<w;y++)for(let S=0;S<w;S++){let P=T[S],N=T[y],F=S+y*w;v.push(P,l(P,N),N),_.push(P/Rs+.5,.5-N/Rs),S&&y&&i(P-.075,N-.075)>-.22&&A.push(F-w-1,F-1,F,F-w-1,F,F-w)}let E=new bt;E.setAttribute("position",new ut(v,3)),E.setAttribute("uv",new ut(_,2)),E.setIndex(A),E.computeVertexNormals();let M=new at(E,xr(new Mt({map:x}),s.bg));M.name="Snow and moss",s.root.add(M)}function a1(s,e){let{root:t,rand:n,props:i,lamps:r,night:a}=s,o=od(64),c=o.createRadialGradient(32,32,1,32,32,32);for(let[y,S]of[[0,"#fff6b8fc"],[.18,"#ffb03eb0"],[.46,"#ff8b213d"],[1,"#ff731200"]])c.addColorStop(y,S);o.fillStyle=c,o.fillRect(0,0,64,64);let l=[],h=new I,u=new I,f=new I;function d(y,S,P,N,F){l.push({x:y,y:S,z:P,r:N,src:F})}for(let[y,S]of r)d(y,s.height(y,S)+.47,S,.72);for(let y of i){if(!["igloo","lodge"].includes(y.k))continue;let S=(P,N,F,q)=>d(y.x+y.h*(P*ts(y.a)+F*Tt(y.a)),y.y+N*y.h,y.z+y.h*(F*ts(y.a)-P*Tt(y.a)),q*y.h,y);y.k==="igloo"?(S(.45,.305,.44,.49),S(0,.15,.78,.7)):(S(.151,.265,.322,.52),S(-.36,.25,.033,.39),S(.351,.25,-.032,.4))}let g=[],b=[],m=new bt,p=new mt(new Float32Array(l.length*12),3);l.forEach((y,S)=>{S*=4,b.push(S,S+1,S+2,S,S+2,S+3),g.push(0,0,1,0,1,1,0,1)}),m.setAttribute("position",p),m.setAttribute("uv",new ut(g,2)),m.setIndex(b);let x=new at(m,new Mt({map:cd(o),transparent:!0,opacity:a?.99:.71,depthWrite:!1,blending:Do}));x.frustumCulled=!1,t.add(x);let v=a?170:85,_=new bt,A=new mt(new Float32Array(v*3),3);_.setAttribute("position",A);let T=Array.from({length:v},()=>[n()*19-9.5,n()*4.6,n()*7+1.3]),w=new er(_,new _s({color:16777215,size:.032,transparent:!0,opacity:.76,depthWrite:!1}));w.frustumCulled=!1,t.add(w);let E=(y,S)=>{u.setFromMatrixColumn(y.matrixWorld,0),f.setFromMatrixColumn(y.matrixWorld,1),l.forEach(({x:P,y:N,z:F,r:q,src:B},Q)=>{let k=B?.scale??1,$=.5*q*(1+.043*Tt(Q*7+3*S))*k;for(let ie=0;ie<4;ie++)h.set(P,N,F),B&&h.lerp(B,1-k),h.addScaledVector(u,ie===0||ie===3?-$:$).addScaledVector(f,ie<2?-$:$),p.setXYZ(4*Q+ie,h.x,h.y,h.z)}),p.needsUpdate=!0,T.forEach(([P,N,F],q)=>{let B=(46+N-S*(.22+.04*(q%5))%4.6)%4.6;F<4.8&&fn(P)<4.87?M(q):A.setXYZ(q,P+.21*Tt(.82*S+q),B-.29,F+.16*Tt(.68*S+q*7))}),A.needsUpdate=!0};function M(y){A.setXYZ(y,0,-1,0)}return E}function o1(s,e){let t=0;for(let n of["x","z"]){let i=fn(s[n])-4.34;if(i<=0)continue;let r=vr(0,e[n]*Math.sign(s[n])-4.34);t=vr(t,mh(i/s.radius,vr((i-r)/s.radius,(i*e.y-r*(s.y+.028))/(e.y*s.radius+r*s.h))))}return ph(t)}async function c1(s){let e={};return await Promise.all(["igloo","lodge","crag","spruce","pine"].map(async t=>{let n="./land/"+t,i,[r,a]=await Promise.all([s.loadAsync(n+".glb").catch(()=>null),["igloo","lodge"].includes(t)?null:fetch(n+".lod").then(d=>d.ok?d.arrayBuffer():null).catch(()=>null)]);if(!r)return;let o=r.scene.children[0],c=o.geometry;c.computeBoundingBox();let l=c.boundingBox,h=l.getCenter(new I),u=l.getSize(new I);c.translate(-h.x,-l.min.y,-h.z),c.scale(1/u.y,1/u.y,1/u.y),c.computeBoundingSphere(),a&&(i=c.clone(),i.setIndex(new mt(new Uint16Array(a),1)));let f=o.material.map;f.anisotropy=4,e[t]={g:c,low:i,map:f}})),e}function l1(s,e,t){let{root:n,bg:i,props:r,night:a,summit:o}=s,c=[],l=new Et,h=new bs,u=new Ke,f=new hn;for(let[d,{g,low:b,map:m}]of Object.entries(e)){let p=xr(new Mt({map:m,color:a?10140898:o?16772060:16383231}),i);for(let x of b?[!0,!1]:[!1]){let v=r.filter(T=>T.k===d&&!!(b&&(T.h<1.53||Math.max(fn(T.x),fn(T.z))>7.23))===x);if(!v.length)continue;let _=x?b:g,A;t&&(A=new Js(_,p,v.length),A.name=d,A.frustumCulled=!1,A.instanceMatrix.setUsage(Ss),n.add(A));for(let T of v)T.radius=T.h*(d==="lodge"?.61:d==="igloo"?.86:d==="crag"?.87:.313),t||(T.o=new at(_,p),T.o.name=d,n.add(T.o));c.push({list:v,batch:A})}}return d=>{u.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),h.setFromProjectionMatrix(u);for(let{list:g,batch:b}of c){let m=0;for(let p of g){if(p.scale=o1(p,d.position),f.center.set(p.x,p.y+p.h*p.scale*.5,p.z),f.radius=ad(p.h*.5,p.radius),!h.intersectsSphere(f)||p.scale<.08){p.o&&(p.o.visible=!1);continue}let x=p.o||l;x.visible=!0,x.position.set(p.x,p.y,p.z),x.rotation.y=p.a,x.scale.setScalar(p.h*p.scale),b&&(x.updateMatrix(),b.setMatrixAt(m++,x.matrix))}b&&(b.count=m,b.instanceMatrix.needsUpdate=!0)}}}async function Ng(s,e,t,n,i=!1){let r={},a=s.background,o,c,l=0;async function h(f){let d=new Rt;if(f==="walnut")return d.background=a,Cg(d),Pg(d),{root:d,bg:a,step(){}};let g=zh.indexOf(f);if(g<0)throw Error(window.lcText("Неизвестный пейзаж"));let b=await(o??=c1(e)),m=s1(g);m.root=d,m.bg=i1(g),Dg(m),r1(m);let p=l1(m,b,t),x=a1(m,t),v=0;return{root:d,bg:m.bg,step(_,A=0){v+=A,p(_),x(_,v)}}}async function u(f,d=!1){let g=d?"walnut":f,b=++l,m;try{m=await(r[g]??=h(g))}catch(p){throw delete r[g],o=null,p}return b!==l?!1:(c&&s.remove(c.root),s.add(m.root),s.background=m.bg,c=m,!0)}return await u(n,i),Object.assign((f,d)=>{f.updateMatrixWorld(),c.step(f,d)},{set:u,initial:n})}function h1(s){return s!==null?{comment:s,variations:[]}:{variations:[]}}function u1(s,e,t,n,i){let r={move:s,variations:i};return e&&(r.suffix=e),t&&(r.nag=t),n!==null&&(r.comment=n),r}function f1(...s){let[e,...t]=s,n=e;for(let i of t)i!==null&&(n.variations=[i,...i.variations],i.variations=[],n=i);return e}function d1(s,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){let n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:s,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function p1(s,e){function t(){this.constructor=s}t.prototype=e.prototype,s.prototype=new t}function Pa(s,e,t,n){var i=Error.call(this,s);return Object.setPrototypeOf&&Object.setPrototypeOf(i,Pa.prototype),i.expected=e,i.found=t,i.location=n,i.name="SyntaxError",i}p1(Pa,Error);function ld(s,e,t){return t=t||" ",s.length>e?s:(e-=s.length,t+=t.repeat(e),s+t.slice(0,e))}Pa.prototype.format=function(s){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<s.length;n++)if(s[n].source===this.location.source){t=s[n].text.split(/\r\n|\n|\r/g);break}var i=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(i):i,a=this.location.source+":"+r.line+":"+r.column;if(t){var o=this.location.end,c=ld("",r.line.toString().length," "),l=t[i.line-1],h=i.line===o.line?o.column:l.length+1,u=h-i.column||1;e+=`
 --> `+a+`
`+c+` |
`+r.line+" | "+l+`
`+c+" | "+ld("",i.column-1," ")+ld("",u,"^")}else e+=`
 at `+a}return e};Pa.buildMessage=function(s,e){var t={literal:function(l){return'"'+i(l.text)+'"'},class:function(l){var h=l.parts.map(function(u){return Array.isArray(u)?r(u[0])+"-"+r(u[1]):r(u)});return"["+(l.inverted?"^":"")+h.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(l){return l.description}};function n(l){return l.charCodeAt(0).toString(16).toUpperCase()}function i(l){return l.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function r(l){return l.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function a(l){return t[l.type](l)}function o(l){var h=l.map(a),u,f;if(h.sort(),h.length>0){for(u=1,f=1;u<h.length;u++)h[u-1]!==h[u]&&(h[f]=h[u],f++);h.length=f}switch(h.length){case 1:return h[0];case 2:return h[0]+" or "+h[1];default:return h.slice(0,-1).join(", ")+", or "+h[h.length-1]}}function c(l){return l?'"'+i(l)+'"':"end of input"}return"Expected "+o(s)+" but "+c(e)+" found."};function m1(s,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,i={pgn:ic},r=ic,a="[",o='"',c="]",l=".",h="O-O-O",u="O-O",f="0-0-0",d="0-0",g="$",b="{",m="}",p=";",x="(",v=")",_="1-0",A="0-1",T="1/2-1/2",w="*",E=/^[a-zA-Z]/,M=/^[^"]/,y=/^[0-9]/,S=/^[.]/,P=/^[a-zA-Z1-8\-=]/,N=/^[+#]/,F=/^[!?]/,q=/^[^}]/,B=/^[^\r\n]/,Q=/^[ \t\r\n]/,k=nn("tag pair"),$=Ft("[",!1),ie=Ft('"',!1),ge=Ft("]",!1),Be=nn("tag name"),be=mn([["a","z"],["A","Z"]],!1,!1),_e=nn("tag value"),W=mn(['"'],!0,!1),ae=nn("move number"),se=mn([["0","9"]],!1,!1),De=Ft(".",!1),Ie=mn(["."],!1,!1),He=nn("standard algebraic notation"),_t=Ft("O-O-O",!1),Ue=Ft("O-O",!1),D=Ft("0-0-0",!1),Ge=Ft("0-0",!1),Se=mn([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),je=mn(["+","#"],!1,!1),Fe=nn("suffix annotation"),ft=mn(["!","?"],!1,!1),Ee=nn("NAG"),$e=Ft("$",!1),xt=nn("brace comment"),gt=Ft("{",!1),L=mn(["}"],!0,!1),R=Ft("}",!1),G=nn("rest of line comment"),ee=Ft(";",!1),ce=mn(["\r",`
`],!0,!1),J=nn("variation"),Ne=Ft("(",!1),ue=Ft(")",!1),Ae=nn("game termination marker"),ne=Ft("1-0",!1),K=Ft("0-1",!1),re=Ft("1/2-1/2",!1),Re=Ft("*",!1),Me=nn("whitespace"),me=mn([" ","	","\r",`
`],!1,!1),Ve=function(O,X){return d1(O,X)},U=function(O){return Object.fromEntries(O)},he=function(O,X){return[O,X]},de=function(O,X){return{root:O,marker:X}},Pe=function(O,X){return f1(h1(O),...X.flat())},fe=function(O,X,V,oe,we){return u1(O,X,V,oe,we)},te=function(O){return O},ye=function(O){return O.replace(/[\r\n]+/g," ")},ze=function(O){return O.trim()},st=function(O){return O},ct=function(O,X){return{result:O,comment:X}},j=e.peg$currPos|0,Bt=[{line:1,column:1}],tn=j,On=e.peg$maxFailExpected||[],ve=e.peg$silentFails|0,as;if(e.startRule){if(!(e.startRule in i))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');r=i[e.startRule]}function Ft(O,X){return{type:"literal",text:O,ignoreCase:X}}function mn(O,X,V){return{type:"class",parts:O,inverted:X,ignoreCase:V}}function nc(){return{type:"end"}}function nn(O){return{type:"other",description:O}}function Ua(O){var X=Bt[O],V;if(X)return X;if(O>=Bt.length)V=Bt.length-1;else for(V=O;!Bt[--V];);for(X=Bt[V],X={line:X.line,column:X.column};V<O;)s.charCodeAt(V)===10?(X.line++,X.column=1):X.column++,V++;return Bt[O]=X,X}function Fa(O,X,V){var oe=Ua(O),we=Ua(X),ke={source:n,start:{offset:O,line:oe.line,column:oe.column},end:{offset:X,line:we.line,column:we.column}};return ke}function qe(O){j<tn||(j>tn&&(tn=j,On=[]),On.push(O))}function Fh(O,X,V){return new Pa(Pa.buildMessage(O,X),O,X,V)}function ic(){var O,X,V;return O=j,X=Oh(),V=z(),O=Ve(X,V),O}function Oh(){var O,X,V;for(O=j,X=[],V=sc();V!==t;)X.push(V),V=sc();return V=tt(),O=U(X),O}function sc(){var O,X,V,oe,we,ke,Ot;return ve++,O=j,tt(),s.charCodeAt(j)===91?(X=a,j++):(X=t,ve===0&&qe($)),X!==t?(tt(),V=kh(),V!==t?(tt(),s.charCodeAt(j)===34?(oe=o,j++):(oe=t,ve===0&&qe(ie)),oe!==t?(we=C(),s.charCodeAt(j)===34?(ke=o,j++):(ke=t,ve===0&&qe(ie)),ke!==t?(tt(),s.charCodeAt(j)===93?(Ot=c,j++):(Ot=t,ve===0&&qe(ge)),Ot!==t?O=he(V,we):(j=O,O=t)):(j=O,O=t)):(j=O,O=t)):(j=O,O=t)):(j=O,O=t),ve--,O===t&&ve===0&&qe(k),O}function kh(){var O,X,V;if(ve++,O=j,X=[],V=s.charAt(j),E.test(V)?j++:(V=t,ve===0&&qe(be)),V!==t)for(;V!==t;)X.push(V),V=s.charAt(j),E.test(V)?j++:(V=t,ve===0&&qe(be));else X=t;return X!==t?O=s.substring(O,j):O=X,ve--,O===t&&(X=t,ve===0&&qe(Be)),O}function C(){var O,X,V;for(ve++,O=j,X=[],V=s.charAt(j),M.test(V)?j++:(V=t,ve===0&&qe(W));V!==t;)X.push(V),V=s.charAt(j),M.test(V)?j++:(V=t,ve===0&&qe(W));return O=s.substring(O,j),ve--,X=t,ve===0&&qe(_e),O}function z(){var O,X,V;return O=j,X=Y(),tt(),V=rt(),V===t&&(V=null),tt(),O=de(X,V),O}function Y(){var O,X,V,oe;for(O=j,X=Le(),X===t&&(X=null),V=[],oe=Z();oe!==t;)V.push(oe),oe=Z();return O=Pe(X,V),O}function Z(){var O,X,V,oe,we,ke,Ot,Yn;if(O=j,tt(),H(),tt(),X=pe(),X!==t){for(V=Ce(),V===t&&(V=null),oe=[],we=Oe();we!==t;)oe.push(we),we=Oe();for(we=tt(),ke=Le(),ke===t&&(ke=null),Ot=[],Yn=Xe();Yn!==t;)Ot.push(Yn),Yn=Xe();O=fe(X,V,oe,ke,Ot)}else j=O,O=t;return O}function H(){var O,X,V,oe,we,ke;for(ve++,O=j,X=[],V=s.charAt(j),y.test(V)?j++:(V=t,ve===0&&qe(se));V!==t;)X.push(V),V=s.charAt(j),y.test(V)?j++:(V=t,ve===0&&qe(se));if(s.charCodeAt(j)===46?(V=l,j++):(V=t,ve===0&&qe(De)),V!==t){for(oe=tt(),we=[],ke=s.charAt(j),S.test(ke)?j++:(ke=t,ve===0&&qe(Ie));ke!==t;)we.push(ke),ke=s.charAt(j),S.test(ke)?j++:(ke=t,ve===0&&qe(Ie));X=[X,V,oe,we],O=X}else j=O,O=t;return ve--,O===t&&(X=t,ve===0&&qe(ae)),O}function pe(){var O,X,V,oe,we,ke;if(ve++,O=j,X=j,s.substr(j,5)===h?(V=h,j+=5):(V=t,ve===0&&qe(_t)),V===t&&(s.substr(j,3)===u?(V=u,j+=3):(V=t,ve===0&&qe(Ue)),V===t&&(s.substr(j,5)===f?(V=f,j+=5):(V=t,ve===0&&qe(D)),V===t&&(s.substr(j,3)===d?(V=d,j+=3):(V=t,ve===0&&qe(Ge)),V===t))))if(V=j,oe=s.charAt(j),E.test(oe)?j++:(oe=t,ve===0&&qe(be)),oe!==t){if(we=[],ke=s.charAt(j),P.test(ke)?j++:(ke=t,ve===0&&qe(Se)),ke!==t)for(;ke!==t;)we.push(ke),ke=s.charAt(j),P.test(ke)?j++:(ke=t,ve===0&&qe(Se));else we=t;we!==t?(oe=[oe,we],V=oe):(j=V,V=t)}else j=V,V=t;return V!==t?(oe=s.charAt(j),N.test(oe)?j++:(oe=t,ve===0&&qe(je)),oe===t&&(oe=null),V=[V,oe],X=V):(j=X,X=t),X!==t?O=s.substring(O,j):O=X,ve--,O===t&&(X=t,ve===0&&qe(He)),O}function Ce(){var O,X,V;for(ve++,O=j,X=[],V=s.charAt(j),F.test(V)?j++:(V=t,ve===0&&qe(ft));V!==t;)X.push(V),X.length>=2?V=t:(V=s.charAt(j),F.test(V)?j++:(V=t,ve===0&&qe(ft)));return X.length<1?(j=O,O=t):O=X,ve--,O===t&&(X=t,ve===0&&qe(Fe)),O}function Oe(){var O,X,V,oe,we;if(ve++,O=j,tt(),s.charCodeAt(j)===36?(X=g,j++):(X=t,ve===0&&qe($e)),X!==t){if(V=j,oe=[],we=s.charAt(j),y.test(we)?j++:(we=t,ve===0&&qe(se)),we!==t)for(;we!==t;)oe.push(we),we=s.charAt(j),y.test(we)?j++:(we=t,ve===0&&qe(se));else oe=t;oe!==t?V=s.substring(V,j):V=oe,V!==t?O=te(V):(j=O,O=t)}else j=O,O=t;return ve--,O===t&&ve===0&&qe(Ee),O}function Le(){var O;return O=Ye(),O===t&&(O=Ze()),O}function Ye(){var O,X,V,oe,we;if(ve++,O=j,s.charCodeAt(j)===123?(X=b,j++):(X=t,ve===0&&qe(gt)),X!==t){for(V=j,oe=[],we=s.charAt(j),q.test(we)?j++:(we=t,ve===0&&qe(L));we!==t;)oe.push(we),we=s.charAt(j),q.test(we)?j++:(we=t,ve===0&&qe(L));V=s.substring(V,j),s.charCodeAt(j)===125?(oe=m,j++):(oe=t,ve===0&&qe(R)),oe!==t?O=ye(V):(j=O,O=t)}else j=O,O=t;return ve--,O===t&&(X=t,ve===0&&qe(xt)),O}function Ze(){var O,X,V,oe,we;if(ve++,O=j,s.charCodeAt(j)===59?(X=p,j++):(X=t,ve===0&&qe(ee)),X!==t){for(V=j,oe=[],we=s.charAt(j),B.test(we)?j++:(we=t,ve===0&&qe(ce));we!==t;)oe.push(we),we=s.charAt(j),B.test(we)?j++:(we=t,ve===0&&qe(ce));V=s.substring(V,j),O=ze(V)}else j=O,O=t;return ve--,O===t&&(X=t,ve===0&&qe(G)),O}function Xe(){var O,X,V,oe;return ve++,O=j,tt(),s.charCodeAt(j)===40?(X=x,j++):(X=t,ve===0&&qe(Ne)),X!==t?(V=Y(),V!==t?(tt(),s.charCodeAt(j)===41?(oe=v,j++):(oe=t,ve===0&&qe(ue)),oe!==t?O=st(V):(j=O,O=t)):(j=O,O=t)):(j=O,O=t),ve--,O===t&&ve===0&&qe(J),O}function rt(){var O,X,V;return ve++,O=j,s.substr(j,3)===_?(X=_,j+=3):(X=t,ve===0&&qe(ne)),X===t&&(s.substr(j,3)===A?(X=A,j+=3):(X=t,ve===0&&qe(K)),X===t&&(s.substr(j,7)===T?(X=T,j+=7):(X=t,ve===0&&qe(re)),X===t&&(s.charCodeAt(j)===42?(X=w,j++):(X=t,ve===0&&qe(Re))))),X!==t?(tt(),V=Le(),V===t&&(V=null),O=ct(X,V)):(j=O,O=t),ve--,O===t&&(X=t,ve===0&&qe(Ae)),O}function tt(){var O,X;for(ve++,O=[],X=s.charAt(j),Q.test(X)?j++:(X=t,ve===0&&qe(me));X!==t;)O.push(X),X=s.charAt(j),Q.test(X)?j++:(X=t,ve===0&&qe(me));return ve--,X=t,ve===0&&qe(Me),O}if(as=r(),e.peg$library)return{peg$result:as,peg$currPos:j,peg$FAILED:t,peg$maxFailExpected:On,peg$maxFailPos:tn};if(as!==t&&j===s.length)return as;throw as!==t&&j<s.length&&qe(nc()),Fh(On,tn<s.length?s.charAt(tn):null,tn<s.length?Fa(tn,tn+1):Fa(tn,tn))}/**
 * @license
 * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * 1. Redistributions of source code must retain the above copyright notice,
 *    this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 *    this list of conditions and the following disclaimer in the documentation
 *    and/or other materials provided with the distribution.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
 * POSSIBILITY OF SUCH DAMAGE.
 */var bh=0xffffffffffffffffn;function hd(s,e){return(s<<e|s>>64n-e)&0xffffffffffffffffn}function Ug(s,e){return s*e&bh}function g1(s){return function(){let e=BigInt(s&bh),t=BigInt(s>>64n&bh),n=Ug(hd(Ug(e,5n),7n),9n);return t^=e,e=(hd(e,24n)^t^t<<16n)&bh,t=hd(t,37n),s=t<<64n|e,n}}var xh=g1(0xa187eb39cdcaed8f31c4b365b102e01en),b1=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>xh()))),_1=Array.from({length:8},()=>xh()),x1=Array.from({length:16},()=>xh()),ud=xh(),dn="w",Fn="b",Gt="p",gd="n",_h="b",Ko="r",Ls="q",Yt="k",fd="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Ca=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){let{color:n,piece:i,from:r,to:a,flags:o,captured:c,promotion:l}=t,h=Qt(r),u=Qt(a);this.color=n,this.piece=i,this.from=h,this.to=u,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=h+u,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(let f in et)et[f]&o&&(this.flags+=Mr[f]);c&&(this.captured=c),l&&(this.promotion=l,this.lan+=l)}isCapture(){return this.flags.indexOf(Mr.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Mr.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Mr.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Mr.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Mr.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Mr.BIG_PAWN)>-1}},an=-1,Mr={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var et={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},bd={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},y1={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},v1={...bd,...y1},Je={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},dd={b:[16,32,17,15],w:[-16,-32,-17,-15]},Fg={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},M1=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],S1=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],w1={p:1,n:2,b:4,r:8,q:16,k:32},T1="pnbrqkPNBRQK",Og=[gd,_h,Ko,Ls],E1=7,A1=6,R1=1,C1=0,gh={[Yt]:et.KSIDE_CASTLE,[Ls]:et.QSIDE_CASTLE},Ps={w:[{square:Je.a1,flag:et.QSIDE_CASTLE},{square:Je.h1,flag:et.KSIDE_CASTLE}],b:[{square:Je.a8,flag:et.QSIDE_CASTLE},{square:Je.h8,flag:et.KSIDE_CASTLE}]},P1={b:R1,w:A1},pd="--";function Sr(s){return s>>4}function Zo(s){return s&15}function Bg(s){return"0123456789".indexOf(s)!==-1}function Qt(s){let e=Zo(s),t=Sr(s);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function Yo(s){return s===dn?Fn:dn}function I1(s){let e=s.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let i=e[0].split("/");if(i.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let a=0;a<i.length;a++){let o=0,c=!1;for(let l=0;l<i[a].length;l++)if(Bg(i[a][l])){if(c)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};o+=parseInt(i[a][l],10),c=!0}else{if(!/^[prnbqkPRNBQK]$/.test(i[a][l]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};o+=1,c=!1}if(o!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:a,regex:o}of r){if(!o.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${a} king`};if((e[0].match(o)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${a} kings`}}return Array.from(i[0]+i[7]).some(a=>a.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function L1(s,e){let t=s.from,n=s.to,i=s.piece,r=0,a=0,o=0;for(let c=0,l=e.length;c<l;c++){let h=e[c].from,u=e[c].to,f=e[c].piece;i===f&&t!==h&&n===u&&(r++,Sr(t)===Sr(h)&&a++,Zo(t)===Zo(h)&&o++)}return r>0?a>0&&o>0?Qt(t):o>0?Qt(t).charAt(1):Qt(t).charAt(0):""}function Is(s,e,t,n,i,r=void 0,a=et.NORMAL){let o=Sr(n);if(i===Gt&&(o===E1||o===C1))for(let c=0;c<Og.length;c++){let l=Og[c];s.push({color:e,from:t,to:n,piece:i,captured:r,promotion:l,flags:a|et.PROMOTION})}else s.push({color:e,from:t,to:n,piece:i,captured:r,flags:a})}function kg(s){let e=s.charAt(0);return e>="a"&&e<="h"?s.match(/[a-h]\d.*[a-h]\d/)?void 0:Gt:(e=e.toLowerCase(),e==="o"?Yt:e)}function md(s){return s.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var ns=class{_board=new Array(128);_turn=dn;_header={};_kings={w:an,b:an};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=fd,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:an,b:an},this._turn=dn,this._castling={w:0,b:0},this._epSquare=an,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...v1},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let i=e.split(/\s+/);if(i.length>=2&&i.length<6){let o=["-","-","0","1"];e=i.concat(o.slice(-(6-i.length))).join(" ")}if(i=e.split(/\s+/),!t){let{ok:o,error:c}=I1(e);if(!o)throw new Error(c)}let r=i[0],a=0;this.clear({preserveHeaders:n});for(let o=0;o<r.length;o++){let c=r.charAt(o);if(c==="/")a+=8;else if(Bg(c))a+=parseInt(c,10);else{let l=c<"a"?dn:Fn;this._put({type:c.toLowerCase(),color:l},Qt(a)),a++}}this._turn=i[1],i[2].indexOf("K")>-1&&(this._castling.w|=et.KSIDE_CASTLE),i[2].indexOf("Q")>-1&&(this._castling.w|=et.QSIDE_CASTLE),i[2].indexOf("k")>-1&&(this._castling.b|=et.KSIDE_CASTLE),i[2].indexOf("q")>-1&&(this._castling.b|=et.QSIDE_CASTLE),this._epSquare=i[3]==="-"?an:Je[i[3]],this._halfMoves=parseInt(i[4],10),this._moveNumber=parseInt(i[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let a=Je.a8;a<=Je.h1;a++){if(this._board[a]){t>0&&(n+=t,t=0);let{color:o,type:c}=this._board[a];n+=o===dn?c.toUpperCase():c.toLowerCase()}else t++;a+1&136&&(t>0&&(n+=t),a!==Je.h1&&(n+="/"),t=0,a+=8)}let i="";this._castling[dn]&et.KSIDE_CASTLE&&(i+="K"),this._castling[dn]&et.QSIDE_CASTLE&&(i+="Q"),this._castling[Fn]&et.KSIDE_CASTLE&&(i+="k"),this._castling[Fn]&et.QSIDE_CASTLE&&(i+="q"),i=i||"-";let r="-";if(this._epSquare!==an)if(e)r=Qt(this._epSquare);else{let a=this._epSquare+(this._turn===dn?16:-16),o=[a+1,a-1];for(let c of o){if(c&136)continue;let l=this._turn;if(this._board[c]?.color===l&&this._board[c]?.type===Gt){this._makeMove({color:l,from:c,to:this._epSquare,piece:Gt,captured:Gt,flags:et.EP_CAPTURE});let h=!this._isKingAttacked(l);if(this._undoMove(),h){r=Qt(this._epSquare);break}}}}return[n,this._turn,i,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;let{color:t,type:n}=this._board[e],i={w:0,b:1}[t],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return b1[i][r][e]}_epKey(){return this._epSquare===an?0n:_1[this._epSquare&7]}_castlingKey(){let e=this._castling.w>>5|this._castling.b>>3;return x1[e]}_computeHash(){let e=0n;for(let t=Je.a8;t<=Je.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=ud),e}_updateSetup(e){this._history.length>0||(e!==fd?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(fd)}get(e){return this._board[Je[e]]}findPiece(e){let t=[];for(let n=Je.a8;n<=Je.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(Qt(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(T1.indexOf(e.toLowerCase())===-1||!(n in Je))return!1;let i=Je[n];if(e==Yt&&!(this._kings[t]==an||this._kings[t]==i))return!1;let r=this._board[i];return r&&r.type===Yt&&(this._kings[r.color]=an),this._set(i,{type:e,color:t}),e===Yt&&(this._kings[t]=i),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let t=this.get(e);return this._clear(Je[e]),t&&t.type===Yt&&(this._kings[t.color]=an),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[Je.e1]?.type===Yt&&this._board[Je.e1]?.color===dn,t=this._board[Je.e8]?.type===Yt&&this._board[Je.e8]?.color===Fn;(!e||this._board[Je.a1]?.type!==Ko||this._board[Je.a1]?.color!==dn)&&(this._castling.w&=-65),(!e||this._board[Je.h1]?.type!==Ko||this._board[Je.h1]?.color!==dn)&&(this._castling.w&=-33),(!t||this._board[Je.a8]?.type!==Ko||this._board[Je.a8]?.color!==Fn)&&(this._castling.b&=-65),(!t||this._board[Je.h8]?.type!==Ko||this._board[Je.h8]?.color!==Fn)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===an)return;let e=this._epSquare+(this._turn===dn?-16:16),t=this._epSquare+(this._turn===dn?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==Yo(this._turn)||this._board[t]?.type!==Gt){this._hash^=this._epKey(),this._epSquare=an;return}let i=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===Gt;n.some(i)||(this._hash^=this._epKey(),this._epSquare=an)}_attacked(e,t,n){let i=[];for(let r=Je.a8;r<=Je.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==e)continue;let a=this._board[r],o=r-t;if(o===0)continue;let c=o+119;if(M1[c]&w1[a.type]){if(a.type===Gt){if(o>0&&a.color===dn||o<=0&&a.color===Fn)if(n)i.push(Qt(r));else return!0;continue}if(a.type==="n"||a.type==="k")if(n){i.push(Qt(r));continue}else return!0;let l=S1[c],h=r+l,u=!1;for(;h!==t;){if(this._board[h]!=null){u=!0;break}h+=l}if(!u)if(n){i.push(Qt(r));continue}else return!0}}return n?i:!1}attackers(e,t){return t?this._attacked(t,Je[e],!0):this._attacked(this._turn,Je[e],!0)}_isKingAttacked(e){let t=this._kings[e];return t===-1?!1:this._attacked(Yo(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,Je[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},t=[],n=0,i=0;for(let r=Je.a8;r<=Je.h1;r++){if(i=(i+1)%2,r&136){r+=7;continue}let a=this._board[r];a&&(e[a.type]=a.type in e?e[a.type]+1:1,a.type===_h&&t.push(i),n++)}if(n===2)return!0;if(n===3&&(e[_h]===1||e[gd]===1))return!0;if(n===e[_h]+2){let r=0,a=t.length;for(let o=0;o<a;o++)r+=t[o];if(r===0||r===a)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){let i=this._moves({square:t,piece:n});return e?i.map(r=>new Ca(this,r)):i.map(r=>this._moveToSan(r,i))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){let i=n?n.toLowerCase():void 0,r=t?.toLowerCase(),a=[],o=this._turn,c=Yo(o),l=Je.a8,h=Je.h1,u=!1;if(i)if(i in Je)l=h=Je[i],u=!0;else return[];for(let d=l;d<=h;d++){if(d&136){d+=7;continue}if(!this._board[d]||this._board[d].color===c)continue;let{type:g}=this._board[d],b;if(g===Gt){if(r&&r!==g)continue;b=d+dd[o][0],this._board[b]||(Is(a,o,d,b,Gt),b=d+dd[o][1],P1[o]===Sr(d)&&!this._board[b]&&Is(a,o,d,b,Gt,void 0,et.BIG_PAWN));for(let m=2;m<4;m++)b=d+dd[o][m],!(b&136)&&(this._board[b]?.color===c?Is(a,o,d,b,Gt,this._board[b].type,et.CAPTURE):b===this._epSquare&&Is(a,o,d,b,Gt,Gt,et.EP_CAPTURE))}else{if(r&&r!==g)continue;for(let m=0,p=Fg[g].length;m<p;m++){let x=Fg[g][m];for(b=d;b+=x,!(b&136);){if(!this._board[b])Is(a,o,d,b,g);else{if(this._board[b].color===o)break;Is(a,o,d,b,g,this._board[b].type,et.CAPTURE);break}if(g===gd||g===Yt)break}}}}if((r===void 0||r===Yt)&&(!u||h===this._kings[o])){if(this._castling[o]&et.KSIDE_CASTLE){let d=this._kings[o],g=d+2;!this._board[d+1]&&!this._board[g]&&!this._attacked(c,this._kings[o])&&!this._attacked(c,d+1)&&!this._attacked(c,g)&&Is(a,o,this._kings[o],g,Yt,void 0,et.KSIDE_CASTLE)}if(this._castling[o]&et.QSIDE_CASTLE){let d=this._kings[o],g=d-2;!this._board[d-1]&&!this._board[d-2]&&!this._board[d-3]&&!this._attacked(c,this._kings[o])&&!this._attacked(c,d-1)&&!this._attacked(c,g)&&Is(a,o,this._kings[o],g,Yt,void 0,et.QSIDE_CASTLE)}}if(!e||this._kings[o]===-1)return a;let f=[];for(let d=0,g=a.length;d<g;d++)this._makeMove(a[d]),this._isKingAttacked(o)||f.push(a[d]),this._undoMove();return f}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(pd,t);else if(typeof e=="object"){let r=this._moves();for(let a=0,o=r.length;a<o;a++)if(e.from===Qt(r[a].from)&&e.to===Qt(r[a].to)&&(!("promotion"in r[a])||e.promotion===r[a].promotion)){n=r[a];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&et.NULL_MOVE)throw new Error("Null move not allowed when in check");let i=new Ca(this,n);return this._makeMove(n),this._incPositionCount(),i}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){let t=this._turn,n=Yo(t);if(this._push(e),e.flags&et.NULL_MOVE){t===Fn&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=an;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&et.EP_CAPTURE&&(this._turn===Fn?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===Yt){if(this._kings[t]=e.to,e.flags&et.KSIDE_CASTLE){let i=e.to-1,r=e.to+1;this._movePiece(r,i)}else if(e.flags&et.QSIDE_CASTLE){let i=e.to+1,r=e.to-2;this._movePiece(r,i)}this._castling[t]=0}if(this._castling[t]){for(let i=0,r=Ps[t].length;i<r;i++)if(e.from===Ps[t][i].square&&this._castling[t]&Ps[t][i].flag){this._castling[t]^=Ps[t][i].flag;break}}if(this._castling[n]){for(let i=0,r=Ps[n].length;i<r;i++)if(e.to===Ps[n][i].square&&this._castling[n]&Ps[n][i].flag){this._castling[n]^=Ps[n][i].flag;break}}if(this._hash^=this._castlingKey(),e.flags&et.BIG_PAWN){let i;t===Fn?i=e.to-16:i=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===Gt&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===Gt&&this._board[e.to+1]?.color===n?(this._epSquare=i,this._hash^=this._epKey()):this._epSquare=an}else this._epSquare=an;e.piece===Gt?this._halfMoves=0:e.flags&(et.CAPTURE|et.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===Fn&&this._moveNumber++,this._turn=n,this._hash^=ud}undo(){let e=this._hash,t=this._undoMove();if(t){let n=new Ca(this,t);return this._decPositionCount(e),n}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=ud;let n=this._turn,i=Yo(n);if(t.flags&et.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&et.EP_CAPTURE){let r;n===Fn?r=t.to-16:r=t.to+16,this._set(r,{type:Gt,color:i})}else this._set(t.to,{type:t.captured,color:i});if(t.flags&(et.KSIDE_CASTLE|et.QSIDE_CASTLE)){let r,a;t.flags&et.KSIDE_CASTLE?(r=t.to+1,a=t.to-1):(r=t.to-2,a=t.to+1),this._movePiece(a,r)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){let n=[],i=!1;for(let f in this._header)this._header[f]&&n.push(`[${f} "${this._header[f]}"]`+e),i=!0;i&&this._history.length&&n.push(e);let r=f=>{let d=this._comments[this.fen()];if(typeof d<"u"){let g=f.length>0?" ":"";f=`${f}${g}{${d}}`}return f},a=[];for(;this._history.length>0;)a.push(this._undoMove());let o=[],c="";for(a.length===0&&o.push(r(""));a.length>0;){c=r(c);let f=a.pop();if(!f)break;if(!this._history.length&&f.color==="b"){let d=`${this._moveNumber}. ...`;c=c?`${c} ${d}`:d}else f.color==="w"&&(c.length&&o.push(c),c=this._moveNumber+".");c=c+" "+this._moveToSan(f,this._moves({legal:!0})),this._makeMove(f)}if(c.length&&o.push(r(c)),o.push(this._header.Result||"*"),t===0)return n.join("")+o.join(" ");let l=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},h=function(f,d){for(let g of d.split(" "))if(g){if(f+g.length>t){for(;l();)f--;n.push(e),f=0}n.push(g),f+=g.length,n.push(" "),f++}return l()&&f--,f},u=0;for(let f=0;f<o.length;f++){if(u+o[f].length>t&&o[f].includes("{")){u=h(u,o[f]);continue}u+o[f].length>t&&f!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),u=0):f!==0&&(n.push(" "),u++),n.push(o[f]),u+=o[f].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??bd[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=bd[e]||null,!0):!1}getHeaders(){let e={};for(let[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));let i=m1(e);this.reset();let r=i.headers,a="";for(let l in r)l.toLowerCase()==="fen"&&(a=r[l]),this.header(l,r[l]);if(!t)a&&this.load(a,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let o=i.root;for(;o;){if(o.move){let l=this._moveFromSan(o.move,t);if(l==null)throw new Error(`Invalid move in PGN: ${o.move}`);this._makeMove(l),this._incPositionCount()}o.comment!==void 0&&(this._comments[this.fen()]=o.comment),o=o.variations[0]}let c=i.result;c&&Object.keys(this._header).length&&this._header.Result!==c&&this.setHeader("Result",c)}_moveToSan(e,t){let n="";if(e.flags&et.KSIDE_CASTLE)n="O-O";else if(e.flags&et.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&et.NULL_MOVE)return pd;if(e.piece!==Gt){let i=L1(e,t);n+=e.piece.toUpperCase()+i}e.flags&(et.CAPTURE|et.EP_CAPTURE)&&(e.piece===Gt&&(n+=Qt(e.from)[0]),n+="x"),n+=Qt(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=md(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==pd)return{color:this._turn,from:0,to:0,piece:"k",flags:et.NULL_MOVE};let i=kg(n),r=this._moves({legal:!0,piece:i});for(let f=0,d=r.length;f<d;f++)if(n===md(this._moveToSan(r[f],r)))return r[f];if(t)return null;let a,o,c,l,h,u=!1;if(o=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),o?(a=o[1],c=o[2],l=o[3],h=o[4],c.length==1&&(u=!0)):(o=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),o&&(a=o[1],c=o[2],l=o[3],h=o[4],c.length==1&&(u=!0))),i=kg(n),r=this._moves({legal:!0,piece:a||i}),!l)return null;for(let f=0,d=r.length;f<d;f++)if(c){if((!a||a.toLowerCase()==r[f].piece)&&Je[c]==r[f].from&&Je[l]==r[f].to&&(!h||h.toLowerCase()==r[f].promotion))return r[f];if(u){let g=Qt(r[f].from);if((!a||a.toLowerCase()==r[f].piece)&&Je[l]==r[f].to&&(c==g[0]||c==g[1])&&(!h||h.toLowerCase()==r[f].promotion))return r[f]}}else if(n===md(this._moveToSan(r[f],r)).replace("x",""))return r[f];return null}ascii(){let e=`   +------------------------+
`;for(let t=Je.a8;t<=Je.h1;t++){if(Zo(t)===0&&(e+=" "+"87654321"[Sr(t)]+" |"),this._board[t]){let n=this._board[t].type,r=this._board[t].color===dn?n.toUpperCase():n.toLowerCase();e+=" "+r+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){let t=this._moves({legal:!1}),n=0,i=this._turn;for(let r=0,a=t.length;r<a;r++)this._makeMove(t[r]),this._isKingAttacked(i)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let e=[],t=[];for(let n=Je.a8;n<=Je.h1;n++)this._board[n]==null?t.push(null):t.push({square:Qt(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in Je){let t=Je[e];return(Sr(t)+Zo(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){let t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){let i=t.pop();if(!i)break;e?n.push(new Ca(this,i)):n.push(this._moveToSan(i,this._moves())),this._makeMove(i)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){let e=[],t={},n=i=>{i in this._comments&&(t[i]=this._comments[i])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){let i=e.pop();if(!i)break;this._makeMove(i),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(let i of[Yt,Ls])t[i]!==void 0&&(t[i]?this._castling[e]|=gh[i]:this._castling[e]&=~gh[i]);this._updateCastlingRights();let n=this.getCastlingRights(e);return(t[Yt]===void 0||t[Yt]===n[Yt])&&(t[Ls]===void 0||t[Ls]===n[Ls])}getCastlingRights(e){return{[Yt]:(this._castling[e]&gh[Yt])!==0,[Ls]:(this._castling[e]&gh[Ls])!==0}}moveNumber(){return this._moveNumber}};var yh={p:100,n:321,b:333,r:508,q:932,k:0},D1="abcdefgh",zg=s=>D1[s&7]+(8-(s>>4)),Hg=s=>zg(s.from)+zg(s.to)+(s.promotion||""),N1={"":["e2e4","d2d4","c2c4","g1f3"],e2e4:["e7e5","c7c5","e7e5","e7e6","c7c6"],d2d4:["d7d5","g8f6","d7d5"],c2c4:["e7e5","g8f6","c7c5"],g1f3:["d7d5","g8f6"],"e2e4 e7e5":["g1f3","g1f3","f1c4"],"e2e4 c7c5":["g1f3","b1c3"],"e2e4 e7e5 g1f3":["b8c6","b8c6","g8f6"],"d2d4 d7d5":["c2c4","g1f3"],"e2e4 e7e5 g1f3 b8c6":["f1b5","f1c4","d2d4"]};function U1(s){let e=0,t=0,n=[0,0],i=[0,0],r=[new Int8Array(8),new Int8Array(8)];for(let a=0;a<120;a++){if(a&8){a+=7;continue}let o=s._board[a];if(!o)continue;let c=+(o.color==="b"),l=c?-1:1,h=a&7,u=c?a>>4:7-(a>>4),f=7-Math.abs(h-3.5)-Math.abs(u-3.5),d=yh[o.type];switch(o.type){case"p":r[c][h]++,d+=u*u*2+f*3+((h===3||h===4)&&u>=3?13:0);break;case"n":d+=f*9-(u===0?16:0);break;case"b":d+=f*5-(u===0?9:0),i[c]++;break;case"r":d+=u===6?25:f*2,t++;break;case"q":d+=f*2,t+=2;break;case"k":n[c]=[h,u,f];break}e+=l*d}for(let a of[0,1]){let[o,c,l]=n[a],h=r[a],u=i[a]>1?26:0;u+=t>3?((o===6||o===2)&&c===0?43:0)-c*14:l*9;for(let f=0;f<8;f++)h[f]&&(u-=13*(h[f]-1)+(!h[f-1]&&!h[f+1]?10:0));e+=(a?-1:1)*u}return(s.turn()==="w"?e:-e)+5}function Gg({history:s=[],level:e=1,fen:t,limit:n,book:i=!0}){let r=new ns(t),a=new Map;for(let p of s)a.set(r.hash(),(a.get(r.hash())||0)+1),r.move(p);if(r.isGameOver())return null;let o=i&&N1[s.join(" ")];if(!t&&o)return o[Math.floor(Math.random()*o.length)];let c=r._moves(),l=Hg(c[0]),h=0;if(c.length===1)return l;let u=Symbol(),f=performance.now()+(n??[150,440,1100][e]),d=new Map,g=p=>(p.promotion?yh[p.promotion]*12:0)+(p.captured?yh[p.captured]*10-yh[p.piece]:0)+(p.flags&96?50:0);function b(p,x,v,_,A){let T=r.hash(),w=a.get(T)||0;a.set(T,w+1),r._makeMove(p);try{return-m(x,-_,-v,A)}finally{r._undoMove(),a.set(T,w)}}function m(p,x,v,_){if((++h&127)===0&&performance.now()>f)throw u;let A=r.isCheck(),T=r.hash();if((a.get(T)||0)>=2||r.isInsufficientMaterial())return 0;let w=d.get(T);if(w&&w.depth>=p&&w.ply===_&&w.exact)return w.score;let E=r._moves();if(!E.length)return A?-5e4+_:0;if(r.isDrawByFiftyMoves())return 0;if(p<=0){let y=U1(r);if(p<=-3)return y;if(!A){if(y>=v)return y;x=Math.max(y,x),E=E.filter(S=>S.captured||S.promotion)}}let M=x;E.sort((y,S)=>g(S)-g(y));for(let y of E){let S=b(y,p-1,x,v,_+1);if(S>=v)return S;S>x&&(x=S)}return x>M&&p>0&&d.size<25e3&&d.set(T,{score:x,depth:p,ply:_,exact:!0}),x}for(let p=1,depth=e===0&&Math.random()<.32?1:[2,4,6][e];p<=depth;p++){let x=-6e4,v=[],_=[110,16,2][e];try{for(let T of c){let w=b(T,p-1,x-_,6e4,1);v.push({m:T,score:w}),x=Math.max(x,w)}}catch(T){if(T!==u)throw T;break}v.sort((T,w)=>w.score-T.score),c=v.map(T=>T.m);let A=v.filter(T=>T.score>=v[0].score-_*.95);if(l=Hg(A[Math.floor(Math.random()*A.length)].m),x>49e3||performance.now()>=f)break}return l}var O1,le=s=>document.getElementById(s),Ni=le("stage"),hi=document.createElement("canvas");var jg=new hh().setMeshoptDecoder(rg),pn=new $s,Cn=new Ut(24,1,.08,90),Ia=tg(pn,Cn,!0),Pi=null;function k1(s){let e=s.idle.mixer,t=s.clips.map(o=>e.existingAction(o)).filter(o=>o?.isScheduled()).map(o=>[o,o.weight]),n=ng(e,s.clips),i=s.node.rotation.y,r=-1/0,a=0;for(let o=0;o<16;o++){let c=(o-8)*Math.PI/8,l=i+c,h=s.node.position.clone().add(new I(-.12,0,-.84).applyAxisAngle(new I(0,1,0),l)),u=Math.min(1,4.14-Math.max(Math.abs(h.x),Math.abs(h.z)));for(let f of Nt.values())f!==s&&(u=Math.min(u,h.distanceTo(f.node.position)));u-=Math.abs(c)*.045,u>r&&(r=u,a=c)}return{king:s,t:0,done:!1,step(o){let c=this.t=Math.min(1,this.t+o/3.38),l=Tr(c/.1);for(let[h,u]of t)h.setEffectiveWeight(u*(1-l));s.node.rotation.y=i+a*Tr((c-.043)/.36),n(c,l),c===1&&!this.done&&(this.done=!0,Pd())}}}function B1(){Ia.begin();for(let s of Nt.values())if(s.node.visible){if(s.duelCue){let{id:e,t,arc:n}=s.duelCue;Ia.draw(s,e,t,n);continue}if(s.node.parent===pn){if(s===Pi?.king){Ia.draw(s,"mate",Pi.t,null,"shards");continue}s.fxMove?Ia.draw(s,s.fxMove.id,s.fxMove.t):Di&&s.idle.current!=="guard"&&Ia.draw(s,s.idle.current,s.idle.progress)}}Ia.finish()}var Rh=new Map,Nt=new Map,Yg={k:"king",q:"queen",r:"rook",n:"knight",b:"bishop",p:"pawn"},Mh={get k(){return window.lcText("Король")},get q(){return window.lcText("Ферзь")},get r(){return window.lcText("Ладья")},get n(){return window.lcText("Конь")},get b(){return window.lcText("Слон")},get p(){return window.lcText("Пешка")}},Jo={w:10279935,b:16756332},Kg=s=>s==="w"?"b":"w",xd=s=>s==="w"?"var(--ice)":"var(--fire)",Td=s=>[s.charCodeAt(0)-97,8-Number(s[1])];function Da(s){let[e,t]=Td(s);return new I(e-3.5,0,t-3.5)}function Tr(s){return s=ci.clamp(s,0,1),s*s*(3-2*s)}var Zg,Li,kt,Us=!1,Di=!0,Ch="w",yd="w",Sh=0,$g,Qo,Kt=null,ht=new ns,on="w",Cr=1,en="",jn=[],Pt=[],Ns="",wh="w",Ph=!0;const vp21=window.chessProfile||{lite:false,stageAt:()=>{}};// One rules engine and input controller. Both views use the game's camera.
let palace,classic=!window.touring&&window.pref.set==='classic',dragFrame,nordicLoaded=false;
function makePalace(){
 const T={Scene:$s,Mesh:at,Box:bi,Cylinder:_i,Basic:Mt,Shader:ii,Tex:yn,Plane:Nn,V:I,Geo:bt,Attr:mt,Camera:Ut,Group:Rt,Ray:Po,Renderer:th,Color:We};
 let camera=Cn;const scene=new T.Scene(),templates={},geocache={},board=document.createElement('canvas'),walnut=document.createElement('canvas');
 const hardware=Zg==="WebGL 2";
 let angle,tilt,zoom,hitMesh,renderer;
 // Radiance of a studio reflected in the turnings. Fixed world orientation.
// The two rows store sharp and satin responses in sqrt(HDR/8), shared with CPU.
function makeStudio(){
 const W=512,H=128,canvas=document.createElement('canvas');
 canvas.width=W;canvas.height=2*H;
 const ctx=canvas.getContext('2d'),im=ctx.createImageData(W,2*H);
 for(let pass=0;pass<2;pass++)for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  const y=1-(j+.5)*2/H,a=((i+.5)/W-.5)*Math.PI*2;
  const card=(a0,b,w,h,intensity)=>{
   let d=Math.abs(a-a0);d=Math.min(d,2*Math.PI-d);
   const blur=pass?.155:.041;
   let dx=Math.max(0,d-w),dy=Math.max(0,Math.abs(y-b)-h);
   return intensity*(w+.027)/(w+.68*blur)*(h+.027)/(h+.68*blur)*Math.exp(-(dx*dx+dy*dy)/(blur*blur));
  };
  const top=Math.max(0,y),floor=Math.max(0,-y);
  const ceiling=top**2*1.15+.04;
  const bounce=.55*floor+.105*Math.exp(-((y+.25)**2)*43);
  const key=card(-.81,.49,.33,.31,4.6)+card(-1.31,.45,.048,.36,3.8);
  const fill=card(1.05,.27,.12,.43,3.6)+card(.32,.54,.27,.08,1.3);
  const back=card(2.40,.38,.38,.34,4)+card(-2.51,.19,.16,.4,2.1);
  const horizon=.24*Math.exp(-((y+.075)**2)*180)+card(-.32,-.32,.42,.045,.58);
  const k=4*(i+W*(j+pass*H));
  let red=ceiling+bounce+key+fill*.93+back+horizon;
  let green=ceiling*.98+bounce*.56+key*.956+fill+back*.81+horizon*.72;
  let blue=ceiling*.99+bounce*.26+key*.87+fill*1.14+back*.65+horizon*.49;
  im.data[k]=255*Math.sqrt(red/8);im.data[k+1]=255*Math.sqrt(green/8);im.data[k+2]=255*Math.sqrt(blue/8);im.data[k+3]=255;
 }
 ctx.putImageData(im,0,0);
 const map=new T.Tex(canvas);map.wrapS=1000;map.generateMipmaps=false;map.minFilter=1006;
 return {map,px:im.data,W,H}
}
const studioLights=makeStudio();
const vs=`varying vec3 N,P,W;varying vec2 U;void main(){
 U=uv;W=position;N=normalMatrix*normal;P=(modelViewMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*vec4(P,1.);}`;
function metal(kind,recess=0){
 return new T.Shader({side:2,uniforms:{kind:{value:kind},art:{value:art},studioLUT:{value:studioLights.map},recess:{value:recess}},vertexShader:vs,fragmentShader:`
 varying vec3 N,P,W; varying vec2 U;
 uniform sampler2D studioLUT,art;
 uniform float kind,recess;
 vec3 worldDir(vec3 d){return d*mat3(viewMatrix);}
 vec3 studio(vec3 r,float satin){
   vec2 st=vec2(atan(r.x,r.z)*.15915494+.5,.25+.246*r.y);
   vec3 e=mix(texture2D(studioLUT,st+vec2(0.,.5)).rgb,texture2D(studioLUT,st).rgb,satin);
   return e*e*8.;
 }
 float grit(vec3 p){
   p=fract(p*vec3(.1031,.1021,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z)-.5;
 }
 vec3 film(vec3 x){x=max(x,vec3(.00001));return pow(clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.),vec3(.454545));}
 void main(){
   vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.), v=normalize(-P);
   float micro=grit(floor(W*330.))*(1.-smoothstep(.002,.011,length(fwidth(W))));
   float engraving=texture2D(art,U).r;
   float brush=grit(floor(W*vec3(11.,630.,11.)))*(1.-smoothstep(.0008,.008,fwidth(W.y)));
   float metalMask=step(1.5,kind);
   vec3 groove=vec3(0.);
   if(kind>2.5){
     groove=dFdx(engraving)*normalize(dFdx(P))+dFdy(engraving)*normalize(dFdy(P));
     n=normalize(n-.31*groove);
   }
   vec3 nn=worldDir(n);
   nn=normalize(nn+vec3(micro*.004,metalMask*(brush*.015+micro*.009),0.));
   vec3 eye=worldDir(v),ray=reflect(-eye,nn);
   float K=max(dot(nn,normalize(vec3(-.69,.86,.54))),0.);
   float F=max(dot(nn,normalize(vec3(.69,.43,-.64))),0.);
   float NV=clamp(dot(nn,eye),0.,1.),fres=pow(1.-NV,5.);
   float oc=1.-.87*recess*U.x;
   float sky=clamp(.5+.5*nn.y,0.,1.);
   float wrap=.145+.19*sky+.49*K+.22*F;
   vec3 env=studio(ray,kind<1.5?.71:.24+brush*.11);
   vec3 result;
   if(kind>1.5){
     vec3 reflectance=mix(vec3(.985,.575,.185),vec3(1.),fres);
     result=reflectance*(env*.84+vec3(.12,.085,.047)*wrap)*(1.+micro*.053);
     if(kind>2.5)result*=.38+.78*engraving;
   }else{
     float tint=grit(floor(W*68.))*.009;
     vec3 base=kind<.5?vec3(1.07,.862,.59):vec3(.029,.026,.027);
     vec3 bounce=vec3(.095,.037,.009)*(1.-sky);
     float polish=kind<.5?.038:.065;
     result=(base*(wrap+bounce)*(1.+tint+micro*.017)+env*(polish+.28*fres))*oc*oc;
   }
   gl_FragColor=vec4(film(result),1.);
 }`});
}

// Closed, bevelled mitre from tools/mitre.py. Layout is XYZ, normal, recess, then indices.
function makeMitre(){
 const bytes=Uint8Array.from(atob('MwVPPFH/9SJFzCL9AADwByA+AABBJdHNAAAAAD8FTzwAABQelMmu+QAAqwcgPg4C/SPRzaQJAADYBE88AgL7HYnJbAYAABEFTzxbAREiZ8whCQAAVQcgPgoDayLRzUIOAACLBE88nwLiHInJSAoAAOAGID74A0Qg0c2hEgAAKQRPPDED4BqAyaAOAACdBSA+nQVYGtHNWBoAALUDTzy1AzoZiclrEQAAMQNPPCkEUxeUyQQUAADVBCA+TAauFtHNjx0AAJ8CTzyLBF4SeMlmGAAACgMgPlUHQg7RzWsiAAACAk882ASdEZnJOxkAAFsBTzwRBScNicmyGwAADgIgPqsHpAnRzfwjAACvAE88MwWqCIDJWB0AAAAAID7wBwAA0c1BJQAAAABPPD8FUgaUyRQeAAD3/iA+3wcj+9HN8CQAAFH/TzwzBY4BicmeHgAA8v0gPqsHXPbRzf0jAACl/k88EQWe/pnJvR4AAP79TzzYBIX4fcmmHQAA9vwgPlUHvvHRzWsiAABh/U88iwQC9YDJjhwAACv7ID5MBlLp0c2PHQAAz/xPPCkE9vKZyd4bAABL/E88tQOY7onJPRkAAGP6ID6dBajl0c1YGgAA1/tPPDED6+qAyS0WAAAg+SA++AO839HNoRIAAHX7TzyfAknpmcnCFAAAKPtPPAICROaJyaoQAABV+CA+DgID3NHNpAkAAO/6TzxbAe3jfckdDAAAIfggPgkBENvRzd0EAADN+k88rwDU4onJbQkAABD4ID4AAL/a0c0AAAAAwfpPPAAA7OGUyVIGAAAh+CA+9/4Q29HNI/sAAM36TzxR/1jhmcmkAgAA7/pPPKX+ceGJyYz9AABV+CA+8v0D3NHNXPYAACj7Tzz+/QXiicmU+QAAq/ggPvb8ld3Rzb7xAAB1+088Yf0e44nJuPUAACD5ID4I/Lzf0c1f7QAA1/tPPM/8IOWAyWDxAABj+iA+Y/qo5dHNqOUAAEv8TzxL/MbmicmV7gAAz/xPPNf7reiUyfzrAAAr+yA+tPlS6dHNceIAAGH9Tzx1+6LteMma5wAA9vwgPqv4vvHRzZXdAAD+/U88KPtj7pnJxeYAAKX+Tzzv+tnyiclO5AAA8v0gPlX4XPbRzQTcAABR/088zfpW94DJqOIAAAAAID4Q+AAA0c2/2gAAAABPPMH6rvmUyezhAAAJASA+IfjdBNHNENsAAK8ATzzN+nL+icli4QAADgIgPlX4pAnRzQPcAABbAU887/piAZnJQ+EAAAICTzwo+3sHfcla4gAACgMgPqv4Qg7RzZXdAACfAk88dfv+CoDJcuMAANUEID60+a4W0c1x4gAAMQNPPNf7Cg2ZySLkAAC1A088S/xoEYnJw+YAAJ0FID5j+lga0c2o5QAAKQRPPM/8FRWAydPpAADgBiA+CPxEINHNX+0AAIsETzxh/bcWmck+6wAA2ARPPP79vBmJyVbvAACrByA+8v39I9HNXPYAABEFTzyl/hMcfcnj8wAA3wcgPvf+8CTRzSP7AAAy/uBMXQww+UUb0zd2FQb9EE8cC6zxAR16NQAAwPzATCIM3fBiFb44AADfByA+CQHwJNHN3QQAADMFTzyvANsjBs24BAAAQAoAQAAASi3u1AAAAADnCQBApwK/K+7UuQsAAHgJAEDsA9cp7tRVEQAA4AgAQCAFOSfu1KUWAABMBiA+1QSPHdHNrhYAACIIAEA9Bu4j7tSSGwAAPQYAQCIIkhvu1O4jAAD4AyA+4AahEtHNRCAAACAFAEDgCKUW7tQ5JwAA7AMAQHgJVRHu1NcpAABXAQBAKgrpBe7U5ywAAAkBID7fB90E0c3wJAAAAAAAQEAKAADu1EotAABZ/QBA5wlH9O7UvysAABT8AEB4Cavu7tTXKQAA4PoAQOAIW+nu1DknAAAI/CA+4AZf7dHNRCAAAMP5AEAiCG7k7tTuIwAA3vcAQD0GEtzu1JIbAAC0+SA+1QRx4tHNrhYAAIj2AEDsAynW7tRVEQAAq/ggPgoDld3RzUIOAADW9QBAVwEZ0+7U6QUAAMD1AEAAALbS7tQAAAAAGfYAQFn9QdTu1Ef0AACI9gBAFPwp1u7Uq+4AACD3AEDg+sfY7tRb6QAAtPkgPiv7ceLRzVLpAADe9wBAw/kS3O7UbuQAAMP5AEDe927k7tQS3AAACPwgPiD5X+3RzbzfAADg+gBAIPdb6e7Ux9gAABT8AECI9qvu7tQp1gAAqf4AQNb1F/ru1BnTAAD3/iA+Ifgj+9HNENsAAAAAAEDA9QAA7tS20gAApwIAQBn2uQvu1EHUAADsAwBAiPZVEe7UKdYAACAFAEAg96UW7tTH2AAA+AMgPiD5oRLRzbzfAAA9BgBA3veSG+7UEtwAACIIAEDD+e4j7tRu5AAATAYgPiv7jx3RzVLpAAB4CQBAFPzXKe7Uq+4AAFUHID72/Gsi0c2+8QAAKgoAQKn+5yzu1Bf6AACWC/BBhwELNbHf/AYAACoKAEBXAecs7tTpBQAASgvwQQYDrjOx39kNAAAfCvBB2AVWLrHfwBoAAEQI8EFECNUlsd/VJQAAPwcAQD8HBiDu1AYgAAAdB/BBRgmSILHfcioAANgF8EEfCsAasd9WLgAAeQTwQcwKeRSx324xAACnAgBA5wm5C+7UvysAAIcB8EGWC/wGsd8LNQAAef7wQZYLBPmx3ws1AACp/gBAKgoX+u3U5ywAAPr88EFKCyfysd+uMwAAKPrwQR8KQOWx31YuAADj+PBBRglu37HfcioAAMH4AEA/B/rf7tQGIAAAvPfwQUQIK9qx39UlAADh9fBB2AWq0bHfwBoAACD3AEAgBcfY7tSlFgAANPXwQXkEks6x33kUAAAZ9gBApwJB1O7UuQsAAGr08EGHAfXKsd/8BgAAavTwQXn+9cqx3wT5AADW9QBAqf4Z0+7UF/oAALb08EH6/FLMsd8n8gAA4fXwQSj6qtGx30DlAAC89/BBvPcr2rHfK9oAAMH4AEDB+Prf7tT63wAA4/jwQbr2bt+x347VAAAo+vBB4fVA5bHfqtEAAIf78EE09Yfrsd+SzgAAWf0AQBn2R/Tu1EHUAAB5/vBBavQE+bHf9coAAIcB8EFq9PwGsd/1ygAAVwEAQNb16QXt1BnTAAAGA/BBtvTZDbHfUswAANgF8EHh9cAasd+q0QAAHQfwQbr2kiCx347VAAA/BwBAwfgGIO7U+t8AAEQI8EG899Ulsd8r2gAAHwrwQSj6Vi6x30DlAADgCABA4Po5J+7UW+kAAMwK8EGH+24xsd+H6wAA5wkAQFn9vyvu1Ef0AACWC/BBef4LNbHfBPkAALAL8EEAAIE1sd8AAAAApAwgRKoBazon67EHAABRDCBETQPqOCfrQA8AAMwK8EF5BG4xsd95FAAACwsgRGAGBzMn63YdAABGCfBBHQdyKrHfkiAAAAQJIEQECaopJ+uqKQAAwwcgRB4K3iMn678uAADhBCBEyAuMFifrbzYAAE0DIERRDEAPJ+vqOAAABgPwQUoL2Q2x364zAACqASBEpAyxByfrazoAAAAA8EGwCwAAsd+BNQAAVv4gRKQMT/gn62s6AACz/CBEUQzA8Cfr6jgAAIf78EHMCofrsd9uMQAAoPkgRAsLiuIn6wczAAD89iBEBAlW1ifrqikAAOL1IETDB0HRJ+veIwAAuvbwQR0HjtWx35IgAAD19CBEYAb5zCfrdh0AAK/zIERNAxbHJ+tADwAAtvTwQQYDUsyx39kNAABc8yBEqgGVxSfrsQcAAFD08EEAAH/Ksd8AAAAAXPMgRFb+lcUn60/4AACv8yBEs/wWxyfrwPAAADT18EGH+5LOsd+H6wAA9fQgRKD5+cwn64riAAC69vBB4/iO1bHfbt8AAPz2IET89lbWJ+tW1gAAPfggROL1Itwn60HRAAAf+yBEOPR06SfrkckAALP8IESv88DwJ+sWxwAA+vzwQbb0J/Kx31LMAABW/iBEXPNP+CfrlcUAAAAA8EFQ9AAAsd9/ygAAqgEgRFzzsQcn65XFAABNAyBEr/NADyfrFscAAHkE8EE09XkUsd+SzgAAYAYgRPX0dh0n6/nMAAAECSBE/PaqKSfrVtYAAB4KIEQ9+L8uJ+si3AAARgnwQeP4ciqx327fAAALCyBEoPkHMyfriuIAAFEMIESz/Oo4J+vA8AAASgvwQfr8rjOx3yfyAACkDCBEVv5rOifrT/gAAEANQEYAAN09G/cAAAAAwAwgRAAA7Don6wAAAAAjDUBGuwFWPRv3EwgAAMwMQEZuA8I7G/cDEAAAyAsgROEEbzYn64wWAAB6C0BGoAaTNRv37x4AAB4KIETDB78uJ+veIwAAgwpARhEIFDEb96klAAARCEBGgwqpJRv3FDEAAKAGQEZ6C+8eG/eTNQAAYAYgRAsLdh0n6wczAAASBUBGPgytFxv3KDkAALsBQEYjDRkIF/dUPQAAAABARkANGgAc9909AAAAACBEwAwAACfr7DoAAEX+QEYjDb73E/dOPUA27vpARj4MQ+jc9hc5AAAf+yBEyAt06SfrbzYAAGD5QEZ6CxHhG/eTNQAAPfggRB4KItwn678uAADv90BGgwpX2hv3FDEAAH31QEYRCOzOG/epJQAAhvRARqAGbcob9+8eAAA49CBE4QSRySfrjBYAADTzQEZuAz7EG/cDEAAA3fJARrsBqsIb9xMIAABA8yBEAAAUxSfrAAAAAMDyQEYAACPCG/cAAAAA3fJARkX+qsIb9+33AAA080BGkvw+xBv3/e8AADj0IEQf+5HJJ+t06QAAhvRARmD5bcob9xHhAADi9SBEPfhB0SfrItwAAH31QEbv9+zOG/dX2gAA7/dARn31V9ob9+zOAABg+UBGhvQR4Rv3bcoAAKD5IET19IriJ+v5zAAA7vpARsLzbegr98vGAABF/kBG3fLP9yj3rMJANgAAQEbA8iUA/fYnwgAAAAAgREDzAAAn6xTFAAC7AUBG3fITCBv3qsIAABIFQEbC860XG/fYxgAA4QQgRDj0jBYn65HJAACgBkBGhvTvHhv3bcoAAMMHIETi9d4jJ+tB0QAAEQhARn31qSUb9+zOAACDCkBG7/cUMRv3V9oAAHoLQEZg+ZM1G/cR4QAAyAsgRB/7bzYn63TpAADMDEBGkvzCOxv3/e8AACMNQEZF/lY9G/ft9wAAQw2ASL8B9T0DASgIAABbDIBIHgW8OQMB6hcAAD4MQEYSBSg5G/etFwAAlQuASLAGHzYDAT8fAACcCoBIJAiUMQMBCyYAAHUJgEh1CTAsAwEwLAAAXwlARl8Jvysb978rAACwBoBIlQs/HwMBHzYAAB4FgEhbDOoXAwG8OQAAbgNARswMAxAb98I7AAC/AYBIQw0oCAMB9T0AACsAr0cZDcfV9y1OA/0sAACOR+byrNkCMQ760C2V/zxHDw0j7TE60gwHMCP+9UbuDMYGIT5lAC014f77RgHzZuNfNoH04DIj/vVGEvNpBis+of8tNc/8lUe0DJQqwC1uAKo3bf0qRzPzzwuBPLH16TbP/JVHTPNBKg0u2/+qNxv830iFDC89xAw1AGI2W/wsSGLzhS5KKBf1cjcb/N9Ie/MdPeUMOgJjNuL6gEhbDFfnlAFoOUY7UPmASJULweADAR82AACL9oBIdQnQ0wMBMCwAAKH2QEZfCUHUG/e/KwAAZPWASCQIbM4DAQsmAABr9IBIsAbhyQMBPx8AAMLzQEYSBdjGG/etFwAApfOASB4FRMYDAeoXAAC98oBIvwELwgMBKAgAAL3ygEhB/gvCAwHY9wAApfOASOL6RMYDARboAADC80BG7vrYxhv3U+gAAGv0gEhQ+eHJAwHB4AAAZPWASNz3bM4DAfXZAACL9oBIi/bQ0wMB0NMAAKH2QEah9kHUG/dB1AAAUPmASGv0weADAeHJAACS/EBGNPO574/3QMTrO8T8WEca8z0GIvzvweY3Sv39RgTzW+9Q/dHDQTcu/rtG2/LjCHEIt8ITNf3+wUbG8k7whACBw4syAABGR7Hy5gd+/Q3C3yC/AYBIvfIoCAMBC8IAADgBgEi08owC9BEwxMkYvQEOScryFf8KAYTB8BZuA0BGNPMDEBv3PsQAAB4FgEil8+oXAwFExgAAsAaASGv0Px8DAeHJAAB1CYBIi/YwLAMB0NMAAF8JQEah9r8rG/dB1AAAnAqASNz3lDEDAfXZAACVC4BIUPkfNgMBweAAAD4MQEbu+ig5G/dT6AAAWwyASOL6vDkDARboAABDDYBIQf71PQMB2PcAADANoEoAAGs9kwsAAAAAYA2ASAAAfj4DAQAAAAC9DKBKagNTO5ML5Q8AAOsMgEh2A108AwEtEAAALwygSgwFvjiTC4EXAABsC6BKmAYxNZMLth4AAHYKoEoHCLowkwtkJQAAUwmgSlMJbiuTC24rAAAkCIBInAoLJgMBlDEAAJgGoEpsC7YekwsxNQAADAWgSi8MtRaUCxE5AAAG/RBP5PSy8fkcgMoAADP+0Uye86vmPQ/vyEMYwPzATN7zGvAVFyPIAAAV/J1JcQwKPnL4dv+BNBX8nUmP8xQ+vfgpAIE0UwCJR04NUAZo+u49NRs8AYBISw3E82cBRj3tF0r8U0pyDDM4qORcANgxSvxTSo7zLzio5J3+2DH0+qBKLwxK6f8L+jgAAGj5oEpsC0rhkwsxNQAA3PeASJwK9dkDAZQxAACt9qBKUwmS1JMLbisAAJT0oEqYBs/Kkwu2HgAA0fOgSgwFQseTC4EXAAAV84BIdgOjwwMBLRAAAEPzoEpqA63EkwvlDwAA0PKgSgAAlcKTCwAAAACg8oBIAACCwQMBAAAAAEPzoEqW/K3Ekwsb8AAAFfOASIr8o8MDAdPvAADR86BK9PpCx5MLf+gAAJT0oEpo+c/KkwtK4QAAivWgSvn3Rs+TC5zaAACt9qBKrfaS1JMLktQAANz3gEhk9fXZAwFszgAAaPmgSpT0SuGTC8/KAAD0+qBK0fMu6fgLD8cAAOL6gEil88fn5ABkxkY7F/w7SEDzjAET9XvCnDd2A4BI6ww8EGkBVzwAABYDeUrQDFj8mAJXPjYSvQEKSTcNOwwxCnA8RRYMBaBK0fMXF6wLG8cAAIkD8kpo8+8StB+TzfgQ/gSATGf0khC1Ew3HkA2+AyxLdQyIFSUSzDeaEP4EgEyZCz0L+xVrOY4NmAagSpT0th6TC8/KAAAkCIBIZPULJgMBbM4AAFMJoEqt9m4rkwuS1AAAbAugSmj5MTWTC0rhAAAvDKBK9Pq+OJMLf+gAAOsMgEiK/F08AwHT7wAAvQygSpb8UzuTCxvwAACQDMBMAACNOtwVAAAAABMNoEq5AeU8kwsECAAAdAzATKQBDTrcFaUHAACbC8BMzwQYNtwVaBYAAPcJwEymB3Qu3BWlIwAA4gjATOIIZyncFWcpAAAHCKBKdgpkJZMLujAAAKYHwEz3CZMjABZxLgAASAbATOEK3BwYFtgyAAATBqZNhgpUDCUb7jZHCygKLlFJAQE0aCI9BAAAIApgUQAAhDNkIwMAAADkCa5RAAC0L2EoRQA7BTH7wExl9L7pphXCyQAAFvxeSmjzYuKQB3zJbSy4+cBM4Qq54twVtTIAAPn3oEp2Cpzakwu6MAAAWvjATPcJW9zcFXQuAAAJ9sBMpgeM0dwVpSMAAIr1oEoHCEbPkwtkJQAAZfTATM8E6MncFWgWAADe88BMQANxx9wVKA8AAO3yoEq5ARvDkwsECAAAjPPATKQB88XcFaQHAABw88BMAABzxdwVAAAAAO3yoEpH/hvDkwv89wAAjPPATFz+88XcFVv4AABl9MBMMfvoydwVmOkAAAn2wExa+IzR3BVb3AAAHvfATB73mdbcFZnWAAD596BKivWc2pMLRs8AAFr4wEwJ9lvc3BWM0QAAuPnATB/1ueLcFUvNAACP/BBLOvMm5obdu9JBHnYDgEgV8yoQTwGkwwAAFAN3SjLzGAqUAmDCYBJIBsBMH/XcHBgWKM0AABMGpk169ZoV6BdyykcLBwigSor1ZCWTC0bPAACmB8BMCfabI+8VjtEAAPcJwExa+HQu3BVb3AAAdgqgSvn3ujCTC5zaAACbC8BMMfsYNtwVmOkAACIMwEzA/I843BXY8AAAEw2gSkf+5TyTC/z3AAB0DMBMXP4NOtwVXPgAAGcLEE+AAeI2Ax06BwAAHAsQT/oCejUBHVQOAAAiDMBMQAOPONwVKA8AAPYJEE/ABfIvAR2vGwAA4QrATEgGtTLcFUcdAAAgCRBPAAfsKwEdtCEAAAAAYFEgCgAADSO/MwAAAAAQT4ALAAABHV035AZpAT5QtQpPCVsfQjWTDkwAEE+F9M0C7Qg0wmARAAC/Tlv09wkpHizKMxIAABBPgPQAAAEdo8jkBov8EEuXDMAAmRWlOrgdiwaJVeMA5jZH8f0ZrgUSBuVUgAMDNTjfYfutCBIG5VSA/Es2Y+GbBK0IMfvATJsLwemhFUI2AABA+hBP9glR5AEd8i8AAAD5EE8gCUzeAR3sKwAAHvfATOIImdbcFWcpAADg9hBPAAcU1AEdtCEAAAr2EE/ABQ7QAR2vGwAAH/XATEgGS83cFUcdAABg9RBPZwTazAEdMBUAAOT0EE/6AobKAR1UDgAAmfQQT4ABHMkBHToHAACZ9BBPgP4cyQEdxvgAAOT0EE8G/YbKAR2s8QAA3vPATMD8ccfcFdjwAAAK9hBPQPoO0AEdUeQAAB/1wEy4+UvN3BW54gAA4PYQTwD5FNQBHUzeAADe9xBP3vfa2AEd2tgAAED6EE8K9lHkAR0O0AAAgP4QT5n0z/jSHALJAAAAAGBR4PUAAA0jQcwAAFIBYFH29SgHESPDzAAAaQE/UEz1MwltH8PKiw5DB+lO/QjLIs4koCQ4CSIIEE8iCO8mIR1EJwAA6AeaT+gHohYcIjovOQjiCMBMHvdnKdwVmdYAAC4H1U7k9mYiQiV223MJIggQT9732iYsHa/YAADoB5pPGPiHIQceo9Q5CCAJEE8A+ewrAR1M3gAA9gkQT0D68i8BHVHkAADhCsBMuPm1MtwVueIAAKAKEE+Z+yMzCB3T6gAAHAsQTwb9ejUBHazxAABnCxBPgP7iNgMdxvgAAOQJL1GmAgwyqCIpDgAAtgFUSfgMedLSKgQAWSTsBc5NPwp50tIqBAAMEysAr0cZDXnS0ioEAP0s5AkvUVr9fjKbI5X2AACMCEhQjwbbJ6sd6iVNB3MCWlHPCU8Kbx0pNggMUgFgUQoKKQcQIz0zAACKA4RSiwjHEtsmNi2bCS8CkFMmCIwMQyf7LgAAAAC/TqULcBJ+GoU1QRJMABBPewsW/dYU2jprEa7+YFEKCj/5DSNOMwAAgP4QT2cL1PjlHPQ2AAAg/GBRWwkz7A0jzy8AAJn7EE+gCtDqAR0mMwAA1vlgUQgIgOANIw4pAADe9xBPIgja2AEdJicAAPj3YFEqBvLWDSOAHwAAO/dgURAFMNMNI+AZAACl9mBR4AMx0A0jzhMAAPb1YFFSAbLMDSPBBgAAgPQQTwAAo8gBHQAAAAD29WBRrv6yzA0jP/kAAKX2YFEg/DHQDSMz7AAAYPUQT5n72swBHdDqAAD492BR1vny1g0jgOAAANb5YFH494DgDSPy1gAAAPkQT+D2TN4BHRTUAADw+mBRO/cg5g0jMNMAACD8YFGl9jPsDSMx0AAAmfsQT2D10OoBHdrMAABh/WBROPab8g0jBM4AAK7+YFH29T/5DSOyzAAAGgGQU6L3ZQZaJ97PAAB1AlpRMPZoCkIdw8kxDKAKEE9nBCMzCB0tFQAADgnSUDoFcyzWHk0fmgaMCEhQcfm5JX4tqetMBw4J0lDG+nMs1h6y4JoGZQkvUfL7zzNXGgXpKQanBLZT3gbiH+Yo4yJFB0gDwFWvBcUXlCgrKQAAOASQU08HlhhIJ/Ap4wInCjBRt/48NUggefoAAIALEE8AAF03AR0AAAAAZQWBVGUF9yBEKWsh3gX/A8BVNQX9HIAowiUAADsDkFM0+JESaCcu0wAATwRVU4r4bRtkFn7MDwiKA4RSdfepGdsoRdibCRoBkFNeCGUGWiciMAAAAACQU3AIAABoJ4MwAADm/pBTXgir+WgnGTAAAGH9YFHICZvyDSP8MQAAxfyQU8wHb+1oJ9IsAADw+mBRxQgg5g0j0CwAAMj7kFNPB77naCcDKgAA3fqQU7IGeOJoJ30mAADX+GBRKQdp2w0jlyQAAE75kFMjBYPZaCeIHQAANPiQUzsDLtNoJ5ESAAA49mBRnwIEzg0jZQ0AANr3kFMvAiTRaCeODAAAoveQUxoB589oJ1UGAADg9WBRAABBzA0jAAAAAKL3kFPm/ufPaCer+QAA2veQU9H9JNFoJ3LzAAA49mBRYf0Ezg0jm/IAADT4kFPF/C7TaCdv7QAAO/dgUfD6MNMNIyDmAACx+JBTyPv91WgnvucAAE75kFPd+oPZaCd44gAA1/hgUdf4adsNI2nbAADd+pBTTvl44mgng9kAAMj7kFOx+L7naCf91QAAxfyQUzT4b+1oJy7TAADm/pBTover+Wgn588AAAAAkFOQ9wAAaCd9zwAALwKQU9r3jAxDJwXRAAA4BJBTsfiTGEknD9bjAqgEtFMi+dIfkho60W0HSAPAVVH6xReUKNXWAAD/A8BVy/r9HIAoPtoAAGYEQFiUAJUyJCR2BgAAMwbsVakBRS+LJ2YKAABdBuxV1gCDLxcocQbNABoEQFhN/k4v2CNo7AAAMwbsVVf+ny4vJ/PxAAAQBsBVff3nK5Yoy+0AABMGOlWCAwApcyWvHKAENQXAVf8DtiWUKPAcAADHBelUbwTOMGgjdRArBaQEwFWkBJ0hlCidIQAApATAVVz7nSGUKGPeAADHBelUkfuqKLsayNgrBWUFgVSb+kkkPCqc494FTwRVU3YH1hYFIecvDwg7A5BTzAeREmgn0iwAAIMCwFUQBjESlCjrKwAAswHAVVcGTgyUKOotAADbAMBVggY0BpQoIS8AACX/wFWCBsz5lCghLwAATf7AVVcGsvOUKOotAADR/ZBTJghy82gn3C4AALj8wFWvBTvolCgrKQAAAfzAVTUFEOOUKLYlAAAJ+pBT9wWy3WgnTiIAAMv6wFX/A0ralCjwHAAAUfrAVUgD1daUKMUXAACx+JBTOAT91WgnQhgAAPD5wFWDAhXUlCgxEgAAfvnAVdsA39CUKDQGAACQ95BTAAB9z2gnAAAAAH75wFUl/9/QlCjM+QAA8PnAVX39FdSUKM/tAADL+sBVAfxK2pQoEOMAAAn6kFMJ+rLdaCey3QAAAfzAVcv6EOOUKEraAAB9/cBV8PnP7ZQoFdQAAE3+wFWp+bLzlCgW0gAA0f2QU9r3cvNoJyTRAAAl/8BVfvnM+ZQo39AAANsAwFV++TQGlCjf0AAAswHAVan5TgyUKBbSAABLBnZVmwLKLFImxhQ3BK8FwFVIAysplCjFFwAANQXAVQH8tiWUKBDjAAATBjpVfvziLHgcHt+gBK8FwFW4/CsplCg76AAASwZ2VWX90i4ZIwrqNwRdBuxVKv+jLwsoNfrNAHAEQFgAAP4yJCQzAAAAkAbAVQAAADFXJg36uQMaBEBYswEJLyQkshMAABAGwFWDAucrlig1EgAA2ANAWDgCQiwkJFMZAAAjA0BYIwMwJOAjMCQAALQCQFiFAysf2COfKAAAOAJAWNgDlxngI1MsAACzAUBYGgSYE9cjTi8AACYBQFhJBD8N4CNvMQAAlABAWGYErwbXI8QyAAAAAMBVkAYAAJQoiS8AAGz/QFhmBFH52CPDMgAA2v5AWEkEwfLgI28xAAB9/cBVEAbP7ZQo6ysAAE3+QFgaBGjs1yNOLwAAyP1AWNgDaebgI1MsAABM/UBYhQPV4NcjnygAAFz7wFWkBGPelCidIQAA3fxAWCMD0NvgIzAkAAB7/EBYtAJh19cjKx8AACj8QFg4Aq3T4COXGQAA5vtAWLMBstDYI5gTAACp+cBVswEW0pQoTgwAALf7QFgmAbLOJCQCDQAAkPtAWAAAzMzXIwAAAABw+cBVAAB30JQoAAAAAJr7QFhs/0LN4CNS+QAAqfnAVU3+FtKUKLLzAADm+0BYTf630OAjauwAACj8QFjI/ajT1yNm5gAAUfrAVbj81daUKDvoAADd/EBY3fzL29gjzNsAAFz7wFVc+2PelChj3gAATP1AWHv82ODgI2bXAADI/UBYKPxm5tgjqNMAALj8wFVR+jvolCjV1gAATf5AWOb7q+wkJNDQAADa/kBYt/uc8iQkzM4AAGz/QFia+1H51yM8zQAAAADAVXD5AACUKHfQAACUAEBYmvuvBtcjPM0AACYBQFi3+2QNJCTMzgAAgwLAVfD5MRKUKBXUAACzAUBY5vtVEyQk0NAAADgCQFgo/JoZ1yOo0wAAtAJAWHv8KB/gI2bXAAAjA0BY3fw0JNcjy9sAAIUDQFhM/ZMoJCQe4QAA2ANAWMj9ECwkJFXmAABmBEBYbP/DMtcjUfkAALP+YFs9Ann8Yj5pAQAAqf9gW2/9jPn3PQD7AABo/WBbAAD8+NA9AQYAAEkDQFqR/1o3bhwj+gAAMwNAWtsA1DVLHG8OAABJBEBYJgF1MdcjQQ0AAKECQFoEAgktohyIIAAAhQNAWLQCnyjXIysfAAAEAkBaoQLsIU8cNSwAAEUBQFoPAxAVshxfMwAAbwBAWkkDQwd/HCY3AAAAAEBYcAQAAOAjLjMAAJH/QFpJA8D4hxwiNwAAu/5AWg8D7uqwHGAzAAD8/UBaoQIU3kwcNiwAAF/9QFoEAs7TWRznIQAA8fxAWkUB58szHO0TAACa+0BYlAB4zSQk2gYAALD8QFoAAFzIbhxqAQAAzfxAWiX/Rcp/HJrxAAC3+0BY2v6Lztcjv/IAACL9QFpY/tTPfxww5AAAe/xAWEz9ZtfgI9jgAACo/UBaqP2r2H8cq9gAAFj+QFoi/bTlshwazwAAkf9AWrf8GfeyHDLJAAAAAEBYkPsAAOAj0swAAG8AQFq3/I8IthwmyQAAqAFAWiL9mxpsHBvPAABYAkBaqP1tKLIc8dkAAA8DQFq7/qIyshw36QAASQRAWNr+bzHgI8HyAADdAixbdQDiMVYhghEAAKwCLFscAS80axvEFAAADwIsWwoCQCsLGx4kAABwAS1bhALqHnIZ/i8AAGEALVvgApkIYBoBOAAAmf8tW98CzPCRG/41AACQ/ixbhAL/5xMcazIAAPT9LVsNAoXaJhk8KwAAc/0sW2IBiMxkGb8YAAA5/Sxb0wAryh8aEBIAADP9LVtA/1XILRgV8QAAff0tW43+Fs4uGC/jAADz/S1b8/0/1y4YP9cAAI3+LVt9/bDk/RcpzQAAn/8tWyD9Svj+G6fIAAC5ACxbM/1fE80a98oAAHMBLVt9/cYcAxeEzQAADQItW/P95ywXHbDfAACuAi1b5P4vNnMaje8AALX88UpzDLskJc8NDeYu5/vPSK0MyvaQGtI3qzbg+6RJlwyr7jP6xDuPNOD7o0lp8xT4S/Qfw5U05PvDSEfzx+q3AT3FsTYi/CNI2AyJ72vyvjp9N8T8VEfmDJTvsBDzOfM3W/wsSJ4M4DnxE5wMcjcu/rtGJQ0d6JQMXzgTNUD9AEf6DGQDmf5kPlg3bf0qR80MnhhyOYX/6Tar/wdHRQ3O6BEBBzpQKOf+wEY5DZ4DqgNKPswy4f77Rv8MaAIPPSEN4DIU/GBKlQzs8QMReDqNKwIFOTypANISrsQ7+gAADQU5PAAAORpExwAAAADNBDA8ogD8BTvCl/gAANgEMDwAANgJSMIAAAAA4QQ5PE8BahOuxLr8AACuBDA8QQFIBufBtfwAAKsEOTzvAawTrsRN/wAAYAQ5PIcCmROuxN0BAAAyBDA8bAKEBwTCNf0AAHkEMDzaAcELz8LeBAAAAgQ5PBMDLxOuxGkEAACSAzk8kgNvEq7E4wYAANgDMDzzAswKAMNJCAAA8wIwPNgDQQgMwhYAAABtAzA8bQOgBQLCoAUAAIcCOTxgBAgQrsRrCwAAEwM5PAIE+A9Fx88UAABsAjA8MgTECB/CwgAAAO8BOTyrBPsM8cNvCwAAQQEwPK4EiQXfwfMDAADaATA8eQTeBM/CwAsAAE8BOTzhBMoGRcdVGQAAqQA5PAIFlgnxw2YOAAAAADk8DQWgB/HDhg8AAKIAMDzNBMcBAMN/DQAAV/85PAIFxQWuxNESAABe/zA8zQRpBzvC/QUAAAAAMDzYBAAASMLYCQAAsf45POEERgOvxGoTAAC//jA8rgRrAczB6wUAABH+OTyrBLEArsSrEwAAlP0wPDIEugMfwvgHAAAm/jA8eQQi+8/CwAsAAHn9OTxgBOPyRce2FgAA7fw5PAIEmfzxw/UQAABu/Dk8kgNo+vHDXhAAAA39MDzYA7L4qsKECQAAKPwwPPMCAgE7wnkJAACT/DA8bQMJ+UjC9wYAAP77OTwTAzPrRMf2DwAAzvswPGwCOv7zwUUHAACg+zk8hwJK6UXHHQ0AAFX7OTzvAZX08cP+DAAAH/s5PE8B0vCuxIYMAACH+zA82gFu8wDDNQUAAP76OTypAJrx8cOWCQAAUvswPEEBvvY9wnsCAADz+jk8AAB68PHDoAcAADP7MDyiAILyAMPHAQAA/vo5PFf/Lu2uxMUFAAAz+zA8Xv8E+jvCaQcAACj7MDwAACj2SMIAAAAAH/s5PLH+luyuxEYDAABS+zA8v/7P+d/B1AIAAFX7OTwR/lTsrsSzAAAAoPs5PHn9Z+yuxCP+AADO+zA8lP18+ATCywIAAIf7MDwm/j/0z8Ii+wAA/vs5PO380eyuxJf7AABu/Dk8bvyR7a7EHfkAACj8MDwN/TT1AMO39wAADf0wPCj8h/Y7wgEBAACT/DA8k/zM+u/BzPoAAHn9OTyg+/jvrsSV9AAA7fw5PP77CPBFxzHrAACU/TA8zvs89x/CP/8AABH+OTxV+wXz8cOR9AAAv/4wPFL7b/nzwWj8AAAm/jA8h/vS+3fC5/UAALH+OTwf+zb5Rcer5gAAV/85PP76avbxw5rxAAAAADk88/pg+PHDevAAAF7/MDwz+zn+AMOB8gAAqQA5PP76O/quxC/tAACiADA8M/uX+DvCA/oAAAAAMDwo+wAASMIo9gAATwE5PB/7uvyvxJbsAABBATA8Uvvh/dTB8vkAAO8BOTxV+0//rsRV7AAAbAIwPM77Nf0Ewnz4AADaATA8h/veBM/CQPQAAIcCOTyg+x0NRcdK6QAAEwM5PP77ZwPxwwvvAACSAzk8bvyYBfHDou8AAPMCMDwo/EkIAMM09QAA2AMwPA39/v47wof2AABtAzA8k/x1BizCi/kAAAIEOTzt/M0URMcK8AAAMgQwPJT9xgHzwbv4AABgBDk8ef22FkXH4/IAAKsEOTwR/msL8cMC8wAA4QQ5PLH+Lg+uxHrzAAB5BDA8Jv6SDADDy/oAAAIFOTxX/2YO8cNq9gAArgQwPL/+fggfwrn9AADNBDA8Xv92CHTC2QYAAO4Af0gYDdzISBkND4soNwCkR0ANQ/nRLtsofScFAYBIPg3R0OYgchhQI+P+6kYnDSgNrSyvKZQym/8sRzYNA+OaMZsYri9g/R5H8QzwIu8Ybi3FNif+5EYWDfn7SjmpGN80zPyCR9oMWirCC28sezfM/INHJvNkGy4z1Oh3N2L9HUcO8yjudyzd1742J/7kRury9uMYKBzZ3zS2AVRJ+AwL3HsyEQhZJPcCkUrEDJfZdCxUFYca5AKVSp8MpctEHscPfR67AUFJIQ3Y+wYyPCXzHwv82kioDD0axilgJjQ2BfyfSZMMGAHoA14+QjQ6/FdKlAwzDXPTzSmXMTv8V0ps89QwzeUY45UxBfyeSW3zmR/jHs3TRDQL/NdIVfOtCqD/a8I2Nu0Afkjo8vLkLTVi7ZIouwFCSd/yQdWlDDHUIyAEAX9IwfKM0EIhleiVI7YBVEkI8zfdlzJM9Fkk9wKRSj3zW9lZDHXQlBq/BI5McwsYzlwfyhTsFngDGkuADPMA4Tf7G6UY2QSSTJILttyqLv0VwxNSAwpLZwwtz30jORCgHKr8+kpe88Mcb+t3zLopTv65TJ7zaAfC2R/PoyG1/PFKjfPVLivbH+3mLuQClUph86LlvDfD9X0eaAMJS3Xzvdv7EWDQ0Ri/BI5MjfQCzkMfROvsFlIDCkuZ87HdtzOb+KAc2QSSTG70AeNZFljNwxN8AAtPaAvBCVD4QT14GPz/hE6vC1M3kAZTHGgahwAAT0MLTS1X3YwZ2Rt8AAtPl/QUDkHgCcx0GPz/hE5R9FQnlRV81GQahwAAT730LyaI0f/u2Rv0/2RObPQ2MpfgCuxcHuwFzk3B9UfdozMm+gsTCgfnTuf2G+tCHxPOrg0CBs1NmvVW5Tg36vNiEN4JhlFZAS8AuB37NucDxQlGUZwCXA3zNmPlXAIGClxRUgGqJkEwHAk2ANAI4VASBTTTKCrw9E0LVAlCUQcE8tFLG7/f2AdVCSlRAgRGx6UY/vbWBvEI7FAoBS0QNTm17I0JZQkvUQ4EfCOKMBARKQZSCFtQXgaU4PI1C/14DHEIZFB5BkgLaj1W/ZMKsgexT64HQuDVNS//AA7OB7dPzQdHCb094gLsCx8H/E75CKkVdyprKHYNAAfzTuAIqejLNaEVyQ+PAkBRygnxGGoVKDUsEWgBBlDECpU5nQtYFSMVjgIoUawJQDNQ5KYW1RNdAeNPrgoPJwfT7hJyGGgBBlA89SwQ4uIdyyAVXQHjT1L12yZe0kbuchiQAkBRNvYEFTrnm8o4EY4CKFFU9oQo49Mn7tUTsgexT1L4MuDMNboAAA5xCGRQh/kV80cnItGTCs4Ht08z+JPlFjgY+OsLUghbUKL5juDvNfMCeAzxCOxQ2Pr680ohfcyNCdAI4VDu+jXTKioLC00LVAlCUfn7L+HrIlHW2AfeCYZRp/6J/+YYrcbnA8UJRlFk/WvnUDkkBF4Cowk5UXH9Q+tZOncIoQMGCl1Rrv4ALgAlees+ALwEklPbBiws8hoPI8sKVgQkU4UH0z0AB+oF7Qu0BHBTxQaeN1Lo4Q/NDI8DUVKdCJg8dQsqCigOSQT/UnUHADhM6HIOGw5WBCRTe/ikIL7t7c3tC48DUVJj94UwKBxz5CgOSQT/Uov4Miuo1sztGw6CAyxSdPctOHDqGO+gEL0EkVMl+XQk7fCGz9YKtARwUzv5XizO1w7uzQxVBr9VrQFIM6UjdAIAAnoGvVXcAJIw5CbgBTQDdgaQVakBPTXBBzLgqwRWBl5VqAJXMh/5mtuFBT8GZVWxAh/84sbs5oMEIQYNVYoDgjJII4MKFwfVBbxUeQQqPrIDtPrfB3IFU1RyBS4+IAaC/uMIxgWUVG4EtDnt6XYJjwnVBbxUh/vrLOf1vNXfB3IFU1SO+q80QxtP7OMIxgWUVJL70C5U2s7ujwlkBSxUm/qxOAfoJvWzCiEGDVV2/MwmyPLR0BcHVgZeVVj9hCT61ZjjhQU/BmVVT/3YMdHatvmDBFUGv1VT/g4sCCtX9QACega9VST/SDZjF67rNAN2BpBVV/6cJPIw8vKrBEr8KUjGDFAwWQGhJzE3R/wwSEHz7zJNFnTjOjfq/upG2PL+2hocNNaBMgAAeUe/8nXSdxB92Kwrqfz6SpUM+i4JCvwnnClQ/sVMXgw9Ae4MIz2tH1z+s0w+DBUrJ98qH6wl7AXOTT8KWdPDKfcMDBMCBs1NZgoiBmU83g5jEPT/ZE6UC3wgAc6/ElweVf6rTL/zkCsK3sHi+CWjCThRjwJc31YzVw6YA+sG3U4A90DlUzhHBAEQVQkpUf77Dc1VG7wX1gbeCapRAAAsK5cJ1tNkBdMJwVEAAPTh4zOkEcoGggMsUowIgSsA1z4SoBCeBqxVAACDOMPl7QTTBIkGuVUAAGU3FOMoAcoDZAUsVGUFCjpN7DoMswqSAmBbVwBADlM7c/IAAMACUVuj/xgSyDu6/QAAkgJgW6n/PAoFPdkIAAC/AlFbYgAIJsUvp/IAAOACLVuf/1krtiyw+gAAZQJgW/wAlA6tPIL8AACPAlFbDwHaKEov5f4AAPYBUVv2AdgjfjJ9CAAA1AFgW9YBLwAePBgRAABiAVFbZwIwH4cyghMAAFUAYFuSAmIJGD1FCQAATQFgWz0CDPh2PLENAABcAFFbwAKHFygxmh4AAKv/YFuSAg0Ncjs3DgAAov9RW8ACGwxCMNQlAACe/lFbZwKr/84wCicAAAr+UVv2AUD2VzK8IwAAwf1gW0wBPvzDO+kRAAAr/mBb1QFH8GI8ZvwAAJb9UVteARDqvC/bIQAAVP1RW70AHeVpMlgZAAB//WBbrAAk8RQ8SPcAADr9UVsAAFjguzItEgAAGf0tWwAAUc2QIYYOAAB//WBbVP918S48iwgAAFL9UVtI/zvZXzD0BwAAwf1gW7T+wO8vPHcEAACZ/VFbnf572F0wpf0AACv+YFsr/tXsdDsEAgAACv5RWwr+bdpaMH3zAACz/mBbw/348tY8CPoAAJ3+UVuZ/aXfdTBi6QAAo/9RW0D9nOlkMe3gAAC2AFFbUv2r9V4yd9wAAK0AYFuA/Z4OIDwu9wAAYwFRW5n9KQC8MoDbAADUAWBbKv6bAFQ8r+8AAEwBYFvB/eYPcTxk/wAA9gFRWwr+cg18MO3aAACQAlFb8f5NFfMyuuIAAGUCYFsE/6EOmTx4BAAAkvxARswMue+P98A76zuLBolVHf9oOqX8/xWuBRIG5VSAA4YtLdUAAK0IxgWUVG4Ehi0t1QAAjwnGBZRUkvuGLS3VAACPCWQFLFRlBYYtLdUAALMKZAUsVJv6hi0t1QAAswoSBuVUgPyGLS3VAACtCEkE/1KL+IYtLdUAABsOtARwUzv5hi0t1QAAzQxJBP9SdQeGLS3VAAAbDrQEcFPFBoYtLdUAAM0MggMsUowIhi0t1QAAoBCOAihRVPaGLS3VAADVE4IDLFJ094YtLdUAAKAQhwAAT730hi0t1QAA2RtdAeNPUvWGLS3VAAByGF0B40+uCoYtLdUAAHIYjgIoUawJhi0t1QAA1RNV/qtMv/OHLS7V9//4JfT/ZE5s9IctLtX3/1wetfzxSo3zhy0u1ff/5i70/2RObPSGLS3VAABcHocAAE9DC4YtLdUAANkbtfzxSnMMki061QAA5i61/PFKjfOSLTrVAADmLlz+s0w+DJItOtUAAKwlXP6zTD4Mhi0t1QIArCW1/PFKjfOGLS3VAgDmLvT/ZE5s9IYtLdUCAFwe9P9kTpQLei0g1QAAXB5c/rNMPgx6LSDVAACsJfT/ZE5s9HotINUAAFwehwAAT0MLhC0r1QAA2Rv0/2ROlAuELSvVAABcHvT/ZE5s9IQtK9UAAFweUghbUKL5eNLRKgAAeAyyB7FPUvh40tEqAAAADlIIW1BeBnjS0SoAAHgMsgexT1L4e9LUKvz/AA7rBt1OAPd70tQq/P8BEOwFzk3B9XvS1Cr8/wsT7AXOTcH1k9LtKrr/CxO/BI5MjfST0u0quv/sFlIDCkuZ85PS7Sq6/6AcUgMKS5nzfdLWKtz/oBzkApVKYfN90tYq3P99HrYBVEkI833S1irc/1kkKwCvRxkNndL4KhMA/SzsBc5NwfWd0vgqEwALEysAr0cZDXrS0yocAP0s7gB/SBgNetLTKhwAiyi2AVRJ+Ax60tMqHABZJOwFzk3B9XjS0SoAAAsTKwCvRxkNeNLRKgAA/SzsBc5NPwp40tEqAAAME7YBVEn4DHnS0ioMAFkk5AKVSp8MedLSKgwAfR5SAwpLZwx50tIqDACgHFIDCktnDJnS8ypUAKAcvwSOTHMLmdLzKlQA7BbsBc5NPwqZ0vMqVAAME1IDCktnDHfSzyr9/6Ac7AXOTT8Kd9LPKv3/DBO2AVRJ+Ax30s8q/f9ZJOwFzk0/CnfS0Cr//wwTAAfzTuAId9LQKv//yQ+yB7FPrgd30tAq//8ADrIHsU+uB3jS0SoAAAAOtgFUSQjzJ9N6K9r9WSTsBc5NwfUn03or2v0LE+wFzk3B9XfSzyoDAAsTUgMKS5nzd9LPKgMAoBy2AVRJCPN30s8qAwBZJAAAAQACAAMABAAFAAYABwAEAAgACQAHAAkACgALAAoADAALAA0ADgAMAA4ADwAQAA8AEQAQABIAEwARABMAFAAVABUAFgAXABcAGAAZABgAGgAZABsAHAAaABwAHQAeAB0AHwAeACAAIQAfACEAIgAjACIAJAAjACQAJQAmACYAJwAoACgAKQAqACoAKwAsACsALQAsAC4ALwAtADAAMQAvADIAMwAxADMANAA1ADQANgA1ADcAOAA2ADgAOQA6ADkAOwA6ADwAPQA7AD0APgA/AD8AQABBAEEAQgBDAEIARABDAEUARgBEAEYARwBIAEcASQBIAEoASwBJAEsATABNAEwATgBNAE4ATwBQAFAAUQAAAFIAUwBUAFUABQBWAFcAVQABAFUAWAADAFgABgADAFkACAAGAFoAWwAIAFwACgBbAAoAXQANAF0AXgANAF8ADwBeAGAAEgAPABIAYQBiAGEAFABiAGMAFgAUABYAZAAYABgAZQAbABsAZgBnAGcAaAAdAGgAIAAdACAAaQBqAGkAIgBqACIAawBsAGsAJQBsACUAbQAnACcAbgApAG4AKwApACsAbwAuAG8AMAAuAHAAMgAwAHEAcgAyAHMANAByADQAdAA3AHQAdQA3AHYAOQB1AHcAPAA5ADwAeAB5AHgAPgB5AHoAQAA+AEAAewBCAEIAfABFAEUAfQB+AH4AfwBHAH8ASgBHAEoAgACBAIAATACBAEwAggCDAIIATwCDAE8AhABRAFEAVwABAFcAhQCGAIUAWACGAIcAWQBYAFkAiABaAIgAXABaAFwAiQCKAIkAXQCKAIsAXwBdAIwAYABfAI0AjgBgAI4AjwBhAI8AYwBhAGMAkACRAJAAZACRAJIAZQBkAGUAkwBmAJMAaABmAJQAlQBoAJYAaQCVAGkAlwCYAJcAawCYAJkAmgBrAJoAmwBtAJsAbgBtAG4AnACdAJwAbwCdAJ4AcABvAHAAnwBxAJ8AcwBxAHMAoAChAKAAdAChAKIAdgB0AKMAdwB2AKQApQB3AKUApgB4AKYAegB4AHoApwCoAKcAewCoAKkAfAB7AHwAqgB9AKoAfwB9AKsArAB/AK0AgACsAIAArgCvAK4AggCvALAAsQCCALEAsgCEALIAVwCEALMAtACFALQAhwCFALUAtgCHALYAtwCIALcAuACIALgAuQCJAIkAugCLALoAjACLAIwAuwCNAI0AvAC9AL0AvgCPAL4AvwCPAL8AwACQAMAAkgCQAMEAwgCSAMIAwwCTAMMAlACTAJQAxACWAJYAxQDGAMYAxwCXAMcAmQCXAJkAyADJAMkAygCbAMoAywCbAMsAzACcAMwAngCcAM0AzgCeAM4AzwCfAM8A0ACfANAA0QCgAKAA0gCiANIAowCiAKMA0wCkAKQA1ADVANUA1gCmANYA1wCmANcA2ACnANgAqQCnANkA2gCpANoA2wCqANsAqwCqAKsA3ACtAK0A3QDeAN4A3wCuAN8AsACuALAA4ADhAOEA4gCyAOIAswCyAOMAtADkAOUAtQC0AOYA5wC1AOcA6AC3AOgA6QC3AOoAuQDpALkA6wC6ALoA7ADtAO0A7gC7AO4AvAC7ALwA7wC+AL4A8ADxAPAAwADxAPIAwQDAAMEA8wD0APMAwwD0APUA9gDDAPcAxAD2AMQA+ADFAMUA+QDHAPkA+gDHAPoA+wDIAMgA/ADKAPwA/QDKAP4AzAD9AP8AzQDMAAABAQHNAAEBAgHPAAIBAwHPAAQB0QADAdEABQHSANIABgEHAQcBCAHTAAgB1ADTANQACQHWANYACgELAQoB2AALAQwB2QDYANkADQEOAQ0B2wAOAQ8BEAHbABEB3AAQAdwAEgHdAN0AEwHfABMBFAHfABQBFQHgAOAAFgHiABYB5ADiAOMAFwHlABcB5gDlAOYAGAEZARkBGgHoAOgAGwHqAOoAHAEdARwB6wAdAesAHgHsAB4B7gDsAB8BIAHuACABIQHvACIBIwEkASUBJgEnASgBKQEqASsBLAEtAS4B9QDzAC8B9wD1APcAMAExATAB+AAxATIB+QD4ADMBNAH5ADUB+wA0AfsANgH8ADYB/gD8AP4ANwH/ADcBAAH/AAABOAE5ATkBOgECAQIBOwEEAQQBPAE9ATwBBQE9AQUBPgEGAT4BCAEGAT8BQAFBAQkBQgFDAQwBCgFEAUUBRgFHAUUBSAEMAUgBSQENAUkBDwENAUoBEQEPAREBSwFMAUsBEgFMAU0BEwESAU4BTwETAVABFQFPARUBUQEWAVEB4wAWAVIBFwFTARcBVAFVAVUBVgEYARgBVwEaAVcBGwEaAVgBHAEbAVkBWgEcAVoBWwEeAR4BXAEfAV0BXgFfAWABLQFhAWIB7wBjAWQBYQFlAWYBLwEuAWcBaAEvAWgBaQEwAWkBMgEwATIBagEzAWoBNQEzAWsBbAE1AW0BNgFsATYBbgFvAW4BNwFvATcBcAFxAXEBcgE4ATgBcwE6AXMBOwE6AXQBPAE7AXUBdgE8AXYBdwE+AT4BeAF5AQgBegFAAXsBfAF9AX4BfwGAAYEBXAGCAX4BSgFJAYMBhAFKAYQBhQFLAYUBTQFLAU0BhgFOAYYBUAFOAYcBiAFQAYkBUQGIAVEBUgFTAYoBiwFSAYwBVAGLAVQBjQFWAY0BVwFWAVcBjgFYAY4BWQFYAY8BkAFZAZEBWwGQAVwBewEfAYIBkgGTAZQBlQGWAZcBmAF4AWYBmQFnAZkBmgFnAZsBaQGaAWkBnAGdAZwBagGdAWoBngFrAZ4BbQFrAZ8BoAFtAaEBbgGgAaIBowFuAaQBcAGjAXABpQFyAaUBcwFyAXMBpgF0AaYBdQF0AacBqAF1AakBdwGoAaoBeAF3AV8BqwGYAawBRwGtAawBfgFJAa4BgAGvAa4BsAGDAbEBhQGwAYUBsgGzAbIBhgGzAYYBtAGHAbQBiQGHAbUBtgGJAbcBUgG2AYoBuAGMAYwBuQG6AbkBjQG6AY0BuwG8AbsBjgG8Ab0BjwGOAZEBkwGSAb4BvwHAAVsBggFcAcEBwgHDAVQAxAFSAMUBxgHHAVMAyAFUAMgByQGZAckBmwGZAcoBywGbAcsBzAGcAZwBzQHOAc0BngHOAc8BnwGeAdABoQGfAdEBogGhAaIB0gGkAaQB0wHUAdMBpQHUAaUB1QHWAdUBpgHWAdcBpwGmAdgBqQGnAakB2QGqAdkBlwGqAZcBXQFfAdoBwgFeAYMBgAGuAdsB3AHdAd4B3wHgAeEB4gHjAeMB4gHkAeEB5QGyAbIB5gHnAeYBtAHnAegBtQG0AekBtwG1AeoBigG3AbgB6wG5AewB7QHuAe8B6gHpAbsB8AG9Ab0B4AHfAfEB8gHAAY8B3gGRAfMB9AHxAb8B9QH2Ab8B9wH4AfcBUwD4AVMA+QH6AfkByQH6AckB+wHKAfsB/AHKAfwB/QHMAcwB/gHNAc0B/wHPAf8B0AHPAdABAALRAQACAQLRAQECAgLSAQIC0wHSAdMBAwIEAgMC1QEEAtUBBQLXAQUC2AHXAdgBBgIHAgcCCALZAdkBCQIKAgoCCwJdAV0BDALaAQwCwwHaAbEBrwHiAQ0CDgLcAQ8CEAK7AeYBEQISAugBEgITAhQCFQIWAhcCGALqAegB7wHpAZYBlQEXAhgClAG4ARkCGgIUAhsCHAIdAvEBHgLyAdwBDgLdAfIBHwK+AR8C9wG+ASACIQL3ASECIgL5ASICIwL5ASQC+wEjAiUCJgL7ASYCJwL9AScC/gH9Af4BKAL/ASgCKQL/ASoCAAIpAisCLAIAAiwCLQICAgICLgIvAi8CMAIDAjACMQIDAjICBQIxAjMCNAIFAjQCNQIGAgYCNgIIAjYCCQIIAjcCCwIJAgsCOAIMAgwCOQLbATkC3AHbAToCHQIOAuUB5AERAjsCPAIcAjwCPQI+Aj8CQAJBAkICQwJEAkUCRgJHAkcCSAIZAkkCSgJLAkwCTQLzARYCTAIUAhYCTgJNAk0CTwL0AfQBUAIeAlACHwIeAh8CUQIgAiACUgJTAlICIgJTAiICVAIkAiQCVQIlAlUCVgIlAlYCVwInAicCWAJZAlkCWgIoAloCKgIoAioCWwIrAlsCXAIrAlwCXQItAl0CLgItAi4CXgIwAl4CMgIwAjICXwIzAl8CYAIzAmACYQI1AmECNgI1AjYCYgI3AjcCYwJkAmQCZQI4AmUCOQI4AjkCZgINAg0CZwI6AmcCGwI6AhsCPQI7Aj4CSwI8AmgCaQJFAmoCawJKAmwCbQJrAm4CbwJwAkACcQJyAm8CQQJwAkACcgJoAnICcwJpAnMCRgJpAkYCdAJIAkgCdQIaAhoCdgIVAhUCdwJOAncCTwJOAngCUAJPAnkCegJQAnoCewJRAnsCUgJRAnwCfQJSAn4CVAJ9An8CVQJUAoACgQJVAoICVwKBAoMCWAJXAoQCWgJYAoUChgJaAocCWwKGAlsCiAKJAogCXQKJAooCiwJdAosCjAJeAl4CjQKOAo0CXwKOAl8CjwKQApACkQJhAmECkgKTApMClAJiApQCYwJiApUCZQJjApYClwJlApcCmAJmApgCZwJmApkCmgJnApsCPQKaApwCPgI9Ap0CSQI+Ap4CagJJAp8CbAJqAqACRAJsAkMCoQJuAkQCQwJtAqICowKkAqUCPwJvAj8CpgKnAqcCpgJxAqYCcwJxAnMCqAKpAqkCqAJ0AnQCqgJ1AnUCqgJ2AnYCqwJ3AqsCeAJ3AngCrAJ5AqwCrQJ5Aq0CrgJ7Aq4CfAJ7AnwCrwJ+Aq8CfwJ+An8CsAKAArACggKAAoICsQKDArEChAKDAoQCsgKFAoUCsgKHArICswKHArMCtAKIAogCtAKKAooCtQK2ArUCjAK2AowCtwKNArcCuAKNArgCuQKPArkCkQKPApECugKSApICugKUApQCuwKVApUCuwKWApYCuwK8ArwCvQKYApgCvQKZAr0CmwKZApsCvgKcApwCvgKdAp0CvwKeAp4CvwKfAp8CwAKgAqACwAJCAkICwALBAsECpQKhAqECpQJvAqYCwgLDAqYCwwKoAqgCwwLEAqgCxAKqAqoCxALFAqoCxQKrAqsCxgKsAsYCrgKsAq4CxwKvAq8CxwLIAq8CyAKwArACyALJArACyQKxArECygKyArICygLLAssCtAKyArQCzAK1ArUCzQK3ArcCzgK5ArkCzwK6AroC0AK7AtACvQK7Ar0C0QK+Ar4C0QLSAtICvwK+AtMCwAK/AtQCpQLAAmMBIQF9AQIAVQBWAKUCwgKmAvUB+AFSAGUB1QJkAS4B1gLXAtgC2QJ5AdoC8wDbAioB3AIoAfIA3QLeAt8CJwEpAfAA4ALhAiQBJgHiAusBDwK5AeMCyAFmAQIA5ALlAuUC5gLnAlYA6ALkAuQC6QLmAgUA6gLoAuoC6QLoAgQA6wLqAuoC7ALtAgcA7gLrAu4C7ALrAgkA7wLuAu8C8ALuAgwA7wILAO8C8QLyAgwA8wL0AvQC9QLxAhAA8wIOAPYC9QLzAhEA9gIQAPYC9wL4AhMA+QIRAPoC9wL5AhUA+gITAPsC/AL6AhUA/QL7AvsC/gL/AhcAAAP9Av0CAQP+AhkAAgMAAwIDAQMAAxwAAgMaAAIDAwMEAx4ABQMcAAYDAwMFAx8ABgMeAAcDCAMGAyEABwMfAAcDCQMKAyMACwMhAAsDDAMJAyQADQMjAA4DDAMNAyQADwMOAw8DEAMOAygADwMmABEDEgMPAyoAEQMoABMDFAMRAyoAFQMTAxMDFgMXAywAGAMVAxUDGQMWAy0AGgMYAxoDGQMYAy8AGwMaAxoDHAMdAzEAHgMbAx4DHAMbAzMAHwMeAx8DIAMeAzYAHwM1AB8DIQMiAzYAIwMkAyQDJQMhAzoAIwM4ACYDJQMjAzsAJgM6ACYDJwMoAz0AKQM7ACoDJwMpAz8AKgM9ACsDLAMqAz8ALQMrAysDLgMvA0EAMAMtAy0DMQMuA0MAMgMwAzIDMQMwA0YAMgNEADIDMwM0A0gANQNGADYDMwM1A0kANgNIADcDOAM2A0sANwNJADcDOQM6A00AOwNLADsDPAM5A04APQNNAD4DPAM9A04APwM+Az8DQAM+AwAAPwNQAEEDQgM/A0MD5QLnAkEDAgDlAkQDRQNGA0YDYgFjASQBRwNIA0cD4AJIAyUBSQNKA0oD3gLdAt8CSwNJA0kD2wLeAikBTAMqAU0DQAFMAycBTQMpAU4DQQFNA08DUANRA1IDfAFQA30BRgNjAVIDRANGA9cCUwNUA1QDKwFgAWABVQNUA1QD4wLXAmEBVgNlAVcDmAFWA9gCWAPZAlcDLQFYA1kDWgNbA1sDRwFGAVwDXQNaA1oDrQFHAV4DXwNgA2ADgQGCAXwBXwNQA1ADYQNRA14BYgOrAWMDZANiA2UDZgNdA10DfwGtAWcDZgNoA2kDfwFmA/UBagP2AWsDbANqA8IBbQNuA24DbwNwA3EDcgNzA3MD4gGvAXQDdQN2A3YD6wGUAXcDeAN5A3oDewN4A3wDegN3A30DEAJ6A34DfQN8A38D8AF9A+ABgAPeAX8DgQOAA8ABggPxAYMDhAOCA4UDagNsA4MD9gFqA8EBhgNtA20DhwNvA90BiAOGA4YDiQOHA4oDiwOMA4wDEQLkAY0DjgOLA4sDEgIRAo8DkAOOA44DEwISApEDkgOTA5QD7wGSA0wClQMUApYDlwOVA/MBlgNMApgDmQOWAx0CmgObA5sDnAOdAxwCngOaA5oDnwOcA0ECoAOhA6EDogPFAUUCowNoAqMDxgGkA0cCpQNFAqYDxgGlAxkCpgNHAqcDqAOmA0sCqQOqA6oDqwOsA0oCrQOpA6kDxwGrA2sCrgOtA60DrwPHAW4CsANDArEDsgOwAyIBSANFA0gDYgFFA+ICSgNHA0cD3QLhAtoCUwPWAlMD3AIrASgBswNLA0sD2gLbAioBtAMsAbQDQAF6ASYBTgMnAbUDQgFOAyYBtgO1A7UDRAFDAUQBWwNGAbYDWQNbA3oBWAO0A7QDLQEsAVIAtwO4A7gD1QK5A2QBtwNVA1UDxAHjAqsBVgOYAWIDZQFWA7oDgAOBA7sD3gGAA5MBYAOCAbsDXgNgA7wDuAO5A2sDUgC4A14BbgNjA2MDcAO9A2cDcwNpA2kDrwGAAXkDdQO+A3gD6wF1A78DjANyA3ID5AHiAcADkgOQA5AD7wETAsEDdgPCA3YDlgHCA8MDggOEA5gD8QGCAw4CmwOIA4gDnQOJA5YBlAPCA8IDkQPBA3ACoQPEA8QDxQHFA2gCoANAAqADpAOiAxQCpwMZApUDxgOnAzwCqgOeA54DrAOfA20CsAOuA64DsgOvA8UDsQPEA7EDcALEA8cDyAPJA8oDywPIA8wDygPHA80DwgLKA8wDzgPNA80DxALDAs8D0APOA84DxQLEAtED0APSA9MDxQLQA9QD0wPRA9UDxgLTA6IC1QPUA9YDxwLVA6IC1wPWA9YDyQLIAtgD1wPZA9oDyQLXA9gD2wPaA9sDygLaA9wD3QPbA9sD3gPLAt8D3QOkAuAD3gPdA+ED4APfA+IDzALgA+MD4gPhA+QDzQLiA+UD5APjA+YDzgLkA6MC5gPlA+cDzwLmA6MC6APnA+cD0QLQAukD6gPoA+gD0gLRAusD6gPsA+0D0gLqA+sD7gPtA+0D1ALTAu8DyAPuA+4DywPUAiIDMQNCAwAAUQABAAMABgAEAAYACAAHAAgAWwAJAAkAWwAKAAoADQAMAA0AXgAOAA4AXgAPAA8AEgARABIAYgATABMAYgAUABUAFAAWABcAFgAYABgAGwAaABsAZwAcABwAZwAdAB0AIAAfACAAagAhACEAagAiACIAbAAkACQAbAAlACYAJQAnACgAJwApACoAKQArACsALgAtAC4AMAAvADAAMgAxADIAcgAzADMAcgA0ADQANwA2ADcAdQA4ADgAdQA5ADkAPAA7ADwAeQA9AD0AeQA+AD8APgBAAEEAQABCAEIARQBEAEUAfgBGAEYAfgBHAEcASgBJAEoAgQBLAEsAgQBMAEwAgwBOAE4AgwBPAFAATwBRAFIA+AFTAFUAAwAFAFcAhgBVAFUAhgBYAFgAWQAGAFkAWgAIAFoAXABbAFwAigAKAAoAigBdAF0AXwBeAF8AYAAPAGAAjgASABIAjgBhAGEAYwAUAGMAkQAWABYAkQBkABgAZABlABsAZQBmAGcAZgBoAGgAlQAgACAAlQBpAGkAmAAiACIAmABrAGsAmgAlACUAmgBtACcAbQBuAG4AnQArACsAnQBvAG8AcAAwAHAAcQAyAHEAcwByAHMAoQA0ADQAoQB0AHQAdgB1AHYAdwA5AHcApQA8ADwApQB4AHgAegA+AHoAqABAAEAAqAB7AEIAewB8AEUAfAB9AH4AfQB/AH8ArABKAEoArACAAIAArwBMAEwArwCCAIIAsQBPAE8AsQCEAFEAhABXAFcAswCFAIUAhwBYAIcAtgBZAFkAtgCIAIgAuABcAFwAuACJAIkAiwBdAIsAjABfAIwAjQBgAI0AvQCOAI4AvQCPAI8AvwBjAGMAvwCQAJAAkgBkAJIAwgBlAGUAwgCTAJMAlABoAJQAlgCVAJYAxgBpAGkAxgCXAJcAmQBrAJkAyQCaAJoAyQCbAJsAywBuAG4AywCcAJwAngBvAJ4AzgBwAHAAzgCfAJ8A0ABzAHMA0ACgAKAAogB0AKIAowB2AKMApAB3AKQA1QClAKUA1QCmAKYA1wB6AHoA1wCnAKcAqQB7AKkA2gB8AHwA2gCqAKoAqwB/AKsArQCsAK0A3gCAAIAA3gCuAK4AsACCALAA4QCxALEA4QCyALIAswBXALMA5AC0ALQAtQCHALUA5wC2ALYA5wC3ALcA6QC4ALgA6QC5AIkAuQC6ALoA7QCMAIwA7QC7AI0AuwC8AL0AvAC+AL4A8QC/AL8A8QDAAMAAwQCSAMEA9ADCAMIA9ADDAMMA9gCUAJQA9gDEAJYAxADFAMYAxQDHAMcA+gCZAJkA+gDIAMkAyADKAMoA/QDLAMsA/QDMAMwAzQCeAM0AAQHOAM4AAQHPAM8AAwHQANAAAwHRAKAA0QDSANIABwGjAKMABwHTAKQA0wDUANUA1ADWANYACwHXANcACwHYANgA2QCpANkADgHaANoADgHbANsAEAGrAKsAEAHcAK0A3ADdAN4A3QDfAN8AFAGwALAAFAHgAOEA4ADiAOIA5ACzAOMA5QC0AOUA5gC1AOYAGQHnAOcAGQHoAOgA6gDpAOoAHQG5ALkAHQHrALoA6wDsAO0A7ADuAO4AIAG8ALwAIAHvAL4A7wDwAPAA8gDAAPIA8APBAMEA8APzAPMA9QDDAPUA9wD2APcAMQHEAMQAMQH4AMUA+AD5APkANAH6APoANAH7AMgA+wD8APwA/gD9AP4A/wDMAP8AAAHNAAABOQEBAQEBOQECAQIBBAEDAQQBPQHRANEAPQEFAdIABQEGAQcBBgEIAQgBPwHUANQAPwEJAdYACQEKAQoBDAHYAAwBSAHZANkASAENAQ0BDwHbAA8BEQEQAREBTAHcANwATAESAd0AEgETARMBTwEUARQBTwEVAeAAFQEWARYB4wDkAOMAUwEXARcBVQHmAOYAVQEYARkBGAEaAegAGgEbAeoAGwEcARwBWgHrAOsAWgEeAR4BHwHuAB8BewEgASABewEhASUB4gImASgB3wIpASsB3AIsAS4BLwH1AC8BaAH3APcAaAEwATABMgH4ADIBMwH5ADMBNQE0ATUBbAH7APsAbAE2ATYBbwH+AP4AbwE3ATcBcQEAAQABcQE4ATkBOAE6AQIBOgE7AQQBOwE8ATwBdgEFAQUBdgE+AT4BeQEIAUIBCQFBAQkBPwFBAUQBCgFDAQoBCQFDAUQBRgEMAUYBRQEMAUUBrAFIAUgBrAFJAUkBSgEPAUoBhAERAREBhAFLAUsBTQESAU0BTgETAU4BUAFPAVABiAEVARUBiAFRAVEBUwHjAFIBiwEXARcBiwFUAVUBVAFWARgBVgFXAVcBWAEbAVgBWQEcAVkBkAFaAVoBkAFbAR4BWwFcAV0B2gFeAWABKwEtAWIB4ALwAPAA7wBiAe8AIQFjAWQBYAFhAWYBZwEvAWcBmgFoAWgBmgFpAWkBnQEyATIBnQFqAWoBawE1AWsBbQFsAW0BoAE2ATYBoAFuAW4BowE3ATcBowFwAXEBcAFyATgBcgFzAXMBdAE7AXQBdQE8AXUBqAF2AXYBqAF3AT4BdwF4AUABPwEIAQgBeQF6AX0BIQF7AXsBgQF8AX4BrQF/AX4BgwFKAYMBsAGEAYQBsAGFAYUBswFNAU0BswGGAYYBhwFQAYcBiQGIAYkBtgFRAVEBtgFSAYoBjAGLAYwBugFUAVQBugGNAY0BvAFXAVcBvAGOAY4BjwFZAY8BkQGQAZEBkgFbAVwBgQF7AZcBXwGYAWYByAGZAZkBmwGaAZsBywFpAWkBywGcAZwBzgFqAWoBzgGeAZ4BnwFtAZ8BoQGgAaEBogFuAaIBpAGjAaQB1AFwAXAB1AGlAaUB1gFzAXMB1gGmAaYBpwF1AacBqQGoAakBqgF3AaoBlwF4AV8BXgGrAawBRQFHAawBrQF+Aa4BsQGwAbEB4QGFAYUB4QGyAbIB5wGGAYYB5wG0AbQBtQGJAbUBtwG2AbcBigFSAYoBGAK4AYwBuAG5AbkBDwKNAY0BDwK7AbsBvQGOAb0B3wGPAZEB3gGTAfYBwAG/AcAB8gG+AVsBkgGCAVQA4wLEAfEDxQPFAcUBogPGAaIDpAPGAfID8wP0A/MD9QP2A7ID8QPHAfEDxQHHAccBrwOyA/YD9APzA/QD9wPyA/gD+QP6A/kD9gP7A/gD+gP8A/0D/gP8A/4D+AP8A/8DAAQBBAAE/QMCBAIE/QP8AwMEBAQFBAYE/wMHBAcE/wMBBAgECQQKBAsEDAQNBA4EDwQQBBEEEgQTBAIEAQQABPsD+gP5A/UD+wP2A1MA+gHIAcgB+gHJAckBygGbAcoB/AHLAcsB/AHMAZwBzAHNAc0BzwGeAc8B0AGfAdAB0QGhAdEBAQKiAaIBAQLSAaQB0gHTAdMBBAKlAaUBBALVAdUB1wGmAdcB2AGnAdgBBwKpAakBBwLZAdkBCgKXAZcBCgJdAdoBwwHCAYMBfgGAAcEBwwHdAcMB2wHdAeEBsQHiAeEB4wHlAbIB5QHmAeYB6AG0AegB6QG1AekB6gG3AeoBGAKKAbgBlAHrAZMDwAOPA48DjQOTAxQEFQQWBL4DjQN8AxcEGAQZBBoEGwQcBB0EHgQfBFwDWQMjASMBIAQhBCIEIwQkBCUEJgQnBCgEKQQqBCsELAQtBC4ELwQwBDEEMgQzBCUEJwQ0BDQEFgQVBCUENAQVBHwDdwO+A3cDeQO+A74DdAPBAzUEIwE2BDcEOAQ5BI0DvgOTA5EDkwPBA74DwQOTA+8BFwLqAbsBEALwAb0B8AHgAY8B3wHeAfMBTQL0Ab8BvgH3AfcBIQJTAFMAIQL5AfkBIwLJAckBIwL7AfsBJgL8AfwBJgL9AcwB/QH+Ac0B/gH/Af8BKQLQAdABKQIAAgACLAIBAgECLAICAgICLwLTAdMBLwIDAgMCMQLVAdUBMQIFAgUCNALYAdgBNAIGAgcCBgIIAtkBCAIJAgoCCQILAl0BCwIMAgwC2wHDAbEBrgGvAQ0COgIOAg8CewMQAuYB5QERAugB5gESAhQCGgIVAhcClQEYAugBEwLvARgClQGUARkCSAIaAhsCOwIcAvEB9AEeAvIBHgIfAh8CIAL3ASACUwIhAiECUwIiAiICJAIjAiQCJQL7ASUCVgImAiYCVgInAicCWQL+Af4BWQIoAigCKgIpAioCKwIAAisCXAIsAiwCXAItAgICLQIuAi8CLgIwAjACMgIxAjICMwIFAjMCYAI0AjQCYAI1AgYCNQI2AjYCNwIJAjcCZAILAgsCZAI4AgwCOAI5AjkCDQLcAToCGwIdAuUB4wHkATwCOwI9Aj8CpwJAAkICwQJDAkUCaQJGAkcCRgJIAkkCagJKAkwCFgJNAhYCFQJOAk0CTgJPAvQBTwJQAlACegIfAh8CegJRAiACUQJSAlICfQIiAiICfQJUAiQCVAJVAlUCgQJWAlYCgQJXAicCVwJYAlkCWAJaAloChgIqAioChgJbAlsCiQJcAlwCiQJdAl0CiwIuAi4CiwJeAl4CjgIyAjICjgJfAl8CkAJgAmACkAJhAmECkwI2AjYCkwJiAjcCYgJjAmQCYwJlAmUClwI5AjkClwJmAg0CZgJnAmcCmgIbAhsCmgI9Aj4CSQJLAmgCcgJpAmoCbAJrAmwCRAJtAm4CoQJvAkACpwJxAm8CPwJBAnICcQJzAnMCqQJGAkYCqQJ0AkgCdAJ1AhoCdQJ2AhUCdgJ3AncCeAJPAngCeQJQAnkCrQJ6AnoCrQJ7AnsCfAJSAnwCfgJ9An4CfwJUAn8CgAJVAoACggKBAoICgwJXAoMChAJYAoQChQJaAoUChwKGAocCswJbAlsCswKIAogCigJdAooCtgKLAosCtgKMAl4CjAKNAo0CuAJfAl8CuAKPApACjwKRAmECkQKSApMCkgKUApQClQJjApUClgJlApYCvAKXApcCvAKYApgCmQJnApkCmwKaApsCnAI9ApwCnQI+Ap0CngJJAp4CnwJqAp8CoAJsAqACQgJEAkMCwQKhAtIDzwPRA88DzAPRA8wDxwPJA8kD7wPMA+8D6wOjAswD7wOjAusD7APpA+kDowLrA6MC5QOkAuUD4wPhA+ED3wPlA98DpALlA6QC3AOiAtwD2AOiAtgD2QOiAqIC1APRA8wDowLRA6IC0QOjAqUCpgI/AqYCqAJzAnQCqAKqAnYCqgKrAqsCrAJ4AqwCrgKtAq4CrwJ8Aq8CsAJ/ArACsQKCArECsgKEArICtAKzAooCtAK1ArUCtwKMArcCuQK4ArkCugKRApQCugK7ArwCuwK9Ar0CvgKbAp0CvgK/Ap8CvwLAAsECwAKlAqsCxQLGAsYCxwKuArECyQLKAssC3gO0ArQC3gPMArUCzALNArcCzQLOArkCzgLPAroCzwLQAtAC0QK9AtIC0wK/AtMC1ALAAtQCywOlAgIAAQBVAKUCywPCAvUBvwH4AWUBZAPVAtcC4wJmAWYBLgHXAtkCegF5AXkBeAHYAngBmAHYAtoC1gIuAS4B8wDaAvMA8APbAioBLAHcAtsC8APeAvAD8gDeAt8CJQEnAeEC3QLyAPIA8ADhAiQBIwEmAesBewMPAuMCVADIAQIAVgDkAuUC5ALmAlYABQDoAuQC6ALpAgUABADqAuoC7QLpAgQABwDrAuoC6wLsAgcACQDuAu4C8ALsAgkACwDvAu8C8gLwAgwA9ALvAu8C9ALxAgwADgDzAvQC8wL1AhAA9gLzAvYC+AL1AhEA+QL2AvYC+QL3AhMA+gL5AvoC/AL3AhUA+wL6AvsC/wL8AhUAFwD9AvsC/QL+AhcAGQAAA/0CAAMBAxkAGgACAwIDBAMBAxwABQMCAwIDBQMDAx4ABgMFAwYDCAMDAx8ABwMGAwcDCgMIAyEACwMHAwcDCwMJAyMADQMLAwsDDQMMAyQADgMNAw4DEAMMAyQAJgAPAw8DEgMQAygAEQMPAxEDFAMSAyoAEwMRAxMDFwMUAyoALAAVAxMDFQMWAywALQAYAxUDGAMZAy0ALwAaAxoDHQMZAy8AMQAbAxoDGwMcAzEAMwAeAx4DIAMcAzMANQAfAx8DIgMgAzYAJAMfAx8DJAMhAzYAOAAjAyQDIwMlAzoAJgMjAyYDKAMlAzsAKQMmAyYDKQMnAz0AKgMpAyoDLAMnAz8AKwMqAysDLwMsAz8AQQAtAysDLQMuA0EAQwAwAy0DMAMxA0MARAAyAzIDNAMxA0YANQMyAzIDNQMzA0gANgM1AzYDOAMzA0kANwM2AzcDOgM4A0sAOwM3AzcDOwM5A00APQM7AzsDPQM8A04APgM9Az4DQAM8A04AUAA/Az8DQgNAAwAAQQM/A0EDQwNCA0MDQQPlAkEDAAACAEQDIgFFA0YDRQNiASQB4gJHA0cD4QLgAiUB3wJJA0oDSQPeAt8CKAFLA0kDSwPbAikBTQNMA00DQQFAAScBTgNNA04DQgFBAU8DUgNQA1IDfQF8AX0BUgNGA1IDTwNEA9cC1gJTA1QDUwMrAWABZAFVA1QDVQPjAmEBVwNWA1cD2AKYAdgCVwNYA1cDYQEtAVkDXANaA1sDWgNHAVwDZQNdA1oDXQOtAV4DYQNfA2ADXwOBAXwBgQFfA1ADXwNhA14BYwNiA2MDvQNkA2UDaANmA10DZgN/AWcDaQNmA2kDgAF/AfUBawNqA2sDvANsA8IBwQFtA24DbQNvA3EDvwNyA3MDcgPiAXQDvgN1A3YDdQPrAXcDegN4A3oDEAJ7A3wDfQN6A30D8AEQAn4DfwN9A38D4AHwAeABfwOAA38DfgOBA8ABgwOCA4MDhQOEA4UDgwNqA4MDwAH2AcEB3QGGA20DhgOHA90BDgKIA4YDiAOJA4oDjQOLA4wDiwMRAo0DjwOOA4sDjgMSAo8DwAOQA44DkAMTApEDlAOSA5QDFwLvAUwClgOVA5YDmQOXA/MBmAOWA5gDwwOZAx0CHAKaA5sDmgOcAxwCPAKeA5oDngOfA0ECQAKgA6EDoAOiA0UCpQOjA6MDpQPGAUcCpgOlA6YDqAPGARkCpwOmA6cDxgOoA0sCSgKpA6oDqQOrA0oCawKtA6kDrQPHAWsCbQKuA60DrgOvA24CsQOwA7ED8QOyAyIBJAFIA0gD4AJiAeICJQFKA0cDSgPdAtoCswNTA1MDswPcAigB3AKzA0sDswPaAioBTAO0A7QDTANAASYBtQNOA7UDQwFCASYBIwG2A7UDtgNEAUQBtgNbA7YDIwFZA3oB2QJYA7QDWAMtAVIAxAG3A7gDtwPVAmQB1QK3A1UDtwPEAasBYgNWA2IDZANlAboDuwOAA7sDkwHeAZMBuwNgA7sDugNeA7wDawO4A2sD9QFSAF4BwgFuA2MDbgNwA2cDcQNzA2kDcwOvAXkDeAN1A3gDewPrAb8DigOMA3IDjAPkAcADkwOSA5ADkgPvAcEDdAN2A3YDlAGWAcMDmAOCA5gD8wHxAQ4CHQKbA4gDmwOdA5YBFwKUA8IDlAORA3ACQQKhA8QDoQPFAWgCowOgA6ADowOkAxQClQOnA5UDlwPGAzwCSwKqA54DqgOsA20CQwKwA64DsAOyA8UD8QOxA7EDbgJwAscDygPIA8oDwgLLA8wDzQPKA80DwwLCAswDzwPOA80DzgPEAs8D0gPQA84D0APFAtED0wPQA9MDxgLFAtQD1QPTA9UDxwLGAqIC1gPVA9YDyALHAqIC2QPXA9YD1wPJAtgD2gPXA9oDygLJAtgD3APbA9sDywLKAtwDpALdA9sD3QPeA98D4APdA+ADzALeA+ED4gPgA+IDzQLMAuMD5APiA+QDzgLNAuUD5gPkA+YDzwLOAqMC5wPmA+cD0ALPAqMC6QPoA+cD6APRAukD7APqA+gD6gPSAusD7QPqA+0D0wLSAusD7wPuA+0D7gPUAu8DyQPIA+4DyAPLA0IDQwPnAucC5gLpAukC7QLsAuwC8ALyAvIC8QL3AvEC9QL3AvUC+AL3AvcC/AL/Av8C/gIBAwEDBAMDAwMDCAMBAwgDCgMBAwoDCQMMAwwDEAMSAxIDFAMXAxcDFgMZAxkDHQMcAxwDIAMiAyIDIQMlAyUDKAMiAygDJwMiAycDLAMvAy8DLgMxAzEDNAMzAzMDOAM6AzoDOQM8AzwDQANCA0ID5wLpAukC7ALyAvcC/wIBAwoDDAMBAwwDEgMBAxIDFwMZAxkDHAMiAycDLwMxAzEDMwM6AzoDPAMxAzwDQgMxA0ID6QLyAvIC9wIBAxIDGQMBAxkDIgMBAyIDJwMxA0ID8gIiA/ICAQMiAw=='),c=>c.charCodeAt(0));
 const a=new Int16Array(bytes.buffer),n=1082,p=[],normal=[],uv=[];
 for(let i=0;i<7*n;i+=7){
  for(let j=0;j<3;j++){p.push(a[i+j]/16000);normal.push(a[i+j+3]/16000)}
  uv.push(a[i+6]/16000,0)
 }
 let g=new T.Geo();g.setIndex(Array.from(a.subarray(n*7)));
 for(let [k,d,size] of [['position',p,3],['normal',normal,3],['uv',uv,2]])g.setAttribute(k,new T.Attr(new Float32Array(d),size));
 return g
}
const V=T.V, PI=Math.PI,TAU=PI*2;
function texture(n,f,h=n){
 const cv=document.createElement('canvas');cv.width=n;cv.height=h;f(cv.getContext('2d'),n,h);return new T.Tex(cv);
}
const art=texture(1024,(c,w,h)=>{
 c.fillStyle='#88532a'; c.fillRect(0,0,w,h);
 for(let i=0;i<16;i++){
 c.save();c.translate(i*64,64);c.scale(1,1.3);
 for(let k of [-1,1]){
 c.scale(1,k);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(16,-54,49,-54,64,0);c.bezierCurveTo(46,-43,18,-43,0,0);c.fillStyle='#ffd385';c.fill();
 c.beginPath();c.moveTo(9,0);c.bezierCurveTo(30,-43,55,-22,42,-7);c.bezierCurveTo(48,-23,32,-32,9,0);c.fill();c.beginPath();c.arc(40,-13,5,0,TAU);c.fill();c.scale(1,k)
 }
 c.translate(0,0);c.rotate(PI/4);c.fillRect(-6,-6,12,12);c.restore();
 }},128);
const ivory=metal(0),onyx=metal(1),gold=metal(2),carved=metal(3),cutWhite=metal(0,1),cutBlack=metal(1,1),mitre=makeMitre();
function part(g,geo,mat,x=0,y=0,z=0){let m=new T.Mesh(geo,mat);m.position.set(x,y,z);g.add(m);return m}
function box(g,mat,x,y,z,w,h,d){return part(g,new T.Box(w,h,d),mat,x,y,z)}
function turn(g,m,rows,fn,segments=48){
 let p=[],u=[],ix=[],l=segments+1;
 rows.forEach(([y,r,d=r,z=0],i)=>{for(let j=0;j<=segments;j++){
 let a=j*TAU/segments,x=r*Math.sin(a),b=d*Math.cos(a)+z;
 p.push(...(fn?fn(x,y,b,a,i):[x,y,b]));u.push(j/segments,i/(rows.length-1));
 let q=i*l+j;if(i&&j)ix.push(q-l-1,q-l,q,q-l-1,q,q-1)
 }});
 let geo=new T.Geo();geo.setIndex(ix);geo.setAttribute("position",new T.Attr(new Float32Array(p),3));geo.setAttribute("uv",new T.Attr(new Float32Array(u),2));geo.computeVertexNormals();
 let n=geo.attributes.normal;for(let i=0;i<rows.length;i++){let a=i*l,b=a+segments;let v=new V().fromBufferAttribute(n,a).add(new V().fromBufferAttribute(n,b)).normalize();n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)}
 return part(g,geo,m);
}
function pearl(g,m,x,y,z,r,h=r,d=r,seg=20){let rows=[];for(let i=0;i<=16;i++){let a=PI*(i/16-.5);rows.push([h*Math.sin(a),r*Math.cos(a),d*Math.cos(a)])}let o=turn(g,m,rows,null,seg);o.position.set(x,y,z);return o}
function band(g,y,r,t=.014,m=gold){turn(g,m,[[y-t,r-t*1.3],[y-t*.98,r-t*.36],[y-t*.69,r+t*.05],[y,r+t*.24],[y+t*.69,r+t*.05],[y+t*.98,r-t*.36],[y+t,r-t*1.3]])}
function belt(g,y,r,h){turn(g,carved,[[y,r-.002],[y+h*.25,r+.0008],[y+h*.5,r+.0015],[y+h*.75,r+.0008],[y+h,r-.002]]);band(g,y,r+.008);band(g,y+h,r+.008)}
function model(type,col){
 let g=new T.Group(),m=col=='w'?ivory:onyx;
 turn(g,m,[[0,0],[0,.37],[.012,.388],[.039,.391],[.06,.38],[.08,.369],[.182,.361],[.2,.371],[.24,.367],[.274,.346],[.325,.281],[.362,.26],[.406,.24],[.408,0]]);
 belt(g,.062,.374,.089);band(g,.188,.375,.009);band(g,.378,.26,.011);
 let h={p:.652,r:.814,b:.928,q:1.04,k:1.084,n:.446}[type],a=type=='r'?.217:.143;
 turn(g,m,[[.379,.258],[.416,.25],[.43,.235],[.44+(h-.44)*.46,a+.013],[h-.085,a],[h-.025,a+.01],[h,a+.055],[h+.043,a+.055],[h+.06,a+.017],[h+.065,0]]);
 if(type!='n'){band(g,.438,.248,.01);belt(g,h-.056,a+.019,.047);band(g,h+.027,a+.067,.016)}
 if(type=='p'){pearl(g,m,0,h+.269,0,.233,.239,.233,40);g.scale.setScalar(.797)}
 if(type=='r'){
 turn(g,m,[[.866,.229],[.909,.287],[.927,.304],[1.068,.304],[1.07,.301],[1.07,.218],[1.048,.204],[1.016,.203],[1.012,0]]);band(g,.931,.307,.014);
 for(let i=0;i<8;i++){let o=box(g,m,0,1.114,0,.145,.12,.099);o.rotation.y=i*PI/4;o.translateZ(.255)}
 g.scale.setScalar(.94)
 }
 if(type=='b'){
 part(g,mitre,col==='w'?cutWhite:cutBlack);
 pearl(g,gold,0,1.48,0,.061);g.scale.setScalar(.914)
 }
 if(type=='q'){
 turn(g,m,[[1.086,.16],[1.14,.152],[1.238,.207],[1.31,.24],[1.33,.25],[1.34,.205],[1.285,.136],[1.27,0]],(x,y,z,a,i)=>[x,y+(i>=3&&i<=5?.086*Math.cos(8*a):0),z],80);
 for(let i=0;i<8;i++)pearl(g,gold,.245*Math.sin(i*PI/4),1.427,.245*Math.cos(i*PI/4),.036,.036,.036,10)
 pearl(g,m,0,1.317,0,.15,.122,.15);pearl(g,gold,0,1.451,0,.066);band(g,1.153,.174,.017)
 }
 if(type=='k'){
 turn(g,m,[[1.132,.173],[1.18,.18],[1.276,.24],[1.32,.236],[1.326,.206],[1.383,.171],[1.428,.077],[1.429,0]]);
 belt(g,1.259,.24,.059);band(g,1.418,.112,.014);
 box(g,gold,0,1.552,0,.086,.289,.083);box(g,gold,0,1.584,0,.263,.077,.079);box(g,m,0,1.584,0,.057,.057,.089).rotation.z=PI/4;
 }
 if(type=='n'){
 band(g,.471,.268,.014);
 turn(g,m,[[.45,.22,.21],[.51,.24,.26],[.61,.195,.251,.04],[.74,.163,.208,.091],[.875,.135,.169,.111],[1.012,.146,.168,.075],[1.134,.148,.164,-.004],[1.215,.125,.129,-.035],[1.25,0,0,-.045]],null,32);
 let muzzle=turn(g,m,[[-.297,.055,.061],[-.274,.091,.092],[-.198,.099,.098],[-.106,.094,.108],[.014,.125,.137],[.098,.151,.157],[.175,.136,.147],[.246,.065,.067],[.262,0]],null,28);
 muzzle.position.set(0,1.01,-.182);muzzle.rotation.x=1.00;
 for(let i=0;i<10;i++){let t=i/9;let o=pearl(g,m,0,.636+t*.568,.311-.18*t**3,.062,.088,.087,12);o.rotation.x=-.44*t}
 for(let s of [-1,1]){
 let e=turn(g,m,[[0,.049,.062],[.074,.042,.049],[.176,0,0,.02]],null,12);e.position.set(s*.083,1.174,-.005);e.rotation.z=-s*.195;
 pearl(g,gold,s*.128,1.096,-.167,.025,.026,.026,10);
 pearl(g,onyx,s*.073,.893,-.397,.017,.017,.027,10);
 let b=pearl(g,gold,s*.122,1.008,-.099,.011,.029,.225,12);b.rotation.x=-.49;
 }
 g.rotation.y=col=='w'?-1.09:PI-1.09;g.scale.setScalar(.94)
 }
 return g
}

// Fallback for environments where the browser has disabled WebGL.
// Shared 3D geometry, camera and hit testing. Depth buffer, texture coordinates and vertex lighting.
class SoftView{
 constructor(){this.ctx=board.getContext('2d');this.capabilities={getMaxAnisotropy:()=>1};this.tex=new WeakMap();this.v=new Float32Array(40000)}
 setPixelRatio(d){this.d=d}
 setSize(w,h){if(board.width==Math.floor(w*this.d)&&this.im&&board.height==Math.floor(h*this.d))return;this.w=board.width=Math.floor(w*this.d);this.h=board.height=Math.floor(h*this.d);this.im=this.ctx.createImageData(this.w,this.h);this.z=new Float32Array(this.w*this.h)}
 render(scene,cam){
 this.z.fill(-1);this.im.data.fill(0);scene.updateMatrixWorld(true);cam.updateMatrixWorld(true);
 let trans=[];
 scene.traverseVisible(o=>{if(o.isMesh){o.modelViewMatrix.multiplyMatrices(cam.matrixWorldInverse,o.matrixWorld);if(o.material.transparent)trans.push(o);else this.draw(o)}});
 trans.sort((a,b)=>a.position.y-b.position.y);for(let o of trans)this.draw(o);
 this.ctx.putImageData(this.im,0,0)
 }
 draw(o){
 let m=o.material,u=m.uniforms?.kind.value??-1,tex=m.map?.image||((u===3)&&art.image),rgba,tw,th;
 if(tex){tw=tex.width;th=tex.height;if(!this.tex.has(tex))this.tex.set(tex,tex.getContext('2d').getImageData(0,0,tw,th).data);rgba=this.tex.get(tex)}
 let g=o.geometry,A=g.attributes.position.array,N=g.attributes.normal.array,B=g.attributes.uv.array,L=g.index?.array||Array.from({length:A.length/3},(_,i)=>i),E=o.modelViewMatrix.elements;
 let f=this.h*.5*camera.projectionMatrix.elements[5],w=this.w,h=this.h,buf=this.im.data,depth=this.z,v=this.v;
 let val=m.color?.getHex()??0xffffff;
 for(let i=0,j=0;i<A.length;i+=3,j+=8){
 let x=A[i],y=A[i+1],z=A[i+2],z0=-1/(x*E[2]+y*E[6]+z*E[10]+E[14]);v[j]=w*.5+(x*E[0]+y*E[4]+z*E[8]+E[12])*z0*f;v[j+1]=h*(.5-camera.view.offsetY/camera.view.fullHeight)-(x*E[1]+y*E[5]+z*E[9]+E[13])*z0*f;v[j+2]=z0;v[j+3]=B[i/3*2]*z0;v[j+4]=(1-B[i/3*2+1])*z0;
 if(u<0){v[j+5]=val>>16;v[j+6]=(val>>8)&255;v[j+7]=val&255;continue}
 x=N[i];y=N[i+1];z=N[i+2];let nx=x*E[0]+y*E[4]+z*E[8],ny=x*E[1]+y*E[5]+z*E[9],nz=x*E[2]+y*E[6]+z*E[10],len=1/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1);nx*=len;ny*=len;nz*=len;
 let C=camera.matrixWorld.elements;
 let vx=(w*.5-v[j])/f,vy=(v[j+1]-h*.5)/f,vz=1,il=1/Math.sqrt(vx*vx+vy*vy+1);
 vx*=il;vy*=il;vz*=il;
 let nv=Math.max(0,Math.min(1,nx*vx+ny*vy+nz*vz)),fres=(1-nv)**5;
 let ax=nx*2*nv-vx,ay=ny*2*nv-vy,az=nz*2*nv-vz;
 let rx=ax*C[0]+ay*C[4]+az*C[8],ry=ax*C[1]+ay*C[5]+az*C[9],rz=ax*C[2]+ay*C[6]+az*C[10];
 let X=nx*C[0]+ny*C[4]+nz*C[8],Y=nx*C[1]+ny*C[5]+nz*C[9],Z=nx*C[2]+ny*C[6]+nz*C[10];
 let sky=.5+Y*.5,k=Math.max(0,-X*.56+Y*.70+Z*.44),fill=Math.max(0,X*.67+Y*.42-Z*.62);
 let a=.145+.19*sky+.49*k+.22*fill;
 const {W,H,px}=studioLights;
 let q=4*((Math.floor((Math.atan2(rx,rz)/TAU+.5)*W)%W)+W*Math.floor(.5*H-(H*.5-1)*ry)),off=4*W*H;
 let sat=u>=2?.24:.71,oc=1-.87*m.uniforms.recess.value*B[i/3*2];
 for(let ch=0;ch<3;ch++){
  let env=(px[q+ch]*(1-sat)+px[q+ch+off]*sat)**2*(8/65025);
  let t;
  if(u>=2){
   let g=ch==0?.985:ch==1?.575:.185;
   t=(g+(1-g)*fres)*(.84*env+a*(ch==0?.12:ch==1?.085:.047));
   if(u===3)t*=.89
  }else{
   let base=u==0?(ch==0?1.07:ch==1?.862:.59):.027;
   t=(base*(a+(1-sky)*(ch==0?.095:ch==1?.037:.009))+env*((u==0?.038:.065)+.28*fres))*oc*oc
  }
  v[j+5+ch]=255*Math.sqrt(Math.min(1,t*(2.51*t+.03)/(t*(2.43*t+.59)+.14)))
 }

 }
 for(let i=0;i<L.length;i+=3){
 let a=L[i]*8,b=L[i+1]*8,c=L[i+2]*8,X=v[a],Y=v[a+1],x1=v[b]-X,y1=v[b+1]-Y,x2=v[c]-X,y2=v[c+1]-Y,area=x1*y2-x2*y1;
 if(area>=-.001)continue;
 let x0=Math.max(0,Math.floor(Math.min(X,v[b],v[c]))),x3=Math.min(w-1,Math.ceil(Math.max(X,v[b],v[c]))),y0=Math.max(0,Math.floor(Math.min(Y,v[b+1],v[c+1]))),y3=Math.min(h-1,Math.ceil(Math.max(Y,v[b+1],v[c+1])));
 for(let y=y0;y<=y3;y++)for(let x=x0;x<=x3;x++){
 let dx=x+.5-X,dy=y+.5-Y,t=(dx*y2-dy*x2)/area,r=(x1*dy-y1*dx)/area,p=1-t-r;
 if(t<0||r<0||p<0)continue;
 let Z=p*v[a+2]+t*v[b+2]+r*v[c+2],d=y*w+x;if(Z<depth[d])continue;
 let R=p*v[a+5]+t*v[b+5]+r*v[c+5],G=p*v[a+6]+t*v[b+6]+r*v[c+6],F=p*v[a+7]+t*v[b+7]+r*v[c+7],alpha=m.opacity;
 if(tex){let U=(p*v[a+3]+t*v[b+3]+r*v[c+3])/Z,H=(p*v[a+4]+t*v[b+4]+r*v[c+4])/Z,q=4*(Math.min(tw-1,U*tw|0)+tw*Math.min(th-1,H*th|0));alpha*=rgba[q+3]/255;
 if(u===3){let l=.7+rgba[q]/647;R*=l;G*=l;F*=l}else{R=rgba[q];G=rgba[q+1];F=rgba[q+2]}}
 if(!m.transparent)depth[d]=Z;d*=4;
 let base=(1-alpha)*buf[d+3]/255,total=base+alpha;if(!total)continue;
 buf[d]=(R*alpha+buf[d]*base)/total;buf[d+1]=(G*alpha+buf[d+1]*base)/total;buf[d+2]=(F*alpha+buf[d+2]*base)/total;buf[d+3]=total*255
 }
 }
 }
}

// The same unbounded world plane for GPU and software modes. No panorama or texture file.
// Project one ray per pixel through the current perspective camera onto y = -.34.
const wc=walnut.getContext('2d',{alpha:false});
const grid=new Float32Array(512*512);
for(let s=7241,i=0;i<grid.length;i++){s=Math.imul(s,1664525)+1013904223>>>0;grid[i]=s/4294967296-.5}
function noise(x,y){
 let a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b;u*=u*(3-2*u);v*=v*(3-2*v);
 let i=(b&511)*512,j=(b+1&511)*512,k=a&511,l=(a+1)&511;
 return (grid[i+k]*(1-u)+grid[i+l]*u)*(1-v)+(grid[j+k]*(1-u)+grid[j+l]*u)*v
}
const clamp01=t=>t<0?0:t>1?1:t;
function smooth(t){t=clamp01(t);return t*t*(3-2*t)}
let polish,lastView;
function tableSurface(fast=false){const innerWidth=Ni.clientWidth,innerHeight=Ni.clientHeight;
 const scale=Math.min(fast?.38:1.55,Math.sqrt((fast?92000:2000000)/(innerWidth*innerHeight)));
 const w=Math.round(innerWidth*scale),h=Math.round(innerHeight*scale),k=Math.tan(camera.fov*PI/360)/camera.zoom;
 let view=[w,h,angle,tilt,zoom,camera.zoom,camera.fov,camera.view.offsetY,camera.position.x,camera.position.y,camera.position.z].join();if(lastView==view)return;lastView=view;
 walnut.width=w;walnut.height=h;
 const image=wc.createImageData(w,h),pixels=image.data;
 const pos=camera.position,H=pos.y+.34,st=Math.sin(tilt),ct=Math.cos(tilt),sa=Math.sin(angle),ca=Math.cos(angle);
 const unit=k*2/h;
 for(let j=0,p=0;j<h;j++){
 let t=(1-j*2/h),dy=(t-2*camera.view.offsetY/innerHeight)*k,down=st-dy*ct,d=H/Math.max(.0001,down),F=(ct+dy*st)*d,baseX=pos.x-F*sa,baseZ=pos.z-F*ca;
 for(let i=0;i<w;i++,p+=4){
 let u=(i-w*.5)*unit,dx=u*d,X=baseX+dx*ca,Z=baseZ-dx*sa;
 let radius=Math.sqrt(X*X+Z*Z),far=Math.max(0,-X*sa-Z*ca),x=i/w*2-1;
 let haze=0,light=0,grain=0;
 let lightX=x+.65*sa;
 let vignette=1-.30*x*x-.20*t*t;
 // Keep the entire footprint clear, including the corners and moving shadows.
 if(down>0&&radius<16){
 let a=X*.978-Z*.207,b=Z*.978+X*.207;
 let bend=noise(a*.28,b*.62)*.21+noise(a*.56,b*1.6)*.051+noise(a*.83,b*6.7)*.021;
 let ring=b+bend,contrast=1-smooth((radius-7)*.15);
 let line=ring*91+noise(a*.8,b*13)*2.1;
 let n=noise(a*.13,ring*2.9)*24+noise(a*.34,ring*12)*16+noise(a*.64,ring*46)*13+noise(a*2.42,ring*107)*13;
 grain=(n+Math.sin(line)*3.3+Math.sin(line*2.17)*1.6+noise(a*4,ring*180)*7)*contrast;
 let seam=Math.abs((b+1.41)%2.82);if(seam<.012)grain-=14*(1-seam/.012)*contrast;
 let fresnel=1-clamp01(down);
 let shine=31*Math.exp(-((x+.53)**2)*9-((t-.05)**2)*1.2)+18*Math.exp(-((x-.74)**2)*21-((t-.36)**2)*2.8);
 light=66+grain+shine*(1+fresnel)+16*noise(X*.15,Z*.25);
 let distance=Math.hypot(Math.max(0,Math.abs(X)-4.31),Math.max(0,Math.abs(Z)-4.35));
 light*=1-.88*Math.exp(-distance*4.4)-.12*Math.exp(-distance*.98);
 } 
 let scatter=0;
 if(radius>5.8||far>4.35||down<=0){
 let ax=x*2+sa*3,ay=t*3+ct;
 scatter=noise(ax,ay)*.47+noise(ax*2.2,ay*2.2)*.24+noise(ax*4,ay*4)*.17+noise(ax*9,ay*9)*.09+noise(ax*21,ay*21)*.03;
 haze=down<=0?1:Math.max(smooth((radius-5.8+scatter*4)/7.6),smooth((far-4.4+scatter*2)/3.7)*.93);
 }
 let mist=34+85*Math.exp(-(lightX**2)*1.4-(t-.48)**2*4.5)*(1+scatter*1.56)+scatter*29;
 let a=light*(1-haze)*vignette,b=mist*haze*vignette,r=grid[(i*79+j*1783)&262143]*3;
 pixels[p]=a+b+r;pixels[p+1]=a*.582+b*.772+r;pixels[p+2]=a*.348+b*.622+r;pixels[p+3]=255;
 }
 }
 wc.putImageData(image,0,0);
 
}

const rad=(c,n,inner,outer)=>{const a=c.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);a.addColorStop(0,inner);a.addColorStop(1,outer);c.fillStyle=a;c.fillRect(0,0,n,n)}
function texmat(map,transparent=false){map.colorSpace='srgb';map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return new T.Basic({map,transparent,depthWrite:!transparent})}
function plane(parent,m,w,h,x,y,z){let geo=geocache[w+','+h]??=new T.Plane(w,h);let v=part(parent,geo,m,x,y,z);v.rotation.x=-PI/2;return v}
function boardart(c,n){
 let seed=68;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 c.fillStyle='#37221b';c.fillRect(0,0,n,n);let data=c.getImageData(0,0,n,n),d=data.data;
 let noise=new Float32Array(65536);for(let i=0;i<noise.length;i++)noise[i]=rnd()-.5;
 function sample(x,y){let i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j;let at=(i,j)=>noise[(i&255)+256*(j&255)];return (at(i,j)*(1-a)+at(i+1,j)*a)*(1-b)+(at(i,j+1)*(1-a)+at(i+1,j+1)*a)*b}
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
 let X=(x/n-.5)*8.68+4,Y=(y/n-.5)*8.68+4,v=x*4+y*4*n;
 let isFrame=X<0||Y<0||X>=8||Y>=8;
 let lite=(Math.floor(X)+Math.floor(Y))%2===0;
 let [r,g,b]=isFrame?[62,37,23]:lite?[218,181,137]:[56,43,38];
 // Bookmatched walnut frame and individually cut squares of maple and dark walnut.
 let col=Math.floor(X),row=Math.floor(Y),ix=isFrame?0:col+8*row;
 let along=isFrame?(X<0||X>=8?Y:X):lite?X:Y;
 let cross=isFrame?(X<0||X>=8?X:Y):lite?Y:X;
 along+=ix*4.391;cross+=ix*9.163;
 let ring=cross+.09*sample(along*.6,cross*1.1)+.019*sample(along*1.3,cross*3.1)+.004*sample(along*4.7,cross*14);
 let wave=ring*91+sample(along*2,ring*27)*1.6;
 let a=(sample(along*.33,ring*4)*12+sample(along*.94,ring*14)*10+Math.sin(wave)*2.1+sample(along*3.5,ring*82)*12+sample(along*14,ring*115)*7)*(lite&&!isFrame?.69:1);
 a+=3*(rnd()-.5)+sample(ix*81,13)*6;
 a+=Math.pow(Math.max(0,1-Math.abs(X-3.85)/4),2)*Math.max(0,1-Y/7)*27;
 d[v]=r+a;d[v+1]=g+a*.96;d[v+2]=b+a*.8;
 }
 c.putImageData(data,0,0);c.translate(n/2,n/2);c.scale(n/8.68,n/8.68);
 c.lineWidth=.009;c.strokeStyle='#43281180';for(let i=-4;i<=4;i++){c.beginPath();c.moveTo(i,-4);c.lineTo(i,4);c.moveTo(-4,i);c.lineTo(4,i);c.stroke()}
 c.strokeStyle='#efc579';for(let [s,w] of [[4,.018],[4.042,.006],[4.256,.006],[4.302,.02]]){c.lineWidth=w;c.strokeRect(-s,-s,2*s,2*s)}
 c.font='.166px Manrope,system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffda91';
 for(let i=0;i<4;i++){c.save();c.translate(-4.146,4.146);c.rotate(PI/4);c.lineWidth=.008;c.strokeRect(-.068,-.068,.136,.136);c.fillRect(-.042,-.042,.084,.084);c.restore();
 for(let j=0;j<8;j++){let label=['ABCDEFGH','87654321','HGFEDCBA','12345678'][i][j];c.save();c.translate(j-3.5,4.15);c.scale(.001,.001);c.font='bold 159px Manrope,system-ui,sans-serif';c.fillText(label,0,5);c.restore()}
 c.rotate(PI/2)}
}

 renderer=hardware?Li:new SoftView();
  let wood=new T.Basic({color:0x432318});
 for(let [w,y,h,m] of [[8.68,-.042,.08,wood],[8.69,-.092,.026,gold],[8.61,-.172,.145,wood],[8.71,-.25,.04,gold],[8.75,-.298,.062,wood]])box(scene,m,0,y,0,w,h,w);
 hitMesh=plane(scene,texmat(texture(1536,boardart)),8.68,8.68,0,0,0);
 let shadow=texture(512,(c,n)=>{c.fillStyle='#100500cc';c.shadowColor='#080200';c.shadowBlur=27;c.fillRect(47,47,418,418)});
 plane(scene,texmat(shadow,true),10.75,10.75,0,-.335,.14);
 const sh=texmat(texture(128,(c,n)=>{let a=c.createRadialGradient(64,64,0,64,64,64);[['0','#140700f8'],['.43','#140701ee'],['.58','#13060179'],['1','#18080000']].forEach(([t,m])=>a.addColorStop(+t,m));c.fillStyle=a;c.fillRect(0,0,n,n)}),true);
 const sh2=texmat(texture(128,(c,n)=>rad(c,n,'#130500b0','#19080000')),true);
 for(let color of 'wb')for(let t of 'kqbnrp'){
 let m=model(t,color),g=new T.Group();g.add(m);let size=t=='p'?1.16:1.41;
 plane(g,sh,size,size,0,.009,0);plane(g,sh2,size*.8,size*1.3,.14,.006,.31).rotation.z=.38;templates[color+t]=g;
 }

 const bg=new yn(walnut);bg.colorSpace=pt;bg.generateMipmaps=false;bg.minFilter=bg.magFilter;
 if(hardware)scene.background=bg;
 let dirty=true,stamp='',timer;
 function draw(current=Cn){
  camera=current;
  const innerWidth=Ni.clientWidth,innerHeight=Ni.clientHeight;
  angle=kt.getAzimuthalAngle();tilt=Math.PI/2-kt.getPolarAngle();zoom=kt.getDistance();
  const next=[angle,tilt,zoom,camera.zoom,camera.position.x,camera.position.y,camera.position.z,hi.width,hi.height,camera.fov,camera.view.offsetY,innerWidth,innerHeight].join('/');
  if(next!==stamp){
    stamp=next;dirty=true;
    tableSurface(true);bg.needsUpdate=true;
    clearTimeout(timer);
    timer=setTimeout(()=>{if(classic){tableSurface(false);bg.needsUpdate=dirty=true}},180);
  }
  if(!dirty&&(!Kt||movie?.pause))return;
  dirty=false;
  if(hardware)Li.render(scene,camera);
  else{
   renderer.setPixelRatio(hi.width/innerWidth);renderer.setSize(innerWidth,innerHeight);
   renderer.render(scene,camera);
   const ctx=hi.getContext('2d');ctx.drawImage(walnut,0,0,hi.width,hi.height);ctx.drawImage(board,0,0,hi.width,hi.height)
  }
 }
 return {scene,templates,draw,refresh(){dirty=true}};
}
function palacePiece(s,e,model){
 const group=new Rt(),key=e.color+Yg[e.type],piece=model||palace.templates[e.color+e.type].clone();
 group.position.copy(Da(s));group.add(piece);palace.scene.add(group);
 return {node:group,key,model:piece,idle:{react(){},mixer:{stopAllAction(){}}},sk:new Map(),shade:new Rt(),clips:[]}
}
function palaceMove(m){
 const capture=m.flags.includes('e')?m.to[0]+m.from[1]:m.to,victim=Nt.get(capture);
 const moves=[[m.from,m.to]];
 if(m.flags.includes('k'))moves.push(['h'+m.from[1],'f'+m.from[1]]);
 if(m.flags.includes('q'))moves.push(['a'+m.from[1],'d'+m.from[1]]);
 let elapsed=0;
 La('slide',1,.5);
 return dt=>{
  elapsed+=dt;
  const u=Tr(elapsed/(window.lcMovie?.zoom&&victim?.95:moves.length>1?.49:.31));
  if(victim)victim.node.scale.setScalar(Math.max(.001,1-Tr(u*1.6)));
  moves.forEach(([a,b],i)=>{
    const node=Nt.get(a).node;
    node.position.copy(Da(a)).lerp(Da(b),u);
    node.position.y=Math.sin(u*Math.PI)*(m.piece==='n'?.92:.048);
    if(i)node.position.z+=Tr(Math.min(u/.30,(1-u)/.155))*(m.color==='w'?.94:-.94)
  });
  palace.refresh();if(u<1)return false;
  if(victim){ec(victim);Nt.delete(capture)}
  for(const [a,b] of moves){let piece=Nt.get(a);Nt.delete(a);Nt.set(b,piece)}
  if(m.promotion){ec(Nt.get(m.to));Qg(m.to,ht.get(m.to))}
  La('tap',1,.74);return true
 }
}
function selectScene(){
 let view=classic?palace.scene:pn;
 view.add(Cd);if(dragFrame)view.add(dragFrame);
 palace?.refresh()
}
function repaint(){if(orbital){fleetBoard.draw();return}
 if(classic)palace.draw();
 else {Qo(Cn);Li.render(pn,Cn)}
}

const usesMatch=set=>set==='orbital'||set==='tide'
let orbital=!window.touring&&usesMatch(window.pref.set),fleetBoard,switching=false;
async function prepareSpace(status,set=window.pref.set){
 const tide=set==='tide'
 let count=0
 const progress=()=>{
  le('meter').value=++count
  status.textContent=(tide?window.lcText('Бездна · '):window.lcText('Флот и Рой · '))+count+' / 12'
 }
 if(fleetBoard)return fleetBoard.change(tide,progress,async()=>{
  while(Kt)await new Promise(r=>requestAnimationFrame(r))
 })
 const module=await import('./match/adapter.js?rev=64')
 fleetBoard=await module.connect({
  can:()=>!movie&&orbital&&Us&&!switching&&!Kt&&!ui()&&!rs()&&le("shade").hidden,
  game:()=>ht,ended:()=>!!Ns||!!net24?.state?.result&&!movie,history:()=>Pt,selected:()=>en,targets:()=>jn,
  own:a=>a.color===ht.turn(),
  moves:s=>s&&ht.get(s)?.color===ht.turn()?ht.moves({square:s,verbose:true}):[],
  select:Md,tap:qg,sound:La,
  hint:(to,capture)=>le('hint').textContent=to?en+(capture?' × ':' → ')+to:window.lcText('Отпусти на подсвеченной клетке')
 },progress,tide)
}
function activate(){
 hi.hidden=orbital;le('field').hidden=!orbital
 if(orbital){
  fleetBoard.resize();fleetBoard.reset(Ch==='b',yd==='top');fleetBoard.decor(!window.pref.plain)
 }else{fleetBoard?.interrupt();selectScene()}
}
function settings22(){
 const select=le("pieceSet"),status=le("setStatus")
 select.onchange=async()=>{
  const desired=select.value,old=orbital?window.pref.set:classic?'classic':'nordic'
  if(desired===old||Kt||window.touring||switching){select.value=old;return}
  switching=select.disabled=true;status.textContent=window.lcText('Загружаем фигуры…')
  try{
   if(usesMatch(desired))await prepareSpace(status,desired)
   if(desired==='classic')palace??=makePalace()
   if(desired==='nordic'){
    if(!nordicLoaded){
     const park=await Ng(pn,jg,Zg==="WebGL 2",Er,window.pref.plain)
     await G1();Qo=park;nordicLoaded=true
    }
    await Qo.set(Er,window.pref.plain)
   }
   while(Kt)await new Promise(r=>requestAnimationFrame(r))
   Ii?.cancel();en='';jn=[]
   orbital=usesMatch(desired);classic=desired==='classic'
   activate();vd();Rd();ss();Ed();repaint()
   window.pref.set=desired;window.savePref();window.setAppearance()
   status.textContent=window.lcText('Оформление изменено.');setTimeout(()=>{if(!select.disabled)status.textContent=''},2000)
  }catch(err){
   console.error(err);classic=old==='classic';orbital=usesMatch(old);window.pref.set=old;select.value=old
   if(orbital)await prepareSpace(status,old)
   activate();Rd();ss();window.setAppearance();status.textContent=window.lcText('Не удалось сменить набор. Повтори попытку.')
  }finally{select.disabled=switching=false}
 }
}
function vd(){if(orbital){fleetBoard?.resize();return}Ii?.cancel();let s=Ni.clientWidth,e=Ni.clientHeight;Li.setPixelRatio(Math.min(devicePixelRatio,+le("quality").value,Math.sqrt((vp21.lite?(le("quality").value==="1"?1150000:1800000):3e6)/Math.max(1,s*e)))),Li.setSize(s,e,!1),Ed()}function Ed(){if(movie)movie.redraw=true;ug(Cn,Ni.clientWidth,Ni.clientHeight,kt.getAzimuthalAngle(),Math.PI/2-kt.getPolarAngle())}function z1(s,e){let t=Math.cos(e)*23.5;kt.target.set(0,.25,0),Cn.position.set(t*Math.sin(s),.25+23.5*Math.sin(e),t*Math.cos(s)),kt.update(),Ed()}function $o(s=yd){Ii?.cancel(),s!=="top"&&(Ch=s),yd=s,orbital&&fleetBoard?.reset(Ch==="b",s==="top"),Cn.zoom=1,Cn.updateProjectionMatrix(),z1(Ch==="b"?Math.PI:0,s==="top"?Math.PI/2-1e-5:.92),le("top").setAttribute("aria-pressed",s==="top")}function H1(s,e){let t=!!s.getObjectByName("Root"),n=new Map,i=new Set(e.flatMap(r=>r.tracks.map(a=>a.name.split(".")[0])));s.updateMatrixWorld(!0),s.traverse(r=>{if(!r.isMesh)return;r.frustumCulled=!1,r.material.flatShading=!0,r.material.map&&(r.material.map.anisotropy=2);let a=r.geometry.attributes.skinIndex;if(a&&!t&&a.array instanceof Uint8Array&&r.geometry.setAttribute("skinIndex",new Zs(a.array,4)),t||/Sword_•_blade|FrostStaff|SwordEdge|^Shaft$|^Spear$/.test(r.name)||!r.isSkinnedMesh||r.morphTargetInfluences||i.has(r.name)||r.children.length||Array.isArray(r.material)||!r.matrix.equals(new Ke))return;let o=[r.parent.uuid,r.skeleton.uuid,r.material.uuid,r.bindMatrix.elements.join(","),Object.keys(r.geometry.attributes).sort().join(","),!!r.geometry.index].join(":");n.has(o)||n.set(o,[]),n.get(o).push(r)});for(let[r,...a]of n.values()){if(!a.length)continue;let o=Ts([r,...a].map(c=>c.geometry));o&&(r.geometry=o,a.forEach(c=>c.removeFromParent()))}}var Ih=4;function Jg(){if(Ih>0||Kt||en||Pi||ht.isCheck())return!1;for(let s of Nt.values())if(s.idle.current==="doze")return!1;return Ih=9,!0}function Ad(s,e,t,n,i){let r=new Map,a=0;s.traverse(l=>{if(l.isMesh&&(a+=(l.geometry.index?.count||l.geometry.attributes.position.count)/3,l.isSkinnedMesh)){let h=l.skeleton.bones.map(u=>u.uuid).join("/");r.has(h)?l.skeleton=r.get(h):r.set(h,l.skeleton)}});let o=new Rt;o.position.set(n-3.5,0,i-3.5),o.rotation.y=t[0]==="w"?Math.PI:0,o.name=t+"-"+"abcdefgh"[n]+(8-i),o.add(s),pn.add(o);let c=$g();return o.add(c),{node:o,model:s,inPlace:t.endsWith("knight"),root:t.endsWith("knight")?s:s.getObjectByName("root"),x:n,z:i,shade:c,clips:e,key:t,idle:Af(s,e,t,n,i,Jg),sk:r}}function Qg(s,e){if(classic){let piece=palacePiece(s,e);Nt.set(s,piece);return piece}let t=e.color+Yg[e.type],n=Rh.get(t),i=Ad(fh(n.model),n.clips,t,...Td(s));return Nt.set(s,i),i}function ec(s){s.node.removeFromParent(),s.idle.mixer.stopAllAction();for(let e of s.sk.values())e.dispose()}function Rd(){Ih=4,Pi=null;for(let s of Nt.values())ec(s);Nt.clear();if(orbital){fleetBoard.stand();return}for(let s of ht.board().flat())s&&Qg(s.square,s)}async function G1(){let s=await fetch(vp21.lite?"./lite21/set.json?v=21":"./table/set.json?v=17",{cache:"no-cache"});if(!s.ok)throw Error(window.lcText("Список моделей недоступен"));let e=await s.json(),t=Object.keys(e),n=0;async function i(){for(;t.length;){let r=t.shift(),a=e[r],o=r[0]==="w"?7:0,{scene:c,animations:l}=await jg.loadAsync(a.path);if((a.events||[]).some(u=>!l.some(f=>f.name===u)))throw Error(window.lcText("Неполная анимация ")+r);for(let u of a.anchors||[])if(!c.getObjectByName(u))throw Error(window.lcText("Не найдена привязка ")+r+" / "+u);if(le("quality").value==="1"){let u=new Set;c.traverse(f=>{let d=f.material?.map;if(!d||u.has(d)||d.image.width<=1024)return;let g=document.createElement("canvas");g.width=g.height=1024,g.getContext("2d").drawImage(d.image,0,0,1024,1024),d.image.close?.(),d.image=g,d.needsUpdate=!0,u.add(d)})}H1(c,l),Rh.set(r,{model:c,clips:l}),le("meter").value=++n,le("label").textContent=window.lcText("Расставляем фигуры\u2026 ")+Math.round(100*n/14)+"%"}}if(await (vp21.lite?i():Promise.all([i(),i()])),Rh.size!==12)throw Error(window.lcText("Неполный комплект фигур"))}var Cd=new Rt,_d=new Map,V1=new Nn(.976,.976).rotateX(-Math.PI/2);pn.add(Cd);function vh(s,e,t){let n=e+"-"+t;if(!_d.has(n)){let r=document.createElement("canvas");r.width=r.height=128;let a=r.getContext("2d"),o="#"+e.toString(16).padStart(6,"0");a.fillStyle=o,a.globalAlpha={last:.27,select:.51,step:.85,take:.76,check:.85}[t],a.fillRect(0,0,128,128),a.globalAlpha=1,a.strokeStyle=t==="last"?o:"#fff9e7",a.lineWidth=t==="select"?7:3,a.strokeRect(4,4,120,120),(t==="step"||t==="take")&&(a.beginPath(),a.arc(64,64,t==="step"?16:54,0,Math.PI*2),a.lineWidth=8,a.strokeStyle=a.fillStyle=e===Jo.w?"#144561":"#763216",t==="step"?a.fill():a.stroke());let c=new yn(r);c.colorSpace=pt,_d.set(n,new Mt({map:c,transparent:!0,depthWrite:!1}))}let i=new at(V1,_d.get(n));i.position.copy(Da(s)),i.position.y=.005,Cd.add(i)}function W1(){if(orbital){fleetBoard.refresh();return}palace?.refresh();Cd.clear();let s=ht.turn(),e=Pt.at(-1),t=ht.isCheck()?ht.board().flat().find(n=>n?.type==="k"&&n.color===s).square:"";if(en){vh(en,Jo[s],"select");for(let n of new Set(jn.map(i=>i.to)))vh(n,Jo[s],jn.some(i=>i.to===n&&i.captured)?"take":"step")}else if(e)for(let n of[e.from,e.to])n!==t&&vh(n,Jo[e.color],"last");t&&en!==t&&vh(t,16734547,"check")}var Lh=new Po,q1=new Sn(new I(0,1,0),0);function e0(s,e){let t=hi.getBoundingClientRect();return s<t.left||s>=t.right||e<t.top||e>=t.bottom?null:(Cn.updateMatrixWorld(),Lh.setFromCamera(new xe((s-t.left)/t.width*2-1,1-(e-t.top)/t.height*2),Cn),Lh.ray.intersectPlane(q1,new I))}function t0(s){return s&&Math.abs(s.x)<4&&Math.abs(s.z)<4?"abcdefgh"[Math.floor(4+s.x)]+(8-Math.floor(4+s.z)):""}function n0(s){let e="",t=1/0;for(let n of s){let i=Nt.get(n);if(!i||Lh.ray.distanceSqToPoint(i.node.position.clone().setY(.47))>1.3)continue;i.node.updateMatrixWorld(!0),i.model.traverseVisible(a=>{a.isSkinnedMesh&&(a.boundingSphere=null)});let r=Lh.intersectObject(i.model,!0)[0];r&&r.distance<t&&(t=r.distance,e=n)}return e}function X1(s,e){let t=e0(s,e);if(!t)return"";let n=t0(t);return jn.some(i=>i.to===n)?n:n0([...Nt.keys()].filter(i=>ht.get(i).color===ht.turn()||jn.some(r=>r.to===i)))||n}function Md(s,e){en&&en!==s&&Nt.get(en)?.idle.react(Pt.length%2?"dismiss":"grumble"),s&&en!==s&&Nt.get(s)?.idle.react("ready"),en=s,jn=e,ss()}function qg(s){let e=jn.filter(n=>n.to===s);if(e.length===1)return Sd(e[0]);if(e.length>1){le("promote").replaceChildren();for(let n of["q","r","b","n"]){let i=document.createElement("button");i.textContent=Mh[n],i.onclick=()=>{Ah(),Sd(e.find(r=>r.promotion===n))},le("promote").append(i)}return Na("promotion",window.lcText("Превращение"))}let t=s&&s!==en&&ht.get(s)?.color===ht.turn()?s:"";Md(t,t?ht.moves({square:t,verbose:!0}):[])}var Ii;function j1(){let s=new at(new Mo((()=>{let l=new sa;l.moveTo(-.49,-.49),l.lineTo(.49,-.49),l.lineTo(.49,.49),l.lineTo(-.49,.49),l.closePath();let h=new tr;return h.moveTo(-.414,-.414),h.lineTo(-.414,.414),h.lineTo(.414,.414),h.lineTo(.414,-.414),h.closePath(),l.holes.push(h),l})()).rotateX(-Math.PI/2),new Mt({color:16770727}));dragFrame=s;(classic?palace.scene:pn).add(s),s.visible=!1;let e,t,n,i,r;function a(l,h,u){Md(l,h),t=u,n=new Set(h.map(x=>x.to)),i=[...n].filter(x=>Nt.has(x));let{key:f,model:d,clips:g}=Nt.get(l);e=classic?palacePiece(l,ht.get(l),d.clone()):Ad(fh(d),g,f,...Td(l)),e.shade.visible=!1;let b=new We(Jo[f[0]]),m=new Map;function p(x){if(!m.has(x)){let v=x.clone();v.transparent=!0,v.opacity*=.66,v.depthWrite=!1,v.emissive?.lerp(b,.29),m.set(x,v)}return m.get(x)}e.copies=m,e.model.traverse(x=>{x.isMesh&&(x.material=Array.isArray(x.material)?x.material.map(p):p(x.material),x.renderOrder=5)}),r=null}function o(l,h){palace?.refresh();let u=e0(l,h),f=t0(u),d=n.has(f)?f:u&&f&&!ht.get(f)?n0(i):"";return e.node.visible=!!u&&Math.max(Math.abs(u.x),Math.abs(u.z))<5.2,e.node.visible&&(e.node.position.copy(u),d&&e.node.position.lerp(Da(d),.48),e.node.position.y=t?.52:.25),d!==r&&(r=d,s.visible=!!d,d&&s.position.copy(Da(d)).setY(.021),le("hint").textContent=d?en+(jn.some(g=>g.to===d&&g.captured)?" \xD7 ":" \u2192 ")+d:window.lcText("Отпусти на подсвеченной клетке")),d}function c(){palace?.refresh();s.visible=!1,ec(e);for(let l of e.copies.values())l.dispose();e=null}Ii=ag(hi,kt,{available:()=>!movie&&Us&&!Kt&&!rs()&&!ui()&&le("shade").hidden&&!Xn,moves:l=>l&&ht.get(l)?.color===ht.turn()?ht.moves({square:l,verbose:!0}):[],pick:X1,lift:a,hover:o,clear:c,reset:()=>Md("",[]),tap:qg,drop:qg}),window.addEventListener("blur",Ii.interrupt),document.addEventListener("visibilitychange",Ii.interrupt),document.addEventListener("keydown",l=>{l.key==="Escape"&&Ii.cancel()}),document.addEventListener("pointerdown",l=>{l.target!==hi&&Ii.cancel()},!0)}function Xg(s,e,t,n=!1,i=!1){let r=Nt.get(s),a=r.idle.mixer,o=r.clips.find(p=>p.name===t);Nt.delete(s),Nt.set(e,r);let c=r.node.position.clone(),l=Da(e),h=r.key[0]==="w"?Math.PI:0;if(t==="short"||t==="long"){let p=ig(o),x=r.clips.map(_=>a.existingAction(_)).filter(_=>_?.isScheduled()).map(_=>[_,_.weight]),v=a.clipAction(o).reset().setLoop(oi,1).play();return v.paused=!0,_=>{r.fxMove=_===1?null:{id:t,t:_};let A=Tr(_/.115)*Tr((1-_)/.107);for(let[E,M]of x)E.setEffectiveWeight(M*(1-A));v.time=o.duration*_,v.setEffectiveWeight(A),a.update(0);let[T,,w]=p.evaluate(v.time);r.node.position.lerpVectors(c,l,Math.min(1,Math.abs(T/(l.x-c.x)))),r.key.endsWith("rook")&&(r.node.position.z+=Math.abs(w)*Math.sign(c.z)),r.root.position.x=r.root.position.z=0,_===1&&(v.stop(),a.update(0),r.node.position.copy(l))}}let f=Math.atan2(l.x-c.x,l.z-c.z)-h,d=Math.atan2(Math.sin(f),Math.cos(f));a.stopAllAction();let g=n&&r.key.endsWith("knight"),b=g?Mf(Nt,r,c,l):0,m=a.clipAction(o).reset().setEffectiveWeight(1).setLoop(oi,1);return m.clampWhenFinished=!0,m.play(),p=>{r.fxMove=p===1?null:{id:t,t:p},a.setTime(p*o.duration);let x=r.root.position;r.inPlace||(x.x=x.z=0);let[v,_]=g?sh(p,t,b,r.key==="wknight"):[Tr(p),0];r.node.position.lerpVectors(c,l,v),g?r.node.position.y=_:n&&(r.node.position.y=1.23*Math.sin(Math.PI*p)+c.y*(1-p)),r.node.rotation.y=h+d*(i?1:Tr(p*5))*Tr((1-p)*4),r.shade.position.y=.008-r.node.position.y,p===1&&(r.node.position.copy(l),r.node.rotation.y=h,a.stopAllAction(),r.idle=Af(r.model,r.clips,r.key,r.x,r.z,Jg))}}var Xn=null,Dh=!1,Nh=!1,La=(...s)=>globalThis.wood?.play(...s),Y1={get pawn(){return window.lcText("Пешка")},get king(){return window.lcText("Король")},get queen(){return window.lcText("Ферзь")},get knight(){return window.lcText("Конь")},get bishop(){return window.lcText("Слон")},get rook(){return window.lcText("Ладья")}};function K1(s,e,t,n=0){let i=r=>{let{model:a,clips:o}=Rh.get(r);return Ad(fh(a),o,r,2,1)};Xn=hg(O1??=Us?wg():pn.background,i,ec,s,e,t,n),Dh=!1,Us&&(Xn.step(0,Ni.clientWidth/Ni.clientHeight),kt.enabled=!!movie,le("stage").classList.add("cinema"),le("shotTitle").textContent=window.lcText("Превращение пешки"),le("shotRoles").textContent=(e[0]==="w"?window.lcText("Белые"):window.lcText("Чёрные"))+" \xB7 "+Y1[t.slice(1)],le("shotRoles").style.color=xd(e[0]),le("shotMove").textContent=Pt.at(-1)?.san||"",le("shotProgress").style.transform="scaleX(0)")}function Z1(s){let e=Xn.step(s,Ni.clientWidth/Ni.clientHeight);return Us&&(le("shotProgress").style.transform="scaleX("+e+")"),Dh||e>=1}function $1(){Xn?.dispose(),Xn=null,Us&&(le("stage").classList.remove("cinema"),kt.enabled=!0)}function J1(s){let e=s.flags.includes("e")?s.to[0]+s.from[1]:s.to,t=Nt.get(e),n=Nt.get(s.from),i=s.flags.includes("k")?"short":s.flags.includes("q")?"long":"",r={p:.74,b:.93,n:1.23,r:1.44,k:1.32,q:1.16}[s.piece],a,o,c=0,l=t?"duel":"walk",h,u;if(t){let f=Pt.filter(d=>d.captured&&d.piece===s.piece).length;Nh=!0,s.piece==="n"&&(n.extra=Mf(Nt,n,n.node.position,Da(s.to),t)),h=lg(pn,n,t,Math.max(0,f-1)%5,(d=1)=>{La("tap",r,d),La("tap",1.45,.34*d,.041)})}return f=>{if(l==="duel"){if(!h.step(f))return!1;Nh=!1,Nt.delete(e),ec(t),l="walk",f=0}if(l==="walk"){if(!a){let g=n.node.position.distanceTo(Da(s.to));u=i?1.38:(t?.345:.49)+g*.101;let b=s.piece==="n";b&&!t&&(u=.95);let m=b?t?"guard":Math.abs(s.from.charCodeAt(0)-s.to.charCodeAt(0))===2?"side":s.from<s.to?"march":"dash":g>1.6?"dash":"march";a=Xg(s.from,s.to,i||m,s.piece==="n"&&!t,!!t),s.piece!=="n"&&La("slide",r,.61,u*.27),o=i?Xg((i==="short"?"h":"a")+s.from[1],(i==="short"?"f":"d")+s.from[1],i):null}c+=f;let d=Math.min(1,c/u);if(a(d),o?.(d),d<1)return!1;if(La("tap",r,.79),i&&La("tap",1.42,.65,.13),!s.promotion)return!0;l="lift",K1("lift",s.color+"pawn",s.color+Yg[s.promotion]),f=0}return Z1(f)?(La("tap",1.27,.68),$1(),ec(Nt.get(s.to)),Qg(s.to,ht.get(s.to)),!0):!1}}const net24=window.remoteMatch
function netLabel(){
 if(!net24||movie)return
 const {dead,offline,busy}=net24
 const tr=window.lcText
 le("opponent").textContent=tr(on==="w"?"Сеть · белые":"Сеть · чёрные")
 le("storage").textContent=tr("Партия доступна в этом браузере в течение суток после последнего хода.")
 le("undo").disabled=true
 le("resign").disabled=!!(Kt||busy||offline||dead||ui())
 if(!Kt&&!ui()&&!en){
  if(dead||offline||busy)le("message").textContent=tr(dead?"Партия недоступна":offline?"Восстанавливаем связь…":"Отправляем ход…")
  else le("message").textContent=(ht.isCheck()?tr("Шах! "):"")+(rs()?tr("Ход соперника"):tr(on==="w"?"Твой ход · белые":"Твой ход · чёрные"))
 }
}
function netTick(){
 if(!net24||movie||Kt||switching||!Us||!le("shade").hidden||Xn)return
 const {moves,result}=net24.state
 if(moves.length>Pt.length){Ii?.cancel();Sd(moves[Pt.length],true)}
 else if((result==="w"||result==="b")&&!Ns){Ns=result;en="";jn=[];ss();Pd()}
}
function netStart(){
 document.body.classList.add('network')
 le("again").textContent=window.lcText('В меню')
 le("again").onclick=()=>location.reload()
 le("confirm").onclick=()=>{Ah();if(!Kt&&!ui())net24.send("resign")}
 net24.listen(netLabel)
 if(ui())Pd()
}

let movie=null;
function playFilm(){
 if(movie||!ui()||!Pt.length||switching||Kt)return
 Rr();Ii?.cancel()
 movie=window.lcMovie={final:ht,notation:Pt,resigned:Ns,pause:false,wait:.44,clock:0,zoom:le("zoomFilm").getAttribute("aria-pressed")==="true"}
 ht=new ns;Pt=[];Ns=en="";jn=[];Nh=false;Pi=null
 le("shade").hidden=true;le("screening").hidden=false
 document.body.classList.add("watching");le("pauseFilm").textContent=window.lcText("Пауза")
 $o(on==="b"?"b":"w");kt.enabled=true
 Rd();ss();le("pauseFilm").focus()
}
function filmInfo(){
 const last=Pt.at(-1),count=Pt.length
 le("opponent").textContent=window.lcText("Повтор")+" · "+count+" / "+movie.notation.length
 le("message").textContent=last?(Math.ceil(count/2)+(count%2?". ":"… ")+last.san):window.lcText("Повтор партии")
 le("hint").textContent=last?Mh[last.piece]+" · "+last.from+(last.captured?" × ":" → ")+last.to:window.lcText("Живые шахматы")
}
function endFilm(natural=false){
 if(!movie)return
 if(Kt&&!orbital){
  // Let temporary combat groups and promotion scenes release their own resources.
  for(let i=0;i<120&&Kt;i++)if(Kt(.16))Kt=null
 }
 if(Xn)$1()
 Kt=null;Nh=false
 ht=movie.final;Pt=movie.notation;Ns=movie.resigned
 window.lcMovie=movie=null
 document.body.classList.remove("watching");le("screening").hidden=true
 kt.enabled=true
 if(!natural){
  Rd()
  if(!orbital&&!classic&&ht.isCheckmate()){
   const king=[...Nt.values()].find(a=>a.key===ht.turn()+"king")
   Pi=k1(king);Pi.done=true;Pi.step(4)
  }
 }
 ss();Pd();le("watch").focus()
}
function filmTick(dt){
 if(movie.pause)return 0
 const d=dt*Number(le("paceFilm").value)
 if(Kt)movie.clock+=d
 else if(!Pi||Pi.done){
  movie.wait-=d
  if(movie.wait<=0){
   if(Pt.length===movie.notation.length){endFilm(true);return 0}
   const lan=movie.notation[Pt.length].lan
   movie.clock=0;movie.wait=Pt.length+1===movie.notation.length?1.18:classic?.48:.29
   Sd(lan)
  }
 }
 return d
}
// OrbitControls owns Cn. The replay camera uses its live orientation and distance,
// so a touch gesture never fights a scripted rotation or changes the game state.
const replayView=new Ut(),target24=new I(),eye24=new I()
function filmLens(){
 if(orbital||!movie)return Cn
 if(Xn){movie.magnification=0;return Cn}
 const last=Pt.at(-1)
 if(!last||!movie.zoom)return Cn
 let strength=0
 if(Pi&&!Pi.done){
  target24.copy(Pi.king.node.position).setY(.42)
  strength=Tr(Pi.t*4)*Tr((1-Pi.t)*4)
 }else if(Kt&&last.captured&&(classic||Nh)){
  strength=Tr(movie.clock/.46)
  target24.copy(Da(last.to)).setY(classic?.49:.57)
  const dir=eye24.copy(Da(last.from)).sub(Da(last.to))
  target24.addScaledVector(dir,Math.min(.16,.42/Math.max(.01,dir.length())))
 }
 const prev=movie.magnification||0
 const f=movie.magnification=movie.pause?prev:Math.max(strength,prev-movie.delta*2.85)
 if(f<.001)return Cn
 const view=replayView.copy(Cn),range=eye24.copy(Cn.position).sub(kt.target).length()
 // The dolly stops well before the nearby rank. Optical zoom supplies the rest.
 const gain=1+(classic?1.06:1.55)*f
 const distance=Math.max(Math.min(range,13),range/(1+.38*f))
 view.position.copy(kt.target).lerp(target24,f).addScaledVector(eye24,distance/range)
 view.zoom=Math.min(3.35*range/23.5,gain*distance/range)
 view.view.offsetY*=1-f
 view.updateProjectionMatrix();view.updateMatrixWorld()
 return view
}
function drawReplayPause(){
 if(orbital){fleetBoard.draw(0);return}
 if(classic){palace.draw(filmLens());return}
 if(!movie.redraw)return
 movie.redraw=false
 if(Xn){Xn.step(0,Ni.clientWidth/Ni.clientHeight);Li.render(Xn.scene,Xn.camera)}
 else{const view=filmLens();Qo(view,0);Li.render(pn,view)}
}
function mountFilm(){
 le("watch").onclick=le("watch2").onclick=playFilm
 le("pauseFilm").onclick=()=>{if(movie){
  movie.pause=!movie.pause;movie.redraw=true
  le("pauseFilm").textContent=window.lcText(movie.pause?"Продолжить":"Пауза")
 }}
 le("endFilm").onclick=()=>endFilm()
 le("zoomFilm").onclick=()=>{if(movie){
  movie.zoom=!movie.zoom;movie.redraw=true;le("zoomFilm").setAttribute("aria-pressed",String(movie.zoom))
  fleetBoard?.refresh()
 }}
 window.addEventListener("lc-language",()=>{
  if(Us){ss();if(!le("shade").hidden&&!le("settings").hidden)le("heading").textContent=window.lcText("Настройки")}
 })
}

function Sd(s,verified=false){if(Kt||!s||ui())return;
if(net24&&!movie&&!verified){
 if(rs())return
 Ii?.cancel();en="";jn=[];ss()
 net24.send("move",typeof s==="string"?s:s.lan||s.from+s.to+(s.promotion||""))
 return
}
let e=ht.move(s);Pt.push(e),en="",jn=[],Ds(),Kt=orbital?fleetBoard.move(e):classic?palaceMove(e):J1(e),ss()}var i0=new URLSearchParams(globalThis.location?.search).has("fps"),wr=[],Th,Ar;function Q1(s){if(i0&&Ar&&!document.hidden&&(Th&&wr.push(s-Th),Th=s,wr.length>300&&wr.shift(),wr.length&&Math.floor(s/300)!==Ar.tick)){Ar.tick=Math.floor(s/300);let t=[...wr].sort((n,i)=>n-i);Ar.textContent=(1e3*wr.length/wr.reduce((n,i)=>n+i)).toFixed(1)+" FPS   \xB7   P95 "+t[Math.floor(.95*t.length)].toFixed(1)+window.lcText(" мс   \xB7   ")+(Li.info?.render.calls||0)+window.lcText(" выз.   \xB7   ")+hi.width+" \xD7 "+hi.height}let e=Sh?Math.min((s-Sh)/1e3,Zg==="WebGL 2"?.1:.34):0;if(Sh=s,!document.hidden){if(net24)netTick();if(movie){e=filmTick(e);if(movie){movie.delta=e;if(movie.pause){drawReplayPause();return}}}if(orbital||classic){if(Kt&&Kt(e)){Kt=null;ss();ui()?Pd():tc()}if(orbital)fleetBoard.draw(e);else palace.draw(filmLens());return}if(Pi&&!Pi.done&&Pi.step(e),Di&&!Xn&&(Ih-=e),Di&&!Xn){for(let[t,n]of Nt)if(n!==Pi?.king){if(Kt){let i=Pt.at(-1);if(t===i.to||t===i.from||Nh&&i.flags.includes("e")&&t===i.to[0]+i.from[1]||i.san.startsWith("O-O")&&n.key.endsWith("rook"))continue}n.idle.update(e)}}if(Kt&&Kt(e)){if(Kt=null,ht.isCheck())for(let[t,n]of Nt)n.key===ht.turn()+"king"?ht.isCheckmate()?Pi=k1(n):n.idle.react("shock"):n.key[0]!==ht.turn()&&(ht.isCheckmate()?n.idle.react(n.x%2?"salute":"laugh"):t===Pt.at(-1)?.to&&n.idle.react("hello"));ss(),ui()?Pi||Pd():tc()}if(Xn){Li.render(Xn.scene,Xn.camera);return}const view=filmLens();B1(),Qo(view,Di?e:0),Li.render(pn,view)}}var s0="living.match.1",Er,r0;function Ds(){if(movie||net24)return;if(!globalThis.window?.touring)try{localStorage.setItem(s0,JSON.stringify({land:Er,mode:on,level:Cr,ended:!!ui(),moves:Pt.map(s=>s.lan),resigned:Ns,quality:le("quality").value,playing:Di})),Ph=!0}catch{Ph=!1}}function eS(){try{let s=JSON.parse(localStorage.getItem(s0));if(!s||!["w","b","both"].includes(s.mode)||![0,1,2].includes(s.level))return;let e=new ns,t=s.moves.map(n=>e.move(n));ht=e,Pt=t,on=s.mode,Cr=s.level,["w","b"].includes(s.resigned)&&(Ns=s.resigned)}catch{Ph=!1}}function rs(){if(net24&&(net24.busy||net24.offline||net24.dead||net24.state.moves.length!==Pt.length||net24.state.result))return true;return on!=="both"&&ht.turn()!==on}function ui(){let s=Ns||ht.turn();if(Ns||ht.isCheckmate())return{name:s==="w"?window.lcText("Чёрные победили"):window.lcText("Белые победили"),reason:Ns?window.lcText("Партия завершена сдачей."):window.lcText("Мат."),score:s==="w"?"0-1":"1-0"};let e=ht.isStalemate()?window.lcText("Пат"):ht.isInsufficientMaterial()?window.lcText("Недостаточно материала"):ht.isThreefoldRepetition()?window.lcText("Троекратное повторение позиции"):ht.isDrawByFiftyMoves()?window.lcText("Правило 50 ходов"):"";return e?{name:window.lcText("Ничья"),reason:e,score:"1/2-1/2"}:null}var is,Eh=0,wd,Uh;function Rr(){Eh++,is?.terminate(),is=null,clearTimeout(wd),clearTimeout(Uh),Uh=null}function tc(){if(net24||movie||!Us||Kt||!rs()||ui())return;Rr();let s={id:Eh,history:Pt.map(i=>i.lan),level:Cr},e=performance.now(),t=!1;function n(i){if(s.id!==Eh||t)return;t=!0,clearTimeout(wd),is?.terminate(),is=null;let r=ht.moves({verbose:!0}),a=r.find(o=>o.lan===i);if(!a)try{let o=Gg({...s,limit:95});a=r.find(c=>c.lan===o)}catch{}Uh=setTimeout(()=>{s.id===Eh&&rs()&&!ui()&&Sd(a||r[0])},Math.max(0,480-(performance.now()-e)))}try{is=new Worker("./engine.js?v=26"),is.onerror=i=>{i.preventDefault(),n()},is.onmessage=i=>{i.data.id===s.id&&n(i.data.move)},wd=setTimeout(()=>n(),5e3),is.postMessage(s)}catch{setTimeout(()=>n(),50)}}function ss(){let s=ht.turn(),e=Pt.at(-1),t=ui(),n=rs(),i=[window.lcText("легко"),window.lcText("средне"),window.lcText("сложно")][Cr];le("opponent").textContent=on==="both"?window.lcText("Вдвоём за доской"):window.lcText("Компьютер \xB7 ")+i,le("rivalDot").style.setProperty("--dot",on==="both"?"var(--gold)":xd(Kg(on))),document.body.style.setProperty("--tone",t?"var(--gold)":xd(Kt?e.color:s));let r=on==="both"?s==="w"?window.lcText("Ход белых"):window.lcText("Ход чёрных"):n?window.lcText("Компьютер думает\u2026"):s==="w"?window.lcText("Твой ход \xB7 белые"):window.lcText("Твой ход \xB7 чёрные");ht.isCheck()&&(r=window.lcText("Шах! ")+r);let a=e?(e.color==="w"?window.lcText("Белые"):window.lcText("Чёрные"))+" \xB7 "+e.from+" "+(e.captured?"\xD7":"\u2192")+" "+e.to+(e.promotion?" \xB7 "+Mh[e.promotion]:""):window.lcText("Перетащи фигуру или выбери её нажатием");en&&(r=Mh[ht.get(en).type]+" \xB7 "+en,a=jn.length?window.lcText("Выбери подсвеченную клетку"):window.lcText("Нет доступных ходов")),Nh?r=Mh[e.piece]+window.lcText(" \xB7 взятие ")+(e.flags.includes("e")?window.lcText("на проходе"):window.lcText("на ")+e.to):Kt?r=e.color==="w"?window.lcText("Белые ходят"):window.lcText("Чёрные ходят"):t&&(r=t.name,a=t.reason+" \xB7 "+t.score),le("message").textContent=r,le("hint").textContent=a,le("undo").disabled=!!Kt||!Pt.length||on==="b"&&Pt.length===1,le("new").disabled=!!Kt,le("options").disabled=!!Kt,le("log").disabled=!!Kt,le("resign").disabled=!!t||!Pt.length||n,le("anim").textContent=window.lcText("Движения в ожидании ")+(Di?"\u2713":window.lcText("выкл.")),le("storage").textContent=Ph?window.lcText("Партия сохраняется в этом браузере."):window.lcText("Сохранение недоступно. Не закрывай вкладку."),W1();if(movie)filmInfo();else netLabel()}function tS(){if(Ii?.cancel(),!(Kt||le("undo").disabled)){Rr(),Ns="";do ht.undo(),Pt.pop();while(Pt.length&&rs());en="",jn=[],Rd(),Ds(),ss(),tc()}}function Ah(){le("shade").hidden=!0,kt.enabled=!0,Us&&rs()&&!Kt&&!ui()&&!is&&!Uh&&tc()}function Na(s,e){Ii?.cancel(),rs()&&Rr();for(let t of document.querySelectorAll("article section"))t.hidden=t.id!==s;le("heading").textContent=e,le("shade").hidden=!1,kt.enabled=!1,le("heading").parentElement.scrollTop=0}function Pd(){if(movie)return;le("watch").hidden=!Pt.length;let s=ui();le("reason").textContent=s.reason+" \xB7 "+s.score,Na("finish",s.name)}function nS(){le("watch2").hidden=!ui()||!Pt.length;let s=le("rows");s.replaceChildren();for(let e=0;e<Pt.length;e+=2){let t=document.createElement("div");t.innerHTML="<span>"+(e/2+1)+".</span><b>"+Pt[e].san+"</b><b>"+(Pt[e+1]?.san||"")+"</b>",s.append(t)}Pt.length||(s.textContent=window.lcText("Пока нет ходов")),le("copy").disabled=!Pt.length,le("copy").textContent=window.lcText("Скопировать PGN"),le("notation").hidden=!0,Na("history",window.lcText("Ходы партии")),s.scrollTop=s.scrollHeight}async function iS(){let s=new ns;for(let t of Pt)s.move(t);s.setHeader("Event",window.lcText("Живые шахматы"));for(let[t,n]of[["w","White"],["b","Black"]])s.setHeader(n,net24||on==="both"?n:t===on?window.lcText("Игрок"):window.lcText("Компьютер"));s.setHeader("Result",ui()?.score||"*");let e=s.pgn();try{await navigator.clipboard.writeText(e),le("copy").textContent=window.lcText("Скопировано")}catch{le("notation").hidden=!1,le("notation").value=e,le("notation").select()}}function a0(s){wh=s;for(let e of document.querySelectorAll("[data-side]"))e.setAttribute("aria-pressed",e.dataset.side===wh);le("levelLabel").hidden=wh==="both"}function sS(){rs()&&Rr(),le("side").querySelector("[data-side=both]").style.display="inline-flex",le("side").hidden=!1,le("sideTitle").hidden=!1,a0(on),le("level").selectedIndex=Cr,le("replace").hidden=!Pt.length,Na("setup",window.lcText("Новая партия"))}function rS(){let s;Er=Qo.initial,le("parkHint").hidden=!0;let e=!window.touring&&window.pref.plain,t=le("where"),n=le("land");function i(c,l=e){le("parkSetting").hidden=t.parentElement.hidden=l,le("plain").setAttribute("aria-checked",String(l)),n.value=t.value=c,le("parkName").textContent=t.selectedOptions[0].text}i(Er);function r(c){clearTimeout(s),le("scenicName").textContent=c,le("scenicName").hidden=!1,s=setTimeout(()=>le("scenicName").hidden=!0,2e3)}let a=0;async function o(c,l=!0,h=e){let u=++a;i(c,h);try{if((!classic&&!orbital&&!await Qo.set(c,h))||u!==a)return;Er=c,window.touring?history.replaceState(null,"","?land="+c):(e!==h&&(e=window.pref.plain=h,window.savePref(),orbital&&fleetBoard.decor(!h)),Ds(),l&&r(le("parkName").textContent))}catch{u===a&&(i(Er),r(window.lcText("Не удалось загрузить пейзаж")))}}le("plain").onclick=async()=>{le("plain").disabled=!0;try{await o(Er,!1,!e)}finally{le("plain").disabled=!1}},r0=o,n.onchange=t.onchange=c=>o(c.target.value);for(let[c,l]of[["prevPark",-1],["nextPark",1]])le(c).onclick=()=>o(t.options[(t.selectedIndex+l+t.length)%t.length].value);window.touring&&(document.body.classList.add("touring"),le("tour").hidden=!1,le("toMenu").onclick=()=>location.replace("./"),le("new").textContent=window.lcText("Играть"),le("new").setAttribute("aria-label",window.lcText("Играть")),le("new").onclick=()=>location.replace("./"),le("match").querySelector("h1").textContent=window.lcText("Пейзажи"))}function aS(){mountFilm();settings22();le("resign").hidden=!1,le("toMenu").onclick=()=>{Rr(),location.reload()},le("skip").onclick=()=>{Dh=!0},window.touring||j1(),rS(),le("flip").onclick=()=>$o(Kg(Ch)),le("top").onclick=()=>$o(yd==="top"?Ch:"top"),le("home").onclick=()=>$o(on==="b"?"b":"w"),le("undo").onclick=tS,le("log").onclick=nS,le("copy").onclick=iS,le("options").onclick=()=>Na("settings",window.lcText("Настройки")),le("quality").onchange=()=>{window.pref.graphics=le("quality").value,window.pref.v21Manual=true,window.savePref(),vd(),Ds(),ss()},le("anim").onclick=()=>{Di=!Di,window.pref.playing=Di,window.savePref(),Ds(),ss()},le("resign").onclick=()=>Na("surrender",window.lcText("Сдаться?")),le("confirm").onclick=()=>{Kt||rs()||ui()||(Rr(),Ns=ht.turn(),en="",jn=[],Ds(),ss(),Pd())},le("cancel").onclick=le("inspect").onclick=le("close").onclick=Ah,le("shade").onclick=s=>{s.target===le("shade")&&Ah()},document.addEventListener("keydown",s=>{s.key==="Escape"&&(movie?endFilm():Xn?Dh=!0:le("shade").hidden||Ah())}),le("new").onclick=le("again").onclick=sS;for(let s of document.querySelectorAll("[data-side]"))s.onclick=()=>a0(s.dataset.side);le("start").onclick=()=>{r0(Id(Er),!1),Rr(),Kt=null,on=wh,Cr=le("level").selectedIndex,ht=new ns,Pt=[],en="",jn=[],Ns="",le("shade").hidden=!0,kt.enabled=!0,Rd(),$o(on==="b"?"b":"w"),Ds(),ss(),tc()}}function o0(s){Ii?.cancel(),window.stopGallery?.(),Li?.setAnimationLoop(null),le("load").hidden=!1,le("meter").hidden=!0,le("label").textContent=(s.message||String(s))+" [v25.1 · "+(vp21.lite?"lite":"full")+" · "+vp21.stage+"]",le("retry").hidden=!1}async function oS(){await document.fonts.load("700 16px Manrope","АБВABC123").catch(()=>{});vp21.stageAt("webgl");let s=hi.getContext("webgl2",{alpha:!1,antialias:!vp21.lite});Zg=s?"WebGL 2":window.lcText("CPU \xB7 без WebGL"),Li=s?new th({canvas:hi,context:s,antialias:!vp21.lite}):Sg(hi),Ni.prepend(hi),hi.addEventListener("webglcontextlost",n=>{vp21.stageAt("context-lost");n.preventDefault(),o0(Error(window.lcText("Прервано соединение с графическим процессором. Обновите страницу для продолжения игры.")))}),pn.background=vg(),pn.add(new rr(16776175,15652548,1.54));for(let[n,i,r,a,o]of[[16768704,2.13,-3.6,6,3.8],[12972031,2.05,3,3,-4],[16758117,.95,-4,1,-4]]){let c=new qi(n,i);c.position.set(r,a,o),pn.add(c)}Ef(pn),$g=Tg(pn,!0);vp21.stageAt("land");let e=classic||orbital?Promise.resolve({initial:window.chosen.land}):Ng(pn,jg,!!s,window.chosen.land,!window.touring&&window.pref.plain);if(vp21.lite)await e;vp21.stageAt("pieces");kt=new lh(Cn,hi),kt.minDistance=7,kt.maxDistance=36,kt.maxPolarAngle=1.28,kt.minPolarAngle=1e-5,kt.enablePan=!1,kt.zoomToCursor=!1,kt.addEventListener("change",Ed),document.addEventListener("visibilitychange",()=>{Sh=0}),new ResizeObserver(vd).observe(Ni);let t=window.chosen;if(net24){
 on=net24.state.side;Cr=1;Pt=net24.state.moves.map(n=>ht.move(n));Ns=["w","b"].includes(net24.state.result)?net24.state.result:""
}else{t.resume?eS():(on=t.mode,Cr=t.level)}Di=window.pref.playing,vd(),$o(on==="b"?"b":"w"),[Qo]=await Promise.all([e,orbital?prepareSpace(le("label")):classic?null:G1()]),nordicLoaded=!classic&&!orbital,classic&&(palace=makePalace()),activate(),Rd(),aS(),ss(),window.touring&&(Cn.position.sub(kt.target).multiplyScalar(1.16).add(kt.target),kt.update()),le("meter").value=13,le("label").textContent=window.lcText("Подготовка освещения\u2026 93%"),vp21.stageAt("shaders"),orbital||await Li.compileAsync(classic?palace.scene:pn,Cn),repaint(),Us=!0,vp21.stageAt("ready"),window.touring||Ds(),le("meter").value=14,le("load").hidden=!0,window.stopGallery?.(),i0&&(Ar=document.createElement("output"),Ar.style.cssText="position:fixed;left:50%;top:13%;transform:translateX(-50%);white-space:nowrap;pointer-events:none;color:#fff4d0;background:#101823c7;border-radius:18px;padding:6px 12px;font:11px Manrope,sans-serif;z-index:12",document.body.append(Ar),document.addEventListener("visibilitychange",()=>Th=null)),Li.setAnimationLoop(Q1),net24?netStart():t.resume&&ui()?playFilm():tc()}oS().catch(o0);})();
