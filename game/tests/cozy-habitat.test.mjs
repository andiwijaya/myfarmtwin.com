import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Object3D,Vector3,AnimationClip,AnimationMixer,QuaternionKeyframeTrack,VectorKeyframeTrack,Group,PerspectiveCamera} from 'three';
import {animalPose,farmPose,penSlot} from '../client/cozy-habitat.js';
import {createProps} from '../../tools/art/glb-prototype-models.mjs';
import {FarmLife} from '../client/cozy-life.js';
import {levels,FarmAudio} from '../client/cozy-audio.js';
import {FarmActivity} from '../client/cozy-farm-activity.js';

test('the serialized props retain separate particle and ripple templates after batching',()=>{
 const b=readFileSync(new URL('../client/assets/models/prototype/props.glb',import.meta.url));
 const {nodes}=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)));
 const meshes=['droplet_template','ripple_template'].map(name=>nodes.find(n=>n.name===name)?.mesh);
 assert.ok(meshes.every(Number.isInteger));assert.notEqual(meshes[0],meshes[1]);
});
const caps={cow:6,chicken:12,goat:11,goatKid:11,fish:120};
for(const [species,max] of Object.entries(caps))test(species+' empty to capacity, relocation, rotations and contact lanes',()=>{
 const floor=species==='goat'||species==='goatKid'?.34:species==='fish'?.14:.035;
 for(let n=0;n<=max;n++){
  const positions=new Set();
  for(let i=0;i<n;i++){
   const p=animalPose(species,i,0,null,false,false);
   assert.equal(positions.has([p.x,p.z].join()),false);
   positions.add([p.x,p.z].join());
   assert.ok(!['eat','drink'].includes(p.clip));
  }
 }
 for(let i=0;i<max;i++){
  const a=penSlot(species,i);
  const event={clip:species==='fish'?'eat':a.action,start:0};
  let prev=null;
  for(let n=0;n<110;n++){
   const p=animalPose(species,i,n*.1,event,true,true);
   assert.ok(p.y>=floor&&Number.isFinite(p.heading));
   if(species==='fish'){
    assert.ok(Math.abs(p.x)<4.6&&Math.abs(p.z)<3.6&&p.y<.25);
    if(i%4!==3&&n===40)assert.ok(p.z>2.2&&Math.abs(p.x)<=1.53);
   }else{
    if(prev&&a.action)assert.ok(Math.hypot(p.x-prev.x,p.z-prev.z)<=a.speed*.1+.001);
    if(p.clip==='eat'||p.clip==='drink')assert.ok(Math.hypot(a.tx-p.x,a.tz-p.z)<.001);
    if(species.startsWith('goat'))assert.equal(p.z<-1.15?0:p.z<1.35?1:2,a.z<-1.15?0:a.z<1.35?1:2);
   }
   prev=p;
   for(let j=0;j<4;j++){
    const it={x:-12+j,z:9,rotation:j*Math.PI/2};
    const q=farmPose(it,p);
    assert.ok(Math.abs(Math.hypot(q.x-it.x,q.z-it.z)-Math.hypot(p.x,p.z))<1e-6);
    assert.ok(Math.abs(q.heading-p.heading-it.rotation)<1e-6);
   }
  }
 }
});

