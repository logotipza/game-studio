const assert=require('node:assert/strict'),fs=require('node:fs')
const code=fs.readFileSync(__dirname+'/../public/game.js','utf8')
const cut=(a,b)=>code.slice(code.indexOf(a),code.indexOf(b,code.indexOf(a)))
const factory=Function(cut('(()=>{','var hh=class').slice(6)+';return {Ut,I,lh,ci}')()
const {Ut,I,lh,ci}=factory
const run=Function('assert','Ut','I','lh','ci',cut('function ug(s,e,t,n,i){','var RM=[[')+cut('function Da(s){','var Zg,Li,kt')+cut('const replayView=new Ut()','function drawReplayPause')+`
const Td=s=>[s.charCodeAt(0)-97,8-Number(s[1])]
const Cn=new Ut(24,1,.08,90),field=Object.assign(new EventTarget(),{style:{},clientWidth:393,clientHeight:640,getRootNode(){return this},setPointerCapture(){},releasePointerCapture(){}})
Cn.position.set(0,12,15)
const kt=new lh(Cn,field)
kt.enablePan=false
const fire=(type,id,x)=>field.dispatchEvent(Object.assign(new Event(type),{pointerType:'touch',pointerId:id,pageX:x,pageY:250,clientX:x,clientY:250}))
fire('pointerdown',1,90);fire('pointermove',1,138)
assert(Math.abs(kt.getAzimuthalAngle())>.1)
const dist=kt.getDistance()
fire('pointerdown',2,235);fire('pointermove',2,315)
assert(kt.getDistance()<dist)
fire('pointerup',1,138);fire('pointerup',2,315)
let classic=false,Nh=true,Kt=true,orbital=false,Xn=false,Pi=null,movie={zoom:true,clock:.6,delta:.016},Pt=[{captured:'p',from:'c4',to:'f7'}],count=0
kt.target.set(0,.25,0)
for(classic of [true,false])for(const [w,h] of [[393,640],[850,385],[1400,800]])for(const radius of [7,14,23.5,36])for(const yaw of [0,.45,1.58,3.14])for(const pitch of [.291,.92,1.57]){
 Cn.position.setFromSphericalCoords(radius,Math.PI/2-pitch,yaw).add(kt.target)
 Cn.lookAt(kt.target);ug(Cn,w,h,yaw,pitch);Cn.updateMatrixWorld()
 const old=Cn.position.clone(),proj=Cn.projectionMatrix.clone()
 const v=filmLens()
 assert.notEqual(v,Cn)
 assert(v.position.equals(old)===false&&Cn.position.equals(old)&&Cn.projectionMatrix.equals(proj))
 const focus=target24.clone().project(v)
 assert(Math.abs(focus.x)<1e-5&&Math.abs(focus.y)<1e-5&&Math.abs(focus.z)<1)
 movie.pause=true
 assert.equal(filmLens().zoom,v.zoom)
 movie.pause=false;count++
}
movie.zoom=false;assert.equal(filmLens(),Cn)
console.log('PASS touch rotation & pinch, camera projections:',count)
`)
run(assert,Ut,I,lh,ci)
