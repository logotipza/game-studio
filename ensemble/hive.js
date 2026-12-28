import * as T from 'three'
const V=T.Vector3,pi=Math.PI,tau=2*pi,sin=Math.sin,cos=Math.cos
const sat=x=>Math.max(0,Math.min(1,x)),ease=x=>sat(x)**2*(3-2*sat(x))
const v=(x,y,z)=>new V(x,y,z),add=(p,x,y,z)=>v(p.x+x,p.y+y,p.z+z)
const mix=(p,q,u)=>p.clone().lerp(q,u),seed=i=>Math.abs(sin(i*173.7+24)*455.97)%1
export const names=['Богомол','Тенёта','Выводок','Тернии','Пир']
export const titles=['Двойной выпад','Шёлковые тенёта','Пробуждение роя','Лес терний','Пир бездны']
export const tint=['#ff6caa','#68ebff','#b3ff7f','#d486ff','#ff6bd9']
export const icons=['M2 19Q8 6 16 3L6 18M10 20Q16 7 22 5L14 19','M12 2V22M2 7 22 17M2 17 22 7M12 4 20 8V16L12 20 4 16V8ZM12 8 16 10V14L12 16 8 14V10Z','M12 6Q15 11 12 21Q9 11 12 6M10 12Q0 14 2 3Q9 4 10 12M14 12Q24 14 22 3Q15 4 14 12M9 15 4 18 2 16M15 15 20 18 22 16','M4 20Q6 13 2 8L9 15 12 2 15 15 22 8Q18 14 20 20ZM12 13V20','M10 2Q-4 9 10 22L5 12ZM14 2Q28 9 14 22L19 12ZM12 7 15 12 12 17 9 12Z']
export function makeup(o,u){
 o.userData.hive=u
 o.material=o.material.clone()
 o.material.onBeforeCompile=s=>{
  s.uniforms.hive={value:u}
  s.vertexShader='varying vec3 bindP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbindP=position;')
  s.fragmentShader='varying vec3 bindP;uniform vec4 hive;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  if(bindP.z>.102 && bindP.y>.557 && bindP.y<.85){
   vec3 col=diffuseColor.rgb;
   float x=abs(bindP.x),y=bindP.y;
   float glow=smoothstep(.04,.28,col.g-col.r)*smoothstep(.06,.32,col.b);
   if(y>.75 && x<.075){
    float slit=abs(y-.764-.59*x-9.*x*x);
    float shut=clamp(hive.x+.45*hive.y+sign(bindP.x)*.18*hive.z,0.,1.);
    float openEye=(1.-smoothstep(.017-.019*shut,.021-.019*shut,slit))*(1.-hive.x);
    diffuseColor.rgb=mix(col,vec3(.023,.007,.062),glow*(1.-openEye));
    totalEmissiveRadiance+=glow*openEye*vec3(.03,1.,1.4)*.23;
   }else if(y<.686 && x<.039){
    totalEmissiveRadiance+=glow*vec3(.18,.75,1.3)*(.14+hive.w*1.75);
   }
  }`)
 }
}
// Batch faceted chitin, wings and abdomens into one dynamic mesh. Use the same positions for trails.
export function setup(scene){
 const pts=[],rgb=[]
 function face(a,b,c,col){
  pts.push(...a,...b,...c)
  const k=new T.Color(col);for(let i=0;i<3;i++)rgb.push(k.r,k.g,k.b)
 }
 function thorn(){
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){
   let c=j===1?'#4ef3ed':i===5?'#ff9fea':j%2?'#592b96':'#361c63'
   let a=i*6+j,b=i*6+(j+1)%6;face([a,0,0],[a+6,0,0],[b,0,0],c);face([b,0,0],[a+6,0,0],[b+6,0,0],c)
  }
 }
 const geo=new T.BufferGeometry(),N=3600
 const pos=new T.BufferAttribute(new Float32Array(N*3),3),colors=new T.BufferAttribute(new Float32Array(N*3),3)
 geo.setAttribute('position',pos);geo.setAttribute('color',colors);geo.setAttribute('uv',new T.BufferAttribute(new Float32Array(N*2),2))
 const obj=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,metalness:.22,roughness:.36,side:T.DoubleSide}))
 obj.frustumCulled=false;scene.add(obj)
 const thornData=()=>{thorn();return {inds:pts.filter((a,i)=>i%3===0),c:rgb.slice()}}
 const template=thornData()
 geo.setIndex(Array.from({length:N},(_,i)=>i))
 return (id,f,b,visible)=>{
  obj.visible=false
  if(!visible||id<2)return
  let ix=0
  function append(p,c){p.toArray(pos.array,3*ix);colors.setXYZ(ix++,c[0],c[1],c[2])}
  if(id===2){
   for(let i=0;i<21;i++){
    let p=bug(i,f,b.chest),a=bug(i,f+.1,b.chest),size=.052*bugSize(i,f)
    if(size<.0005)continue
    let d=a.sub(p).normalize(),right=v(0,1,0).cross(d).normalize(),up=d.clone().cross(right)
    let pt=(x,y,z)=>p.clone().addScaledVector(right,x*size).addScaledVector(up,y*size).addScaledVector(d,z*size)
    const head=pt(0,0,1),tail=pt(0,0,-1.7)
    for(let s of [-1,1]){
     let m=pt(.42*s,0,.03),w=pt(s*1.42,.45+.86*sin(f*1.66+i),-.67),h=pt(0,.37,0)
     for(const q of [[tail,m,h],[m,head,h],[h,m,w],[m,pt(s*.75,.04,-1.15),w]]){
      const c=q[0]===tail?[.37,1,.04]:q[1]===head?[.18,.05,.38]:[.06,.72,.68]
      for(const r of [...q,...q.reverse()])append(r,c)
     }
    }
   }
  }else{
   for(let i=0;i<(id===3?11:12);i++){
    let form=spine(id,i,f)
    if(form.grow<.001)continue
    let grid=[]
    for(let j=0;j<=6;j++){
     let t=j/6,y=form.at(t),n=form.at(t+.01).sub(y).normalize(),x=v(0,0,1).cross(n).normalize(),z=x.clone().cross(n)
     for(let k=0;k<6;k++){
      let a=k*tau/6+t*.67,r=form.grow*form.width*(1-t**1.5)
      grid.push(y.clone().addScaledVector(x,cos(a)*r).addScaledVector(z,sin(a)*r))
     }
    }
    for(let k=0;k<template.inds.length;k++){
     grid[template.inds[k]].toArray(pos.array,ix*3)
     colors.setXYZ(ix++,template.c[k*3],template.c[k*3+1],template.c[k*3+2])
    }
   }
  }
  if(!ix)return
  geo.setDrawRange(0,ix)
  pos.needsUpdate=colors.needsUpdate=true
  geo.computeVertexNormals();obj.visible=true
 }
}
function spine(id,i,f){
 if(id===3){
  const a=i===10?0:i%2?1:-1,q=Math.floor(i/2),start=i===10?47:14+q*7+(i%2)*2
  const grow=ease((f-start)/7)*(1-ease((f-start-15)/13))
  const width=i===10?.174:.096,ht=grow*(i===10?1.12:.45+.09*q)
  const at=t=>v(a*(.23+.065*q+.093*sin(t*4)),.002+ht*t,.48+q*.31+.29*grow*t*t)
  return {grow,width,at}
 }
 let a=i*tau/12,grow=ease((f-19-i*.66)/11)*(1-ease((f-47)/13)),close=ease((f-38)/8)
 let at=t=>{
  const r=.59+.13*sin(t*pi)-(.08+.52*close)*t*t
  return v(cos(a)*r,.004+grow*t*(.70+.08*(i%2)),1.54+sin(a)*r)
 }
 return {at,grow,width:.116}
}
function bugSize(i,f){return ease((f-20-seed(i)*13)/5)*(1-ease((f-61-seed(i+5)*9)/8))}
function bug(i,f,p){
 const k=seed(i)*13,a=2.4*i+f*.23,r=.49+seed(i+2)*.44,s=ease((f-20-k)/12)
 let u=ease((f-37-k*.46)/14),w=ease((f-53-k*.51)/17)
 const ring=v(r*cos(a),.84+r*.59*sin(a),.37+.29*sin(a*.74))
 let dive=v(.19*cos(a),.50+.25*sin(a),1.83+.24*sin(i))
 let scatter=v(cos(a)*.94,.76+.61*sin(a),1.95+.64*cos(i*4))
 return mix(mix(mix(p,ring,s),dive,u),scatter,w)
}
export function paint(ctx,camera,width,height,id,f,hit,b,history,far){
 const ink=tint[id],life=f-hit
 const {R,L,chest}=b,ice='#50faff',rose='#ff87c0'
 const screen=p=>{const n=p.clone().project(camera);return [(1+n.x)*width/2,(1-n.y)*height/2]}
 const m=height/(2*Math.tan(camera.fov*pi/360)*camera.position.distanceTo(chest))
 const unit=Math.max(.82,Math.min(1.7,m/315)),s=far?1.52:1
 const env=(a,b,c,d)=>ease((f-a)/(b-a))*(1-ease((f-c)/(d-c)))
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';ctx.lineJoin='round'
 function path(points,col,sz,opacity=1,fill=false){
  if(opacity<.003||!points.length)return
  ctx.globalAlpha=sat(opacity);ctx.strokeStyle=ctx.fillStyle=col;ctx.lineWidth=sz*unit;ctx.beginPath()
  for(let p of points)ctx.lineTo(...screen(p))
  if(fill)ctx.fill();else ctx.stroke()
 }
 function glow(p,r,a,col=ink){
  if(a<.003)return
  const [x,y]=screen(p),size=Math.max(1.5,r*m*s)
  let gr=ctx.createRadialGradient(x,y,0,x,y,size)
  gr.addColorStop(0,'#ffffff');gr.addColorStop(.14,col);gr.addColorStop(.42,col+'56');gr.addColorStop(1,col+'00')
  ctx.globalAlpha=sat(a);ctx.fillStyle=gr;ctx.fillRect(x-size,y-size,size*2,size*2)
 }
 const curve=(fn,n=28)=>Array.from({length:n+1},(_,i)=>fn(i/n))
 function silk(points,a,w=1,c=ink){
  if(a<.01)return
  path(points,c,w*8,.09*a);path(points,c,w*2.7,.45*a);path(points,'#f4fbff',w*.93,.9*a)
 }
 function shards(p,t,r,n=28){
  if(t<0||t>23)return
  for(let i=0;i<n;i++){
   let k=sat(t/(8+seed(i+61)*15)),a=i*2.4,r1=r*(.48+.65*seed(i+10)),y=seed(i)*1.6-.42
   const pt=(u,l)=>add(p,cos(a+l)*r1*u,Math.max(-p.y+.01,(y*u-.65*u*u)*r1),sin(a+l)*r1*u)
   let q=ease(k)
   path([pt(q,0),pt(q+.16,0),pt(q+.035,.08)],i%4?ink:'#eeffff',1,1-k,true)
  }
  glow(p,.44,1-sat(t/7))
 }
 if(id===0){
  for(let j=0;j<2;j++){
   let key=j?'L':'R',t=f-(j?50:36),sg=j?-1:1,alpha=env(j?42:27,j?49:35,j?51:37,j?61:47)
   const tip=history[j?50:36][key]
   glow(b[key],.13,alpha)
   for(let i=-1;i<2;i++){
    const start=f-(j?43:29),pt=u=>{
     let q=sat((start-6+u*6)/8),k=(j?42:28)+q*8
     let hand=mix(history[Math.floor(k)][key],history[Math.ceil(k)][key],k%1)
     return add(hand,i*.054,.14*sin(q*pi)+i*.026,q*.24)
    }
    silk(curve(pt,14),alpha,1.26)
    const cut=u=>add(tip,sg*(u-.5)*.51+i*.091,.64-u*1.07+.12*sin(u*pi)+i*.067,.14+sin(u*pi)*.31+.008*t)
    let blade=curve(k=>cut(k*ease((t+4)/6)))
    path([...blade,...blade.slice().reverse().map((p,l)=>add(p,0,.056*sin(l/28*pi),-.14*sin(l/28*pi)))],ink,1,alpha*.44,true)
    silk(blade,alpha,1.6)
   }
   shards(add(tip,0,0,.17),t,.7)
  }
 }else if(id===1){
  let a=env(12,21,49,60),cast=ease((f-13)/12),pull=ease((f-39)/8),r=(.11+.54*cast)*(1-.89*pull)
  const hub=mix(mix(R,L,.5),v(0,.63,1.72-.88*pull),cast)
  const at=(i,k)=>{let u=i*tau/10+f*.017;return add(hub,r*k*cos(u),r*k*sin(u),.16*k*k)}
  for(let i=0;i<10;i++){
   const outer=at(i,1)
   silk([hub,outer],a,.84)
   if(i%2===0){
    let begin=outer.x<0?R:L
    silk(curve(t=>add(mix(begin,outer,t),0,-.12*sin(pi*t)*(1-pull),0)),a,1)
   }
   glow(outer,.065,a)
   for(let j=1;j<=4;j++){
    const k=j/4
    silk([at(i,k),at(i+.5,k*.79),at(i+1,k)],a*ease((cast-k*.51)*3),.74,j%2?ink:'#b382ff')
   }
  }
  shards(hub,life,.86)
 }else if(id===2){
  let a=env(12,28,40,52)
  glow(chest,.33,a*.76)
  for(let i=0;i<21;i++){
   const h=bugSize(i,f)
   if(h<.005)continue
   const p=bug(i,f,chest)
   silk(curve(t=>bug(i,f-2+2*t,chest),5),h*.67,.89,i%3?ink:ice)
   glow(p,.077,h*.87)
  }
  shards(v(0,.51,1.83),life+1,.78)
 }else if(id===3){
  for(let i=0;i<11;i++){
   let {at,grow}=spine(id,i,f)
   if(grow<.001)continue
   const base=at(0),tip=at(1)
   glow(base,.25,grow*.78);glow(tip,.14,grow)
   for(let j=0;j<4;j++){
    const k=tau*j/4+i
    silk(curve(t=>add(base,t*.28*cos(k+sin(11*t)*.21),.004,t*.28*sin(k+sin(11*t)*.21)),12),grow*.72,.97)
   }
  }
  for(const [h,p] of [[22,R],[40,L],[54,chest]])glow(p,.25,1-sat(Math.abs(f-h)/6))
  shards(v(0,.76,2.1),life,.85)
 }else{
  const c=v(0,.26,1.54),a=env(13,32,49,61),collapse=ease((f-38)/8)
  for(let i=0;i<12;i++){
   let {at,grow}=spine(id,i,f),p=at(1)
   glow(p,.107,grow)
   if(i%2===0){
    silk(curve(t=>add(mix(p,p.x<0?R:L,t),0,.19*sin(pi*t),0)),grow*a*.73,.7)
   }
  }
  for(let i=0;i<7;i++){
   const strand=t=>{let k=i*tau/7-t*2.9-f*.13,r=.56*(1-t)*a;return add(c,cos(k)*r,.32*t,sin(k)*r)}
   silk(curve(strand),a*.82,1.15,i%2?ink:'#9042ff')
  }
  shards(add(c,0,.43,0),life,.72)
  for(let i=0;i<12;i++){
   let q=sat((life-1-i*.71)/18),k=i*tau/12
   const pt=t=>add(mix(add(c,0,.42,0),chest,t),cos(k+t*6)*.34*sin(t*pi),(.38+sin(k+t*6)*.39)*sin(t*pi),0)
   let h=sin(q*pi)
   silk(curve(u=>pt(sat(q-.26+u*.26)),14),h,1.35,i%2?ice:ink);glow(pt(q),.12,h)
  }
  glow(chest,.37,env(57,69,72,81),ice)
 }
 ctx.restore()
}
