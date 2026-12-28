// Run from games/living-chess with Node 24. Three, chess rules and the match
// adapter are the shipped modules. Only the display and image decoder are mocked.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {registerHooks} from 'node:module'
import {script} from './demo.mjs'

const root=new URL('../public/',import.meta.url)
const aliases={loader:'lib/loaders/GLTFLoader.js',three:'lib/three.module.min.js'}
registerHooks({resolve(name,context,next){
 if(Object.hasOwn(aliases,name))return {url:new URL(aliases[name],root).href,shortCircuit:true}
 const result=next(name,context)
 if(result.url.split('?')[0]===new URL('match/board.js',root).href)
  return {url:'data:text/javascript,export const board=(_,api)=>globalThis.testBoard(api)',shortCircuit:true}
 return result
}})
const T=await import('three')
const read=path=>fs.readFileSync(new URL(path,root))
const code=read('game.js').toString()
const Chess=Function(code.slice(code.indexOf('function h1(s){'),code.indexOf('var O1,le='))+';return ns')()
const nativeFetch=globalThis.fetch
const files=new Map()
globalThis.self=globalThis
globalThis.ProgressEvent=class{}
globalThis.Request=class{constructor(path){this.path=path}}
globalThis.fetch=async request=>{
 const path=String(request.path||request).split('?')[0]
 if(path.startsWith('blob:'))return nativeFetch(path)
 const data=read(path)
 if(path.endsWith('.glb')){
  assert(data.length<=3_000_000,path+' exceeds 3 MB')
  files.set(path.split('/').pop(),data.length)
 }
 return new Response(data)
}

