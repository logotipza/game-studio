import {load,soldier,sq,clamp,smooth} from './army.js?rev=64'
import {board} from './board.js?rev=64'
import {waiting} from './idle.js?rev=251'
export async function connect(api,progress,initialTide=false){
 const $=id=>document.getElementById(id)
 let dirty=true,job=null,finished=false,check=null
 let tide,spawn,pool
 const armies=new Map(),map=new Map()
 const field=board($,{...api,pieces:()=>map,factory:()=>spawn})
 const marking=()=>api.game().isCheck()?api.game().board().flat().find(p=>p?.type==='k'&&p.color===api.game().turn()).square:null
 const lite=!field.gl||window.chessProfile.lite||innerWidth<800
 const idle=waiting(field,lite)
 // Reuse the canvas and its input handlers. Don't switch factories until all
 // twelve models load, so a failed request leaves the previous army usable.
 async function change(next,report,whenReady){
  if(tide===next)return
  if(!armies.has(next)){
   const army=next?await import('./tide.js?rev=64'):{load,soldier}
   await army.load(lite,report)
   armies.set(next,{spawn:army.soldier,pool:[]})
  }
  // The AI or a remote opponent may move while assets are in flight.
  if(whenReady)await whenReady()
  idle.reset();map.clear()
  tide=next
  spawn=armies.get(next).spawn
  pool=armies.get(next).pool
  field.setTide?.(next)
 }
 await change(initialTide,progress)
 function stand(completed=false){
  field.interrupt()
  const game=api.game()
  // Keep the other actors and their clocks, including identical pawns.
  const keep=new Map()
  if(completed&&job){
   for(const [square,a] of map)if(!job.involved.has(a))keep.set(square,a)
  }else idle.reset()
  job=null;map.clear();field.moving.clear();field.fixed.clear()
  const free=new Set(pool)
  for(const a of keep.values())free.delete(a)
  for(const p of game.board().flat()){
   if(!p)continue
   let a=keep.get(p.square)||Array.from(free).find(a=>a.type===p.type&&a.color===p.color)
   if(!a){a=spawn(p.type,p.color,field.fx);pool.push(a)}
   free.delete(a);map.set(p.square,a);field.fixed.add(a.obj);if(!keep.has(p.square))a.stand(p.square)
  }
  finished=game.isGameOver();check=map.get(marking())
  if(game.isCheckmate()){check.play(24);check.pose(1)}
  if(!finished)idle.bind(map.values(),check)
  field.refresh();dirty=true
 }
 function move(m){
  field.interrupt()
  const history=api.history(),game=api.game(),fx=window.pref.orbitFX!==false,close=!!field.gl&&window.pref.orbitZoom!==false
  const victimSquare=m.flags.includes('e')?m.to[0]+m.from[1]:m.to
  const actor=map.get(m.from),victim=map.get(victimSquare)
 const castle=m.flags.includes('k')?'short':m.flags.includes('q')?'long':null
 const rook=castle&&map.get((castle==='short'?'h':'a')+m.from[1])
 const from=sq(m.from),to=sq(m.to),dir=to.clone().sub(from),len=dir.length()
 dir.normalize()
 let angle=Math.atan2(dir.x,dir.z)-actor.home
 angle=Math.atan2(Math.sin(angle),Math.cos(angle))
 const moves=history.slice(0,-1).filter(b=>b.piece===m.piece&&b.color===m.color&&b.captured).length
 const variants=tide?(m.piece==='k'?8:5):(m.piece==='p'?3:5)
 const attack=9+(moves+(m.piece==='n'&&m.color==='b'?2:0))%variants
 const gold=m.color===(tide?'b':'w')
 const walking=castle?actor.key(castle):m.piece==='n'?7:6
 const k=game.isCheckmate()?map.get(marking()):null
 const involved=new Set([actor,rook,victim,k].filter(Boolean))
 idle.interrupt(...involved)
 const clip=actor.play(victim?attack:walking)
 let hit=clip.hit
 if(!tide&&m.piece==='b')hit+=m.color==='b'?8:3
 const impact=clamp(hit/clip.end),strike=victim?clip.end*27:0
 const wait=victim?400:0,duration=wait+strike+(victim?460:castle?1360:680+len*96)
 if(rook)rook.play(rook.key(castle))
 if(victim)victim.play(victim.key('brace'))
 if(k)k.play(24)
 for(const p of involved) field.moving.add(p.obj)
 field.refresh();
 const label=victim?actor.name(attack):castle?'Рокировка':m.promotion?'Превращение':m.san
 job={involved,m,label,t:0,total:duration+(k?3350:0),draw(t){
  const u=clamp(t/duration),a=clamp((t-wait)/strike||0),after=clamp((t-duration)/3200)
  const power=(victim?smooth(t/450)*smooth((duration-t)/480):0)
  const view=field.aim(k&&t>duration?sq(marking()):to,(window.lcMovie?window.lcMovie.zoom:close)?(t>duration?smooth((t-duration)/500)*smooth((duration+3350-t)/500):power):0)
  const pos=actor.obj.position
  if(victim){
   const distance=m.piece==='b'?1.55:m.piece==='q'?1.1:m.piece==='n'?.93:m.piece==='r'?1.05:m.piece==='k'?.86:.67
   const gap=Math.min(len,distance*actor.scale),back=smooth((t-wait-strike)/460)
   pos.copy(from).addScaledVector(dir,(len-gap)*smooth(t/wait)+gap*back)
   actor.obj.rotation.y=actor.home+angle*smooth(t/310)*(1-back)
   if(t<wait||back>0){
    actor.play(walking);actor.pose(t<wait?t/wait:back)
   }else{actor.play(attack);actor.pose(a,fx?view:null,victim.obj.position)}
   if(a>=impact&&!job.hit){api.sound("tap",1,.78);job.hit=true}
   const fade=clamp((a-impact)/Math.min(.27,1-impact))
   victim.obj.scale.setScalar(victim.scale*(1-smooth(fade)));victim.obj.visible=fade<1
   victim.pose(clamp((a-impact)*1.4+.42))
   if(fx)field.pulse(tide?victimSquare:m.to,(a-impact)*3.8,gold?'#ffbf68':'#6cffee')
  }else{
   pos.copy(from).lerp(to,smooth(u))
   actor.obj.rotation.y=actor.home+(castle?0:angle*smooth(u*5)*smooth((1-u)*5))
   if(m.piece==='n')pos.y=.81*Math.sin(Math.PI*u)**2
   actor.pose(u)
   if(rook){
    const row=m.from[1]
    rook.obj.position.copy(sq((castle==='short'?'h':'a')+row)).lerp(sq((castle==='short'?'f':'d')+row),smooth(u))
    rook.obj.position.z+=(m.color==='w'?1:-1)*.92*Math.sin(Math.PI*u)**2
    rook.pose(u)
   }
  }
  if(k&&t>=duration){if(job.label!=='Мат'){job.label='Мат';$('message').textContent=window.lcText('Мат')}k.pose(after,fx?view:null)}
 }}

  if(!victim)api.sound('slide',1,.48)
  return dt=>{
   if(dt<=0)return false
   job.t+=dt*1000;dirty=true
   if(job.t<job.total)return false
   if(!victim)api.sound('tap',1,.58)
   stand(true)
   return true
  }
 }
 function draw(dt=0){
  if(!window.lcMovie?.pause)field.space()
  const animate=!job&&!finished&&!api.ended?.()&&!window.lcMovie?.pause&&idle.tick(dt,map.get(api.selected()),!!check)
  if(!dirty&&!animate)return
  const paintFloor=dirty
  dirty=false
  if(job)job.draw(job.t);else field.aim(null,0)
  if(paintFloor)field.floor(api.history().at(-1),api.selected(),api.targets(),map.values(),marking())
  if(!job&&!finished&&window.pref.orbitFX!==false){
   const nap=idle.sleep()
   if(nap)field.doze?.(...nap)
  }
  field.render()
 }
 field.start(()=>dirty=true)
 return {change,stand,move,draw,refresh(){dirty=true},reset:field.reset,resize:field.resize,decor:field.decor,interrupt:field.interrupt}
}
