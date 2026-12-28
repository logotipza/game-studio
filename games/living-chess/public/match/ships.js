import * as T from 'three'
import {GLTFLoader} from 'loader'
const loader=new GLTFLoader()
export async function flagship(name,lite){
 const model=(await loader.loadAsync('match/'+name+(lite?'-lite':'')+'.glb')).scene
 model.traverse(o=>{if(o.isMesh){
  o.material.side=T.DoubleSide
  o.material.color.setScalar(name==='crown'?1.06:1.45)
 }})
 // All hulls point along the positive X axis, centered at their bounding box.
 const b=new T.Box3().setFromObject(model),s=1/b.getSize(new T.Vector3()).x
 model.position.sub(b.getCenter(new T.Vector3())).multiplyScalar(s)
 model.scale.multiplyScalar(s)
 const root=new T.Group();root.add(model);return root
}
