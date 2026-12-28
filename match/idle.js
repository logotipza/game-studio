// The board clock is independent from the AI, networking and the move timeline.
// A piece keeps its place in the rotation across other pieces' moves.
export function waiting(field, lite) {
 const software=!field.gl
 const fps=software?10:lite?18:24
 const states=new Map()
 let clock=0, next=0, sleepAt=6, selected=null, seed=47, nextGesture=0, enabled=false
 const random=()=> (seed=seed*16807%2147483647)/2147483647
 function layer(a,active) {
  if(!software)return
  const group=active?field.moving:field.fixed
  if(a.obj.parent!==group){group.add(a.obj);field.refresh()}
 }
 function start(a,s,name) {
  const idx=a.key(name)
  if(idx<0)return
  s.action=name
  s.age=0
  s.duration=a.play(idx).end/30
  s.drawAt=0;s.updated=clock
  // Choosing a clip can reset the skeleton. Bake a real guard pose before caching.
  if(software&&name==='guard')a.pose(s.phase)
  layer(a,name!=='guard')
 }
 function attach(a) {
  const s={phase:random(),speed:.87+.27*random(),updated:clock,last:-100,visits:Math.floor(random()*3)}
  states.set(a,s)
  start(a,s,'guard')
  s.age=s.phase*s.duration;s.drawAt=clock+s.phase*(lite?.15:.083)
  a.pose(s.phase)
 }
 function reset() {
  states.clear();selected=null;clock=next=nextGesture=0;sleepAt=6;seed=47;enabled=false
 }
 function interrupt(...actors){
  selected=null
  for(const a of actors)if(a)states.delete(a)
  // Software renderer caches the other pieces while a move is in progress.
  if(software)for(const a of states.keys())layer(a,false)
 }
 function bind(pieces,check) {
  for(const a of pieces)if(!states.has(a))attach(a)
  for(const [a,s] of states){
   if(check&&s.action==='doze')start(a,s,'guard')
   layer(a,s.action!=='guard')
  }
  if(check&&states.has(check)&&window.pref.playing)start(check,states.get(check),'shock')
 }
 function react(a,name){
  const s=states.get(a)
  if(!s)return
  start(a,s,name);s.last=clock
 }
 function tick(dt,pick,inCheck) {
  if(!window.pref.playing){
   if(!enabled)return false
   enabled=false;selected=null
   for(const [a,s] of states){
    start(a,s,'guard');s.age=s.phase*s.duration;a.pose(s.phase)
   }
   return true
  }
  if(dt<=0)return false
  enabled=true
  clock+=dt
  const changed=pick!==selected
  if(changed){
   if(selected)react(selected,pick?'grumble':'dismiss')
   if(pick)react(pick,'ready')
   selected=pick
  }
  if(clock<next&&!changed)return false
  next=clock+1/fps-.001
  let active=0, candidate, best=-Infinity
  for(const [a,s] of states){
   const elapsed=clock-s.updated
   s.updated=clock
   s.age+=elapsed*(s.action==='guard'?s.speed:1)
   if(s.age>=s.duration){
    if(s.action==='guard')s.age%=s.duration
    else{start(a,s,'guard');s.last=clock}
   }
   if(s.action!=='guard'){active++;continue}
   if(a===pick||clock-s.last<3)continue
   // Fair rotation, with a little jitter to avoid ranks moving in unison.
   const score=clock-s.last+random()*2
   if(score>best){best=score;candidate=a}
  }
  const cap=software?2:lite?5:7
  if(candidate&&active<cap&&clock>=nextGesture){
   const s=states.get(candidate)
   const sleepy=!pick&&!inCheck&&clock>=sleepAt
   const cycle=candidate.type==='k'?['watch','doubt','bluff','exhale','grumble']:['watch','grumble','watch']
   start(candidate,s,sleepy?'doze':cycle[s.visits++%cycle.length])
   if(sleepy)sleepAt=clock+10+random()*6
   nextGesture=clock+(software?1.95:lite?.8:.57)*(.8+.4*random())
  }
  for(const [a,s] of states){
   const guard=s.action==='guard'
   // Refresh the small gestures less often. Full motions keep the board rate.
   if(guard&&(software||clock<s.drawAt))continue
   a.pose(s.age/s.duration)
   s.drawAt=clock+(guard?(lite?.15:.083):0)
  }
  return true
 }

 function sleep(){
  for(const [a,s] of states)if(s.action==='doze')return [a,s.age/s.duration]
 }
 return {reset,bind,interrupt,tick,sleep}
}
