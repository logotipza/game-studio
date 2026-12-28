const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const js=fs.readFileSync(__dirname+'/../public/game.js','utf8');
const sandbox={console,assert,performance};
const rules=js.slice(js.indexOf('function h1(s){'),js.indexOf('var O1,le='));
const move=js.slice(js.indexOf('function palaceMove'),js.indexOf('function selectScene'));
vm.runInNewContext(rules+move+`
const window={},palace={refresh(){}},La=()=>{},Tr=x=>(x=Math.max(0,Math.min(x,1)),x*x*(3-2*x)),ec=()=>{};
function Da(s){return {x:s.charCodeAt(0)-100.5,y:0,z:4.5-Number(s[1]),copy(v){Object.assign(this,v);return this},lerp(v,u){this.x+=(v.x-this.x)*u;this.z+=(v.z-this.z)*u;return this}}}
let ht,Nt;
function Qg(s,p){Nt.set(s,{id:p.color+p.type,node:{position:Da(s),scale:{setScalar(){}}}})}
function run(fen,moves){
 ht=new ns(fen);Nt=new Map();for(let x of ht.board().flat())if(x)Qg(x.square,x);
 for(let san of moves){
  let m=ht.move(san),tick=palaceMove(m),done=false;
  for(let i=0;i<80&&!done;i++){
   done=tick(1/60);
   if(m.isKingsideCastle()||m.isQueensideCastle()){
    const k=Nt.get(done?m.to:m.from).node.position;
    const r=Nt.get((m.isKingsideCastle()?(done?'f':'h'):(done?'d':'a'))+m.to[1]).node.position;
    assert(Math.hypot(k.x-r.x,k.z-r.z)>.73)
   }
  }
  assert(done);assert.equal(Nt.size,ht.board().flat().filter(Boolean).length);
  for(const [s,v] of Nt){
    const p=ht.get(s);assert.equal(v.id,p.color+p.type);
    assert(Math.abs(v.node.position.x-Da(s).x)+Math.abs(v.node.position.z-Da(s).z)<1e-6);
  }
 }
}
run(undefined,['e4','a5','e5','d5','exd6','Qxd6','Nf3','Nc6']);
for(let side of ['w','b'])for(let m of ['O-O','O-O-O'])run('r3k2r/8/8/8/8/8/8/R3K2R '+side+' KQkq - 0 1',[m]);
for(let p of 'QRBN'){run('7k/P7/8/8/8/8/8/7K w - - 0 1',['a8='+p]);run('7k/8/8/8/8/8/p7/7K b - - 0 1',['a1='+p])}
run(undefined,['f3','e5','g4','Qh4#']);assert(ht.isCheckmate());
console.log('PASS: capture, en passant, four castles with clearance, eight promotions, checkmate')
`,sandbox);
