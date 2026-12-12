import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {initialModels,facilityModels,ModelQueue} from '../client/cozy-model-queue.js';

const {assets}=JSON.parse(readFileSync(new URL('../client/assets/models/world-manifest.json',import.meta.url),'utf8'));
test('fresh and returning farms request only relevant facilities on entry',()=>{
 const fresh=initialModels(assets,[]);
 assert.deepEqual(facilityModels('warung'),['village']);
 assert.ok(!initialModels(assets,['barn','coop','goatShelter','pond']).includes('village'));
 for(const kind of ['barn','coop','goatShelter','pond','warung']){
  for(const key of facilityModels(kind)){
   assert.ok(!fresh.includes(key));
   assert.ok(initialModels(assets,[kind]).includes(key));
  }
 }
 for(const key of ['terrain','bed','crops','market','house','workerWoman','workerMan','infrastructure'])assert.ok(fresh.includes(key));
 assert.deepEqual(initialModels(assets,['barn','coop','goatShelter','pond','warung']),Object.keys(assets));
});
test('model batches share three slots, deduplicate variants and retry a failed download',async()=>{
 let active=0,max=0,fail=true;
 const seen=[],models=new Map();
 const q=new ModelQueue(assets,models,async url=>{
  seen.push(url);
  active++;max=Math.max(max,active);
  await new Promise(resolve=>setImmediate(resolve));
  active--;
  if(fail&&url.startsWith(assets.fish.url+'?'))throw Error('404');
  return url;
 },()=>{});
 const kinds=['coop','barn','chicken','goat','cow'];
 await Promise.all([q.ensure(kinds),q.ensure(kinds.slice().reverse())]);
 assert.equal(max,3);
 assert.equal(seen.length,new Set(seen).size);
 assert.equal(models.size,q.expand(kinds).length);
 await assert.rejects(q.ensure(['fish']),/404/);
 assert.ok(!models.has('fish'));
 fail=false;
 await q.ensure(['fish']);
 assert.ok(models.has('fish'));
 assert.equal(q.pending.size,0);
});
test('a closed scene disposes late arrivals and stops queued work',async()=>{
 const released=[],models=new Map();
 const q=new ModelQueue(assets,models,async url=>url,asset=>released.push(asset));
 const pending=q.ensure(Object.keys(assets));
 q.dispose();
 await pending;
 assert.equal(models.size,0);
 assert.equal(released.length,3);
 assert.equal(q.pending.size,0);
});
