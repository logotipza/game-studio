import * as T from 'three'
export function makeup(mesh,u){
 // Evaluate in the bind pose, on the skinned face itself. The base makeup is in the albedo.
 mesh.material=mesh.material.clone()
 mesh.userData.expression=u
 mesh.material.onBeforeCompile=s=>{
  s.uniforms.expression={value:u}
  s.vertexShader='varying vec3 rest;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrest=position;')
  s.fragmentShader='varying vec3 rest;uniform vec4 expression;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  if(rest.z>.098 && rest.y>.704 && rest.y<.824 && abs(rest.x)<.09){
   float blink=expression.x, focus=expression.y, shout=expression.z, grin=expression.w;
   float x=abs(rest.x)*1000., y=rest.y*1000.;
   float h=y-777.-.36*(x-39.);
   float w=(x-43.)/39.;
   float skin=smoothstep(.098,.115,rest.z);
   vec3 tint=vec3(.84,.422,.267);
   float lid=clamp(blink+.32*focus-.11*shout,0.,1.);
   float wing=1.-smoothstep(.88,1.08,abs(w));
   float top=15.-22.*lid-6.*w*w;
   float line=-7.+6.*w*w;
   float blend=wing*skin*(1.-smoothstep(14.,21.,h))*smoothstep(top-1.6,top+.5,h)*smoothstep(.0,.27,lid);
   diffuseColor.rgb=mix(diffuseColor.rgb,tint*(.94-.22*exp(-abs(h-top)/3.)),blend);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.014,.007,.019),wing*skin*smoothstep(.0,.2,lid)*(1.-smoothstep(1.0,2.4,abs(h-max(top,line)))));
   float shut=smoothstep(.66,1.,lid)*wing*skin*(1.-smoothstep(10.,17.,abs(h+2.)));
   diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.015,.006,.02),tint,smoothstep(.9,2.2,abs(h-line))),shut);
   vec2 pupil=vec2(x-32.,y-778.);
   float catchLight=exp(-dot(pupil,pupil)*.40)*(1.-blink);
   diffuseColor.rgb+=vec3(.70,.91,1.)*catchLight;
   diffuseColor.rgb+=vec3(.007,.15,.25)*exp(-length(vec2(x-37.,y-774.))*.17)*focus*(1.-blink);
   float halfwidth=24.-5.*shout+grin*3.;
   float mouthY=y-735.-(.0038+.004*grin)*x*x+1.5*shout;
   float shape=length(vec2(x/halfwidth,mouthY/(.65+7.5*shout)));
   float lip=skin*smoothstep(0.,.26,shout)*(1.-smoothstep(.93,1.16,shape));
   vec3 mouth=mix(vec3(.096,.012,.023),vec3(.94,.77,.62),smoothstep(2.1,3.8,mouthY));
   mouth=mix(mouth,vec3(.55,.062,.088),1.-smoothstep(-6.,-3.,mouthY));
   diffuseColor.rgb=mix(diffuseColor.rgb,mouth,lip);
  }`)
 }
}
export function texture(size,paint){
 const e=document.createElement('canvas');e.width=e.height=size;paint(e.getContext('2d'),size)
 const t=new T.CanvasTexture(e);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
export function setBoard(scene,lite,labels=true){
 const map=texture(lite?1024:1536,(c,N)=>{
  c.scale(N/2200,N/2200);c.fillStyle='#19273e';c.fillRect(0,0,2200,2200)
  c.strokeStyle='#c39855';c.lineWidth=4
  for(const a of [9,20,91,97])c.strokeRect(a,a,2200-a*2,2200-a*2)
  let seed=684;const rand=()=>((seed=Math.imul(seed,48271)>>>0)/4294967296)
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){
   let x=100+250*i,y=100+250*j,k=(i+j)%2
   let gr=c.createLinearGradient(x,y,x+220,y+280)
   gr.addColorStop(0,k?'#263c59':'#64809d');gr.addColorStop(.6,k?'#192d47':'#516d89');gr.addColorStop(1,k?'#21364e':'#587792')
   c.fillStyle=gr;c.fillRect(x+1,y+1,248,248);c.strokeStyle='#d3eaff38';c.lineWidth=1.6;c.strokeRect(x+4,y+4,242,242)
   c.strokeStyle='#e6b46499';c.lineWidth=2.4
   for(let h of [1,-1])for(let v of [1,-1]){
    let a=x+(h<0?242:8),b=y+(v<0?242:8);c.beginPath();c.moveTo(a+h*16,b);c.lineTo(a,b);c.lineTo(a,b+v*16);c.stroke()
   }
   for(let h=0;h<620;h++){c.fillStyle=h%2?'#ffffff0d':'#08122512';c.fillRect(x+rand()*248,y+rand()*248,rand()*3,1)}
  }
  c.fillStyle='#e2bc7c';c.font='bold 34px Manrope,sans-serif';c.textAlign='center'
  for(let i=0;i<4;i++){for(let j=0;labels&&j<8;j++){c.fillText(('HGFEDCBA 12345678 ABCDEFGH 87654321'.split(' ')[i])[j],225+250*j,68)}
   c.beginPath();for(let j=0;j<8;j++){let a=j*.7854,r=j%2?7:29;c.lineTo(54+Math.sin(a)*r,54+Math.cos(a)*r)}c.fill()
   c.translate(2200,0);c.rotate(Math.PI/2)}
 })
 const base=new T.Mesh(new T.BoxGeometry(8.82,.18,8.82),new T.MeshStandardMaterial({color:0x233145,metalness:.45,roughness:.48}))
 base.position.set(.5,-.103,.5);scene.add(base)
 const tile=new T.Mesh(new T.PlaneGeometry(8.8,8.8,16,16),new T.MeshStandardMaterial({map,roughness:.70,metalness:.26}))
 tile.rotation.x=-Math.PI/2;tile.position.set(.5,0,.5);scene.add(tile)
 const rim=new T.Mesh(new T.BoxGeometry(8.83,.028,8.83),new T.MeshStandardMaterial({color:0xdeae5f,metalness:.58,roughness:.35}));rim.position.set(.5,-.143,.5);scene.add(rim)
 const shadow=new T.Mesh(new T.PlaneGeometry(1.6,1.6),new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:texture(128,(c,N)=>{
  let gradient=c.createRadialGradient(64,64,0,64,64,64);gradient.addColorStop(0,'#000414f5');gradient.addColorStop(.45,'#040a20bd');gradient.addColorStop(1,'#040a2000')
  c.fillStyle=gradient;c.fillRect(0,0,N,N)
 })}));shadow.rotation.x=-Math.PI/2;scene.add(shadow)
 return shadow
}
export function sky(c,w,h){
 let seed=555;const rand=()=>((seed=Math.imul(seed,48271)>>>0)/4294967296)
 c.clearRect(0,0,w,h)
 for(let i=0;i<500;i++){
  const x=rand()*w,y=rand()*h
  c.fillStyle='rgba(190,227,255,'+rand()*.7+')'
  c.beginPath();c.arc(x,y,rand()*1.25,0,7);c.fill()
 }
}
