import * as T from 'three'
import {sq} from './army.js?rev=64'

// Match the gesture thresholds, projected pick and snap of the main game.
export function grabControl({field,cam,screen,moving,fx,api,dirty}){
 const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),0),ghosts=new Map()
 let hold=null
 function point(p){
  ray.setFromCamera({x:p.x*2/screen.W-1,y:1-p.y*2/screen.H},cam)
  return ray.ray.intersectPlane(plane,new T.Vector3())
 }
 function square(q){
  return q&&Math.max(Math.abs(q.x),Math.abs(q.z))<4?'abcdefgh'[Math.floor(q.x+4)]+(8-Math.floor(q.z+4)):''
 }
 function hit(candidates){
  let min=Infinity,at=''
  for(const [key,a] of api.pieces()){
   if(!candidates(key,a)||ray.ray.distanceSqToPoint(sq(key).setY(.47))>1.3)continue
   a.obj.updateMatrixWorld(true)
   a.obj.traverseVisible(o=>{if(o.isSkinnedMesh){o.boundingSphere=null;o.skeleton.update()}})
   const closest=ray.intersectObject(a.obj,true).find(h=>h.object.visible)
   if(closest&&closest.distance<min){min=closest.distance;at=key}
  }
  return at
 }
 function start(p,touch){
  reset()
  if(!api.can())return
  const cell=square(point(p)),valid=new Set(api.targets().map(m=>m.to))
  const from=valid.has(cell)?cell:hit((k,a)=>api.own(a)||valid.has(k))||cell
  hold={from,touch,moves:api.moves(from),to:'',preview:null}
  if(hold.moves.length)field.style.cursor='grabbing'
 }
 function preview(h){
  const a=api.pieces().get(h.from),soldier=api.factory()
  const key=window.pref.set+a.type+a.color
  let actor=ghosts.get(key)
  if(!actor){
   actor=soldier(a.type,a.color,fx)
   actor.obj.traverse(o=>{
    if(!o.isMesh)return
    o.renderOrder=5
    for(const m of [].concat(o.material)){
     m.transparent=true;m.opacity*=.66;m.depthWrite=false
     m.emissive?.lerp(new T.Color(a.color==='w'?0x74e4ff:0xffae6c),.25)
    }
   })
   ghosts.set(key,actor)
  }
  actor.stand(h.from)
  moving.add(actor.obj);moving.userData.ghost=true
  h.preview=actor.obj;api.select(h.from,h.moves)
 }
 function move(p){
  if(!hold?.moves.length||!api.can())return false
  if(!hold.preview)preview(hold)
  const q=point(p),cell=square(q),moves=hold.moves
  const dest=moves.some(m=>m.to===cell)?cell:cell&&!api.pieces().has(cell)?hit(k=>moves.some(m=>m.to===k&&m.captured)):''
  const obj=hold.preview
  obj.visible=!!q&&Math.max(Math.abs(q.x),Math.abs(q.z))<5.2
  if(obj.visible){
   obj.position.copy(q)
   if(dest)obj.position.lerp(sq(dest),.48)
   obj.position.y=hold.touch?.52:.25
  }
  if(dest!==hold.to||!hold.hinted){
   hold.to=dest;hold.hinted=true;api.hint(dest,moves.find(m=>m.to===dest)?.captured)
  }
  dirty();return true
 }
 function clear(){
  const h=hold;hold=null;field.style.cursor=''
  if(h?.preview){moving.remove(h.preview);moving.userData.ghost=false;dirty()}
  return h
 }
 function reset(){if(clear()?.preview)api.select(null,[])}
 function end(){
  const h=clear()
  if(!h||!api.can())return
  if(!h.preview)api.tap(h.from)
  else if(h.to)api.tap(h.to)
  else api.select(null,[])
 }
 return {start,move,end,reset,get target(){return hold?.to},get lifted(){return !!hold?.preview}}
}
