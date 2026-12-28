import * as T from 'three'
const pi=Math.PI,up=new T.Vector3(0,1,0),point=new T.Vector3()
export function heading(side,wide,orbit,escort=0){
 return orbit+side*pi/2+(escort?.11*escort:wide?-.21:-.40)
}
// Each hull has its own bounds measured after model normalization, including
// the fins, reactor, engines and spires. Keep the keel above board level.
export function vessel(model,s,i){
 const ship=model.clone()
 ship.rotation.set(0,0,0)
 const box=new T.Box3().setFromObject(ship,true),corners=[]
 for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z])corners.push(new T.Vector3(x,y,z))
 return {ship,s,i,k:Math.abs(i),corners}
}
export function place({ship,s,i,k,corners},now,wide,cam,yaw){
 const orbit=wide?yaw-pi/2:0
 const t=now*(i?1:.55)+5*i+2*s,beat=(t%17+17)%17,patrol=beat<8?Math.sin(beat*pi/8)**2:0
 const size=i?(s>0?1:.78)*(k===1?1.31:1.18)*(wide?1:.65):(wide?5.15:3.72)
 ship.scale.setScalar(size)
 // Set all three axes together. A cloned Euler beyond -90 degrees can carry
 // a half turn in Z, reversing the Swarm if only X and Y are assigned.
 ship.rotation.set(.042*Math.sin(t*.53),heading(s,wide,orbit,i)+.064*Math.sin(.28*t),0,'YXZ')
 const sweep=wide?(k===1?3.9:2.68):(k===1?2.36:1.99)
 const lateral=i*sweep+Math.sin(.57*t)*.14+s*.31*patrol
 const height=.18+(wide&&i?.64-.24*i:0)+.07*Math.sin(.76*t)+.13*patrol
 const localCam=point.copy(cam.position).applyAxisAngle(up,-orbit)
 const extent=4.4*(Math.abs(Math.sin(orbit))+Math.abs(Math.cos(orbit)))
 const camZ=s*localCam.z,camY=localCam.y
 // Plane through the eye and the near or far lip. Projecting each corner
 // beyond this plane leaves a visible gap even at a grazing camera angle.
 const lip=camZ>extent?-.27:0
 const slope=(camZ-extent)/Math.max(.1,camY-lip)
 let minY=Infinity,clearance=-Infinity
 for(const corner of corners){
  point.copy(corner).multiplyScalar(size).applyQuaternion(ship.quaternion).applyAxisAngle(up,-orbit)
  minY=Math.min(minY,point.y)
  clearance=Math.max(clearance,Math.max(0,slope)*(point.y-lip)-s*point.z)
 }
 const y=height-minY
 const z=extent+clearance+.28+Math.max(0,slope)*y+(i?.25*k:0)+.12*(1-patrol)
 ship.position.set(lateral,y,s*z).applyAxisAngle(up,orbit)
}