function exportedPose(asset,clip,time){
 const b=readFileSync(new URL('..'+asset.url.replace('/play/','/client/'),import.meta.url));
 const len=b.readUInt32LE(12),doc=JSON.parse(b.subarray(20,20+len)),bin=b.subarray(28+len);
 const values=i=>{
  const a=doc.accessors[i],v=doc.bufferViews[a.bufferView],width={SCALAR:1,VEC3:3,VEC4:4}[a.type];
  assert.equal(a.componentType,5126);
  return Array.from({length:a.count*width},(_,j)=>bin.readFloatLE((v.byteOffset||0)+(a.byteOffset||0)+j*4));
 };
 const root=new Group(),nodes=doc.nodes.map(def=>{
  const node=new Object3D();node.name=def.name;
  if(def.translation)node.position.fromArray(def.translation);
  if(def.scale)node.scale.fromArray(def.scale);
  if(def.rotation)node.quaternion.fromArray(def.rotation);
  return node;
 });
 doc.nodes.forEach((n,i)=>n.children?.forEach(j=>nodes[i].add(nodes[j])));
 for(const i of doc.scenes[0].nodes)root.add(nodes[i]);
 assert.equal(new Set(doc.animations.map(a=>a.name)).size,doc.animations.length);
 assert.equal(doc.nodes.filter(n=>n.name==='neck').length,1);
 const a=doc.animations.find(a=>a.name===clip);
 assert.ok(a,'Missing '+clip+' on '+asset.id);
 const tracks=a.channels.map(channel=>{
  const sampler=a.samplers[channel.sampler],{node,path}=channel.target;
  const Track=path==='rotation'?QuaternionKeyframeTrack:VectorKeyframeTrack;
  return new Track(nodes[node].name+'.'+({translation:'position',rotation:'quaternion',scale:'scale'}[path]),values(sampler.input),values(sampler.output));
 });
 const mixer=new AnimationMixer(root);mixer.clipAction(new AnimationClip(clip,-1,tracks)).play();
 mixer.setTime(time);root.updateMatrixWorld(true);return root;
}
const {assets}=JSON.parse(readFileSync(new URL('../client/assets/models/world-manifest.json',import.meta.url)));
for(const [species,tip,threshold] of [['chicken',[.138,-.026,0],.015],['goat',[.34,-.25,0],.05],['goatKid',[.34,-.25,0],.05],['cow',[.58,-.245,0],.055]]){
 test('exported '+species+' reaches food and water at both detail levels',()=>{
  let worst=0;
  for(const asset of [assets[species],assets[species].lod?.far].filter(Boolean)){
   for(const clip of ['eat','drink']){
    const time=species==='chicken'&&clip==='eat'?.45:species==='cow'?.83:.8;
    const root=exportedPose(asset,clip,time);
    const point=root.getObjectByName('head').localToWorld(new Vector3(...tip));
    for(let i=0;i<caps[species];i++){
     const a=penSlot(species,i);
     if(a.action!==clip)continue;
     const heading=-Math.atan2(a.tz-a.z,a.tx-a.x);
     const x=a.tx+Math.cos(heading)*point.x,z=a.tz-Math.sin(heading)*point.x;
     const y=a.y+point.y;
     let d;
     if(species==='chicken'){
      const radius=Math.hypot(Math.abs(x)-1.45,z-.55);
      d=Math.hypot(Math.max(0,(clip==='eat'?.13:.17)-radius,radius-(clip==='eat'?.24:.27)),y-(clip==='eat'?.105:.108));
     }else if(species==='cow')d=Math.hypot(Math.max(0,Math.abs(Math.abs(x)-1.05)-.30),y-.3325);
     else{
      const water=clip==='drink',dx=Math.abs(Math.abs(x)-(water?4.55:1.7)),dz=Math.abs(z-(water?2.8:-2.65));
      d=Math.hypot(Math.max(0,dx-(water?.475:.235)),Math.max(0,dz-(water?.235:1.15)),y-.6225);
     }
     worst=Math.max(worst,d);
     assert.ok(d<=threshold,JSON.stringify({species,i,clip,x,y,z,d}));
    }
   }
  }
  console.log('max contact gap m',species,worst.toFixed(4));
 });
}
test('only live pond residents produce wakes, even on Low from a distant phone camera',()=>{
 const pond={id:'pond',kind:'pond',x:22,z:17,rotation:0};
 const world={currentView:pond.id,models:new Map([['props',{scene:createProps()}]]),manifest:{assets:{props:{url:'props.glb'}}},scene:new Group(),camera:new PerspectiveCamera(),items:new Map(),entities:new Map(),animals:new Map(),quality:'low'};
 const life=new FarmLife(world);
 life.sync({tick:6,weather:'hot'},[pond]);
 life.update(0,false);
 const empty=[life.parts.count,life.ripples.count];
 world.animals.set('resident',{facilityId:pond.id,group:new Group()});
 life.update(0,false);
 assert.deepEqual([life.parts.count,life.ripples.count],[empty[0]+2,empty[1]+1]);
 world.animals.clear();life.update(0,false);
 assert.deepEqual([life.parts.count,life.ripples.count],empty);
 life.update(0,true);assert.equal(life.ripples.count,0);
 life.dispose();
});

