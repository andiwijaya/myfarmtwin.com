import test from 'node:test';
import assert from 'node:assert/strict';
import {createCozyState,dispatchCozy} from '../client/cozy-domain.js';

function apply(state,type,args={}) {
  const res=dispatchCozy(state,{type,...args});
  assert.ok(res.ok,type+' failed: '+res.error);
  return res.state;
}
function seeded(crop,irrigate=true){
  let state=createCozyState();
  if(!state.seeds[crop]) state=apply(state,'buySeed',{crop});
  state=apply(state,'plant',{plot:0,crop});
  return irrigate?apply(state,'water',{plot:0}):state;
}

for (const [crop,hours] of [['lettuce',18],['tomato',30],['corn',42]]) {
  for (const t of [hours-1,hours,hours+1]) test(crop+' readiness at hour '+t,()=>{
    const base=seeded(crop);
    const s=apply(base,'advance',{hours:t});
    let step=base;
    for(let i=0;i<t;i++) step=apply(step,'advance',{hours:1});
    assert.deepEqual(step.plots,s.plots);
    assert.equal(s.plots[0].crop.progress===1,t>=hours);
    for(const cmd of [{type:'harvest',plot:0},{type:'harvestAll'}]){
      const result=dispatchCozy(s,cmd);
      assert.equal(result.ok,t>=hours);
      if(t<hours){
        assert.equal(result.error,'notReady');
        assert.equal(result.state,s);
      }else{
        assert.equal(result.state.plots[0].crop,null);
        assert.ok(result.state.inventory.some(l=>l.type===crop&&l.quantity>0));
        assert.equal(dispatchCozy(result.state,cmd).error,'notReady');
      }
    }
  });
  test(crop+' needs enough water even at maturity time',()=>{
    let s=seeded(crop,false);
    s.plots[0].soilWaterMm=0;
    s=apply(s,'advance',{hours});
    assert.ok(s.plots[0].crop.progress<1);
    assert.equal(dispatchCozy(s,{type:'harvestAll'}).error,'notReady');
    s=apply(s,'water',{plot:0});
    assert.ok(apply(s,'advance',{hours}).plots[0].crop.progress===1);
  });
}

function withPump(state){
  return apply(state,'build',{kind:'pump',transform:{x:10,z:5,rotation:0}});
}
for(const mode of ['absent','off','on']) test('24 empty beds keep 120 litres for six hours with pump '+mode,()=>{
  let s=createCozyState();
  if(mode!=='absent')s=withPump(s);
  if(mode==='off')s=apply(s,'togglePump',{facility:s.facilities.find(f=>f.kind==='pump').id});
  for(let hour=1;hour<=6;hour++){
    s=apply(s,'advance',{hours:1});
    assert.equal(s.water,120,'hour '+hour);
  }
});
test('active pump only spends water on dry plantings',()=>{
  let s=withPump(seeded('lettuce',false));
  s=apply(s,'plant',{crop:'lettuce',plot:2});
  s=apply(s,'water',{plot:2});
  const next=apply(s,'advance',{hours:1});
  assert.equal(next.water,s.water-1);
  assert.equal(next.plots[0].soilWaterMm,s.plots[0].soilWaterMm-.6+1);
  assert.equal(next.plots[1].soilWaterMm,s.plots[1].soilWaterMm-.15);
  assert.equal(next.plots[2].soilWaterMm,s.plots[2].soilWaterMm-.6);
});
