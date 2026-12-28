import assert from 'node:assert/strict'
import {randomBytes} from 'node:crypto'
import {rooms} from '../worker/rooms.mjs'
import {open} from '../vps/db.mjs'
import {script} from './demo.mjs'
const db=open(':memory:'),random=()=>randomBytes(24).toString('hex')
let id,now=1e9
let w;const [b,c]=[random(),random()]
async function api(key,action,options={},status=200){
 const req=new Request('https://test.invalid/api/chess',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({id,key,action,...options})})
 const res=await rooms(req,db,now)
 if(status)assert.equal(res.status,status,action)
 const data=await res.json()
 assert(!JSON.stringify(data).includes(key))
 return {...data,status:res.status}
}
async function create(theme='classic'){
 w=random();id=random()
 const data=await api(w,'create',{theme})
 id=data.id
 assert(!data.ready&&data.side==='w')
}
await create();await api(w,'cancel');await api(b,'join',{},410)
await create();now+=3600001;await api(b,'join',{},410)
await create();await api(b,'state',{},403);await api(w,'move',{move:'e2e4',rev:0},409)
const race=await Promise.all([b,c].map(k=>api(k,'join',{},0)))
assert.deepEqual(race.map(r=>r.status).sort(),[200,403])
const black=race[0].status===200?b:c
await api(black,'move',{move:'e7e5',rev:1},422)
await api(w,'move',{move:'e2e5',rev:1},422)
const duplicate=await Promise.all(['e2e4','d2d4'].map(move=>api(w,'move',{move,rev:1},0)))
assert.deepEqual(duplicate.map(r=>r.status).sort(),[200,409])
assert.equal((await api(black,'state')).moves.length,1)
assert.equal((await api(black,'resign',{rev:2})).result,'b')
await api(black,'move',{move:'e7e5',rev:3},409)
now+=86400001;await api(w,'state',{},410)
for(const theme of ['classic','orbital','nordic','tide']){
 await create(theme)
 let data=await api(b,'join')
 for(const [i,move] of script.entries()){
  data=await api(i%2?b:w,'move',{move,rev:data.rev})
  assert.equal(data.moves[i],move)
 }
 assert.equal(data.result,'over')
 assert.deepEqual((await api(w,'state')).moves,script)
 assert.equal((await api(b,'state')).theme,theme)
 await api(c,'join',{},403)
}
db.close()
console.log('PASS race, cancellation, expiry, auth, invalid moves, duplicate, resign, replay log, 4 x 54 plies to mate')