test('the nearest available worker wins, unreachable paths, nights and a busy pump defer work',()=>{
 const site={approach:{x:1,z:0}},workers=[7,3].map(x=>({node:{position:{x,z:0},visible:true}}));
 let picked=null;
 const team=Object.assign(Object.create(FarmActivity.prototype),{workers,assigned:new Set(),daylight:true,requests:[{site,mode:'tend'}],routes:{route:(from,to)=>[to]},choose:worker=>{picked=worker;}});
 team.dispatch();assert.equal(picked,workers[1]);
 picked=null;team.daylight=false;team.dispatch();assert.equal(picked,null);
 team.daylight=true;team.requests[0].mode='water';workers[1].job={mode:'water',site:{}};
 team.dispatch();assert.equal(picked,null);
 workers[1].job=null;team.routes.route=()=>[];team.dispatch();assert.equal(picked,null);
 team.routes.route=(from,to)=>[to];team.assigned.add(workers[1]);team.dispatch();assert.equal(picked,workers[0]);
});

test('audio is interaction gated, capped, suspended in background, muted and released',()=>{
 const names=['window','document','AudioContext','localStorage'],before=names.map(name=>Object.getOwnPropertyDescriptor(globalThis,name));
 const doc=Object.assign(new EventTarget(),{hidden:false});
 let starts=0,closed=0,loops=0;
 const param={setValueAtTime(){},exponentialRampToValueAtTime(){}};
 class Context {
  state='running';currentTime=0;
  constructor(){starts++;}
  async suspend(){this.state='suspended';}
  async resume(){this.state='running';}
  async close(){closed++;}
  createGain(){return {gain:param,connect(){}};}
  createOscillator(){return {frequency:param,connect:g=>g,start(){},stop(){}};}
 }
 try{
  Object.assign(globalThis,{window:{setInterval:()=>++loops},document:doc,AudioContext:Context,localStorage:{getItem:()=>null,setItem(){}}});
  const audio=new FarmAudio();audio.cue('water');assert.equal(starts,0);
  for(const type of ['keydown','pointerdown'])doc.dispatchEvent(new Event(type));
  assert.equal(starts,1);assert.equal(loops,1);
  audio.cue('water');assert.equal(audio.voices,4);
  doc.hidden=true;doc.dispatchEvent(new Event('visibilitychange'));
  audio.cue('order');assert.equal(audio.audio.state,'suspended');assert.equal(audio.voices,4);
  doc.hidden=false;doc.dispatchEvent(new Event('visibilitychange'));assert.equal(audio.audio.state,'running');
  audio.level.mute=true;audio.save();audio.cue('order');assert.equal(audio.voices,4);
  audio.level.mute=false;audio.save();audio.cue('order');audio.cue('water');assert.equal(audio.voices,8);
  audio.dispose();assert.equal(closed,1);assert.ok(audio.controller.signal.aborted);
 }finally{names.forEach((key,i)=>before[i]?Object.defineProperty(globalThis,key,before[i]):delete globalThis[key]);}
});

test('effects are bounded and release their two instance pools, mute and levels are local',()=>{
 const world={models:new Map([['props',{scene:createProps()}]]),manifest:{assets:{props:{url:'props.glb'}}},scene:new Group(),camera:new PerspectiveCamera(),items:new Map(),entities:new Map(),animals:new Map(),quality:'balanced'};
 const life=new FarmLife(world);
 assert.ok(life.tools.every(m=>m.userData.glbAsset==='props.glb'&&m.geometry.index));
 for(let i=0;i<100;i++)world.items.set(i,{id:i,x:0,z:0,rotation:0});
 for(let i=0;i<25;i++)life.celebrate('water',[...world.items.keys()]);
 assert.equal(life.events.length,32);
 life.update(performance.now()/1000+.1,true);assert.equal(life.parts.count,0);
 life.update(performance.now()/1000+2,false);assert.equal(life.events.length,0);
 life.dispose();assert.equal(world.scene.children.length,0);
 assert.deepEqual(levels({mute:true,effects:-5,ambient:480,music:33}),{mute:true,effects:0,ambient:100,music:33});
});
