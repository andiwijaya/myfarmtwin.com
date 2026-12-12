import test from 'node:test';
import assert from 'node:assert/strict';
import {createCozyState,dispatchCozy,forecastIrrigation,readCozyState} from '../client/cozy-domain.js';
import {cropStage,cropReady,growthPercent} from '../client/cozy-garden.js';
import {CozySession,COZY_SAVE_KEY,COZY_ARCHIVE_KEY,COZY_BACKUP_KEY,COZY_UPGRADE_KEY} from '../client/cozy-storage.js';
import {openCozyCommonEngine} from '../client/cozy-common-engine.js';

function act(s,type,params={}){
 const r=dispatchCozy(s,{type,...params});
 assert.equal(r.ok,true,type+' '+r.error);
 return r.state;
}
function pumped(){
 return act(createCozyState(),'build',{kind:'pump',transform:{x:10,z:5,rotation:0}});
}
test('the displayed stage, estimate and actual harvest agree for near-ripe saved tomatoes',()=>{
 const base=act(act(createCozyState(),'buySeed',{crop:'tomato'}),'plant',{crop:'tomato',plot:0});
 for(const [progress,ripe] of [[1-1e-10,false],[.995,false],[.9999999999999999,true],[1,true]]){
  const s=structuredClone(base),crop=s.plots[0].crop;
  crop.progress=progress;
  assert.equal(cropReady(crop),ripe);
  assert.equal(growthPercent(crop),ripe?100:99);
  assert.equal(cropStage(crop,4),ripe?3:2);
  assert.equal(dispatchCozy(s,{type:'harvest',plot:0}).ok,ripe);
  assert.equal(dispatchCozy(s,{type:'harvestAll'}).ok,ripe);
 }
});

test('empty bed preparation is explicit, predictable and constrained by the reserve',()=>{
 const s=act(pumped(),'irrigation',{prepare:true,reserve:90});
 const before=structuredClone(s);
 assert.deepEqual(forecastIrrigation(s,1),{used:24,remaining:96});
 assert.deepEqual(forecastIrrigation(s,6),{used:30,remaining:90});
 assert.deepEqual(s,before);
 const after=act(s,'advance',{hours:6});
 assert.equal(after.water,90);
 assert.equal(dispatchCozy(after,{type:'water',plot:1}).error,'waterReserved');
 const relaxed=act(after,'irrigation',{prepare:false,reserve:0});
 assert.equal(act(relaxed,'advance',{hours:6}).water,90);
});
test('irrigation spends only whole available litres on crops first, with stable plot IDs',()=>{
 let s=pumped();
 for(const plot of [6,2,10])s=act(s,'plant',{plot,crop:'lettuce'});
 s=act(s,'irrigation',{prepare:true,reserve:5});
 s.water=7.5;
 s.plots[0].soilWaterMm=0;
 s.plots[10].soilWaterMm=2;
 s.plots.reverse();
 const after=act(s,'advance',{hours:1});
 assert.equal(after.water,5.5);
 for(const [id,amount] of [[0,0],[6,11.4],[2,12.4],[10,2.4]]){
  assert.equal(after.plots.find(p=>p.id===id).soilWaterMm,amount);
 }
});
test('malformed irrigation settings do not consume a revision',()=>{
 const s=pumped();
 for(const [prepare,reserve] of [[true,-1],[true,1001],[false,NaN],[1,1],[false,.1]]){
  const r=dispatchCozy(s,{type:'irrigation',prepare,reserve});
  assert.equal(r.ok,false);assert.equal(r.state,s);
 }
});
function old(){
 const {irrigation,...v}=createCozyState();
 return JSON.stringify({...v,version:2},null,2);
}
function memory(raw,failedKey=''){
 const data=new Map([[COZY_SAVE_KEY,raw],[COZY_ARCHIVE_KEY,'original']]);
 return {data,getItem:k=>data.get(k)??null,removeItem:k=>data.delete(k),setItem(k,v){if(k===failedKey)throw Error('quota');data.set(k,v)}};
}
test('V2 remains byte-exact until confirmed write, old tab conflicts and backup round-trips',()=>{
 const raw=old(),storage=memory(raw),stale=new CozySession(storage),active=new CozySession(storage);
 assert.equal(active.state.version,3);
 assert.equal(active.status,'saveMigrationPreview');
 const bundle=JSON.parse(active.exportBundle());
 assert.equal(bundle.version,3);
 assert.equal(storage.getItem(COZY_SAVE_KEY),raw);
 assert.equal(storage.data.size,2);
 assert.equal(active.command('plant',{plot:0,crop:'lettuce'}).ok,true);
 assert.equal(storage.getItem(COZY_UPGRADE_KEY),raw);
 assert.equal(storage.getItem(COZY_ARCHIVE_KEY),'original');
 assert.equal(storage.getItem(COZY_BACKUP_KEY),raw);
 assert.equal(stale.advance(1).error,'saveConflict');
 const resumed=new CozySession(storage);
 assert.equal(resumed.state.seeds.lettuce,2);
 const updated=resumed.exportBundle();
 assert.ok(resumed.recoverBackup().ok);
 assert.equal(resumed.state.seeds.lettuce,3);
 assert.ok(resumed.importBundle(updated).ok);
 assert.deepEqual(resumed.state,active.state);
 assert.equal(resumed.exportBeforeUpgrade(),raw);
});
for(const failed of [COZY_UPGRADE_KEY,COZY_BACKUP_KEY,COZY_SAVE_KEY])test('blocked migration write at '+failed+' preserves source and inventory',()=>{
 const raw=old(),storage=memory(raw,failed),session=new CozySession(storage);
 assert.equal(session.command('plant',{plot:0,crop:'lettuce'}).ok,false);
 assert.equal(storage.getItem(COZY_SAVE_KEY),raw);
 assert.equal(session.state.seeds.lettuce,3);
 assert.equal(session.state.revision,0);
});
test('an older checkpoint cannot defeat the V2 migration boundary',async()=>{
 const raw=old(),storage=memory(raw),native=new CozySession(storage);
 const cache={read:async()=>({revision:29,state:JSON.parse(raw)}),commit:async()=> 'conflict'};
 const common=await openCozyCommonEngine(cache,{native});
 assert.equal(common.state.version,3);
 assert.equal(storage.getItem(COZY_SAVE_KEY),raw);
 assert.equal((await common.command('plant',{plot:1,crop:'lettuce'})).ok,true);
 assert.deepEqual(new CozySession(storage).state,common.state);
 assert.equal(storage.getItem(COZY_UPGRADE_KEY),raw);
 common.dispose();
});
test('version mismatches and undeclared extensions cannot smuggle state into an import',()=>{
 const raw=old(),v=JSON.parse(raw),storage=memory(raw),session=new CozySession(storage);
 assert.throws(()=>readCozyState({...v,irrigation:{prepare:true,reserve:0}}));
 assert.throws(()=>readCozyState({...v,version:3}));
 assert.throws(()=>readCozyState({...v,version:4}),/saveNewer/);
 const wrap=(version,state)=>JSON.stringify({format:'MyFarmTwinCozyBackup',version,state});
 assert.equal(session.importBundle(wrap(2,createCozyState())).ok,false);
 assert.equal(storage.getItem(COZY_SAVE_KEY),raw);
 assert.equal(session.importBundle(wrap(2,v)).ok,true);
 assert.equal(session.state.version,3);
});
