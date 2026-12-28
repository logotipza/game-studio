import {boardSurface} from './surface.js'
import {distance,tilt,framing,eyeDistance} from './lens.js?rev=6'
import {grabControl} from './drag.js?rev=64'
import {cosmos} from './space.js?rev=6'
import * as T from 'three'
import {sky,setBoard} from '../ensemble/orbit.js?board=24'
import {software} from './soft.js?rev=24'
import {V,sq,smooth} from './army.js?rev=64'
import {sea} from './sea.js?rev=64'
export function board($,api){
 const field=$('field'),canvas=$('view'),bg=$('floor'),fx=$('effects'),out=fx.getContext('2d'),edge=bg.getContext('2d')
 const overlay=document.createElement('canvas'),c=overlay.getContext('2d')
 const group=new T.Group(),fixed=new T.Group(),moving=new T.Group(),scene=new T.Scene(),cam=new T.PerspectiveCamera(24,1,.08,90)
 scene.add(fixed,moving,new T.HemisphereLight(0xfffaff,0xb7ccec,1.58))
 for(let [x,y,z,col,p] of [[-3,4,4,0xffe6c6,2.1],[2,3,-4,0xa3deff,2.65],[4,1,3,0xe2e6ff,.7]]){const l=new T.DirectionalLight(col,p);l.position.set(x,y,z);scene.add(l)}
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})
 const renderer=gl?new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true}):software(T,canvas)
 let env=false,wide=false,universe=null,tide=false
 function backdrop(){
  if(!W||!H)return
  const ctx=$('stars').getContext('2d')
  ctx.clearRect(0,0,W,H)
  if(tide)sea(ctx,W,H,env)
  else sky(ctx,W,H)
 }
 function decor(on){
  if(on&&!tide&&!universe){
   universe=cosmos($,gl)
   universe.size(W||1,H||1)
   universe.ready.catch(e=>{console.error(e);decor(false);universe=null})
  }
  env=on
  if(tide)backdrop()
  $('wide').hidden=tide||!on
  if(!env&&wide)home()
  prev='';dirty()
 }
 $('wide').onclick=()=>{if(wide)return home();wide=true;pan.set(0,0,0);zoom=1;yaw=(reverse?Math.PI:0)+1.4;pitch=.34;$('wide').setAttribute('aria-pressed','true');dirty()}
 setBoard(group,false,false)
 const map=group.children[1].material.map.image
 // Paint once in board coordinates. All four edges share the plane transform.
 const ink=map.getContext('2d')
 ink.save();ink.setTransform(map.width/8.8,0,0,map.height/8.8,map.width/2,map.height/2)
 ink.fillStyle='#ffda91';ink.textAlign='center';ink.textBaseline='middle'
 for(const labels of ['ABCDEFGH','87654321','HGFEDCBA','12345678']){
  for(let j=0;j<8;j++){
   ink.save();ink.translate(j-3.5,4.18);ink.scale(.001,.001)
   ink.font='bold 220px Manrope,system-ui,sans-serif';ink.fillText(labels[j],0,6);ink.restore()
  }
  ink.rotate(Math.PI/2)
 }
 ink.restore()
 const surface=boardSurface({scene,gl,group,map,overlay,bg})
 let yaw=0,pitch=tilt,zoom=1,reverse=false,unit,W,H,key=0,prev='',pan=new V()
 const camera={cam,W,H}
 function resize(){
  W=camera.W=field.clientWidth;H=camera.H=field.clientHeight
  if(!W||!H)return
  const dpr=Math.min(devicePixelRatio,Number($("quality").value),Math.sqrt(2100000/(W*H)))
  for(const el of [bg,fx,$('stars')]){
   el.width=Math.round(W*dpr);el.height=Math.round(H*dpr);el.getContext('2d').setTransform(dpr,0,0,dpr,0,0)
  }
  backdrop()
  if(!tide)universe?.size(W,H)
  renderer.setPixelRatio(dpr);renderer.setSize(W,H,false);prev='';key++;dirty()
 }
 let dirty=()=>{}
 function project(v){
  let p=v.clone().project(cam);return [(p.x+1)*.5*W,(1-p.y)*.5*H]
 }
 function pos(x,z,y=0){return project(new V(x,y,z))}
 function aim(center,power){
  const portrait=matchMedia('(max-width:780px) and (orientation:portrait),(max-width:620px)').matches
  const {lens,offset}=framing(W,H,yaw,pitch,portrait,wide)
  const amount=gl||window.lcMovie?power:0
  let target=pan.clone().lerp(center||pan,amount)
  target.y=(wide?-1.35:.25)*(1-amount)+amount*.43
  const d=eyeDistance(zoom)
  unit=lens*zoom/distance
  const closeUnit=Math.min(W,H)/3.9*Math.pow(zoom,.56)
  unit+=Math.max(0,closeUnit-unit)*amount
  const token=[W,H,yaw,pitch,unit,target.x,target.y,target.z,offset,wide,d].join()
  const changed=token!==prev
  if(changed){
   key++;prev=token
   cam.position.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(d).add(target)
   cam.lookAt(target)
   cam.fov=Math.atan(.5*H/(unit*d))*360/Math.PI
   cam.setViewOffset(W,H,0,offset*(1-amount),W,H)
   cam.updateMatrixWorld()
   // World spans for screen-space combat effects at the focal plane.
   cam.left=-W/2/unit;cam.right=-cam.left;cam.top=H/2/unit;cam.bottom=-cam.top
   rim();surface.project(cam)
  }
  universe?.update(cam,unit,yaw,pitch,env&&!tide,changed,wide)
  out.clearRect(0,0,W,H)
  return camera
 }
 function rim(){
  edge.clearRect(0,0,W,H)
  if(!env){
   edge.save();edge.lineWidth=Math.max(.55,.009*unit);edge.strokeStyle='#92c6ff29'
   for(const radius of [5.66,5.75,6.52,7.88]){
    edge.beginPath()
    for(let i=0;i<=192;i++){
     const a=i*Math.PI/96
     edge.lineTo(...pos(radius*Math.cos(a),radius*Math.sin(a),-.28))
    }
    edge.stroke()
   }
   edge.restore()
  }
  const corners=[[-4.4,-4.4],[4.4,-4.4],[4.4,4.4],[-4.4,4.4]]
  const path=pts=>{edge.beginPath();for(const [x,y] of pts)edge.lineTo(x,y);edge.closePath();edge.fill()}
  const base=corners.map(([x,z])=>pos(x,z,-.27))
  const face=corners.map(([x,z])=>pos(x,z))
  edge.save();edge.shadowColor='#01041899';edge.shadowBlur=15;edge.shadowOffsetY=4
  edge.fillStyle='#95602c';path(base);edge.restore()
  for(let i=0;i<4;i++){
   const j=(i+1)%4,[x,y]=face[i],[a,b]=base[i]
   const gold=edge.createLinearGradient(x,y,a,b)
   for(const [t,col] of [[0,'#ffde91'],[.16,'#c59853'],[.26,'#694127'],[.74,'#856141'],[.85,'#d7ad66'],[1,'#755134']])gold.addColorStop(t,col)
   edge.fillStyle=gold;path([face[i],face[j],base[j],base[i]])
  }
 }
 function floor(last,sel,moves,pieces,check){
  const n=overlay.width
  c.clearRect(0,0,n,n);c.save();c.setTransform(n/8.8,0,0,n/8.8,n/2,n/2)
  function tile(p,col){
   if(!p)return
   const {x,z}=sq(p);c.fillStyle=col+'54';c.fillRect(x-.5,z-.5,1,1)
   c.strokeStyle=col;c.lineWidth=.026;c.strokeRect(x-.47,z-.47,.94,.94)
  }
  tile(last?.from,'#ffe389');tile(last?.to,'#ffde87');tile(sel,'#6cfaff');tile(check,'#ff5555')
  for(const m of moves){
   const {x,z}=sq(m.to),col=m.color==='w'?'#9df6ff':'#ffb978'
   c.strokeStyle=col;c.fillStyle=col;c.lineWidth=.05;c.beginPath();c.arc(x,z,m.captured?.44:.12,0,7);m.captured?c.stroke():c.fill()
   if(m.captured)tile(m.to,col)
  }
  for(const p of pieces){
   if(!p.obj.visible)continue
   const {x,z}=p.obj.position,r=.57*p.obj.scale.x;if(r<.01)continue
   const grad=c.createRadialGradient(x,z,0,x,z,r);grad.addColorStop(0,'#000317eb');grad.addColorStop(.44,'#031023a8');grad.addColorStop(1,'#04122700')
   c.fillStyle=grad;c.fillRect(x-r,z-r,r*2,r*2)
  }
  if(grab.target){
   const {x,z}=sq(grab.target)
   c.strokeStyle='#fff4a8';c.lineWidth=.065;c.strokeRect(x-.454,z-.454,.908,.908)
  }
  c.restore();surface.paint()
 }
 function render(){
  if(gl)renderer.render(scene,cam)
  else{fixed.updateMatrixWorld(true);renderer.render(moving,cam,fixed,key)}
 }
 function doze(a,t){
  const p=a.obj.position
  const [x,y]=pos(p.x,p.z,1.08*a.scale)
  const size=Math.max(11,Math.min(21,unit*.21))
  out.save()
  out.textAlign='center';out.fillStyle=a.color==='w'?'#ffde99':'#96fff9'
  out.shadowColor='#081128';out.shadowBlur=3
  for(let i=0;i<2;i++){
   const u=(t*2+i*.5)%1
   out.globalAlpha=Math.sin(Math.PI*t)*Math.sin(Math.PI*u)
   out.font='bold '+size*(.78+.3*u)+'px Manrope,sans-serif'
   out.fillText('Z',x+size*(.65+.65*u),y-size*(.35+1.5*u))
  }
  out.restore()
 }
 function pulse(p,t,col){
  if(t<0||t>=1)return
  let [x,y]=project(sq(p).setY(.42)),r=unit*(.24+t*.48)
  out.save();out.globalCompositeOperation='lighter';out.globalAlpha=(1-t)**2
  let g=out.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'white');g.addColorStop(.29,col);g.addColorStop(1,col+'00')
  out.fillStyle=g;out.fillRect(x-r,y-r,2*r,2*r)
  out.strokeStyle=col;out.lineWidth=1.6;out.beginPath();out.arc(x,y,r,0,7);out.stroke();out.restore()
 }
 function home(turn=reverse){wide=false;$('wide').setAttribute('aria-pressed','false');reverse=turn;yaw=turn?Math.PI:0;pitch=tilt;zoom=1;pan.set(0,0,0);dirty()}

 const fingers=new Map(),dist=()=>{let [a,b]=fingers.values();return a.distanceTo(b)}
 const grab=grabControl({field,cam,screen:camera,moving,fx,api,dirty:()=>dirty()})
 let drag=false,start,threshold=4
 function interrupt(force=false){grab.reset();if(!force&&window.lcMovie)return;fingers.clear();drag=false}
 window.addEventListener('blur',interrupt)
 function resume(){
  if(document.hidden)return
  prev='';key++;surface.restore();dirty()
 }
 document.addEventListener('visibilitychange',()=>{interrupt(true);resume()})
 window.addEventListener('pageshow',resume)
 canvas.addEventListener('webglcontextrestored',resume)
 $('cosmos').addEventListener('webglcontextrestored',resume)
 document.addEventListener('pointerdown',e=>{if(e.target!==field)interrupt(true)},true)
 window.addEventListener('keydown',e=>{if(e.key==='Escape')interrupt(true)})
 function get(e){const rect=field.getBoundingClientRect();return new T.Vector2(e.clientX-rect.x,e.clientY-rect.y)}
 field.onpointerdown=e=>{
  if(e.target!==field)return
  field.setPointerCapture(e.pointerId);start=get(e);fingers.set(e.pointerId,start);drag=fingers.size>1
  threshold=e.pointerType==='touch'?7:4
  if(drag||e.button!==0||e.shiftKey)grab.reset()
  else grab.start(start,e.pointerType==='touch')
 }
 function zoomBy(n){zoom=Math.min(3.35,Math.max(.653,zoom*n));dirty()}
 field.onwheel=e=>{e.preventDefault();if(!grab.lifted)zoomBy(Math.exp(-e.deltaY*.001))};field.oncontextmenu=e=>e.preventDefault()
 field.onpointermove=e=>{
  const last=fingers.get(e.pointerId);if(!last)return
  let p=get(e),d=p.clone().sub(last),pinch=fingers.size===2,before=pinch?dist():0
  if(!drag&&start.distanceTo(p)<threshold)return
  drag=true;fingers.set(e.pointerId,p)
  if(!pinch&&grab.move(p))return
  grab.reset()
  if(pinch||e.shiftKey||e.buttons===2){
   if(pinch&&before)zoomBy(dist()/before)
   d.multiplyScalar((pinch?.5:1)/unit);d.y/=Math.sin(pitch)
   pan.x-=Math.cos(yaw)*d.x+Math.sin(yaw)*d.y;pan.z-=Math.cos(yaw)*d.y-Math.sin(yaw)*d.x;pan.clampLength(0,4)
  }else{yaw-=d.x*.009;pitch=Math.max(Math.PI/2-1.28,Math.min(Math.PI/2-1e-5,pitch+d.y*.007))}
  dirty()
 }
 field.onpointercancel=field.onlostpointercapture=e=>{
  if(fingers.delete(e.pointerId)){grab.reset();drag=true}
 }
 field.onpointerup=e=>{
  if(!fingers.has(e.pointerId))return
  const p=get(e)
  if(fingers.size===1&&(grab.lifted||start.distanceTo(p)>=threshold))grab.move(p)
  fingers.delete(e.pointerId);grab.end()
 }
 return {interrupt,setTide(on){tide=on},space:()=>!tide&&universe?.paint(),fx,gl,home,aim,floor,pulse,doze,render,fixed,moving,decor,resize,
  reset(turn,top){home(turn);if(top)pitch=Math.PI/2-1e-5},
  refresh(){key++},start(fn){dirty=fn;resize();new ResizeObserver(resize).observe(field)}}
}
