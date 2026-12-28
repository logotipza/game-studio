// All positions use the same world frame as the deformed character.
// Beam: a continuous link. Spore: a single launch with a persistent world trajectory.
const sat=x=>Math.max(0,Math.min(1,x))
export function flight(swarm,n,j,d,live,release,board){
 const time=swarm?10:4,k=sat(d/time),h=sat((d-time)/13)
 const [origin,axis]=swarm?release:live
 const range=board?1.12:.53
 const end=origin.clone().addScaledVector(axis,range)
 if(swarm)end.set(0,.42,board?1.54:.94)
 function path(t){
  if(!swarm)return origin.clone().addScaledVector(axis,t*range)
  // Exit between the mandibles on the bore line, then curve into the target.
  const exit=.080,travel=range*t
  // Until it clears the jaws, the charge is constrained by the live emitter.
  const p=origin.clone().addScaledVector(axis,travel)
  const free=sat((travel-exit)/.110)
  if(free<1)p.lerp(live[0].clone().addScaledVector(live[1],travel),1-free*free*(3-2*free))
  if(travel<=exit)return p
  const u=(travel-exit)/(range-exit),w=u*u*(3-2*u),arc=16*u*u*(1-u)*(1-u)
  p.lerp(end,w)
  p.y+=[.09,.50,.06,-.165,.23][n]*arc
  p.x+=(n===2?(j?.34:-.34):.04)*arc
  return p
 }
 const start=swarm?Math.max(0,k-.25):0
 const points=[]
 if(d>=0&&d<time+6){
  const count=swarm?28:1
  for(let i=0;i<=count;i++){
   const t=start+(k-start)*i/count,pt=path(t)
   points.push(pt)
  }
  // Fade the detached spore trail from its travelling tail, never leave a ghost muzzle.
  if(swarm&&d>=time)points.splice(0,Math.floor(count*sat((d-time)/6)))
 }
 return {points,end,head:path(k),time,h,energy:1-sat((d-time)/6),flash:sat((d+9)/8)*sat((4-d)/4)}
}
