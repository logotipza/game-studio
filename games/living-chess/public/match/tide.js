import * as T from 'three'
import {GLTFLoader} from 'loader'
import {role,duplicate,sq,clamp,smooth} from './army.js?rev=64'

// The board uses indices for moves, capture variants, the victim and mate.
// The order of animations in the exported GLB is independent of this list.
const events='guard watch doze ready grumble dismiss march dash side slash cleave sweep thrust frost pommel bash plunge brace block shock doubt exhale bluff salute mate laugh hello honor short long sweat thanks heart pieces cheer rise jump'.split(' ')
const english={
 wpawn:['Crescent','Ice Drop','Surf Edge','Needle','Pearl'],
 bpawn:['Slanted Fang','Fish Spear','Trip','Lure','Deep Spark'],
 wrook:['List','Bell','Train','Breaker','Beacon'],
 brook:['Broadside','Collapse','Propeller','Ram','Double Shot'],
 wknight:['Turning Tide','Dive','Fan','White Arrow','Comet'],
 bknight:['Hook','High Bite','Foam','Leap','Hunter'],
 wbishop:['Sickle','Pillar','Ripples','Ray','Eclipse'],
 bbishop:['Rift','Depth Gauge','Trawl','Harpoon','Black Light'],
 wqueen:['Silk Thread','Waterfall','Veil','Tide','Full Moon'],
 bqueen:['Claw','Whirlpool','Dragnet','Shadow Bite','False Beacon'],
 wking:['Sceptre','Pole','Horizon','Axis','Lunar Tide','Seal','Mantle','Ebb'],
 bking:['Fractured Light','Anchor','Dark Tail','Prong','Abyssal Sun','Brand','Carapace','Leviathan']
}
let library
export async function load(lite,progress=()=>{}){
 const queue=Object.keys(english),models={}
 const names=await fetch('tide/names.json').then(r=>r.json())
 async function next(){
  const loader=new GLTFLoader()
  while(queue.length){
   const id=queue.shift()
   const g=await loader.loadAsync('tide/'+id+(lite?'-lite':'')+'.glb')
   const clips=new Map(g.animations.map(clip=>[clip.name,clip]))
   const keys=events.map(key=>key==='thrust'&&id.endsWith('rook')?'ram':key)
   if(!g.scene.getObjectByName('Tip')||names[id]?.length!==english[id].length)
    throw Error('Missing attack data for '+id)
   for(const key of keys.slice(9,9+names[id].length)){
    if(!clips.has(key))throw Error('Missing '+id+' / '+key)
   }
   models[id]={g,keys,clips,titles:names[id]}
   progress()
  }
 }
 await Promise.all([next(),next(),next()])
 library=models
}

export function soldier(type,color,fx){
 const id=color+role[type],{g,keys,clips,titles}=library[id]
 const obj=new T.Group(),model=duplicate(g).scene,home=color==='w'?Math.PI:0
 const tip=model.getObjectByName('Tip'),mixer=new T.AnimationMixer(model)
 obj.add(model)
 let current=-1,action,clip
 function play(i){
  if(current===i)return clip
  const motion=clips.get(keys[i])
  if(!motion)throw Error('Missing motion '+id+' / '+keys[i])
  action?.stop()
  action=mixer.clipAction(motion).reset().setLoop(T.LoopOnce,1).play()
  action.paused=action.clampWhenFinished=true
  current=i
  const end=motion.duration*30
  clip={end,hit:end*.6}
  return clip
 }
 function pose(u,view,target){
  // Absolute sampling keeps paused, reversed and skipped frames identical.
  u=clamp(u)
  action.time=action.getClip().duration*u
  mixer.update(0)
  if(view&&target&&current>=9&&current<9+titles.length){
   spray(fx.getContext('2d'),view,tip,target,type,color,current-9,u)
  }
 }
 function stand(square){
  obj.visible=true;obj.position.copy(sq(square));obj.rotation.set(0,home,0);obj.scale.setScalar(1)
  play(0);pose(.18)
 }
 function name(i){
  return (document.documentElement?.lang==='en'?english[id]:titles)[i-9]??keys[i]
 }
 return {obj,scale:1,home,stand,type,color,play,pose,key:x=>keys.indexOf(x),name}
}

