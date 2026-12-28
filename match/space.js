import {heading,vessel,place} from './formation.js'
import {flagship} from './ships.js?rev=3'
import * as T from 'three'
import {GLTFLoader} from 'loader'
import {software} from '../royal/soft.js'
const V=T.Vector3,pi=Math.PI
export function cosmos($,gpu){
 const stage=$('cosmos'),sky=$('nebula'),trails=$('streak'),c=trails.getContext('2d')
 const scene=new T.Scene(),gl=gpu&&stage.getContext('webgl2',{alpha:true,antialias:true})
 const r=gl?new T.WebGLRenderer({canvas:stage,context:gl,alpha:true,antialias:true}):null
 const ctx=!gl?stage.getContext('2d'):null
 scene.add(new T.HemisphereLight(0xfffaff,0x927eff,2.1))
 for(const [x,y,z,tone,power] of [[-2,3,2,0xffe6c6,2.65],[1,1,-2,0x92eaff,3.8],[3,-.3,1,0x9c7fff,1.3]]){
  const light=new T.DirectionalLight(tone,power);light.position.set(x,y,z);scene.add(light)
 }
 let wide=false,W,H,cam,unit,yaw,pitch,loaded=false,on=true,old=0,painted='',views=[],objects=[]
 const loader=new GLTFLoader()
 const lite=!gl||window.chessProfile.lite||innerWidth<800||navigator.deviceMemory<=4
 const ready=Promise.all(['crag','crown','hive'].map(async k=>{
  if(k==='crown'||k==='hive'){
   return flagship(k,lite)
  }
  const model=(await loader.loadAsync('match/'+k+'.glb')).scene
  model.traverse(o=>{if(o.isMesh){o.material.side=T.DoubleSide;o.material.color.setScalar(1.35)}})
  const root=new T.Group();root.add(model)
  if(k==='crag')root.position.y=-3
  return root
 })).then(([rock,crown,hive])=>{
  scene.add(rock)
  for(const s of [-1,1]){
   const o=vessel(s>0?crown:hive,s,0)
   scene.add(o.ship);objects.push(o)
  }
  if(!gl){
   for(const [model,span,size] of [[rock,14,880],[crown,1.8,490],[hive,1.8,490]]){
    const target=document.createElement('canvas'),sw=software(T,target)
    sw.setSize(size/1.35,size/1.35)
    views.push({model,span,target,sw})
   }
  }
  loaded=true;paint(true)
 })
 function size(w,h){
  W=w;H=h;const d=Math.min(devicePixelRatio,+$("quality").value,1.6)
  if(gl){r.setPixelRatio(d);r.setSize(W,H,false)}
  for(const el of gl?[trails]:[trails,stage]){
   el.width=Math.round(W*d);el.height=Math.round(H*d);el.getContext('2d').setTransform(d,0,0,d,0,0)
  }
 }
 function update(camera,scale,az,el,enabled,changed,isWide){
  wide=isWide
  cam=camera;unit=scale;yaw=az;pitch=el;on=enabled
  stage.hidden=sky.hidden=trails.hidden=!on
  if(!on)return
  if(changed){
   const h=Math.max(H*1.25,W*.69),w=h*2
   sky.style.backgroundSize=w+'px '+h+'px'
   sky.style.backgroundPosition=((W-w)*.5+w*((yaw-1.42)%(2*pi))/(2*pi))+'px '+((H-h)*(.33+.52*pitch/1.57))+'px'
   paint(true)
  }
 }
 function loc(q){
  const v=q.clone().project(cam);return [(1+v.x)*W/2,(1-v.y)*H/2]
 }
 function paint(force=false){
  if(!on||!loaded||!cam||document.hidden)return
  const now=performance.now()/1000
  if(!force&&now-old<1/26)return
  old=now
  const orbit=wide?yaw-pi/2:0
  for(const o of objects)place(o,now,wide,cam,yaw)
  if(gl)r.render(scene,cam)
  else{
   // Cache the stationary cliff in the actual board perspective. Both
   // flagships scale individually with camera depth.
   const cliff=views[0],token=[yaw,pitch,wide].join()
   const stamp=cam.matrixWorld.elements.join()+','+cam.projectionMatrix.elements.join()+','+W+','+H
   if(cliff.stamp!==stamp){
    if(cliff.width!==W||cliff.height!==H){
     cliff.sw.setSize(W,H);cliff.width=W;cliff.height=H
    }
    cliff.sw.render(cliff.model,cam);cliff.stamp=stamp
   }
   if(token!==painted){
    for(let j=1;j<views.length;j++){
     const {model,span,sw}=views[j]
     const ortho=new T.OrthographicCamera(-span/2,span/2,span/2,-span/2,.01,55)
     ortho.quaternion.copy(cam.quaternion);ortho.position.set(0,0,20).applyQuaternion(cam.quaternion).add(model.position)
     ortho.updateMatrixWorld();model.rotation.set(0,heading(j%2?1:-1,wide,orbit),0)
     sw.render(model,ortho)
    }
    painted=token
   }
   ctx.clearRect(0,0,W,H)
   function draw(j,p,factor){
    if(j===0){
     ctx.filter='brightness(1.16)';ctx.drawImage(cliff.target,0,0,W,H);ctx.filter='none'
     return
    }
    const depth=-p.clone().applyMatrix4(cam.matrixWorldInverse).z
    if(depth<factor*.6)return
    const {target,span}=views[j],d=span*H*cam.projectionMatrix.elements[5]*factor/(2*depth),[x,y]=loc(p)
    ctx.drawImage(target,x-d/2,y-d/2,d,d)
   }
   const order=objects.map(o=>({pos:o.ship.position,j:(o.s>0?1:2),scale:o.ship.scale.x}))
   order.push({pos:views[0].model.position,j:0,scale:1})
   order.sort((a,b)=>a.pos.dot(cam.position)-b.pos.dot(cam.position))
   for(const o of order)draw(o.j,o.pos,o.scale)
  }
  c.clearRect(0,0,W,H)
  for(let n=0;n<3;n++){
   const period=[7.2,11.3,15.4][n],loop=Math.floor((now+n*3)/period),q=((now+n*3)%period)/1.14
   if(q>=1)continue
   const x0=W*(.25+.73*(.5+.5*Math.sin(loop*139+n*11))),y0=H*(.07+.45*(.5+.5*Math.sin(loop*54+2*n)))
   const x=x0-q*W*.34,y=y0+q*H*.32,dx=W*.127,dy=-H*.119
   const g=c.createLinearGradient(x,y,x+dx,y+dy)
   g.addColorStop(0,'#fff');g.addColorStop(.15,'#99eeff');g.addColorStop(1,'#add9ff00')
   c.save();c.globalAlpha=Math.sin(pi*q);c.shadowBlur=8;c.shadowColor='#88caff';c.strokeStyle=g;c.lineWidth=1.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+dx,y+dy);c.stroke()
   c.fillStyle='#fff';c.beginPath();c.arc(x,y,1.65,0,pi*2);c.fill();c.restore()
  }
 }
 return {ready,size,update,paint:()=>paint()}
}
