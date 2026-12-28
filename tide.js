import * as T from 'three'
import {load,soldier} from './match/tide.js'

const $=id=>document.getElementById(id)
const roles={k:'Король',q:'Ферзь',b:'Слон',n:'Конь',r:'Ладья',p:'Пешка'}
const canvas=$('scene'),fx=$('effects'),ctx=fx.getContext('2d')
const scene=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.05,30)
const view={cam,W:1,H:1},target=new T.Vector3(),cache=new Map()
let side='w',solo=false,angle=0,pitch=.21,zoom=1,advance=0
let attacker,defender,clip,duration,renderer,paused=false

// The inlaid compass gives a stable reference as the camera moves.
function dais(){
 const plate=document.createElement('canvas')
 plate.width=plate.height=1024
 const c=plate.getContext('2d')
 c.translate(512,512)
 const g=c.createRadialGradient(0,0,20,0,0,510)
 g.addColorStop(0,'#2c6786');g.addColorStop(.8,'#092540');g.addColorStop(1,'#153f56')
 c.fillStyle=g;c.fillRect(-512,-512,1024,1024)
 c.strokeStyle='#ffdd96';c.lineWidth=3
 for(const radius of [400,449,491,498]){
  c.beginPath();c.arc(0,0,radius,0,2*Math.PI);c.stroke()
 }
 for(let i=0;i<120;i++){
  c.beginPath();c.moveTo(0,480);c.lineTo(0,i%5?470:454);c.stroke()
  if(i%10===0){
   c.fillStyle='#ffdd96'
   c.beginPath();c.moveTo(0,442);c.lineTo(12,420);c.lineTo(0,395);c.lineTo(-12,420);c.fill()
  }
  c.rotate(Math.PI/60)
 }
 const map=new T.CanvasTexture(plate)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const top=new T.Mesh(new T.CircleGeometry(1.15,128),new T.MeshBasicMaterial({map}))
 top.rotation.x=-Math.PI/2;top.position.y=-.005
 const rim=new T.Mesh(new T.CylinderGeometry(1.15,1.09,.11,128),new T.MeshStandardMaterial({color:0x1d3d59,metalness:.3}))
 rim.position.y=-.062;scene.add(top,rim)
}

function resize(){
 const {clientWidth:w,clientHeight:h}=canvas
 const dpr=Math.min(devicePixelRatio,2,Math.sqrt(2300000/(w*h)))
 view.W=w;view.H=h;cam.aspect=w/h;cam.updateProjectionMatrix()
 fx.width=Math.round(w*dpr);fx.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)
 renderer.setPixelRatio(dpr);renderer.setSize(w,h,false)
}

function orbit(){
 const center=.56
 const distance=Math.max(solo?4.1:4.7,(solo?2.45:5.25)/cam.aspect)/zoom
 cam.position.set(Math.sin(angle)*Math.cos(pitch),Math.sin(pitch),Math.cos(angle)*Math.cos(pitch))
 cam.position.multiplyScalar(distance);cam.position.y+=center;cam.lookAt(0,center,0);cam.updateMatrixWorld()
}

function bindCamera(){
 const touches=new Map()
 const span=()=>{
  const [a,b]=touches.values()
  return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)||1
 }
 function scale(f){zoom=T.MathUtils.clamp(zoom*f,.6,3)}
 canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId);touches.set(e.pointerId,e)
 }
 canvas.onpointermove=e=>{
  const last=touches.get(e.pointerId)
  if(!last)return
  const gap=touches.size===2?span():0
  touches.set(e.pointerId,e)
  if(gap)scale(span()/gap)
  else{
   angle-=(e.clientX-last.clientX)*.01
   pitch=T.MathUtils.clamp(pitch+(e.clientY-last.clientY)*.008,.03,1.53)
  }
 }
 canvas.onlostpointercapture=e=>touches.delete(e.pointerId)
 canvas.onwheel=e=>{e.preventDefault();scale(Math.exp(-e.deltaY*.001))}
 $('in').onclick=()=>scale(1.2)
 $('out').onclick=()=>scale(1/1.2)
 $('home').onclick=()=>{angle=0;pitch=.21;zoom=1}
}

