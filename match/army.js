import * as T from 'three'
import {GLTFLoader} from 'loader'
import {roles,path} from '../ensemble/catalog.js'
export const role={k:'king',q:'queen',r:'rook',b:'bishop',n:'knight',p:'pawn'}
export const V=T.Vector3, sq=p=>new V(p.charCodeAt(0)-100.5,0,4.5-Number(p[1]))
export const clamp=x=>Math.min(1,Math.max(0,x)), smooth=x=>clamp(x)**2*(3-2*clamp(x))
const library={}
export async function load(lite,progress){
 const queue=Object.keys(roles).flatMap(r=>[0,1].map(side=>[r,side]))
 async function fetchNext(){
  while(queue.length){
   const [r,side]=queue.shift(),root=path(r,side)
   const [g,meta,api]=await Promise.all([new GLTFLoader().loadAsync(root+(lite?'-lite':'')+'.glb?pose=26c'),r==='queen'?null:fetch(root+'.json').then(r=>r.json()),import('./'+roles[r][3]+'.js')])
   library[r+side]={g,meta,api}
   progress()
  }
 }
 await Promise.all([fetchNext(),fetchNext(),fetchNext()])
}
export function duplicate(g){
 const model=g.scene.clone(),byNode=new Map()
 function map(a,b){byNode.set(a,b);a.children.forEach((v,i)=>map(v,b.children[i]))}
 map(g.scene,model)
 const skins=new Map()
 for(const [a,b] of byNode){
  if(b.isMesh)b.material=a.material.clone()
  if(!a.isSkinnedMesh)continue
  if(!skins.has(a.skeleton)){
   const sk=a.skeleton.clone();sk.bones=a.skeleton.bones.map(b=>byNode.get(b));skins.set(a.skeleton,sk)
  }
  b.bind(skins.get(a.skeleton),a.bindMatrix)
 }
 return {scene:model,animations:g.animations,parser:g.parser}
}
export function soldier(type,color,fx){
 const r=role[type],side=+(color==='b'),{g:src,meta,api}=library[r+side],g=duplicate(src)
 const actor=api.create({role:r,side,g,meta,fx,gl:false,renderer:{visibleAt:()=>true}})
 const obj=new T.Group(),model=g.scene,scale=({p:.82,n:.89,b:.99,r:.89,q:1.09,k:1.15})[type]
 obj.add(model)
 const home=side?0:Math.PI,local=new T.OrthographicCamera()
 let current=-1,clip
 // Local sampling keeps baked attack paths independent of world position and yaw.
 function play(i,force=false){
  if(current!==i||force){
   model.parent=null
   try{clip=actor.choose(i);current=i}finally{model.parent=obj}
  }
  return clip
 }
 function pose(u,view){
  model.parent=null
  try{
   if(view){
    obj.updateMatrix()
    local.copy(view.cam);local.matrixWorldInverse.multiplyMatrices(view.cam.matrixWorldInverse,obj.matrix)
    local.top/=scale;local.bottom/=scale;local.left/=scale;local.right/=scale
   }
   actor.frame(u*clip.end,view?{local,W:view.W,H:view.H}:null)
  }finally{model.parent=obj}
 }
 function stand(p){
  obj.visible=true;obj.position.copy(sq(p));obj.rotation.set(0,home,0);obj.scale.setScalar(scale)
  play(0);pose(.18)
 }
 return {obj,scale,home,stand,type,color,play,pose,key:x=>actor.keys.indexOf(x),name:i=>actor.names[i]}
}
