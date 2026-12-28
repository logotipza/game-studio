import {registerHooks} from 'node:module'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {roles,path,cameras} from '../public/ensemble/catalog.js'
registerHooks({resolve(n,ctx,next){if(n==='loader')return {url:new URL('../public/lib/loaders/GLTFLoader.js',import.meta.url).href,shortCircuit:true};if(n==='three')return {url:new URL('../public/lib/three.module.min.js',import.meta.url).href,shortCircuit:true};return next(n,ctx)}})
globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({width:1,height:1})
const {GLTFLoader}=await import('../public/lib/loaders/GLTFLoader.js')
let renders=0,clips=0,frames=0
const ctx=new Proxy({},{get:(o,k)=>o[k]??((...args)=>{for(const n of args)if(typeof n==='number')assert(Number.isFinite(n),k);return ctx})})
const fx={getContext:()=>ctx}
globalThis.document={createElement:()=>({...fx})}
const renderer={render(s,c){renders++;s.updateMatrixWorld(true);assert(c.matrixWorld.elements.every(Number.isFinite));assert(c.projectionMatrix.elements.every(Number.isFinite));s.traverse(o=>{if(o.isBone)assert(o.matrixWorld.elements.every(Number.isFinite),o.name)})},visibleAt:()=>true}
const json=p=>fs.existsSync(p)?JSON.parse(fs.readFileSync(p)):null
process.chdir(new URL('../public/',import.meta.url).pathname)
const {soldier,load,role}=await import('../public/match/army.js?rev=6')
const T=await import('three')
globalThis.ProgressEvent=class{}
const {fetch:real}=globalThis
globalThis.Request=class{constructor(path){this.path=path}}
globalThis.fetch=async p=>String(p.path||p).startsWith('blob:')?real(p.path||p):new Response(fs.readFileSync((p.path||p).split("?")[0]))
const {script}=await import('./demo.mjs'),army=await import('../public/match/army.js?rev=6')
const code=fs.readFileSync('game.js','utf8'), rules=code.slice(code.indexOf('function h1(s){'),code.indexOf('var O1,le='));
const Chess=Function(rules+';return ns')()
const source=fs.readFileSync('match/adapter.js','utf8');
const {waiting}=await import('../public/match/idle.js')
let pieces,pick=null
const connect=Function('board','army','waiting','const {load,soldier,sq,clamp,smooth}=army;return '+source.slice(source.indexOf('async function connect')))((_,a)=>{pieces=a.pieces();return field},army,waiting)
globalThis.window={pref:{playing:false},chessProfile:{lite:true},lcText:s=>s};globalThis.innerWidth=1024; document.getElementById=()=>({});let game,history
const cam=new T.PerspectiveCamera(24,1,.08,100);cam.position.set(0,14,12);cam.lookAt(0,0,0);cam.updateMatrixWorld()
cam.left=-5;cam.right=5;cam.top=5;cam.bottom=-5
const field={gl:true,fx,fixed:new T.Group(),moving:new T.Group(),start(){},interrupt(){},space(){},refresh(){},floor(){},pulse(){},aim:()=>({cam,W:640,H:640}),render(){renderer.render(field.moving,cam)}}
for(const lite of[true,false]) {
 window.chessProfile.lite=lite
 const createBridge=()=>connect({game:()=>game,history:()=>history,targets:()=>[],selected:()=>pick,sound:()=>{}},()=>{})

 // Sample the real GLBs rather than testing only a list of clip names.
 const bones=a=>{
   let v=[]
   a.obj.traverse(n=>{if(n.isBone)v.push(...n.position,...n.quaternion,...n.scale)})
   assert(v.length>0&&v.every(Number.isFinite))
   return v
 }
 const changed=(a,v)=>bones(a).some((n,i)=>Math.abs(n-v[i])>1e-4)
 for(const gpu of (lite?[true,false]:[true])){
  field.gl=gpu;const bridge=await createBridge()
  game=new Chess();history=[];window.pref.playing=true;bridge.stand()
  let actions=new Set(),moved=new Set(),sleepFrames=0,poseCount=0
  field.doze=()=>sleepFrames++
  const actors=[...pieces.values()],before=actors.map(bones)
  for(const a of actors){
   let pending=false;const play=a.play,pose=a.pose
   a.play=(i,...rest)=>{assert(i>=0);pending=i===0;actions.add(a.name(i));return play(i,...rest)}
   a.pose=(u,...rest)=>{pending=false;poseCount++;assert(u>=0&&u<=1);return pose(u,...rest)}
   a.hasResetPose=()=>pending
  }
  for(let f=0;f<(gpu?360:1320);f++){
   bridge.draw(1/12)
   assert(!actors.some(a=>a.hasResetPose()))
   if(f%8===0)actors.forEach((a,i)=>{if(changed(a,before[i]))moved.add(a.color+a.type)})
  }
  assert(actions.has('Дозор')&&sleepFrames>0)
  assert.equal(moved.size,12)
  pick='e2';bridge.draw(.1);pick='d2';bridge.draw(.1);pick=null;bridge.draw(.1)
  for(const what of ['К бою','Недовольство','Отбой'])assert(actions.has(what),what)
  window.lcMovie={pause:true};let saved=poseCount;bridge.draw(.2);assert.equal(poseCount,saved)
  window.lcMovie=null;window.pref.playing=false;bridge.draw(.2);saved=poseCount
  bridge.draw(.3);assert.equal(poseCount,saved);window.pref.playing=true
  let unchanged=pieces.get('a2')
  for(let lan of ['e4','d5','exd5','Qxd5']){
   let m=game.move(lan);history.push(m);let tick=bridge.move(m)
   for(let j=0;j<110;j++){let done=tick(.07);bridge.draw(.07);if(done)break}
   assert.equal(pieces.get('a2'),unchanged)
   assert.equal(pieces.size,game.board().flat().filter(Boolean).length)
   for(let j=0;j<10;j++)bridge.draw(.1)
  }
  game=new Chess();history=[];bridge.stand()
  for(let lan of ['e4','d6','Bb5+']){
   let m=game.move(lan);history.push(m);let tick=bridge.move(m)
   while(!tick(.1))bridge.draw(.1)
  }
  assert(actions.has('Потрясение'))
  sleepFrames=0;for(let i=0;i<100;i++)bridge.draw(.1)
  assert.equal(sleepFrames,0)
  console.log('PASS idle',lite?'Lite':'HD',gpu?'WebGL logic':'CPU logic',moved.size,'side/role pairs',poseCount,'poses')
 }
 field.gl=true;window.pref.playing=false;const bridge=await createBridge()
 for(let [fen,moves] of [[undefined,script],['r3k2r/8/8/8/8/8/8/R3K2R b KQkq - 0 1',['O-O-O']],['7k/P7/8/8/8/8/8/7K w - - 0 1',['a8=Q']],[undefined,['e4','a5','e5','d5','exd6']]]){
 game=new Chess(fen);history=[];bridge.stand()
 for(let lan of moves){let m=game.move(lan);history.push(m);let tick=bridge.move(m);for(let z=0;z<150;z++){let done=tick(.07);bridge.draw(.07);if(done)break;}assert.equal(field.fixed.children.length,game.board().flat().filter(Boolean).length)}
 if(moves===script){
   assert(game.isCheckmate())
   const last=Array.from(pieces.values(),bones)
   window.pref.playing=true
   for(let j=0;j<20;j++)bridge.draw(.1)
   assert.deepEqual(Array.from(pieces.values(),bones),last)
   window.pref.playing=false
 }
 }
 console.log(lite,'PASS moves, mate, castle, promotion, en passant',renders)
}