function piece(color){
 const type=$(color).value,key=color+type
 if(!cache.has(key))cache.set(key,soldier(type,color,fx))
 const actor=cache.get(key)
 actor.stand('a1')
 const sign=color==='w'?1:-1
 actor.obj.rotation.y=sign*(solo?.35:1.04)
 actor.obj.position.set(solo?0:-sign*.54,0,0)
 return actor
}

function toggle(value){
 paused=value
 $('play').textContent=paused?'▶︎':'Ⅱ'
 $('play').setAttribute('aria-label',paused?'Продолжить':'Пауза')
}

function strike(index){
 const menu=$('attack')
 menu.selectedIndex=(index+menu.length)%menu.length
 $('caption').textContent=(side==='w'?'Белые':'Чёрные')+' · '+(menu.selectedIndex+1)+' / '+menu.length
 clip=attacker.play(+menu.value)
 defender.play(17)
 duration=clip.end/30
 advance=0
}

function lineup(){
 if(attacker)scene.remove(attacker.obj,defender.obj)
 attacker=piece(side);defender=piece(side==='w'?'b':'w')
 scene.add(attacker.obj)
 if(!solo)scene.add(defender.obj)
 $('switch').textContent=side==='w'?'→':'←'
 $('solo').setAttribute('aria-pressed',String(solo))
 const menu=$('attack')
 menu.replaceChildren()
 const count=attacker.type==='k'?8:5
 for(let i=9;i<9+count;i++)menu.add(new Option(attacker.name(i),i))
 strike(0)
}

function render(dt){
 if(!paused)advance+=dt
 if(advance>duration+1.25)strike($('attack').selectedIndex+1)
 const u=Math.min(advance/duration,1)
 $('seek').value=Math.round(u*1000)
 orbit()
 ctx.clearRect(0,0,view.W,view.H)
 target.set(side==='w'?.54:-.54,0,0)
 attacker.pose(u,solo?null:view,target)
 if(!solo){
  const impact=clip.hit/clip.end
  const recoil=Math.max(0,Math.sin(Math.PI*T.MathUtils.clamp((u-impact)/(1-impact),0,1)))
  defender.obj.position.x=target.x+Math.sign(target.x)*.14*recoil
  defender.pose(Math.sin(Math.PI*u)*.4+.55*recoil)
 }
 renderer.render(scene,cam)
}

async function start(){
 renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 scene.add(new T.HemisphereLight(0xfffaff,0xb7ccec,1.58))
 for(const [x,y,z,col,p] of [[-3,4,4,0xffe6c6,2.1],[2,3,-4,0xa3deff,2.65],[4,1,3,0xe2e6ff,.7]]){
  const light=new T.DirectionalLight(col,p)
  light.position.set(x,y,z);scene.add(light)
 }
 dais();resize();new ResizeObserver(resize).observe(canvas)
 let loaded=0
 await load(innerWidth<800,()=>{$('loading').textContent='Загрузка фигур · '+(++loaded)+' / 12'})
 for(const color of ['w','b']){
  for(const [key,name] of Object.entries(roles))$(color).add(new Option(name,key))
  $(color).onchange=()=>{side=color;lineup()}
 }
 lineup();bindCamera()
 $('switch').onclick=()=>{side=side==='w'?'b':'w';lineup()}
 $('solo').onclick=()=>{solo=!solo;lineup()}
 $('attack').onchange=()=>strike($('attack').selectedIndex)
 $('prev').onclick=()=>strike($('attack').selectedIndex-1)
 $('next').onclick=()=>strike($('attack').selectedIndex+1)
 $('play').onclick=()=>toggle(!paused)
 $('seek').oninput=()=>{toggle(true);advance=duration*$('seek').value/1000}
 $('loading').remove()
 let before=performance.now()
 renderer.setAnimationLoop(now=>{
  render(T.MathUtils.clamp((now-before)/1000,0,.1));before=now
 })
}
start().catch(error=>{
 console.error(error)
 $('loading').textContent='Не удалось загрузить 3D. Проверь подключение и поддержку WebGL 2.'
})
