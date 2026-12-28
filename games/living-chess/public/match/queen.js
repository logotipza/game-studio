import * as T from 'three'
import {makeup as fleetFace,setBoard} from '../ensemble/orbit.js'
import * as fleet from '../ensemble/effects.js'
import * as hive from '../ensemble/hive.js'
export function create({side:swarm,g:gltf,renderer,fx,lite}){
const V=T.Vector3, ctx=fx.getContext('2d')
const {paint,tint}=swarm?hive:fleet,makeup=swarm?hive.makeup:fleetFace
const short=swarm?hive.names:['Метеор','Серп','Пульсар','Затмение','Сверхновая'],titles=swarm?hive.titles:['Падение метеора','Орбитальный серп','Луч пульсара','Клещи затмения','Сверхновая']
const icons=swarm?hive.icons:['M8 16 21 3M5 11 12 4M13 18 20 11M5 14a4 4 0 1 0 5 5M3 22h18','M21 5C13 6 6 10 3 19C9 12 15 15 21 5ZM8 20Q16 18 20 12','M2 12h20M2 6l8 3h7M2 18l8-3h7M15 5l3 4 4-4M15 19l3-4 4 4','M8 3a10 10 0 0 0 0 18M16 3a10 10 0 0 1 0 18M5 12l5-2 2-6 2 6 5 2-5 2-2 6-2-6Z','M12 1l2 8 8 3-8 2-2 9-2-9-8-2 8-3ZM4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3']
const scene=new T.Scene(),camera=new T.PerspectiveCamera(26,1,.02,55)
const model=gltf.scene,clips=gltf.parser.json.animations,keys=clips.map(x=>x.name)
const names=['На страже','Дозор','Сон','Готовность','Отбой','Недовольство','Ход','Рывок','Уклон',...titles,'Блок','Защита','Смех','Салют','Приветствие','Поклон']
let W,H,mix,actions,histories=[],bases,frame=0,angle,tilt,zoom,anim,hit,end,main,mono,id,mode='arena',index
const exp=new T.Vector4(),q=new T.Quaternion(),spot=new T.PointLight(0xffbf89,0,2.4,1.5)
scene.add(model)
mix=new T.AnimationMixer(model);bases={};mono=[]
 model.traverse(o=>{
  if(o.isBone)bases[o.name]=o
  if(o.isMesh){o.frustumCulled=false;if(o.morphTargetInfluences)mono.push(o)
   if(o.geometry.attributes.position.count>5000){main=o;makeup(o,exp)}
  }
 })
 actions=gltf.animations.map(a=>mix.clipAction(a))

function choose(i){
 mix.stopAllAction();index=i;id=i-9;anim=actions[i]
 anim.reset().setLoop(T.LoopOnce,1).play();anim.clampWhenFinished=true
 end=Math.round(anim.getClip().duration*30)
 hit=clips[i].extras?.impact??Math.round(end*.5)
 if(id>=0&&id<5){
  spot.color.set(tint[id])
  if(!histories[id])histories[id]=Array.from({length:end+1},(_,j)=>sample(j))
 }
 return {end,hit}
}
function sample(f){
 anim.time=Math.min(anim.getClip().duration-.000001,f/30);mix.update(0)
 const a=main.morphTargetInfluences
 if(swarm){
  const lids=clips[index].extras?.lids
  if(!lids)exp.set(index===2?1:0,0,0,0)
  else {
  let t=Math.min(lids.length-1,Math.max(0,f)),i=Math.floor(t),u=t-i
  for(let k=0;k<4;k++)exp.setComponent(k,(lids[i][k]*(1-u)+lids[Math.ceil(t)][k]*u)*.001)
  }
 }else exp.set(index===2?1:a[1],a[2],a[3],a[4])
 if([6,7,8].includes(index))bases.root.position.x=bases.root.position.z=0
 model.updateMatrixWorld(true)
 const point=(bone,x=0,y=0,z=0)=>new V(x,y,z).applyMatrix4(bases[bone].matrixWorld)
 if(swarm)return {R:point('Digit1R',-.046,0,0),L:point('Digit1L',.046,0,0),head:point('Head',0,.073,.064),chest:point('Core',0,0,.049),root:point('root')}
 return {R:point('HandR',-.062,-.01,0),L:point('HandL',.062,-.01,0),D:point('DroneR'),E:point('DroneL'),head:point('Head',0,.067,.055),chest:point('Bust',0,.09,0),root:point('root')}
}

 return {names,keys,choose,frame(f,d){
   anim.paused=false
   const b=sample(Math.min(f,end))
   if(!d||id<0||id>=5)return
   const cam=d.local
   cam.fov=26
   cam.position.copy(b.chest).add(new V(0,0,(cam.top-cam.bottom)*.5/Math.tan(13*Math.PI/180)))
   paint(ctx,cam,d.W,d.H,id,f,hit,b,histories[id],true)
 }}
}
