import test from 'node:test';
import assert from 'node:assert/strict';
import {createCozyState,dispatchCozy,quoteBeds,basketQuote,nextHarvest,houseSalesCoins} from '../client/cozy-domain.js';
import {HOUSE_SITE} from '../client/cozy-houses.js';

function play(state,type,args={}){
 const command={type,expected:state.revision,...args};
 if(!['batch','jump','basket'].includes(type))delete command.expected;
 const result=dispatchCozy(state,command);
 assert.ok(result.ok,type+' '+result.error);return result.state;
}
function batch(s,task,plots,crop='lettuce'){return play(s,'batch',{plots,task,crop});}

for(const n of [1,2,3])test('first harvest, comparison for '+n+' beds in both branches',()=>{
 const input=createCozyState(),ids=Array.from({length:n},(_,i)=>i);
 let s=batch(input,'plant',ids);
 const preview=quoteBeds(s,'water',ids);
 assert.equal(preview.water,n*30);assert.equal(preview.rejected.length,0);
 s=batch(s,'water',ids);
 assert.equal(s.water,120-n*30);
 const frozen=structuredClone(s),jump=nextHarvest(s);
 assert.deepEqual(s,frozen);
 assert.equal(jump.hours,18);assert.deepEqual(jump.ready,ids);
 const first=play(s,'jump',{hours:18});
 let stepped=s;
 for(let i=0;i<3;i++)stepped=play(stepped,'advance',{hours:6});
 assert.deepEqual({...stepped,revision:first.revision},first);
 assert.equal(first.tick,24);
 s=batch(first,'harvest',ids);
 const item=basketQuote(s,'lettuce');
 assert.equal(item.amount,n*3);assert.equal(item.price,n*24);
 const direct=play(s,'basket',{good:'lettuce'});
 assert.equal(houseSalesCoins(direct),n*24);assert.equal(direct.coins,120+n*24);
 let order=play(s,'order',{order:'cozy.vegetables'});
 assert.equal(order.coins,159);
 assert.equal(basketQuote(order,'lettuce').amount,(n-1)*3);
 assert.equal(dispatchCozy(order,{type:'basket',expected:s.revision,good:'lettuce'}).error,'staleCommand');
 if(n>1)order=play(order,'basket',{good:'lettuce'});
 assert.equal(houseSalesCoins(order),n*24+15);
 if(n===2){
  assert.equal(dispatchCozy(direct,{type:'build',kind:'house',transform:HOUSE_SITE}).error,'houseSalesRequired');
  const home=play(order,'build',{kind:'house',transform:HOUSE_SITE});
  assert.deepEqual(home.house,{level:1,salesCoins:13});assert.equal(home.coins,133);
 }
});
test('batch selection stays fixed on partial success, duplicate, stale or unknown fields',()=>{
 const s=batch(play(createCozyState(),'buySeed',{crop:'corn'}),'plant',[2],'corn');
 const p=quoteBeds(s,'plant',[0,2,4]);
 assert.deepEqual(p.applied,[0,4]);assert.deepEqual(p.rejected,[{plot:2,error:'occupied'}]);
 const next=batch(s,'plant',[0,2,4]);
 assert.equal(next.plots[1].crop,null);assert.equal(next.plots[2].crop.type,'corn');
 for(const plots of [[],[2,2],[0,1,91],['4'],null]){
  const out=dispatchCozy(s,{type:'batch',plots,task:'plant',crop:'lettuce',expected:s.revision});
  assert.equal(out.ok,false);assert.equal(out.state,s);
 }
 next.water=59;
 const limited=quoteBeds(next,'water',[2,4]);assert.deepEqual(limited.applied,[2]);assert.equal(limited.waterLeft,29);
 assert.equal(dispatchCozy(next,{type:'batch',plots:[2,4],crop:'lettuce',task:'water',expected:s.revision}).error,'staleCommand');
});
test('jump has a horizon, stops on an earlier danger or a tie and preserves the preview',()=>{
 const s=createCozyState();
 assert.equal(nextHarvest(s).reason,'empty');
 const dry=batch(s,'plant',[1]);
 assert.equal(nextHarvest(dry).reason,'soil');assert.ok(nextHarvest(dry).hours<18);
 assert.equal(nextHarvest(dry,2).reason,'limit');
 const wet=batch(dry,'water',[1]);
 const animals=play(wet,'start',{kind:'coop'});
 assert.equal(nextHarvest(animals).hours,0);
 const hens=animals.facilities.find(f=>f.kind==='coop');
 hens.feedG=4*3*18;hens.waterMl=5000;
 const forecast=nextHarvest(animals);
 assert.equal(forecast.hours,18);assert.equal(forecast.reason,'feed');assert.deepEqual(forecast.ready,[1]);
 assert.equal(dispatchCozy(animals,{type:'jump',hours:19,expected:animals.revision}).ok,false);
});
