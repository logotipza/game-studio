import {Vector3 as V} from 'three'
const pi=Math.PI,tau=pi*2,cos=Math.cos,sin=Math.sin
const sat=x=>Math.max(0,Math.min(x,1)),ease=x=>1-(1-sat(x))**3
export const tint=['#ffae43','#59ebff','#38bfff','#c37cff','#ffd169']
const noise=i=>Math.abs(sin(i*925.638+3.74)*385.26)%1
export function paint(ctx,camera,width,height,id,f,hit,b,history,far){
 const life=f-hit,ink=tint[id],hp=new V(0,.004,0)
 const screen=p=>{let v=p.clone().project(camera);return [(v.x+1)*width/2,(1-v.y)*height/2]}
 const m=height/(2*Math.tan(camera.fov*pi/360)*camera.position.distanceTo(b.chest))
 const unit=Math.max(.65,Math.min(1.7,m/310)),s=far?1.5:1
 const add=(p,x,y,z)=>new V(p.x+x,p.y+y,p.z+z)
 const ramp=(a,b)=>sat((f-a)/(b-a)),env=(a,b,c,d)=>ramp(a,b)*(1-ramp(c,d))
 const mix=(p,q,a)=>p.clone().lerp(q,a)
 const {R,L,D,E,chest}=b
 const pair=mix(R,L,.5)
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';ctx.lineJoin='round'
 function path(points,col,sz,opacity=1,fill=false){
  if(opacity<=.002||!points.length)return
  ctx.globalAlpha=sat(opacity);ctx.strokeStyle=ctx.fillStyle=col;ctx.lineWidth=sz;ctx.beginPath()
  for(let p of points)ctx.lineTo(...screen(p))
  if(fill)ctx.fill();else ctx.stroke()
 }
 function beam(p,q,a,col=ink,w=1){
  if(a<.01)return
  const rad=Math.max(1.2,m*.010*s)*w
  for(const [scale,o] of [[11,.072],[6,.14],[2.5,.57],[1,.95]])path([p,q],scale===1?'#fff9ec':col,scale*rad,o*a)
 }
 function glow(p,r,a,col=ink){
  if(a<=.001||r<.001)return
  let [x,y]=screen(p),size=r*m*s
  let gr=ctx.createRadialGradient(x,y,0,x,y,size)
  gr.addColorStop(0,'#fffff8');gr.addColorStop(.13,col);gr.addColorStop(.38,col+'66');gr.addColorStop(1,col+'00')
  ctx.globalAlpha=sat(a);ctx.fillStyle=gr;ctx.fillRect(x-size,y-size,size*2,size*2)
 }
 function loop(p,r,alpha,tilt=0,from=0,len=tau,col=ink,weight=1){
  let pts=[]
  for(let j=0;j<=84;j++){
   let k=from+len*j/84;pts.push(add(p,r*cos(k),r*sin(k)*sin(tilt),r*sin(k)*cos(tilt)))
  }
  path(pts,col,10*unit*weight,.14*alpha);path(pts,col,3*unit*weight,.84*alpha);path(pts,'#fffaef',1*unit*weight,.83*alpha)
 }
 function burst(p,t,n=48,scale=1,col=ink){
  if(t<0||t>31)return
  for(let i=0;i<n;i++){
   let end=11+noise(i)*19,k=t/end;if(k>1)continue
   let a=tau*noise(i+58),v=.38+noise(i+11)*.8,up=noise(i+23)*.97+.1
   const at=u=>add(p,cos(a)*v*u*scale,Math.max(0,(up*u-.85*u*u))*scale,sin(a)*v*u*scale)
   path([at(ease(k)*.45+.55*k),at(ease(k)*.45+.55*k+.027+.09*(1-k))],i%4?col:'#fffde5',unit*(.6+noise(i+33)*2.5),1-k*k)
  }
 }
 function charge(p,r,v,angle){
  if(!v)return
  glow(p,r*1.7,v*.87)
  loop(p,r*.67,v,1.3,angle,pi*1.52)
  loop(p,r*.81,v,-.72,-angle,pi*1.46,ink,.68)
  for(let i=0;i<20;i++){
   let a=angle*.25+tau*i/20,q=(noise(i)-f*.049+100)%1
   let pt=k=>add(p,cos(a)*r*(.45+k*1.1),sin(a)*r*(.45+k*1.1),sin(i)*k*r)
   path([pt(q),pt(q+.125)],ink,unit*1.3,v*(1-q))
  }
 }
 function shock(p,t,range){
  if(t<0||t>31)return
  for(let i=0;i<3;i++){
   let u=(t-i*3.1)/24;if(u<0||u>1)continue
   let a=(1-u)**1.4,r=range*(.1+.9*ease(u))
   loop(p,r,a,0,0,tau,i===1?'#fff3b7':ink,i===0?2.3:.85)
   for(let j=0;j<12;j++){
    let k=j*tau/12+u*.2,pt=d=>add(p,cos(k)*d,.01,sin(k)*d)
    path([pt(r*.82),pt(r*1.08)],ink,unit*1.7,a*.9)
   }
  }
  burst(p,t,71,range)
  glow(p,.91,1-sat(t/7))
 }
 function trace(key,start,end,duration,expand){
  let v=env(start,start+3,end,end+duration)
  if(v<.001)return
  let n=Math.max(Math.ceil(f-duration),start),top=[],bot=[]
  for(let i=n;i<=Math.min(end,f);i++){
   const h=history[i],a=(i-n)/duration,pt=h[key]
   let v0=pt.clone().sub(h.chest)
   top.push(pt.clone().addScaledVector(v0,expand*(.28+.72*a)))
   bot.push(pt.clone().addScaledVector(v0,-.20*a))
  }
  if(top.length<2)return
  path([...top,...bot.slice().reverse()],ink,1,.26*v,true)
  path(top,ink,8*unit,.18*v);path(top,ink,3.8*unit,v);path(top,'#fffff4',1.45*unit,v)
  path(bot,ink,1.35*unit,v*.67)
 }
 if(id===0){
  charge(R,.18,env(9,22,36,43),f*.35)
  trace('R',30,42,7,.19)
  let p=history[42].R.clone();p.y=.011
  shock(p,life,1.85)
  if(life>=0&&life<17){
   for(let i=0;i<18;i++){
    let a=i*tau/18,dist=.31+.44*noise(i),rise=(.55+.6*noise(i+4))*sin(pi*Math.min(1,life/17))
    let pt=(d,y)=>add(p,cos(a)*d,y,sin(a)*d)
    path([pt(.26*dist,.01),pt(dist,rise),pt(.48*dist,.05)],ink,1,.59*(1-life/17),true)
   }
  }
 }else if(id===1){
  charge(R,.135,env(6,15,27,34),f*.29)
  trace('R',24,54,10,.89)
  const p=history[hit].R
  burst(p,life,45,1.36)
  if(life>=0&&life<21){
   let a=life/21
   const c=add(p,0,-.02,a*1.55-.61)
   for(let j=0;j<3;j++)loop(c,.75+a*.48-j*.066,1-a,.21,.33,2.44,ink,1.8-j*.6)
  }
 }else if(id===2){
  const origin=add(pair,0,0,.13),to=new V(0,.39,2.15),p=mix(origin,to,ease(life/5))
  let a=env(31,34,59,65)
  charge(origin,.25,env(20,31,60,67),f*.3)
  for(let [q,h] of [[D,R],[E,L]]){beam(q,origin,env(23,31,59,64),ink,.44);glow(q,.10,a);beam(h,origin,a,ink,.8)}
  if(life>=0){beam(origin,p,a,ink,2.1+.19*sin(f*1.6));glow(p,.41,a)
   for(let j=0;j<6;j++){
    let u=(life*.075+j/6)%1;loop(mix(origin,p,u),.095+.035*sin(11*u),a*.88,pi/2,f*.2+j,4.9,ink,.66)
   }
   for(let j=0;j<3;j++)burst(to,life-4-j*8,24,.98)
  }
 }else if(id===3){
  let a=env(11,28,44,55),mid=mix(D,E,.5)
  for(let [q,h] of [[D,R],[E,L]]){
   glow(q,.16,a);beam(h,q,a,ink,.5)
   loop(q,.18,a,1.28,f*.22,5.5)
  }
  beam(D,E,env(28,38,44,49),ink,1)
  charge(mid,.4,a,f*.28)
  const c=mix(history[44].D,history[44].E,.5)
  if(life>=0){
   burst(c,life,69,1.35);glow(c,.70,1-sat(life/10))
   for(let j of [-1,1]){
    let v=ease(life/11),d=.78*v
    beam(add(c,-d,-.63*v*j,0),add(c,d,.63*v*j,0),1-sat(life/15),ink,1.8)
   }
  }
 }else{
  const c=add(pair,0,.225,0),v=env(27,43,49,53)
  charge(c,.38,v,f*.21)
  for(let p of [R,L,D,E])beam(p,c,v,ink,.54)
  trace('R',48,56,8,.28);trace('L',48,56,8,.28)
  const ctr=new V(0,.02,.72),src=add(mix(history[49].R,history[49].L,.5),0,.225,0)
  if(f>49){
   let to=mix(src,ctr,ease((f-49)/7))
   beam(src,to,env(49,52,56,64),'#fff0c1',2.4);glow(to,.55,env(48,50,56,64))
  }
  shock(ctr,life,2.25)
  if(life>=0&&life<27)for(let j=0;j<12;j++){
   let a=j*tau/12,r=ease(life/23)*1.8,v=1-sat(life/25)
   const tip=add(ctr,cos(a)*r,sin(pi*life/28)*(.65+.4*(j%2)),sin(a)*r)
   beam(mix(ctr,tip,.72),tip,v,ink,.94);glow(tip,.13,v)
  }
 }
 ctx.restore()
}