// Preserve actual texture dimensions without requiring a GPU or a DOM.
globalThis.createImageBitmap=async blob=>{
 const b=Buffer.from(await blob.arrayBuffer())
 assert.equal(b.toString('ascii',8,12),'WEBP')
 switch(b.toString('ascii',12,16)){
  case 'VP8 ':return {width:b.readUInt16LE(26)&16383,height:b.readUInt16LE(28)&16383}
  case 'VP8L':return {width:1+(b.readUInt32LE(21)&16383),height:1+(b.readUInt32LE(21)>>14&16383)}
  case 'VP8X':return {width:1+b.readUIntLE(24,3),height:1+b.readUIntLE(27,3)}
  default:throw Error('Unknown WebP header')
 }
}
const fx={width:640,height:640,getContext:()=>context}
const context=new Proxy({canvas:fx},{get:(target,key)=>target[key]??((...args)=>{
 for(const arg of args)if(typeof arg==='number')assert(Number.isFinite(arg),key)
 return context
})})
globalThis.document={createElement:()=>({...fx}),getElementById:()=>({})}
globalThis.innerWidth=1024
globalThis.window={pref:{set:'tide',playing:true},chessProfile:{},lcText:s=>s}
const cam=new T.PerspectiveCamera(24,1,.08,100)
cam.position.set(0,14,12);cam.lookAt(0,0,0);cam.updateMatrixWorld()
cam.left=-5;cam.right=5;cam.bottom=-5;cam.top=5
const view={cam,W:640,H:640}
let pieces
globalThis.testBoard=api=>{
 pieces=api.pieces()
 return {
  gl:true,fx,fixed:new T.Group(),moving:new T.Group(),start(){},interrupt(){},space(){},
  refresh(){},floor(){},pulse(){},aim:()=>view,setTide(){},
  render(){
   this.moving.updateMatrixWorld(true)
   this.moving.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite),o.name))
  }
 }
}
const {connect}=await import('../public/match/adapter.js')
const {role,sq}=await import('../public/match/army.js?rev=64')
const budgets={p:[4000,6000],r:[1,8000],n:[8000,10000],b:[6000,8000],q:[7500,9000],k:[8000,9500]}
const inBudget=(type,n)=>n>=budgets[type][0]&&n<=budgets[type][1]
assert(inBudget('n',9414)&&!inBudget('n',14955)&&!inBudget('b',9854))
const belowTarget=[]
function checkModel(actor,id,lite){
 let triangles=0,bones=0
 actor.obj.traverse(mesh=>{
  if(!mesh.isMesh)return
  const {attributes:a,index}=mesh.geometry
  triangles+=(index?.count??a.position.count)/3
  for(const name of ['position','normal','uv']){
   assert.equal(a[name].count,a.position.count,id+' '+name)
   assert(a[name].array.every(Number.isFinite),id+' '+name)
  }
  const image=mesh.material.map.image
  assert(image.width>0&&image.height>0,id+' missing texture')
  if(lite)assert(Math.max(image.width,image.height)<=1024,id+' Lite texture')
  if(!mesh.isSkinnedMesh)return
  bones+=mesh.skeleton.bones.length
  assert.equal(a.skinWeight.itemSize,4)
  for(let i=0;i<a.position.count;i++){
   let total=0
   for(let j=0;j<4;j++){
    const weight=a.skinWeight.getComponent(i,j)
    const bone=a.skinIndex.getComponent(i,j)
    assert(weight>=0&&weight<=1&&Number.isInteger(bone)&&bone>=0&&bone<mesh.skeleton.bones.length,id+' skin')
    total+=weight
   }
   assert(Math.abs(total-1)<1e-4,id+' skin sum')
  }
 })
 assert(bones>1&&Number.isInteger(triangles)&&triangles>0,id)
 assert(triangles<=budgets[actor.type][1],id+' '+triangles+' over budget')
 if(!inBudget(actor.type,triangles))belowTarget.push(id+' '+triangles)
 return triangles
}
function snapshot(actor){
 actor.obj.updateMatrixWorld(true)
 const pose=[]
 actor.obj.traverse(o=>{
  if(o.isBone)pose.push(...o.matrixWorld.elements)
 })
 assert(pose.length>0&&pose.every(Number.isFinite),actor.color+actor.type)
 return pose.map(n=>Math.round(n*1e5)).join(',')
}
function checkActions(actor){
 const motions=new Set(),titles=new Set(),target=sq('d4')
 for(let i=9;i<=(actor.type==='k'?16:13);i++){
  const {end,hit}=actor.play(i),name=actor.name(i)
  assert(name&&end>hit&&hit>0,actor.type+' attack '+i)
  const frames=[]
  for(const u of [0,.24,(hit-.5)/end,hit/end,(hit+.5)/end,.86,1]){
   actor.pose(u,view,target)
   frames.push(snapshot(actor))
  }
  assert(new Set(frames).size>1,name+' static')
  assert(!motions.has(frames.join('/')),name+' duplicates an attack')
  motions.add(frames.join('/'));titles.add(name)
 }
 assert.equal(titles.size,motions.size)
 return motions.size
}
function checkPosition(game){
 const board=game.board().flat().filter(Boolean)
 assert.equal(pieces.size,board.length)
 for(const {square,type,color} of board){
  const actor=pieces.get(square)
  assert.equal(actor.color+actor.type,color+type,square)
  assert(actor.obj.visible&&actor.obj.position.distanceTo(sq(square))<1e-5,square)
 }
}
for(const lite of [true,false]){
 window.chessProfile.lite=lite
 files.clear()
 let game=new Chess(),history=[],selection=null
 const bridge=await connect({
  game:()=>game,history:()=>history,targets:()=>[],selected:()=>selection,sound(){}
 },()=>{},true)
 bridge.stand();checkPosition(game)
 assert.equal(files.size,12,'load exactly one profile')
 const models=new Map()
 for(const a of pieces.values())models.set(a.color+role[a.type],a)
 assert.equal(models.size,12)
 const untouched=snapshot(pieces.get('a2'))
 let attacks=0,triangles=0
 for(const [id,a] of models){
  assert(files.has(id+(lite?'-lite':'')+'.glb'),id+' profile')
  triangles+=checkModel(a,id,lite)
  attacks+=checkActions(a)
 }
 assert.equal(attacks,66)
 assert.equal(snapshot(pieces.get('a2')),untouched,'shared skeleton between pawn instances')
 bridge.stand()
 const idle=Array.from(models.values(),snapshot)
 for(let i=0;i<8;i++)bridge.draw(.1)
 Array.from(models.values()).forEach((a,i)=>assert.notEqual(snapshot(a),idle[i],'static guard '+a.type))
 for(selection of ['e2','d2',null])bridge.draw(.1)
 const castle='r3k2r/8/8/8/8/8/8/R3K2R '
 const scenarios=[
  [undefined,script],[undefined,['e4','a5','e5','d5','exd6']],
  ['7k/P7/8/8/8/8/8/7K w - - 0 1',['a8=Q+']],
  ['7k/8/8/8/8/8/p7/7K b - - 0 1',['a1=N']]
 ]
 for(const side of ['w','b'])for(const san of ['O-O','O-O-O'])scenarios.push([castle+side+' KQkq - 0 1',[san]])
 for(const [fen,moves] of scenarios){
  game=new Chess(fen);history=[];bridge.stand()
  for(const san of moves){
   const move=game.move(san)
   history.push(move)
   const tick=bridge.move(move)
   let done=false
   for(let i=0;i<180&&!done;i++){done=tick(.07);bridge.draw(.07)}
   assert(done,'move timed out '+san)
   checkPosition(game)
  }
  if(moves===script){
   assert(game.isCheckmate())
   const last=Array.from(pieces.values(),snapshot)
   bridge.draw(.5)
   assert.deepEqual(Array.from(pieces.values(),snapshot),last)
  }
 }
 const bytes=Array.from(files.values()).reduce((a,b)=>a+b)
 const tidePieces=new Set(pieces.values())
 await bridge.change(false,()=>{})
 bridge.stand();checkPosition(game)
 assert(!Array.from(pieces.values()).some(a=>tidePieces.has(a)),'wrong army after switch')
 await bridge.change(true,()=>assert.fail('reloaded cached tide models'))
 bridge.stand();checkPosition(game)
 console.log('PASS tide',lite?'Lite':'HD',models.size,'models',bytes,'bytes',triangles,'triangles',attacks,'attacks, idle, castling, promotion, mate, en passant, theme switch')
}
if(belowTarget.length){
 const message='Below target triangle ranges: '+[...new Set(belowTarget)].join(', ')
 if(process.argv.includes('--release'))assert.fail(message)
 console.warn(message)
}