const tau=Math.PI*2
// A luminous wake tracks the bone at its source, then breaks at contact.
// Every point depends only on the current pose and time, including the spray.
function spray(c,{cam,W,H},tip,target,type,color,attack,u){
 if(u<=.12||u>=.93)return
 const moon=color==='w',glow=moon?'#39dfff':'#ff9220',pearl=moon?'#ccfcff':'#fff2a1'
 const at=tip.getWorldPosition(new T.Vector3()).project(cam)
 const dst=target.clone().setY(attack===2?.18:.52)
 const depth=-dst.clone().applyMatrix4(cam.matrixWorldInverse).z
 if(depth<=0)return
 const unit=H*.5*cam.projectionMatrix.elements[5]/depth
 dst.project(cam)
 const x=(at.x+1)*W*.5,y=(1-at.y)*H*.5
 const tx=(dst.x+1)*W*.5,ty=(1-dst.y)*H*.5
 const side=tx>x?1:-1
 const power=smooth((u-.12)/.20)*(1-smooth((u-.6)/.33))
 const t=smooth((u-.29)/.31),burst=clamp((u-.6)/.33)
 const count={p:1,n:2,r:2,b:3,q:3,k:4}[type]
 const width=Math.max(1,unit*.008)
 c.save()
 c.globalCompositeOperation='lighter'
 c.lineCap='round';c.lineJoin='round'
 function orb(a,b,size,opacity){
  const g=c.createRadialGradient(a,b,0,a,b,size)
  g.addColorStop(0,'#ffffff');g.addColorStop(.24,pearl);g.addColorStop(.46,glow+'94');g.addColorStop(1,glow+'00')
  c.fillStyle=g;c.globalAlpha=opacity*power
  c.fillRect(a-size,b-size,size*2,size*2)
 }
 function stroke(ink,w,opacity){
  c.lineWidth=width*w;c.strokeStyle=ink;c.globalAlpha=opacity*power;c.stroke()
 }
 function ring(a,b,size,tilt,opacity){
  c.beginPath();c.ellipse(a,b,size,size*tilt,0,0,tau);stroke(glow,2.4,.25*opacity);stroke(pearl,.72,opacity)
 }
 function trail(v,lane){
  // Vertical chops, low sweeps and the royal finishers follow different arcs.
  const wave=Math.sin(v*Math.PI),coil=Math.sin(v*tau+(moon?0:Math.PI))
  let dx=0,dy=0
  switch(attack){
   case 0:dx=.2;dy=moon?-.26:.24;break
   case 1:dx=.19;dy=-.52;break
   case 2:dx=-.14;dy=.33;break
   case 3:dy=moon?.025:-.025;break
   case 4:dx=.11*coil;dy=-.28;break
   case 5:dx=.22*coil;dy=.21*Math.cos(v*tau);break
   case 6:dx=-.23;dy=.19*coil;break
   case 7:dx=.39*coil;dy=-.62;break
  }
  const spread=lane*.07
  if(type==='q')dy+=spread*Math.cos(v*tau*2)
  if(type==='b')dx+=spread*Math.sin(v*tau*2)
  if(type==='n')dy-=.14*v
  if(type==='r')dx+=spread*1.6
  return [x+(tx-x)*v+side*unit*wave*(dx+spread),y+(ty-y)*v+unit*wave*(dy+spread)]
 }
 orb(x,y,unit*(.08+.05*Math.sin(t*Math.PI)),.85)
 if(t>0&&burst<.55){
  const start=Math.max(0,t-(attack===3?1:.64)+burst*1.25)
  for(let i=0;i<count;i++){
   const lane=i-(count-1)*.5
   c.beginPath()
   for(let j=0;j<=24;j++)c.lineTo(...trail(start+(t-start)*j/24,lane))
   stroke(glow,6,.16);stroke(glow,2,.56);stroke(pearl,.74,.92)
  }
  const [a,b]=trail(t,0)
  orb(a,b,unit*(attack===4?.17:.09),1)
  if(attack===4||type==='b')ring(a,b,unit*.12,.91,.72)
 }
 if(u>=.6){
  const r=unit*(.04+burst*(.33+.038*count))
  orb(tx,ty,unit*.22,1-burst)
  ring(tx,ty,r,attack===2?.25:.84,.8)
  if(type==='r'||type==='k')ring(tx,ty,r*.72,.42,.64)
  for(let i=0;i<8+3*count;i++){
   const angle=i*2.4+attack*.6,d=r*(.54+.77*(i%5)/4)
   const a=tx+Math.cos(angle)*d,b=ty+Math.sin(angle)*d-(moon?.15:.06)*burst*unit
   if(moon)ring(a,b,width*(1.4+i%4),1,.86)
   else{
    c.beginPath();c.moveTo(a,b);c.lineTo(a+Math.cos(angle)*width*5,b+Math.sin(angle)*width*5)
    stroke(pearl,1.35,.93)
   }
  }
 }
 c.restore()
}
