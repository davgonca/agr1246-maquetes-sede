(()=>{var Hn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vu=0,fl=1,Mu=2;var wo=1,vA=2,mr=3,qi=0,jt=1,sn=2,bs=0,gr=1,ji=2,pl=3,ml=4,wu=5;var xs=100,_u=101,bu=102,xu=103,Cu=104,yu=200,Eu=201,Su=202,Du=203,gl=204,vl=205,Tu=206,Pu=207,Ru=208,Iu=209,Bu=210,Uu=211,Lu=212,Nu=213,zu=214,Ua=0,La=1,Na=2,qs=3,za=4,Fa=5,Qa=6,Oa=7,Ml=0,Fu=1,Qu=2,di=0,wl=1,_l=2,bl=3,_o=4,xl=5,Cl=6,yl=7;var El=300,Ii=301,$i=302,bo=303,xo=304,js=1e3,oi=1001,ka=1002,Vt=1003,MA=1004;var Sl=1005;var En=1006,Ou=1007;var Cs=1008;var Tn=1009,Dl=1010,Tl=1011,vr=1012,wA=1013,ei=1014,Dn=1015,ti=1016,_A=1017,bA=1018,ys=1020,Pl=35902,Rl=35899,Il=1021,Bl=1022,ni=1023,ci=1026,fi=1027,xA=1028,CA=1029,es=1030,yA=1031;var EA=1033,Co=33776,yo=33777,Eo=33778,So=33779,SA=35840,DA=35841,TA=35842,PA=35843,RA=36196,IA=37492,BA=37496,UA=37488,LA=37489,Do=37490,NA=37491,zA=37808,FA=37809,QA=37810,OA=37811,kA=37812,HA=37813,GA=37814,VA=37815,WA=37816,YA=37817,JA=37818,KA=37819,XA=37820,ZA=37821,qA=36492,jA=36494,$A=36495,ec=36283,tc=36284,To=36285,nc=36286;var kr=2300,Ha=2301,Ra=2302,tl=2303,nl=2400,il=2401,sl=2402;var ku=3200;var ic=0,Hu=1,Bi="",Xt="srgb",Hr="srgb-linear",Gr="linear",Pt="srgb";var Ia=7680;var Gu=519,Vu=512,Wu=513,Yu=514,Ul=515,Ju=516,Ku=517,Ll=518,Nl=519,zl=35044;var Fl="300 es",On=2e3,$s=2001;function Ff(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Qf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qf.Float16Array=Float16Array);function Of(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xu(){let i=er("canvas");return i.style.display="block",i}var Sh={},tr=null;function Vr(...i){let e="THREE."+i.shift();tr?tr("log",e,...i):console.log(e,...i)}function Zu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ot(...i){i=Zu(i);let e="THREE."+i.shift();if(tr)tr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=Zu(i);let e="THREE."+i.shift();if(tr)tr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ai(...i){let e=i.join(" ");e in Sh||(Sh[e]=!0,ot(...i))}function qu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ju={[Ua]:Ua,[Na]:Qa,[za]:za,[qs]:Fa,[La]:La,[Qa]:Na,[Oa]:Oa,[Fa]:qs},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dh=1234567,Xs=Math.PI/180,nr=180/Math.PI;function Ui(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function Ql(i,e){return(i%e+e)%e}function kf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Hf(i,e,t){return i!==e?(t-i)/(e-i):0}function Fr(i,e,t){return(1-t)*i+t*e}function Gf(i,e,t,n){return Fr(i,e,1-Math.exp(-t*n))}function Vf(i,e=1){return e-Math.abs(Ql(i,e*2)-e)}function Wf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Yf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Jf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Kf(i,e){return i+Math.random()*(e-i)}function Xf(i){return i*(.5-Math.random())}function Zf(i){i!==void 0&&(Dh=i);let e=Dh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qf(i){return i*Xs}function jf(i){return i*nr}function $f(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ep(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Po(i){return Math.pow(2,Math.floor(Math.log2(i)))}function tp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),A=o(t/2),c=r((e+n)/2),l=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),f=o((n-e)/2);switch(s){case"XYX":i.set(a*l,A*u,A*d,a*c);break;case"YZY":i.set(A*d,a*l,A*u,a*c);break;case"ZXZ":i.set(A*u,A*d,a*l,a*c);break;case"XZX":i.set(a*l,A*f,A*p,a*c);break;case"YXY":i.set(A*p,a*l,A*f,a*c);break;case"ZYZ":i.set(A*f,A*p,a*l,a*c);break;default:ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ol(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function kl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Mr={DEG2RAD:Xs,RAD2DEG:nr,generateUUID:Ui,clamp:ft,euclideanModulo:Ql,mapLinear:kf,inverseLerp:Hf,lerp:Fr,damp:Gf,pingpong:Vf,smoothstep:Wf,smootherstep:Yf,randInt:Jf,randFloat:Kf,randFloatSpread:Xf,seededRandom:Zf,degToRad:qf,radToDeg:jf,isPowerOfTwo:$f,ceilPowerOfTwo:ep,floorPowerOfTwo:Po,setQuaternionFromProperEuler:tp,normalize:kl,denormalize:Ol},Jl=class Jl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jl.prototype.isVector2=!0;var xe=Jl,Wt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let A=n[s+0],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],f=r[o+2],_=r[o+3];if(u!==_||A!==d||c!==p||l!==f){let m=A*d+c*p+l*f+u*_;m<0&&(d=-d,p=-p,f=-f,_=-_,m=-m);let v=1-a;if(m<.9995){let M=Math.acos(m),T=Math.sin(M);v=Math.sin(v*M)/T,a=Math.sin(a*M)/T,A=A*v+d*a,c=c*v+p*a,l=l*v+f*a,u=u*v+_*a}else{A=A*v+d*a,c=c*v+p*a,l=l*v+f*a,u=u*v+_*a;let M=1/Math.sqrt(A*A+c*c+l*l+u*u);A*=M,c*=M,l*=M,u*=M}}e[t]=A,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],A=n[s+1],c=n[s+2],l=n[s+3],u=r[o],d=r[o+1],p=r[o+2],f=r[o+3];return e[t]=a*f+l*u+A*p-c*d,e[t+1]=A*f+l*d+c*u-a*p,e[t+2]=c*f+l*p+a*d-A*u,e[t+3]=l*f-a*u-A*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,A=Math.sin,c=a(n/2),l=a(s/2),u=a(r/2),d=A(n/2),p=A(s/2),f=A(r/2);switch(o){case"XYZ":this._x=d*l*u+c*p*f,this._y=c*p*u-d*l*f,this._z=c*l*f+d*p*u,this._w=c*l*u-d*p*f;break;case"YXZ":this._x=d*l*u+c*p*f,this._y=c*p*u-d*l*f,this._z=c*l*f-d*p*u,this._w=c*l*u+d*p*f;break;case"ZXY":this._x=d*l*u-c*p*f,this._y=c*p*u+d*l*f,this._z=c*l*f+d*p*u,this._w=c*l*u-d*p*f;break;case"ZYX":this._x=d*l*u-c*p*f,this._y=c*p*u+d*l*f,this._z=c*l*f-d*p*u,this._w=c*l*u+d*p*f;break;case"YZX":this._x=d*l*u+c*p*f,this._y=c*p*u+d*l*f,this._z=c*l*f-d*p*u,this._w=c*l*u-d*p*f;break;case"XZY":this._x=d*l*u-c*p*f,this._y=c*p*u-d*l*f,this._z=c*l*f+d*p*u,this._w=c*l*u+d*p*f;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],A=t[9],c=t[2],l=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(l-A)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(l-A)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(A+l)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(A+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,A=t._y,c=t._z,l=t._w;return this._x=n*l+o*a+s*c-r*A,this._y=s*l+o*A+r*a-n*c,this._z=r*l+o*c+n*A-s*a,this._w=o*l-n*a-s*A-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let A=1-t;if(a<.9995){let c=Math.acos(a),l=Math.sin(c);A=Math.sin(A*c)/l,t=Math.sin(t*c)/l,this._x=this._x*A+n*t,this._y=this._y*A+s*t,this._z=this._z*A+r*t,this._w=this._w*A+o*t,this._onChangeCallback()}else this._x=this._x*A+n*t,this._y=this._y*A+s*t,this._z=this._z*A+r*t,this._w=this._w*A+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kl=class Kl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Th.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,A=e.w,c=2*(o*s-a*n),l=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+A*c+o*u-a*l,this.y=n+A*l+a*c-r*u,this.z=s+A*u+r*l-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,A=t.z;return this.x=s*A-r*a,this.y=r*o-n*A,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sc.copy(this).projectOnVector(e),this.sub(Sc)}reflect(e){return this.sub(Sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kl.prototype.isVector3=!0;var U=Kl,Sc=new U,Th=new Wt,Xl=class Xl{constructor(e,t,n,s,r,o,a,A,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,A,c)}set(e,t,n,s,r,o,a,A,c){let l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=A,l[6]=n,l[7]=o,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],A=n[6],c=n[1],l=n[4],u=n[7],d=n[2],p=n[5],f=n[8],_=s[0],m=s[3],v=s[6],M=s[1],T=s[4],C=s[7],P=s[2],D=s[5],g=s[8];return r[0]=o*_+a*M+A*P,r[3]=o*m+a*T+A*D,r[6]=o*v+a*C+A*g,r[1]=c*_+l*M+u*P,r[4]=c*m+l*T+u*D,r[7]=c*v+l*C+u*g,r[2]=d*_+p*M+f*P,r[5]=d*m+p*T+f*D,r[8]=d*v+p*C+f*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],A=e[6],c=e[7],l=e[8];return t*o*l-t*a*c-n*r*l+n*a*A+s*r*c-s*o*A}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],A=e[6],c=e[7],l=e[8],u=l*o-a*c,d=a*A-l*r,p=c*r-o*A,f=t*u+n*d+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return e[0]=u*_,e[1]=(s*c-l*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(l*t-s*A)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(n*A-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let A=Math.cos(r),c=Math.sin(r);return this.set(n*A,n*c,-n*(A*o+c*a)+o+e,-s*c,s*A,-s*(-c*o+A*a)+a+t,0,0,1),this}scale(e,t){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dc.makeScale(e,t)),this}rotate(e){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dc.makeRotation(-e)),this}translate(e,t){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Xl.prototype.isMatrix3=!0;var ut=Xl,Dc=new ut,Ph=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rh=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function np(){let i={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pt&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hr]:{primaries:e,whitePoint:n,transfer:Gr,toXYZ:Ph,fromXYZ:Rh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:Ph,fromXYZ:Rh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}var wt=np();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ps,Ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ps===void 0&&(Ps=er("canvas")),Ps.width=e.width,Ps.height=e.height;let s=Ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yi(t[n]/255)*255):t[n]=yi(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ip=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Tc(s[o].image)):r.push(Tc(s[o]))}else r=Tc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}var sp=0,Pc=new U,wn=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=oi,s=oi,r=En,o=Cs,a=ni,A=Tn,c=i.DEFAULT_ANISOTROPY,l=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Ui(),this.name="",this.source=new ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=A,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pc).x}get height(){return this.source.getSize(Pc).y}get depth(){return this.source.getSize(Pc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==El)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case js:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case js:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=El;wn.DEFAULT_ANISOTROPY=1;var Zl=class Zl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ft(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,A=e.elements,c=A[0],l=A[4],u=A[8],d=A[1],p=A[5],f=A[9],_=A[2],m=A[6],v=A[10];if(Math.abs(l-d)<.01&&Math.abs(u-_)<.01&&Math.abs(f-m)<.01){if(Math.abs(l+d)<.1&&Math.abs(u+_)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,C=(p+1)/2,P=(v+1)/2,D=(l+d)/4,g=(u+_)/4,S=(f+m)/4;return T>C&&T>P?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=D/n,r=g/n):C>P?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=D/s,r=S/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=g/r,s=S/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-f)*(m-f)+(u-_)*(u-_)+(d-l)*(d-l));return Math.abs(M)<.001&&(M=1),this.x=(m-f)/M,this.y=(u-_)/M,this.z=(d-l)/M,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zl.prototype.isVector4=!0;var Ut=Zl,Va=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],A=a.images?a.images[0]:a.image;A.width=e,A.height=t,A.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=A.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends Va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wr=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gA=class gA{constructor(e,t,n,s,r,o,a,A,c,l,u,d,p,f,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,A,c,l,u,d,p,f,_,m)}set(e,t,n,s,r,o,a,A,c,l,u,d,p,f,_,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=r,v[5]=o,v[9]=a,v[13]=A,v[2]=c,v[6]=l,v[10]=u,v[14]=d,v[3]=p,v[7]=f,v[11]=_,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gA().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Rs.setFromMatrixColumn(e,0).length(),r=1/Rs.setFromMatrixColumn(e,1).length(),o=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),A=Math.cos(s),c=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*l,p=o*u,f=a*l,_=a*u;t[0]=A*l,t[4]=-A*u,t[8]=c,t[1]=p+f*c,t[5]=d-_*c,t[9]=-a*A,t[2]=_-d*c,t[6]=f+p*c,t[10]=o*A}else if(e.order==="YXZ"){let d=A*l,p=A*u,f=c*l,_=c*u;t[0]=d+_*a,t[4]=f*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*l,t[9]=-a,t[2]=p*a-f,t[6]=_+d*a,t[10]=o*A}else if(e.order==="ZXY"){let d=A*l,p=A*u,f=c*l,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=f+p*a,t[1]=p+f*a,t[5]=o*l,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*A}else if(e.order==="ZYX"){let d=o*l,p=o*u,f=a*l,_=a*u;t[0]=A*l,t[4]=f*c-p,t[8]=d*c+_,t[1]=A*u,t[5]=_*c+d,t[9]=p*c-f,t[2]=-c,t[6]=a*A,t[10]=o*A}else if(e.order==="YZX"){let d=o*A,p=o*c,f=a*A,_=a*c;t[0]=A*l,t[4]=_-d*u,t[8]=f*u+p,t[1]=u,t[5]=o*l,t[9]=-a*l,t[2]=-c*l,t[6]=p*u+f,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*A,p=o*c,f=a*A,_=a*c;t[0]=A*l,t[4]=-u,t[8]=c*l,t[1]=d*u+_,t[5]=o*l,t[9]=p*u-f,t[2]=f*u-p,t[6]=a*l,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rp,e,op)}lookAt(e,t,n){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Qi.crossVectors(n,In),Qi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Qi.crossVectors(n,In)),Qi.normalize(),Jo.crossVectors(In,Qi),s[0]=Qi.x,s[4]=Jo.x,s[8]=In.x,s[1]=Qi.y,s[5]=Jo.y,s[9]=In.y,s[2]=Qi.z,s[6]=Jo.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],A=n[8],c=n[12],l=n[1],u=n[5],d=n[9],p=n[13],f=n[2],_=n[6],m=n[10],v=n[14],M=n[3],T=n[7],C=n[11],P=n[15],D=s[0],g=s[4],S=s[8],k=s[12],I=s[1],H=s[5],K=s[9],G=s[13],X=s[2],q=s[6],Ae=s[10],W=s[14],fe=s[3],$=s[7],de=s[11],Ee=s[15];return r[0]=o*D+a*I+A*X+c*fe,r[4]=o*g+a*H+A*q+c*$,r[8]=o*S+a*K+A*Ae+c*de,r[12]=o*k+a*G+A*W+c*Ee,r[1]=l*D+u*I+d*X+p*fe,r[5]=l*g+u*H+d*q+p*$,r[9]=l*S+u*K+d*Ae+p*de,r[13]=l*k+u*G+d*W+p*Ee,r[2]=f*D+_*I+m*X+v*fe,r[6]=f*g+_*H+m*q+v*$,r[10]=f*S+_*K+m*Ae+v*de,r[14]=f*k+_*G+m*W+v*Ee,r[3]=M*D+T*I+C*X+P*fe,r[7]=M*g+T*H+C*q+P*$,r[11]=M*S+T*K+C*Ae+P*de,r[15]=M*k+T*G+C*W+P*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],A=e[9],c=e[13],l=e[2],u=e[6],d=e[10],p=e[14],f=e[3],_=e[7],m=e[11],v=e[15],M=A*p-c*d,T=a*p-c*u,C=a*d-A*u,P=o*p-c*l,D=o*d-A*l,g=o*u-a*l;return t*(_*M-m*T+v*C)-n*(f*M-m*P+v*D)+s*(f*T-_*P+v*g)-r*(f*C-_*D+m*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],A=e[2],c=e[6],l=e[10];return t*(o*l-a*c)-n*(r*l-a*A)+s*(r*c-o*A)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],A=e[6],c=e[7],l=e[8],u=e[9],d=e[10],p=e[11],f=e[12],_=e[13],m=e[14],v=e[15],M=t*a-n*o,T=t*A-s*o,C=t*c-r*o,P=n*A-s*a,D=n*c-r*a,g=s*c-r*A,S=l*_-u*f,k=l*m-d*f,I=l*v-p*f,H=u*m-d*_,K=u*v-p*_,G=d*v-p*m,X=M*G-T*K+C*H+P*I-D*k+g*S;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/X;return e[0]=(a*G-A*K+c*H)*q,e[1]=(s*K-n*G-r*H)*q,e[2]=(_*g-m*D+v*P)*q,e[3]=(d*D-u*g-p*P)*q,e[4]=(A*I-o*G-c*k)*q,e[5]=(t*G-s*I+r*k)*q,e[6]=(m*C-f*g-v*T)*q,e[7]=(l*g-d*C+p*T)*q,e[8]=(o*K-a*I+c*S)*q,e[9]=(n*I-t*K-r*S)*q,e[10]=(f*D-_*C+v*M)*q,e[11]=(u*C-l*D-p*M)*q,e[12]=(a*k-o*H-A*S)*q,e[13]=(t*H-n*k+s*S)*q,e[14]=(_*T-f*P-m*M)*q,e[15]=(l*P-u*T+d*M)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,A=e.z,c=r*o,l=r*a;return this.set(c*o+n,c*a-s*A,c*A+s*a,0,c*a+s*A,l*a+n,l*A-s*o,0,c*A-s*a,l*A+s*o,r*A*A+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,A=t._w,c=r+r,l=o+o,u=a+a,d=r*c,p=r*l,f=r*u,_=o*l,m=o*u,v=a*u,M=A*c,T=A*l,C=A*u,P=n.x,D=n.y,g=n.z;return s[0]=(1-(_+v))*P,s[1]=(p+C)*P,s[2]=(f-T)*P,s[3]=0,s[4]=(p-C)*D,s[5]=(1-(d+v))*D,s[6]=(m+M)*D,s[7]=0,s[8]=(f+T)*g,s[9]=(m-M)*g,s[10]=(1-(d+_))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Rs.set(s[0],s[1],s[2]).length(),a=Rs.set(s[4],s[5],s[6]).length(),A=Rs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Kn.copy(this);let c=1/o,l=1/a,u=1/A;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=l,Kn.elements[5]*=l,Kn.elements[6]*=l,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,t.setFromRotationMatrix(Kn),n.x=o,n.y=a,n.z=A,this}makePerspective(e,t,n,s,r,o,a=On,A=!1){let c=this.elements,l=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),f,_;if(A)f=r/(o-r),_=o*r/(o-r);else if(a===On)f=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===$s)f=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=On,A=!1){let c=this.elements,l=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),f,_;if(A)f=1/(o-r),_=o/(o-r);else if(a===On)f=-2/(o-r),_=-(o+r)/(o-r);else if(a===$s)f=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};gA.prototype.isMatrix4=!0;var mt=gA,Rs=new U,Kn=new mt,rp=new U(0,0,0),op=new U(1,1,1),Qi=new U,Jo=new U,In=new U,Ih=new mt,Bh=new Wt,Ht=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],A=s[1],c=s[5],l=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(A,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,p),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ih.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ih,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ht.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ap=0,Uh=new U,Is=new Wt,wi=new mt,Ko=new U,Sr=new U,Ap=new U,cp=new Wt,Lh=new U(1,0,0),Nh=new U(0,1,0),zh=new U(0,0,1),Fh={type:"added"},lp={type:"removed"},Bs={type:"childadded",child:null},Rc={type:"childremoved",child:null},Ic=!0,Bc=!0,un=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Ht,n=new Wt,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new ut}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=Ic,this.matrixWorldAutoUpdate=Bc,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(Lh,e)}rotateY(e){return this.rotateOnAxis(Nh,e)}rotateZ(e){return this.rotateOnAxis(zh,e)}translateOnAxis(e,t){return Uh.copy(e).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lh,e)}translateY(e){return this.translateOnAxis(Nh,e)}translateZ(e){return this.translateOnAxis(zh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ko.copy(e):Ko.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Sr,Ko,this.up):wi.lookAt(Ko,Sr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(wi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fh),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lp),Rc.child=e,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fh),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,Ap),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,A){return a[A.uuid]===void 0&&(a[A.uuid]=A.toJSON(e)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let A=a.shapes;if(Array.isArray(A))for(let c=0,l=A.length;c<l;c++){let u=A[c];r(e.shapes,u)}else r(e.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let A=0,c=this.material.length;A<c;A++)a.push(r(e.materials,this.material[A]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let A=this.animations[a];s.animations.push(r(e.animations,A))}}if(t){let a=o(e.geometries),A=o(e.materials),c=o(e.textures),l=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),f=o(e.nodes);a.length>0&&(n.geometries=a),A.length>0&&(n.materials=A),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let A=[];for(let c in a){let l=a[c];delete l.metadata,A.push(l)}return A}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ic}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ic=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc=e}};un.DEFAULT_UP=new U(0,1,0);var cn=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},hp={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,A=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),v=this._getHandJoint(c,_);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=l.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else A!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hp)))}return a!==null&&(a.visible=s!==null),A!==null&&(A.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},As={h:0,s:0,l:0};function Uc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=Ql(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Uc(o,r,e+1/3),this.g=Uc(o,r,e),this.b=Uc(o,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=$u[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return wt.workingToColorSpace(vn.copy(this),e),Math.round(ft(vn.r*255,0,255))*65536+Math.round(ft(vn.g*255,0,255))*256+Math.round(ft(vn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,r=vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),A,c,l=(a+o)/2;if(a===o)A=0,c=0;else{let u=o-a;switch(c=l<=.5?u/(o+a):u/(2-o-a),o){case n:A=(s-r)/u+(s<r?6:0);break;case s:A=(r-n)/u+2;break;case r:A=(n-s)/u+4;break}A/=6}return e.h=A,e.s=c,e.l=l,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Xt){wt.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(As),Xn.s===0&&(Xn.h=As.h),As.s===0&&(As.h=Xn.h);let n=Fr(Xn.h,As.h,t),s=Fr(Xn.s,As.s,t),r=Fr(Xn.l,As.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new ke;ke.NAMES=$u;var Jr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ds=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ht,this.environmentIntensity=1,this.environmentRotation=new Ht,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new U,_i=new U,Lc=new U,bi=new U,Us=new U,Ls=new U,Qh=new U,Nc=new U,zc=new U,Fc=new U,Qc=new Ut,Oc=new Ut,kc=new Ut,fs=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),_i.subVectors(n,t),Lc.subVectors(e,t);let o=Zn.dot(Zn),a=Zn.dot(_i),A=Zn.dot(Lc),c=_i.dot(_i),l=_i.dot(Lc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*A-a*l)*d,f=(o*l-a*A)*d;return r.set(1-p-f,f,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,s,r,o,a,A){return this.getBarycoord(e,t,n,s,bi)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,bi.x),A.addScaledVector(o,bi.y),A.addScaledVector(a,bi.z),A)}static getInterpolatedAttribute(e,t,n,s,r,o){return Qc.setScalar(0),Oc.setScalar(0),kc.setScalar(0),Qc.fromBufferAttribute(e,t),Oc.fromBufferAttribute(e,n),kc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Qc,r.x),o.addScaledVector(Oc,r.y),o.addScaledVector(kc,r.z),o}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),_i.subVectors(e,t),Zn.cross(_i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Zn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Us.subVectors(s,n),Ls.subVectors(r,n),Nc.subVectors(e,n);let A=Us.dot(Nc),c=Ls.dot(Nc);if(A<=0&&c<=0)return t.copy(n);zc.subVectors(e,s);let l=Us.dot(zc),u=Ls.dot(zc);if(l>=0&&u<=l)return t.copy(s);let d=A*u-l*c;if(d<=0&&A>=0&&l<=0&&A-l>0)return o=A/(A-l),t.copy(n).addScaledVector(Us,o);Fc.subVectors(e,r);let p=Us.dot(Fc),f=Ls.dot(Fc);if(f>=0&&p<=f)return t.copy(r);let _=p*c-A*f;if(_<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(Ls,a);let m=l*f-p*u;if(m<=0&&u-l>=0&&p-f>=0)return Qh.subVectors(r,s),a=(u-l)/(u-l+(p-f)),t.copy(s).addScaledVector(Qh,a);let v=1/(m+_+d);return o=_*v,a=d*v,t.copy(n).addScaledVector(Us,o).addScaledVector(Ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},li=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xo.copy(n.boundingBox)),Xo.applyMatrix4(e.matrixWorld),this.union(Xo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Dr),Zo.subVectors(this.max,Dr),Ns.subVectors(e.a,Dr),zs.subVectors(e.b,Dr),Fs.subVectors(e.c,Dr),!Hc(up,Ns,zs,Fs,Zo)))return!1;Oi.subVectors(zs,Ns),ki.subVectors(Fs,zs),cs.subVectors(Ns,Fs);let t=[0,-Oi.z,Oi.y,0,-ki.z,ki.y,0,-cs.z,cs.y,Oi.z,0,-Oi.x,ki.z,0,-ki.x,cs.z,0,-cs.x,-Oi.y,Oi.x,0,-ki.y,ki.x,0,-cs.y,cs.x,0];return Hc(t,Ns,zs,Fs,Zo)?(qo.crossVectors(Oi,ki),t=[qo.x,qo.y,qo.z],Hc(t,Ns,zs,Fs,Zo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xi=[new U,new U,new U,new U,new U,new U,new U,new U],qn=new U,Xo=new li,Ns=new U,zs=new U,Fs=new U,Oi=new U,ki=new U,cs=new U,Dr=new U,Zo=new U,qo=new U,ls=new U,up=[1,0,0,0,1,0,0,0,1];function Hc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ls.fromArray(i,r);let a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),A=e.dot(ls),c=t.dot(ls),l=n.dot(ls);if(Math.max(-Math.max(A,c,l),Math.min(A,c,l))>a)return!1}return!0}var qt=new U,jo=new xe,dp=0,yt=class extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zl,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=e!==void 0?sc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jo.fromBufferAttribute(this,t),jo.applyMatrix3(e),this.setXY(t,jo.x,jo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ol(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kl(e,this.array)}};var rr=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var or=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},fp=new li,Tr=new U,Gc=new U,hi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(Gc)),this.expandByPoint(Tr.copy(e.center).sub(Gc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pp=0,Qn=new mt,Vc=new un,Qs=new U,Bn=new li,Pr=new li,si=new U,$o=new U,ea=new U,Rt=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ff(e)?or:rr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return Vc.lookAt(e),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?($o.addVectors(this.boundingBox.min,Bn.min),ea.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint($o),this.boundingBox.expandByPoint(ea)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?($o.addVectors(Bn.min,Pr.min),ea.addVectors(Bn.max,Pr.max),Bn.expandByPoint($o),Bn.expandByPoint(ea)):(Bn.expandByPoint(Pr.min),Bn.expandByPoint(Pr.max))}Bn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)si.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(si));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],A=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)si.fromBufferAttribute(a,c),A&&(Qs.fromBufferAttribute(e,c),si.add(Qs)),s=Math.max(s,n.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],A=[],c=new Uint8Array(n.count);for(let k=0;k<n.count;k++)a[k]=new U,A[k]=new U;let l=new U,u=new U,d=new U,p=new xe,f=new xe,_=new xe,m=new U,v=new U;function M(k,I,H){c[k]=c[I]=c[H]=1,l.fromBufferAttribute(n,k),u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,H),p.fromBufferAttribute(r,k),f.fromBufferAttribute(r,I),_.fromBufferAttribute(r,H),u.sub(l),d.sub(l),f.sub(p),_.sub(p);let K=1/(f.x*_.y-_.x*f.y);isFinite(K)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(K),v.copy(d).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(K),a[k].add(m),a[I].add(m),a[H].add(m),A[k].add(v),A[I].add(v),A[H].add(v))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let k=0,I=T.length;k<I;++k){let H=T[k],K=H.start,G=H.count;for(let X=K,q=Math.min(e.count,K+G);X<q;X+=3)M(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let C=new U,P=new U,D=new U,g=new U;function S(k){D.fromBufferAttribute(s,k),g.copy(D);let I=a[k];C.copy(I),C.sub(D.multiplyScalar(D.dot(I))).normalize(),C.lengthSq()===0&&(Math.abs(g.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(g,C).normalize()),P.crossVectors(g,I);let K=P.dot(A[k])<0?-1:1;o.setXYZW(k,C.x,C.y,C.z,K)}for(let k=0,I=n.count;k<I;++k)c[k]&&S(k);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,A=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),a.fromBufferAttribute(n,f),A.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(l),A.add(l),c.add(l),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(_,A.x,A.y,A.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)si.fromBufferAttribute(e,t),si.normalize(),e.setXYZ(t,si.x,si.y,si.z)}toNonIndexed(){function e(a,A){let c=a.array,l=a.itemSize,u=a.normalized,d=new c.constructor(A.length*l),p=0,f=0;for(let _=0,m=A.length;_<m;_++){a.isInterleavedBufferAttribute?p=A[_]*a.data.stride+a.offset:p=A[_]*l;for(let v=0;v<l;v++)d[f++]=c[p++]}return new yt(d,l,u)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let A=s[a],c=e(A,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let A=[],c=r[a];for(let l=0,u=c.length;l<u;l++){let d=c[l],p=e(d,n);A.push(p)}t.morphAttributes[a]=A}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,A=o.length;a<A;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let c in A)A[c]!==void 0&&(e[c]=A[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let A in n){let c=n[A];e.data.attributes[A]=c.toJSON(e.data)}let s={},r=!1;for(let A in this.morphAttributes){let c=this.morphAttributes[A],l=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];l.push(p.toJSON(e.data))}l.length>0&&(s[A]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let l=s[c];this.setAttribute(c,l.clone(t))}let r=e.morphAttributes;for(let c in r){let l=[],u=r[c];for(let d=0,p=u.length;d<p;d++)l.push(u[d].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,l=o.length;c<l;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let A=e.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zl,this.updateRanges=[],this.version=0,this.uuid=Ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Oh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Oh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Oh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ui()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Cn=new U,ar=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?sc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Vr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Vr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ol(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kl(e,this.data.array)}},Wc=new U,mp=new U,gp=new ut,yn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wc.subVectors(n,t).cross(mp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Wc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gp.getNormalMatrix(e),s=this.coplanarPoint(Wc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vp=0,$n=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=gr,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=vl,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ia,this.stencilZFail=Ia,this.stencilZPass=Ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let A=r[a];delete A.metadata,o.push(A)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ps=class extends $n{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Os,Rr=new U,ks=new U,Hs=new U,Gs=new xe,Ir=new xe,ed=new mt,ta=new U,Br=new U,na=new U,kh=new xe,Yc=new xe,Hh=new xe,Ar=class extends un{constructor(e=new ps){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new Rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Kr(t,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new ar(n,3,0,!1)),Os.setAttribute("uv",new ar(n,2,3,!1))}this.geometry=Os,this.material=e,this.center=new xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&at('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),ed.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Hs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ia(ta.set(-.5,-.5,0),Hs,o,ks,s,r),ia(Br.set(.5,-.5,0),Hs,o,ks,s,r),ia(na.set(.5,.5,0),Hs,o,ks,s,r),kh.set(0,0),Yc.set(1,0),Hh.set(1,1);let a=e.ray.intersectTriangle(ta,Br,na,!1,Rr);if(a===null&&(ia(Br.set(-.5,.5,0),Hs,o,ks,s,r),Yc.set(0,1),a=e.ray.intersectTriangle(ta,na,Br,!1,Rr),a===null))return;let A=e.ray.origin.distanceTo(Rr);A<e.near||A>e.far||t.push({distance:A,point:Rr.clone(),uv:fs.getInterpolation(Rr,ta,Br,na,kh,Yc,Hh,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ia(i,e,t,n,s,r){Gs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ir.x=r*Gs.x-s*Gs.y,Ir.y=s*Gs.x+r*Gs.y):Ir.copy(Gs),i.copy(e),i.x+=Ir.x,i.y+=Ir.y,i.applyMatrix4(ed)}var Ci=new U,Jc=new U,sa=new U,ra=new U,Gi=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jc.copy(e).add(t).multiplyScalar(.5),sa.copy(t).sub(e).normalize(),ra.copy(this.origin).sub(Jc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(sa),a=ra.dot(this.direction),A=-ra.dot(sa),c=ra.lengthSq(),l=Math.abs(1-o*o),u,d,p,f;if(l>0)if(u=o*A-a,d=o*a-A,f=r*l,u>=0)if(d>=-f)if(d<=f){let _=1/l;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*A)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*A)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*A)+c;else d<=-f?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-A),r),p=-u*u+d*(d+2*A)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-A),r),p=d*(d+2*A)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-A),r),p=-u*u+d*(d+2*A)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*A)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jc).addScaledVector(sa,d),p}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,A=n+o;return A<0?null:a<0?this.at(A,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,A,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),l>=0?(r=(e.min.y-d.y)*l,o=(e.max.y-d.y)*l):(r=(e.max.y-d.y)*l,o=(e.min.y-d.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,A=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,A=(e.min.z-d.z)*u),n>A||a>s)||((a>n||n!==n)&&(n=a),(A<s||s!==s)&&(s=A),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,A=a.x,c=a.y,l=a.z,u=e.x-o.x,d=e.y-o.y,p=e.z-o.z,f=t.x-o.x,_=t.y-o.y,m=t.z-o.z,v=n.x-o.x,M=n.y-o.y,T=n.z-o.z,C=Math.abs(A),P=Math.abs(c),D=Math.abs(l),g,S,k,I,H,K,G,X,q,Ae,W,fe;if(C>=P&&C>=D?(k=A,K=u,q=f,fe=v,A>=0?(g=c,S=l,I=d,H=p,G=_,X=m,Ae=M,W=T):(g=l,S=c,I=p,H=d,G=m,X=_,Ae=T,W=M)):P>=D?(k=c,K=d,q=_,fe=M,c>=0?(g=l,S=A,I=p,H=u,G=m,X=f,Ae=T,W=v):(g=A,S=l,I=u,H=p,G=f,X=m,Ae=v,W=T)):(k=l,K=p,q=m,fe=T,l>=0?(g=A,S=c,I=u,H=d,G=f,X=_,Ae=v,W=M):(g=c,S=A,I=d,H=u,G=_,X=f,Ae=M,W=v)),k===0)return null;let $=g/k,de=S/k,Ee=1/k,Re=I-$*K,st=H-de*K,ae=G-$*q,Ie=X-de*q,De=Ae-$*fe,We=W-de*fe,Be=De*Ie-We*ae,Oe=Re*We-st*De,dt=ae*st-Ie*Re;if(s){if(Be<0||Oe<0||dt<0)return null}else if((Be<0||Oe<0||dt<0)&&(Be>0||Oe>0||dt>0))return null;let $e=Be+Oe+dt;if($e===0)return null;let nt=Ee*(Be*K+Oe*q+dt*fe);return($e>0?nt<0:nt>0)?null:this.at(nt/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gh=new mt,hs=new Gi,oa=new hi,Vh=new U,aa=new U,Aa=new U,ca=new U,Wh=new U,Yh=new U,Jh=new U,la=new xe,ha=new xe,ua=new xe,Kc=new Ut,da=new Ut,Kh=new U,fa=new U,lt=class extends un{constructor(e=new Rt,t=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let A=this.morphTargetInfluences;if(o&&A){da.setScalar(0);for(let c=0,l=o.length;c<l;c++){let u=A[c];u!==0&&(Kc.fromBufferAttribute(o[c],t),a?da.addScaledVector(Kc,u):da.addScaledVector(Kc.sub(n),u))}n.add(da)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(oa.containsPoint(hs.origin)===!1&&(hs.intersectSphere(oa,Vh)===null||hs.origin.distanceToSquared(Vh)>(e.far-e.near)**2))&&(Gh.copy(r).invert(),hs.copy(e.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,A=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,_=d.length;f<_;f++){let m=d[f],v=o[m.materialIndex],M=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let C=M,P=T;C<P;C+=3){let D=a.getX(C),g=a.getX(C+1),S=a.getX(C+2);s=pa(this,v,e,n,c,l,u,D,g,S),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=f,v=_;m<v;m+=3){let M=a.getX(m),T=a.getX(m+1),C=a.getX(m+2);s=pa(this,o,e,n,c,l,u,M,T,C),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(A!==void 0)if(Array.isArray(o))for(let f=0,_=d.length;f<_;f++){let m=d[f],v=o[m.materialIndex],M=Math.max(m.start,p.start),T=Math.min(A.count,Math.min(m.start+m.count,p.start+p.count));for(let C=M,P=T;C<P;C+=3){let D=C,g=C+1,S=C+2;s=pa(this,v,e,n,c,l,u,D,g,S),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,p.start),_=Math.min(A.count,p.start+p.count);for(let m=f,v=_;m<v;m+=3){let M=m,T=m+1,C=m+2;s=pa(this,o,e,n,c,l,u,M,T,C),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Mp(i,e,t,n,s,r,o,a){let A;if(e.side===jt?A=n.intersectTriangle(o,r,s,!0,a):A=n.intersectTriangle(s,r,o,e.side===qi,a),A===null)return null;fa.copy(a),fa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fa);return c<t.near||c>t.far?null:{distance:c,point:fa.clone(),object:i}}function pa(i,e,t,n,s,r,o,a,A,c){i.getVertexAttribute("position",a,aa),i.getVertexAttribute("position",A,Aa),i.getVertexAttribute("position",c,ca);let l=Mp(i,e,t,n,aa,Aa,ca,Kh);if(l){let u=new U;fs.getBarycoord(Kh,aa,Aa,ca,u),s&&(i.getVertexAttribute("uv",a,la),i.getVertexAttribute("uv",A,ha),i.getVertexAttribute("uv",c,ua),l.uv=new xe().addScaledVector(la,u.x).addScaledVector(ha,u.y).addScaledVector(ua,u.z)),r&&(i.getVertexAttribute("uv1",a,la),i.getVertexAttribute("uv1",A,ha),i.getVertexAttribute("uv1",c,ua),l.uv1=new xe().addScaledVector(la,u.x).addScaledVector(ha,u.y).addScaledVector(ua,u.z)),o&&(i.getVertexAttribute("normal",a,Wh),i.getVertexAttribute("normal",A,Yh),i.getVertexAttribute("normal",c,Jh),l.normal=new U().addScaledVector(Wh,u.x).addScaledVector(Yh,u.y).addScaledVector(Jh,u.z),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a,b:A,c,normal:new U,materialIndex:0};fs.getNormal(aa,Aa,ca,d.normal),l.face=d,l.barycoord=u}return l}var ms=class extends wn{constructor(e=null,t=1,n=1,s,r,o,a,A,c=Vt,l=Vt,u,d){super(null,o,a,A,c,l,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class extends yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vs=new mt,Xh=new mt,ma=[],Zh=new li,wp=new mt,Ur=new lt,Lr=new hi,Ei=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),Zh.copy(e.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Zh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),Lr.copy(e.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(n),e.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),Xh.multiplyMatrices(n,Vs),Ur.matrixWorld=Xh,Ur.raycast(e,ma);for(let o=0,a=ma.length;o<a;o++){let A=ma[o];A.instanceId=r,A.object=this,t.push(A)}ma.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ms(new Float32Array(s*this.count),s,this.count,xA,Dn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,A=s*e;return r[A]=a,r.set(n,A+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},us=new hi,_p=new xe(.5,.5),ga=new U,Vi=class{constructor(e=new yn,t=new yn,n=new yn,s=new yn,r=new yn,o=new yn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],A=r[2],c=r[3],l=r[4],u=r[5],d=r[6],p=r[7],f=r[8],_=r[9],m=r[10],v=r[11],M=r[12],T=r[13],C=r[14],P=r[15];if(s[0].setComponents(c-o,p-l,v-f,P-M).normalize(),s[1].setComponents(c+o,p+l,v+f,P+M).normalize(),s[2].setComponents(c+a,p+u,v+_,P+T).normalize(),s[3].setComponents(c-a,p-u,v-_,P-T).normalize(),n)s[4].setComponents(A,d,m,C).normalize(),s[5].setComponents(c-A,p-d,v-m,P-C).normalize();else if(s[4].setComponents(c-A,p-d,v-m,P-C).normalize(),t===On)s[5].setComponents(c+A,p+d,v+m,P+C).normalize();else if(t===$s)s[5].setComponents(A,d,m,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);let t=_p.distanceTo(e.center);return us.radius=.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ga.x=s.normal.x>0?e.max.x:e.min.x,ga.y=s.normal.y>0?e.max.y:e.min.y,ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qh=new mt,Ya=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];qh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vi),n[s].setFromProjectionMatrix(qh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var gs=class extends $n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ja=new U,Ka=new U,jh=new mt,Nr=new Gi,va=new hi,Xc=new U,$h=new U,Xa=class extends un{constructor(e=new Rt,t=new gs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ja.fromBufferAttribute(t,s-1),Ka.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ja.distanceTo(Ka);e.setAttribute("lineDistance",new _t(n,1))}else ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,e.ray.intersectsSphere(va)===!1)return;jh.copy(s).invert(),Nr.copy(e.ray).applyMatrix4(jh);let a=r/s.getMaxScaleOnAxis(),A=a*a,c=this.isLineSegments?2:1,l=n.index,d=n.attributes.position;if(l!==null){let p=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let _=p,m=f-1;_<m;_+=c){let v=l.getX(_),M=l.getX(_+1),T=Ma(this,e,Nr,A,v,M,_);T&&t.push(T)}if(this.isLineLoop){let _=l.getX(f-1),m=l.getX(p),v=Ma(this,e,Nr,A,_,m,f-1);v&&t.push(v)}}else{let p=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let _=p,m=f-1;_<m;_+=c){let v=Ma(this,e,Nr,A,_,_+1,_);v&&t.push(v)}if(this.isLineLoop){let _=Ma(this,e,Nr,A,f-1,p,f-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ma(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ja.fromBufferAttribute(a,s),Ka.fromBufferAttribute(a,r),t.distanceSqToSegment(Ja,Ka,Xc,$h)>n)return;Xc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Xc);if(!(c<e.near||c>e.far))return{distance:c,point:$h.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var eu=new U,tu=new U,vs=class extends Xa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)eu.fromBufferAttribute(t,s),tu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+eu.distanceTo(tu);e.setAttribute("lineDistance",new _t(n,1))}else ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var lr=class extends $n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nu=new mt,rl=new Gi,wa=new hi,_a=new U,Si=class extends un{constructor(e=new Rt,t=new lr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,e.ray.intersectsSphere(wa)===!1)return;nu.copy(s).invert(),rl.copy(e.ray).applyMatrix4(nu);let a=r/s.getMaxScaleOnAxis(),A=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let f=d,_=p;f<_;f++){let m=c.getX(f);_a.fromBufferAttribute(u,m),iu(_a,m,A,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let f=d,_=p;f<_;f++)_a.fromBufferAttribute(u,f),iu(_a,f,A,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function iu(i,e,t,n,s,r,o){let a=rl.distanceSqToPoint(i);if(a<t){let A=new U;rl.closestPointToPoint(i,A),A.applyMatrix4(n);let c=s.ray.origin.distanceTo(A);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:A,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Xr=class extends wn{constructor(e=[],t=Ii,n,s,r,o,a,A,c,l){super(e,t,n,s,r,o,a,A,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kn=class extends wn{constructor(e,t,n,s,r,o,a,A,c){super(e,t,n,s,r,o,a,A,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends wn{constructor(e,t,n=ei,s,r,o,a=Vt,A=Vt,c,l=ci,u=1){if(l!==ci&&l!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,A,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zr=class extends Di{constructor(e,t=ei,n=Ii,s,r,o=Vt,a=Vt,A,c=ci){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,s,r,o,a,A,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qr=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yt=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let A=[],c=[],l=[],u=[],d=0,p=0;f("z","y","x",-1,-1,n,t,e,o,r,0),f("z","y","x",1,-1,n,t,-e,o,r,1),f("x","z","y",1,1,e,n,t,s,o,2),f("x","z","y",1,-1,e,n,-t,s,o,3),f("x","y","z",1,-1,e,t,n,s,r,4),f("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(A),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(u,2));function f(_,m,v,M,T,C,P,D,g,S,k){let I=C/g,H=P/S,K=C/2,G=P/2,X=D/2,q=g+1,Ae=S+1,W=0,fe=0,$=new U;for(let de=0;de<Ae;de++){let Ee=de*H-G;for(let Re=0;Re<q;Re++){let st=Re*I-K;$[_]=st*M,$[m]=Ee*T,$[v]=X,c.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[v]=D>0?1:-1,l.push($.x,$.y,$.z),u.push(Re/g),u.push(1-de/S),W+=1}}for(let de=0;de<S;de++)for(let Ee=0;Ee<g;Ee++){let Re=d+Ee+q*de,st=d+Ee+q*(de+1),ae=d+(Ee+1)+q*(de+1),Ie=d+(Ee+1)+q*de;A.push(Re,st,Ie),A.push(st,ae,Ie),fe+=6}a.addGroup(p,fe,k),p+=fe,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Wi=class i extends Rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],A=[],c=new U,l=new xe;o.push(0,0,0),a.push(0,0,1),A.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),l.x=(o[d]/e+1)/2,l.y=(o[d+1]/e+1)/2,A.push(l.x,l.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(a,3)),this.setAttribute("uv",new _t(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Lt=class i extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:A};let c=this;s=Math.floor(s),r=Math.floor(r);let l=[],u=[],d=[],p=[],f=0,_=[],m=n/2,v=0;M(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(l),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(p,2));function M(){let C=new U,P=new U,D=0,g=(t-e)/n;for(let S=0;S<=r;S++){let k=[],I=S/r,H=I*(t-e)+e;for(let K=0;K<=s;K++){let G=K/s,X=G*A+a,q=Math.sin(X),Ae=Math.cos(X);P.x=H*q,P.y=-I*n+m,P.z=H*Ae,u.push(P.x,P.y,P.z),C.set(q,g,Ae).normalize(),d.push(C.x,C.y,C.z),p.push(G,1-I),k.push(f++)}_.push(k)}for(let S=0;S<s;S++)for(let k=0;k<r;k++){let I=_[k][S],H=_[k+1][S],K=_[k+1][S+1],G=_[k][S+1];(e>0||k!==0)&&(l.push(I,H,G),D+=3),(t>0||k!==r-1)&&(l.push(H,K,G),D+=3)}c.addGroup(v,D,0),v+=D}function T(C){let P=f,D=new xe,g=new U,S=0,k=C===!0?e:t,I=C===!0?1:-1;for(let K=1;K<=s;K++)u.push(0,m*I,0),d.push(0,I,0),p.push(.5,.5),f++;let H=f;for(let K=0;K<=s;K++){let X=K/s*A+a,q=Math.cos(X),Ae=Math.sin(X);g.x=k*Ae,g.y=m*I,g.z=k*q,u.push(g.x,g.y,g.z),d.push(0,I,0),D.x=q*.5+.5,D.y=Ae*.5*I+.5,p.push(D.x,D.y),f++}for(let K=0;K<s;K++){let G=P+K,X=H+K;C===!0?l.push(X,X+1,G):l.push(X+1,X,G),S+=3}c.addGroup(v,S,C===!0?1:2),v+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ti=class i extends Lt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Za=class i extends Rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),l(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let T=new U,C=new U,P=new U;for(let D=0;D<t.length;D+=3)p(t[D+0],T),p(t[D+1],C),p(t[D+2],P),A(T,C,P,M)}function A(M,T,C,P){let D=P+1,g=[];for(let S=0;S<=D;S++){g[S]=[];let k=M.clone().lerp(C,S/D),I=T.clone().lerp(C,S/D),H=D-S;for(let K=0;K<=H;K++)K===0&&S===D?g[S][K]=k:g[S][K]=k.clone().lerp(I,K/H)}for(let S=0;S<D;S++)for(let k=0;k<2*(D-S)-1;k++){let I=Math.floor(k/2);k%2===0?(d(g[S][I+1]),d(g[S+1][I]),d(g[S][I])):(d(g[S][I+1]),d(g[S+1][I+1]),d(g[S+1][I]))}}function c(M){let T=new U;for(let C=0;C<r.length;C+=3)T.x=r[C+0],T.y=r[C+1],T.z=r[C+2],T.normalize().multiplyScalar(M),r[C+0]=T.x,r[C+1]=T.y,r[C+2]=T.z}function l(){let M=new U;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let C=m(M)/2/Math.PI+.5,P=v(M)/Math.PI+.5;o.push(C,1-P)}f(),u()}function u(){for(let M=0;M<o.length;M+=6){let T=o[M+0],C=o[M+2],P=o[M+4],D=Math.max(T,C,P),g=Math.min(T,C,P);D>.9&&g<.1&&(T<.2&&(o[M+0]+=1),C<.2&&(o[M+2]+=1),P<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function p(M,T){let C=M*3;T.x=e[C+0],T.y=e[C+1],T.z=e[C+2]}function f(){let M=new U,T=new U,C=new U,P=new U,D=new xe,g=new xe,S=new xe;for(let k=0,I=0;k<r.length;k+=9,I+=6){M.set(r[k+0],r[k+1],r[k+2]),T.set(r[k+3],r[k+4],r[k+5]),C.set(r[k+6],r[k+7],r[k+8]),D.set(o[I+0],o[I+1]),g.set(o[I+2],o[I+3]),S.set(o[I+4],o[I+5]),P.copy(M).add(T).add(C).divideScalar(3);let H=m(P);_(D,I+0,M,H),_(g,I+2,T,H),_(S,I+4,C,H)}}function _(M,T,C,P){P<0&&M.x===1&&(o[T]=M.x-1),C.x===0&&C.z===0&&(o[T]=P/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function v(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ba=new U,xa=new U,Zc=new U,Ca=new fs,Ms=class extends Rt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Xs*t),o=e.getIndex(),a=e.getAttribute("position"),A=o?o.count:a.count,c=[0,0,0],l=["a","b","c"],u=new Array(3),d=new Map,p=[];for(let f=0;f<A;f+=3){o?(c[0]=o.getX(f),c[1]=o.getX(f+1),c[2]=o.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:_,b:m,c:v}=Ca;if(_.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),v.fromBufferAttribute(a,c[2]),Ca.getNormal(Zc),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){let T=(M+1)%3,C=u[M],P=u[T],D=Ca[l[M]],g=Ca[l[T]],S=`${C}_${P}`,k=`${P}_${C}`,I=d.get(k);I?(Zc.dot(I.normal)<=r&&(p.push(D.x,D.y,D.z),p.push(g.x,g.y,g.z)),d.set(k,null)):d.has(S)||d.set(S,{index0:c[M],index1:c[T],normal:Zc.clone()})}}for(let f of d.values())if(f){let{index0:_,index1:m}=f;ba.fromBufferAttribute(a,_),xa.fromBufferAttribute(a,m),p.push(ba.x,ba.y,ba.z),p.push(xa.x,xa.y,xa.z)}this.setAttribute("position",new _t(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ot("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,A=r-1,c;for(;a<=A;)if(s=Math.floor(a+(A-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)A=s-1;else{A=s;break}if(s=A,n[s]===o)return s/(r-1);let l=n[s],d=n[s+1]-l,p=(o-l)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),A=t||(o.isVector2?new xe:new U);return A.copy(a).sub(o).normalize(),A}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],o=[],a=new U,A=new mt;for(let p=0;p<=e;p++){let f=p/e;s[p]=this.getTangentAt(f,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(ft(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(A.makeRotationAxis(a,f))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(ft(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let f=1;f<=e;f++)r[f].applyMatrix4(A.makeRotationAxis(s[f],p*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},hr=class extends Nn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,A=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=A}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,A=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=A-this.aX,p=c-this.aY;A=d*l-p*u+this.aX,c=d*u+p*l+this.aY}return n.set(A,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qa=class extends hr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hl(){let i=0,e=0,t=0,n=0;function s(r,o,a,A){i=r,e=a,t=-3*r+3*o-2*a-A,n=2*r-2*o+a+A}return{initCatmullRom:function(r,o,a,A,c){s(o,a,c*(a-r),c*(A-o))},initNonuniformCatmullRom:function(r,o,a,A,c,l,u){let d=(o-r)/c-(a-r)/(c+l)+(a-o)/l,p=(a-o)/l-(A-o)/(l+u)+(A-a)/u;d*=l,p*=l,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var su=new U,ru=new U,qc=new Hl,jc=new Hl,$c=new Hl,ja=class extends Nn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),A=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:A===0&&a===r-1&&(a=r-2,A=1);let c,l;this.closed||a>0?c=s[(a-1)%r]:(ru.subVectors(s[0],s[1]).add(s[0]),c=ru);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(su.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=su),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);_<1e-4&&(_=1),f<1e-4&&(f=_),m<1e-4&&(m=_),qc.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,f,_,m),jc.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,f,_,m),$c.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,f,_,m)}else this.curveType==="catmullrom"&&(qc.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),jc.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),$c.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(qc.calc(A),jc.calc(A),$c.calc(A)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ou(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,A=i*a;return(2*t-2*n+r+o)*A+(-3*t+3*n-2*r-o)*a+r*i+t}function bp(i,e){let t=1-i;return t*t*e}function xp(i,e){return 2*(1-i)*i*e}function Cp(i,e){return i*i*e}function Qr(i,e,t,n){return bp(i,e)+xp(i,t)+Cp(i,n)}function yp(i,e){let t=1-i;return t*t*t*e}function Ep(i,e){let t=1-i;return 3*t*t*i*e}function Sp(i,e){return 3*(1-i)*i*i*e}function Dp(i,e){return i*i*i*e}function Or(i,e,t,n,s){return yp(i,e)+Ep(i,t)+Sp(i,n)+Dp(i,s)}var jr=class extends Nn{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Or(e,s.x,r.x,o.x,a.x),Or(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$a=class extends Nn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Or(e,s.x,r.x,o.x,a.x),Or(e,s.y,r.y,o.y,a.y),Or(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$r=class extends Nn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eA=class extends Nn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends Nn{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Qr(e,s.x,r.x,o.x),Qr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tA=class extends Nn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Qr(e,s.x,r.x,o.x),Qr(e,s.y,r.y,o.y),Qr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,A=s[o===0?o:o-1],c=s[o],l=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ou(a,A.x,c.x,l.x,u.x),ou(a,A.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},ol=Object.freeze({__proto__:null,ArcCurve:qa,CatmullRomCurve3:ja,CubicBezierCurve:jr,CubicBezierCurve3:$a,EllipseCurve:hr,LineCurve:$r,LineCurve3:eA,QuadraticBezierCurve:eo,QuadraticBezierCurve3:tA,SplineCurve:to}),nA=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ol[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],A=a.getLength(),c=A===0?0:1-o/A;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,A=o.getPoints(a);for(let c=0;c<A.length;c++){let l=A[c];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ol[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},no=class extends nA{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new $r(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new eo(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new jr(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new to(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,A=this.currentPoint.y;return this.absarc(e+a,t+A,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,A){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,s,r,o,a,A),this}absellipse(e,t,n,s,r,o,a,A){let c=new hr(e,t,n,s,r,o,a,A);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pi=class extends no{constructor(e){super(e),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new no().fromJSON(s))}return this}};function Tp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=td(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,A,c;if(n&&(r=Up(i,e,r,t)),i.length>80*t){a=i[0],A=i[1];let l=a,u=A;for(let d=t;d<s;d+=t){let p=i[d],f=i[d+1];p<a&&(a=p),f<A&&(A=f),p>l&&(l=p),f>u&&(u=f)}c=Math.max(l-a,u-A),c=c!==0?32767/c:0}return io(r,o,t,a,A,c,0),o}function td(i,e,t,n,s){let r;if(s===Wp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=au(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=au(o/n|0,i[o],i[o+1],r);return r&&ur(r,r.next)&&(ro(r),r=r.next),r}function ws(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ur(t,t.next)||Gt(t.prev,t,t.next)===0)){if(ro(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function io(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Qp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let A=i.prev,c=i.next;if(r?Rp(i,n,s,r):Pp(i)){e.push(A.i,i.i,c.i),ro(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ip(ws(i),e),io(i,e,t,n,s,r,2)):o===2&&Bp(i,e,t,n,s,r):io(ws(i),e,t,n,s,r,1);break}}}function Pp(i){let e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,A=t.y,c=n.y,l=Math.min(s,r,o),u=Math.min(a,A,c),d=Math.max(s,r,o),p=Math.max(a,A,c),f=n.next;for(;f!==e;){if(f.x>=l&&f.x<=d&&f.y>=u&&f.y<=p&&zr(s,a,r,A,o,c,f.x,f.y)&&Gt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Rp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Gt(s,r,o)>=0)return!1;let a=s.x,A=r.x,c=o.x,l=s.y,u=r.y,d=o.y,p=Math.min(a,A,c),f=Math.min(l,u,d),_=Math.max(a,A,c),m=Math.max(l,u,d),v=al(p,f,e,t,n),M=al(_,m,e,t,n),T=i.prevZ,C=i.nextZ;for(;T&&T.z>=v&&C&&C.z<=M;){if(T.x>=p&&T.x<=_&&T.y>=f&&T.y<=m&&T!==s&&T!==o&&zr(a,l,A,u,c,d,T.x,T.y)&&Gt(T.prev,T,T.next)>=0||(T=T.prevZ,C.x>=p&&C.x<=_&&C.y>=f&&C.y<=m&&C!==s&&C!==o&&zr(a,l,A,u,c,d,C.x,C.y)&&Gt(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;T&&T.z>=v;){if(T.x>=p&&T.x<=_&&T.y>=f&&T.y<=m&&T!==s&&T!==o&&zr(a,l,A,u,c,d,T.x,T.y)&&Gt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;C&&C.z<=M;){if(C.x>=p&&C.x<=_&&C.y>=f&&C.y<=m&&C!==s&&C!==o&&zr(a,l,A,u,c,d,C.x,C.y)&&Gt(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function Ip(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ur(n,s)&&id(n,t,t.next,s)&&so(n,s)&&so(s,n)&&(e.push(n.i,t.i,s.i),ro(t),ro(t.next),t=i=s),t=t.next}while(t!==i);return ws(t)}function Bp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hp(o,a)){let A=sd(o,a);o=ws(o,o.next),A=ws(A,A.next),io(o,e,t,n,s,r,0),io(A,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Up(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,A=r<o-1?e[r+1]*n:i.length,c=td(i,a,A,n,!1);c===c.next&&(c.steiner=!0),s.push(kp(c))}s.sort(Lp);for(let r=0;r<s.length;r++)t=Np(s[r],t);return t}function Lp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Np(i,e){let t=zp(i,e);if(!t)return e;let n=sd(t,i);return ws(n,n.next),ws(t,t.next)}function zp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ur(i,t))return t;do{if(ur(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,A=o.x,c=o.y,l=1/0;t=o;do{if(n>=t.x&&t.x>=A&&n!==t.x&&nd(s<c?n:r,s,A,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);so(t,i)&&(u<l||u===l&&(t.x>o.x||t.x===o.x&&Fp(o,t)))&&(o=t,l=u)}t=t.next}while(t!==a);return o}function Fp(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function Qp(i,e,t,n){let s=i;do s.z===0&&(s.z=al(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Op(s)}function Op(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let A=t;for(;a>0||A>0&&o;)a!==0&&(A===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,A--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function al(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function kp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function nd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function zr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&nd(i,e,t,n,s,r,o,a)}function Hp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Gp(i,e)&&(so(i,e)&&so(e,i)&&Vp(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||ur(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ur(i,e){return i.x===e.x&&i.y===e.y}function id(i,e,t,n){let s=Ea(Gt(i,e,t)),r=Ea(Gt(i,e,n)),o=Ea(Gt(t,n,i)),a=Ea(Gt(t,n,e));return!!(s!==r&&o!==a||s===0&&ya(i,t,e)||r===0&&ya(i,n,e)||o===0&&ya(t,i,n)||a===0&&ya(t,e,n))}function ya(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ea(i){return i>0?1:i<0?-1:0}function Gp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&id(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function so(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function Vp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function sd(i,e){let t=Al(i.i,i.x,i.y),n=Al(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function au(i,e,t,n){let s=Al(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Al(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var cl=class{static triangulate(e,t,n=2){return Tp(e,t,n)}},Ai=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Au(e),cu(n,e);let o=e.length;t.forEach(Au);for(let A=0;A<t.length;A++)s.push(o),o+=t[A].length,cu(n,t[A]);let a=cl.triangulate(n,s);for(let A=0;A<a.length;A+=3)r.push(a.slice(A,A+3));return r}};function Au(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function cu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var oo=class i extends Rt{constructor(e=new Pi([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,A=e.length;a<A;a++){let c=e[a];o(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function o(a){let A=[],c=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Yp,T,C=!1,P,D,g,S;if(v){T=v.getSpacedPoints(l),C=!0,d=!1;let N=v.isCatmullRomCurve3?v.closed:!1;P=v.computeFrenetFrames(l,N),D=new U,g=new U,S=new U}d||(m=0,p=0,f=0,_=0);let k=a.extractPoints(c),I=k.shape,H=k.holes;!Ai.isClockWise(I)&&(I=I.reverse());for(let N=0,J=H.length;N<J;N++){let Q=H[N];Ai.isClockWise(Q)&&(H[N]=Q.reverse())}function G(N){let Q=10000000000000001e-36,Y=N[0];for(let oe=1;oe<=N.length;oe++){let ge=oe%N.length,_e=N[ge],Ue=_e.x-Y.x,Le=_e.y-Y.y,Ye=Ue*Ue+Le*Le,F=Math.max(Math.abs(_e.x),Math.abs(_e.y),Math.abs(Y.x),Math.abs(Y.y)),Ke=Q*F*F;if(Ye<=Ke){N.splice(ge,1),oe--;continue}Y=_e}}G(I),H.forEach(G);let X=H.length,q=I;for(let N=0;N<X;N++){let J=H[N];I=I.concat(J)}function Ae(N,J,Q){return J||at("ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(J,Q)}let W=I.length;function fe(N,J,Q){let Y,oe,ge,_e=N.x-J.x,Ue=N.y-J.y,Le=Q.x-N.x,Ye=Q.y-N.y,F=_e*_e+Ue*Ue,Ke=_e*Ye-Ue*Le;if(Math.abs(Ke)>Number.EPSILON){let Qe=Math.sqrt(F),tt=Math.sqrt(Le*Le+Ye*Ye),Me=J.x-Ue/Qe,ht=J.y+_e/Qe,Ve=Q.x-Ye/tt,je=Q.y+Le/tt,R=((Ve-Me)*Ye-(je-ht)*Le)/(_e*Ye-Ue*Le);Y=Me+_e*R-N.x,oe=ht+Ue*R-N.y;let x=Y*Y+oe*oe;if(x<=2)return new xe(Y,oe);ge=Math.sqrt(x/2)}else{let Qe=!1;_e>Number.EPSILON?Le>Number.EPSILON&&(Qe=!0):_e<-Number.EPSILON?Le<-Number.EPSILON&&(Qe=!0):Math.sign(Ue)===Math.sign(Ye)&&(Qe=!0),Qe?(Y=-Ue,oe=_e,ge=Math.sqrt(F)):(Y=_e,oe=Ue,ge=Math.sqrt(F/2))}return new xe(Y/ge,oe/ge)}let $=[];for(let N=0,J=q.length,Q=J-1,Y=N+1;N<J;N++,Q++,Y++)Q===J&&(Q=0),Y===J&&(Y=0),$[N]=fe(q[N],q[Q],q[Y]);let de=[],Ee,Re=$.concat();for(let N=0,J=X;N<J;N++){let Q=H[N];Ee=[];for(let Y=0,oe=Q.length,ge=oe-1,_e=Y+1;Y<oe;Y++,ge++,_e++)ge===oe&&(ge=0),_e===oe&&(_e=0),Ee[Y]=fe(Q[Y],Q[ge],Q[_e]);de.push(Ee),Re=Re.concat(Ee)}let st;if(m===0)st=Ai.triangulateShape(q,H);else{let N=[],J=[];for(let Q=0;Q<m;Q++){let Y=Q/m,oe=p*Math.cos(Y*Math.PI/2),ge=f*Math.sin(Y*Math.PI/2)+_;for(let _e=0,Ue=q.length;_e<Ue;_e++){let Le=Ae(q[_e],$[_e],ge);Oe(Le.x,Le.y,-oe),Y===0&&N.push(Le)}for(let _e=0,Ue=X;_e<Ue;_e++){let Le=H[_e];Ee=de[_e];let Ye=[];for(let F=0,Ke=Le.length;F<Ke;F++){let Qe=Ae(Le[F],Ee[F],ge);Oe(Qe.x,Qe.y,-oe),Y===0&&Ye.push(Qe)}Y===0&&J.push(Ye)}}st=Ai.triangulateShape(N,J)}let ae=st.length,Ie=f+_;for(let N=0;N<W;N++){let J=d?Ae(I[N],Re[N],Ie):I[N];C?(g.copy(P.normals[0]).multiplyScalar(J.x),D.copy(P.binormals[0]).multiplyScalar(J.y),S.copy(T[0]).add(g).add(D),Oe(S.x,S.y,S.z)):Oe(J.x,J.y,0)}for(let N=1;N<=l;N++)for(let J=0;J<W;J++){let Q=d?Ae(I[J],Re[J],Ie):I[J];C?(g.copy(P.normals[N]).multiplyScalar(Q.x),D.copy(P.binormals[N]).multiplyScalar(Q.y),S.copy(T[N]).add(g).add(D),Oe(S.x,S.y,S.z)):Oe(Q.x,Q.y,u/l*N)}for(let N=m-1;N>=0;N--){let J=N/m,Q=p*Math.cos(J*Math.PI/2),Y=f*Math.sin(J*Math.PI/2)+_;for(let oe=0,ge=q.length;oe<ge;oe++){let _e=Ae(q[oe],$[oe],Y);Oe(_e.x,_e.y,u+Q)}for(let oe=0,ge=H.length;oe<ge;oe++){let _e=H[oe];Ee=de[oe];for(let Ue=0,Le=_e.length;Ue<Le;Ue++){let Ye=Ae(_e[Ue],Ee[Ue],Y);C?Oe(Ye.x,Ye.y+T[l-1].y,T[l-1].x+Q):Oe(Ye.x,Ye.y,u+Q)}}}De(),We();function De(){let N=s.length/3;if(d){let J=0,Q=W*J;for(let Y=0;Y<ae;Y++){let oe=st[Y];dt(oe[2]+Q,oe[1]+Q,oe[0]+Q)}J=l+m*2,Q=W*J;for(let Y=0;Y<ae;Y++){let oe=st[Y];dt(oe[0]+Q,oe[1]+Q,oe[2]+Q)}}else{for(let J=0;J<ae;J++){let Q=st[J];dt(Q[2],Q[1],Q[0])}for(let J=0;J<ae;J++){let Q=st[J];dt(Q[0]+W*l,Q[1]+W*l,Q[2]+W*l)}}n.addGroup(N,s.length/3-N,0)}function We(){let N=s.length/3,J=0;Be(q,J),J+=q.length;for(let Q=0,Y=H.length;Q<Y;Q++){let oe=H[Q];Be(oe,J),J+=oe.length}n.addGroup(N,s.length/3-N,1)}function Be(N,J){let Q=N.length;for(;--Q>=0;){let Y=Q,oe=Q-1;oe<0&&(oe=N.length-1);for(let ge=0,_e=l+m*2;ge<_e;ge++){let Ue=W*ge,Le=W*(ge+1),Ye=J+Y+Ue,F=J+oe+Ue,Ke=J+oe+Le,Qe=J+Y+Le;$e(Ye,F,Ke,Qe)}}}function Oe(N,J,Q){A.push(N),A.push(J),A.push(Q)}function dt(N,J,Q){nt(N),nt(J),nt(Q);let Y=s.length/3,oe=M.generateTopUV(n,s,Y-3,Y-2,Y-1);we(oe[0]),we(oe[1]),we(oe[2])}function $e(N,J,Q,Y){nt(N),nt(J),nt(Y),nt(J),nt(Q),nt(Y);let oe=s.length/3,ge=M.generateSideWallUV(n,s,oe-6,oe-3,oe-2,oe-1);we(ge[0]),we(ge[1]),we(ge[3]),we(ge[1]),we(ge[2]),we(ge[3])}function nt(N){s.push(A[N*3+0]),s.push(A[N*3+1]),s.push(A[N*3+2])}function we(N){r.push(N.x),r.push(N.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Jp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ol[s.type]().fromJSON(s)),new i(n,e.options)}},Yp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],A=e[n*3+1],c=e[s*3],l=e[s*3+1];return[new xe(r,o),new xe(a,A),new xe(c,l)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],A=e[t*3+2],c=e[n*3],l=e[n*3+1],u=e[n*3+2],d=e[s*3],p=e[s*3+1],f=e[s*3+2],_=e[r*3],m=e[r*3+1],v=e[r*3+2];return Math.abs(a-l)<Math.abs(o-c)?[new xe(o,1-A),new xe(c,1-u),new xe(d,1-f),new xe(_,1-v)]:[new xe(a,1-A),new xe(l,1-u),new xe(p,1-f),new xe(m,1-v)]}};function Jp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ao=class i extends Za{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ui=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),A=Math.floor(s),c=a+1,l=A+1,u=e/a,d=t/A,p=[],f=[],_=[],m=[];for(let v=0;v<l;v++){let M=v*d-o;for(let T=0;T<c;T++){let C=T*u-r;f.push(C,-M,0),_.push(0,0,1),m.push(T/a),m.push(1-v/A)}}for(let v=0;v<A;v++)for(let M=0;M<a;M++){let T=M+c*v,C=M+c*(v+1),P=M+1+c*(v+1),D=M+1+c*v;p.push(T,C,D),p.push(C,P,D)}this.setIndex(p),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ao=class i extends Rt{constructor(e=new Pi([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,A=0;if(Array.isArray(e)===!1)c(e);else for(let l=0;l<e.length;l++)c(e[l]),this.addGroup(a,A,l),a+=A,A=0;this.setIndex(n),this.setAttribute("position",new _t(s,3)),this.setAttribute("normal",new _t(r,3)),this.setAttribute("uv",new _t(o,2));function c(l){let u=s.length/3,d=l.extractPoints(t),p=d.shape,f=d.holes;Ai.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=f.length;m<v;m++){let M=f[m];Ai.isClockWise(M)===!0&&(f[m]=M.reverse())}let _=Ai.triangulateShape(p,f);for(let m=0,v=f.length;m<v;m++){let M=f[m];p=p.concat(M)}for(let m=0,v=p.length;m<v;m++){let M=p[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,v=_.length;m<v;m++){let M=_[m],T=M[0]+u,C=M[1]+u,P=M[2]+u;n.push(T,C,P),A+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Kp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Kp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Sn=class i extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let A=Math.min(o+a,Math.PI),c=0,l=[],u=new U,d=new U,p=[],f=[],_=[],m=[];for(let v=0;v<=n;v++){let M=[],T=v/n,C=o+T*a,P=e*Math.cos(C),D=Math.sqrt(e*e-P*P),g=0;v===0&&o===0?g=.5/t:v===n&&A===Math.PI&&(g=-.5/t);for(let S=0;S<=t;S++){let k=S/t,I=s+k*r;u.x=-D*Math.cos(I),u.y=P,u.z=D*Math.sin(I),f.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(k+g,1-T),M.push(c++)}l.push(M)}for(let v=0;v<n;v++)for(let M=0;M<t;M++){let T=l[v][M+1],C=l[v][M],P=l[v+1][M],D=l[v+1][M+1];(v!==0||o>0)&&p.push(T,C,D),(v!==n-1||A<Math.PI)&&p.push(C,P,D)}this.setIndex(p),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var co=class i extends Rt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let A=[],c=[],l=[],u=[],d=new U,p=new U,f=new U;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let v=0;v<=s;v++){let M=v/s*r;p.x=(e+t*Math.cos(m))*Math.cos(M),p.y=(e+t*Math.cos(m))*Math.sin(M),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),f.subVectors(p,d).normalize(),l.push(f.x,f.y,f.z),u.push(v/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let v=(s+1)*_+m-1,M=(s+1)*(_-1)+m-1,T=(s+1)*(_-1)+m,C=(s+1)*_+m;A.push(v,M,C),A.push(M,T,C)}this.setIndex(A),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(lu(s))s.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(lu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=Es(i[t]);for(let s in n)e[s]=n[s]}return e}function lu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var rd={clone:Es,merge:_n},Zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=Xp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new mt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},iA=class extends nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jt=class extends $n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var sA=class extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rA=class extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var lo=class extends gs{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Ws(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Sa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let A=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===A)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oA=class extends Yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nl,endingEnd:nl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],A=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case il:r=e,a=2*t-n;break;case sl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(A===void 0)switch(this.getSettings_().endingEnd){case il:o=e,A=2*n-t;break;case sl:o=1,A=n+s[1]-s[0];break;default:o=e-1,A=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(A-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=e*a,c=A-a,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(s-t),_=f*f,m=_*f,v=-d*m+2*d*_-d*f,M=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*f+1,T=(-1-p)*m+(1.5+p)*_+.5*f,C=p*m-p*_;for(let P=0;P!==a;++P)r[P]=v*o[l+P]+M*o[c+P]+T*o[A+P]+C*o[u+P];return r}},aA=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=e*a,c=A-a,l=(n-t)/(s-t),u=1-l;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[A+d]*l;return r}},AA=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},cA=class extends Yi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=e*a,c=A-a,l=this.inTangents,u=this.outTangents;if(!l||!u){let f=(n-t)/(s-t),_=1-f;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[A+m]*f;return r}let d=a*2,p=e-1;for(let f=0;f!==a;++f){let _=o[c+f],m=o[A+f],v=p*d+f*2,M=u[v],T=u[v+1],C=e*d+f*2,P=l[C],D=l[C+1],g=$p(n,t,M,P,s);r[f]=od(g,_,T,D,m)}return r}};function od(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function jp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function $p(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=od(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let A=jp(r,e,t,n,s);if(Math.abs(A)<1e-10)break;r=Math.max(0,Math.min(1,r-a/A))}return r}var zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ws(t,this.TimeBufferType),this.values=Ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ws(e.times,Array),values:Ws(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Sa(e.settings)&&(n.settings={inTangents:Ws(e.settings.inTangents,Array),outTangents:Ws(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new AA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new aA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cA(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case kr:t=this.InterpolantFactoryMethodDiscrete;break;case Ha:t=this.InterpolantFactoryMethodLinear;break;case Ra:t=this.InterpolantFactoryMethodSmooth;break;case tl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ot("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Sa(this.settings)&&(hu(this.settings.inTangents,e),hu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Sa(this.settings)&&(uu(this.settings.inTangents,e),uu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let A=n[a];if(typeof A=="number"&&isNaN(A)){at("KeyframeTrack: Time is not a valid number.",this,a,A),e=!1;break}if(o!==null&&o>A){at("KeyframeTrack: Out of order keys.",this,a,A,o),e=!1;break}o=A}if(s!==void 0&&Of(s))for(let a=0,A=s.length;a!==A;++a){let c=s[a];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ra,r=e.length-1,o=1;for(let a=1;a<r;++a){let A=!1,c=e[a],l=e[a+1];if(c!==l&&(a!==1||c!==e[0]))if(s)A=!0;else{let u=a*n,d=u-n,p=u+n;for(let f=0;f!==n;++f){let _=t[u+f];if(_!==t[d+f]||_!==t[p+f]){A=!0;break}}}if(A){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,A=o*n,c=0;c!==n;++c)t[A+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function uu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Ha;var Ji=class extends zn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=kr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var lA=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};lA.prototype.ValueTypeName="color";var hA=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};hA.prototype.ValueTypeName="number";var uA=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,A=(n-t)/(s-t),c=e*a;for(let l=c+a;c!==l;c+=4)Wt.slerpFlat(r,0,o,c-a,o,c,A);return r}},ho=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new uA(this.times,this.values,this.getValueSize(),e)}};ho.prototype.ValueTypeName="quaternion";ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends zn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=kr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var dA=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};dA.prototype.ValueTypeName="vector";var Ba={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(du(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!du(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function du(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var fA=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,A,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),A?A(l):l},this.setURLModifier=function(l){return A=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){let u=c.indexOf(l);return u!==-1&&c.splice(u,2),this},this.getHandler=function(l){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(l))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ad=new fA,dr=class{constructor(e){this.manager=e!==void 0?e:ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};dr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=new WeakMap,pA=class extends dr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ba.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ys.get(o);u===void 0&&(u=[],Ys.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=er("img");function A(){l(),t&&t(this);let u=Ys.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Ys.delete(this),r.manager.itemEnd(e)}function c(u){l(),s&&s(u),Ba.remove(`image:${e}`);let d=Ys.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onError&&f.onError(u)}Ys.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function l(){a.removeEventListener("load",A,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",A,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ba.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var uo=class extends dr{constructor(e){super(e)}load(e,t,n,s){let r=new wn,o=new pA(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},_s=class extends un{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fo=class extends _s{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},el=new mt,fu=new U,pu=new U,po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vi,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fu.setFromMatrixPosition(e.matrixWorld),t.position.copy(fu),pu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){el.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(el,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,A=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===$s||e.reversedDepth?t.set(.5*o,0,0,.5*o+A,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+A,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(el)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Da=new U,Ta=new Wt,ri=new U,mo=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Da,Ta,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Ta,ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Da,Ta,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Ta,ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hi=new U,mu=new xe,gu=new xe,Mn=class extends mo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,mu,gu),t.subVectors(gu,mu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let A=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/A,t-=o.offsetY*n/c,s*=o.width/A,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ll=class extends po{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}},Ri=class extends _s{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ll}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},go=class extends mo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,A=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=l*this.view.offsetY,A=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hl=class extends po{constructor(){super(new go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xi=class extends _s{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new hl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vo=class extends _s{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Js=-90,Ks=1,fr=class extends un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Js,Ks,e,t);s.layers=this.layers,this.add(s);let r=new Mn(Js,Ks,e,t);r.layers=this.layers,this.add(r);let o=new Mn(Js,Ks,e,t);o.layers=this.layers,this.add(o);let a=new Mn(Js,Ks,e,t);a.layers=this.layers,this.add(a);let A=new Mn(Js,Ks,e,t);A.layers=this.layers,this.add(A);let c=new Mn(Js,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,A]=t;for(let c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(e===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,A,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,A),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},mA=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Vl="\\[\\]\\.:\\/",em=new RegExp("["+Vl+"]","g"),Wl="[^"+Vl+"]",tm="[^"+Vl.replace("\\.","")+"]",nm=/((?:WC+[\/:])*)/.source.replace("WC",Wl),im=/(WCOD+)?/.source.replace("WCOD",tm),sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wl),rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wl),om=new RegExp("^"+nm+im+sm+rm+"$"),am=["material","materials","bones","map"],Pa=["__proto__","constructor","prototype"],ul=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(em,"")}static parseTrackName(e){let t=om.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);am.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let A=n(a.children);if(A)return A}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pa.includes(n)||Pa.includes(t.objectIndex)||Pa.includes(s)||Pa.includes(r)){at("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===c){c=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){at("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}A=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(A=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=ul;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ew=new Float32Array(1);var pr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ft(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ft(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ql=class ql{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ql.prototype.isMatrix2=!0;var dl=ql;var Mo=class extends jn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Yl(i,e,t,n){let s=Am(n);switch(t){case Il:return i*e;case xA:return i*e/s.components*s.byteLength;case CA:return i*e/s.components*s.byteLength;case es:return i*e*2/s.components*s.byteLength;case yA:return i*e*2/s.components*s.byteLength;case Bl:return i*e*3/s.components*s.byteLength;case ni:return i*e*4/s.components*s.byteLength;case EA:return i*e*4/s.components*s.byteLength;case Co:case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Eo:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case DA:case PA:return Math.max(i,16)*Math.max(e,8)/4;case SA:case TA:return Math.max(i,8)*Math.max(e,8)/2;case RA:case IA:case UA:case LA:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case BA:case Do:case NA:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zA:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case FA:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case QA:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case OA:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case kA:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case HA:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case GA:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case VA:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case WA:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case YA:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case JA:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case KA:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case XA:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ZA:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qA:case jA:case $A:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ec:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case To:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Am(i){switch(i){case Tn:case Dl:return{byteLength:1,components:1};case vr:case Tl:case ti:return{byteLength:2,components:1};case _A:case bA:return{byteLength:2,components:4};case ei:case wA:case Dn:return{byteLength:4,components:1};case Pl:case Rl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Td(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function dm(i){let e=new WeakMap;function t(A,c){let l=A.array,u=A.usage,d=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,u),A.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:A.version,size:d}}function n(A,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,A),d.length===0)i.bufferSubData(l,0,u);else{d.sort(s);let p=0;for(let f=1;f<d.length;f++){let _=d[p],m=d[f];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++p,d[p]=m)}d.length=p+1;for(let f=0,_=d.length;f<_;f++){let m=d[f];i.bufferSubData(l,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(A,c){return A.start-c.start}function r(A){return A.isInterleavedBufferAttribute&&(A=A.data),e.get(A)}function o(A){A.isInterleavedBufferAttribute&&(A=A.data);let c=e.get(A);c&&(i.deleteBuffer(c.buffer),e.delete(A))}function a(A,c){if(A.isInterleavedBufferAttribute&&(A=A.data),A.isGLBufferAttribute){let u=e.get(A);(!u||u.version<A.version)&&e.set(A,{buffer:A.buffer,type:A.type,bytesPerElement:A.elementSize,version:A.version});return}let l=e.get(A);if(l===void 0)e.set(A,t(A,c));else if(l.version<A.version){if(l.size!==A.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,A,c),l.version=A.version}}return{get:r,remove:o,update:a}}var fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sm=`#ifdef USE_IRIDESCENCE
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
#endif`,Dm=`#ifdef USE_BUMPMAP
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zm=`#define PI 3.141592653589793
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
} // validated`,Fm=`vec3 transformedNormal = objectNormal;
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
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,r0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,o0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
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
#endif`,h0=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,u0=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x0=`#if defined( USE_POINTS_UV )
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
#endif`,C0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S0=`#if defined( USE_MORPHCOLORS )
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
#endif`,D0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,N0=`#ifdef USE_NORMALMAP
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
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j0=`float getShadowMask() {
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
}`,$0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`#include <common>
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
}`,wg=`#if DEPTH_PACKING == 3200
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
}`,_g=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`uniform float scale;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Tg=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Rg=`#define MATCAP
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
}`,Ig=`#define MATCAP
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
}`,Bg=`#define NORMAL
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
}`,Ug=`#define NORMAL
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
}`,Lg=`#define PHONG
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
}`,Ng=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,Fg=`#define STANDARD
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
}`,Qg=`#define TOON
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
}`,Og=`#define TOON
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
}`,kg=`uniform float size;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Vg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:fm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:vm,alphatest_pars_fragment:Mm,aomap_fragment:wm,aomap_pars_fragment:_m,batching_pars_vertex:bm,batching_vertex:xm,begin_vertex:Cm,beginnormal_vertex:ym,bsdfs:Em,iridescence_fragment:Sm,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Tm,clipping_planes_pars_fragment:Pm,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Im,color_fragment:Bm,color_pars_fragment:Um,color_pars_vertex:Lm,color_vertex:Nm,common:zm,defaultnormal_vertex:Fm,displacementmap_pars_vertex:Qm,displacementmap_vertex:Om,emissivemap_fragment:km,emissivemap_pars_fragment:Hm,colorspace_fragment:Gm,colorspace_pars_fragment:Vm,envmap_fragment:Wm,envmap_common_pars_fragment:Ym,envmap_pars_fragment:Jm,envmap_pars_vertex:Km,envmap_physical_pars_fragment:r0,envmap_vertex:Xm,fog_vertex:Zm,fog_pars_vertex:qm,fog_fragment:jm,fog_pars_fragment:$m,gradientmap_pars_fragment:e0,lightmap_pars_fragment:t0,lights_lambert_fragment:n0,lights_lambert_pars_fragment:i0,lights_pars_begin:s0,lights_toon_fragment:o0,lights_toon_pars_fragment:a0,lights_phong_fragment:A0,lights_phong_pars_fragment:c0,lights_physical_fragment:l0,lights_physical_pars_fragment:h0,lights_fragment_begin:u0,lights_fragment_maps:d0,lights_fragment_end:f0,lightprobes_pars_fragment:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:v0,logdepthbuf_vertex:M0,map_fragment:w0,map_pars_fragment:_0,map_particle_fragment:b0,map_particle_pars_fragment:x0,metalnessmap_fragment:C0,metalnessmap_pars_fragment:y0,morphinstance_vertex:E0,morphcolor_vertex:S0,morphnormal_vertex:D0,morphtarget_pars_vertex:T0,morphtarget_vertex:P0,normal_fragment_begin:R0,normal_fragment_maps:I0,normal_pars_fragment:B0,normal_pars_vertex:U0,normal_vertex:L0,normalmap_pars_fragment:N0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:Q0,iridescence_pars_fragment:O0,opaque_fragment:k0,packing:H0,premultiplied_alpha_fragment:G0,project_vertex:V0,dithering_fragment:W0,dithering_pars_fragment:Y0,roughnessmap_fragment:J0,roughnessmap_pars_fragment:K0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:Z0,shadowmap_vertex:q0,shadowmask_pars_fragment:j0,skinbase_vertex:$0,skinning_pars_vertex:eg,skinning_vertex:tg,skinnormal_vertex:ng,specularmap_fragment:ig,specularmap_pars_fragment:sg,tonemapping_fragment:rg,tonemapping_pars_fragment:og,transmission_fragment:ag,transmission_pars_fragment:Ag,uv_pars_fragment:cg,uv_pars_vertex:lg,uv_vertex:hg,worldpos_vertex:ug,background_vert:dg,background_frag:fg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:vg,depth_vert:Mg,depth_frag:wg,distance_vert:_g,distance_frag:bg,equirect_vert:xg,equirect_frag:Cg,linedashed_vert:yg,linedashed_frag:Eg,meshbasic_vert:Sg,meshbasic_frag:Dg,meshlambert_vert:Tg,meshlambert_frag:Pg,meshmatcap_vert:Rg,meshmatcap_frag:Ig,meshnormal_vert:Bg,meshnormal_frag:Ug,meshphong_vert:Lg,meshphong_frag:Ng,meshphysical_vert:zg,meshphysical_frag:Fg,meshtoon_vert:Qg,meshtoon_frag:Og,points_vert:kg,points_frag:Hg,shadow_vert:Gg,shadow_frag:Vg,sprite_vert:Wg,sprite_frag:Yg},Bo=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Xr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yt(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:bs});r.uniforms.tEquirect.value=t;let o=new lt(s,r),a=t.minFilter;return t.minFilter===Cs&&(t.minFilter=En),new fr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ac=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fr(1,10,null),this._boxMesh=new lt(new Yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ii||e.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ad(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ad(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ac(i,e,t){return new Bo(i,{minFilter:Cs,generateMipmaps:e,type:ti,colorSpace:Hr,depthBuffer:t})}function br(i,e,t){return new nn({name:i,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:jt,blending:bs,depthTest:!1,depthWrite:!1})}function Ad(i){return br(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cd(i){return br(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jg=256,ld=256,Kg=512,eh=class{constructor(e){this._cubeMapGenerator=new ac(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Po(6/r),16),Jg),a=Math.min(2*o,ld),A=2/a,c=2/o,l=Math.max(Math.sqrt(Math.max(r*r-c*c/3-A*A/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ac(o,!1,!1),n.texture.minFilter=En);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Xg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*l/A):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ii||e.mapping===$i?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Po(s),ld),Kg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Xg(){return br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var He={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},mi={basic:{uniforms:_n([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:_n([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:_n([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:_n([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:_n([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new ke(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:_n([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:_n([He.points,He.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:_n([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:_n([He.common,He.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:_n([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:_n([He.sprite,He.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:_n([He.common,He.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:_n([He.lights,He.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};mi.physical={uniforms:_n([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var rc={r:0,b:0,g:0},Zg=new mt,Pd=new ut;Pd.set(-1,0,0,0,1,0,0,0,1);function qg(i,e,t,n,s,r){let o=new ke(0),a=s===!0?0:1,A,c,l=null,u=0,d=null,p=new WeakMap,f=null;function _(P){let D=P.isScene===!0?P.background:null;if(D&&D.isTexture){let g=D.mapping;(g===Ii||g===$i||g===bo||g===xo)&&P.backgroundBlurriness>0&&D.isPMREMTexture===!1?D=m(P):D=e.get(D)}return D}function m(P){let D=P.background,g=p.get(P);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(P,g));let S=P.backgroundBlurriness;if(g.texture!==D||g.version!==D.pmremVersion||g.blurriness!==S){let k=D.image;if(!(k&&(D.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;f===null&&(f=new eh(i)),g.renderTarget=f.fromTexture(D,S,g.renderTarget),g.texture!==D&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),D.addEventListener("dispose",g.onTextureDispose),g.texture=D),g.version=D.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function v(P){let D=!1,g=_(P);g===null?T(o,a):g&&g.isColor&&(T(g,1),D=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(P,D){let g=_(D);g&&g.isCubeTexture?(c===void 0&&(c=new lt(new Yt(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Es(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,k,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(D.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pd),c.material.toneMapped=wt.getTransfer(g.colorSpace)!==Pt,(l!==g||u!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,l=g,u=g.version,d=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(A===void 0&&(A=new lt(new ui(2,2),new nn({name:"BackgroundMaterial",uniforms:Es(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(A)),A.material.uniforms.t2D.value=g,A.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,A.material.toneMapped=wt.getTransfer(g.colorSpace)!==Pt,g.matrixAutoUpdate===!0&&g.updateMatrix(),A.material.uniforms.uvTransform.value.copy(g.matrix),(l!==g||u!==g.version||d!==i.toneMapping)&&(A.material.needsUpdate=!0,l=g,u=g.version,d=i.toneMapping),A.layers.enableAll(),P.unshift(A,A.geometry,A.material,0,0,null))}function T(P,D){P.getRGB(rc,Gl(i)),t.buffers.color.setClear(rc.r,rc.g,rc.b,D,r)}function C(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(P,D=1){o.set(P),a=D,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(P){a=P,T(o,a)},render:v,addToRenderList:M,dispose:C}}function jg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(H,K,G,X,q){let Ae=!1,W=u(H,X,G,K);r!==W&&(r=W,c(r.object)),Ae=p(H,X,G,q),Ae&&f(H,X,G,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(Ae||o)&&(o=!1,C(H,K,G,X),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function A(){return i.createVertexArray()}function c(H){return i.bindVertexArray(H)}function l(H){return i.deleteVertexArray(H)}function u(H,K,G,X){let q=X.wireframe===!0,Ae=n[K.id];Ae===void 0&&(Ae={},n[K.id]=Ae);let W=H.isInstancedMesh===!0?H.id:0,fe=Ae[W];fe===void 0&&(fe={},Ae[W]=fe);let $=fe[G.id];$===void 0&&($={},fe[G.id]=$);let de=$[q];return de===void 0&&(de=d(A()),$[q]=de),de}function d(H){let K=[],G=[],X=[];for(let q=0;q<t;q++)K[q]=0,G[q]=0,X[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:G,attributeDivisors:X,object:H,attributes:{},index:null}}function p(H,K,G,X){let q=r.attributes,Ae=K.attributes,W=0,fe=G.getAttributes();for(let $ in fe)if(fe[$].location>=0){let Ee=q[$],Re=Ae[$];if(Re===void 0&&($==="instanceMatrix"&&H.instanceMatrix&&(Re=H.instanceMatrix),$==="instanceColor"&&H.instanceColor&&(Re=H.instanceColor)),Ee===void 0||Ee.attribute!==Re||Re&&Ee.data!==Re.data)return!0;W++}return r.attributesNum!==W||r.index!==X}function f(H,K,G,X){let q={},Ae=K.attributes,W=0,fe=G.getAttributes();for(let $ in fe)if(fe[$].location>=0){let Ee=Ae[$];Ee===void 0&&($==="instanceMatrix"&&H.instanceMatrix&&(Ee=H.instanceMatrix),$==="instanceColor"&&H.instanceColor&&(Ee=H.instanceColor));let Re={};Re.attribute=Ee,Ee&&Ee.data&&(Re.data=Ee.data),q[$]=Re,W++}r.attributes=q,r.attributesNum=W,r.index=X}function _(){let H=r.newAttributes;for(let K=0,G=H.length;K<G;K++)H[K]=0}function m(H){v(H,0)}function v(H,K){let G=r.newAttributes,X=r.enabledAttributes,q=r.attributeDivisors;G[H]=1,X[H]===0&&(i.enableVertexAttribArray(H),X[H]=1),q[H]!==K&&(i.vertexAttribDivisor(H,K),q[H]=K)}function M(){let H=r.newAttributes,K=r.enabledAttributes;for(let G=0,X=K.length;G<X;G++)K[G]!==H[G]&&(i.disableVertexAttribArray(G),K[G]=0)}function T(H,K,G,X,q,Ae,W){W===!0?i.vertexAttribIPointer(H,K,G,q,Ae):i.vertexAttribPointer(H,K,G,X,q,Ae)}function C(H,K,G,X){_();let q=X.attributes,Ae=G.getAttributes(),W=K.defaultAttributeValues;for(let fe in Ae){let $=Ae[fe];if($.location>=0){let de=q[fe];if(de===void 0&&(fe==="instanceMatrix"&&H.instanceMatrix&&(de=H.instanceMatrix),fe==="instanceColor"&&H.instanceColor&&(de=H.instanceColor)),de!==void 0){let Ee=de.normalized,Re=de.itemSize,st=e.get(de);if(st===void 0)continue;let ae=st.buffer,Ie=st.type,De=st.bytesPerElement,We=Ie===i.INT||Ie===i.UNSIGNED_INT||de.gpuType===wA;if(de.isInterleavedBufferAttribute){let Be=de.data,Oe=Be.isInterleavedBuffer===!0?Be.stride:Be.itemSize,dt=de.offset;if(Be.isInstancedInterleavedBuffer||Be.isInstancedBufferAttribute){for(let $e=0;$e<$.locationSize;$e++)v($.location+$e,Be.meshPerAttribute);H.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Be.meshPerAttribute*Be.count)}else for(let $e=0;$e<$.locationSize;$e++)m($.location+$e);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let $e=0;$e<$.locationSize;$e++)T($.location+$e,Re/$.locationSize,Ie,Ee,Oe*De,(dt+Re/$.locationSize*$e)*De,We)}else{if(de.isInstancedBufferAttribute){for(let Be=0;Be<$.locationSize;Be++)v($.location+Be,de.meshPerAttribute);H.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Be=0;Be<$.locationSize;Be++)m($.location+Be);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Be=0;Be<$.locationSize;Be++)T($.location+Be,Re/$.locationSize,Ie,Ee,Re*De,Re/$.locationSize*Be*De,We)}}else if(W!==void 0){let Ee=W[fe];if(Ee!==void 0)switch(Ee.length){case 2:i.vertexAttrib2fv($.location,Ee);break;case 3:i.vertexAttrib3fv($.location,Ee);break;case 4:i.vertexAttrib4fv($.location,Ee);break;default:i.vertexAttrib1fv($.location,Ee)}}}}M()}function P(){k();for(let H in n){let K=n[H];for(let G in K){let X=K[G];for(let q in X){let Ae=X[q];for(let W in Ae)l(Ae[W].object),delete Ae[W];delete X[q]}}delete n[H]}}function D(H){if(n[H.id]===void 0)return;let K=n[H.id];for(let G in K){let X=K[G];for(let q in X){let Ae=X[q];for(let W in Ae)l(Ae[W].object),delete Ae[W];delete X[q]}}delete n[H.id]}function g(H){for(let K in n){let G=n[K];for(let X in G){let q=G[X];if(q[H.id]===void 0)continue;let Ae=q[H.id];for(let W in Ae)l(Ae[W].object),delete Ae[W];delete q[H.id]}}}function S(H){for(let K in n){let G=n[K],X=H.isInstancedMesh===!0?H.id:0,q=G[X];if(q!==void 0){for(let Ae in q){let W=q[Ae];for(let fe in W)l(W[fe].object),delete W[fe];delete q[Ae]}delete G[X],Object.keys(G).length===0&&delete n[K]}}}function k(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:I,dispose:P,releaseStatesOfGeometry:D,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function $g(i,e,t){let n;function s(A){n=A}function r(A,c){i.drawArrays(n,A,c),t.update(c,n,1)}function o(A,c,l){l!==0&&(i.drawArraysInstanced(n,A,c,l),t.update(c,n,l))}function a(A,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,A,0,c,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function e1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==ni&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let S=g===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Tn&&g!==Dn&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function A(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",l=A(c);l!==c&&(ot("WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:m,maxAttributes:v,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:C,maxSamples:P,samples:D}}function t1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new yn,a=new ut,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=l(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,v=i.get(u);if(!s||f===null||f.length===0||r&&!m)r?l(null):c();else{let M=r?0:n,T=M*4,C=v.clippingState||null;A.value=C,C=l(f,d,T,p);for(let P=0;P!==T;++P)C[P]=t[P];v.clippingState=C,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){A.value!==t&&(A.value=t,A.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(u,d,p,f){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=A.value,f!==!0||m===null){let v=p+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<v)&&(m=new Float32Array(v));for(let T=0,C=p;T!==_;++T,C+=4)o.copy(u[T]).applyMatrix4(M,a),o.normal.toArray(m,C),m[C+3]=o.constant}A.value=m,A.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var hd=256,n1=3,i1=20,Rd=256,Id=16,s1=3,r1=new U,o1=new ke,_r=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ac(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=r1}=r,A=this._renderer;this._setSize(o);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=A.autoClear,d=A.autoClearColor,p=A.autoClearDepth,f=A.autoClearStencil,_=e.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,_===null&&(e.background=A.getClearColor(o1));let m=new fr(n,s,l);return m.position.copy(a),m.update(A,e),A.autoClear=u,A.autoClearColor=d,A.autoClearDepth=p,A.autoClearStencil=f,e.background=_,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hd,Po(e))}_fromTexture(e,t){e.mapping===Ii||e.mapping===$i?this._setSize(e.image.length===0?hd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ac(e,!1,!1),n=Math.log2(e)-n1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ac(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=a1(),this._integrationMaterial=A1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Id);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-s1)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let A=a>0?Math.log2(t)+.5*Math.log2(6/(Rd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=A,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=c1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function a1(){return br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rd}u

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
	`)}function A1(){return br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Id}},`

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
	`)}function c1(){return br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i1}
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
	`)}function l1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===bo||p===xo)if(e.has(d)){let f=e.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let _=new Bo(f.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===bo||p===xo,_=p===Ii||p===$i;if(f||_){let m=t.get(d),v=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return n===null&&(n=new _r(i)),m=f?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return f&&M&&M.height>0||_&&M&&A(M)?(n===null&&(n=new _r(i)),m=f?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",l),m.texture):null}}}return d}function a(d,p){return p===bo?d.mapping=Ii:p===xo&&(d.mapping=$i),d}function A(d){let p=0,f=6;for(let _=0;_<f;_++)d[_]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function l(d){let p=d.target;p.removeEventListener("dispose",l);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function h1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ai("WebGLRenderer: "+n+" extension not supported."),s}}}function u1(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){A(f.target)}function A(f){f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let _=r.get(f);_&&(e.remove(_),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function l(f){let _=f.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function u(f){let _=f.index,m=f.attributes.position,v=0;if(m===void 0)return;let M=_!==null?_.count:m.count-1,T=m.count>=65535?or:rr,C=new T(Math.ceil(M/3)*6,1),P=C.array;if(_!==null){let g=_.array;v=_.version;for(let S=0,k=0;S<M;S+=3){let I=g[S+0],H=g[S+1],K=g[S+2];P[k++]=I,P[k++]=H,P[k++]=H,P[k++]=K,P[k++]=K,P[k++]=I}}else{v=m.version;for(let g=0,S=0;g<M;g+=3){let k=g+0,I=g+1,H=g+2;P[S++]=k,P[S++]=I,P[S++]=I,P[S++]=H,P[S++]=H,P[S++]=k}}C.version=v;let D=r.get(f);D&&e.remove(D),r.set(f,C)}function d(f){let _=r.get(f);if(_){let m=f.index;m!==null&&_.version<m.version&&u(f)}else u(f);return r.get(f)}function p(){for(let f in s){let _=s[f].deref();_!==void 0&&A(_)}}return{get:c,update:l,getWireframeAttribute:d,dispose:p}}function d1(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function A(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),t.update(d,n,p))}function l(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let _=0;for(let m=0;m<p;m++)_+=d[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=A,this.renderInstances=c,this.renderMultiDraw=l}function f1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function p1(i,e,t){let n=new WeakMap,s=new Ut;function r(o,a,A){let c=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=l!==void 0?l.length:0,d=n.get(a);if(d===void 0||d.count!==u){let k=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",k)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;p===!0&&(T=1),f===!0&&(T=2),_===!0&&(T=3);let C=a.attributes.position.count*T,P=1;C>e.maxTextureSize&&(P=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let D=new Float32Array(C*P*4*u),g=new Wr(D,C,P,u);g.type=Dn,g.needsUpdate=!0;let S=T*4;for(let I=0;I<u;I++){let H=m[I],K=v[I],G=M[I],X=C*P*4*I;for(let q=0;q<H.count;q++){let Ae=q*S;p===!0&&(s.fromBufferAttribute(H,q),D[X+Ae+0]=s.x,D[X+Ae+1]=s.y,D[X+Ae+2]=s.z,D[X+Ae+3]=0),f===!0&&(s.fromBufferAttribute(K,q),D[X+Ae+4]=s.x,D[X+Ae+5]=s.y,D[X+Ae+6]=s.z,D[X+Ae+7]=0),_===!0&&(s.fromBufferAttribute(G,q),D[X+Ae+8]=s.x,D[X+Ae+9]=s.y,D[X+Ae+10]=s.z,D[X+Ae+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new xe(C,P)},n.set(a,d),a.addEventListener("dispose",k)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)A.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let f=a.morphTargetsRelative?1:1-p;A.getUniforms().setValue(i,"morphTargetBaseInfluence",f),A.getUniforms().setValue(i,"morphTargetInfluences",c)}A.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),A.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function m1(i,e,t,n,s){let r=new WeakMap;function o(c){let l=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",A)===!1&&c.addEventListener("dispose",A),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return d}function a(){r=new WeakMap}function A(c){let l=c.target;l.removeEventListener("dispose",A),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:a}}var g1={[wl]:"LINEAR_TONE_MAPPING",[_l]:"REINHARD_TONE_MAPPING",[bl]:"CINEON_TONE_MAPPING",[_o]:"ACES_FILMIC_TONE_MAPPING",[Cl]:"AGX_TONE_MAPPING",[yl]:"NEUTRAL_TONE_MAPPING",[xl]:"CUSTOM_TONE_MAPPING"};function v1(i,e,t,n,s,r){let o=new Un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,A=null,c=null,l=new Rt;l.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new _t([0,2,0,0,2,0],2));let u=new iA({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new lt(l,u),p=new go(-1,1,1,-1,0,1),f=null,_=null,m=!1,v,M=null,T=[],C=!1,P=performance.now();this.setSize=function(D,g){o.setSize(D,g),a!==null&&a.setSize(D,g),A!==null&&A.setSize(D,g);for(let S=0;S<T.length;S++){let k=T[S];k.setSize&&k.setSize(D,g)}},this.setEffects=function(D){T=D,C=T.length>0&&T[0].isRenderPass===!0;let g=o.width,S=o.height;T.length>0&&a===null&&(a=new Un(g,S,{type:ti,depthBuffer:!1,stencilBuffer:!1}),A=new Un(g,S,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let k=s===!0&&T.some(I=>I.needsDepthTexture===!0);k!==(o.depthTexture!==null)&&(k===!0&&c===null&&(c=new Di(g,S),r===!0&&(c.format=fi,c.type=ys)),o.dispose(),o.depthTexture=k?c:null,o.resolveDepthBuffer=k,o.storeMultisampledDepthBuffer=k);for(let I=0;I<T.length;I++){let H=T[I];H.setSize&&H.setSize(g,S),k&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(c)}},this.begin=function(D,g){if(m||D.toneMapping===di&&T.length===0)return!1;if(M=g,g!==null){let S=g.width,k=g.height;(o.width!==S||o.height!==k)&&this.setSize(S,k)}return C===!1&&D.setRenderTarget(o),v=D.toneMapping,D.toneMapping=di,!0},this.hasRenderPass=function(){return C},this.end=function(D){D.toneMapping=v,m=!0;let g=performance.now(),S=(g-P)/1e3;P=g;let k=o,I=a;for(let H=0;H<T.length;H++){let K=T[H];K.enabled!==!1&&(K.render(D,I,k,S),K.needsSwap!==!1&&(k=I,I=I===a?A:a))}if(f!==D.outputColorSpace||_!==D.toneMapping){f=D.outputColorSpace,_=D.toneMapping,u.defines={},wt.getTransfer(f)===Pt&&(u.defines.SRGB_TRANSFER="");let H=g1[_];H&&(u.defines[H]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=k.texture,D.setRenderTarget(M),D.render(d,p),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),A!==null&&A.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var Bd=new wn,Ud=new Di(1,1),Ld=new Zr(1),Nd=new Wr,zd=new Wa,Fd=new Xr,ud=[],dd=[],fd=new Float32Array(16),pd=new Float32Array(9),md=new Float32Array(4);function xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ud[s];if(r===void 0&&(r=new Float32Array(s),ud[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lc(i,e){let t=dd[e];t===void 0&&(t=new Int32Array(e),dd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function M1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function w1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function x1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;md.set(n),i.uniformMatrix2fv(this.addr,!1,md),on(t,n)}}function C1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;pd.set(n),i.uniformMatrix3fv(this.addr,!1,pd),on(t,n)}}function y1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;fd.set(n),i.uniformMatrix4fv(this.addr,!1,fd),on(t,n)}}function E1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function T1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function P1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function R1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function I1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function B1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function hc(i){return i.version===0&&(i.compareFunction=Nl,i.needsUpdate=!0),i}function U1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=hc(Ud):r=Bd,t.setTexture2D(e||r,s)}function L1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zd,s)}function N1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=hc(Ld):r=Fd,t.setTextureCube(e||r,s)}function z1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Nd,s)}function F1(i){switch(i){case 5126:return M1;case 35664:return w1;case 35665:return _1;case 35666:return b1;case 35674:return x1;case 35675:return C1;case 35676:return y1;case 5124:case 35670:return E1;case 35667:case 35671:return S1;case 35668:case 35672:return D1;case 35669:case 35673:return T1;case 5125:return P1;case 36294:return R1;case 36295:return I1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return L1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return z1}}function Q1(i,e){i.uniform1fv(this.addr,e)}function O1(i,e){let t=xr(e,this.size,2);i.uniform2fv(this.addr,t)}function k1(i,e){let t=xr(e,this.size,3);i.uniform3fv(this.addr,t)}function H1(i,e){let t=xr(e,this.size,4);i.uniform4fv(this.addr,t)}function G1(i,e){let t=xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function V1(i,e){let t=xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function W1(i,e){let t=xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Y1(i,e){i.uniform1iv(this.addr,e)}function J1(i,e){i.uniform2iv(this.addr,e)}function K1(i,e){i.uniform3iv(this.addr,e)}function X1(i,e){i.uniform4iv(this.addr,e)}function Z1(i,e){i.uniform1uiv(this.addr,e)}function q1(i,e){i.uniform2uiv(this.addr,e)}function j1(i,e){i.uniform3uiv(this.addr,e)}function $1(i,e){i.uniform4uiv(this.addr,e)}function ev(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=hc(Ud):o=Bd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function tv(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||zd,r[o])}function nv(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=hc(Ld):o=Fd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function iv(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Nd,r[o])}function sv(i){switch(i){case 5126:return Q1;case 35664:return O1;case 35665:return k1;case 35666:return H1;case 35674:return G1;case 35675:return V1;case 35676:return W1;case 5124:case 35670:return Y1;case 35667:case 35671:return J1;case 35668:case 35672:return K1;case 35669:case 35673:return X1;case 5125:return Z1;case 36294:return q1;case 36295:return j1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}var th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=F1(t.type)}},nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sv(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},jl=/(\w+)(\])?(\[|\.)?/g;function gd(i,e){i.seq.push(e),i.map[e.id]=e}function rv(i,e,t){let n=i.name,s=n.length;for(jl.lastIndex=0;;){let r=jl.exec(n),o=jl.lastIndex,a=r[1],A=r[2]==="]",c=r[3];if(A&&(a=a|0),c===void 0||c==="["&&o+2===s){gd(t,c===void 0?new th(a,i,e):new nh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new ih(a),gd(t,u)),t=u}}}var wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),A=e.getUniformLocation(t,a.name);rv(a,A,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],A=n[a.id];A.needsUpdate!==!1&&a.setValue(e,A.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function vd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ov=37297,av=0;function Av(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Md=new ut;function cv(i){wt._getMatrix(Md,wt.workingColorSpace,i);let e=`mat3( ${Md.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case Gr:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Av(i.getShaderSource(e),a)}else return r}function lv(i,e){let t=cv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hv={[wl]:"Linear",[_l]:"Reinhard",[bl]:"Cineon",[_o]:"ACESFilmic",[Cl]:"AgX",[yl]:"Neutral",[xl]:"Custom"};function uv(i,e){let t=hv[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oc=new U;function dv(){wt.getLuminanceCoefficients(oc);let i=oc.x.toFixed(4),e=oc.y.toFixed(4),t=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function pv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Io(i){return i!==""}function _d(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(i){return i.replace(gv,vv)}function vv(i,e){let t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sh(t)}var Mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xd(i){return i.replace(Mv,wv)}function wv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var _v={[wo]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function bv(i){return _v[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xv={[$i]:"ENVMAP_MODE_REFRACTION"};function Cv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yv={[Ml]:"ENVMAP_BLENDING_MULTIPLY",[Fu]:"ENVMAP_BLENDING_MIX",[Qu]:"ENVMAP_BLENDING_ADD"};function Ev(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yv[i.combine]||"ENVMAP_BLENDING_NONE"}function Sv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,A=bv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=Cv(t),u=Ev(t),d=fv(t),p=pv(r),f=s.createProgram(),_,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Io).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Io).join(`
`),m.length>0&&(m+=`
`)):(_=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),m=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+A:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?gt.tonemapping_pars_fragment:"",t.toneMapping!==di?uv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,lv("linearToOutputTexel",t.outputColorSpace),dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),o=sh(o),o=_d(o,t),o=bd(o,t),a=sh(a),a=_d(a,t),a=bd(a,t),o=xd(o),a=xd(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=v+_+o,T=v+m+a,C=vd(s,s.VERTEX_SHADER,M),P=vd(s,s.FRAGMENT_SHADER,T);s.attachShader(f,C),s.attachShader(f,P),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function D(I){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(f)||"",K=s.getShaderInfoLog(C)||"",G=s.getShaderInfoLog(P)||"",X=H.trim(),q=K.trim(),Ae=G.trim(),W=!0,fe=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,C,P);else{let $=wd(s,C,"vertex"),de=wd(s,P,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+$+`
`+de)}else X!==""?ot("WebGLProgram: Program Info Log:",X):(q===""||Ae==="")&&(fe=!1);fe&&(I.diagnostics={runnable:W,programLog:X,vertexShader:{log:q,prefix:_},fragmentShader:{log:Ae,prefix:m}})}s.deleteShader(C),s.deleteShader(P),g=new wr(s,f),S=mv(s,f)}let g;this.getUniforms=function(){return g===void 0&&D(this),g};let S;this.getAttributes=function(){return S===void 0&&D(this),S};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(f,ov)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=av++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=C,this.fragmentShader=P,this}var Dv=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oh(e),t.set(e,n)),n}},oh=class{constructor(e){this.id=Dv++,this.code=e,this.usedTimes=0}};function Tv(i){return i===es||i===Do||i===To}function Pv(i,e,t,n,s,r){let o=new Yr,a=new rh,A=new Set,c=[],l=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return A.add(g),g===0?"uv":`uv${g}`}function f(g,S,k,I,H,K){let G=I.fog,X=H.geometry,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,Ae=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,W=e.get(g.envMap||q,Ae),fe=d[g.type],$=n.precision;g.precision!==null&&($=n.getMaxPrecision(g.precision),$!==g.precision&&ot("WebGLProgram.getParameters:",g.precision,"not supported, using",$,"instead."));let de=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ee=de!==void 0?de.length:0,Re=0;X.morphAttributes.position!==void 0&&(Re=1),X.morphAttributes.normal!==void 0&&(Re=2),X.morphAttributes.color!==void 0&&(Re=3);let st,ae,Ie,De;if(fe){let re=mi[fe];st=re.vertexShader,ae=re.fragmentShader}else{st=g.vertexShader,ae=g.fragmentShader;let re=a.getVertexShaderStage(g),ue=a.getFragmentShaderStage(g);a.update(g,re,ue),Ie=re.id,De=ue.id}let We=i.getRenderTarget(),Be=i.state.buffers.depth.getReversed(),Oe=H.isInstancedMesh===!0,dt=H.isBatchedMesh===!0,$e=!!g.map,nt=!!g.matcap,we=!!W,N=we&&W.isPMREMTexture===!0,J=!!g.aoMap,Q=!!g.lightMap,Y=!!g.bumpMap&&g.wireframe===!1,oe=!!g.normalMap,ge=!!g.displacementMap,_e=!!g.emissiveMap,Ue=!!g.metalnessMap,Le=!!g.roughnessMap,Ye=g.anisotropy>0,F=g.clearcoat>0,Ke=g.diffuseRoughness>0,Qe=g.dispersion>0,tt=g.retroreflectivity>0,Me=g.iridescence>0,ht=g.sheen>0,Ve=g.transmission>0,je=Ye&&!!g.anisotropyMap,R=F&&!!g.clearcoatMap,x=F&&!!g.clearcoatNormalMap,Z=F&&!!g.clearcoatRoughnessMap,me=Ke&&!!g.diffuseRoughnessMap,he=Me&&!!g.iridescenceMap,Ce=Me&&!!g.iridescenceThicknessMap,Pe=ht&&!!g.sheenColorMap,le=ht&&!!g.sheenRoughnessMap,ee=!!g.specularMap,ye=!!g.specularColorMap,w=!!g.specularIntensityMap,h=Ve&&!!g.transmissionMap,b=Ve&&!!g.thicknessMap,E=!!g.gradientMap,B=!!g.alphaMap,L=g.alphaTest>0,z=!!g.alphaHash,j=!!g.extensions,O=di;g.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(O=i.toneMapping);let ie=N?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,ne={shaderID:fe,shaderType:g.type,shaderName:g.name,vertexShader:st,fragmentShader:ae,defines:g.defines,customVertexShaderID:Ie,customFragmentShaderID:De,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:$,batching:dt,batchingColor:dt&&H._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&H.instanceColor!==null,instancingMorph:Oe&&H.morphTexture!==null,outputColorSpace:We===null?i.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:$e,matcap:nt,envMap:we,envMapMode:we&&W.mapping,envMapPMREM:N,envMapMaxLod:N?ie.length-1:null,envMapSize:N?ie[0].width:null,aoMap:J,lightMap:Q,bumpMap:Y,normalMap:oe,displacementMap:ge,emissiveMap:_e,normalMapObjectSpace:oe&&g.normalMapType===Hu,normalMapTangentSpace:oe&&g.normalMapType===ic,packedNormalMap:oe&&g.normalMapType===ic&&Tv(g.normalMap.format),metalnessMap:Ue,roughnessMap:Le,anisotropy:Ye,anisotropyMap:je,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:x,clearcoatRoughnessMap:Z,diffuseRoughness:Ke,diffuseRoughnessMap:me,dispersion:Qe,retroreflection:tt,iridescence:Me,iridescenceMap:he,iridescenceThicknessMap:Ce,sheen:ht,sheenColorMap:Pe,sheenRoughnessMap:le,specularMap:ee,specularColorMap:ye,specularIntensityMap:w,transmission:Ve,transmissionMap:h,thicknessMap:b,gradientMap:E,opaque:g.transparent===!1&&g.blending===gr&&g.alphaToCoverage===!1,alphaMap:B,alphaTest:L,alphaHash:z,combine:g.combine,mapUv:$e&&p(g.map.channel),aoMapUv:J&&p(g.aoMap.channel),lightMapUv:Q&&p(g.lightMap.channel),bumpMapUv:Y&&p(g.bumpMap.channel),normalMapUv:oe&&p(g.normalMap.channel),displacementMapUv:ge&&p(g.displacementMap.channel),emissiveMapUv:_e&&p(g.emissiveMap.channel),metalnessMapUv:Ue&&p(g.metalnessMap.channel),roughnessMapUv:Le&&p(g.roughnessMap.channel),anisotropyMapUv:je&&p(g.anisotropyMap.channel),clearcoatMapUv:R&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:he&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:le&&p(g.sheenRoughnessMap.channel),specularMapUv:ee&&p(g.specularMap.channel),specularColorMapUv:ye&&p(g.specularColorMap.channel),specularIntensityMapUv:w&&p(g.specularIntensityMap.channel),transmissionMapUv:h&&p(g.transmissionMap.channel),thicknessMapUv:b&&p(g.thicknessMap.channel),alphaMapUv:B&&p(g.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(oe||Ye),vertexNormals:!!X.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!X.attributes.uv&&($e||B),fog:!!G,useFog:g.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||X.attributes.normal===void 0&&oe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Be,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Re,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:K.filter(re=>re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:O,decodeVideoTexture:$e&&g.map.isVideoTexture===!0&&wt.getTransfer(g.map.colorSpace)===Pt,decodeVideoTextureEmissive:_e&&g.emissiveMap.isVideoTexture===!0&&wt.getTransfer(g.emissiveMap.colorSpace)===Pt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===sn,flipSided:g.side===jt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:j&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(j&&g.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ne.vertexUv1s=A.has(1),ne.vertexUv2s=A.has(2),ne.vertexUv3s=A.has(3),A.clear(),ne}function _(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let k in g.defines)S.push(k),S.push(g.defines[k]);return g.isRawShaderMaterial===!1&&(m(S,g),v(S,g)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function v(g,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function M(g){let S=d[g.type],k;if(S){let I=mi[S];k=rd.clone(I.uniforms)}else k=g.uniforms;return k}function T(g,S){let k=l.get(S);return k!==void 0?++k.usedTimes:(k=new Sv(i,S,g,s),c.push(k),l.set(S,k)),k}function C(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),l.delete(g.cacheKey),g.destroy()}}function P(g){a.remove(g)}function D(){a.dispose()}return{getParameters:f,getProgramCacheKey:_,getUniforms:M,acquireProgram:T,releaseProgram:C,releaseShaderCache:P,programs:c,dispose:D}}function Rv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,A){i.get(o)[a]=A}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Iv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function yd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ed(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,f,_,m,v){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:p,material:f,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:v},i[e]=M):(M.id=d.id,M.object=d,M.geometry=p,M.material=f,M.materialVariant=o(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=m,M.group=v),e++,M}function A(d,p,f,_,m,v,M){M.reversedDepth===!0&&(m=-m);let T=a(d,p,f,_,m,v);f.transmission>0?n.push(T):f.transparent===!0?s.push(T):t.push(T)}function c(d,p,f,_,m,v){let M=a(d,p,f,_,m,v);f.transmission>0?n.unshift(M):f.transparent===!0?s.unshift(M):t.unshift(M)}function l(d,p){t.length>1&&t.sort(d||Iv),n.length>1&&n.sort(p||yd),s.length>1&&s.sort(p||yd)}function u(){for(let d=e,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:A,unshift:c,finish:u,sort:l}}function Bv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ed,i.set(n,[o])):s>=r.length?(o=new Ed,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Uv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new ke};break;case"SpotLight":t={position:new U,direction:new U,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Lv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Nv=0;function zv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Fv(i){let e=new Uv,t=Lv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new mt,o=new mt;function a(c){let l=0,u=0,d=0,p=0,f=0,_=0,m=0,v=0,M=0,T=0,C=0,P=0,D=0,g=0,S=0,k=0;c.sort(zv);for(let H=0,K=c.length;H<K;H++){let G=c[H],X=G.color,q=G.intensity,Ae=G.distance,W=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===es?W=G.shadow.map.texture:W=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)l+=X.r*q,u+=X.g*q,d+=X.b*q;else if(G.isSunLight){let fe=e.get(G);if(fe.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let $=G.shadow,de=t.get(G);de.shadowIntensity=$.intensity,de.shadowBias=$.bias,de.shadowNormalBias=$.normalBias,de.shadowRadius=$.radius,de.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[f]=de,n.sunShadowMap[f]=W;let Ee=$.getViewportCount();for(let Re=0;Re<Ee;Re++)n.sunShadowMatrix[_+Re]=$.getMatrix(Re),n.sunShadowCascade[_+Re]=$._cascadeData[Re];_+=Ee,f++}n.sun[p]=fe,p++}else if(G.isDirectionalLight){let fe=e.get(G);if(fe.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let $=G.shadow,de=t.get(G);de.shadowIntensity=$.intensity,de.shadowBias=$.bias,de.shadowNormalBias=$.normalBias,de.shadowRadius=$.radius,de.shadowMapSize=$.mapSize,n.directionalShadow[m]=de,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=G.shadow.matrix,P++}n.directional[m]=fe,m++}else if(G.isSpotLight){let fe=e.get(G);fe.position.setFromMatrixPosition(G.matrixWorld),fe.color.copy(X).multiplyScalar(q),fe.distance=Ae,fe.coneCos=Math.cos(G.angle),fe.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),fe.decay=G.decay,n.spot[M]=fe;let $=G.shadow;if(G.map&&(n.spotLightMap[S]=G.map,S++,$.updateMatrices(G),G.castShadow&&k++),n.spotLightMatrix[M]=$.matrix,G.castShadow){let de=t.get(G);de.shadowIntensity=$.intensity,de.shadowBias=$.bias,de.shadowNormalBias=$.normalBias,de.shadowRadius=$.radius,de.shadowMapSize=$.mapSize,n.spotShadow[M]=de,n.spotShadowMap[M]=W,g++}M++}else if(G.isRectAreaLight){let fe=e.get(G);fe.color.copy(X).multiplyScalar(q),fe.halfWidth.set(G.width*.5,0,0),fe.halfHeight.set(0,G.height*.5,0),n.rectArea[T]=fe,T++}else if(G.isPointLight){let fe=e.get(G);if(fe.color.copy(G.color).multiplyScalar(G.intensity),fe.distance=G.distance,fe.decay=G.decay,G.castShadow){let $=G.shadow,de=t.get(G);de.shadowIntensity=$.intensity,de.shadowBias=$.bias,de.shadowNormalBias=$.normalBias,de.shadowRadius=$.radius,de.shadowMapSize=$.mapSize,de.shadowCameraNear=$.camera.near,de.shadowCameraFar=$.camera.far,n.pointShadow[v]=de,n.pointShadowMap[v]=W,n.pointShadowMatrix[v]=G.shadow.matrix,D++}n.point[v]=fe,v++}else if(G.isHemisphereLight){let fe=e.get(G);fe.skyColor.copy(G.color).multiplyScalar(q),fe.groundColor.copy(G.groundColor).multiplyScalar(q),n.hemi[C]=fe,C++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.sunLength!==p||I.directionalLength!==m||I.pointLength!==v||I.spotLength!==M||I.rectAreaLength!==T||I.hemiLength!==C||I.numSunShadows!==f||I.numDirectionalShadows!==P||I.numPointShadows!==D||I.numSpotShadows!==g||I.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=m,n.spot.length=M,n.rectArea.length=T,n.point.length=v,n.hemi.length=C,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-k,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=k,I.sunLength=p,I.directionalLength=m,I.pointLength=v,I.spotLength=M,I.rectAreaLength=T,I.hemiLength=C,I.numSunShadows=f,I.numDirectionalShadows=P,I.numPointShadows=D,I.numSpotShadows=g,I.numSpotMaps=S,n.version=Nv++)}function A(c,l){let u=0,d=0,p=0,f=0,_=0,m=0,v=l.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let C=c[M];if(C.isSunLight){let P=n.sun[u];P.direction.setFromMatrixPosition(C.matrixWorld),P.direction.transformDirection(v),u++}else if(C.isDirectionalLight){let P=n.directional[d];P.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(v),d++}else if(C.isSpotLight){let P=n.spot[f];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(v),P.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(v),f++}else if(C.isRectAreaLight){let P=n.rectArea[_];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(v),o.identity(),r.copy(C.matrixWorld),r.premultiply(v),o.extractRotation(r),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),_++}else if(C.isPointLight){let P=n.point[p];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(v),p++}else if(C.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(C.matrixWorld),P.direction.transformDirection(v),m++}}}return{setup:a,setupView:A,state:n}}function Sd(i){let e=new Fv(i),t=[],n=[],s=[];function r(u){l.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function A(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:A,setupLightsView:c,pushLight:o,pushShadow:a}}function Qv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Sd(i),e.set(s,[a])):r>=o.length?(a=new Sd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Hv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Gv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Dd=new mt,Ro=new U,$l=new U;function Vv(i,e,t){let n=new Vi,s=new xe,r=new xe,o=new Ut,a=new sA,A=new rA,c={},l=t.maxTextureSize,u={[qi]:jt,[jt]:qi,[sn]:sn},d=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:Ov,fragmentShader:kv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Rt;f.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new lt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wo;let v=this.type;this.render=function(D,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||D.length===0)return;this.type===vA&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wo);let k=i.getRenderTarget(),I=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),K=i.state;K.setBlending(bs),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let G=v!==this.type;G&&g.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(q=>q.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,q=D.length;X<q;X++){let Ae=D[X],W=Ae.shadow;if(W===void 0){ot("WebGLShadowMap:",Ae,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let fe=W.getFrameExtents();s.multiply(fe),r.copy(W.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/fe.x),s.x=r.x*fe.x,W.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/fe.y),s.y=r.y*fe.y,W.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=$,W.map===null||G===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===mr){if(Ae.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Un(s.x,s.y,{format:es,type:ti,minFilter:En,magFilter:En,generateMipmaps:!1}),W.map.texture.name=Ae.name+".shadowMap",W.map.depthTexture=new Di(s.x,s.y,Dn),W.map.depthTexture.name=Ae.name+".shadowMapDepth",W.map.depthTexture.format=ci,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Vt,W.map.depthTexture.magFilter=Vt}else Ae.isPointLight?(W.map=new Bo(s.x),W.map.depthTexture=new Zr(s.x,ei)):(W.map=new Un(s.x,s.y),W.map.depthTexture=new Di(s.x,s.y,ei)),W.map.depthTexture.name=Ae.name+".shadowMap",W.map.depthTexture.format=ci,this.type===wo?(W.map.depthTexture.compareFunction=$?Ll:Ul,W.map.depthTexture.minFilter=En,W.map.depthTexture.magFilter=En):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Vt,W.map.depthTexture.magFilter=Vt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let de=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Ae.isPointLight!==!0&&W.updateMatrices(Ae,S);let Ee=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let Re=0;Re<de;Re++){let st=W.getCamera(Re);if(Ae.isPointLight){let ae=W.camera,Ie=W.matrix,De=Ae.distance||ae.far;De!==ae.far&&(ae.far=De,ae.updateProjectionMatrix()),Ro.setFromMatrixPosition(Ae.matrixWorld),ae.position.copy(Ro),$l.copy(ae.position),$l.add(Hv[Re]),ae.up.copy(Gv[Re]),ae.lookAt($l),ae.updateMatrixWorld(),Ie.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Dd.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Dd,ae.coordinateSystem,ae.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Re),i.clear();else{Re===0&&(i.setRenderTarget(W.map),i.clear());let ae=W.getViewport(Re);o.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),K.viewport(o)}n=W.getFrustum(Re),C(g,S,st,Ae,Ee,this.type)}W.isPointLightShadow!==!0&&this.type===mr&&M(W,S),W.needsUpdate=!1}v=this.type,m.needsUpdate=!1,i.setRenderTarget(k,I,H)};function M(D,g){let S=e.update(_);d.defines.VSM_SAMPLES!==D.blurSamples&&(d.defines.VSM_SAMPLES=D.blurSamples,p.defines.VSM_SAMPLES=D.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),D.mapPass===null?D.mapPass=new Un(s.x,s.y,{format:es,type:ti}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),d.uniforms.shadow_pass.value=D.map.depthTexture,d.uniforms.resolution.value.set(D.map.width,D.map.height),d.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(g,null,S,d,_,null),p.uniforms.shadow_pass.value=D.mapPass.texture,p.uniforms.resolution.value.set(D.map.width,D.map.height),p.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(g,null,S,p,_,null)}function T(D,g,S,k){let I=null,H=S.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(H!==void 0)I=H;else if(I=S.isPointLight===!0?A:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let K=I.uuid,G=g.uuid,X=c[K];X===void 0&&(X={},c[K]=X);let q=X[G];q===void 0&&(q=I.clone(),X[G]=q,g.addEventListener("dispose",P)),I=q}if(I.visible=g.visible,I.wireframe=g.wireframe,k===mr?I.side=g.shadowSide!==null?g.shadowSide:g.side:I.side=g.shadowSide!==null?g.shadowSide:u[g.side],I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let K=i.properties.get(I);K.light=S}return I}function C(D,g,S,k,I,H){if(D.visible===!1)return;if(D.layers.test(I)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&H===mr)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,D.matrixWorld);let X=e.update(D),q=D.material;if(Array.isArray(q)){let Ae=X.groups;for(let W=0,fe=Ae.length;W<fe;W++){let $=Ae[W],de=q[$.materialIndex];if(de&&de.visible){let Ee=T(D,de,k,H);D.onBeforeShadow(i,D,g,S,X,Ee,$),i.renderBufferDirect(S,null,X,Ee,D,$),D.onAfterShadow(i,D,g,S,X,Ee,$)}}}else if(q.visible){let Ae=T(D,q,k,H);D.onBeforeShadow(i,D,g,S,X,Ae,null),i.renderBufferDirect(S,null,X,Ae,D,null),D.onAfterShadow(i,D,g,S,X,Ae,null)}}let G=D.children;for(let X=0,q=G.length;X<q;X++)C(G[X],g,S,k,I,H)}function P(D){D.target.removeEventListener("dispose",P);for(let S in c){let k=c[S],I=D.target.uuid;I in k&&(k[I].dispose(),delete k[I])}}}function Wv(i,e){function t(){let h=!1,b=new Ut,E=null,B=new Ut(0,0,0,0);return{setMask:function(L){E!==L&&!h&&(i.colorMask(L,L,L,L),E=L)},setLocked:function(L){h=L},setClear:function(L,z,j,O,ie){ie===!0&&(L*=O,z*=O,j*=O),b.set(L,z,j,O),B.equals(b)===!1&&(i.clearColor(L,z,j,O),B.copy(b))},reset:function(){h=!1,E=null,B.set(-1,0,0,0)}}}function n(){let h=!1,b=!1,E=null,B=null,L=null;return{setReversed:function(z){if(b!==z){let j=e.get("EXT_clip_control");z?j.clipControlEXT(j.LOWER_LEFT_EXT,j.ZERO_TO_ONE_EXT):j.clipControlEXT(j.LOWER_LEFT_EXT,j.NEGATIVE_ONE_TO_ONE_EXT),b=z;let O=L;L=null,this.setClear(O)}},getReversed:function(){return b},setTest:function(z){z?Be(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(z){E!==z&&!h&&(i.depthMask(z),E=z)},setFunc:function(z){if(b&&(z=ju[z]),B!==z){switch(z){case Ua:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case za:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Qa:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}B=z}},setLocked:function(z){h=z},setClear:function(z){L!==z&&(L=z,b&&(z=1-z),i.clearDepth(z))},reset:function(){h=!1,E=null,B=null,L=null,b=!1}}}function s(){let h=!1,b=null,E=null,B=null,L=null,z=null,j=null,O=null,ie=null;return{setTest:function(ne){h||(ne?Be(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(ne){b!==ne&&!h&&(i.stencilMask(ne),b=ne)},setFunc:function(ne,re,ue){(E!==ne||B!==re||L!==ue)&&(i.stencilFunc(ne,re,ue),E=ne,B=re,L=ue)},setOp:function(ne,re,ue){(z!==ne||j!==re||O!==ue)&&(i.stencilOp(ne,re,ue),z=ne,j=re,O=ue)},setLocked:function(ne){h=ne},setClear:function(ne){ie!==ne&&(i.clearStencil(ne),ie=ne)},reset:function(){h=!1,b=null,E=null,B=null,L=null,z=null,j=null,O=null,ie=null}}}let r=new t,o=new n,a=new s,A={},c=new WeakMap,l={},u={},d={},p=new WeakMap,f=[],_=null,m=!1,v=null,M=null,T=null,C=null,P=null,D=null,g=null,S=new ke(0,0,0),k=0,I=!1,H=null,K=null,G=null,X=null,q=null,Ae=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,fe=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec($)[1]),W=fe>=1):$.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),W=fe>=2);let de=null,Ee={},Re=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),ae=new Ut().fromArray(Re),Ie=new Ut().fromArray(st);function De(h,b,E,B){let L=new Uint8Array(4),z=i.createTexture();i.bindTexture(h,z),i.texParameteri(h,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(h,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let j=0;j<E;j++)h===i.TEXTURE_3D||h===i.TEXTURE_2D_ARRAY?i.texImage3D(b,0,i.RGBA,1,1,B,0,i.RGBA,i.UNSIGNED_BYTE,L):i.texImage2D(b+j,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,L);return z}let We={};We[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),We[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),We[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Be(i.DEPTH_TEST),o.setFunc(qs),oe(!1),ge(fl),Be(i.CULL_FACE),Q(bs);function Be(h){l[h]!==!0&&(i.enable(h),l[h]=!0)}function Oe(h){l[h]!==!1&&(i.disable(h),l[h]=!1)}function dt(h,b){return h===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===b&&d[i.READ_FRAMEBUFFER]===b?!1:(i.bindFramebuffer(i.FRAMEBUFFER,b),d[i.DRAW_FRAMEBUFFER]=b,d[i.READ_FRAMEBUFFER]=b,!0):d[h]===b?!1:(i.bindFramebuffer(h,b),d[h]=b,!0)}function $e(h){return h===i.FRAMEBUFFER&&(h=i.DRAW_FRAMEBUFFER),d[h]||null}function nt(h,b){let E=f,B=!1;if(h){E=p.get(b),E===void 0&&(E=[],p.set(b,E));let L=h.textures;if(E.length!==L.length||E[0]!==i.COLOR_ATTACHMENT0){for(let z=0,j=L.length;z<j;z++)E[z]=i.COLOR_ATTACHMENT0+z;E.length=L.length,B=!0}}else E[0]!==i.BACK&&(E[0]=i.BACK,B=!0);B&&i.drawBuffers(E)}function we(h){return _!==h?(i.useProgram(h),_=h,!0):!1}let N={[xs]:i.FUNC_ADD,[_u]:i.FUNC_SUBTRACT,[bu]:i.FUNC_REVERSE_SUBTRACT};N[xu]=i.MIN,N[Cu]=i.MAX;let J={[yu]:i.ZERO,[Eu]:i.ONE,[Su]:i.SRC_COLOR,[gl]:i.SRC_ALPHA,[Bu]:i.SRC_ALPHA_SATURATE,[Ru]:i.DST_COLOR,[Tu]:i.DST_ALPHA,[Du]:i.ONE_MINUS_SRC_COLOR,[vl]:i.ONE_MINUS_SRC_ALPHA,[Iu]:i.ONE_MINUS_DST_COLOR,[Pu]:i.ONE_MINUS_DST_ALPHA,[Uu]:i.CONSTANT_COLOR,[Lu]:i.ONE_MINUS_CONSTANT_COLOR,[Nu]:i.CONSTANT_ALPHA,[zu]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(h,b,E,B,L,z,j,O,ie,ne){if(h===bs){m===!0&&(Oe(i.BLEND),m=!1);return}if(m===!1&&(Be(i.BLEND),m=!0),h!==wu){if(h!==v||ne!==I){if((M!==xs||P!==xs)&&(i.blendEquation(i.FUNC_ADD),M=xs,P=xs),ne)switch(h){case gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFunc(i.ONE,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ml:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",h);break}else switch(h){case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pl:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ml:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",h);break}T=null,C=null,D=null,g=null,S.set(0,0,0),k=0,v=h,I=ne}return}L=L||b,z=z||E,j=j||B,(b!==M||L!==P)&&(i.blendEquationSeparate(N[b],N[L]),M=b,P=L),(E!==T||B!==C||z!==D||j!==g)&&(i.blendFuncSeparate(J[E],J[B],J[z],J[j]),T=E,C=B,D=z,g=j),(O.equals(S)===!1||ie!==k)&&(i.blendColor(O.r,O.g,O.b,ie),S.copy(O),k=ie),v=h,I=!1}function Y(h,b){h.side===sn?Oe(i.CULL_FACE):Be(i.CULL_FACE);let E=h.side===jt;b&&(E=!E),oe(E),h.blending===gr&&h.transparent===!1?Q(bs):Q(h.blending,h.blendEquation,h.blendSrc,h.blendDst,h.blendEquationAlpha,h.blendSrcAlpha,h.blendDstAlpha,h.blendColor,h.blendAlpha,h.premultipliedAlpha),o.setFunc(h.depthFunc),o.setTest(h.depthTest),o.setMask(h.depthWrite),r.setMask(h.colorWrite);let B=h.stencilWrite;a.setTest(B),B&&(a.setMask(h.stencilWriteMask),a.setFunc(h.stencilFunc,h.stencilRef,h.stencilFuncMask),a.setOp(h.stencilFail,h.stencilZFail,h.stencilZPass)),Ue(h.polygonOffset,h.polygonOffsetFactor,h.polygonOffsetUnits),h.alphaToCoverage===!0?Be(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(h){H!==h&&(h?i.frontFace(i.CW):i.frontFace(i.CCW),H=h)}function ge(h){h!==vu?(Be(i.CULL_FACE),h!==K&&(h===fl?i.cullFace(i.BACK):h===Mu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),K=h}function _e(h){h!==G&&(W&&i.lineWidth(h),G=h)}function Ue(h,b,E){h?(Be(i.POLYGON_OFFSET_FILL),(X!==b||q!==E)&&(X=b,q=E,o.getReversed()&&(b=-b,E=-E),i.polygonOffset(b,E))):Oe(i.POLYGON_OFFSET_FILL)}function Le(h){h?Be(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function Ye(h){h===void 0&&(h=i.TEXTURE0+Ae-1),de!==h&&(i.activeTexture(h),de=h)}function F(h,b,E){E===void 0&&(de===null?E=i.TEXTURE0+Ae-1:E=de);let B=Ee[E];B===void 0&&(B={type:void 0,texture:void 0},Ee[E]=B),(B.type!==h||B.texture!==b)&&(de!==E&&(i.activeTexture(E),de=E),i.bindTexture(h,b||We[h]),B.type=h,B.texture=b)}function Ke(){let h=Ee[de];h!==void 0&&h.type!==void 0&&(i.bindTexture(h.type,null),h.type=void 0,h.texture=void 0)}function Qe(){try{i.compressedTexImage2D(...arguments)}catch(h){at("WebGLState:",h)}}function tt(){try{i.compressedTexImage3D(...arguments)}catch(h){at("WebGLState:",h)}}function Me(){try{i.texSubImage2D(...arguments)}catch(h){at("WebGLState:",h)}}function ht(){try{i.texSubImage3D(...arguments)}catch(h){at("WebGLState:",h)}}function Ve(){try{i.compressedTexSubImage2D(...arguments)}catch(h){at("WebGLState:",h)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(h){at("WebGLState:",h)}}function R(){try{i.texStorage2D(...arguments)}catch(h){at("WebGLState:",h)}}function x(){try{i.texStorage3D(...arguments)}catch(h){at("WebGLState:",h)}}function Z(){try{i.texImage2D(...arguments)}catch(h){at("WebGLState:",h)}}function me(){try{i.texImage3D(...arguments)}catch(h){at("WebGLState:",h)}}function he(h){return u[h]!==void 0?u[h]:i.getParameter(h)}function Ce(h,b){u[h]!==b&&(i.pixelStorei(h,b),u[h]=b)}function Pe(h){ae.equals(h)===!1&&(i.scissor(h.x,h.y,h.z,h.w),ae.copy(h))}function le(h){Ie.equals(h)===!1&&(i.viewport(h.x,h.y,h.z,h.w),Ie.copy(h))}function ee(h,b){let E=c.get(b);E===void 0&&(E=new WeakMap,c.set(b,E));let B=E.get(h);B===void 0&&(B=i.getUniformBlockIndex(b,h.name),i.uniformBlockBinding(b,B,B),E.set(h,B))}function ye(h,b,E){let L=c.get(b).get(h);A[L]!==E&&(i.bindBufferBase(i.UNIFORM_BUFFER,L,E),A[L]=E)}function w(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},u={},de=null,Ee={},d={},A={},p=new WeakMap,f=[],_=null,m=!1,v=null,M=null,T=null,C=null,P=null,D=null,g=null,S=new ke(0,0,0),k=0,I=!1,H=null,K=null,G=null,X=null,q=null,ae.set(0,0,i.canvas.width,i.canvas.height),Ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Be,disable:Oe,bindFramebuffer:dt,getBoundFramebuffer:$e,drawBuffers:nt,useProgram:we,setBlending:Q,setMaterial:Y,setFlipSided:oe,setCullFace:ge,setLineWidth:_e,setPolygonOffset:Ue,setScissorTest:Le,activeTexture:Ye,bindTexture:F,unbindTexture:Ke,compressedTexImage2D:Qe,compressedTexImage3D:tt,texImage2D:Z,texImage3D:me,pixelStorei:Ce,getParameter:he,updateUBOMapping:ee,uniformBlockBinding:ye,texStorage2D:R,texStorage3D:x,texSubImage2D:Me,texSubImage3D:ht,compressedTexSubImage2D:Ve,compressedTexSubImage3D:je,scissor:Pe,viewport:le,reset:w}}function Yv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,l=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,_=new FinalizationRegistry(R=>f.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,x){return m?new OffscreenCanvas(R,x):er("canvas")}function M(R,x,Z){let me=1,he=je(R);if((he.width>Z||he.height>Z)&&(me=Z/Math.max(he.width,he.height)),me<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Ce=Math.floor(me*he.width),Pe=Math.floor(me*he.height);d===void 0&&(d=v(Ce,Pe));let le=x?v(Ce,Pe):d;return le.width=Ce,le.height=Pe,le.getContext("2d").drawImage(R,0,0,Ce,Pe),ot("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Ce+"x"+Pe+")."),le}else return"data"in R&&ot("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),R;return R}function T(R){return R.type===Dn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function C(R){i.generateMipmap(R)}function P(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(R,x,Z,me,he,Ce=!1){if(R!==null){if(i[R]!==void 0)return i[R];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Pe;me&&(Pe=e.get("EXT_texture_norm16"),Pe||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=x;if(x===i.RED&&(Z===i.FLOAT&&(le=i.R32F),Z===i.HALF_FLOAT&&(le=i.R16F),Z===i.UNSIGNED_BYTE&&(le=i.R8),Z===i.UNSIGNED_SHORT&&Pe&&(le=Pe.R16_EXT),Z===i.SHORT&&Pe&&(le=Pe.R16_SNORM_EXT)),x===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(le=i.R8UI),Z===i.UNSIGNED_SHORT&&(le=i.R16UI),Z===i.UNSIGNED_INT&&(le=i.R32UI),Z===i.BYTE&&(le=i.R8I),Z===i.SHORT&&(le=i.R16I),Z===i.INT&&(le=i.R32I)),x===i.RG&&(Z===i.FLOAT&&(le=i.RG32F),Z===i.HALF_FLOAT&&(le=i.RG16F),Z===i.UNSIGNED_BYTE&&(le=i.RG8),Z===i.UNSIGNED_SHORT&&Pe&&(le=Pe.RG16_EXT),Z===i.SHORT&&Pe&&(le=Pe.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(le=i.RG8UI),Z===i.UNSIGNED_SHORT&&(le=i.RG16UI),Z===i.UNSIGNED_INT&&(le=i.RG32UI),Z===i.BYTE&&(le=i.RG8I),Z===i.SHORT&&(le=i.RG16I),Z===i.INT&&(le=i.RG32I)),x===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(le=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(le=i.RGB16UI),Z===i.UNSIGNED_INT&&(le=i.RGB32UI),Z===i.BYTE&&(le=i.RGB8I),Z===i.SHORT&&(le=i.RGB16I),Z===i.INT&&(le=i.RGB32I)),x===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),Z===i.UNSIGNED_INT&&(le=i.RGBA32UI),Z===i.BYTE&&(le=i.RGBA8I),Z===i.SHORT&&(le=i.RGBA16I),Z===i.INT&&(le=i.RGBA32I)),x===i.RGB&&(Z===i.UNSIGNED_SHORT&&Pe&&(le=Pe.RGB16_EXT),Z===i.SHORT&&Pe&&(le=Pe.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(le=i.R11F_G11F_B10F)),x===i.RGBA){let ee=Ce?Gr:wt.getTransfer(he);Z===i.FLOAT&&(le=i.RGBA32F),Z===i.HALF_FLOAT&&(le=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(le=ee===Pt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Pe&&(le=Pe.RGBA16_EXT),Z===i.SHORT&&Pe&&(le=Pe.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function g(R,x){let Z;return R?x===null||x===ei||x===ys?Z=i.DEPTH24_STENCIL8:x===Dn?Z=i.DEPTH32F_STENCIL8:x===vr&&(Z=i.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ei||x===ys?Z=i.DEPTH_COMPONENT24:x===Dn?Z=i.DEPTH_COMPONENT32F:x===vr&&(Z=i.DEPTH_COMPONENT16),Z}function S(R,x){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Vt&&R.minFilter!==En?Math.log2(Math.max(x.width,x.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?x.mipmaps.length:1}function k(R){let x=new WeakRef(R);n.get(R).__ref=x,f.add(x),_.register(R,x,x)}function I(R){let x=n.get(R).__ref;x!==void 0&&(f.delete(x),_.unregister(x))}function H(R){G(R.target)}function K(R){X(R.target)}function G(R){R.removeEventListener("dispose",H),I(R),Ae(R),R.isVideoTexture&&l.delete(R),R.isHTMLTexture&&u.delete(R)}function X(R){R.removeEventListener("dispose",K),I(R),fe(R)}function q(){for(let R of f){let x=R.deref();x!==void 0&&(x.isRenderTarget===!0?X(x):G(x))}f.clear(),u.clear()}function Ae(R){let x=n.get(R);if(x.__webglInit===void 0)return;let Z=R.source,me=p.get(Z);if(me){let he=me[x.__cacheKey];he.usedTimes--,he.usedTimes===0&&W(R),Object.keys(me).length===0&&p.delete(Z)}n.remove(R)}function W(R){let x=n.get(R);i.deleteTexture(x.__webglTexture);let Z=R.source,me=p.get(Z);delete me[x.__cacheKey],o.memory.textures--}function fe(R){let x=n.get(R);x.__depthDisposeCallback&&x.__depthDisposeCallback();let Z=R.depthTexture;if(Z&&Z.renderTarget===R&&G(Z),R.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(x.__webglFramebuffer[he]))for(let Ce=0;Ce<x.__webglFramebuffer[he].length;Ce++)i.deleteFramebuffer(x.__webglFramebuffer[he][Ce]);else i.deleteFramebuffer(x.__webglFramebuffer[he]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[he])}else{if(Array.isArray(x.__webglFramebuffer))for(let he=0;he<x.__webglFramebuffer.length;he++)i.deleteFramebuffer(x.__webglFramebuffer[he]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let he=0;he<x.__webglColorRenderbuffer.length;he++)x.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[he]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let me=R.textures;for(let he=0,Ce=me.length;he<Ce;he++){let Pe=n.get(me[he]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),o.memory.textures--),n.remove(me[he])}n.remove(R)}let $=0;function de(){$=0}function Ee(){return $}function Re(R){$=R}function st(){let R=$;return R>=s.maxTextures&&ot("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,R}function ae(R){let x=[];return x.push(R.wrapS),x.push(R.wrapT),x.push(R.wrapR||0),x.push(R.magFilter),x.push(R.minFilter),x.push(R.anisotropy),x.push(R.internalFormat),x.push(R.format),x.push(R.type),x.push(R.generateMipmaps),x.push(R.mipmapsAutoUpdate),x.push(R.premultiplyAlpha),x.push(R.flipY),x.push(R.unpackAlignment),x.push(R.colorSpace),x.join()}function Ie(R,x){let Z=n.get(R);if(R.isVideoTexture&&ht(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Z.__version!==R.version){let me=R.image;if(me===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(Z,R,x);return}}else R.isExternalTexture&&(Z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+x)}function De(R,x){let Z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){Q(Z,R,x);return}else R.isExternalTexture&&(Z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+x)}function We(R,x){let Z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){Q(Z,R,x);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+x)}function Be(R,x){let Z=n.get(R);if(R.version>0&&Z.__version!==R.version){Y(Z,R,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+x)}let Oe={[js]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[ka]:i.MIRRORED_REPEAT},dt={[Vt]:i.NEAREST,[MA]:i.NEAREST_MIPMAP_NEAREST,[Sl]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[Ou]:i.LINEAR_MIPMAP_NEAREST,[Cs]:i.LINEAR_MIPMAP_LINEAR},$e={[Vu]:i.NEVER,[Nl]:i.ALWAYS,[Wu]:i.LESS,[Ul]:i.LEQUAL,[Yu]:i.EQUAL,[Ll]:i.GEQUAL,[Ju]:i.GREATER,[Ku]:i.NOTEQUAL};function nt(R,x){let Z=x.magFilter,me=x.minFilter;if(x.type===Dn&&x.format!==ci&&x.format!==fi&&e.has("OES_texture_float_linear")===!1&&((Z!==Vt||me!==Vt&&me!==MA)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Vt,me=me!==Vt&&me!==En&&x.mipmaps.length>0?MA:Vt),i.texParameteri(R,i.TEXTURE_WRAP_S,Oe[x.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Oe[x.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Oe[x.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,dt[Z]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,dt[me]),x.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,$e[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Vt||x.minFilter!==Sl&&x.minFilter!==Cs||x.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function we(R,x){let Z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,x.addEventListener("dispose",H),k(x));let me=x.source,he=p.get(me);he===void 0&&(he={},p.set(me,he));let Ce=ae(x);if(Ce!==R.__cacheKey){he[Ce]===void 0&&(he[Ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),he[Ce].usedTimes++;let Pe=he[R.__cacheKey];Pe!==void 0&&(he[R.__cacheKey].usedTimes--,Pe.usedTimes===0&&W(x)),R.__cacheKey=Ce,R.__webglTexture=he[Ce].texture}return Z}function N(R,x,Z){return Math.floor(Math.floor(R/Z)/x)}function J(R,x,Z,me){let Ce=R.updateRanges;if(Ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,Z,me,x.data);else{Ce.sort((w,h)=>w.start-h.start);let Pe=0;for(let w=1;w<Ce.length;w++){let h=Ce[Pe],b=Ce[w],E=h.start+h.count,B=N(b.start,x.width,4),L=N(h.start,x.width,4);b.start<=E+1&&B===L&&N(b.start+b.count-1,x.width,4)===B?h.count=Math.max(h.count,b.start+b.count-h.start):(++Pe,Ce[Pe]=b)}Ce.length=Pe+1;let le=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let w=0,h=Ce.length;w<h;w++){let b=Ce[w],E=Math.floor(b.start/4),B=Math.ceil(b.count/4),L=E%x.width,z=Math.floor(E/x.width),j=B,O=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,L),t.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,L,z,j,O,Z,me,x.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,le),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function Q(R,x,Z){let me=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(me=i.TEXTURE_3D);let he=we(R,x),Ce=x.source;t.bindTexture(me,R.__webglTexture,i.TEXTURE0+Z);let Pe=n.get(Ce);if(Ce.version!==Pe.__version||he===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let O=wt.getPrimaries(wt.workingColorSpace),ie=x.colorSpace===Bi?null:wt.getPrimaries(x.colorSpace),ne=x.colorSpace===Bi||O===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let ee=M(x.image,!1,s.maxTextureSize);ee=Ve(x,ee);let ye=r.convert(x.format,x.colorSpace),w=r.convert(x.type),h=D(x.internalFormat,ye,w,x.normalized,x.colorSpace,x.isVideoTexture);nt(me,x);let b,E=x.mipmaps,B=x.isVideoTexture!==!0,L=Pe.__version===void 0||he===!0,z=Ce.dataReady,j=S(x,ee);if(x.isDepthTexture)h=g(x.format===fi,x.type),L&&(B?t.texStorage2D(i.TEXTURE_2D,1,h,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,h,ee.width,ee.height,0,ye,w,null));else if(x.isDataTexture)if(E.length>0){B&&L&&t.texStorage2D(i.TEXTURE_2D,j,h,E[0].width,E[0].height);for(let O=0,ie=E.length;O<ie;O++)b=E[O],B?z&&t.texSubImage2D(i.TEXTURE_2D,O,0,0,b.width,b.height,ye,w,b.data):t.texImage2D(i.TEXTURE_2D,O,h,b.width,b.height,0,ye,w,b.data);x.generateMipmaps=!1}else B?(L&&t.texStorage2D(i.TEXTURE_2D,j,h,ee.width,ee.height),z&&J(x,ee,ye,w)):t.texImage2D(i.TEXTURE_2D,0,h,ee.width,ee.height,0,ye,w,ee.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){B&&L&&t.texStorage3D(i.TEXTURE_2D_ARRAY,j,h,E[0].width,E[0].height,ee.depth);for(let O=0,ie=E.length;O<ie;O++)if(b=E[O],x.format!==ni)if(ye!==null)if(B){if(z)if(x.layerUpdates.size>0){let ne=Yl(b.width,b.height,x.format,x.type);for(let re of x.layerUpdates){let ue=b.data.subarray(re*ne/b.data.BYTES_PER_ELEMENT,(re+1)*ne/b.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,re,b.width,b.height,1,ye,ue)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,0,b.width,b.height,ee.depth,ye,b.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,O,h,b.width,b.height,ee.depth,0,b.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,O,0,0,0,b.width,b.height,ee.depth,ye,w,b.data):t.texImage3D(i.TEXTURE_2D_ARRAY,O,h,b.width,b.height,ee.depth,0,ye,w,b.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{B&&L&&t.texStorage2D(i.TEXTURE_2D,j,h,E[0].width,E[0].height);for(let O=0,ie=E.length;O<ie;O++)b=E[O],x.format!==ni?ye!==null?B?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,O,0,0,b.width,b.height,ye,b.data):t.compressedTexImage2D(i.TEXTURE_2D,O,h,b.width,b.height,0,b.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?z&&t.texSubImage2D(i.TEXTURE_2D,O,0,0,b.width,b.height,ye,w,b.data):t.texImage2D(i.TEXTURE_2D,O,h,b.width,b.height,0,ye,w,b.data)}else if(x.isDataArrayTexture)if(B){if(L&&t.texStorage3D(i.TEXTURE_2D_ARRAY,j,h,ee.width,ee.height,ee.depth),z)if(x.layerUpdates.size>0){let O=Yl(ee.width,ee.height,x.format,x.type);for(let ie of x.layerUpdates){let ne=ee.data.subarray(ie*O/ee.data.BYTES_PER_ELEMENT,(ie+1)*O/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,ee.width,ee.height,1,ye,w,ne)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ye,w,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,h,ee.width,ee.height,ee.depth,0,ye,w,ee.data);else if(x.isData3DTexture)B?(L&&t.texStorage3D(i.TEXTURE_3D,j,h,ee.width,ee.height,ee.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ye,w,ee.data)):t.texImage3D(i.TEXTURE_3D,0,h,ee.width,ee.height,ee.depth,0,ye,w,ee.data);else if(x.isFramebufferTexture){if(L)if(B)t.texStorage2D(i.TEXTURE_2D,j,h,ee.width,ee.height);else{let O=ee.width,ie=ee.height;for(let ne=0;ne<j;ne++)t.texImage2D(i.TEXTURE_2D,ne,h,O,ie,0,ye,w,null),O>>=1,ie>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let O=i.canvas;if(O.getAttribute("content")!=="drawable"&&O.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==O){O.appendChild(ee),u.add(x),O.onpaint=ue=>{let be=ue.changedElements;for(let Ne of u)be.includes(Ne.image)&&(Ne.needsUpdate=!0)},O.requestPaint();return}let ie;try{ie=O.getElementImageDefaultSize(ee)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;O.requestPaint();return}let ne=Math.ceil(ie.width),re=Math.ceil(ie.height);if(ne===0||re===0)return;(L||R.__width!==ne||R.__height!==re)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ne,re,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=ne,R.__height=re),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:ne,height:re}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(E.length>0){if(B&&L){let O=je(E[0]);t.texStorage2D(i.TEXTURE_2D,j,h,O.width,O.height)}for(let O=0,ie=E.length;O<ie;O++)b=E[O],B?z&&t.texSubImage2D(i.TEXTURE_2D,O,0,0,ye,w,b):t.texImage2D(i.TEXTURE_2D,O,h,ye,w,b);x.generateMipmaps=!1}else if(B){if(L){let O=je(ee);t.texStorage2D(i.TEXTURE_2D,j,h,O.width,O.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,w,ee)}else t.texImage2D(i.TEXTURE_2D,0,h,ye,w,ee);T(x)&&x.mipmapsAutoUpdate===!0&&C(me),Pe.__version=Ce.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function Y(R,x,Z){if(x.image.length!==6)return;let me=we(R,x),he=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+Z);let Ce=n.get(he);if(he.version!==Ce.__version||me===!0){t.activeTexture(i.TEXTURE0+Z);let Pe=wt.getPrimaries(wt.workingColorSpace),le=x.colorSpace===Bi?null:wt.getPrimaries(x.colorSpace),ee=x.colorSpace===Bi||Pe===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ye=x.isCompressedTexture||x.image[0].isCompressedTexture,w=x.image[0]&&x.image[0].isDataTexture,h=[];for(let re=0;re<6;re++)!ye&&!w?h[re]=M(x.image[re],!0,s.maxCubemapSize):h[re]=w?x.image[re].image:x.image[re],h[re]=Ve(x,h[re]);let b=h[0],E=r.convert(x.format,x.colorSpace),B=r.convert(x.type),L=D(x.internalFormat,E,B,x.normalized,x.colorSpace),z=x.isVideoTexture!==!0,j=Ce.__version===void 0||me===!0,O=he.dataReady,ie=S(x,b);nt(i.TEXTURE_CUBE_MAP,x);let ne;if(x.isDepthTexture){if(L=g(x.format===fi,x.type),j)if(z)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,L,b.width,b.height);else for(let re=0;re<6;re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,L,b.width,b.height,0,E,B,null)}else if(ye){z&&j&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ie,L,b.width,b.height);for(let re=0;re<6;re++){ne=h[re].mipmaps;for(let ue=0;ue<ne.length;ue++){let be=ne[ue];x.format!==ni?E!==null?z?O&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ue,0,0,be.width,be.height,E,be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ue,L,be.width,be.height,0,be.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ue,0,0,be.width,be.height,E,B,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ue,L,be.width,be.height,0,E,B,be.data)}}}else{if(ne=x.mipmaps,z&&j){ne.length>0&&ie++;let re=je(h[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ie,L,re.width,re.height)}for(let re=0;re<6;re++)if(w){z?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,h[re].width,h[re].height,E,B,h[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,L,h[re].width,h[re].height,0,E,B,h[re].data);for(let ue=0;ue<ne.length;ue++){let Ne=ne[ue].image[re].image;z?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ue+1,0,0,Ne.width,Ne.height,E,B,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ue+1,L,Ne.width,Ne.height,0,E,B,Ne.data)}}else{z?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,E,B,h[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,L,E,B,h[re]);for(let ue=0;ue<ne.length;ue++){let be=ne[ue];z?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ue+1,0,0,E,B,be.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ue+1,L,E,B,be.image[re])}}}T(x)&&x.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),Ce.__version=he.version,x.onUpdate&&x.onUpdate(x)}R.__version=x.version}function oe(R,x,Z,me,he,Ce){let Pe=r.convert(Z.format,Z.colorSpace),le=r.convert(Z.type),ee=D(Z.internalFormat,Pe,le,Z.normalized,Z.colorSpace),ye=n.get(x),w=n.get(Z);if(w.__renderTarget=x,!ye.__hasExternalTextures){let h=Math.max(1,x.width>>Ce),b=Math.max(1,x.height>>Ce);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,Ce,ee,h,b,x.depth,0,Pe,le,null):t.texImage2D(he,Ce,ee,h,b,0,Pe,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Me(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,he,w.__webglTexture,0,tt(x)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,he,w.__webglTexture,Ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(R,x,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),x.depthBuffer){let me=x.depthTexture,he=me&&me.isDepthTexture?me.type:null,Ce=g(x.stencilBuffer,he),Pe=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(x),Ce,x.width,x.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(x),Ce,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,R)}else{let me=x.textures;for(let he=0;he<me.length;he++){let Ce=me[he],Pe=r.convert(Ce.format,Ce.colorSpace),le=r.convert(Ce.type),ee=D(Ce.internalFormat,Pe,le,Ce.normalized,Ce.colorSpace);Me(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(x),ee,x.width,x.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(x),ee,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ee,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(R,x,Z){let me=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(x.depthTexture);he.__renderTarget=x;let Ce=me?x.depthTexture.image[0]:x.depthTexture.image;(!he.__webglTexture||Ce.width!==x.width||Ce.height!==x.height)&&(Ce.width=x.width,Ce.height=x.height,x.depthTexture.needsUpdate=!0),me?Be(x.depthTexture,0):Ie(x.depthTexture,0);let Pe=he.__webglTexture,le=tt(x),ee=me?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,ye=x.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===ci)Me(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ee,Pe,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,ye,ee,Pe,0);else if(x.depthTexture.format===fi)Me(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ee,Pe,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,ye,ee,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ue(R){let x=n.get(R),Z=R.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==R.depthTexture){let me=R.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),me){let he=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,me.removeEventListener("dispose",he)};me.addEventListener("dispose",he),x.__depthDisposeCallback=he}x.__boundDepthTexture=me}if(R.depthTexture&&!x.__autoAllocateDepthBuffer)if(Z)for(let me=0;me<6;me++)_e(x.__webglFramebuffer[me],R,me);else R.texture.mipmaps.length>0?_e(x.__webglFramebuffer[0],R,0):_e(x.__webglFramebuffer,R,0);else if(Z){x.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[me]),x.__webglDepthbuffer[me]===void 0)x.__webglDepthbuffer[me]=i.createRenderbuffer(),ge(x.__webglDepthbuffer[me],R,!1);else{let he=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=x.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,Ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Ce)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ge(x.__webglDepthbuffer,R,!1);else{let he=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(R,x,Z){let me=n.get(R);x!==void 0&&oe(me.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Ue(R)}function Ye(R){let x=R.texture,Z=n.get(R),me=n.get(x);R.addEventListener("dispose",K),k(R);let he=R.textures,Ce=R.isWebGLCubeRenderTarget===!0,Pe=he.length>1;if(Pe||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=x.version,o.memory.textures++),Ce){Z.__webglFramebuffer=[];for(let le=0;le<6;le++)if(x.mipmaps.length>0){Z.__webglFramebuffer[le]=[];for(let ee=0;ee<x.mipmaps.length;ee++)Z.__webglFramebuffer[le][ee]=i.createFramebuffer()}else Z.__webglFramebuffer[le]=i.createFramebuffer()}else{if(x.mipmaps.length>0){Z.__webglFramebuffer=[];for(let le=0;le<x.mipmaps.length;le++)Z.__webglFramebuffer[le]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let le=0,ee=he.length;le<ee;le++){let ye=n.get(he[le]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Me(R)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let le=0;le<he.length;le++){let ee=he[le];Z.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[le]);let ye=r.convert(ee.format,ee.colorSpace),w=r.convert(ee.type),h=D(ee.internalFormat,ye,w,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),b=tt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,b,h,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,Z.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(Z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),nt(i.TEXTURE_CUBE_MAP,x);for(let le=0;le<6;le++)if(x.mipmaps.length>0)for(let ee=0;ee<x.mipmaps.length;ee++)oe(Z.__webglFramebuffer[le][ee],R,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ee);else oe(Z.__webglFramebuffer[le],R,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);T(x)?C(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let le=0,ee=he.length;le<ee;le++){let ye=he[le],w=n.get(ye),h=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(h=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(h,w.__webglTexture),nt(h,ye),oe(Z.__webglFramebuffer,R,ye,i.COLOR_ATTACHMENT0+le,h,0),T(ye)&&C(h)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(le=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,me.__webglTexture),nt(le,x),x.mipmaps.length>0)for(let ee=0;ee<x.mipmaps.length;ee++)oe(Z.__webglFramebuffer[ee],R,x,i.COLOR_ATTACHMENT0,le,ee);else oe(Z.__webglFramebuffer,R,x,i.COLOR_ATTACHMENT0,le,0);T(x)?C(le):x.mipmaps.length>0&&i.texParameteri(le,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ue(R)}function F(R){let x=R.textures;for(let Z=0,me=x.length;Z<me;Z++){let he=x[Z];if(T(he)&&he.mipmapsAutoUpdate===!0){let Ce=P(R),Pe=n.get(he).__webglTexture;t.bindTexture(Ce,Pe),C(Ce),t.unbindTexture()}}}let Ke=[];function Qe(R){if(R.samples>0){if(Me(R)===!1){let x=R.textures,Z=R.width,me=R.height,he=i.COLOR_BUFFER_BIT,Ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(R),le=x.length>1;if(le)for(let ye=0;ye<x.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let ye=0;ye<x.length;ye++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[ye]);let w=n.get(x[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,w,0)}i.blitFramebuffer(0,0,Z,me,0,0,Z,me,he,i.NEAREST),A===!0&&(Ke.length=0,Ke.push(i.COLOR_ATTACHMENT0+ye),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ke.push(Ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let ye=0;ye<x.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[ye]);let w=n.get(x[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,w,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&A){let x=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function tt(R){return Math.min(s.maxSamples,R.samples)}function Me(R){let x=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ht(R){let x=o.render.frame;l.get(R)!==x&&(l.set(R,x),R.update())}function Ve(R,x){let Z=R.colorSpace,me=R.format,he=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Z!==Hr&&Z!==Bi&&(wt.getTransfer(Z)===Pt?(me!==ni||he!==Tn)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",Z)),x}function je(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=de,this.getTextureUnits=Ee,this.setTextureUnits=Re,this.setTexture2D=Ie,this.setTexture2DArray=De,this.setTexture3D=We,this.setTextureCube=Be,this.rebindTextures=Le,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Me,this.dispose=q}function Jv(i,e){function t(n,s=Bi){let r,o=wt.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===_A)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bA)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dl)return i.BYTE;if(n===Tl)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===wA)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===Il)return i.ALPHA;if(n===Bl)return i.RGB;if(n===ni)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===xA)return i.RED;if(n===CA)return i.RED_INTEGER;if(n===es)return i.RG;if(n===yA)return i.RG_INTEGER;if(n===EA)return i.RGBA_INTEGER;if(n===Co||n===yo||n===Eo||n===So)if(o===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===SA||n===DA||n===TA||n===PA)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===SA)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===DA)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===TA)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===PA)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===RA||n===IA||n===BA||n===UA||n===LA||n===Do||n===NA)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===RA||n===IA)return o===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===BA)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===UA)return r.COMPRESSED_R11_EAC;if(n===LA)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Do)return r.COMPRESSED_RG11_EAC;if(n===NA)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zA||n===FA||n===QA||n===OA||n===kA||n===HA||n===GA||n===VA||n===WA||n===YA||n===JA||n===KA||n===XA||n===ZA)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zA)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===FA)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===QA)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===OA)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kA)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===HA)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===GA)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===VA)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===WA)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===YA)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===JA)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===KA)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===XA)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ZA)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qA||n===jA||n===$A)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qA)return o===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jA)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$A)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===tc||n===To||n===nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xv=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nn({vertexShader:Kv,fragmentShader:Xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends jn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",A=1,c=null,l=null,u=null,d=null,p=null,f=null,_=typeof XRWebGLBinding<"u",m=new ah,v={},M=t.getContextAttributes(),T=null,C=null,P=[],D=[],g=new xe,S=null,k=null,I=new Mn;I.viewport=new Ut;let H=new Mn;H.viewport=new Ut;let K=[I,H],G=new mA,X=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let Ie=P[ae];return Ie===void 0&&(Ie=new sr,P[ae]=Ie),Ie.getTargetRaySpace()},this.getControllerGrip=function(ae){let Ie=P[ae];return Ie===void 0&&(Ie=new sr,P[ae]=Ie),Ie.getGripSpace()},this.getHand=function(ae){let Ie=P[ae];return Ie===void 0&&(Ie=new sr,P[ae]=Ie),Ie.getHandSpace()};function Ae(ae){let Ie=D.indexOf(ae.inputSource);if(Ie===-1)return;let De=P[Ie];De!==void 0&&(De.update(ae.inputSource,ae.frame,c||o),De.dispatchEvent({type:ae.type,data:ae.inputSource}))}function W(){s.removeEventListener("select",Ae),s.removeEventListener("selectstart",Ae),s.removeEventListener("selectend",Ae),s.removeEventListener("squeeze",Ae),s.removeEventListener("squeezestart",Ae),s.removeEventListener("squeezeend",Ae),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",fe);for(let ae=0;ae<P.length;ae++){let Ie=D[ae];Ie!==null&&(D[ae]=null,P[ae].disconnect(Ie))}X=null,q=null,m.reset();for(let ae in v)delete v[ae];if(e.setRenderTarget(T),p=null,d=null,u=null,s=null,C=null,st.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),k!==null){let ae=k.camera;ae.fov=k.fov,ae.zoom=k.zoom,ae.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){a=ae,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Ae),s.addEventListener("selectstart",Ae),s.addEventListener("selectend",Ae),s.addEventListener("squeeze",Ae),s.addEventListener("squeezestart",Ae),s.addEventListener("squeezeend",Ae),s.addEventListener("end",W),s.addEventListener("inputsourceschange",fe),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,We=null,Be=null;M.depth&&(Be=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=M.stencil?fi:ci,We=M.stencil?ys:ei);let Oe={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),C=new Un(d.textureWidth,d.textureHeight,{format:ni,type:Tn,depthTexture:new Di(d.textureWidth,d.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let De={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),C=new Un(p.framebufferWidth,p.framebufferHeight,{format:ni,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(A),c=null,o=await s.requestReferenceSpace(a),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function fe(ae){for(let Ie=0;Ie<ae.removed.length;Ie++){let De=ae.removed[Ie],We=D.indexOf(De);We>=0&&(D[We]=null,P[We].disconnect(De))}for(let Ie=0;Ie<ae.added.length;Ie++){let De=ae.added[Ie],We=D.indexOf(De);if(We===-1){for(let Oe=0;Oe<P.length;Oe++)if(Oe>=D.length){D.push(De),We=Oe;break}else if(D[Oe]===null){D[Oe]=De,We=Oe;break}if(We===-1)break}let Be=P[We];Be&&Be.connect(De)}}function $(ae,Ie){Ie===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(Ie.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let Ie=ae.near,De=ae.far;m.texture!==null&&(m.depthNear>0&&(Ie=m.depthNear),m.depthFar>0&&(De=m.depthFar)),G.near=H.near=I.near=Ie,G.far=H.far=I.far=De,(X!==G.near||q!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),X=G.near,q=G.far),G.layers.mask=ae.layers.mask|6,I.layers.mask=G.layers.mask&-5,H.layers.mask=G.layers.mask&-3;let We=ae.parent,Be=G.cameras;$(G,We);for(let Oe=0;Oe<Be.length;Oe++)$(Be[Oe],We);G.projectionMatrix.copy(I.projectionMatrix),G.projectionMatrixInverse.copy(I.projectionMatrixInverse),k===null&&ae.isPerspectiveCamera&&(k={camera:ae,fov:ae.fov,zoom:ae.zoom}),de(ae,G,We)};function de(ae,Ie,De){De===null?ae.matrix.copy(Ie.matrixWorld):(ae.matrix.copy(De.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(Ie.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(Ie.projectionMatrix),ae.projectionMatrixInverse.copy(Ie.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=nr*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&p===null))return A},this.setFoveation=function(ae){A=ae,d!==null&&(d.fixedFoveation=ae),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ae)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(ae){return v[ae]};let Ee=null;function Re(ae,Ie){if(l=Ie.getViewerPose(c||o),f=Ie,l!==null){let De=l.views;p!==null&&(e.setRenderTargetFramebuffer(C,p.framebuffer),e.setRenderTarget(C));let We=!1;De.length!==G.cameras.length&&(G.cameras.length=0,We=!0);for(let $e=0;$e<De.length;$e++){let nt=De[$e],we=null;if(p!==null)we=p.getViewport(nt);else{let J=u.getViewSubImage(d,nt);we=J.viewport,$e===0&&(e.setRenderTargetTextures(C,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(C))}let N=K[$e];N===void 0&&(N=new Mn,N.layers.enable($e),N.viewport=new Ut,K[$e]=N),N.matrix.fromArray(nt.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(nt.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(we.x,we.y,we.width,we.height),$e===0&&(G.matrix.copy(N.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),We===!0&&G.cameras.push(N)}let Be=s.enabledFeatures;if(Be&&Be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let $e=u.getDepthInformation(De[0]);$e&&$e.isValid&&$e.texture&&m.init($e,s.renderState)}if(Be&&Be.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let $e=0;$e<De.length;$e++){let nt=De[$e].camera;if(nt){let we=v[nt];we||(we=new qr,v[nt]=we);let N=u.getCameraImage(nt);we.sourceTexture=N}}}}for(let De=0;De<P.length;De++){let We=D[De],Be=P[De];We!==null&&Be!==void 0&&Be.update(We,Ie,c||o)}Ee&&Ee(ae,Ie),Ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ie}),f=null}let st=new Td;st.setAnimationLoop(Re),this.setAnimationLoop=function(ae){Ee=ae},this.dispose=function(){}}},Zv=new mt,Qd=new ut;Qd.set(-1,0,0,0,1,0,0,0,1);function qv(i,e){function t(m,v){m.matrixAutoUpdate===!0&&m.updateMatrix(),v.value.copy(m.matrix)}function n(m,v){v.color.getRGB(m.fogColor.value,Gl(i)),v.isFog?(m.fogNear.value=v.near,m.fogFar.value=v.far):v.isFogExp2&&(m.fogDensity.value=v.density)}function s(m,v,M,T,C){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(m,v):v.isMeshLambertMaterial?(r(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(m,v),u(m,v)):v.isMeshPhongMaterial?(r(m,v),l(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(m,v),d(m,v),v.isMeshPhysicalMaterial&&p(m,v,C)):v.isMeshMatcapMaterial?(r(m,v),f(m,v)):v.isMeshDepthMaterial?r(m,v):v.isMeshDistanceMaterial?(r(m,v),_(m,v)):v.isMeshNormalMaterial?r(m,v):v.isLineBasicMaterial?(o(m,v),v.isLineDashedMaterial&&a(m,v)):v.isPointsMaterial?A(m,v,M,T):v.isSpriteMaterial?c(m,v):v.isShadowMaterial?(m.color.value.copy(v.color),m.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(m,v){m.opacity.value=v.opacity,v.color&&m.diffuse.value.copy(v.color),v.emissive&&m.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(m.map.value=v.map,t(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.bumpMap&&(m.bumpMap.value=v.bumpMap,t(v.bumpMap,m.bumpMapTransform),m.bumpScale.value=v.bumpScale,v.side===jt&&(m.bumpScale.value*=-1)),v.normalMap&&(m.normalMap.value=v.normalMap,t(v.normalMap,m.normalMapTransform),m.normalScale.value.copy(v.normalScale),v.side===jt&&m.normalScale.value.negate()),v.displacementMap&&(m.displacementMap.value=v.displacementMap,t(v.displacementMap,m.displacementMapTransform),m.displacementScale.value=v.displacementScale,m.displacementBias.value=v.displacementBias),v.emissiveMap&&(m.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,m.emissiveMapTransform)),v.specularMap&&(m.specularMap.value=v.specularMap,t(v.specularMap,m.specularMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest);let M=e.get(v),T=M.envMap,C=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Zv.makeRotationFromEuler(C)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Qd),m.reflectivity.value=v.reflectivity,m.ior.value=v.ior,m.refractionRatio.value=v.refractionRatio),v.lightMap&&(m.lightMap.value=v.lightMap,m.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,m.lightMapTransform)),v.aoMap&&(m.aoMap.value=v.aoMap,m.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,m.aoMapTransform))}function o(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,v.map&&(m.map.value=v.map,t(v.map,m.mapTransform))}function a(m,v){m.dashSize.value=v.dashSize,m.totalSize.value=v.dashSize+v.gapSize,m.scale.value=v.scale}function A(m,v,M,T){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.size.value=v.size*M,m.scale.value=T*.5,v.map&&(m.map.value=v.map,t(v.map,m.uvTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function c(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.rotation.value=v.rotation,v.map&&(m.map.value=v.map,t(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function l(m,v){m.specular.value.copy(v.specular),m.shininess.value=Math.max(v.shininess,1e-4)}function u(m,v){v.gradientMap&&(m.gradientMap.value=v.gradientMap)}function d(m,v){m.metalness.value=v.metalness,v.metalnessMap&&(m.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,m.metalnessMapTransform)),m.roughness.value=v.roughness,v.roughnessMap&&(m.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,m.roughnessMapTransform)),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)}function p(m,v,M){m.ior.value=v.ior,v.diffuseRoughness>0&&(m.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),v.sheen>0&&(m.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),m.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(m.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,m.sheenColorMapTransform)),v.sheenRoughnessMap&&(m.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,m.sheenRoughnessMapTransform))),v.clearcoat>0&&(m.clearcoat.value=v.clearcoat,m.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(m.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,m.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(m.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===jt&&m.clearcoatNormalScale.value.negate())),v.dispersion>0&&(m.dispersion.value=v.dispersion),v.retroreflectivity>0&&(m.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(m.iridescence.value=v.iridescence,m.iridescenceIOR.value=v.iridescenceIOR,m.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(m.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,m.iridescenceMapTransform)),v.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),v.transmission>0&&(m.transmission.value=v.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),v.transmissionMap&&(m.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,m.transmissionMapTransform)),m.thickness.value=v.thickness,v.thicknessMap&&(m.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=v.attenuationDistance,m.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(m.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(m.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=v.specularIntensity,m.specularColor.value.copy(v.specularColor),v.specularColorMap&&(m.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,m.specularColorMapTransform)),v.specularIntensityMap&&(m.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,v){v.matcap&&(m.matcap.value=v.matcap)}function _(m,v){let M=e.get(v).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jv(i,e,t,n){let s={},r={};function o(M,T){let C=T.program;n.uniformBlockBinding(M,C,s[M.id])}function a(M,T){let C=s[M.id];C===void 0&&(f(M),C=A(M),s[M.id]=C,M.addEventListener("dispose",m));let P=T.program;n.updateUBOMapping(M,P);let D=e.render.frame;r[M.id]!==D&&(c(M),r[M.id]=D)}function A(M){let T=i.createBuffer(),C=M.__size,P=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,C,P),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],C=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let D=0,g=C.length;D<g;D++){let S=C[D];if(Array.isArray(S))for(let k=0,I=S.length;k<I;k++)l(S[k],D,k,P);else l(S,D,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(M,T,C,P){if(d(M,T,C,P)===!0){let D=M.__offset,g=M.value;if(Array.isArray(g)){let S=0;for(let k=0;k<g.length;k++){let I=g[k],H=_(I,!0);u(I,M.__data,S),S+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,M.__data)}}function u(M,T,C){typeof M=="number"||typeof M=="boolean"?T[C]=M:M.isMatrix3?(T[C]=M.elements[0],T[C+1]=M.elements[1],T[C+2]=M.elements[2],T[C+3]=0,T[C+4]=M.elements[3],T[C+5]=M.elements[4],T[C+6]=M.elements[5],T[C+7]=0,T[C+8]=M.elements[6],T[C+9]=M.elements[7],T[C+10]=M.elements[8],T[C+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-C),C):M.toArray(T,C)}function d(M,T,C,P){let D=M.value,g=T+"_"+C;if(Array.isArray(D)){P[g]===void 0&&(P[g]=[]);let S=P[g],k=!1;for(let I=0;I<D.length;I++)p(D[I],S,I)===!0&&(k=!0);return k}return p(D,P,g)}function p(M,T,C){if(T[C]===void 0)return typeof M=="number"||typeof M=="boolean"?T[C]=M:ArrayBuffer.isView(M)?T[C]=M.slice():T[C]=M.clone(),!0;{let P=T[C];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return T[C]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function f(M){let T=M.uniforms,C=0,P=16;for(let g=0,S=T.length;g<S;g++){let k=Array.isArray(T[g])?T[g]:[T[g]];for(let I=0,H=k.length;I<H;I++){let K=k[I],G=Array.isArray(K.value)?K.value:[K.value],X=Array.isArray(T[g])||Array.isArray(K.value),q=C;for(let W=0,fe=G.length;W<fe;W++){let $=G[W],de=_($,X),Ee=C%P,Re=Ee%de.boundary,st=Ee+Re;C+=Re,st!==0&&P-st<de.storage&&(C+=P-st),W===0&&(q=C),C+=de.storage}let Ae=K.type==="int"?Int32Array:K.type==="uint"?Uint32Array:Float32Array;K.__data=new Ae((C-q)/Float32Array.BYTES_PER_ELEMENT),K.__offset=q}}let D=C%P;return D>0&&(C+=P-D),M.__size=C,M.__cache={},this}function _(M,T){let C={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(C.boundary=4,C.storage=4):M.isVector2?(C.boundary=8,C.storage=8):M.isVector3||M.isColor?(C.boundary=16,C.storage=12):M.isVector4?(C.boundary=16,C.storage=16):M.isMatrix3?(C.boundary=16,C.storage=48):M.isMatrix4?(C.boundary=16,C.storage=64):M.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(C.boundary=16,C.storage=M.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function m(M){let T=M.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function v(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:v}}var $v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function eM(){return pi===null&&(pi=new ms($v,16,16,es,ti),pi.name="DFG_LUT",pi.minFilter=En,pi.magFilter=En,pi.wrapS=oi,pi.wrapT=oi,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var cc=class{constructor(e={}){let{canvas:t=Xu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Tn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let _=p,m=new Set([EA,yA,CA]),v=new Set([Tn,ei,vr,ys,_A,bA]),M=new Uint32Array(4),T=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,D=null,g=[],S=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,H=!1,K=null,G=null,X=null,q=null;this._outputColorSpace=Xt;let Ae=0,W=0,fe=null,$=-1,de=null,Ee=new Ut,Re=new Ut,st=null,ae=new ke(0),Ie=0,De=t.width,We=t.height,Be=1,Oe=null,dt=null,$e=new Ut(0,0,De,We),nt=new Ut(0,0,De,We),we=!1,N=new Vi,J=new Ya,Q=!1,Y=!1,oe=new mt,ge=new U,_e=new Ut,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Ye(){return fe===null?Be:1}let F=n;function Ke(y,V){return t.getContext(y,V)}let Qe,tt,Me,ht,Ve,je,R,x,Z,me,he,Ce,Pe,le,ee,ye,w,h,b,E,B,L,z;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:A,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",ne,!1),t.addEventListener("webglcontextcreationerror",re,!1),F===null){let V="webgl2";if(F=Ke(V,y),F===null)throw Ke(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}j()}catch(y){throw t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",ne,!1),t.removeEventListener("webglcontextcreationerror",re,!1),at("WebGLRenderer: "+y.message),y}function j(){Qe=new h1(F),Qe.init(),B=new Jv(F,Qe),tt=new e1(F,Qe,e,B),Me=new Wv(F,Qe),tt.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),G=F.createFramebuffer(),X=F.createFramebuffer(),q=F.createFramebuffer(),ht=new f1(F),Ve=new Rv,je=new Yv(F,Qe,Me,Ve,tt,B,ht),R=new l1(I),x=new dm(F),L=new jg(F,x),Z=new u1(F,x,ht,L),me=new m1(F,Z,x,L,ht),h=new p1(F,tt,je),ee=new t1(Ve),he=new Pv(I,R,Qe,tt,L,ee),Ce=new qv(I,Ve),Pe=new Bv,le=new Qv(Qe),w=new qg(I,R,Me,me,f,A),ye=new Vv(I,me,tt),z=new jv(F,ht,tt,Me),b=new $g(F,Qe,ht),E=new d1(F,Qe,ht),ht.programs=he.programs,I.capabilities=tt,I.extensions=Qe,I.properties=Ve,I.renderLists=Pe,I.shadowMap=ye,I.state=Me,I.info=ht}_!==Tn&&(k=new v1(_,t.width,t.height,a,s,r));let O=new Ah(I,F);this.xr=O,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let y=Qe.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Qe.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Be},this.setPixelRatio=function(y){y===void 0||y===Be||(Be=y,this.setSize(De,We,!1))},this.getSize=function(y){return y.set(De,We)},this.setSize=function(y,V,ce=!0){if(O.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}De=y,We=V,t.width=Math.floor(y*Be),t.height=Math.floor(V*Be),ce===!0&&(t.style.width=y+"px",t.style.height=V+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,y,V)},this.getDrawingBufferSize=function(y){return y.set(De*Be,We*Be).floor()},this.setDrawingBufferSize=function(y,V,ce){De=y,We=V,Be=ce,t.width=Math.floor(y*ce),t.height=Math.floor(V*ce),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,y,V)},this.setEffects=function(y){if(_===Tn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let V=0;V<y.length;V++)if(y[V].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(Ee)},this.getViewport=function(y){return y.copy($e)},this.setViewport=function(y,V,ce,te){y.isVector4?$e.set(y.x,y.y,y.z,y.w):$e.set(y,V,ce,te),Me.viewport(Ee.copy($e).multiplyScalar(Ye()).round())},this.getScissor=function(y){return y.copy(nt)},this.setScissor=function(y,V,ce,te){y.isVector4?nt.set(y.x,y.y,y.z,y.w):nt.set(y,V,ce,te),Me.scissor(Re.copy(nt).multiplyScalar(Ye()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(y){Me.setScissorTest(we=y)},this.setOpaqueSort=function(y){Oe=y},this.setTransparentSort=function(y){dt=y},this.getClearColor=function(y){return y.copy(w.getClearColor())},this.setClearColor=function(){w.setClearColor(...arguments)},this.getClearAlpha=function(){return w.getClearAlpha()},this.setClearAlpha=function(){w.setClearAlpha(...arguments)},this.clear=function(y=!0,V=!0,ce=!0){let te=0;if(y){let se=!1;if(fe!==null){let ze=fe.texture.format;se=m.has(ze)}if(se){let ze=fe.texture.type,Ze=v.has(ze),Fe=w.getClearColor(),Ge=w.getClearAlpha(),it=Fe.r,ct=Fe.g,Mt=Fe.b;Ze?(M[0]=it,M[1]=ct,M[2]=Mt,M[3]=Ge,F.clearBufferuiv(F.COLOR,0,M)):(T[0]=it,T[1]=ct,T[2]=Mt,T[3]=Ge,F.clearBufferiv(F.COLOR,0,T))}else te|=F.COLOR_BUFFER_BIT}V&&(te|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(te|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&F.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),K=y},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",ne,!1),t.removeEventListener("webglcontextcreationerror",re,!1),k!==null&&k.dispose(),w.dispose(),Pe.dispose(),le.dispose(),je.dispose(),Ve.dispose(),R.dispose(),me.dispose(),Z.dispose(),L.dispose(),z.dispose(),he.dispose(),O.dispose(),O.removeEventListener("sessionstart",At),O.removeEventListener("sessionend",Se),Xe.stop()};function ie(y){y.preventDefault(),Vr("WebGLRenderer: Context Lost."),H=!0}function ne(){Vr("WebGLRenderer: Context Restored."),H=!1;let y=ht.autoReset,V=ye.enabled,ce=ye.autoUpdate,te=ye.needsUpdate,se=ye.type;j(),ht.autoReset=y,ye.enabled=V,ye.autoUpdate=ce,ye.needsUpdate=te,ye.type=se}function re(y){at("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ue(y){let V=y.target;V.removeEventListener("dispose",ue),be(V)}function be(y){Ne(y),Ve.remove(y)}function Ne(y){let V=Ve.get(y).programs;V!==void 0&&(V.forEach(function(ce){he.releaseProgram(ce)}),(y.isShaderMaterial||y.isNodeMaterial)&&he.releaseShaderCache(y))}this.renderBufferDirect=function(y,V,ce,te,se,ze){V===null&&(V=Ue);let Ze=se.isMesh&&se.matrixWorld.determinantAffine()<0,Fe=Vo(y,V,ce,te,se);Me.setMaterial(te,Ze);let Ge=ce.index,it=1;if(te.wireframe===!0){if(Ge=Z.getWireframeAttribute(ce),Ge===void 0)return;it=2}let ct=ce.drawRange,Mt=ce.attributes.position,et=ct.start*it,vt=(ct.start+ct.count)*it;ze!==null&&(et=Math.max(et,ze.start*it),vt=Math.min(vt,(ze.start+ze.count)*it)),Ge!==null?(et=Math.max(et,0),vt=Math.min(vt,Ge.count)):Mt!=null&&(et=Math.max(et,0),vt=Math.min(vt,Mt.count));let Kt=vt-et;if(Kt<0||Kt===1/0)return;L.setup(se,te,Fe,ce,Ge);let Qt,zt=b;if(Ge!==null&&(Qt=x.get(Ge),zt=E,zt.setIndex(Qt)),se.isMesh)te.wireframe===!0?(Me.setLineWidth(te.wireframeLinewidth*Ye()),zt.setMode(F.LINES)):zt.setMode(F.TRIANGLES);else if(se.isLine){let pn=te.linewidth;pn===void 0&&(pn=1),Me.setLineWidth(pn*Ye()),se.isLineSegments?zt.setMode(F.LINES):se.isLineLoop?zt.setMode(F.LINE_LOOP):zt.setMode(F.LINE_STRIP)}else se.isPoints?zt.setMode(F.POINTS):se.isSprite&&zt.setMode(F.TRIANGLES);if(se.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))zt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let pn=se._multiDrawStarts,qe=se._multiDrawCounts,xn=se._multiDrawCount,Dt=Ge?x.get(Ge).bytesPerElement:1,os=Ve.get(te).currentProgram.getUniforms();for(let mn=0;mn<xn;mn++)os.setValue(F,"_gl_DrawID",mn),zt.render(pn[mn]/Dt,qe[mn])}else if(se.isInstancedMesh)zt.renderInstances(et,Kt,se.count);else if(ce.isInstancedBufferGeometry){let pn=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,qe=Math.min(ce.instanceCount,pn);zt.renderInstances(et,Kt,qe)}else zt.render(et,Kt)};function pe(y,V,ce,te){K!==null&&y.isNodeMaterial&&K.setObject(te,y),Q===!0&&ee.setState(y,ce,!1),y.transparent===!0&&y.side===sn&&y.forceSinglePass===!1?(y.side=jt,y.needsUpdate=!0,Rn(y,V,te),y.side=qi,y.needsUpdate=!0,Rn(y,V,te),y.side=sn):Rn(y,V,te)}this.compile=function(y,V,ce=null){ce===null&&(ce=y),K!==null&&K.renderStart(y,V,ce),D=le.get(ce),D.init(V),S.push(D),ce.traverseVisible(function(se){se.isLight&&se.layers.test(V.layers)&&(D.pushLight(se),se.castShadow&&D.pushShadow(se))}),y!==ce&&y.traverseVisible(function(se){se.isLight&&se.layers.test(V.layers)&&(D.pushLight(se),se.castShadow&&D.pushShadow(se))}),D.setupLights(),K!==null&&K.updateLights(D.state.lightsArray),Y=this.localClippingEnabled,Q=ee.init(this.clippingPlanes,Y),Q===!0&&ee.setGlobalState(this.clippingPlanes,V),K!==null&&ye.render(D.state.shadowsArray,ce,V);let te=new Set;return y.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let ze=se.material;if(ze)if(Array.isArray(ze))for(let Ze=0;Ze<ze.length;Ze++){let Fe=ze[Ze];pe(Fe,ce,V,se),te.add(Fe)}else pe(ze,ce,V,se),te.add(ze)}),D=S.pop(),K!==null&&K.renderEnd(),te},this.compileAsync=function(y,V,ce=null){let te=this.compile(y,V,ce);return new Promise(se=>{function ze(){if(te.forEach(function(Ze){let Ge=Ve.get(Ze).currentProgram;(Ge===void 0||Ge.isReady())&&te.delete(Ze)}),te.size===0){se(y);return}setTimeout(ze,10)}Qe.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Je=null;function rt(y){Je&&Je(y)}function At(){Xe.stop()}function Se(){Xe.start()}let Xe=new Td;Xe.setAnimationLoop(rt),typeof self<"u"&&Xe.setContext(self),this.setAnimationLoop=function(y){Je=y,O.setAnimationLoop(y),y===null?Xe.stop():Xe.start()},O.addEventListener("sessionstart",At),O.addEventListener("sessionend",Se),this.render=function(y,V){if(V!==void 0&&V.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;K!==null&&K.renderStart(y,V);let ce=O.enabled===!0&&O.isPresenting===!0,te=k!==null&&(fe===null||ce)&&k.begin(I,fe);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),O.enabled===!0&&O.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(O.cameraAutoUpdate===!0&&O.updateCamera(V),V=O.getCamera()),y.isScene===!0&&y.onBeforeRender(I,y,V,fe),D=le.get(y,S.length),D.init(V),D.state.textureUnits=je.getTextureUnits(),S.push(D),oe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?J.setFromArrayCamera(V):N.setFromProjectionMatrix(oe,On,V.reversedDepth),Y=this.localClippingEnabled,Q=ee.init(this.clippingPlanes,Y),P=Pe.get(y,g.length),P.init(),g.push(P),this.info.render.frame++,O.enabled===!0&&O.isPresenting===!0){let Ze=I.xr.getDepthSensingMesh();Ze!==null&&Et(Ze,V,-1/0,I.sortObjects)}Et(y,V,0,I.sortObjects),P.finish(),K!==null&&K.updateLights(D.state.lightsArray),I.sortObjects===!0&&P.sort(Oe,dt),Le=O.enabled===!1||O.isPresenting===!1||O.hasDepthSensing()===!1,Le&&w.addToRenderList(P,y),this.info.autoReset===!0&&this.info.reset(),Q===!0&&ee.beginShadows();let se=D.state.shadowsArray;if(ye.render(se,y,V),Q===!0&&ee.endShadows(),(te&&k.hasRenderPass())===!1){let Ze=P.opaque,Fe=P.transmissive;if(D.setupLights(),V.isArrayCamera){let Ge=V.cameras;if(Fe.length>0)for(let it=0,ct=Ge.length;it<ct;it++){let Mt=Ge[it];bt(Ze,Fe,y,Mt)}Le&&w.render(y);for(let it=0,ct=Ge.length;it<ct;it++){let Mt=Ge[it];Bt(P,y,Mt,Mt.viewport)}}else Fe.length>0&&bt(Ze,Fe,y,V),Le&&w.render(y),Bt(P,y,V)}fe!==null&&W===0&&(je.updateMultisampleRenderTarget(fe),je.updateRenderTargetMipmap(fe)),te&&k.end(I),y.isScene===!0&&y.onAfterRender(I,y,V),L.resetDefaultState(),$=-1,de=null,S.pop(),S.length>0?(D=S[S.length-1],je.setTextureUnits(D.state.textureUnits),Q===!0&&ee.setGlobalState(I.clippingPlanes,D.state.camera)):D=null,g.pop(),g.length>0?P=g[g.length-1]:P=null,K!==null&&K.renderEnd()};function Et(y,V,ce,te){if(y.visible===!1)return;if(y.layers.test(V.layers)){if(y.isGroup)ce=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(V);else if(y.isLight)D.pushLight(y),y.castShadow&&D.pushShadow(y);else if(y.isSprite){let Ze=V.isArrayCamera?J:N;if(!y.frustumCulled||y.intersectsFrustum(Ze)){te&&_e.setFromMatrixPosition(y.matrixWorld).applyMatrix4(oe);let Fe=me.update(y),Ge=y.material;Ge.visible&&P.push(y,Fe,Ge,ce,_e.z,null,V)}}else if(y.isMesh||y.isLine||y.isPoints){let Ze=V.isArrayCamera?J:N;if(!y.frustumCulled||y.intersectsFrustum(Ze)){let Fe=me.update(y),Ge=y.material;if(te&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),_e.copy(y.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),_e.copy(Fe.boundingSphere.center)),_e.applyMatrix4(y.matrixWorld).applyMatrix4(oe)),Array.isArray(Ge)){let it=Fe.groups;for(let ct=0,Mt=it.length;ct<Mt;ct++){let et=it[ct],vt=Ge[et.materialIndex];vt&&vt.visible&&P.push(y,Fe,vt,ce,_e.z,et,V)}}else Ge.visible&&P.push(y,Fe,Ge,ce,_e.z,null,V)}}}let ze=y.children;for(let Ze=0,Fe=ze.length;Ze<Fe;Ze++)Et(ze[Ze],V,ce,te)}function Bt(y,V,ce,te){let{opaque:se,transmissive:ze,transparent:Ze}=y;D.setupLightsView(ce),Q===!0&&ee.setGlobalState(I.clippingPlanes,ce),te&&Me.viewport(Ee.copy(te)),se.length>0&&Ft(se,V,ce),ze.length>0&&Ft(ze,V,ce),Ze.length>0&&Ft(Ze,V,ce),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function bt(y,V,ce,te){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[te.id]===void 0){let et=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[te.id]=new Un(1,1,{generateMipmaps:!0,type:et?ti:Tn,minFilter:Cs,samples:Math.max(4,tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let ze=D.state.transmissionRenderTarget[te.id],Ze=te.viewport||Ee;ze.setSize(Ze.z*I.transmissionResolutionScale,Ze.w*I.transmissionResolutionScale);let Fe=I.getRenderTarget(),Ge=I.getActiveCubeFace(),it=I.getActiveMipmapLevel();I.setRenderTarget(ze),I.getClearColor(ae),Ie=I.getClearAlpha(),Ie<1&&I.setClearColor(16777215,.5),I.clear(),Le&&w.render(ce);let ct=I.toneMapping;I.toneMapping=di;let Mt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),D.setupLightsView(te),Q===!0&&ee.setGlobalState(I.clippingPlanes,te),Ft(y,ce,te),je.updateMultisampleRenderTarget(ze),je.updateRenderTargetMipmap(ze),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let vt=0,Kt=V.length;vt<Kt;vt++){let Qt=V[vt],{object:zt,geometry:pn,material:qe,group:xn}=Qt;if(qe.side===sn&&zt.layers.test(te.layers)){let Dt=qe.side;qe.side=jt,qe.needsUpdate=!0,$t(zt,ce,te,pn,qe,xn),qe.side=Dt,qe.needsUpdate=!0,et=!0}}et===!0&&(je.updateMultisampleRenderTarget(ze),je.updateRenderTargetMipmap(ze))}I.setRenderTarget(Fe,Ge,it),I.setClearColor(ae,Ie),Mt!==void 0&&(te.viewport=Mt),I.toneMapping=ct}function Ft(y,V,ce){let te=V.isScene===!0?V.overrideMaterial:null;for(let se=0,ze=y.length;se<ze;se++){let Ze=y[se],{object:Fe,geometry:Ge,group:it}=Ze,ct=Ze.material;ct.allowOverride===!0&&te!==null&&(ct=te),Fe.layers.test(ce.layers)&&$t(Fe,V,ce,Ge,ct,it)}}function $t(y,V,ce,te,se,ze){K!==null&&se.isNodeMaterial&&K.setObject(y,se),y.onBeforeRender(I,V,ce,te,se,ze),y.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),se.onBeforeRender(I,V,ce,te,y,ze),se.transparent===!0&&se.side===sn&&se.forceSinglePass===!1?(se.side=jt,se.needsUpdate=!0,I.renderBufferDirect(ce,V,te,se,y,ze),se.side=qi,se.needsUpdate=!0,I.renderBufferDirect(ce,V,te,se,y,ze),se.side=sn):I.renderBufferDirect(ce,V,te,se,y,ze),y.onAfterRender(I,V,ce,te,se,ze)}function en(y){let V=0;for(let ce of y)ce.texture!==null&&V++;return V}function Rn(y,V,ce){V.isScene!==!0&&(V=Ue);let te=Ve.get(y),se=D.state.lights,ze=D.state.shadowsArray,Ze=se.state.version,Fe=he.getParameters(y,se.state,ze,V,ce,D.state.lightProbeGridArray),Ge=he.getProgramCacheKey(Fe),it=te.programs;te.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?V.environment:null,te.fog=V.fog;let ct=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;te.envMap=R.get(y.envMap||te.environment,ct),te.envMapRotation=te.environment!==null&&y.envMap===null?V.environmentRotation:y.envMapRotation,it===void 0&&(y.addEventListener("dispose",ue),it=new Map,te.programs=it,te.programVariants=new Map);let Mt=it.get(Ge);if(Mt!==void 0){if(te.currentProgram===Mt&&te.lightsStateVersion===Ze)return yr(y,Fe),Mt}else Fe.uniforms=he.getUniforms(y),K!==null&&y.isNodeMaterial&&K.build(y,ce,Fe),y.onBeforeCompile(Fe,I),Mt=he.acquireProgram(Fe,Ge),it.set(Ge,Mt),te.uniforms=Fe.uniforms;let et=te.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(et.clippingPlanes=ee.uniform),yr(y,Fe),te.needsLights=Wo(y),te.lightsStateVersion=Ze,te.needsLights&&(et.ambientLightColor.value=se.state.ambient,et.sunLights.value=se.state.sun,et.sunLightShadows.value=se.state.sunShadow,et.directionalLights.value=se.state.directional,et.directionalLightShadows.value=se.state.directionalShadow,et.spotLights.value=se.state.spot,et.spotLightShadows.value=se.state.spotShadow,et.rectAreaLights.value=se.state.rectArea,et.ltc_1.value=se.state.rectAreaLTC1,et.ltc_2.value=se.state.rectAreaLTC2,et.pointLights.value=se.state.point,et.pointLightShadows.value=se.state.pointShadow,et.hemisphereLights.value=se.state.hemi,et.sunShadowMatrix.value=se.state.sunShadowMatrix,et.sunShadowCascade.value=se.state.sunShadowCascade,et.directionalShadowMatrix.value=se.state.directionalShadowMatrix,et.spotLightMatrix.value=se.state.spotLightMatrix,et.spotLightMap.value=se.state.spotLightMap,et.pointShadowMatrix.value=se.state.pointShadowMatrix),te.numLightProbeGrids=en(D.state.lightProbeGridArray),te.currentProgram=Mt,te.uniformsList=null,Mt}function rs(y,V,ce,te,se){let ze=Ve.get(y),Ze=ze.currentProgram.id+","+te+","+se,Fe=ze.programVariants.get(Ze);return Fe===void 0?(Fe=Rn(y,V,ce),ze.programVariants.set(Ze,Fe)):(ze.currentProgram=Fe,ze.uniformsList=null,ze.outputColorSpace=te,ze.toneMapping=se),Fe}function zi(y){if(y.uniformsList===null){let V=y.currentProgram.getUniforms();y.uniformsList=wr.seqWithValue(V.seq,y.uniforms)}return y.uniformsList}function yr(y,V){let ce=Ve.get(y);ce.outputColorSpace=V.outputColorSpace,ce.batching=V.batching,ce.batchingColor=V.batchingColor,ce.instancing=V.instancing,ce.instancingColor=V.instancingColor,ce.instancingMorph=V.instancingMorph,ce.skinning=V.skinning,ce.morphTargets=V.morphTargets,ce.morphNormals=V.morphNormals,ce.morphColors=V.morphColors,ce.morphTargetsCount=V.morphTargetsCount,ce.numClippingPlanes=V.numClippingPlanes,ce.numIntersection=V.numClipIntersection,ce.vertexAlphas=V.vertexAlphas,ce.vertexTangents=V.vertexTangents,ce.toneMapping=V.toneMapping}function Vo(y,V,ce,te,se){V.isScene!==!0&&(V=Ue),je.resetTextureUnits();let ze=V.fog,Ze=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?V.environment:null,Fe=fe===null?I.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:wt.workingColorSpace,Ge=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,it=R.get(te.envMap||Ze,Ge),ct=te.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,Mt=!!ce.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),et=!!ce.morphAttributes.position,vt=!!ce.morphAttributes.normal,Kt=!!ce.morphAttributes.color,Qt=di;te.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Qt=I.toneMapping);let zt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,pn=zt!==void 0?zt.length:0,qe=Ve.get(te),xn=D.state.lights;if(Q===!0&&(Y===!0||y!==de)){let Ot=y===de&&te.id===$;ee.setState(te,y,Ot)}let Dt=!1,os=!1;te.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==xn.state.version||se.isBatchedMesh&&qe.batching===!1||!se.isBatchedMesh&&qe.batching===!0||se.isBatchedMesh&&qe.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&qe.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&qe.instancing===!1||!se.isInstancedMesh&&qe.instancing===!0||se.isSkinnedMesh&&qe.skinning===!1||!se.isSkinnedMesh&&qe.skinning===!0||se.isInstancedMesh&&qe.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&qe.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&qe.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&qe.instancingMorph===!1&&se.morphTexture!==null||qe.envMap!==it||te.fog===!0&&qe.fog!==ze||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ee.numPlanes||qe.numIntersection!==ee.numIntersection)||qe.vertexAlphas!==ct||qe.vertexTangents!==Mt||qe.morphTargets!==et||qe.morphNormals!==vt||qe.morphColors!==Kt||qe.morphTargetsCount!==pn||qe.numLightProbeGrids!==en(D.state.lightProbeGridArray)?Dt=!0:(qe.outputColorSpace!==Fe||qe.toneMapping!==Qt)&&(os=!0):(Dt=!0,qe.__version=te.version);let mn=qe.currentProgram;(Dt===!0||os===!0)&&(mn=os===!0?rs(te,V,se,Fe,Qt):Rn(te,V,se),K&&te.isNodeMaterial&&K.onUpdateProgram(te,mn,qe));let Yo=!1,Fi=!1,as=!1,Ct=mn.getUniforms(),An=qe.uniforms;if(Me.useProgram(mn.program)&&(Yo=!0,Fi=!0,as=!0),te.id!==$&&($=te.id,Fi=!0),Yo||de!==y){Me.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Ct.setValue(F,"projectionMatrix",y.projectionMatrix),Ct.setValue(F,"viewMatrix",y.matrixWorldInverse);let tn=Ct.map.cameraPosition;tn!==void 0&&tn.setValue(F,ge.setFromMatrixPosition(y.matrixWorld)),tt.logarithmicDepthBuffer&&Ct.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Ct.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),de!==y&&(de=y,Fi=!0,as=!0)}if(qe.needsLights&&(xn.state.sunShadowMap.length>0&&Ct.setValue(F,"sunShadowMap",xn.state.sunShadowMap,je),xn.state.directionalShadowMap.length>0&&Ct.setValue(F,"directionalShadowMap",xn.state.directionalShadowMap,je),xn.state.spotShadowMap.length>0&&Ct.setValue(F,"spotShadowMap",xn.state.spotShadowMap,je),xn.state.pointShadowMap.length>0&&Ct.setValue(F,"pointShadowMap",xn.state.pointShadowMap,je)),se.isSkinnedMesh){Ct.setOptional(F,se,"bindMatrix"),Ct.setOptional(F,se,"bindMatrixInverse");let Ot=se.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),Ct.setValue(F,"boneTexture",Ot.boneTexture,je))}se.isBatchedMesh&&(Ct.setOptional(F,se,"batchingTexture"),Ct.setValue(F,"batchingTexture",se._matricesTexture,je),Ct.setOptional(F,se,"batchingIdTexture"),Ct.setValue(F,"batchingIdTexture",se._indirectTexture,je),Ct.setOptional(F,se,"batchingColorTexture"),se._colorsTexture!==null&&Ct.setValue(F,"batchingColorTexture",se._colorsTexture,je));let Jn=ce.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&h.update(se,ce,mn),(Fi||qe.receiveShadow!==se.receiveShadow)&&(qe.receiveShadow=se.receiveShadow,Ct.setValue(F,"receiveShadow",se.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&V.environment!==null&&(An.envMapIntensity.value=V.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=eM()),Fi){if(Ct.setValue(F,"toneMappingExposure",I.toneMappingExposure),qe.needsLights&&Ec(An,as),ze&&te.fog===!0&&Ce.refreshFogUniforms(An,ze),Ce.refreshMaterialUniforms(An,te,Be,We,D.state.transmissionRenderTarget[y.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Ot=C,tn=0;for(let ii of D.state.lightProbeGridArray)ii.texture!==null&&(Ot.textures[tn]=ii.texture,Ot.min[tn]=ii.boundingBox.min,Ot.max[tn]=ii.boundingBox.max,Ot.resolution[tn]=ii.resolution,Ot.intensity[tn]=ii.intensity,tn++);for(let ii in Ot)Ot[ii].length=tn;An.probesSH.value=Ot.textures,An.probesMin.value=Ot.min,An.probesMax.value=Ot.max,An.probesResolution.value=Ot.resolution,An.probesIntensity.value=Ot.intensity}wr.upload(F,zi(qe),An,je)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(wr.upload(F,zi(qe),An,je),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Ct.setValue(F,"center",se.center),Ct.setValue(F,"modelViewMatrix",se.modelViewMatrix),Ct.setValue(F,"normalMatrix",se.normalMatrix),Ct.setValue(F,"modelMatrix",se.matrixWorld),te.uniformsGroups!==void 0){let Ot=te.uniformsGroups;for(let tn=0,ii=Ot.length;tn<ii;tn++){let Eh=Ot[tn];z.update(Eh,mn),z.bind(Eh,mn)}}return mn}function Ec(y,V){y.ambientLightColor.needsUpdate=V,y.sunLights.needsUpdate=V,y.sunLightShadows.needsUpdate=V,y.directionalLights.needsUpdate=V,y.directionalLightShadows.needsUpdate=V,y.pointLights.needsUpdate=V,y.pointLightShadows.needsUpdate=V,y.spotLights.needsUpdate=V,y.spotLightShadows.needsUpdate=V,y.rectAreaLights.needsUpdate=V,y.hemisphereLights.needsUpdate=V}function Wo(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return Ae},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(y,V,ce){let te=Ve.get(y);te.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Ve.get(y.texture).__webglTexture=V,Ve.get(y.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ce,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,V){let ce=Ve.get(y);ce.__webglFramebuffer=V,ce.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(y,V=0,ce=0){fe=y,Ae=V,W=ce;let te=null,se=!1,ze=!1;if(y){let Fe=Ve.get(y);if(Fe.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(F.FRAMEBUFFER,Fe.__webglFramebuffer),Ee.copy(y.viewport),Re.copy(y.scissor),st=y.scissorTest,Me.viewport(Ee),Me.scissor(Re),Me.setScissorTest(st),$=-1;return}else if(Fe.__webglFramebuffer===void 0)je.setupRenderTarget(y);else if(Fe.__hasExternalTextures)je.rebindTextures(y,Ve.get(y.texture).__webglTexture,Ve.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let ct=y.depthTexture;if(Fe.__boundDepthTexture!==ct){if(ct!==null&&Ve.has(ct)&&(y.width!==ct.image.width||y.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(y)}}let Ge=y.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(ze=!0);let it=Ve.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(it[V])?te=it[V][ce]:te=it[V],se=!0):y.samples>0&&je.useMultisampledRTT(y)===!1?te=Ve.get(y).__webglMultisampledFramebuffer:Array.isArray(it)?te=it[ce]:te=it,Ee.copy(y.viewport),Re.copy(y.scissor),st=y.scissorTest}else Ee.copy($e).multiplyScalar(Be).round(),Re.copy(nt).multiplyScalar(Be).round(),st=we;if(ce!==0&&(te=G),Me.bindFramebuffer(F.FRAMEBUFFER,te)&&Me.drawBuffers(y,te),Me.viewport(Ee),Me.scissor(Re),Me.setScissorTest(st),se){let Fe=Ve.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,Fe.__webglTexture,ce)}else if(ze){let Fe=V;for(let Ge=0;Ge<y.textures.length;Ge++){let it=Ve.get(y.textures[Ge]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ge,it.__webglTexture,ce,Fe)}}else if(y!==null&&ce!==0){let Fe=Ve.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Fe.__webglTexture,ce)}$=-1};function Er(y){let V=Ve.get(y);return(V.__readFormat!==y.format||V.__readType!==y.type)&&(V.__readFormat=y.format,V.__readType=y.type,V.__formatReadable=tt.textureFormatReadable(y.format),V.__typeReadable=tt.textureTypeReadable(y.type)),V}this.readRenderTargetPixels=function(y,V,ce,te,se,ze,Ze,Fe=0){if(!(y&&y.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Ve.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ze!==void 0&&(Ge=Ge[Ze]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge){let it=Me.getBoundFramebuffer(F.READ_FRAMEBUFFER);Me.bindFramebuffer(F.READ_FRAMEBUFFER,Ge);try{let ct=y.textures[Fe],Mt=ct.format,et=ct.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Fe);let vt=Er(ct);if(vt.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=y.width-te&&ce>=0&&ce<=y.height-se&&F.readPixels(V,ce,te,se,B.convert(Mt),B.convert(et),ze)}finally{Me.bindFramebuffer(F.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(y,V,ce,te,se,ze,Ze,Fe=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=Ve.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ze!==void 0&&(Ge=Ge[Ze]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge)if(V>=0&&V<=y.width-te&&ce>=0&&ce<=y.height-se){let it=Me.getBoundFramebuffer(F.READ_FRAMEBUFFER);Me.bindFramebuffer(F.READ_FRAMEBUFFER,Ge);let ct=y.textures[Fe],Mt=ct.format,et=ct.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Fe);let vt=Er(ct);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Kt),F.bufferData(F.PIXEL_PACK_BUFFER,ze.byteLength,F.STREAM_READ),F.readPixels(V,ce,te,se,B.convert(Mt),B.convert(et),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),Me.bindFramebuffer(F.READ_FRAMEBUFFER,it);let Qt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await qu(F,Qt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Kt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ze),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Kt),F.deleteSync(Qt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,V=null,ce=0){let te=Math.pow(2,-ce),se=Math.floor(y.image.width*te),ze=Math.floor(y.image.height*te),Ze=V!==null?V.x:0,Fe=V!==null?V.y:0;je.setTexture2D(y,0),Me.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,ce,0,0,Ze,Fe,se,ze),Me.unbindTexture()},this.copyTextureToTexture=function(y,V,ce=null,te=null,se=0,ze=0){let Ze,Fe,Ge,it,ct,Mt,et,vt,Kt,Qt=y.isCompressedTexture?y.mipmaps[ze]:y.image;if(ce!==null)Ze=ce.max.x-ce.min.x,Fe=ce.max.y-ce.min.y,Ge=ce.isBox3?ce.max.z-ce.min.z:1,it=ce.min.x,ct=ce.min.y,Mt=ce.isBox3?ce.min.z:0;else{let Ct=Math.pow(2,-se);Ze=Math.floor(y.width*Ct),Fe=Math.floor(y.height*Ct),y.isDataArrayTexture?Ge=Qt.depth:y.isData3DTexture?Ge=Math.floor(Qt.depth*Ct):Ge=1,it=0,ct=0,Mt=0}te!==null?(et=te.x,vt=te.y,Kt=te.z):(et=0,vt=0,Kt=0);let zt=B.convert(V.format),pn=B.convert(V.type),qe;V.isData3DTexture?(je.setTexture3D(V,0),qe=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(je.setTexture2DArray(V,0),qe=F.TEXTURE_2D_ARRAY):(je.setTexture2D(V,0),qe=F.TEXTURE_2D),Me.activeTexture(F.TEXTURE0),Me.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),Me.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Me.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);let xn=Me.getParameter(F.UNPACK_ROW_LENGTH),Dt=Me.getParameter(F.UNPACK_IMAGE_HEIGHT),os=Me.getParameter(F.UNPACK_SKIP_PIXELS),mn=Me.getParameter(F.UNPACK_SKIP_ROWS),Yo=Me.getParameter(F.UNPACK_SKIP_IMAGES);Me.pixelStorei(F.UNPACK_ROW_LENGTH,Qt.width),Me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Qt.height),Me.pixelStorei(F.UNPACK_SKIP_PIXELS,it),Me.pixelStorei(F.UNPACK_SKIP_ROWS,ct),Me.pixelStorei(F.UNPACK_SKIP_IMAGES,Mt);let Fi=y.isDataArrayTexture||y.isData3DTexture,as=V.isDataArrayTexture||V.isData3DTexture;if(y.isDepthTexture){let Ct=Ve.get(y),An=Ve.get(V),Jn=Ve.get(Ct.__renderTarget),Ot=Ve.get(An.__renderTarget);Me.bindFramebuffer(F.READ_FRAMEBUFFER,Jn.__webglFramebuffer),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let tn=0;tn<Ge;tn++)Fi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ve.get(y).__webglTexture,se,Mt+tn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ve.get(V).__webglTexture,ze,Kt+tn)),F.blitFramebuffer(it,ct,it+Ze,ct+Fe,et,vt,et+Ze,vt+Fe,F.DEPTH_BUFFER_BIT,F.NEAREST);Me.bindFramebuffer(F.READ_FRAMEBUFFER,null),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(se!==0||y.isRenderTargetTexture||Ve.has(y)){let Ct=Ve.get(y),An=Ve.get(V);Me.bindFramebuffer(F.READ_FRAMEBUFFER,X),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,q);for(let Jn=0;Jn<Ge;Jn++)Fi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ct.__webglTexture,se,Mt+Jn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ct.__webglTexture,se),as?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,An.__webglTexture,ze,Kt+Jn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,An.__webglTexture,ze),se!==0?F.blitFramebuffer(it,ct,it+Ze,ct+Fe,et,vt,et+Ze,vt+Fe,F.COLOR_BUFFER_BIT,F.NEAREST):as?F.copyTexSubImage3D(qe,ze,et,vt,Kt+Jn,it,ct,Ze,Fe):F.copyTexSubImage2D(qe,ze,et,vt,it,ct,Ze,Fe);Me.bindFramebuffer(F.READ_FRAMEBUFFER,null),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else as?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(qe,ze,et,vt,Kt,Ze,Fe,Ge,zt,pn,Qt.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(qe,ze,et,vt,Kt,Qt.width,Qt.height,Ge,zt,Qt.data):F.texSubImage3D(qe,ze,et,vt,Kt,Ze,Fe,Ge,zt,pn,Qt):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ze,et,vt,Ze,Fe,zt,pn,Qt.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ze,et,vt,Qt.width,Qt.height,zt,Qt.data):F.texSubImage2D(F.TEXTURE_2D,ze,et,vt,Ze,Fe,zt,pn,Qt);Me.pixelStorei(F.UNPACK_ROW_LENGTH,xn),Me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Dt),Me.pixelStorei(F.UNPACK_SKIP_PIXELS,os),Me.pixelStorei(F.UNPACK_SKIP_ROWS,mn),Me.pixelStorei(F.UNPACK_SKIP_IMAGES,Yo),ze===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&F.generateMipmap(qe),Me.unbindTexture()},this.initRenderTarget=function(y){Ve.get(y).__webglFramebuffer===void 0&&je.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?je.setTextureCube(y,0):y.isData3DTexture?je.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?je.setTexture2DArray(y,0):je.setTexture2D(y,0),Me.unbindTexture()},this.resetState=function(){Ae=0,W=0,fe=null,Me.reset(),L.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var Od={type:"change"},lh={type:"start"},Hd={type:"end"},dc=new Gi,kd=new yn,tM=Math.cos(70*Mr.DEG2RAD),an=new U,Pn=2*Math.PI,Tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ch=1e-6,fc=class extends Mo{constructor(e,t=null){super(e,t),this.state=Tt.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hn.ROTATE,MIDDLE:Hn.DOLLY,RIGHT:Hn.PAN},this.touches={ONE:Zi.ROTATE,TWO:Zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Wt,this._lastTargetPosition=new U,this._quat=new Wt().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new pr,this._sphericalDelta=new pr,this._scale=1,this._panOffset=new U,this._rotateStart=new xe,this._rotateEnd=new xe,this._rotateDelta=new xe,this._panStart=new xe,this._panEnd=new xe,this._panDelta=new xe,this._dollyStart=new xe,this._dollyEnd=new xe,this._dollyDelta=new xe,this._dollyDirection=new U,this._mouse=new xe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=iM.bind(this),this._onPointerDown=nM.bind(this),this._onPointerUp=sM.bind(this),this._onContextMenu=hM.bind(this),this._onMouseWheel=aM.bind(this),this._onKeyDown=AM.bind(this),this._onTouchStart=cM.bind(this),this._onTouchMove=lM.bind(this),this._onMouseDown=rM.bind(this),this._onMouseMove=oM.bind(this),this._interceptControlDown=uM.bind(this),this._interceptControlUp=dM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Tt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Od),this.update(),this.state=Tt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;an.copy(t).sub(this.target),an.applyQuaternion(this._quat),this._spherical.setFromVector3(an),this.autoRotate&&this.state===Tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Pn:n>Math.PI&&(n-=Pn),s<-Math.PI?s+=Pn:s>Math.PI&&(s-=Pn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(an.setFromSpherical(this._spherical),an.applyQuaternion(this._quatInverse),t.copy(this.target).add(an),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=an.length();o=this._clampDistance(a*this._scale);let A=a-o;this.object.position.addScaledVector(this._dollyDirection,A),this.object.updateMatrixWorld(),r=!!A}else if(this.object.isOrthographicCamera){let a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let A=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=A!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=an.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(dc.origin.copy(this.object.position),dc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(dc.direction))<tM?this.object.lookAt(this.target):(kd.setFromNormalAndCoplanarPoint(this.object.up,this.target),dc.intersectPlane(kd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ch||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ch||this._lastTargetPosition.distanceToSquared(this.target)>ch?(this.dispatchEvent(Od),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Pn/60*this.autoRotateSpeed*e:Pn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){an.setFromMatrixColumn(t,0),an.multiplyScalar(-e),this._panOffset.add(an)}_panUp(e,t){this.screenSpacePanning===!0?an.setFromMatrixColumn(t,1):(an.setFromMatrixColumn(t,0),an.crossVectors(this.object.up,an)),an.multiplyScalar(e),this._panOffset.add(an)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;an.copy(s).sub(this.target);let r=an.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new xe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function nM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function iM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function sM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hd),this.state=Tt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function rM(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Hn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Tt.DOLLY;break;case Hn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Tt.ROTATE}break;case Hn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Tt.PAN}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(lh)}function oM(i){switch(this.state){case Tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function aM(i){this.enabled===!1||this.enableZoom===!1||this.state!==Tt.NONE||(i.preventDefault(),this.dispatchEvent(lh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Hd))}function AM(i){this.enabled!==!1&&this._handleKeyDown(i)}function cM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Zi.ROTATE:if(this.enableRotate===!1){this.state=Tt.NONE;break}this._handleTouchStartRotate(i),this.state=Tt.TOUCH_ROTATE;break;case Zi.PAN:if(this.enablePan===!1){this.state=Tt.NONE;break}this._handleTouchStartPan(i),this.state=Tt.TOUCH_PAN;break;default:this.state=Tt.NONE}break;case 2:switch(this.touches.TWO){case Zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Tt.TOUCH_DOLLY_PAN;break;case Zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Tt.TOUCH_DOLLY_ROTATE;break;default:this.state=Tt.NONE}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(lh)}function lM(i){switch(this._trackPointer(i),this.state){case Tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Tt.NONE}}function hM(i){this.enabled!==!1&&i.preventDefault()}function uM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function dM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}
var pc=null,nf="./assets/flag-agr.webp";
var sf={sec1:16245920,sec2:12575708,sec3:12374234,sec4:15713215,hub:13888477,wc:15000804,arr:15392715,adm:14932206,coz:16179142,circ:15855588},hh={covil:15254592,base:2856556,abrigo:1989237,cla:12395564},Gn={"10h":{label:"10h",title:"Manh\xE3 (10h \xB7 sol na entrada)",pos:[26,22,18],color:16775144,intensity:2.35,hemi:[15464191,13945006,.78],amb:.18,envInt:.48,sky:{hor:15003890,mid:10078440,top:5674696}},"15h":{label:"15h",title:"S\xE1bado (15h \xB7 sol no parque)",pos:[-26,28,16],color:16773850,intensity:2.45,hemi:[15266815,13812904,.74],amb:.18,envInt:.46,sky:{hor:14675182,mid:10209254,top:6200008}},"18h":{label:"18h",title:"Fim de tarde (18h \xB7 sol rasante)",pos:[-36,11,-12],color:16763028,intensity:2.55,hemi:[16112068,11049862,.62],amb:.16,envInt:.4,sky:{hor:15784130,mid:12892367,top:5666984}}};function rf(i){let e=Math.min(8,i.capabilities.getMaxAnisotropy?i.capabilities.getMaxAnisotropy():4),t=new Map,n=(we,N={})=>{if(Object.keys(N).every(Y=>Y==="roughness"||Y==="metalness"||Y==="envMapIntensity")){let Y=`${we}|${N.roughness??.92}|${N.metalness??0}|${N.envMapIntensity??1}`,oe=t.get(Y);return oe||(oe=new Jt({color:we,roughness:.92,metalness:0,...N}),t.set(Y,oe)),oe}return new Jt({color:we,roughness:.92,metalness:0,...N})},s=(we,N=!0,J=null)=>{let Q=new kn(we);return N&&(Q.colorSpace=Xt),Q.wrapS=Q.wrapT=js,Q.anisotropy=e,J&&Q.repeat.set(J[0],J[1]),Q};function r(we,N){let J=document.createElement("canvas"),Q=document.createElement("canvas");J.width=J.height=Q.width=Q.height=512;let Y=J.getContext("2d"),oe=Q.getContext("2d"),ge=N,_e=()=>(ge=ge*16807%2147483647)/2147483647,Ue=9,Le=512/Ue,Ye=parseInt(we.slice(1,3),16),F=parseInt(we.slice(3,5),16),Ke=parseInt(we.slice(5,7),16);Y.fillStyle=we,Y.fillRect(0,0,512,512),oe.fillStyle="#c8c8c8",oe.fillRect(0,0,512,512);for(let Qe=0;Qe<Ue;Qe++){let tt=85.33333333333333,Me=-(Qe%2)*tt/2-_e()*6;for(;Me<512;){let ht=(_e()-.5)*32;Y.fillStyle=`rgb(${Math.max(0,Math.min(255,Ye+ht))|0},${Math.max(0,Math.min(255,F+ht*.9))|0},${Math.max(0,Math.min(255,Ke+ht*.8))|0})`,Y.fillRect(Me,Qe*Le,tt-2,Le);let Ve=175+(_e()*55|0);oe.fillStyle=`rgb(${Ve},${Ve},${Ve})`,oe.fillRect(Me,Qe*Le,tt-2,Le);for(let je=0;je<5;je++){let R=Me+4+_e()*(tt-10);Y.fillStyle=_e()>.5?"rgba(255,245,230,0.06)":"rgba(30,18,8,0.08)",Y.fillRect(R,Qe*Le+1,2,Le-5),oe.fillStyle="rgba(130,130,130,0.35)",oe.fillRect(R,Qe*Le+1,2,Le-5)}Y.fillStyle="rgba(0,0,0,0.30)",Y.fillRect(Me,Qe*Le+Le-4,tt-2,4),Y.fillStyle="rgba(0,0,0,0.14)",Y.fillRect(Me+tt-4,Qe*Le,2,Le),oe.fillStyle="#202020",oe.fillRect(Me,Qe*Le+Le-4,tt-2,4),oe.fillStyle="#383838",oe.fillRect(Me+tt-4,Qe*Le,2,Le),Me+=tt}}return{map:s(J,!0),bumpMap:s(Q,!1)}}function o(we,N,J=8){let Q=document.createElement("canvas"),Y=document.createElement("canvas");Q.width=Q.height=Y.width=Y.height=512;let oe=Q.getContext("2d"),ge=Y.getContext("2d"),_e=N,Ue=()=>(_e=_e*16807%2147483647)/2147483647,Le=parseInt(we.slice(1,3),16),Ye=parseInt(we.slice(3,5),16),F=parseInt(we.slice(5,7),16),Ke=512/J;for(let Qe=0;Qe<J;Qe++){let tt=(Ue()-.5)*14;oe.fillStyle=`rgb(${Math.max(0,Math.min(255,Le+tt))|0},${Math.max(0,Math.min(255,Ye+tt*.92))|0},${Math.max(0,Math.min(255,F+tt*.84))|0})`,oe.fillRect(Qe*Ke,0,Ke,512);let Me=195+(Ue()*35|0);ge.fillStyle=`rgb(${Me},${Me},${Me})`,ge.fillRect(Qe*Ke,0,Ke,512);for(let ht=0;ht<6;ht++){let Ve=Qe*Ke+3+Ue()*(Ke-6);oe.fillStyle=Ue()>.5?"rgba(255,250,238,0.05)":"rgba(60,40,18,0.05)",oe.fillRect(Ve,0,2,512)}oe.fillStyle="rgba(55,38,20,0.16)",oe.fillRect(Qe*Ke,0,2,512),ge.fillStyle="#555555",ge.fillRect(Qe*Ke,0,2,512)}return{map:s(Q,!0,[.45,.45]),bumpMap:s(Y,!1,[.45,.45])}}function a(we){let N=document.createElement("canvas"),J=document.createElement("canvas");N.width=N.height=J.width=J.height=512;let Q=N.getContext("2d"),Y=J.getContext("2d"),oe=parseInt(we.slice(1,3),16),ge=parseInt(we.slice(3,5),16),_e=parseInt(we.slice(5,7),16),Ue=8,Le=512/Ue,Ye=31,F=()=>(Ye=Ye*16807%2147483647)/2147483647;for(let Ke=0;Ke<Ue;Ke++){let Qe=(F()-.5)*14;Q.fillStyle=`rgb(${oe+Qe|0},${ge+Qe*.9|0},${_e+Qe*.85|0})`,Q.fillRect(0,Ke*Le,512,Le),Y.fillStyle="#c8c8c8",Y.fillRect(0,Ke*Le,512,Le),Q.fillStyle="rgba(30,20,10,0.22)",Q.fillRect(0,Ke*Le,512,3),Q.fillStyle="rgba(255,245,225,0.08)",Q.fillRect(0,Ke*Le+3,512,2),Y.fillStyle="#404040",Y.fillRect(0,Ke*Le,512,3)}return{map:s(N,!0,[.4,.4]),bumpMap:s(J,!1,[.4,.4])}}let A=o("#D8BF92",13,8),c=a("#8A6A45"),l=r("#9A8466",7),u=r("#7A6650",19),d=(()=>{let we=document.createElement("canvas"),N=document.createElement("canvas");we.width=we.height=N.width=N.height=256;let J=we.getContext("2d"),Q=N.getContext("2d");J.fillStyle="#B48A5A",J.fillRect(0,0,256,256),Q.fillStyle="#d0d0d0",Q.fillRect(0,0,256,256);for(let Y=0;Y<8;Y++)J.fillStyle=`rgba(${Y%2?90:30},${Y%2?60:20},20,${Y%2?.1:.06})`,J.fillRect(0,Y*32,256,32),J.fillStyle="rgba(40,25,10,.52)",J.fillRect(0,Y*32,256,2),Q.fillStyle="#303030",Q.fillRect(0,Y*32,256,2);return{map:s(we,!0,[.25,.25]),bumpMap:s(N,!1,[.25,.25])}})(),p=(()=>{let we=document.createElement("canvas"),N=document.createElement("canvas");we.width=we.height=N.width=N.height=256;let J=we.getContext("2d"),Q=N.getContext("2d");J.fillStyle="#fff",J.fillRect(0,0,256,256),Q.fillStyle="#d8d8d8",Q.fillRect(0,0,256,256);let Y=5,oe=()=>(Y=Y*16807%2147483647)/2147483647;for(let ge=0;ge<5;ge++){let _e=232+oe()*20;J.fillStyle=`rgb(${_e|0},${_e-6|0},${_e-14|0})`,J.fillRect(0,ge*51,256,49),J.fillStyle="rgba(70,45,20,.50)",J.fillRect(0,ge*51+49,256,2),Q.fillStyle="#404040",Q.fillRect(0,ge*51+49,256,2);let Ue=40+oe()*170|0;J.fillRect(Ue,ge*51,2,49),Q.fillRect(Ue,ge*51,2,49)}return{map:s(we,!0),bumpMap:s(N,!1)}})(),f=new Map;function _(we,N){let J=`${we}|${N}`;if(f.has(J))return f.get(J);let Q=document.createElement("canvas");Q.width=512,Q.height=256;let Y=Q.getContext("2d");Y.fillStyle="#18324B",Y.fillRect(0,0,512,256),Y.strokeStyle="rgba(130,175,212,0.45)",Y.lineWidth=1.5;for(let ge=0;ge<=16;ge++)Y.beginPath(),Y.moveTo(ge*32,0),Y.lineTo(ge*32,256),Y.stroke();for(let ge=0;ge<=8;ge++)Y.beginPath(),Y.moveTo(0,ge*32),Y.lineTo(512,ge*32),Y.stroke();Y.strokeStyle="#9BBAD4",Y.lineWidth=4;for(let ge=0;ge<=4;ge++)Y.beginPath(),Y.moveTo(ge*128,0),Y.lineTo(ge*128,256),Y.stroke();for(let ge=0;ge<=2;ge++)Y.beginPath(),Y.moveTo(0,ge*128),Y.lineTo(512,ge*128),Y.stroke();let oe=new Jt({map:s(Q,!0,[we,N]),roughness:.28,metalness:.28,envMapIntensity:1.2});return f.set(J,oe),oe}let m=new Jt({color:13166327,transparent:!0,opacity:.3,roughness:.05,metalness:.18,envMapIntensity:1.75,depthWrite:!1}),v=n(16249576,{roughness:.92});v.side=sn;let M=n(16250094,{roughness:.92});M.side=sn;let T=n(16777215,{map:A.map,bumpMap:A.bumpMap,bumpScale:.014,roughness:.86});T.side=sn;let C=n(16777215,{map:l.map,bumpMap:l.bumpMap,bumpScale:.032,roughness:.9});C.side=sn;let P={slab:n(12170668,{roughness:.95}),door:n(8018486,{roughness:.72}),doorIn:n(11569758,{roughness:.78}),frame:n(4606802,{roughness:.45,metalness:.25}),glass:m,loft:n(14272934,{roughness:.88}),post:n(9140828,{roughness:.84}),wood:n(10187848,{roughness:.76}),steel:n(13225424,{metalness:.55,roughness:.38,envMapIntensity:1.2}),white:n(15987697,{roughness:.78}),grey:n(11120306,{roughness:.72}),dark:n(2764598,{roughness:.65}),cardboard:n(13215339,{roughness:.9}),deckTop:n(16777215,{map:d.map,bumpMap:d.bumpMap,bumpScale:.025,roughness:.86}),deckSide:n(11831898,{roughness:.86}),cork:n(13214315,{roughness:.92}),porc:n(16448248,{roughness:.22,envMapIntensity:1.1}),inox:n(12107202,{metalness:.7,roughness:.28,envMapIntensity:1.3}),tray:n(14476520,{roughness:.42}),mirror:n(14477807,{metalness:.85,roughness:.08,envMapIntensity:1.6}),glassM:new Jt({color:12575733,transparent:!0,opacity:.28,roughness:.05,metalness:.15,envMapIntensity:1.5,depthWrite:!1}),stone:n(10132116,{roughness:.94}),gold:n(13214247,{metalness:.65,roughness:.3,envMapIntensity:1.3})},D={base:{...P,inside:v,ext:T,roofTop:n(16777215,{map:c.map,bumpMap:c.bumpMap,bumpScale:.018,roughness:.78}),ceil:n(15324846,{roughness:.88}),roofEdge:n(7230262,{roughness:.85})},madeira:{...P,inside:M,ext:C,roofTop:n(16777215,{map:u.map,bumpMap:u.bumpMap,bumpScale:.038,roughness:.88}),ceil:n(16052198,{roughness:.88}),roofEdge:n(6179640,{roughness:.85})}},g=new Map;function S(we,N){let J=we==="wc"||we==="coz",Q=`${we}|${N&&!J?1:0}`;if(g.has(Q))return g.get(Q);let Y=N&&!J?n(new ke(sf[we]).lerp(new ke(13805687),.72).getHex(),{map:p.map,bumpMap:p.bumpMap,bumpScale:.012,roughness:.78}):n(sf[we],{roughness:J?.62:.92});return g.set(Q,Y),Y}let k=new Map;function I(we){if(k.has(we))return k.get(we);let N=document.createElement("canvas");N.width=N.height=256;let J=N.getContext("2d");J.fillStyle="rgba(255,255,255,0.28)",J.fillRect(0,0,256,256),J.strokeStyle="#6a6a6a",J.lineWidth=7,J.setLineDash([26,16]),J.strokeRect(10,10,236,236),J.fillStyle="#4b4b4b",J.font="bold 96px system-ui, sans-serif",J.textAlign="center",J.textBaseline="middle",J.fillText(we,128,132);let Q=new kn(N);Q.colorSpace=Xt,Q.anisotropy=4;let Y=new Ln({map:Q,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});return k.set(we,Y),Y}let H=new Map,K=we=>{if(H.has(we))return H.get(we);let N=new Jt({color:we,side:sn,roughness:.8});return H.set(we,N),N},G={},X=new Image;X.src=nf;let q=null,Ae=null;function W(we,N){if(G[we])return G[we];let J=document.createElement("canvas");J.width=240,J.height=160;let Q=J.getContext("2d");we==="pt"?(Q.fillStyle="#046A38",Q.fillRect(0,0,96,160),Q.fillStyle="#DA291C",Q.fillRect(96,0,144,160),Q.fillStyle="#FFE000",Q.beginPath(),Q.arc(96,80,30,0,7),Q.fill(),Q.fillStyle="#fff",Q.beginPath(),Q.arc(96,80,16,0,7),Q.fill()):we==="cascais"?(Q.fillStyle="#fff",Q.fillRect(0,0,240,160),Q.fillStyle="#1F4E9C",Q.fillRect(0,0,120,80),Q.fillRect(120,80,120,80),Q.fillStyle="#C9A227",Q.beginPath(),Q.arc(120,80,22,0,7),Q.fill()):(Q.fillStyle="#135035",Q.fillRect(0,0,240,160),Q.strokeStyle="#FDF7B9",Q.lineWidth=6,Q.strokeRect(8,8,224,144),q=J);let Y=new kn(J);if(Y.colorSpace=Xt,Y.anisotropy=4,we!=="pt"&&we!=="cascais"){Ae=Y;let ge=_e=>{q.getContext("2d").drawImage(_e,58,18,124,124),Ae.needsUpdate=!0,N&&N()};X.complete&&X.naturalWidth>0?ge(X):X.addEventListener("load",()=>ge(X),{once:!0})}let oe=new Jt({map:Y,side:sn,roughness:.8});return G[we]=oe,oe}let fe=(()=>{let we=document.createElement("canvas");we.width=we.height=128;let N=we.getContext("2d"),J=N.createRadialGradient(64,64,6,64,64,62);return J.addColorStop(0,"rgba(20,32,20,0.28)"),J.addColorStop(.55,"rgba(20,32,20,0.12)"),J.addColorStop(1,"rgba(20,32,20,0)"),N.fillStyle=J,N.fillRect(0,0,128,128),new Ln({map:new kn(we),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})})(),$=new ao(1,1);{let we=$.attributes.position;for(let N=0;N<we.count;N++){let J=we.getX(N),Q=we.getY(N),Y=we.getZ(N),oe=1+.11*Math.sin(J*4.1+Q*3.2)*Math.cos(Y*3.7-J*2.1);we.setXYZ(N,J*oe,Q*oe*.88,Y*oe)}$.computeVertexNormals()}let de=new Lt(.09,.19,1,9).translate(0,.5,0),Ee=new Wi(1,18).rotateX(-Math.PI/2),Re=n(6374445,{roughness:.95}),st=new Jt({color:16777215,roughness:.92,metalness:0,flatShading:!0,envMapIntensity:.3}),ae={legs:new Lt(.095,.08,.82,12),torso:new Lt(.185,.155,.58,14),shoulders:new Sn(.195,14,10).scale(1.12,.45,.72),lenco:new co(.11,.038,8,18),head:new Sn(.112,16,12),arm:new Lt(.046,.04,.56,8),footShadow:new Wi(.32,14).rotateX(-Math.PI/2)},Ie={legs:n(3359068,{roughness:.85}),shirt:n(13218427,{roughness:.88}),shadow:fe},De=new gs({color:4865843,transparent:!0,opacity:.26}),We=new U(...Gn["15h"].pos).normalize(),Be=new nn({side:jt,depthWrite:!1,fog:!1,uniforms:{uHor:{value:new ke(Gn["15h"].sky.hor)},uMid:{value:new ke(Gn["15h"].sky.mid)},uTop:{value:new ke(Gn["15h"].sky.top)},uGnd:{value:new ke(13621708)},uSunDir:{value:We.clone()}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 uHor, uMid, uTop, uGnd, uSunDir; varying vec3 vD;
      void main(){
        float h = vD.y;
        vec3 c = h >= -0.02 ? mix(uHor, uMid, smoothstep(-0.02, 0.14, h)) : mix(uHor, uGnd, smoothstep(-0.02, -0.18, h));
        c = mix(c, uTop, smoothstep(0.14, 0.72, max(h, 0.0)));
        float sd = max(dot(normalize(vD), uSunDir), 0.0);
        c += vec3(1.0, 0.96, 0.86) * (pow(sd, 14.0) * 0.14 + pow(sd, 160.0) * 0.42);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),Oe=new lt(new Sn(320,28,18),Be);Oe.renderOrder=-10;function dt(we,N){let J=new ds,Q=new nn({side:jt,uniforms:{uTop:{value:new ke(N?660787:8303835)},uHor:{value:new ke(N?1714510:15593963)},uBot:{value:new ke(N?1449262:13025192)},uSun:{value:new ke(N?9152744:16773846)},uSunDir:{value:N?new U(-.62,.34,-.72).normalize():We.clone()},uSunPow:{value:N?.55:1.25}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 uTop, uHor, uBot, uSun, uSunDir; uniform float uSunPow; varying vec3 vD;
        void main(){
          vec3 d = normalize(vD);
          vec3 c = d.y >= 0.0 ? mix(uHor, uTop, smoothstep(0.0, 0.75, d.y)) : mix(uHor, uBot, smoothstep(0.0, 0.55, -d.y));
          c += uSun * pow(max(dot(d, uSunDir), 0.0), 10.0) * uSunPow;
          gl_FragColor = vec4(c, 1.0);
        }`}),Y=new lt(new Sn(20,20,14),Q);J.add(Y);let oe=we.fromScene(J,.04);return Y.geometry.dispose(),Q.dispose(),oe.texture}let $e=new _r(i);$e.compileEquirectangularShader();let nt={day:dt($e,!1),night:dt($e,!0)};return $e.dispose(),{MAX_ANISO:e,std:n,palettes:D,solarMat:_,floorMat:S,cantoMat:I,flagMatOf:K,getSiteFlagMat:W,shadowDiscMat:fe,treeLobeGeo:$,treeTrunkGeo:de,discGeo:Ee,treeTrunkMat:Re,treeCrownMat:st,PGEO:ae,PMAT:Ie,edgeMat:De,daySky:Oe,daySkyMat:Be,ENV:nt}}function Uo(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,A=new Rt;A.morphTargetsRelative=a;let c=0;for(let l=0;l<i.length;++l){let u=i[l],d=0,p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;A.addGroup(c,f,l),c+=f}}if(t){let l=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+l);l+=i[d].attributes.position.count}A.setIndex(u)}for(let l in r){let u=of(r[l]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;A.setAttribute(l,u)}for(let l in o){let u=o[l][0].length;if(u!==0){A.morphAttributes=A.morphAttributes||{},A.morphAttributes[l]=[];for(let d=0;d<u;++d){let p=[];for(let _=0;_<o[l].length;++_)p.push(o[l][_][d]);let f=of(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;A.morphAttributes[l].push(f)}}}return A}function of(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let l=i[c];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=l.isInterleavedBufferAttribute?Dn:l.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*t}let o=new e(r),a=new yt(o,t,n),A=0;for(let c=0;c<i.length;++c){let l=i[c];if(l.isInterleavedBufferAttribute){let u=A/t;for(let d=0,p=l.count;d<p;d++)for(let f=0;f<t;f++){let _=l.getComponent(d,f);a.setComponent(d+u,f,_)}}else o.set(l.array,A);A+=l.count*t}return s!==void 0&&(a.gpuType=s),a}var TM=new Float64Array(1),ax=new Int32Array(TM.buffer);var Cr=Math.PI*2,Lo=i=>{let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296},dn={u:2.6,v:-5.6,h:5,r:1.3},af=1450558,PM=726320,RM=264473;function mc(i){if(!i.length)return null;let e=i.map(n=>{let s=n.index?n.toNonIndexed():n.clone();s.attributes.normal||s.computeVertexNormals(),s.attributes.uv||s.setAttribute("uv",new yt(new Float32Array(s.attributes.position.count*2),2));for(let r of Object.keys(s.attributes))["position","normal","uv"].includes(r)||s.deleteAttribute(r);return s}),t=Uo(e,!1);for(let n of e)n.dispose();return t}function Af(i){let{scene:e,renderer:t,camera:n,B:s,P:r,groundH:o,SITE:a,lights:A,snowU:c,prism:l,roofF:u,LX:d,WY:p,std:f,C:_,addPerson:m,env:v,daySky:M,applyDaySun:T}=i,C=[],P=[],D=[],g=Q=>(C.push(Q),Q),S=Q=>(P.push(Q),Q),k=Q=>(D.push(Q),Q),I={uTime:{value:0},uScale:{value:800},uNight:{value:1},uCenter:{value:new U},uBox:{value:new U(64,26,64)},uBinv:{value:new mt},uBhalf:{value:new U(p/2+1.3,6.5,d/2+.8)},uFire:c.uFire,uFireOn:{value:1}};s.updateMatrixWorld(!0),I.uBinv.value.copy(s.matrixWorld).invert();let H=a.S,K=r(H.cu,H.cv,a.fireH+.16),G=s.localToWorld(K.clone());c.uFire.value.copy(G);let X=S(new Jt({color:15726079,roughness:.92,metalness:0})),q=[],Ae=new cn;e.add(Ae);{let Q=new lt(g(new Sn(320,32,20)),S(new nn({side:jt,depthWrite:!1,fog:!1,uniforms:{uHor:{value:new ke(af)},uMid:{value:new ke(PM)},uTop:{value:new ke(RM)}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 uHor, uMid, uTop; varying vec3 vD; void main(){ float h = clamp(vD.y, 0.0, 1.0); vec3 c = mix(uHor, uMid, smoothstep(0.0, 0.22, h)); c = mix(c, uTop, smoothstep(0.18, 0.85, h)); gl_FragColor = vec4(c, 1.0);
 #include <colorspace_fragment>
 }`})));Q.renderOrder=-10,Ae.add(Q);let Y=Lo(7),oe=(tt,Me,ht)=>{let Ve=new Float32Array(tt*3);for(let x=0;x<tt;x++){let Z,me,he;do Z=Y()*2-1,me=Y(),he=Y()*2-1;while(Z*Z+me*me+he*he>1||me<.04);let Ce=Math.hypot(Z,me,he);Ve.set([Z/Ce*290,me/Ce*290,he/Ce*290],x*3)}let je=g(new Rt);je.setAttribute("position",new yt(Ve,3));let R=new Si(je,S(new lr({color:15397375,size:Me,sizeAttenuation:!1,transparent:!0,opacity:ht,depthWrite:!1,fog:!1,toneMapped:!1})));R.renderOrder=-9,Ae.add(R)};oe(900,1.4,.55),oe(320,2,.82),oe(60,3,1);let ge=document.createElement("canvas");ge.width=ge.height=256;let _e=ge.getContext("2d"),Ue=_e.createRadialGradient(128,128,0,128,128,128);Ue.addColorStop(0,"rgba(210,225,255,.55)"),Ue.addColorStop(.3,"rgba(150,180,255,.18)"),Ue.addColorStop(1,"rgba(120,150,255,0)"),_e.fillStyle=Ue,_e.fillRect(0,0,256,256);let Le=new Ar(S(new ps({map:k(new kn(ge)),transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,blending:ji}))),Ye=document.createElement("canvas");Ye.width=Ye.height=128;let F=Ye.getContext("2d");Ue=F.createRadialGradient(56,54,4,64,64,60),Ue.addColorStop(0,"#FFFFFF"),Ue.addColorStop(.85,"#E8EEFF"),Ue.addColorStop(1,"#C9D6F5"),F.fillStyle=Ue,F.beginPath(),F.arc(64,64,58,0,Cr),F.fill(),F.fillStyle="rgba(150,165,200,.28)";for(let[tt,Me,ht]of[[44,50,11],[78,40,8],[84,78,13],[52,84,7],[70,62,5]])F.beginPath(),F.arc(tt,Me,ht,0,Cr),F.fill();let Ke=new Ar(S(new ps({map:k(new kn(Ye)),transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}))),Qe=new U(-.62,.34,-.72).normalize();Le.position.copy(Qe).multiplyScalar(280),Le.scale.setScalar(95),Ke.position.copy(Qe).multiplyScalar(279),Ke.scale.setScalar(17),Ae.add(Le,Ke),a.moonDir=Qe}let W=()=>S(new nn({transparent:!0,depthWrite:!1,blending:ji,uniforms:{uTime:I.uTime,uScale:I.uScale,uNight:I.uNight},vertexShader:`attribute float aSize; attribute float aPhase; attribute vec3 aColor; uniform float uTime, uScale, uNight; varying vec3 vC; varying float vA;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
        float tw = 0.65 + 0.35 * sin(uTime * 2.4 + aPhase * 6.2831); gl_PointSize = min(aSize * uScale / -mv.z, 150.0); vC = aColor; vA = tw * mix(0.28, 1.0, uNight); }`,fragmentShader:`varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = pow(max(0.0, 1.0 - d), 2.1) * vA; gl_FragColor = vec4(vC, a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})),fe=Q=>{let Y=Q.length,oe=new Float32Array(Y*3),ge=new Float32Array(Y*3),_e=new Float32Array(Y),Ue=new Float32Array(Y);Q.forEach((F,Ke)=>{oe.set([F.p.x,F.p.y,F.p.z],Ke*3),ge.set([F.c.r,F.c.g,F.c.b],Ke*3),_e[Ke]=F.s,Ue[Ke]=F.ph});let Le=g(new Rt);Le.setAttribute("position",new yt(oe,3)),Le.setAttribute("aColor",new yt(ge,3)),Le.setAttribute("aSize",new yt(_e,1)),Le.setAttribute("aPhase",new yt(Ue,1));let Ye=new Si(Le,W());return Ye.frustumCulled=!1,Ye},$=6500,de=(()=>{let Q=Lo(99),Y=new Float32Array($*4);for(let Ue=0;Ue<Y.length;Ue++)Y[Ue]=Q();let oe=g(new Rt);oe.setAttribute("position",new yt(new Float32Array($*3),3)),oe.setAttribute("aSeed",new yt(Y,4));let ge=S(new nn({transparent:!0,depthWrite:!1,uniforms:{uTime:I.uTime,uScale:I.uScale,uCenter:I.uCenter,uBox:I.uBox,uBinv:I.uBinv,uBhalf:I.uBhalf,uFire:I.uFire},vertexShader:`attribute vec4 aSeed; uniform float uTime, uScale; uniform vec3 uCenter, uBox, uBhalf, uFire; uniform mat4 uBinv; varying float vA; varying vec3 vC;
        void main(){
          float fall = 0.8 + 1.0 * aSeed.w;
          vec3 org = uCenter - uBox * 0.5;
          vec3 q = aSeed.xyz * uBox + vec3(0.30 * uTime + sin(uTime * 0.7 + aSeed.x * 40.0) * 0.8, -fall * uTime, 0.10 * uTime + cos(uTime * 0.6 + aSeed.z * 40.0) * 0.8) - org;
          q = mod(q, uBox);
          vec3 wp = q + org;
          vec4 mv = viewMatrix * vec4(wp, 1.0);
          gl_Position = projectionMatrix * mv;
          float dist = -mv.z;
          float sz = 0.055 + 0.065 * aSeed.w;
          gl_PointSize = clamp(sz * uScale / max(dist, 0.1), 1.6, 7.5);
          vec3 lp = (uBinv * vec4(wp, 1.0)).xyz;
          float inside = (abs(lp.x) < uBhalf.x && abs(lp.z) < uBhalf.z && lp.y < uBhalf.y && lp.y > -0.5) ? 0.0 : 1.0;
          float fd = distance(wp, uFire);
          vC = mix(vec3(0.92, 0.96, 1.0), vec3(1.0, 0.74, 0.44), smoothstep(8.5, 1.5, fd) * 0.75);
          vA = inside * smoothstep(0.6, 3.0, dist) * (0.58 + 0.42 * aSeed.x) * step(-0.2, wp.y);
        }`,fragmentShader:`varying float vA; varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.2, d) * vA; if (a < 0.01) discard; gl_FragColor = vec4(vC, a);
 #include <colorspace_fragment>
 }`})),_e=new Si(oe,ge);return _e.frustumCulled=!1,_e.renderOrder=5,e.add(_e),_e})(),Ee=l(-.5,d+.5,-1.1,p+.6,Q=>u(Q)+.02,Q=>u(Q)+.17,X,{shadow:!1,batch:!1});Ee&&g(Ee.geometry);{let Q=[],Y=new mt,oe=new Wt;for(let _e of a.benches){let Ue=new Yt(_e.width*.98,.035,.38);oe.setFromEuler(_e.rotation),Y.compose(new U(_e.position.x,_e.position.y+.07,_e.position.z),oe,new U(1,1,1)),Ue.applyMatrix4(Y),Q.push(Ue)}let ge=mc(Q);for(let _e of Q)_e.dispose();if(ge){g(ge);let _e=new lt(ge,X);_e.receiveShadow=!0,a.G.add(_e),q.push(_e)}}let Re=new cn;Re.position.copy(r(dn.u,dn.v,o(dn.u,dn.v))),s.add(Re);let st=[];{let Q=S(new Jt({color:1726772,roughness:.88,flatShading:!0,emissive:201226})),Y=Lo(21),oe=new lt(g(new Lt(.13,.19,.6,12)),f(5913122));oe.position.y=.3,oe.castShadow=!0,Re.add(oe);let ge=new lt(g(new Lt(.62,.7,.14,20)),f(8018486));ge.position.y=.07,ge.castShadow=ge.receiveShadow=!0,Re.add(ge);let _e=7,Ue=4.72,Le=[],Ye=[],F=new mt,Ke=new Wt,Qe=new U(1,1,1);for(let h=0;h<_e;h++){let b=h/(_e-1),E=dn.r*(1-.82*b),B=1.32,L=.52+b*(Ue-B-.52),z=Y()*Cr,j=new Ti(E,B,15,1);F.compose(new U(0,L+B/2,0),Ke.setFromEuler(new Ht(0,z,0)),Qe),j.applyMatrix4(F),Le.push(j);let O=E*.5+.035,ie=B*.5,ne=new Ti(O,ie,15,1);F.compose(new U(0,L+B-ie/2+.005,0),Ke,Qe),ne.applyMatrix4(F),Ye.push(ne)}let tt=new lt(g(mc(Le)),Q);tt.castShadow=!0,tt.receiveShadow=!0,Re.add(tt);for(let h of Le)h.dispose();let Me=new Pi;for(let h=0;h<10;h++){let b=h*Math.PI/5+Math.PI/2,E=h%2?.115:.27,B=Math.cos(b)*E,L=Math.sin(b)*E;h?Me.lineTo(B,L):Me.moveTo(B,L)}Me.closePath();let ht=g(new oo(Me,{depth:.07,bevelEnabled:!1}));ht.translate(0,0,-.035);let Ve=S(new Ln({color:16770458,toneMapped:!1})),je=new lt(ht,Ve);je.position.y=Ue+.2,Re.add(je);let R=je.clone();R.rotation.y=Math.PI/2,Re.add(R);let x=new ke(16766346),Z=[new ke(16730685),new ke(5220607),new ke(6742154),new ke(16761146)],me=[],he=190;for(let h=0;h<he;h++){let b=h/(he-1),E=.7+b*3.8,B=dn.r*(1-(E-.5)/4.4)*.93+.05,L=b*Cr*12+Y()*.3;me.push({p:new U(Math.cos(L)*B,E,Math.sin(L)*B),c:h%4===0?Z[h/4%4|0].clone():x.clone(),s:.34,ph:Y()})}me.push({p:new U(0,Ue+.2,0),c:new ke(16771240),s:1.5,ph:.3}),Re.add(fe(me));let Ce=new Ei(g(new Sn(1,14,10)),S(new Jt({roughness:.18,metalness:.65,emissive:1705221})),34),Pe=[13115435,15186234,2775976,13115435,14277088];for(let h=0;h<34;h++){let b=.85+h/33*3.5+(Y()-.5)*.2,E=dn.r*(1-(b-.5)/4.4)*.95+.02,B=h*2.399+Y(),L=.075+Y()*.05;F.compose(new U(Math.cos(B)*E,b,Math.sin(B)*E),new Wt,new U(L,L,L)),Ce.setMatrixAt(h,F),Ce.setColorAt(h,new ke(Pe[h%Pe.length]))}Re.add(Ce);let le=[[1.25,.3,.42,13115435,15984304],[1,-.65,.34,2856556,16119280],[-.9,1.1,.5,14723370,12395564],[-1.2,-.9,.38,2775976,16119280],[.5,1.45,.3,12395564,15186234]];for(let[h,b,E,B,L]of le){let z=Y()*3,j=new cn;j.position.set(h*1.12,0,b*1.12),j.rotation.y=z;let O=new lt(g(new Yt(E,E*.8,E)),f(B));O.position.y=E*.4,O.castShadow=!0;let ie=new lt(g(new Yt(E*1.02,E*.82,E*.14)),f(L));ie.position.y=E*.4;let ne=new lt(g(new Yt(E*.14,E*.82,E*1.02)),f(L));ne.position.y=E*.4;let re=new lt(g(new Sn(E*.14,8,6)),f(L));re.position.y=E*.86,j.add(O,ie,ne,re),Re.add(j);let ue=new Yt(E*.92,.04,E*.92);F.compose(new U(h*1.12,E*.8+.02,b*1.12),Ke.setFromEuler(new Ht(0,z,0)),Qe),ue.applyMatrix4(F),Ye.push(ue)}let ee=new Sn(1.9,20,8);ee.scale(1,.05,1),Ye.push(ee);let ye=new lt(g(mc(Ye)),X);for(let h of Ye)h.dispose();Re.add(ye),st.push(ye);let w=new Ri(16761975,10,14,2);w.position.set(1.7,2,.9),Re.add(w),Re.userData.light=w}let ae=new cn;ae.position.copy(K),s.add(ae);let Ie=new cn;ae.add(Ie);let De=new cn;ae.add(De);let We;{let Q=S(new Jt({color:4861723,roughness:.95,emissive:3805700,emissiveIntensity:.6})),Y=new U(0,1,0),oe=new Wt,ge=new mt,_e=new U(1,1,1),Ue=[];for(let ee=0;ee<10;ee++){let ye=ee/10*Cr,w=new U(Math.cos(ye)*.52,0,Math.sin(ye)*.52),h=new U(Math.cos(ye)*.06,1,Math.sin(ye)*.06),b=h.clone().sub(w),E=b.length(),B=new Lt(.065,.08,E+.08,9);ge.compose(w.clone().add(h).multiplyScalar(.5),oe.setFromUnitVectors(Y,b.normalize()),_e),B.applyMatrix4(ge),Ue.push(B)}for(let ee=0;ee<4;ee++){let ye=ee/4*Cr+.4,w=new Lt(.09,.09,1.15,9);ge.compose(new U(Math.cos(ye)*.33,.07,Math.sin(ye)*.33),oe.setFromEuler(new Ht(0,-ye,Math.PI/2)),_e),w.applyMatrix4(ge),Ue.push(w)}let Le=new lt(g(mc(Ue)),Q);Le.castShadow=!0,Ie.add(Le);for(let ee of Ue)ee.dispose();let Ye=document.createElement("canvas");Ye.width=Ye.height=128;let F=Ye.getContext("2d"),Ke=F.createRadialGradient(64,64,2,64,64,62);Ke.addColorStop(0,"rgba(255,214,120,1)"),Ke.addColorStop(.35,"rgba(255,110,30,.95)"),Ke.addColorStop(.75,"rgba(150,30,8,.7)"),Ke.addColorStop(1,"rgba(60,10,4,0)"),F.fillStyle=Ke,F.fillRect(0,0,128,128);let Qe=new lt(g(new Wi(.95,28)),S(new Ln({map:k(new kn(Ye)),transparent:!0,depthWrite:!1,toneMapped:!1})));Qe.rotation.x=-Math.PI/2,Qe.position.y=.02,Ie.add(Qe),ae.userData.bed=Qe;let tt=260,Me=Lo(5),ht=new Float32Array(tt*4);for(let ee=0;ee<ht.length;ee++)ht[ee]=Me();let Ve=g(new Rt);Ve.setAttribute("position",new yt(new Float32Array(tt*3),3)),Ve.setAttribute("aSeed",new yt(ht,4));let je=S(new nn({transparent:!0,depthWrite:!1,blending:ji,uniforms:{uTime:I.uTime,uScale:I.uScale,uH:{value:1.75},uR:{value:.46},uOn:I.uFireOn},vertexShader:`attribute vec4 aSeed; uniform float uTime, uScale, uH, uR, uOn; varying float vAge; varying float vA;
        void main(){
          float age = fract(aSeed.y + uTime * (0.34 + 0.34 * aSeed.x));
          float rad = uR * (1.0 - age * 0.82) * sqrt(aSeed.z);
          float ang = aSeed.w * 6.2831 + uTime * 0.8 * (aSeed.x - 0.5);
          vec3 p = vec3(cos(ang) * rad, 0.06 + age * uH * (0.7 + 0.5 * aSeed.x), sin(ang) * rad);
          p.x += sin(uTime * 2.3 + aSeed.y * 25.0 + age * 5.0) * 0.14 * age;
          p.z += cos(uTime * 1.9 + aSeed.z * 25.0 + age * 4.0) * 0.14 * age;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          float sz = mix(1.02, 0.18, age) * (0.75 + 0.5 * aSeed.x);
          gl_PointSize = min(sz * uScale / -mv.z, 220.0);
          vAge = age; vA = uOn * smoothstep(0.0, 0.07, age) * (1.0 - smoothstep(0.55, 1.0, age));
        }`,fragmentShader:`varying float vAge; varying float vA;
        void main(){
          vec3 hot = vec3(1.0, 0.9, 0.55), mid = vec3(1.0, 0.45, 0.07), cool = vec3(0.7, 0.08, 0.02);
          vec3 c = vAge < 0.32 ? mix(hot, mid, vAge / 0.32) : mix(mid, cool, (vAge - 0.32) / 0.68);
          float d = length(gl_PointCoord - 0.5) * 2.0; float a = pow(max(0.0, 1.0 - d), 1.7) * vA * 0.52;
          gl_FragColor = vec4(c, a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})),R=new Si(Ve,je);R.frustumCulled=!1,De.add(R);let x=80,Z=Lo(17),me=new Float32Array(x*4);for(let ee=0;ee<me.length;ee++)me[ee]=Z();let he=g(new Rt);he.setAttribute("position",new yt(new Float32Array(x*3),3)),he.setAttribute("aSeed",new yt(me,4));let Ce=S(new nn({transparent:!0,depthWrite:!1,blending:ji,uniforms:{uTime:I.uTime,uScale:I.uScale,uOn:I.uFireOn},vertexShader:`attribute vec4 aSeed; uniform float uTime, uScale, uOn; varying float vA;
        void main(){
          float life = 3.5 + 3.0 * aSeed.x;
          float t = fract(aSeed.y + uTime / life);
          float age = t * life;
          vec3 p = vec3((aSeed.z - 0.5) * 0.5, 0.6 + age * (1.1 + aSeed.w), (aSeed.w - 0.5) * 0.5);
          p.x += 0.55 * age * (0.3 + aSeed.z) + sin(uTime * 1.4 + aSeed.x * 30.0) * 0.35 * t;
          p.z += -0.25 * age + cos(uTime * 1.1 + aSeed.z * 30.0) * 0.35 * t;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(0.07 * uScale / -mv.z, 1.5, 9.0);
          vA = uOn * (1.0 - t) * (0.6 + 0.4 * sin(uTime * 14.0 + aSeed.x * 60.0));
        }`,fragmentShader:`varying float vA; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.2, d) * vA; gl_FragColor = vec4(1.0, 0.62, 0.22, a);
 #include <colorspace_fragment>
 }`})),Pe=new Si(he,Ce);Pe.frustumCulled=!1,De.add(Pe),De.add(fe([{p:new U(0,.9,0),c:new ke(1,.5,.16),s:5,ph:.2}])),We=new Ri(16747069,34,36,2),We.position.set(0,1.15,0),ae.add(We),We.userData.base=34;let le=new Ri(16756848,8,15,2);le.position.set(0,.4,0),ae.add(le),ae.userData.l2=le}{let Q=[15254592,2856556,1989237,12395564];[[2.15,.2,1.02],[2.2,1.05,.74],[2.1,1.8,.96],[2.25,2.6,.7],[2.15,3.6,1.04],[2.2,4.5,.8],[2.15,5.4,.98]].forEach(([oe,ge,_e],Ue)=>m(H.cu+oe*Math.sin(ge),H.cv+oe*Math.cos(ge),Q[Ue%4],_e,ge)),[[dn.u-2,dn.v+.5,.74],[dn.u-.6,dn.v-2.3,1],[dn.u+1,dn.v-2.4,.8]].forEach(([oe,ge,_e],Ue)=>m(oe,ge,Q[(Ue+1)%4],_e,1+Ue))}let Be=new Xi(7309516,.35);Be.position.set(30,14,20),Be.visible=!1,e.add(Be);let Oe=A,dt={bg:new ke(660008),fog:new ke(af),hemi:[new ke(8165080),new ke(2305098),.48],amb:[new ke(3951232),.16],sun:[new ke(11058943),.72,new U(-22,30,-26)],exp:1.24};function $e(Q){let Y=Q.night;Y?(e.background.copy(dt.bg),e.fog.color.copy(dt.fog),e.fog.near=46,e.fog.far=185,Oe.hemi.color.copy(dt.hemi[0]),Oe.hemi.groundColor.copy(dt.hemi[1]),Oe.hemi.intensity=dt.hemi[2],Oe.amb.color.copy(dt.amb[0]),Oe.amb.intensity=dt.amb[1],Oe.sun.color.copy(dt.sun[0]),Oe.sun.intensity=dt.sun[1],Oe.sun.position.set(s.position.x+dt.sun[2].x,dt.sun[2].y,s.position.z+dt.sun[2].z),Oe.bounce&&(Oe.bounce.intensity=.08),t.toneMappingExposure=dt.exp,v&&(e.environment=v.night,e.environmentIntensity=.28),M&&(M.visible=!1)):T&&T(),Ae.visible=Y,Be.visible=Y,I.uNight.value=Y?1:0,_.glass.emissive.setHex(16757598),_.glass.emissiveIntensity=Y?.65:0,_.glass.opacity=Y?.52:.3,c.uSnow.value=Q.snow?1:0,de.visible=Q.snow,Ee.visible=Q.snow&&Q.roof;for(let oe of q)oe.visible=Q.snow&&Q.site;for(let oe of st)oe.visible=Q.snow;Re.visible=Q.tree,ae.visible=Q.site,De.visible=Q.fire,ae.userData.bed.visible=Q.fire,We.visible=Q.fire,ae.userData.l2.visible=Q.fire,I.uFireOn.value=Q.fire?1:0,c.uFire.value.copy(G)}let nt=new U,we=new U;function N(Q,Y){if(I.uTime.value=Q,I.uScale.value=t.domElement.height/(2*Math.tan(Mr.degToRad(n.fov)/2)),Ae.position.copy(n.position),n.getWorldDirection(nt),we.copy(n.position).addScaledVector(nt,14),we.y=11,I.uCenter.value.copy(we),Y.fire){let oe=.84+.09*Math.sin(Q*11)*Math.sin(Q*6.3)+.07*Math.sin(Q*23+1)+.05*Math.sin(Q*3.1);We.intensity=We.userData.base*oe,We.position.x=Math.sin(Q*7)*.08,We.position.z=Math.cos(Q*5)*.08}}function J(){e.remove(Ae,de,Be),Ee&&Ee.parent&&Ee.parent.remove(Ee),c.uSnow.value=0,_.glass.emissiveIntensity=0,_.glass.opacity=.3;for(let Q of C)Q.dispose();for(let Q of P)Q.dispose();for(let Q of D)Q.dispose()}return{apply:$e,update:N,dispose:J,tree:Re,fire:ae,TREE:dn,fireWorld:G}}var cf=[{u:128.23,v:40.05,r:2,z:34.59},{u:5.87,v:29.6,r:1.4,z:33.74},{u:-2.9,v:29.98,r:1.4,z:33.63},{u:-12.34,v:29.2,r:2,z:33.5},{u:91.45,v:-.06,r:2.4,z:32.45},{u:90.63,v:-4.34,r:2.4,z:32.28},{u:92.28,v:-2.66,r:2.4,z:32.39},{u:95.08,v:-1.91,r:2.4,z:32.43},{u:104.46,v:4.34,r:1.2,z:33.19},{u:102.53,v:-7.5,r:2.4,z:32.49},{u:103.11,v:-5.38,r:2.4,z:32.7},{u:102.82,v:-1.28,r:2.4,z:32.97},{u:-16.05,v:-2.19,r:2,z:32.5},{u:-8.41,v:-13.48,r:2.4,z:30.76},{u:-5.98,v:-14.56,r:2.4,z:30.69},{u:-7.83,v:-11.64,r:2.4,z:30.82},{u:-4.56,v:-12.26,r:2.4,z:30.68},{u:-4.1,v:-9.87,r:2.4,z:30.87},{u:-4.8,v:-4.24,r:2.4,z:31.92},{u:-6.02,v:-4.47,r:2.4,z:31.9},{u:-4.65,v:-2.05,r:2.4,z:32.23},{u:38.62,v:-2.51,r:2,z:31.29},{u:13.55,v:-15.85,r:1.2,z:30.64},{u:10.76,v:-19.51,r:1.2,z:30.53},{u:24.9,v:3.61,r:2,z:32.15},{u:24.48,v:-8.71,r:2,z:31.26},{u:38.59,v:29,r:1.4,z:33.67},{u:65.89,v:28.65,r:1.4,z:33.53},{u:75.01,v:28.28,r:1.4,z:33.56},{u:83.11,v:28.08,r:1.4,z:33.64}];var gc=8.98*Math.PI/180,BM=260,UM=BM/2,LM=50.4,NM=46.6,zM=.94,FM=.02,lf=i=>Math.sign(i)*(.42*Math.abs(i)+.58*i*i)*UM,fn=i=>(Math.round(i*10)/10).toFixed(1).replace(".",","),No=i=>i.tipo?i.tipo:i.room==="covil"?"bando":i.room==="base"?"patrulha":i.room==="cla"?"tribo":i.lab==="3"?"equipa_esq":"equipa";function uf(i){let e=atob(i.b64),t=new DataView(new ArrayBuffer(e.length)),n=new Int16Array(i.NU*i.NV);for(let u=0;u<e.length;u++)t.setUint8(u,e.charCodeAt(u));for(let u=0;u<n.length;u++)n[u]=t.getInt16(u*2,!0);function s(u,d){let p=Math.min(Math.max((u-i.U0)/i.STEP,0),i.NU-1.001),f=Math.min(Math.max((d-i.V0)/i.STEP,0),i.NV-1.001),_=Math.floor(p),m=Math.floor(f),v=p-_,M=f-m,T=(C,P)=>n[C*i.NV+P]/100;return T(_,m)*(1-v)*(1-M)+T(_+1,m)*v*(1-M)+T(_,m+1)*(1-v)*M+T(_+1,m+1)*v*M}let r=new ui(2,2,128,128);r.rotateX(-Math.PI/2);let o=new Float32Array(r.attributes.position.count),a=new Float32Array(r.attributes.position.count);for(let u=0;u<o.length;u++)o[u]=r.attributes.position.getX(u),a[u]=r.attributes.position.getZ(u);let A=(u,d,p)=>{let f=Math.min(1,Math.max(0,(p-u)/(d-u)));return f*f*(3-2*f)},c=(u,d,p)=>(f,_)=>{let m=Math.max(-.4-f,0,f-(d+.4)),v=Math.max(-.4-_,0,_-(p+1.6)),M=Math.hypot(m,v);return s(f+u.du,_+u.dv)*A(0,3,M)-.03*(1-A(0,3,M))};function l(u,d,p,f){let _=c(d,p,f),m=r.attributes.position,v=r.attributes.uv,M=Math.cos(gc),T=Math.sin(gc);for(let C=0;C<m.count;C++){let P=u.x+lf(o[C]),D=u.z+lf(a[C]);m.setX(C,P),m.setZ(C,D);let g=P-u.x,S=-(D-u.z),k=S*M+g*T+p/2,I=g*M-S*T+f/2;m.setY(C,_(k,I)),v.setXY(C,(P-zM)/LM+.5,.5-(D-FM)/NM)}return m.needsUpdate=!0,v.needsUpdate=!0,r.computeVertexNormals(),_}return{gGeo:r,terrainH:s,updateTerrain:l}}function QM(i,e,t){let n=i.attributes.position,s=i.attributes.normal,r=i.attributes.uv,o=i.index,a=new Float32Array(t*3),A=new Float32Array(t*3),c=new Float32Array(t*2);for(let u=0;u<t;u++){let d=o?o.getX(e+u):e+u;a[u*3]=n.getX(d),a[u*3+1]=n.getY(d),a[u*3+2]=n.getZ(d),A[u*3]=s.getX(d),A[u*3+1]=s.getY(d),A[u*3+2]=s.getZ(d),r&&(c[u*2]=r.getX(d),c[u*2+1]=r.getY(d))}let l=new Rt;return l.setAttribute("position",new yt(a,3)),l.setAttribute("normal",new yt(A,3)),l.setAttribute("uv",new yt(c,2)),l}function hf(i){let e=i.index?i.toNonIndexed():i.clone();e.attributes.normal||e.computeVertexNormals(),e.attributes.uv||e.setAttribute("uv",new yt(new Float32Array(e.attributes.position.count*2),2));for(let t of Object.keys(e.attributes))["position","normal","uv"].includes(t)||e.deleteAttribute(t);return e}function df(i,e,t){let{scene:n,renderer:s,camera:r,res:o,terrain:a,lights:A,snowU:c,labelHost:l,onAsyncUpdate:u,applyDaySun:d}=t,p=i==="9",f=p?"6":i,_=e[f];if(f==="1"&&!_._normalized){for(let b of _.rooms)b.lab||(b.lab=[(b.rect[0]+b.rect[1])/2-_.EXT_W,(b.rect[2]+b.rect[3])/2]);for(let b of _.doors)if(b.side==="I"&&(b.axis==="x"||b.axis==="y")){let E=_.rooms.find(z=>z.id===b.swing).rect,B=b.wall,L=b.axis==="y";b.axis=L?"v":"u",b.wall=L?[B[0],B[1]]:[B[2],B[3]],b.hinge="c1",b.room=b.swing,b.n=(L?(E[0]+E[1])/2>b.wall[1]:(E[2]+E[3])/2>b.wall[1])?1:-1}let w={copa:"bancada",secretaria:"secret\xE1ria",arquivo:"arquivo",mesa:"mesa"},h={bancada:.9,secret\u00E1ria:.75,arquivo:1.8,mesa:.75};for(let b of _.furniture)b.lab=w[b.lab]||b.lab,b.h===void 0&&(b.h=h[b.lab]||.75);for(let b of _.cantos)b.tipo={covil:"bando",base:"patrulha",abrigo:"equipa"}[b.room],b.room==="abrigo"&&(b.flip=!0);_._normalized=!0}let m=!["5","6","7","8"].includes(f),v=_.style==="madeira",M=v?o.palettes.madeira:o.palettes.base,T=_.EXT_W,C=_.L_EXT,P=_.W_EXT,D=_.roof||{kind:"mono",hW:3,hE:4.6,span:7.3,t:.3},g=D.kind==="gable",S=w=>h=>h<=D.ridgeV?D.eaveW+(w-D.eaveW)*h/D.ridgeV:D.eaveE+(w-D.eaveE)*(P-h)/(P-D.ridgeV),k=g?D.zones.map(w=>({...w,f:S(w.ridge)})):null,I=w=>k.find(h=>w>=h.u0-1e-6&&w<h.u1-1e-6)||k[k.length-1],H=g?k[0].f:D.kind==="flat"?()=>D.h:(w=>D.hW+(D.hE-D.hW)*w/D.span),K=(w,h)=>g?I(w).f(h):H(h),G=w=>H(w)+D.t,X=g?[D.ridgeV]:[],q=_.loftz||{bot:2.3,top:2.5},Ae=_.origin||{du:0,dv:0},W=(w,h,b=0)=>new U(h-P/2,b,-(w-C/2)),fe=w=>_.rooms.find(h=>h.id===w),$=new cn;$.rotation.y=-gc;{let w=Ae.du+C/2-10.25,h=Ae.dv+P/2-3.65;$.position.copy(new U(h,0,-w).applyAxisAngle(new U(0,1,0),-gc))}n.add($);let de=a.updateTerrain($.position,Ae,C,P),Ee=Math.max(C,P)*.78+11;Object.assign(A.sun.shadow.camera,{left:-Ee,right:Ee,top:Ee,bottom:-Ee}),A.sun.shadow.camera.updateProjectionMatrix(),A.sun.target.position.copy($.position),A.bounce.target.position.copy($.position);let Re=[],st=[],ae=w=>(Re.push(w),w),Ie=w=>(st.push(w),w),De={roof:[],lofts:[],people:[],labels:[],anexo:[],site:[],trees:[],cmcRect:[]},We=new Map,Be={building:[],roof:[],lofts:[],site:[]},Oe="building";function dt(w,h,b,E,{castShadow:B=!0,receiveShadow:L=!0,edges:z=!1}={}){if(z){let O=new Ms(h,25);E&&O.applyMatrix4(E);let ie=O.attributes.position.array;ie.length&&(Be[w]||Be.building).push(new Float32Array(ie)),O.dispose()}let j=(O,ie)=>{E&&O.applyMatrix4(E);let ne=`${w}|${ie.id}|${B?1:0}|${L?1:0}`,re=We.get(ne);re||(re={layer:w,mat:ie,castShadow:B,receiveShadow:L,geos:[]},We.set(ne,re)),re.geos.push(O)};if(Array.isArray(b)&&h.groups&&h.groups.length)for(let O of h.groups){let ie=b[O.materialIndex];!ie||O.count===0||j(QM(h,O.start,O.count),ie)}else j(hf(h),Array.isArray(b)?b[0]:b);h.dispose()}function $e(){for(let w of We.values()){if(!w.geos.length)continue;let h=Uo(w.geos,!1);for(let E of w.geos)E.dispose();if(!h)continue;h.computeBoundingSphere(),ae(h);let b=new lt(h,w.mat);b.castShadow=w.castShadow,b.receiveShadow=w.receiveShadow,$.add(b),w.layer!=="building"&&De[w.layer]&&De[w.layer].push(b)}We.clear();for(let[w,h]of Object.entries(Be)){if(!h.length)continue;let b=0;for(let j of h)b+=j.length;let E=new Float32Array(b),B=0;for(let j of h)E.set(j,B),B+=j.length;let L=ae(new Rt);L.setAttribute("position",new yt(E,3));let z=new vs(L,o.edgeMat);$.add(z),w!=="building"&&De[w]&&De[w].push(z),h.length=0}}function nt(w,h,b,E,B,L,z,{edges:j=!1,shadow:O=!0,group:ie=$,knots:ne=X,batch:re=!0,layer:ue=Oe}={}){let be=E-b,Ne=h-w,pe=ne.filter(bt=>bt>b+1e-6&&bt<E-1e-6),Je=pe.length+1,rt=[b,...pe,E],At=new Yt(be,1,Ne,Je,1,1);At.translate(0,.5,0);let Se=At.attributes.position;for(let bt=0;bt<Se.count;bt++){let Ft=rt[Math.round((Se.getX(bt)+be/2)/be*Je)];Se.setX(bt,Ft-b-be/2),Se.setY(bt,Se.getY(bt)>.5?L(Ft):B(Ft))}if(Je>1){let bt=At.toNonIndexed();At.dispose(),At=bt}At.computeVertexNormals();let Xe=b+be/2-P/2,Et=-((w+h)/2-C/2);{let bt=At.attributes.position,Ft=At.attributes.normal,$t=At.attributes.uv;for(let en=0;en<bt.count;en++){let Rn=bt.getX(en)+Xe,rs=bt.getZ(en)+Et,zi=bt.getY(en);Math.abs(Ft.getY(en))>.5?$t.setXY(en,Rn,rs):Math.abs(Ft.getX(en))>Math.abs(Ft.getZ(en))?$t.setXY(en,rs,zi):$t.setXY(en,Rn,zi)}$t.needsUpdate=!0}if(Se.needsUpdate=!0,re&&ie===$)return dt(ue,At,z,new mt().makeTranslation(Xe,0,Et),{castShadow:O,receiveShadow:!0,edges:j}),null;At.computeBoundingBox(),At.computeBoundingSphere(),ae(At);let Bt=new lt(At,z);if(Bt.position.set(Xe,0,Et),Bt.castShadow=O,Bt.receiveShadow=!0,ie.add(Bt),j){let bt=new vs(ae(new Ms(At,25)),o.edgeMat);bt.position.copy(Bt.position),ie.add(bt),Bt.userData.edge=bt}return Bt}let we=w=>()=>w,N=(w,h,b,E,B,L,z,j)=>nt(w,h,b,E,we(B),we(L),z,j),J=(w,h,b,E,B,{layer:L=Oe,castShadow:z=!0,receiveShadow:j=!0}={})=>{let O=new mt().compose(b,E?new Wt().setFromEuler(E):new Wt,B||new U(1,1,1));dt(L,w,h,O,{castShadow:z,receiveShadow:j})},Q={W:1,E:0,S:4,N:5},Y=w=>{let h=[M.inside,M.inside,M.inside,M.inside,M.inside,M.inside];return w&&(h[Q[w]]=M.ext),h};for(let w of _.decks||[]){let[h,b,E,B]=w.rect;N(h,b,E,B,-1,w.h,[M.deckSide,M.deckSide,M.deckTop,M.deckSide,M.deckSide,M.deckSide])}{let w=[];for(let h of cf){let b=h.u-Ae.du,E=h.v-Ae.dv;b>-1&&b<C+1&&E>-1&&E<P+1||w.push({u:b,v:E,r:h.r,y:a.terrainH(h.u,h.v),h:3+1.9*h.r})}if(w.length){let h=[[0,.24,0,.78,.72,.045],[.36,-.05,.22,.64,.56,.01],[-.34,-.08,.24,.62,.54,-.02],[.02,-.1,-.36,.64,.55,-.03]],b=new Ei(o.treeTrunkGeo,o.treeTrunkMat,w.length),E=new Ei(o.treeLobeGeo,o.treeCrownMat,w.length*h.length),B=new Ei(o.discGeo,o.shadowDiscMat,w.length),L=new mt,z=new Wt,j=new ke,O=new U,ie=0;w.forEach((ne,re)=>{let ue=W(ne.u,ne.v,ne.y),be=.4*ne.h,Ne=.34*ne.h,pe=re*1.618;L.compose(ue,z.setFromEuler(new Ht(0,pe,0)),new U(1,be+.25,1)),b.setMatrixAt(re,L),L.compose(O.set(ue.x,ue.y+.03,ue.z),new Wt,new U(ne.r*1.15,1,ne.r*1.15)),B.setMatrixAt(re,L);let Je=.265+.028*Math.sin(re*2.1),rt=.43+.06*Math.sin(re*1.3),At=.21+.038*Math.cos(re*1.7),Se=Math.cos(pe),Xe=Math.sin(pe);for(let Et=0;Et<h.length;Et++){let[Bt,bt,Ft,$t,en,Rn]=h[Et];L.compose(O.set(ue.x+(Bt*Se-Ft*Xe)*ne.r,ue.y+be+Ne*(.48+bt),ue.z+(Bt*Xe+Ft*Se)*ne.r),z.setFromEuler(new Ht(Et*.4,pe+Et*1.2,0)),new U(ne.r*$t,Ne*en,ne.r*$t)),E.setMatrixAt(ie,L),j.setHSL(Je+(Et===0?-.008:.004*Et),rt,Math.max(.14,Math.min(.36,At+Rn))),E.setColorAt(ie,j),ie++}});for(let ne of[b,E])ne.castShadow=!0,ne.receiveShadow=!0,$.add(ne),De.trees.push(ne);$.add(B),De.trees.push(B)}}{let w=_.gross<=160?.09:0,h=-Ae.du-w,b=20.5-Ae.du+w,E=-Ae.dv-w,B=7.3-Ae.dv+w,L=5.7,z=Ie(new Ln({color:13114920,transparent:!0,opacity:.94})),j=Ie(new Ln({color:13114920,transparent:!0,opacity:.11,side:sn,depthWrite:!1})),O=[[h,E,b,E],[b,E,b,B],[b,B,h,B],[h,B,h,E]],ie=[];for(let[Ne,pe,Je,rt]of O){let At=Math.max(4,Math.ceil(Math.hypot(Je-Ne,rt-pe)/1.5)),Se=Math.abs(Je-Ne)>Math.abs(rt-pe);for(let bt=0;bt<At;bt++){let Ft=bt/At,$t=(bt+1)/At,en=Ne+(Je-Ne)*Ft,Rn=pe+(rt-pe)*Ft,rs=Ne+(Je-Ne)*$t,zi=pe+(rt-pe)*$t,yr=(en+rs)/2,Vo=(Rn+zi)/2,Ec=Math.max(.08,de(yr,Vo)+.08),Wo=Math.hypot(rs-en,zi-Rn)+.06,Er=new Yt(Se?.16:Wo,.08,Se?Wo:.16),y=W(yr,Vo,Ec);Er.translate(y.x,y.y,y.z),ie.push(Er)}let Xe=Math.hypot(Je-Ne,rt-pe)+.14,Et=new Yt(Se?.14:Xe,.12,Se?Xe:.14),Bt=W((Ne+Je)/2,(pe+rt)/2,L);Et.translate(Bt.x,Bt.y,Bt.z),ie.push(Et)}for(let[Ne,pe]of[[h,E],[b,E],[b,B],[h,B]]){let Je=Math.min(0,de(Ne,pe)),rt=L-Je,At=W(Ne,pe,Je+rt/2),Se=new Lt(.06,.06,rt,8);Se.translate(At.x,At.y,At.z),ie.push(Se)}let ne=ae(Uo(ie.map(hf),!1));for(let Ne of ie)Ne.dispose();let re=new lt(ne,z);$.add(re),De.cmcRect.push(re);let ue=ae(new ui(B-E,b-h));ue.rotateX(-Math.PI/2);let be=new lt(ue,j);be.position.copy(W((h+b)/2,(E+B)/2,.05)),$.add(be),De.cmcRect.push(be);for(let Ne of De.cmcRect)Ne.visible=!1}Oe="building",N(0,C,0,P,-.3,0,M.slab);for(let w of _.rooms)N(w.rect[0],w.rect[1],w.rect[2],w.rect[3],0,.012,o.floorMat(w.kind,v),{shadow:!1});let oe={sill:.9,head:2.4},ge={sill:1.7,head:2.4},_e={sill:.05,head:2.4},Ue={sill:0,head:2.2},Le={W:[],E:[],S:[],N:[],I:{}};for(let w of _.doors.concat(_.windows)){let h=_.doors.includes(w),b=h?Ue:w.tall?_e:w.high?ge:oe,E={a:w.c0,b:w.c1,y0:b.sill,y1:b.head,door:h,o:w};if(w.side==="I"){let B=`${w.axis}|${w.wall[0].toFixed(3)}|${w.wall[1].toFixed(3)}`;(Le.I[B]=Le.I[B]||[]).push(E)}else Le[w.side].push(E)}function Ye(w,h,b,E,B,L,z){let j=z?we(z):g?null:H;B=B.filter(be=>be.a>=h-1e-6&&be.b<=b+1e-6);let O=(be,Ne)=>w==="u"?[be,Ne,E[0],E[1]]:[E[0],E[1],be,Ne],ie=Y(L),ne=(be,Ne,pe,Je)=>{if(Ne-be<1e-4)return;if(!Je){if(w==="u"){for(let At of k){let Se=Math.max(be,At.u0),Xe=Math.min(Ne,At.u1);Xe-Se>1e-4&&ne(Se,Xe,pe,At.f)}return}Je=I((E[0]+E[1])/2).f}let rt=O(be,Ne);nt(rt[0],rt[1],rt[2],rt[3],we(pe),Je,ie,{edges:!0})},re=B.slice().sort((be,Ne)=>be.a-Ne.a),ue=h;for(let be of re)ne(ue,be.a,-.25,j),be.y0>0&&ne(be.a,be.b,-.25,we(be.y0)),ne(be.a,be.b,be.y1,j),ue=be.b;ne(ue,b,-.25,j)}Ye("u",0,C,[0,T],Le.W,"W"),Ye("u",0,C,[P-T,P],Le.E,"E"),Ye("v",T,P-T,[0,T],Le.S,"S"),Ye("v",T,P-T,[C-T,C],Le.N,"N");for(let w of _.partitions){let h=w[1]-w[0]>w[3]-w[2],b=h?`u|${w[2].toFixed(3)}|${w[3].toFixed(3)}`:`v|${w[0].toFixed(3)}|${w[1].toFixed(3)}`,E=Le.I[b]||[];h?Ye("u",w[0],w[1],[w[2],w[3]],E,null,w[4]):Ye("v",w[2],w[3],[w[0],w[1]],E,null,w[4])}for(let w of _.movable||[])N(w[0],w[1],w[2]-.045,w[2]+.045,.02,K(w[0],w[2])-.02,M.doorIn,{edges:!0});let F=w=>w.side==="W"?[w.c0,w.c1,0,T]:w.side==="E"?[w.c0,w.c1,P-T,P]:w.side==="S"?[0,T,w.c0,w.c1]:w.side==="N"?[C-T,C,w.c0,w.c1]:w.axis==="u"?[w.c0,w.c1,w.wall[0],w.wall[1]]:[w.wall[0],w.wall[1],w.c0,w.c1],Ke=(w,h)=>h==="u"?(w[2]+w[3])/2:(w[0]+w[1])/2;for(let w of _.windows){let h=F(w),b=w.tall?_e:w.high?ge:oe,E=w.side==="W"||w.side==="E"?"u":"v",B=.04,L=E==="u"?[Ke(h,"u")-B/2,Ke(h,"u")+B/2]:[Ke(h,"v")-B/2,Ke(h,"v")+B/2],z=E==="u"?[h[0],h[1],L[0],L[1]]:[L[0],L[1],h[2],h[3]];N(z[0],z[1],z[2],z[3],b.sill,b.head,M.glass,{shadow:!1});let j=.035,[O,ie]=E==="u"?[h[0],h[1]]:[h[2],h[3]],ne=(re,ue,be,Ne)=>E==="u"?N(re,ue,h[2]+.02,h[3]-.02,be,Ne,M.frame,{shadow:!1}):N(h[0]+.02,h[1]-.02,re,ue,be,Ne,M.frame,{shadow:!1});ne(O,ie,b.sill,b.sill+j),ne(O,ie,b.head-j,b.head),ne(O,O+j,b.sill,b.head),ne(ie-j,ie,b.sill,b.head),ne((O+ie)/2-j/2,(O+ie)/2+j/2,b.sill,b.head)}for(let w of _.doors){let h=F(w);if(w.side==="I"&&w.slide){let O=w.c1-w.c0,ie=.04,ne=.02,re=w.slide,[ue,be]=w.wall,Ne=Se=>re.ns>0?[be+ne+Se*(ie+.03),be+ne+ie+Se*(ie+.03)]:[ue-ne-ie-Se*(ie+.03),ue-ne-Se*(ie+.03)],pe=re.n||1,Je=O/pe,rt=re.bi?[[w.c0,w.c0+O/2,-1,O/2,0],[w.c0+O/2,w.c1,1,O/2,0]]:pe>1?Array.from({length:pe},(Se,Xe)=>[w.c0+Xe*Je,w.c0+(Xe+1)*Je,re.dir,re.dir>0?O-Xe*Je:O-(pe-1-Xe)*Je,Xe]):[[w.c0,w.c1,re.dir,O,0]],At=(Se,Xe,Et,Bt,bt,Ft,$t)=>w.axis==="u"?N(Se,Xe,Et,Bt,bt,Ft,$t):N(Et,Bt,Se,Xe,bt,Ft,$t);for(let[Se,Xe,Et,Bt,bt]of rt){let Ft=Ne(bt),$t=Et*Bt*.5;At(Se+$t,Xe+$t,Ft[0],Ft[1],.02,2.1,M.doorIn),At(Math.min(Se,Se+Et*Bt),Math.max(Xe,Xe+Et*Bt),Ft[0]-.005,Ft[1]+.005,2.1,2.15,M.dark)}continue}if(w.side==="I"){let O=w.c1-w.c0,ie=w.hinge==="c0"?w.c0:w.c1,ne=w.n>0?w.wall[1]:w.wall[0],re=.04,ue=ne+w.n*O,be=Math.min(ne,ue),Ne=Math.max(ne,ue);w.axis==="u"?N(ie-re/2,ie+re/2,be,Ne,0,2.1,M.doorIn):N(be,Ne,ie-re/2,ie+re/2,0,2.1,M.doorIn);continue}let b=w.side==="W"||w.side==="E"?"u":"v",E=.05,B=b==="u"?(h[2]+h[3])/2:(h[0]+h[1])/2,L=b==="u"?h[0]:h[2],z=b==="u"?h[1]:h[3],j=w.double?[[L+.01,(L+z)/2-.01],[(L+z)/2+.01,z-.01]]:[[L+.01,z-.01]];for(let[O,ie]of j)b==="u"?N(O,ie,B-E/2,B+E/2,0,2.18,M.door):N(B-E/2,B+E/2,O,ie,0,2.18,M.door)}if(Oe="roof",g){let w=[M.roofEdge,M.roofEdge,M.roofTop,M.ceil,M.roofEdge,M.roofEdge],h=.7;for(let b of k){let E=Math.max(b.u0,-.6),B=Math.min(b.u1,C+.6);nt(E,B,-h,P+h,b.f,L=>b.f(L)+D.t,w,{edges:!0});for(let[L,z,j]of[[-h-.14,-h,-h],[P+h,P+h+.14,P+h]])nt(E,B,L,z,()=>b.f(j)-.1,()=>b.f(j)+.12,M.steel);for(let[L,z,j]of[[Math.max(E,.9),-h-.07,-h],[Math.min(B,C-.9),-h-.07,-h],[Math.max(E,.9),P+h+.07,P+h],[Math.min(B,C-.9),P+h+.07,P+h]]){if(L<b.u0+.3||L>b.u1-.3)continue;let O=b.f(j)-.1,ie=de(L,z);J(new Lt(.04,.04,O-ie,10),M.steel,W(L,z,(O+ie)/2))}}for(let b=0;b+1<k.length;b++){let E=k[b],B=k[b+1],L=E.u1,z=E.ridge>=B.ridge?E:B,j=z===E?B:E;if(Math.abs(E.ridge-B.ridge)<.05)continue;let O=z===B?L:L-.05,ie=z===B?L+.05:L,ne=ue=>j.f(ue)+D.t+.01,re=ue=>Math.max(ne(ue)+.001,z.f(ue));nt(O,ie,.6,P-.6,ne,re,M.glass,{shadow:!1,edges:!1});for(let ue=1.2;ue<P-.9;ue+=1.2)re(ue)-ne(ue)>.15&&N(O-.01,ie+.01,ue-.025,ue+.025,ne(ue),re(ue),M.frame,{shadow:!1})}}else{let w=[M.roofEdge,M.roofEdge,M.roofTop,M.ceil,M.roofEdge,M.roofEdge];nt(-.6,C+.6,-1.2,P+.7,H,G,w,{edges:!0}),D.racks||nt(.8,C-.8,1,Math.min(6.6,P-.7),E=>G(E)+.04,E=>G(E)+.1,o.solarMat(2.4,1.1)),nt(-.6,C+.6,-1.34,-1.2,()=>H(-1.2)-.1,()=>H(-1.2)+.12,M.steel);let h=H(-1.2)-.1,b=de(6,-1.3);J(new Lt(.04,.04,h-b,10),M.steel,W(6,-1.3,(h+b)/2)),J(new Lt(.4,.4,.04,24),M.steel,W(6,-1.9,de(6,-1.9)+.02),null,null,{layer:"building",castShadow:!1})}if(D.racks){let w=(B,L,z,j)=>N(B,L,z,j,H(0)+D.t,H(0)+D.t+.4,M.roofEdge);w(-.6,C+.6,-1.2,-1.08),w(-.6,C+.6,P+.58,P+.7),w(-.6,-.48,-1.2,P+.7),w(C+.48,C+.6,-1.2,P+.7);let h=o.solarMat(3,1),b=15*Math.PI/180,E=1.7;for(let B=0;B<7;B++){let L=1.6+B*2.75,z=H(0)+D.t+.4;J(new Yt(P-1.2,.06,E),h,W(L,P/2,z+Math.sin(b)*E/2+.05),new Ht(b,0,0))}}Oe="lofts";function Qe(w,h){let b=h,E=()=>(b=b*16807%2147483647)/2147483647,[B,L,z,j]=w.rect,O=w.ladder,ie=[13215339,8103369,14725706,9088619,12169635,10120015],ne=j-.65,re=.55,ue=B+.15;for(;ue<L-.5;){if(ue>O[0]-.2&&ue<O[1]+.25){ue=O[1]+.3;continue}let be=.55+E()*.35,Ne=.35+E()*.45,pe=Math.min(K(ue,ne+re),K(ue+be,ne+re))-q.top-.12,Je=Math.min(Ne,Math.max(.25,pe));N(ue,ue+be,ne,ne+re,q.top,q.top+Je,o.std(ie[Math.floor(E()*ie.length)]));let rt=q.top+Je;E()>.55&&rt+.3<q.top+pe&&(N(ue+.05,ue+be-.05,ne+.04,ne+re-.04,rt,rt+.28,o.std(ie[Math.floor(E()*ie.length)])),rt+=.28);let At=q.top+Math.min(pe,1.35);if(pe>1.35)for(;rt+.48<At;){let Se=.35+E()*.28;N(ue+.04,ue+be-.04,ne+.03,ne+re-.03,rt,rt+Se,o.std(ie[Math.floor(E()*ie.length)])),rt+=Se}ue+=be+.1+E()*.2}for(let be=0;be<3;be++)J(new Lt(.17,.17,.85,12),o.std(7240523),W(B+.5+be*.4+(O[1]>B+1?0:1.2),z+.55+be%2*.1,q.top+.17),new Ht(Math.PI/2,0,Math.PI/2))}let tt=11;for(let w of _.lofts||[]){let[h,b,E,B]=w.rect,L=w.ladder,z=L[0]-h<.15?h:L[0],j=b-L[1]<.15?b:L[1],O=L[2],ie=L[2]+.62,ne=z===h?[[j,b,E,B],[h,j,E,O],[h,j,ie,B]]:[[h,z,E,B],[z,b,E,O],[z,b,ie,B]];for(let Se of ne)N(Se[0],Se[1],Se[2],Se[3],q.bot,q.top,M.loft,{edges:!0});let re=Math.max(2,Math.round((b-h)/2.4)+1);for(let Se=0;Se<re;Se++){let Xe=h+.1+(b-h-.2)*Se/(re-1);N(Xe-.04,Xe+.04,E+.02,E+.1,0,q.bot,M.post)}N(h,b,E,E+.1,q.bot,q.bot+.08,M.post),Qe(w,tt),tt+=7;let ue=(L[0]+L[1])/2,be=L[3],Ne=L[2]+.2,pe=q.top+.35,Je=new U(Ne-be,pe,0),rt=Je.length(),At=Math.atan2(Je.y,Je.x);for(let Se of[-.2,.2])J(new Yt(rt,.045,.045),M.wood,W(ue+Se,(be+Ne)/2,pe/2),new Ht(0,0,At));for(let Se=1;Se<Math.floor(rt/.28);Se++){let Xe=Se*.28/rt;J(new Yt(.03,.03,.44),M.wood,W(ue,be+(Ne-be)*Xe,pe*Xe))}}for(let w of _.mezz||[]){let[h,b,E,B]=w.rect;N(h,b,E,B,w.z0,w.z1,M.loft,{edges:!0});let L=31,z=()=>(L=L*16807%2147483647)/2147483647,j=[13215339,8103369,14725706,9088619,12169635,10120015];for(let[O,ie]of[[B-.75,B-.12],[E+.12,E+.75]]){let ne=h+.5;for(;ne<b-.7;){let re=.6+z()*.4,ue=w.z1;for(let be=0,Ne=1+Math.floor(z()*3);be<Ne&&ue-w.z1<1.6;be++){let pe=.4+z()*.3;N(ne,ne+re,O,ie,ue,ue+pe,o.std(j[Math.floor(z()*j.length)])),ue+=pe}ne+=re+.1+z()*.25}}}for(let w of _.mezz||[])for(let h of _.stairs||[]){let[b,,E]=w.rect,B=h.rect[2]-.02;for(let[L,z]of[[w.z1+.95,w.z1+1],[w.z1+.45,w.z1+.5]])N(b+.02,b+.06,E+.1,B,L,z,M.steel);for(let L=0;L<=6;L++){let z=E+.1+L*(B-E-.1)/6;N(b+.02,b+.06,z-.02,z+.02,w.z1,w.z1+1,M.steel)}}for(let w of _.stairs||[]){let[h,b,E,B]=w.rect,L=w.steps,z=(b-h)/L,j=w.z/L;for(let O=0;O<L;O++)N(h+O*z,b,E,B,0,(O+1)*j,M.wood);J(new Yt(.04,.04,Math.hypot(b-h,w.z)),M.steel,W((h+b)/2,w.rail==="v1"?B-.03:E+.03,w.z/2+.95),new Ht(Math.atan2(w.z,b-h),0,0))}Oe="building";let Me=(w,h,b=M.wood)=>{let[E,B,L,z]=w;N(E,B,L,z,h-.04,h,b);for(let[j,O]of[[E+.05,L+.05],[B-.05,L+.05],[E+.05,z-.05],[B-.05,z-.05]])N(j-.025,j+.025,O-.025,O+.025,0,h-.04,M.dark)},ht=(w,h,b)=>{N(w-.2,w+.2,h-.2,h+.2,.45-.04,.45,M.dark);for(let[z,j]of[[-1,-1],[1,-1],[-1,1],[1,1]])N(w+z*(.2-.03)-.015,w+z*(.2-.03)+.015,h+j*(.2-.03)-.015,h+j*(.2-.03)+.015,0,.45-.04,M.dark);let L={"+v":[w-.2,w+.2,h-.2,h-.2+.04],"-v":[w-.2,w+.2,h+.2-.04,h+.2],"+u":[w-.2,w-.2+.04,h-.2,h+.2],"-u":[w+.2-.04,w+.2,h-.2,h+.2]}[b];N(L[0],L[1],L[2],L[3],.45,.92,M.dark)};for(let w of _.cantos||[]){let[h,b,E,B]=w.rect;J(new ui(B-E,b-h),o.cantoMat(w.lab),W((h+b)/2,(E+B)/2,.016),new Ht(-Math.PI/2,0,0),null,{castShadow:!1,receiveShadow:!1});let L=No(w),z=pc.tipos[L],j=L==="equipa_esq",O=hh[w.room],ie=Math.max(0,((j?B-E:b-h)-z.W)/2),ne=!!w.flip,re=j?(pe,Je)=>[b+z.gap-Je,E+ie+pe]:ne?(pe,Je)=>[h+ie+pe,B+z.gap-Je]:(pe,Je)=>[h+ie+pe,E-z.gap+Je],ue=o.std(O,{roughness:.88}),be=(pe,Je,rt,At)=>{let Se=re(pe,rt),Xe=re(Je,At);return[Math.min(Se[0],Xe[0]),Math.max(Se[0],Xe[0]),Math.min(Se[1],Xe[1]),Math.max(Se[1],Xe[1])]},Ne=(pe,Je,rt,At,Se,Xe,Et)=>{let Bt=be(pe,Je,rt,At);return N(Bt[0],Bt[1],Bt[2],Bt[3],Se,Xe,Et)};for(let pe of z.itens)if(pe.t==="banco")Ne(pe.x0,pe.x1,pe.y0,pe.y1,0,pe.h-.06,M.wood),Ne(pe.x0,pe.x1,pe.y0,pe.y1,pe.h-.06,pe.h,ue);else if(pe.t==="cubo")Ne(pe.x0,pe.x1,pe.y0,pe.y1,0,pe.h,ue);else if(pe.t==="mesa")Me(be(pe.x0,pe.x1,pe.y0,pe.y1),pe.h);else if(pe.t==="painel")Ne(pe.x0,pe.x1,pe.y0,pe.y1,.04,pe.h,M.cork),Ne(pe.x0-.02,pe.x1+.02,pe.y0,pe.y1,0,.04,M.dark);else if(pe.t==="tomada")Ne(pe.x-.04,pe.x+.04,0,.03,.8,.88,M.white);else if(pe.t==="cadeira"){let Je=re(pe.cx,pe.cy);ht(Je[0],Je[1],j?"+u":ne?"+v":"-v")}else if(pe.t==="tapete"){let Je=re(pe.cx,pe.cy);J(new Lt(pe.r,pe.r,.012,32),o.std(new ke(O).lerp(new ke(16777215),.4).getHex(),{roughness:1}),W(Je[0],Je[1],.012),null,null,{castShadow:!1})}else if(pe.t==="mastro"){let Je=re(pe.x,pe.y);J(new Lt(.014,.014,pe.h,8),M.wood,W(Je[0],Je[1],pe.h/2));let rt=new Pi;rt.moveTo(0,0),rt.lineTo(.34,-.1),rt.lineTo(0,-.2),rt.closePath(),J(new Ao(rt),o.flagMatOf(O),W(Je[0],Je[1],pe.h-.04),new Ht(0,j?0:Math.PI/2,0))}}for(let w of _.furniture||[]){let h=w.rect;if(w.lab==="mesas"){Me(h,w.h);let b=Math.max(2,Math.round((h[1]-h[0])/.62));for(let E=0;E<b;E++){let B=h[0]+(h[1]-h[0])*(E+.5)/b;ht(B,h[2]-.3,"+v"),ht(B,h[3]+.3,"-v")}continue}if(w.lab==="mesa de trabalho"){Me(h,w.h),ht((h[0]+h[1])/2,h[2]-.3,"+v"),ht(h[0]+.35,h[3]+.3,"-v");continue}if(w.lab==="impressora"){N(h[0],h[1],h[2],h[3],0,.7,M.white),N(h[0]+.03,h[1]-.03,h[2]+.02,h[3]-.02,.7,.92,M.dark),N(h[0]+.06,h[1]-.06,h[2]+.02,h[3]-.02,.92,.94,M.white);continue}if(w.lab==="tapete")N(h[0],h[1],h[2],h[3],.012,.04,o.std(15853518),{shadow:!1});else if(w.lab==="mesa"||w.lab==="secret\xE1ria"){if(Me(h,w.h),w.lab==="secret\xE1ria"){let b=(h[0]+h[1])/2,E=h[3]+.25;N(b-.22,b+.22,E-.22,E+.22,.44,.48,M.dark),N(b-.22,b+.22,E+.18,E+.22,.48,.95,M.dark),N(b-.03,b+.03,E-.03,E+.03,0,.44,M.dark)}}else if(w.lab==="bancada")N(h[0],h[1],h[2],h[3],0,.86,M.white),N(h[0],h[1],h[2],h[3],.86,.9,M.grey);else if(w.lab==="frigor\xEDfico")N(h[0],h[1],h[2],h[3],0,w.h,M.white),N(h[1]-.03,h[1],h[2]+.08,h[2]+.12,.9,1.4,M.steel);else if(w.lab==="arquivo"){N(h[0],h[1],h[2],h[3],0,w.h,M.grey);for(let b=1;b<5;b++)N(h[0]-.004,h[0]+.004,h[2]+.02,h[3]-.02,b*w.h/5-.01,b*w.h/5+.01,M.dark)}else if(w.lab==="estante"){N(h[0],h[1],h[2],h[3],0,.04,M.wood);for(let z=0;z<=5;z++)N(h[0],h[1],h[2],h[3],.04+z*.35,.07+z*.35,M.wood);N(h[0],h[0]+.03,h[2],h[3],0,w.h,M.wood),N(h[1]-.03,h[1],h[2],h[3],0,w.h,M.wood);let b=[13215339,8103369,14725706,9088619,12169635],E=h[1]-h[0]>h[3]-h[2],B=E?h[1]-h[0]:h[3]-h[2],L=Math.max(1,Math.floor(B/.62));for(let z=0;z<5;z++)for(let j=0;j<L;j++){let O=(E?h[0]:h[2])+.06+j*(B-.12)/L,ie=O+(B-.12)/L-.08,ne=.07+z*.35,re=ne+.2+.05*((z+j)%3),ue=o.std(b[(z*3+j)%5]);E?N(O,ie,h[2]+.05,h[3]-.03,ne,re,ue):N(h[0]+.05,h[1]-.03,O,ie,ne,re,ue)}}}let Ve=(w,h,b,E,B,L)=>J(new Lt(b,b,B-E,12),L,W(w,h,(E+B)/2));for(let w of _.fixtures||[]){let[h,b,E,B]=w.rect,L=(h+b)/2,z=(E+B)/2;if(w.type==="cabine")N(h-.02,h+.02,E,B,.15,1.95,M.inside),N(b-.12,b,E-.02,E+.02,.15,1.95,M.inside),N(h+.06,h+.08,E,E+.7,.15,1.95,M.doorIn);else if(w.type==="sanita")N(h+.03,b-.03,B-.2,B-.02,0,.82,M.porc),N(h+.02,b-.02,E+.08,B-.2,0,.42,M.porc),N(h+.04,b-.04,E+.1,B-.22,.42,.45,M.dark),N(h+.1,b-.1,B-.21,B-.17,.75,.8,M.inox);else if(w.type==="urinol")N(h+.02,b-.02,B-.3,B-.02,.62,1.22,M.porc),N(h-.01,h+.01,B-.35,B-.02,.55,1.3,M.grey),N(b-.01,b+.01,B-.35,B-.02,.55,1.3,M.grey);else if(w.type==="lavatorio")N(h,b,E,B,.78,.84,M.porc),Ve(L,z,.02,.84,.98,M.inox),N(b-.02,b,E+.04,B-.04,1.1,1.85,M.mirror);else if(w.type==="chuveiro")N(h,b,E,B,0,.08,M.tray),Ve(b-.12,B-.08,.015,.08,2.1,M.inox),Ve(b-.12,B-.2,.09,2.04,2.07,M.inox),N(h,b,E-.01,E+.01,.08,2,M.glassM,{shadow:!1});else if(w.type==="frigorifico")N(h,b,E,B,0,w.h,M.white),N(h+.02,h+.04,E-.015,E,.9,1.4,M.inox),N(h+.02,h+.04,E-.015,E,.3,.7,M.inox);else if(w.type==="bancada")N(h,b,E,B,0,.86,M.white),N(h-.01,b+.01,E-.02,B+.01,.86,.9,M.grey);else if(w.type==="fogao"){N(h,b,E,B,0,.86,M.inox),N(h-.005,b+.005,E-.02,B+.01,.86,.9,M.dark);for(let[j,O]of[[.28,.28],[.72,.28],[.28,.72],[.72,.72]])Ve(h+(b-h)*j,E+(B-E)*O,.07,.9,.915,M.inox);N(h+.05,b-.05,E-.015,E,.6,.66,M.dark)}else w.type==="forno"?(N(h,b,E,B,0,.9,M.inox),N(h+.08,b-.08,E-.012,E,.3,.75,M.dark),N(h+.08,b-.08,E-.028,E-.012,.78,.82,M.inox)):w.type==="pia"&&(N(h,b,E,B,0,.86,M.white),N(h-.01,b+.01,E-.02,B+.01,.86,.9,M.inox),N(h+.12,b-.22,E+.1,B-.1,.84,.9,M.dark),Ve(b-.12,B-.1,.02,.9,1.12,M.inox))}Oe="roof";for(let w of _.tecto||["arrumos","wch","wcm","wc","cozinha","gabinete"]){let h=fe(w);h&&N(h.rect[0],h.rect[1],h.rect[2],h.rect[3],2.7,2.74,M.ceil,{shadow:!1})}function je(w,h,b,E=1,B=0,L=14857359){let z=new cn,j=new lt(o.PGEO.legs,o.PMAT.legs);j.position.y=.41;let O=new lt(o.PGEO.torso,o.PMAT.shirt);O.position.y=1.11;let ie=new lt(o.PGEO.shoulders,o.PMAT.shirt);ie.position.y=1.38;let ne=new lt(o.PGEO.lenco,o.std(b,{roughness:.78}));ne.rotation.x=Math.PI/2,ne.position.y=1.43;let re=new lt(o.PGEO.head,o.std(L,{roughness:.82}));re.position.y=1.58;let ue=new lt(o.PGEO.arm,o.PMAT.shirt),be=new lt(o.PGEO.arm,o.PMAT.shirt);ue.position.set(.24,1.12,0),be.position.set(-.24,1.12,0),ue.rotation.z=.1,be.rotation.z=-.1;let Ne=new lt(o.PGEO.footShadow,o.PMAT.shadow);Ne.position.y=.02;for(let pe of[j,O,ie,ne,re,ue,be])pe.castShadow=!0,z.add(pe);z.add(Ne),z.scale.setScalar(E),z.rotation.y=B,z.position.copy(W(w,h,0)),$.add(z),De.people.push(z)}let R={covil:[[1.5,2,.72],[2.3,2.9,.7],[1.2,3.1,.74]],base:[[7.3,2.3,.94],[8.5,2.35,.92],[9.7,2.3,.98]],abrigo:[[14.2,2.3,1],[12.9,1.9,1.02]],cla:[[18.6,2.1,1.05],[17.3,1.9,1.08]],hub:[[10.4,4.3,1.02]],corr_s:[[3.2,4,.8],[5,4.7,1]],corr_n:[[15,4.35,1.02]]},x={covil:[[2.6,3.6,.72],[3.6,4.5,.7]],base:[[8,3.9,.94],[9.6,3.3,.96]],abrigo:[[15.4,3.7,1]],cla:[[20.5,3.6,1.05]],hub:[[9,9.4,1.02],[11.4,10.4,1]],corr_s:[[5,6.95,.9],[15.6,6.95,1]]},Z=w=>(w.rect[0]+w.rect[1])/2,me=w=>(w.rect[2]+w.rect[3])/2;function he(){let w={sec1:[3,.72],sec2:[3,.94],sec3:[2,1],sec4:[2,1.05],hub:[2,1.02]},h={},b=0;for(let E of _.rooms){let[B,L]=w[E.kind]||[0,1];if(E.kind==="circ"&&!b++&&(B=1,L=1),!B)continue;let[z,j,O,ie]=E.rect,ne=[...(_.furniture||[]).filter(Se=>Se.room===E.id).map(Se=>Se.rect),...(_.cantos||[]).filter(Se=>Se.room===E.id).map(Se=>Se.rect),...(_.lofts||[]).filter(Se=>Se.room===E.id).map(Se=>[Se.ladder[0]-.2,Se.ladder[1]+.2,Se.ladder[3]-.9,Se.ladder[2]+.6])],re=j-z>ie-O?[j-.3,me(E)]:[Z(E),ie-.35],ue=(Se,Xe)=>Math.hypot(Se-re[0],Xe-re[1])>2.3&&ne.every(Et=>Se<Et[0]-.45||Se>Et[1]+.45||Xe<Et[2]-.45||Xe>Et[3]+.45),be=(z+j)/2,Ne=(O+ie)/2,pe=[],Je=j-z>ie-O?z+(j-z)*.35:be,rt=j-z>ie-O?Ne:O+(ie-O)*.4;for(let Se=z+.6;Se<=j-.6;Se+=.4)for(let Xe=O+.6;Xe<=ie-.6;Xe+=.4)ue(Se,Xe)&&pe.push([Se,Xe,Math.hypot((Se-Je)/Math.max(1,j-z),(Xe-rt)/Math.max(1,ie-O))]);pe.sort((Se,Xe)=>Se[2]-Xe[2]);let At=[];for(let Se of pe){if(At.length>=B)break;At.every(Xe=>Math.hypot(Xe[0]-Se[0],Xe[1]-Se[1])>1.1)&&At.push(Se)}h[E.id]=At.map((Se,Xe)=>[Se[0],Se[1],L*(1+.03*(Xe%2))])}return h}for(let[w,h]of Object.entries(m?he():f==="6"?x:R))for(let[b,E,B]of h)je(b,E,hh[w]||1990722,B,0),De.people[De.people.length-1].userData.room=w;let Ce=null;if(_.site){Oe="site";let w=_.site,h=new cn;$.add(h);let b=(z,j)=>de(z,j),E=b(w.cu,w.cv);if(J(new Lt(w.rf,w.rf+.1,.16,36),M.stone,W(w.cu,w.cv,E+.05)),J(new Lt(w.rf-.25,w.rf-.25,.04,28),o.std(3813160),W(w.cu,w.cv,E+.14)),!p){let z=o.std(5913890);for(let ie=0;ie<6;ie++){let ne=ie*Math.PI/3;J(new Lt(.06,.06,.9,8),z,W(w.cu+Math.sin(ne)*.22,w.cv+Math.cos(ne)*.22,E+.3),new Ht(0,ne,Math.PI/2-.5))}let j=new lt(ae(new Ti(.34,.95,12)),Ie(new Jt({color:16747038,emissive:16734720,emissiveIntensity:1.2,transparent:!0,opacity:.9})));j.position.copy(W(w.cu,w.cv,E+.7)),h.add(j),De.site.push(j);let O=new lt(ae(new Ti(.2,.6,10)),Ie(new Jt({color:16766282,emissive:16757504,emissiveIntensity:1.4})));O.position.copy(W(w.cu,w.cv,E+.55)),h.add(O),De.site.push(O)}let B=[],L=w.span/2*Math.PI/180;w.tiers.forEach((z,j)=>{let O=Math.max(8,Math.round(z*2*L/.9)),ie=z*2*L/O*1.02;for(let ne=0;ne<O;ne++){let re=-L+(ne+.5)*(2*L/O),ue=w.cu+z*Math.sin(re),be=w.cv+z*Math.cos(re),Ne=b(ue,be),pe=.28+.08*j,Je=W(ue,be,Ne+pe),rt=new Ht(0,re+Math.PI/2,0);J(new Yt(ie,.1,.42),M.wood,Je,rt),J(new Yt(ie,pe,.16),M.stone,W(ue,be,Ne+pe/2-.03),rt),B.push({position:Je,rotation:rt,width:ie})}});for(let z of w.mastros){let j=b(z.u,z.v);J(new Lt(.035,.05,z.h,10),M.steel,W(z.u,z.v,j+z.h/2)),J(new Sn(.07,10,8),M.gold,W(z.u,z.v,j+z.h+.05)),J(new Lt(.16,.2,.12,12),M.stone,W(z.u,z.v,j+.05)),z.flag&&J(new ui(1.5,1),o.getSiteFlagMat(z.flag,u),W(z.u+.78,z.v,j+z.h-.58),new Ht(0,Math.PI/2,0),null,{castShadow:!1})}Ce={S:w,G:h,fireH:E,benches:B}}$e();for(let w of De.site)w.visible=!1;let Pe=null;if(p&&Ce){let w=(h,b,E,B,L)=>{je(h,b,E,B,L),De.people[De.people.length-1].userData.room="site"};Pe=Af({scene:n,renderer:s,camera:r,B:$,P:W,groundH:de,SITE:Ce,lights:A,snowU:c,prism:nt,roofF:G,LX:C,WY:P,std:o.std,C:M,addPerson:w,env:o.ENV,daySky:o.daySky,applyDaySun:d})}{let[w,h,b,E]=_.anexo.rect,B=ae(new Yt(E-b,2.8,h-w)),L=new lt(B,Ie(new Jt({color:12395564,transparent:!0,opacity:.18,depthWrite:!1})));L.position.copy(W((w+h)/2,(b+E)/2,1.4)),$.add(L);let z=new vs(ae(new Ms(B)),Ie(new lo({color:12395564,dashSize:.3,gapSize:.2})));z.computeLineDistances(),z.position.copy(L.position),$.add(z),De.anexo.push(L,z),L.visible=z.visible=!1}l.textContent="";for(let w of _.rooms){let h=document.createElement("div");h.className="rl";let b=document.createElement("b");b.textContent=w.name;let E=document.createElement("i");E.textContent=`${fn(w.area)} m\xB2`,h.append(b,E),l.appendChild(h),De.labels.push({el:h,p:W(w.lab[0]+T,w.lab[1],.3),room:w.id})}let le=[];for(let w of _.rooms){let h=(w.rect[0]+w.rect[1])/2,b=(w.rect[2]+w.rect[3])/2,E=w.kind.startsWith("sec"),B=["arr","wc","coz","adm"].includes(w.kind),L=E?w.rect[2]+1.2:b,z=w.kind==="circ"?[w.rect[0]+(w.rect[1]-w.rect[0])*.25,w.rect[0]+(w.rect[1]-w.rect[0])*.75]:[h];for(let j of z){let O=(4.5+w.area*.25)/z.length*(w.kind==="circ"?1.3:1),ie=new Ri(16774108,O,10.5,1.6);ie.position.copy(W(j,L,B?2.15:Math.min(K(j,L)-.7,4))),ie.visible=!1,$.add(ie),le.push({light:ie,room:w.id,baseInt:O})}}let ee={aerea:{mode:"orbit",fit:!0,pos:[-24,11.5,18.5],target:[0,1.3,0],roof:!0,labels:!1},entrada:{mode:"orbit",fit:!0,pos:[19,5.5,14],target:[0,2,-1],roof:!0,labels:!1},aberta:{mode:"orbit",fit:!0,pos:[-15,21,19],target:[0,.8,0],roof:!1,labels:!0},planta:{mode:"orbit",fit:!0,pos:[0,41,2.2],target:[0,0,0],roof:!1,labels:!0},covil:{mode:"look",room:"covil",pos:[4.7,1.9,1.55],look:[.8,.7,1.15],fov:86},covil2:{mode:"look",room:"covil",pos:[2.6,.55,1.55],look:[2.4,3.9,2],fov:82},base:{mode:"look",room:"base",pos:[11.7,2,1.55],look:[5.6,.7,1.2],fov:86},base2:{mode:"look",room:"base",pos:[8.6,.55,1.55],look:[8.6,3.9,2.1],fov:84},abrigo:{mode:"look",room:"abrigo",pos:[16.4,1.9,1.55],look:[12.3,.7,1.2],fov:86},abrigo2:{mode:"look",room:"abrigo",pos:[14.4,.55,1.55],look:[14.4,3.9,2.1],fov:84},cla:{mode:"look",room:"cla",pos:[20.1,1.9,1.55],look:[17.2,.7,1.2],fov:88},cla2:{mode:"look",room:"cla",pos:[18.6,.55,1.55],look:[18.6,3.9,2.1],fov:86},corredor:{mode:"look",room:"corr_s",pos:[.55,4.35,1.55],look:[9,4.35,1.4],fov:78},corredor2:{mode:"look",room:"corr_n",pos:[20,4.35,1.55],look:[12,4.35,1.4],fov:78},hub:{mode:"look",room:"hub",pos:[12.8,6.85,1.55],look:[8,4.6,1.2],fov:80},hub2:{mode:"look",room:"hub",pos:[7.95,4.3,1.55],look:[11.6,6.9,1.3],fov:80},gabinete:{mode:"look",room:"gabinete",pos:[16.85,5.3,1.55],look:[20,6.6,1],fov:80},cozinha:{mode:"look",room:"cozinha",pos:[16.4,5.85,1.55],look:[13.4,6.6,1],fov:74},wch:{mode:"orbit",local:!0,clip:1.5,room:"wch",pos:[3.55,5,4.9],target:[3.55,6.05,.5],roof:!1,labels:!1},wcm:{mode:"orbit",local:!0,clip:1.5,room:"wcm",pos:[6.25,5,5],target:[6.25,6.05,.5],roof:!1,labels:!1},arrumos:{mode:"look",room:"arrumos",pos:[2.1,6.45,1.55],look:[.5,6,1.3],fov:80},canto_bando:{mode:"look",room:"covil",canto:"bando",noPeople:!0,pos:[2,3.4,1.6],look:[1.95,.9,.85],fov:56,lofts:!1},canto_patrulha:{mode:"look",room:"base",canto:"patrulha",noPeople:!0,pos:[7.05,3.45,1.65],look:[7.05,.9,.85],fov:56,lofts:!1},canto_equipa:{mode:"look",room:"abrigo",canto:"equipa",noPeople:!0,pos:[14.2,3.45,1.6],look:[14.375,.9,.85],fov:52,lofts:!1},canto_tribo:{mode:"look",room:"cla",canto:"tribo",noPeople:!0,pos:[17.4,3.45,1.6],look:[17.5,.9,.85],fov:54,lofts:!1},canto_equipa_esq:{mode:"look",room:"abrigo",canto:"equipa_esq",noPeople:!0,pos:[13.55,2.82,1.6],look:[16.5,2.82,.75],fov:52,lofts:!1}};if(m){for(let L of Object.keys(ee))delete ee[L];let w=$.position.x,h=$.position.z,b=P>9;Object.assign(ee,b?{aerea:{mode:"orbit",fit:!0,pos:[w-38,18,h+6],target:[w,1.3,h],roof:!0,labels:!1},entrada:{mode:"orbit",fit:!0,pos:[w+26,8,h+18],target:[w,2,h-1],roof:!0,labels:!1},aberta:{mode:"orbit",fit:!0,pos:[w-24,29,h+16],target:[w,.8,h],roof:!1,labels:!0},planta:{mode:"orbit",fit:!0,pos:[w,40,h+3],target:[w,0,h],roof:!1,labels:!0}}:{aerea:{mode:"orbit",fit:!0,pos:[w-29,12.5,h-1],target:[w,1.3,h],roof:!0,labels:!1},entrada:{mode:"orbit",fit:!0,pos:[w+19,5.5,h+14],target:[w,2,h-1],roof:!0,labels:!1},aberta:{mode:"orbit",fit:!0,pos:[w-15,21,h+19],target:[w,.8,h],roof:!1,labels:!0},planta:{mode:"orbit",fit:!0,pos:[w,41,h+2.2],target:[w,0,h],roof:!1,labels:!0}});let E=(L,z,j,O,ie={})=>({mode:"look",room:L,pos:z,look:j,fov:O,...ie});for(let L of _.rooms){let[z,j,O,ie]=L.rect,ne=j-z,re=ie-O,ue=(z+j)/2,be=(O+ie)/2,Ne=(_.lofts||[]).find(pe=>pe.room===L.id);if(L.kind==="wc"){ee[L.id]={mode:"orbit",local:!0,clip:1.5,room:L.id,pos:[ue,O-.05,3.6+re*.35],target:[ue,be,.5],roof:!1,labels:!1};continue}if(L.kind==="circ"){ee[L.id]=E(L.id,[z+.3,be,1.55],[z+ne*.7,be,1.4],78),ee[L.id+"2"]=E(L.id,[j-.3,be,1.55],[j-ne*.7,be,1.4],78);continue}re>=ne?(ee[L.id]=E(L.id,[ue,ie-.35,1.55],[ue-.3,O+.4,1.2],L.kind==="hub"?82:86),ee[L.id+"2"]=L.kind==="hub"?E(L.id,[ue,O+.7,1.55],[ue+.3,ie,2.9],84):E(L.id,Ne?[(Ne.rect[0]+Ne.rect[1])/2,Ne.rect[2]<be?ie-.4:O+.4,1.55]:[j-.35,O+.6,1.55],Ne?[(Ne.rect[0]+Ne.rect[1])/2,(Ne.rect[2]+Ne.rect[3])/2,2.3]:[z+.4,ie-.6,2],84)):(ee[L.id]=E(L.id,[j-.3,be,1.55],[z+.3,O+re*.25,1.15],86),ee[L.id+"2"]=E(L.id,[ue,O+.5,1.55],[ue,ie-.1,2.1],84))}let B={};for(let L of _.cantos||[]){let z=No(L),j=_.cantos.filter(rt=>No(rt)===z);if(B[z])continue;B[z]=!0;let O=j[Math.min(1,j.length-1)],[ie,ne,re,ue]=O.rect,be=fe(O.room).rect,Ne=(ie+ne)/2,pe=(re+ue)/2,Je={bando:56,patrulha:56,equipa:52,tribo:54,equipa_esq:52}[z];ee["canto_"+z]=z==="equipa_esq"?E(O.room,[Math.max(ne-3,be[0]+.25),pe,1.6],[ne+.35,pe,.75],Je,{canto:z,noPeople:!0,lofts:!1}):O.flip?E(O.room,[Ne,Math.max(ue-3,be[2]+.25),1.6],[Ne,ue-.5,.85],Je,{canto:z,noPeople:!0,lofts:!1}):E(O.room,[Ne,Math.min(re+3,be[3]-.25),1.6],[Ne,re+.5,.85],Je,{canto:z,noPeople:!0,lofts:!1})}if((_.decks||[]).length){let L=_.decks[0].rect,z=(L[0]+L[1])/2;ee.deck={mode:"orbit",local:!0,fit:!0,pos:[z-4.2,L[2]-7.2,2.3],target:[z+.5,.2,1.7],roof:!0,labels:!1}}}if(f==="8"&&(ee.mezz={mode:"look",room:"hub",pos:[8.3,4.15,1.55],look:[12.9,6.2,3.1],fov:80},ee.hub={mode:"look",room:"hub",pos:[12.5,4.35,1.55],look:[8.6,6.3,1.3],fov:82}),f==="6"){let w=$.position.x,h=$.position.z;for(let L of Object.keys(ee))delete ee[L];let b=(L,z,j,O,ie={})=>({mode:"look",room:L,pos:z,look:j,fov:O,...ie}),E=L=>_.cantos.filter(z=>z.tipo===L)[Math.min(1,_.cantos.filter(z=>z.tipo===L).length-1)].rect,B=L=>(E(L)[0]+E(L)[1])/2;Object.assign(ee,{aerea:{mode:"orbit",fit:!0,pos:[w-34,17,h+28],target:[w,1.3,h],roof:!0,labels:!1},entrada:{mode:"orbit",fit:!0,pos:[w+26,8,h+18],target:[w,2,h-1],roof:!0,labels:!1},aberta:{mode:"orbit",fit:!0,pos:[w-20,29,h+25],target:[w,.8,h],roof:!1,labels:!0},planta:{mode:"orbit",fit:!0,pos:[w,40,h+3],target:[w,0,h],roof:!1,labels:!0},covil:b("covil",[4.6,5.1,1.55],[.8,.6,1.15],86),covil2:b("covil",[2.6,.6,1.55],[2.4,5.5,2],82),base:b("base",[12.6,5.1,1.55],[5.8,.7,1.2],86),base2:b("base",[8.8,.6,1.55],[8.8,5.6,2.1],84),abrigo:b("abrigo",[18.4,5,1.55],[13.2,.7,1.2],86),abrigo2:b("abrigo",[15.9,.6,1.55],[15.9,5.6,2.1],84),cla:b("cla",[22,5,1.55],[19,.7,1.2],88),cla2:b("cla",[20.5,.6,1.55],[20.5,5.6,2.1],86),corredor:b("corr_s",[.55,6.95,1.55],[11,6.95,1.4],78),corredor2:b("corr_s",[22,6.95,1.55],[12,6.95,1.4],78),hub:b("hub",[13.3,8,1.55],[7,11.6,1.3],82),hub2:b("hub",[6.3,8,1.55],[13,11.5,1.3],82),gabinete:b("gabinete",[5.85,8,1.55],[3.5,11.8,1],82),cozinha:b("cozinha",[16.7,8,1.55],[14,11.8,1],74),wch:{mode:"orbit",local:!0,clip:1.5,room:"wch",pos:[17.85,6.6,8.4],target:[17.85,9.8,.3],roof:!1,labels:!1},wcm:{mode:"orbit",local:!0,clip:1.5,room:"wcm",pos:[20.55,6.6,8.4],target:[20.55,9.8,.3],roof:!1,labels:!1},arrumos:b("arrumos",[3.1,8,1.55],[.8,11.5,1.3],80),canto_bando:b("covil",[B("bando"),4,1.6],[B("bando"),.9,.85],56,{canto:"bando",noPeople:!0,lofts:!1}),canto_patrulha:b("base",[B("patrulha"),4.3,1.65],[B("patrulha"),.9,.85],56,{canto:"patrulha",noPeople:!0,lofts:!1}),canto_equipa:b("abrigo",[B("equipa")+.1,4.3,1.6],[B("equipa"),.9,.85],52,{canto:"equipa",noPeople:!0,lofts:!1}),canto_tribo:b("cla",[B("tribo"),4.3,1.6],[B("tribo")-.1,.9,.85],54,{canto:"tribo",noPeople:!0,lofts:!1}),canto_equipa_esq:b("abrigo",[13.4,5.2,1.6],[18,5.2,.75],52,{canto:"equipa_esq",noPeople:!0,lofts:!1})})}p&&Object.assign(ee,{natal_pano:{mode:"orbit",local:!0,fit:!0,pos:[-10,-21,8.5],target:[8.5,-5,.6],roof:!0,labels:!1},natal_fogo:{mode:"orbit",local:!0,fit:!0,pos:[11,-17.6,1.7],target:[11.25,-6.6,1.9],roof:!0,labels:!1},natal_lua:{mode:"orbit",local:!0,fit:!0,pos:[4,-.9,1.6],target:[12.6,-9.8,1.5],roof:!0,labels:!1},natal_arvore:{mode:"orbit",local:!0,fit:!0,pos:[3.4,-12.5,1.2],target:[dn.u,dn.v,1.4],roof:!0,labels:!1}});function ye(){Pe&&Pe.dispose(),n.remove($);for(let w of Re)w.dispose();for(let w of st)w.dispose();l.textContent=""}return{B:$,P:W,meshes:De,roomLights:le,SITE:Ce,NAT:Pe,VIEWS:ee,L:_,VER:f,VERSEL:i,XMAS:p,AUTO:m,roomOf:fe,dispose:ye}}

window.__SEDE_ENGINE = {
  WebGLRenderer: cc,
  Scene: ds,
  Color: ke,
  Fog: Jr,
  PerspectiveCamera: Mn,
  HemisphereLight: fo,
  AmbientLight: vo,
  DirectionalLight: Xi,
  DataTexture: ms,
  Vector4: Ut,
  TextureLoader: uo,
  MeshStandardMaterial: Jt,
  Mesh: lt,
  Plane: yn,
  OrbitControls: fc,
  Vector3: U,
  PCFSoftShadowMap: vA,
  ACESFilmicToneMapping: _o,
  SRGBColorSpace: Xt,
  MOUSE: Hn,
  SUN_PRESETS: Gn,
  createResources: rf,
  buildTerrain: uf,
  buildVersion: df,
  fmtNum: fn,
  cantoKind: No,
  setCantos(c) { pc = c; }
};
})();
